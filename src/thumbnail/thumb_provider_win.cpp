/****************************************************************************
** Kobi3D Windows Explorer thumbnail handler(IThumbnailProvider COM server)
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
**
** Registered by the MSIX manifest(com:SurrogateServer + desktop2:ThumbnailHandler),
** so it runs inside a dllhost.exe surrogate with the package identity.
** DllRegisterServer is only provided for testing a portable build(per-user).
****************************************************************************/

#include "thumb_core.h"

#include <windows.h>
#include <delayimp.h>
#include <new>
#include <shlobj.h>
#include <shlwapi.h>
#include <thumbcache.h>

#include <atomic>
#include <mutex>
#include <string>
#include <vector>

// {F9F629D6-F587-42A7-8C87-8899486EC45A}
static const CLSID CLSID_Kobi3DThumbnailProvider =
    { 0xf9f629d6, 0xf587, 0x42a7, { 0x8c, 0x87, 0x88, 0x99, 0x48, 0x6e, 0xc4, 0x5a } };
static const wchar_t CLSID_Kobi3DThumbnailProvider_Str[] = L"{F9F629D6-F587-42A7-8C87-8899486EC45A}";

static HINSTANCE g_hInstance = nullptr;
static std::atomic<long> g_dllRefCount{ 0 };

// Maximum time spent on one file. Explorer shows the generic icon when it fails
constexpr double ThumbnailTimeoutSeconds = 20.0;
// Huge files are skipped, they would block the surrogate for too long
constexpr ULONGLONG MaxFileSizeBytes = 300ull * 1024 * 1024;

namespace {

std::wstring moduleDirectory()
{
    wchar_t path[MAX_PATH] = {};
    GetModuleFileNameW(g_hInstance, path, MAX_PATH);
    PathRemoveFileSpecW(path);
    return path;
}

std::string toUtf8(const std::wstring& str)
{
    if (str.empty())
        return {};

    const int len = WideCharToMultiByte(CP_UTF8, 0, str.c_str(), int(str.size()), nullptr, 0, nullptr, nullptr);
    std::string out(size_t(len), '\0');
    WideCharToMultiByte(CP_UTF8, 0, str.c_str(), int(str.size()), out.data(), len, nullptr, nullptr);
    return out;
}

class ThumbnailProvider : public IThumbnailProvider, public IInitializeWithStream, public IInitializeWithFile {
public:
    ThumbnailProvider() { ++g_dllRefCount; }
    virtual ~ThumbnailProvider()
    {
        if (m_stream)
            m_stream->Release();

        --g_dllRefCount;
    }

    // IUnknown
    IFACEMETHODIMP QueryInterface(REFIID riid, void** ppv) override
    {
        static const QITAB qit[] = {
            QITABENT(ThumbnailProvider, IThumbnailProvider),
            QITABENT(ThumbnailProvider, IInitializeWithStream),
            QITABENT(ThumbnailProvider, IInitializeWithFile),
            { nullptr, 0 },
        };
        return QISearch(this, qit, riid, ppv);
    }

    IFACEMETHODIMP_(ULONG) AddRef() override { return ++m_refCount; }
    IFACEMETHODIMP_(ULONG) Release() override
    {
        const long count = --m_refCount;
        if (count == 0)
            delete this;

        return count;
    }

    // IInitializeWithStream
    IFACEMETHODIMP Initialize(IStream* stream, DWORD) override
    {
        if (m_stream || !m_filePath.empty())
            return HRESULT_FROM_WIN32(ERROR_ALREADY_INITIALIZED);

        m_stream = stream;
        m_stream->AddRef();
        return S_OK;
    }

    // IInitializeWithFile
    IFACEMETHODIMP Initialize(LPCWSTR filePath, DWORD) override
    {
        if (m_stream || !m_filePath.empty())
            return HRESULT_FROM_WIN32(ERROR_ALREADY_INITIALIZED);

        m_filePath = filePath;
        return S_OK;
    }

