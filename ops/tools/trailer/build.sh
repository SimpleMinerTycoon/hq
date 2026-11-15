#!/bin/bash
# 트레일러 조립: 둘러보기 -> 채굴 -> 가방 가득 -> 판매 -> 상점 구매 -> 한 방 채굴 -> 마무리.
# 쓰는 법: bash build.sh  (trailer 폴더의 원본 클립을 읽어 out/ 에 구간 파일과 최종 파일을 만든다)
set -e
SP="${TRAILER_DIR:-$(cd "$(dirname "$0")" && pwd)}"   # 클립을 두는 폴더(기본: 이 스크립트가 있는 폴더)
FF=$(ls "$LOCALAPPDATA/Microsoft/WinGet/Packages/"*FFmpeg*/*/bin/ffmpeg.exe | head -1)
cd "$SP"
mkdir -p out
FONT="fontfile='C\:/Windows/Fonts/malgunbd.ttf'"
ENC="-c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 60 -an -movflags +faststart"

printf 'SIMPLE MINER TYCOON' > t_title.txt
printf '존 1 · 초원 채석장' > t_sub.txt
printf '광석을 캐고' > t_c1.txt
printf '가방을 가득 채우고' > t_c2.txt
printf '상인에게 팔고' > t_c3.txt
printf '더 좋은 곡괭이를 사서' > t_c4.txt
printf '한 방에 깬다' > t_c5.txt
printf '1주 차 프로토타입 · 개발 중 화면' > t_end1.txt
printf '2026-11-15 · 모의 플레이 녹화' > t_end2.txt

# 글자가 서서히 나타났다 사라지는 식(a초에 나타나기 시작, b초부터 사라짐, 각 0.6초)
fade() { echo "if(lt(t,$1),0,if(lt(t,$1+0.6),(t-$1)/0.6,if(lt(t,$2),1,if(lt(t,$2+0.6),($2+0.6-t)/0.6,0))))"; }

# 1) 둘러보기 + 제목
"$FF" -hide_banner -loglevel error -y -i A2_fast_400.mp4 -filter_complex "[0:v]trim=start=0.5:end=15.9,setpts=PTS-STARTPTS,fps=60,fade=t=in:st=0:d=0.8,drawtext=$FONT:textfile=t_title.txt:fontsize=74:fontcolor=white:borderw=4:bordercolor=black@0.55:x=(w-text_w)/2:y=h*0.36:alpha='$(fade 0.9 4.6)',drawtext=$FONT:textfile=t_sub.txt:fontsize=38:fontcolor=white:borderw=3:bordercolor=black@0.55:x=(w-text_w)/2:y=h*0.36+100:alpha='$(fade 1.5 4.6)'[v]" -map "[v]" $ENC out/s1.mp4

# 플레이 구간: 흐린 배경 위에 원본 비율로 올리고 아래에 자막
seg() { # 입력 시작 끝 자막파일 출력
  local D
  D=$(python -I -c "print($3-$2)")
  "$FF" -hide_banner -loglevel error -y -i "$1" -filter_complex "[0:v]trim=start=$2:end=$3,setpts=PTS-STARTPTS,fps=60,split[a][b];[a]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,boxblur=24:2,eq=brightness=-0.22:saturation=0.8[bg];[b]scale=842:720:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0,drawtext=$FONT:textfile=$4:fontsize=46:fontcolor=white:borderw=4:bordercolor=black@0.6:x=(w-text_w)/2:y=h-98:alpha='$(fade 0.25 $(python -I -c "print($D-0.9)"))'[v]" -map "[v]" $ENC "out/$5"
}
seg M1_mining.mp4   7.0  15.0 t_c1.txt s2.mp4
seg B2_gameplay.mp4 60.0 66.0 t_c2.txt s3.mp4
seg B2_gameplay.mp4 97.5 103.0 t_c3.txt s4.mp4
seg B2_gameplay.mp4 110.0 119.0 t_c4.txt s5.mp4
seg M2_onehit.mp4   12.0 18.0 t_c5.txt s6.mp4

# 7) 마무리
"$FF" -hide_banner -loglevel error -y -i C_fast.mp4 -filter_complex "[0:v]trim=start=0:end=8.5,setpts=PTS-STARTPTS,fps=60,drawtext=$FONT:textfile=t_title.txt:fontsize=64:fontcolor=white:borderw=4:bordercolor=black@0.55:x=(w-text_w)/2:y=h*0.30:alpha='$(fade 1.2 7.6)',drawtext=$FONT:textfile=t_end1.txt:fontsize=36:fontcolor=white:borderw=2:bordercolor=black@0.55:box=1:boxcolor=black@0.5:boxborderw=12:x=(w-text_w)/2:y=h*0.30+104:alpha='$(fade 1.8 7.6)',drawtext=$FONT:textfile=t_end2.txt:fontsize=28:fontcolor=white:borderw=2:bordercolor=black@0.55:box=1:boxcolor=black@0.5:boxborderw=10:x=(w-text_w)/2:y=h*0.30+172:alpha='$(fade 2.2 7.6)',fade=t=out:st=7.6:d=0.9[v]" -map "[v]" $ENC out/s7.mp4

printf "file 's1.mp4'\nfile 's2.mp4'\nfile 's3.mp4'\nfile 's4.mp4'\nfile 's5.mp4'\nfile 's6.mp4'\nfile 's7.mp4'\n" > out/list.txt
"$FF" -hide_banner -loglevel error -y -f concat -safe 0 -i out/list.txt -c copy -movflags +faststart out/SimpleMinerTycoon_trailer_2026-11-15.mp4
"$(dirname "$FF")/ffprobe.exe" -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate,nb_frames -of default=nw=1 out/SimpleMinerTycoon_trailer_2026-11-15.mp4
