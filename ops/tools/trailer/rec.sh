#!/bin/bash
# 쓰는 법: bash rec.sh <이름> <초>
# Studio 창이 제자리에 있고 게임 화면 위에 다른 창이 없을 때만 게임 화면 영역(788x674)을 녹화한다.
SP="${TRAILER_DIR:-$(cd "$(dirname "$0")" && pwd)}"   # 클립을 두는 폴더(기본: 이 스크립트가 있는 폴더)
FF=$(ls "$LOCALAPPDATA/Microsoft/WinGet/Packages/"*FFmpeg*/*/bin/ffmpeg.exe | head -1)
CHK=$(powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$SP/wincheck.ps1" | tr -d '\r')
echo "$CHK"
case "$CHK" in
  *"minimized=False"*"view=429,248 overlapAbove=0"*) ;;
  *) echo "ABORT: Studio 창이 가려졌거나 옮겨졌다"; exit 1 ;;
esac
echo "rec start $1 $(date +%H:%M:%S)"
"$FF" -hide_banner -loglevel error -f gdigrab -draw_mouse 0 -framerate 30 -offset_x 429 -offset_y 248 -video_size 788x674 -i desktop -t "$2" -c:v libx264 -preset ultrafast -qp 0 -pix_fmt yuv444p -y "$SP/$1.mp4"
echo "rec done $1 $(date +%H:%M:%S)"
