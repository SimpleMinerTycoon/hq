#!/bin/bash
# 트레일러 편집 도구.
#   bash edit.sh fast <입력> <출력> [crop_y]        느린 동작 카메라 장면: 겹친 프레임을 버리고 60fps로 다시 놓는다(16:9 자르기 + 1280x720)
#   bash edit.sh sheet <입력> <출력.jpg> <칸수> [fps]  검토용 미리보기 시트(가로 4칸)
#   bash edit.sh info <입력>
SP="${TRAILER_DIR:-$(cd "$(dirname "$0")" && pwd)}"   # 클립을 두는 폴더(기본: 이 스크립트가 있는 폴더)
FF=$(ls "$LOCALAPPDATA/Microsoft/WinGet/Packages/"*FFmpeg*/*/bin/ffmpeg.exe | head -1)
FP="$(dirname "$FF")/ffprobe.exe"
cd "$SP" || exit 1
case "$1" in
  fast)
    CY=${4:-115}
    "$FF" -hide_banner -loglevel error -i "$2" -vf "mpdecimate=hi=${MPD_HI:-200}:lo=${MPD_LO:-100}:frac=${MPD_FRAC:-0.05},setpts=N/60/TB,crop=788:444:0:${CY},scale=1280:720:flags=lanczos" -r 60 -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -an -y "$3"
    "$FP" -v error -show_entries format=duration -show_entries stream=nb_frames,r_frame_rate -of default=nw=1 "$3"
    ;;
  sheet)
    N=$4
    D=$("$FP" -v error -show_entries format=duration -of default=nw=1:nk=1 "$2")
    FPS=$(python -I -c "print(max(0.05, ($N)/float('$D')))")
    ROWS=$(( (N + 3) / 4 ))
    "$FF" -hide_banner -loglevel error -i "$2" -vf "fps=${FPS},scale=400:-1,tile=4x${ROWS}" -frames:v 1 -q:v 4 -y "$3"
    ls -la "$3" | awk '{print $5, $9}'
    ;;
  info)
    "$FP" -v error -show_entries format=duration,size -show_entries stream=width,height,nb_frames,r_frame_rate -of default=nw=1 "$2"
    ;;
esac
