/****************************************************************************
** Kobi3D: CI smoke test for the thumbnail COM DLL
** Usage: kobi3d-thumbtest <Kobi3DThumbnail.dll> <cad file> <out.bmp>
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include <windows.h>
#include <shlwapi.h>
#include <thumbcache.h>
#include <chrono>
#include <cstdio>

static const CLSID CLSID_Kobi3DThumbnailProvider =
    { 0xf9f629d6, 0xf587, 0x42a7, { 0x8c, 0x87, 0x88, 0x99, 0x48, 0x6e, 0xc4, 0x5a } };

int wmain(int argc, wchar_t* argv[])
{
    if (argc < 4)
        return 2;

    CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);
    HMODULE dll = LoadLibraryExW(argv[1], nullptr, LOAD_WITH_ALTERED_SEARCH_PATH);
    if (!dll) { printf("LoadLibrary failed %lu\n", GetLastError()); return 1; }

    using FnGetClassObject = HRESULT(STDAPICALLTYPE*)(REFCLSID, REFIID, void**);
    auto fn = reinterpret_cast<FnGetClassObject>(GetProcAddress(dll, "DllGetClassObject"));
    IClassFactory* factory = nullptr;
    if (!fn || FAILED(fn(CLSID_Kobi3DThumbnailProvider, IID_IClassFactory, reinterpret_cast<void**>(&factory)))) {
        printf("DllGetClassObject failed\n");
        return 1;
    }

    IInitializeWithStream* init = nullptr;
    factory->CreateInstance(nullptr, IID_IInitializeWithStream, reinterpret_cast<void**>(&init));
    IStream* stream = nullptr;
    if (!init || FAILED(SHCreateStreamOnFileEx(argv[2], STGM_READ, 0, FALSE, nullptr, &stream))) {
        printf("Stream init failed\n");
        return 1;
    }

    init->Initialize(stream, STGM_READ);
    IThumbnailProvider* provider = nullptr;
    init->QueryInterface(IID_IThumbnailProvider, reinterpret_cast<void**>(&provider));
    HBITMAP hbmp = nullptr;
    WTS_ALPHATYPE alpha = WTSAT_UNKNOWN;
    const auto t0 = std::chrono::steady_clock::now();
    const HRESULT hr = provider->GetThumbnail(256, &hbmp, &alpha);
    const double ms = std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - t0).count();
    printf("GetThumbnail hr=0x%08lx time=%.0f ms\n", hr, ms);
    if (FAILED(hr))
        return 1;

    // Save as 32bit BMP
    BITMAP bm = {};
    GetObject(hbmp, sizeof(bm), &bm);
    BITMAPINFOHEADER bih = { sizeof(bih), bm.bmWidth, -bm.bmHeight, 1, 32, BI_RGB };
    const DWORD size = DWORD(bm.bmWidth) * bm.bmHeight * 4;
    BITMAPFILEHEADER bfh = { 0x4D42, DWORD(sizeof(bfh) + sizeof(bih) + size), 0, 0, DWORD(sizeof(bfh) + sizeof(bih)) };
    FILE* f = _wfopen(argv[3], L"wb");
    fwrite(&bfh, sizeof(bfh), 1, f);
    fwrite(&bih, sizeof(bih), 1, f);
    fwrite(bm.bmBits, 1, size, f);
    fclose(f);
    printf("Saved %dx%d\n", bm.bmWidth, bm.bmHeight);
    return 0;
}
