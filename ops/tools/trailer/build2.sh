#!/bin/bash
# 트레일러 v2 조립(큰 화면, 60fps): 둘러보기 -> 채굴 -> 가방 가득 -> 판매 -> 가방 구매 -> 곡괭이 구매 -> 한 방 채굴 -> 마무리.
# 쓰는 법: bash build2.sh  (클립 폴더의 H_fly.mp4, H_orbit.mp4, G_gameplay.mp4를 읽어 out2/ 에 만든다)
set -e
SP="${TRAILER_DIR:-$(cd "$(dirname "$0")" && pwd)}"
FF=$(ls "$LOCALAPPDATA/Microsoft/WinGet/Packages/"*FFmpeg*/*/bin/ffmpeg.exe | head -1)
cd "$SP"
mkdir -p out2
FONT="fontfile='C\:/Windows/Fonts/malgunbd.ttf'"
ENC="-c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 60 -an -movflags +faststart"

printf 'SIMPLE MINER TYCOON' > t_title.txt
printf '존 1 · 초원 채석장' > t_sub.txt
printf '광석을 캐고' > t_c1.txt
printf '가방을 가득 채우고' > t_c2.txt
printf '상인에게 팔고' > t_c3.txt
printf '가방을 넓히고' > t_c4a.txt
printf '더 좋은 곡괭이를 사서' > t_c4b.txt
printf '한 방에 깬다' > t_c5.txt
printf '1주 차 프로토타입 · 개발 중 화면' > t_end1.txt
printf '2026-11-15 · 모의 플레이 녹화' > t_end2.txt

fade() { echo "if(lt(t,$1),0,if(lt(t,$1+0.5),(t-$1)/0.5,if(lt(t,$2),1,if(lt(t,$2+0.5),($2+0.5-t)/0.5,0))))"; }

# 1) 둘러보기 + 제목 (H_fly.mp4는 이미 1280x720 60fps)
"$FF" -hide_banner -loglevel error -y -i H_fly.mp4 -filter_complex "[0:v]trim=start=0:end=14.6,setpts=PTS-STARTPTS,fps=60,fade=t=in:st=0:d=0.8,drawtext=$FONT:textfile=t_title.txt:fontsize=74:fontcolor=white:borderw=4:bordercolor=black@0.55:x=(w-text_w)/2:y=h*0.36:alpha='$(fade 0.6 3.4)',drawtext=$FONT:textfile=t_sub.txt:fontsize=38:fontcolor=white:borderw=3:bordercolor=black@0.55:x=(w-text_w)/2:y=h*0.36+100:alpha='$(fade 1.1 3.4)'[v]" -map "[v]" $ENC out2/s1.mp4

# 플레이 구간: 1428x792 -> 가운데 1408x792 -> 1280x720, 아래쪽 자막
seg() { # 입력 시작 끝 자막파일 출력
  local D
  D=$(python -I -c "print($3-$2)")
  "$FF" -hide_banner -loglevel error -y -i "$1" -filter_complex "[0:v]trim=start=$2:end=$3,setpts=PTS-STARTPTS,fps=60,crop=1408:792:10:0,scale=1280:720:flags=lanczos,drawtext=$FONT:textfile=$4:fontsize=48:fontcolor=white:borderw=4:bordercolor=black@0.65:x=(w-text_w)/2:y=h-150:alpha='$(fade 0.2 $(python -I -c "print($D-0.8)"))'[v]" -map "[v]" $ENC "out2/$5"
}
seg G_gameplay.mp4 9.5   18.0  t_c1.txt  s2.mp4
seg G_gameplay.mp4 67.0  74.5  t_c2.txt  s3.mp4
seg G_gameplay.mp4 109.8 115.6 t_c3.txt  s4.mp4
seg G_gameplay.mp4 133.8 138.8 t_c4a.txt s5a.mp4
seg G_gameplay.mp4 138.8 145.8 t_c4b.txt s5b.mp4
seg G_gameplay.mp4 158.6 164.9 t_c5.txt  s6.mp4

# 7) 마무리
"$FF" -hide_banner -loglevel error -y -i H_orbit.mp4 -filter_complex "[0:v]trim=start=0:end=8.7,setpts=PTS-STARTPTS,fps=60,drawtext=$FONT:textfile=t_title.txt:fontsize=64:fontcolor=white:borderw=4:bordercolor=black@0.55:x=(w-text_w)/2:y=h*0.30:alpha='$(fade 1.2 7.7)',drawtext=$FONT:textfile=t_end1.txt:fontsize=36:fontcolor=white:borderw=2:bordercolor=black@0.55:box=1:boxcolor=black@0.5:boxborderw=12:x=(w-text_w)/2:y=h*0.30+104:alpha='$(fade 1.8 7.7)',drawtext=$FONT:textfile=t_end2.txt:fontsize=28:fontcolor=white:borderw=2:bordercolor=black@0.55:box=1:boxcolor=black@0.5:boxborderw=10:x=(w-text_w)/2:y=h*0.30+172:alpha='$(fade 2.2 7.7)',fade=t=out:st=7.8:d=0.9[v]" -map "[v]" $ENC out2/s7.mp4

printf "file 's1.mp4'\nfile 's2.mp4'\nfile 's3.mp4'\nfile 's4.mp4'\nfile 's5a.mp4'\nfile 's5b.mp4'\nfile 's6.mp4'\nfile 's7.mp4'\n" > out2/list.txt
"$FF" -hide_banner -loglevel error -y -f concat -safe 0 -i out2/list.txt -c copy -movflags +faststart out2/SimpleMinerTycoon_trailer_2026-11-15_v2.mp4
"$(dirname "$FF")/ffprobe.exe" -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate,nb_frames -of default=nw=1 out2/SimpleMinerTycoon_trailer_2026-11-15_v2.mp4
"$FF" -hide_banner -loglevel error -i out2/SimpleMinerTycoon_trailer_2026-11-15_v2.mp4 -vf "fps=1/2,scale=400:225,drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='%{eif\:t\:d}':x=4:y=h-22:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.6,tile=6x6" -frames:v 1 -q:v 4 -y out2/final_sheet.jpg
