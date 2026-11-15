#!/bin/bash
# 쓰는 법: bash rec2.sh <이름> <초> <x> <y> <w> <h>
# Studio 창이 맨 앞(포커스)이고 최대화돼 있을 때만 게임 화면 영역을 60fps로 녹화한다.
SP="$(cd "$(dirname "$0")" && pwd)"
FF=$(ls "$LOCALAPPDATA/Microsoft/WinGet/Packages/"*FFmpeg*/*/bin/ffmpeg.exe | head -1)
CHK=$(powershell.exe -NoProfile -ExecutionPolicy Bypass -Command '
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W5 {
  [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
}
"@
$p = Get-Process RobloxStudioBeta -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if (-not $p) { "NOSTUDIO" } else { "fg=" + ([W5]::GetForegroundWindow() -eq $p.MainWindowHandle) + " max=" + [W5]::IsZoomed($p.MainWindowHandle) }
' | tr -d '\r')
echo "$CHK"
case "$CHK" in
  *"fg=True max=True"*) ;;
  *) echo "ABORT: Studio 창이 맨 앞이 아니거나 최대화가 풀렸다"; exit 1 ;;
esac
echo "rec start $1 $(date +%H:%M:%S)"
"$FF" -hide_banner -loglevel error -f gdigrab -draw_mouse 0 -framerate 60 -offset_x "$3" -offset_y "$4" -video_size "${5}x${6}" -i desktop -t "$2" -c:v libx264 -preset ultrafast -crf 12 -pix_fmt yuv420p -y "$SP/$1.mp4"
echo "rec done $1 $(date +%H:%M:%S)"
