; Per-user Windows installer(no admin rights needed). Built by CI with:
; iscc /DAppName=... /DAppVersion=... /DSrcDir=... setup.iss
#define ThumbDll "Kobi3DThumbnail.dll"

[Setup]
AppId={{6C0D7A52-4E1B-4F3A-9C59-0B4E8E2A3D11}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher=Hidroteknik
AppPublisherURL=https://www.hidroteknik.si
AppSupportURL=https://github.com/alperalyaz/kobi3d
DefaultDirName={autopf}\{#AppName}
DisableProgramGroupPage=yes
DisableDirPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir=..\..\dist
OutputBaseFilename={#AppName}-Kurulum-{#AppVersion}
SetupIconFile=..\..\images\appicon.ico
UninstallDisplayIcon={app}\{#AppName}.exe
Compression=lzma2/max
SolidCompression=yes
ChangesAssociations=yes
WizardStyle=modern
CloseApplications=yes
; Only running copies of the program are asked to close, not dllhost.exe(COM Surrogate) holding the thumbnail DLL
CloseApplicationsFilter=*.exe

[Languages]
Name: "tr"; MessagesFile: "compiler:Languages\Turkish.isl"
Name: "en"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "{#SrcDir}\*"; DestDir: "{app}"; Excludes: "{#ThumbDll}"; Flags: recursesubdirs ignoreversion
; Explorer thumbnails: the handler and its own copy of the DLLs it needs, in a folder named after the
; version. Explorer(COM Surrogate) may keep the previous one loaded, a new folder avoids any conflict
Source: "{#ThumbDir}\*"; DestDir: "{app}\thumbnail-{#AppVersion}"; Excludes: "{#ThumbDll}"; Flags: ignoreversion
Source: "{#ThumbDir}\{#ThumbDll}"; DestDir: "{app}\thumbnail-{#AppVersion}"; Flags: ignoreversion regserver uninsrestartdelete

[InstallDelete]
; Older thumbnail handlers(anything still in use is skipped)
Type: files; Name: "{app}\Kobi3DThumbnail*.dll"
Type: filesandordirs; Name: "{app}\thumbnail-*"

[UninstallDelete]
Type: filesandordirs; Name: "{app}\thumbnail-*"

[Icons]
Name: "{autoprograms}\{#AppName}"; Filename: "{app}\{#AppName}.exe"
Name: "{autodesktop}\{#AppName}"; Filename: "{app}\{#AppName}.exe"; Tasks: desktopicon

[Registry]
Root: HKCU; Subkey: "Software\Classes\{#AppName}.cad"; ValueType: string; ValueData: "3D CAD"; Flags: uninsdeletekey
Root: HKCU; Subkey: "Software\Classes\{#AppName}.cad\DefaultIcon"; ValueType: string; ValueData: """{app}\{#AppName}.exe"",0"
Root: HKCU; Subkey: "Software\Classes\{#AppName}.cad\shell\open\command"; ValueType: string; ValueData: """{app}\{#AppName}.exe"" ""%1"""
Root: HKCU; Subkey: "Software\Classes\.step\OpenWithProgids"; ValueType: string; ValueName: "{#AppName}.cad"; ValueData: ""; Flags: uninsdeletevalue
Root: HKCU; Subkey: "Software\Classes\.stp\OpenWithProgids"; ValueType: string; ValueName: "{#AppName}.cad"; ValueData: ""; Flags: uninsdeletevalue
Root: HKCU; Subkey: "Software\Classes\.iges\OpenWithProgids"; ValueType: string; ValueName: "{#AppName}.cad"; ValueData: ""; Flags: uninsdeletevalue
Root: HKCU; Subkey: "Software\Classes\.igs\OpenWithProgids"; ValueType: string; ValueName: "{#AppName}.cad"; ValueData: ""; Flags: uninsdeletevalue
Root: HKCU; Subkey: "Software\Classes\.stl\OpenWithProgids"; ValueType: string; ValueName: "{#AppName}.cad"; ValueData: ""; Flags: uninsdeletevalue

[Run]
Filename: "{app}\{#AppName}.exe"; Description: "{cm:LaunchProgram,{#AppName}}"; Flags: nowait postinstall skipifsilent

[Code]
// Explorer thumbnails run kobiSTEP DLLs inside dllhost.exe(COM Surrogate), which keeps them locked.
// Stop only this user's dllhost processes that loaded a DLL from the install folder
function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  ResultCode: Integer;
  Cmd: String;
begin
  Cmd := '-NoProfile -ExecutionPolicy Bypass -Command "$d = ''' + ExpandConstant('{app}') + '''; ' +
    'Get-Process dllhost -ErrorAction SilentlyContinue | Where-Object { try { @($_.Modules | Where-Object { $_.FileName -like ($d + ''*'') }).Count -gt 0 } catch { $false } } | Stop-Process -Force -ErrorAction SilentlyContinue"';
  Exec('powershell.exe', Cmd, '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
  Sleep(500);
  Result := '';
end;
