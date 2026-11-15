# 트레일러 녹화 도구

Studio 플레이 화면을 ffmpeg로 받아 트레일러를 만드는 도구다. 2026-11-15에 첫 모의 플레이 트레일러(58초, 1280×720, 60fps)를 이 방법으로 만들었다. 완성본은 `media/trailers/`에 있고 git에는 올리지 않는다(`media/`는 `.gitignore`에 있다).

## 준비

- ffmpeg: 이 PC에는 winget `Gyan.FFmpeg.Essentials` 9.0.1이 있다(CEO 승인, 2026-11-15). 스크립트는 `%LOCALAPPDATA%\Microsoft\WinGet\Packages\*FFmpeg*\*\bin\ffmpeg.exe`를 찾아 쓴다.
- Studio 창이 최소화되지 않고 다른 창에 가려지지 않아야 한다. 창을 직접 띄우지 않는다(포커스를 뺏지 않는다). `wincheck.ps1`은 창 위치와 겹친 창 수만 읽고 화면은 찍지 않는다.
- 클립을 둘 폴더를 `TRAILER_DIR` 환경 변수로 준다(없으면 이 폴더). 원본 클립은 무손실이라 크다(1분에 20~40MB).

## 순서

1. Play를 켠다. 클라이언트에서 계정 이름이 보이는 것을 끈다(이 플레이 세션에서만 적용된다).
   ```lua
   local SG = game:GetService("StarterGui")
   for _, t in { Enum.CoreGuiType.PlayerList, Enum.CoreGuiType.Chat, Enum.CoreGuiType.EmotesMenu } do SG:SetCoreGuiEnabled(t, false) end
   local hum = game.Players.LocalPlayer.Character:FindFirstChildOfClass("Humanoid")
   hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
   hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOff
   ```
2. 게임 화면의 위치를 잰다. 클라이언트 PlayerGui에 화면을 다 덮는 분홍(255, 0, 255) ScreenGui(`IgnoreGuiInset = true`)를 잠깐 띄우고, Studio 창 영역을 한 장 받아 분홍 픽셀의 경계 상자를 계산한 뒤 바로 지운다(사진은 보지 않는다). 11-15 값: 창 (135, 73) 크기 1296×930, 게임 화면은 창 기준 (294, 175) 크기 788×675, 화면 기준 (429, 248).
   - `rec.sh`와 `wincheck.ps1`에는 이 값이 그대로 적혀 있다. 창을 옮기거나 크기를 바꾸면 다시 재고 두 파일의 숫자를 고친다.
3. 녹화: `bash rec.sh <이름> <초>`를 백그라운드로 띄우고 바로 카메라나 입력을 움직인다. 창이 제자리에 없거나 가려지면 녹화하지 않고 끝난다.
4. 카메라 장면은 느린 동작으로 찍는다. **Studio는 포커스가 없으면 15fps로만 그린다.** 카메라 경로를 4배 느리게 돌려 찍고 `MPD_HI=400 MPD_LO=200 bash edit.sh fast <입력> <출력>`으로 겹친 프레임을 버려 60fps로 다시 놓는다(16:9로 자르고 1280×720으로 키운다). 카메라는 클라이언트에서 `CameraType = Scriptable`로 두고 `RenderStepped`마다 `CFrame`을 쓴다(끝나면 `Custom`으로 되돌린다). HUD는 찍는 동안 ScreenGui·BillboardGui의 `Enabled`를 껐다가 되돌린다.
5. 플레이 장면은 실제 속도로 찍는다(15fps로 찍힌다. 60fps로 찍으려면 CEO가 Studio 창을 한 번 눌러 포커스를 줘야 한다).
   - 걷기: `character_navigation`(좌표). 'Path Blocked'가 나오면 중간 지점을 하나 거친다.
   - 채굴: `user_keyboard_input`으로 `ButtonR2`를 `keyDown` → `wait` → `keyUp`. 마우스 도구(`user_mouse_input`)는 화면에 손 모양과 빨간 원을 그려서 영상에 찍힌다.
   - 판매: 상인 12스터드 안에서 `E`. 상점: `B`(어디서나). 상점 버튼은 `user_mouse_input`의 `instance_path`로 누른다(예: `LocalPlayer.PlayerGui.Shop.Canvas.Panel.Face.CardScroller.Card_2.Face.Action.BuyButton`).
   - 상태 읽기와 QA: 서버에서 `ServerStorage.DebugBridge:Invoke("state", {})`, `Invoke("setTier", { kind = "Pickaxe", tier = 1 })`(kind는 `Pickaxe`·`Bag`처럼 첫 글자가 대문자다).
6. 조립: `build.sh`가 구간을 자르고 자막을 넣어 이어 붙인다(구간 시각과 자막은 스크립트 안에 있다). `edit.sh sheet`로 검토용 미리보기를 만든다.

## v2에서 바꾼 것 (2026-11-15 16:13~16:26)

- CEO가 Studio 창을 최대화하고 **창 제목 줄**을 눌러 포커스를 줬다(3D 화면을 누르면 부품이 선택되거나 움직일 수 있어 제목 줄을 부탁한다). 그러면 게임 화면이 커지고(1428×793, 화면 기준 (286, 167)) 60fps로 그린다. 찍는 동안 다른 창을 누르면 다시 15fps가 된다.
- `rec2.sh <이름> <초> <x> <y> <w> <h>`: 플레이 장면용. Studio가 맨 앞이고 최대화돼 있을 때만 60fps로 받는다. 이 PC에서 `gdigrab`은 이 크기를 초당 약 38장밖에 못 받았다. 다음에는 `ddagrab`(Desktop Duplication)을 써 본다.
- `rec3.sh <이름> <초> <x> <y> <w> <h>`: 카메라 장면용(무손실 30fps). 포커스가 없어도 된다.
- 카메라 장면은 **자세 하나를 60ms 이상 화면에 두고 다음 자세로 넘어가게** 돌린다(`repeat RenderStepped:Wait() until os.clock() - last >= 0.060`). 그리는 속도가 15fps든 60fps든 자세 하나가 약 66.7ms라, 받은 영상을 `setpts=PTS/4,fps=60`으로 시간 기준으로 다시 놓으면 자세 하나가 완성본의 한 프레임이 된다. 포커스가 있을 때는 세상의 다른 움직임 때문에 겹친 프레임이 똑같지 않아 `mpdecimate`가 맞지 않는다.
- 한 번에 두 장면을 찍을 때는 사이에 3초 동안 검은 화면을 넣고 `blackdetect`로 나눈다.
- 새 프로필(Play를 새로 켠 직후)에서 찍으면 첫 목표 알림과 한 방 풀 연출(처음 3번)이 모두 나온다.
- `build2.sh`가 v2 조립본이다(구간 시각은 11-15 원본 클립 기준).

## 주의

- 영상에는 CEO의 아바타 모습이 나온다. 계정 이름은 나오지 않게 1번을 꼭 하고, 완성본을 미리보기 시트로 확인한다.
- 게임 화면 영역만 받는다. 화면 전체나 다른 창은 받지 않는다.
- 더 큰 화면으로 찍으려면 CEO가 Studio 창을 최대화한 뒤 2번을 다시 한다.
- Play에서 한 변경(이름표, 카메라, QA 명령)은 Play를 멈추면 사라진다. 멈춘 뒤 Edit의 스크립트 요약(`sigs_digest`)이 그대로인지 확인한다.
