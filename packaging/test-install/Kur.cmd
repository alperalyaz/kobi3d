@echo off
rem kobiSTEP test kurulumu: test sertifikasini guvenilir yapar ve paketi kurar.
rem Cift tiklayin; yonetici izni istenir.
net session >nul 2>&1
if errorlevel 1 (
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "Import-Certificate -FilePath (Get-ChildItem *.cer | Select-Object -First 1).FullName -CertStoreLocation Cert:\LocalMachine\TrustedPeople | Out-Null;" ^
  "Get-AppxPackage *kobiSTEP* | Remove-AppxPackage;" ^
  "Add-AppxPackage -Path (Get-ChildItem *.msix | Select-Object -First 1).FullName;" ^
  "Write-Host 'kobiSTEP kuruldu. Baslat menusunden acabilirsiniz.'"
pause
