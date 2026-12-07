# Usage: yakala.ps1 <out.png>            kobiSTEP window
#        yakala.ps1 <out.png> -Explorer  File Explorer window showing the modeller\vitrin folder
param([string]$out, [switch]$Explorer)
Add-Type -AssemblyName System.Drawing
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W {
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr hdc, uint f);
  [DllImport("user32.dll")] public static extern bool GetClientRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool ClientToScreen(IntPtr h, ref POINT p);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern IntPtr FindWindow(string c, string t);
  public struct RECT { public int L, T, R, B; }
  public struct POINT { public int X, Y; }
}
"@
[W]::SetProcessDPIAware() | Out-Null
if ($Explorer) { $h = [IntPtr]((New-Object -ComObject Shell.Application).Windows() | ? { $_.LocationURL -like '*vitrin*' } | select -First 1).HWND }
else { $h = (Get-Process | ? { $_.MainWindowTitle -like 'kobiSTEP*' } | select -First 1).MainWindowHandle }
$wr = New-Object W+RECT; [W]::GetWindowRect($h, [ref]$wr) | Out-Null
$w = $wr.R - $wr.L; $ht = $wr.B - $wr.T
$bmp = New-Object System.Drawing.Bitmap $w, $ht
$g = [System.Drawing.Graphics]::FromImage($bmp)
$hdc = $g.GetHdc(); [W]::PrintWindow($h, $hdc, 2) | Out-Null; $g.ReleaseHdc($hdc)
# crop to client area
$cr = New-Object W+RECT; [W]::GetClientRect($h, [ref]$cr) | Out-Null
$pt = New-Object W+POINT; [W]::ClientToScreen($h, [ref]$pt) | Out-Null
$rect = New-Object System.Drawing.Rectangle ($pt.X - $wr.L), ($pt.Y - $wr.T), $cr.R, $cr.B
$c = $bmp.Clone($rect, $bmp.PixelFormat)
$c.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
"$out $($cr.R)x$($cr.B)"