    // IThumbnailProvider
    IFACEMETHODIMP GetThumbnail(UINT cx, HBITMAP* phbmp, WTS_ALPHATYPE* pdwAlpha) override
    {
        if (!phbmp || !pdwAlpha)
            return E_POINTER;

        std::wstring tempFile;
        std::string path;
        Kobi3D::ThumbFormat format = Kobi3D::ThumbFormat::Unknown;
        if (!m_filePath.empty()) {
            path = toUtf8(m_filePath);
            format = Kobi3D::thumbFormatFromPath(path);
        }
        else if (m_stream) {
            const HRESULT hr = this->copyStreamToTempFile(&tempFile, &format);
            if (FAILED(hr))
                return hr;

            path = toUtf8(tempFile);
        }
        else {
            return E_UNEXPECTED;
        }

        // OpenCascade data exchange uses global state(Interface_Static), one file at a time
        static std::mutex renderMutex;
        std::lock_guard<std::mutex> lock(renderMutex);
        Kobi3D::ThumbImage image;
        const bool ok = Kobi3D::renderThumbnail(path, format, int(cx), ThumbnailTimeoutSeconds, &image);
        if (!tempFile.empty())
            DeleteFileW(tempFile.c_str());

        if (!ok)
            return E_FAIL;

        BITMAPINFO bmi = {};
        bmi.bmiHeader.biSize = sizeof(bmi.bmiHeader);
        bmi.bmiHeader.biWidth = image.width;
        bmi.bmiHeader.biHeight = -image.height; // Top-down
        bmi.bmiHeader.biPlanes = 1;
        bmi.bmiHeader.biBitCount = 32;
        bmi.bmiHeader.biCompression = BI_RGB;
        void* bits = nullptr;
        HBITMAP hbmp = CreateDIBSection(nullptr, &bmi, DIB_RGB_COLORS, &bits, nullptr, 0);
        if (!hbmp)
            return E_OUTOFMEMORY;

        memcpy(bits, image.pixels.data(), image.pixels.size() * sizeof(uint32_t));
        *phbmp = hbmp;
        *pdwAlpha = WTSAT_ARGB;
        return S_OK;
    }

private:
    HRESULT copyStreamToTempFile(std::wstring* tempFile, Kobi3D::ThumbFormat* format)
    {
        STATSTG stat = {};
        std::wstring streamName;
        if (SUCCEEDED(m_stream->Stat(&stat, STATFLAG_DEFAULT))) {
            if (stat.pwcsName) {
                streamName = stat.pwcsName;
                CoTaskMemFree(stat.pwcsName);
            }

            if (stat.cbSize.QuadPart > MaxFileSizeBytes)
                return E_FAIL;
        }

        LARGE_INTEGER zero = {};
        m_stream->Seek(zero, STREAM_SEEK_SET, nullptr);

        // Read first chunk to find the format when the stream name has no usable extension
        std::vector<char> buffer(1 << 20);
        ULONG read = 0;
        HRESULT hr = m_stream->Read(buffer.data(), ULONG(buffer.size()), &read);
        if (FAILED(hr) || read == 0)
            return E_FAIL;

        *format = Kobi3D::thumbFormatFromPath(toUtf8(streamName.empty() ? L"x" : streamName));
        if (*format == Kobi3D::ThumbFormat::Unknown)
            *format = Kobi3D::thumbFormatFromHeader(buffer.data(), read);

        if (*format == Kobi3D::ThumbFormat::Unknown)
            return E_FAIL;

        wchar_t tempDir[MAX_PATH] = {};
        wchar_t tempName[MAX_PATH] = {};
        if (!GetTempPathW(MAX_PATH, tempDir) || !GetTempFileNameW(tempDir, L"k3d", 0, tempName))
            return E_FAIL;

        DeleteFileW(tempName); // GetTempFileNameW() creates the file, use a name with the right extension
        std::wstring path = tempName;
        const char* ext = Kobi3D::thumbFormatExtension(*format);
        path += std::wstring(ext, ext + strlen(ext));

        HANDLE file = CreateFileW(path.c_str(), GENERIC_WRITE, 0, nullptr, CREATE_ALWAYS, FILE_ATTRIBUTE_TEMPORARY, nullptr);
        if (file == INVALID_HANDLE_VALUE)
            return E_FAIL;

        bool okWrite = true;
        while (read > 0 && okWrite) {
            DWORD written = 0;
            okWrite = WriteFile(file, buffer.data(), read, &written, nullptr) && written == read;
            read = 0;
            hr = m_stream->Read(buffer.data(), ULONG(buffer.size()), &read);
            if (FAILED(hr))
                okWrite = false;
        }

        CloseHandle(file);
        if (!okWrite) {
            DeleteFileW(path.c_str());
            return E_FAIL;
        }

        *tempFile = path;
        return S_OK;
    }

    std::atomic<long> m_refCount{ 1 };
    IStream* m_stream = nullptr;
    std::wstring m_filePath;
};

class ClassFactory : public IClassFactory {
public:
    IFACEMETHODIMP QueryInterface(REFIID riid, void** ppv) override
    {
        static const QITAB qit[] = { QITABENT(ClassFactory, IClassFactory), { nullptr, 0 } };
        return QISearch(this, qit, riid, ppv);
    }

    IFACEMETHODIMP_(ULONG) AddRef() override { return 2; } // Static object
    IFACEMETHODIMP_(ULONG) Release() override { return 1; }

    IFACEMETHODIMP CreateInstance(IUnknown* outer, REFIID riid, void** ppv) override
    {
        if (outer)
            return CLASS_E_NOAGGREGATION;

        auto provider = new (std::nothrow) ThumbnailProvider;
        if (!provider)
            return E_OUTOFMEMORY;

        const HRESULT hr = provider->QueryInterface(riid, ppv);
        provider->Release();
        return hr;
    }

