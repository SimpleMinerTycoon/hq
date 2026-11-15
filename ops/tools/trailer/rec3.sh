#!/bin/bash
# 쓰는 법: bash rec3.sh <이름> <초> <x> <y> <w> <h>
# 느린 동작 카메라 장면용: 게임 화면 영역을 무손실 30fps로 받는다(나중에 겹친 프레임을 버리고 60fps로 다시 놓는다).
# 게임 화면 영역 위에 다른 창이 겹쳐 있으면 녹화하지 않는다(포커스는 없어도 된다).
SP="$(cd "$(dirname "$0")" && pwd)"
FF=$(ls "$LOCALAPPDATA/Microsoft/WinGet/Packages/"*FFmpeg*/*/bin/ffmpeg.exe | head -1)
CHK=$(VX=$3 VY=$4 VW=$5 VH=$6 powershell.exe -NoProfile -ExecutionPolicy Bypass -Command '
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W6 {
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern IntPtr GetWindow(IntPtr h, uint cmd);
  [DllImport("user32.dll")] public static extern IntPtr GetTopWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern int GetWindowTextLength(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("dwmapi.dll")] public static extern int DwmGetWindowAttribute(IntPtr h, int attr, out int v, int size);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
}
"@
[void][W6]::SetProcessDPIAware()
$p = Get-Process RobloxStudioBeta -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if (-not $p) { "NOSTUDIO"; exit }
$h = $p.MainWindowHandle
$vx = [int]$env:VX; $vy = [int]$env:VY; $vr = $vx + [int]$env:VW; $vb = $vy + [int]$env:VH
$r = New-Object W6+RECT; [void][W6]::GetWindowRect($h, [ref]$r)
$inside = ($r.L -le $vx) -and ($r.T -le $vy) -and ($r.R -ge $vr) -and ($r.B -ge $vb)
$above = 0; $cur = [W6]::GetTopWindow([IntPtr]::Zero)
while ($cur -ne [IntPtr]::Zero -and $cur -ne $h) {
  if ([W6]::IsWindowVisible($cur) -and -not [W6]::IsIconic($cur) -and [W6]::GetWindowTextLength($cur) -gt 0) {
    $cl = 0; [void][W6]::DwmGetWindowAttribute($cur, 14, [ref]$cl, 4)
    $q = New-Object W6+RECT; [void][W6]::GetWindowRect($cur, [ref]$q)
    $ix = [Math]::Min($q.R, $vr) - [Math]::Max($q.L, $vx); $iy = [Math]::Min($q.B, $vb) - [Math]::Max($q.T, $vy)
    if ($cl -eq 0 -and $ix -gt 0 -and $iy -gt 0) { $above++ }
  }
  $cur = [W6]::GetWindow($cur, 2)
}
"min=" + [W6]::IsIconic($h) + " inside=" + $inside + " overlapAbove=" + $above + " fg=" + ([W6]::GetForegroundWindow() -eq $h)
' | tr -d '\r')
echo "$CHK"
case "$CHK" in
  *"min=False inside=True overlapAbove=0"*) ;;
  *) echo "ABORT: Studio 창이 가려졌거나 옮겨졌다"; exit 1 ;;
esac
echo "rec start $1 $(date +%H:%M:%S)"
"$FF" -hide_banner -loglevel error -f gdigrab -draw_mouse 0 -framerate 30 -offset_x "$3" -offset_y "$4" -video_size "${5}x${6}" -i desktop -t "$2" -c:v libx264 -preset ultrafast -qp 0 -pix_fmt yuv444p -y "$SP/$1.mp4"
echo "rec done $1 $(date +%H:%M:%S)"
