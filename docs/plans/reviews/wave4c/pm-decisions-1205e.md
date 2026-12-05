### 10.12 PM 판정 W4-132~W4-136 (2026-12-05 오후, 4c 1차 구현과 단위 검수 뒤)

4c 1차 구현(단위 열둘)과 단위 검수, 스캐너 단위(SC)가 끝난 뒤의 판정이다. 20행 가운데 18행은 계획대로 들어갔고 검수를 통과했다. 남은 것은 둘이다: C4-03(깨지는 소리)은 확인 절차의 결함 때문에 멈췄고, C4-17(배너 제목)은 계획에 적힌 방법이 영어 배너에서 통하지 않았다. 둘 다 단위의 잘못이 아니라 계획(PM 몫)의 잘못이라 '4c-2'로 다시 고친다. CEO가 PM에게 맡긴 결정이다("알아서 최적화로 진행해"). 보안 값은 숫자로 적지 않는다. 이 절이 10.0~10.11과 다르면 이 절이 이긴다.

| 번호 | 판정 |
|---|---|
| W4-132 | **스캐너 v1.3을 받는다.** 자체 시험 276/276, 독립 검수(VSC) 통과, 상태 파일(4c 실행 폴더 `rt57-v13-status.txt`) 첫 줄 `OK v1.3`, 둘째 줄의 파일 서명이 security 작업 폴더의 `requirements/rt57-patterns.md`와 같다. 예외는 설계보다 좁다(정확한 경로 하나, 그 줄의 8자리 이상 숫자 덩어리가 승인 에셋 주소 하나뿐, 실행마다 최대 한 줄, 출력은 FAIL이 아니라 [목록]). 검수가 적은 문서 메모 넷(7장 T15-7 문장, 판 고르는 규칙의 글, 0장 문장, 6.2의 '사람이 목록 줄 글자를 본다' 문장)은 **4c 뒤 정보보안팀 문서 묶음에서 고친다.** 그 전에는 `rt57-patterns.md`를 고치지 않는다(상태 파일 둘째 줄이 파일 서명을 묶고 있어, 한 글자라도 바뀌면 단위·점검·V5a가 v1.2로 돌아간다. 고쳐야 하면 서명 줄을 다시 검수한 값으로 같이 바꾼다). 커밋은 PM이 4c-2 뒤에 한다. |
| W4-133 | **C4-03을 다시 한다(VCA1-01의 (가)). 확인 절차를 고친다.** ① **원인**: 시험 코드 2(정보보안 설계 2.3의 코드)는 부모 없는 Sound의 `TimeLength`를 읽는다. 부모 없는 Sound는 불러오기 상태가 Success여도 `IsLoaded`가 거짓이고 길이가 0이라, 통과 기준 'len 1.0~1.5'는 어떤 에셋으로도 채울 수 없었다(검수가 로컬 내장 소리로 재현: 부모 없음 0.00, Workspace 아래 0.26). 에셋 문제가 아니다. ② **고친 확인 절차**: 아래 '시험 코드 2 v2'를 쓴다. Sound를 `Workspace._Preview_<단위>` 임시 Folder에 넣고(검수가 확인한 자리), 불러오기를 마감 안에 기다린 뒤 `IsLoaded`를 마감 안에 기다렸다가 길이를 읽고, 같은 호출 안에서 Folder를 지운다. 소리는 내지 않는다(`Playing` 거짓, `Volume` 0). **통과 기준(모두 참)**: GetProductInfo 성공, audio=true, name=true, creator=true이고 creatorType이 User 또는 Group, preload=Enum.AssetFetchStatus.Success, **loaded=true**, len 1.0~1.5, **left=false**. 돌려주는 것은 전과 같이 참·거짓·종류 번호·만든 쪽 종류 글자·날짜 글자·길이뿐이다. `INFO_FAIL`·`preload=timeout`·`loaded=false`는 한 번만 다시 돌린다. `BUSY`면 내 단위 이름의 Folder일 때만 지우고 한 번 다시 돌린다. 누가: 정보보안 검토(SEC)가 로컬 내장 소리로 절차의 모양만 먼저 보고(승인 에셋을 부르지 않는다), CA1이 C4-03을 고치기 전에 한 번, 검수 VCA1이 한 번 더, 게시 전 점검마다 PM. ③ **또 미달이면**: 출력 한 줄을 그대로 보고하고 C4-03만 멈춘다. 오늘 세 번째 시도는 하지 않는다(그때는 VCA1-01의 (다)로 간다: 4c에서 미루고 확인 Play의 P-SND1~3·6·7과 CEO-04를 '해당 없음'으로 돌린다). ④ **다시 할 편집**: 10.1 CA 절의 MF-2·MF-5(MiningFeedback)와 SFX-1~SFX-5(Sfx) 그대로다. MF-1·MF-3·MF-4(C4-01·C4-02)는 이미 들어가 있으니 건드리지 않는다. 고친 뒤 참고 서명: MiningFeedback 42820 / 1130 / af14b365, Sfx 5987 / 177 / eab05e04(PM이 지금 미러에 편집 글을 얹어 본 값. 다르다고 실패는 아니다. 기준은 'Studio = 미러'와 시험 코드의 판정이다). ⑤ **http 줄 세기(VCA1-02)**: 시험 코드 3의 C3-E2, 10.6.6의 조건 5, C4-R27, 10.7.3 '소리 에셋' 줄의 '`http://`·`https://` 0'은 **`ServerScriptService.Server.Vendor` 아래를 뺀 수**로 읽는다. Vendor(외부 라이브러리 ProfileStore, 서버 전용, 4c 전부터 그대로)는 머리 주석의 출처 주소 두 줄이 있어 따로 **2 그대로**여야 한다(달라지면 실패). 시험 코드 3은 아래 '바꿀 줄'대로 고쳐 돌린다. 에셋 숫자·`rbxassetid`·`impact_explosion` 세기는 Vendor도 그대로 센다. dev 미러는 `src` 전체 0, `vendor/ProfileStore/ProfileStore.luau` 2다. |
| W4-134 | **C4-17은 (A′)로 고친다(VD2-1).** ① **원인**: `ToastController._build`는 부제 없는 배너의 제목을 세로 가운데(Position (0,56,0.5,0), AnchorPoint (0,0.5))로 옮긴다. 그 자리에서는 `AutomaticSize = Y`가 켜져 있는 동안 상자를 키워도 글자가 한 줄만 잡힌다. 그래서 계획의 값(20·감싸기·자동 높이)으로는 영어 'The next area opens soon!'의 둘째 줄이 들어가지 않는다(네 배율 모두 `TextFits` 거짓). ② **바꿀 값**: `StarterGui.Toasts.Templates.ToastBanner.Face.Title`의 `Size` (1,−62,0,36) → **(1,−62,0,40)**, `Position` (0,56,0,4) → **(0,56,0,2)**, `AutomaticSize` Y → **None**. `TextSize` 20, `TextWrapped` true, `TextTruncate` None, 외곽선 2.5, `StringKey`, 글자색, 정렬, 그 밖의 Toasts 요소는 그대로다. 20 두 줄이 40이라 새 토큰이 없다. 부제 있는 '가방 가득!' 배너는 제목 칸이 y 2~42가 되지만 글자 한 줄은 전과 같은 가운데(y 22)에 오고 부제(위 끝 42)와 겹치지 않는다. 컨트롤러(dev)는 고치지 않는다. 세 줄이 필요한 제목은 지금 문자열에 없다(생기면 그때 문구나 컨트롤러를 본다. T19로 넘기는 메모). ③ **레포**: `build/ui/30_toasts.luau`의 Title 줄(`s = U(1, -62, 0, 40)`, `p = O(56, 2)`, 자동 높이 칸을 뺌)과 머리 주석의 그 한 줄, `build/ui/ui_tree_dump.txt` 297줄, `docs/ui-ux-spec.md`의 배너 제목 글(S5·S6·S7이 넣은 문장과 U20 변경 기록: '높이가 글자에 맞춰 자란다·AutomaticSize Y'를 '높이 40 고정에 두 줄까지'로), `build/ui/README.md`의 Q4 표와 '잰 값'·'결과' 문단. `build/ui/99_validate.luau`는 Title 값을 따로 보지 않으므로 그대로다(보는 줄이 있으면 같은 값으로 맞추고 보고한다). ④ **README 문장 둘도 같이 고친다**: VD2-2(조각 폴더는 `__Stage_D2`, 맵 조각은 따로 `__Stage_D1`), VD2-3(앵커 괄호 문장을 잰 사실대로). ⑤ **새 기대**(시험 코드 17·18·20과 10.7.4를 이 줄로 읽는다): (17) 바꾸기 조각의 '이미 됨' 조건은 새 값 여섯(TextSize 20, 감싸기 참, 자동 높이 None, 말줄임 None, Size, Position)이고, '바꾸기 전' 조건은 4c 1차 값(20, 참, Y, None, (1,−62,0,36), (0,56,0,4), 외곽선 2.5)이다. 앞뒤 덤프는 323/323줄에 다른 줄 1(297줄)이고, 바뀐 뒤 줄은 고친 `ui_tree_dump.txt` 297줄과 글자까지 같다(`S=(1,-62,0,40) P=(0,56,0,2) … wrap`이고 `auto=` 칸이 없다). (18) E1은 여섯 값을 모두 찍어 `size=20 wrap=true auto=None trunc=None`에 높이 40·위치 2다. (19) 키트 = Studio: `onlyStudio 0 onlyBuilt 0 same true`. (20) E2는 그대로 PASS(한국어 다음 지역 한 줄, 영어 두 줄, 가방 가득 둘 한 줄)이고, 가방 가득 배너는 '제목 아래 끝 ≤ 부제 위 끝'(42 ≤ 42). E5는 16칸 모두 `fits=true`이고 제목 높이는 모두 40(dp), 영어 다음 지역은 글자 높이로 두 줄(한 줄 높이의 1.5배 이상)이다. (10.7.4) UI 점검 `UI PASS 24 / FAIL 1`(그 한 줄은 ShowDevelopmentGui) 그대로, 덤프는 HEAD와 141·297 두 줄만 다름, 구역 지문은 Shop `77 83951f54` 그대로이고 Toasts는 D2가 잰 새 값, design 레포에서 바뀌는 파일은 여전히 열 개다. 문서 확인 스크립트(`_c418_doccheck.py`, `doccheck_d.py`)는 S5·S6·S7·Q4처럼 이 판정으로 글이 바뀐 쌍에서 '다름'이 나온다. 그 줄은 실패로 치지 않고 줄 이름을 적는다. ⑥ **확인 Play**: V2b의 C4-17 P1~P3은 '한국어 한 줄, 영어 두 줄, 말줄임 없음, 부제와 안 겹침'으로 그대로 본다('높이가 자란다'는 기대는 '제목 칸 40 고정'으로 읽는다. 넘김 파일에 적는다). |
| W4-135 | **단위 보고의 작은 것들.** ① CA2: 한국어 첫 안내의 자연 폭은 `GetTextSize`로 135다(T18의 129는 그려진 폭). 코드는 그대로 두고 확인 Play P-KEY1이 실제 화면으로 판정한다(두 값을 같이 적는다). ② CA3: S(C4-14)가 통과했으므로 `standing = false` 되돌리기 한 줄은 넣지 않는다. C4-14와 C4-19는 같은 커밋·같은 저장에 넣는다(W4-117 ③). ③ CB1: Edit에서는 `workspace.SignalBehavior`를 스크립트로 읽을 수 없다. 시험 코드는 pcall로 감싸 '읽을 수 없음(Edit)'으로 적고, 판정은 확인 Play P3·P4로 한다. ④ 단위 스캔의 판: 상태 파일이 아직 PENDING이던 때에 돈 단위와 검수가 v1.2로 스캔한 것을 받는다(W4-115의 규칙대로다). 전체 뿌리 스캔은 완결성 점검이 v1.3으로 했고 4c-2 뒤에 한 번 더 한다. CB3이 스캐너를 붙여 넣지 않고 임시 ModuleScript로 돌린 것도 받는다(코드 서명이 문서 5장과 같고 폴더를 지웠다). ⑤ CC2: Edit의 `game.JobId`는 빈 글자가 아닐 수 있다(시험은 그것을 가정하지 않는다. 넘김 파일에 적는다). SettingsController의 `git diff --numstat`은 '10 5'다(계획 글의 +11 −6이 아니라). ⑥ D1: `CanCollide`가 참인 부품은 `CanQuery`를 꺼도 광선에 맞는다(엔진 규칙: `CanQuery`는 `CanCollide`가 거짓일 때만 먹는다). 10.6의 C4-B05가 깔고 있던 전제가 틀렸다. 지금 서버 검사에는 영향이 없다(D1이 rayGrid 첫 맞은 파트 분포로 확인: 구조물 105 → 96, 없음 958 → 967. 맵 검증 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`). SB-MV-15와 C4-B04·C4-B05의 문장은 정보보안팀 T19 사전 검토에서 고친다(4c 뒤 문서 묶음에 넘긴다). ⑦ S: Studio의 Server 스크립트는 41개이고 미러 `src`는 40개다(ProfileStore는 미러가 `vendor/`에 둔다). 알려진 차이다. ⑧ `game.PlaceVersion`이 계획의 173이 아니라 178인 것은 저장 횟수 차이다(문제 아님). ⑨ 새 이름 표에 없는 지역 이름 일곱(ActionController `textWidth` 안의 `size`·`font`·`okScale`·`scale`·`truncate`·`okBounds`, HudController `_barPlan` 안의 `drain`)은 10장 블록 글자가 그대로 들어온 함수 안 지역 변수다. 받는다(10.0.4 예외 표에 '블록 안 지역 이름'으로 읽는다. 코드는 고치지 않는다). ⑩ 확인 Play P-MF3의 기대는 10.1의 글 하나만 쓴다: '타격과 무관한 예측음은 노드 전환당 1개 이하(왕복 0.35초 이상일 때), 퉁+깨짐 한 쌍은 1번'. 단위 보고에 섞여 있던 옛 글 '홀드당 2개 이하'는 쓰지 않는다(넘김 파일에 적는다). ⑪ 디자인 문서와 빌드 주석의 'BarrierOnly는 CanQuery가 꺼져 질의에 안 잡힌다'는 문구는 ⑥의 사실과 다르다. 지금 고치지 않고 T19 문서 정리 때 디자인팀이 '서버 검사는 포함 목록과 태그로 걸러서 맞물리지 않는다'로 고친다. |
| W4-136 | **4c-2 실행.** 워크플로 `ops/workflows/smt-wave4c-fix2.js`(1차 워크플로와 같은 규칙. 표만 둘로 줄였다). ① 순서: 정보보안 검토 SEC(고친 확인 절차와 http 규칙을 설계 2.3·C4-A01~A11에 대 보고 go·조건을 낸다. Edit에서 로컬 내장 소리로 모양만 한 번 돌려 본다. 승인 에셋 호출 0, 레포 수정 0) → CA1(C4-03만) → 검수 VCA1. 같은 시간에 D2(C4-17 (A′)와 README 문장 둘) → 검수 VD2. 둘 다 끝나면 완결성 점검 다섯 갈래(A~E)를 4c 전체에 다시 돌린다. SEC가 no-go면 CA1은 C4-03을 하지 않고 끝낸다(PM이 정한다). ② 4c-2 뒤 기대(10.7을 이 줄로 읽는다): 스크립트 98개 그대로, 4c 전(dev `c26526e`)에서 바뀐 스크립트 **14개**(1차의 13개 + `Core.Sfx`), 1차 요약(count=98 digest=4e46c61d bytes=7693)에서 바뀌는 스크립트는 MiningFeedback과 Sfx 둘뿐이다. 전체 뿌리 RT-57은 v1.3으로 **FAIL 0 · 목록 37**(MiningFeedback [목록] 1줄). `rbxassetid://` 줄 1, 에셋 숫자가 든 줄 1, `impact_explosion` 0, Vendor 밖 http 0·Vendor 안 2. 맵은 1차 그대로(맵 검증 PASS 53, BarrierOnly 12, BasePart 1,450). UI는 W4-134 ⑤. 남은 임시물 0, `Workspace._Preview_*` 0, Edit의 `SoundService.SmtSfx` 없음, 지연 0. ③ 통과하면 PM이 확인 조각(`pm_check_4c.luau`)으로 따로 보고, 네 레포를 커밋·푸시하고, Studio를 저장하고, 넘김 파일(`carry-4c.md`)을 쓴 뒤 확인 Play 실행 A를 띄운다. ④ 확인 Play 묶음 파일은 C4-03이 들어간 것으로 쓰여 있으니 그대로 쓴다. C4-17의 바뀐 값과 고친 확인 절차는 넘김 파일에 적는다(넘김 파일이 묶음 파일보다 이긴다, W4-129). |

#### 시험 코드 2 v2 (W4-133 ②. 10.1 CA 절의 '시험 코드 2'를 이 글로 바꾼다)

```lua
-- [CA 시험 코드 2 v2] C4-03 에셋 확인(조건 C4-A01, PM 판정 W4-133). Edit, execute_luau 한 번. 어떤 스크립트에도 넣지 않는다.
-- v1 과 다른 점: Sound 를 데이터모델 안 임시 Folder(Workspace._Preview_<단위>)에 넣고, 불러온 뒤 IsLoaded 를 마감 안에 기다렸다가 TimeLength 를 읽는다.
-- (부모 없는 Sound 는 불러오기 상태가 Success 여도 IsLoaded 거짓, TimeLength 0 이다.) 소리는 내지 않는다. Folder 는 이 호출 안에서 지운다.
-- 돌려주는 것은 참·거짓, 종류 번호, 만든 쪽 종류 글자, 날짜 글자, 길이뿐이다(계정 번호·만든 쪽 이름·에셋 설명 0).
-- EXPECT_CREATOR 는 기준 문서 W4-44 괄호 안의 계정 이름을 이 호출에만 그대로 옮겨 쓴다(보고·파일·노션에는 쓰지 않는다).
local UNIT = "CA1" -- 검수는 "VCA1", PM 은 "PM"
local ID = 9118587493
local EXPECT_NAME = "Rock Drop On Concrete Drops Breaks 1 (SFX)"
local EXPECT_CREATOR = "<기준 문서 W4-44 괄호 안의 계정 이름>"
local PRELOAD_DEADLINE = 10 -- 초. 넘으면 preload=timeout
local LOADED_DEADLINE = 5 -- 초. 넘으면 loaded=false
local BOXNAME = "_Preview_" .. UNIT
if workspace:FindFirstChild(BOXNAME) ~= nil then
	return "BUSY: " .. BOXNAME .. " exists"
end
local MPS = game:GetService("MarketplaceService")
local CP = game:GetService("ContentProvider")
local t0 = os.clock()
local ok, info = pcall(MPS.GetProductInfo, MPS, ID, Enum.InfoType.Asset)
if not ok or type(info) ~= "table" then
	return "INFO_FAIL"
end
local c = if type(info.Creator) == "table" then info.Creator else {}
local box = Instance.new("Folder")
box.Name = BOXNAME
local snd = Instance.new("Sound")
snd.Name = "AssetCheck"
snd.Volume = 0
snd.Looped = false
snd.Playing = false
snd.SoundId = "rbxassetid://" .. ID
snd.Parent = box
box.Parent = workspace
local status, done = "none", false
local okRun = pcall(function()
	task.spawn(function()
		pcall(function()
			CP:PreloadAsync({ snd }, function(_, s)
				status = tostring(s)
			end)
		end)
		done = true
	end)
	local waitStart = os.clock()
	while not done and os.clock() - waitStart < PRELOAD_DEADLINE do
		task.wait(0.1)
	end
	if not done then
		status = "timeout"
	end
	local loadStart = os.clock()
	while not snd.IsLoaded and os.clock() - loadStart < LOADED_DEADLINE do
		task.wait(0.1)
	end
end)
local loaded = snd.IsLoaded
local len = snd.TimeLength
box:Destroy()
local left = workspace:FindFirstChild(BOXNAME) ~= nil
if not okRun then
	return "RUN_FAIL left=" .. tostring(left)
end
return table.concat({
	"audio=" .. tostring(info.AssetTypeId == Enum.AssetType.Audio.Value),
	"type=" .. tostring(info.AssetTypeId),
	"name=" .. tostring(info.Name == EXPECT_NAME),
	"creator=" .. tostring(c.Name == EXPECT_CREATOR),
	"creatorType=" .. tostring(c.CreatorType),
	"verified=" .. tostring(c.HasVerifiedBadge),
	"updated=" .. tostring(info.Updated),
	"preload=" .. status,
	"loaded=" .. tostring(loaded),
	string.format("len=%.2f secs=%.1f", len, os.clock() - t0),
	"left=" .. tostring(left),
}, " ")
```

정보보안 검토(SEC)가 모양만 볼 때는 `ID` 줄과 GetProductInfo 부분을 빼고 `snd.SoundId = "rbxasset://sounds/action_jump_land.mp3"`, `UNIT = "SEC"`로 돌린다(기대: preload Success, loaded=true, len 0보다 큼, left=false).

#### 시험 코드 3의 바꿀 줄 (W4-133 ⑤. C3-E2의 http 세기)

- `local nId, nRbx, nExp, nHttp, where, idLines = 0, 0, 0, 0, {}, {}` 줄 아래에 두 줄을 더한다: `local nHttpVendor = 0`과 `local SRV = game:GetService("ServerScriptService"):FindFirstChild("Server"); local VENDOR = SRV and SRV:FindFirstChild("Vendor")`(정확히 `ServerScriptService.Server.Vendor`. 없으면 nil이고 그때는 `nHttpVendor`가 0이라 FAIL이다).
- http를 세는 가지를 이렇게 바꾼다: 그 줄에 `http://`나 `https://`가 있으면, `VENDOR ~= nil and d:IsDescendantOf(VENDOR)`일 때 `nHttpVendor += 1`, 아니면 `nHttp += 1`.
- 판정 식의 `and nHttp == 0` 뒤에 `and nHttpVendor == 2`를 더하고, 상세 글의 `nHttp` 뒤에 `.. "/" .. nHttpVendor`를 더한다.
- 기대: 고친 뒤 상세 글이 `1,1,0,0/2,1 <MiningFeedback 경로>:<줄>`로 시작하고 C3-E2가 PASS다. 고치기 전(지금 빌드)은 `0,0,2,0/2,0`이라 FAIL이다.
