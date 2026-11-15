# Studio 창의 위치와, 그 위에 겹친 보이는 창이 있는지 본다(화면은 찍지 않고 다른 창 제목도 읽지 않는다).
Add-Type @"
using System;
using System.Runtime.InteropServices;
public class W2 {
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern IntPtr GetWindow(IntPtr h, uint cmd);
  [DllImport("user32.dll")] public static extern IntPtr GetTopWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern int GetWindowTextLength(IntPtr h);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("dwmapi.dll")] public static extern int DwmGetWindowAttribute(IntPtr h, int attr, out int v, int size);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
}
"@
[void][W2]::SetProcessDPIAware()
$p = Get-Process RobloxStudioBeta -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if (-not $p) { "NOSTUDIO"; exit }
$h = $p.MainWindowHandle
$r = New-Object W2+RECT
[void][W2]::GetWindowRect($h, [ref]$r)
# 게임 화면 영역(창 기준 294,175 크기 788x675)
$vx = $r.L + 294; $vy = $r.T + 175; $vr = $vx + 788; $vb = $vy + 675
$above = 0; $cur = [W2]::GetTopWindow([IntPtr]::Zero)
while ($cur -ne [IntPtr]::Zero -and $cur -ne $h) {
  if ([W2]::IsWindowVisible($cur) -and -not [W2]::IsIconic($cur) -and [W2]::GetWindowTextLength($cur) -gt 0) {
    $cl = 0; [void][W2]::DwmGetWindowAttribute($cur, 14, [ref]$cl, 4)
    $q = New-Object W2+RECT; [void][W2]::GetWindowRect($cur, [ref]$q)
    $ix = [Math]::Min($q.R, $vr) - [Math]::Max($q.L, $vx); $iy = [Math]::Min($q.B, $vb) - [Math]::Max($q.T, $vy)
    if ($cl -eq 0 -and $ix -gt 0 -and $iy -gt 0) { $above++ }
  }
  $cur = [W2]::GetWindow($cur, 2)
}
"minimized=$([W2]::IsIconic($h)) rect=$($r.L),$($r.T),$($r.R),$($r.B) view=$vx,$vy overlapAbove=$above"