    IFACEMETHODIMP LockServer(BOOL lock) override
    {
        if (lock)
            ++g_dllRefCount;
        else
            --g_dllRefCount;

        return S_OK;
    }
};

ClassFactory g_classFactory;

// OpenCascade DLLs are delay-loaded and searched next to this DLL. The surrogate process
// (dllhost.exe) would otherwise look in its own folder and fail
FARPROC WINAPI delayLoadHook(unsigned notify, PDelayLoadInfo info)
{
    if (notify == dliNotePreLoadLibrary && info && info->szDll) {
        std::wstring path = moduleDirectory() + L"\\";
        const std::string dll = info->szDll;
        path += std::wstring(dll.begin(), dll.end());
        return reinterpret_cast<FARPROC>(LoadLibraryExW(path.c_str(), nullptr, LOAD_WITH_ALTERED_SEARCH_PATH));
    }

    return nullptr;
}

LONG setRegString(HKEY root, const std::wstring& subKey, const wchar_t* name, const std::wstring& value)
{
    HKEY key = nullptr;
    LONG res = RegCreateKeyExW(root, subKey.c_str(), 0, nullptr, 0, KEY_WRITE, nullptr, &key, nullptr);
    if (res == ERROR_SUCCESS) {
        res = RegSetValueExW(
            key, name, 0, REG_SZ,
            reinterpret_cast<const BYTE*>(value.c_str()), DWORD((value.size() + 1) * sizeof(wchar_t))
        );
        RegCloseKey(key);
    }

    return res;
}

const wchar_t* const g_extensions[] = { L".step", L".stp", L".iges", L".igs", L".stl" };
const wchar_t IThumbnailProvider_ShellExKey[] = L"\\ShellEx\\{e357fccd-a995-4576-b01f-234630154e96}";

} // namespace

extern "C" const PfnDliHook __pfnDliNotifyHook2 = delayLoadHook;

BOOL APIENTRY DllMain(HINSTANCE hInstance, DWORD reason, LPVOID)
{
    if (reason == DLL_PROCESS_ATTACH) {
        g_hInstance = hInstance;
        DisableThreadLibraryCalls(hInstance);
    }

    return TRUE;
}

STDAPI DllGetClassObject(REFCLSID clsid, REFIID riid, void** ppv)
{
    if (!IsEqualCLSID(clsid, CLSID_Kobi3DThumbnailProvider))
        return CLASS_E_CLASSNOTAVAILABLE;

    return g_classFactory.QueryInterface(riid, ppv);
}

STDAPI DllCanUnloadNow()
{
    return g_dllRefCount.load() == 0 ? S_OK : S_FALSE;
}

// Per-user registration, for testing outside of the MSIX package only
STDAPI DllRegisterServer()
{
    wchar_t dllPath[MAX_PATH] = {};
    GetModuleFileNameW(g_hInstance, dllPath, MAX_PATH);
    const std::wstring clsidKey = std::wstring(L"Software\\Classes\\CLSID\\") + CLSID_Kobi3DThumbnailProvider_Str;
    LONG res = setRegString(HKEY_CURRENT_USER, clsidKey, nullptr, L"Kobi3D Thumbnail Provider");
    res |= setRegString(HKEY_CURRENT_USER, clsidKey + L"\\InprocServer32", nullptr, dllPath);
    res |= setRegString(HKEY_CURRENT_USER, clsidKey + L"\\InprocServer32", L"ThreadingModel", L"Apartment");
    for (const wchar_t* ext : g_extensions) {
        res |= setRegString(
            HKEY_CURRENT_USER, std::wstring(L"Software\\Classes\\") + ext + IThumbnailProvider_ShellExKey,
            nullptr, CLSID_Kobi3DThumbnailProvider_Str
        );
    }

    SHChangeNotify(SHCNE_ASSOCCHANGED, SHCNF_IDLIST, nullptr, nullptr);
    return res == ERROR_SUCCESS ? S_OK : SELFREG_E_CLASS;
}

STDAPI DllUnregisterServer()
{
    const std::wstring clsidKey = std::wstring(L"Software\\Classes\\CLSID\\") + CLSID_Kobi3DThumbnailProvider_Str;
    RegDeleteTreeW(HKEY_CURRENT_USER, clsidKey.c_str());
    for (const wchar_t* ext : g_extensions)
        RegDeleteTreeW(HKEY_CURRENT_USER, (std::wstring(L"Software\\Classes\\") + ext + IThumbnailProvider_ShellExKey).c_str());

    SHChangeNotify(SHCNE_ASSOCCHANGED, SHCNF_IDLIST, nullptr, nullptr);
    return S_OK;
}
