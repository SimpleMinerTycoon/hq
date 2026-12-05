### 10.x CA 채광 연출·입력 쪽 고치기

이 절은 작업 CA(개발팀 클라이언트 채광·입력)가 고칠 행 C4-01~C4-06의 기준이다. 행마다 따로 세운 계획(`row-C4-0x.json`)과 반박 검토(`crit-C4-0x.json`)를 dev 미러(c26526e, Studio와 글자까지 같다)에서 다시 읽어 합쳤다. 이 절과 행 계획·반박 검토가 다르면 이 절이 이긴다. 아래 코드 조각은 지금 미러 사본에 그대로 넣어 보았고 앵커(앞 글)가 파일마다 정확히 1번 맞는 것을 확인했다(Luau로 돌려 보지는 못했다. 이 PC에 Luau 실행기가 없고 Studio는 쓰지 않았다).

- **맡은 경로**: `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`(C4-01·C4-02·C4-03), `StarterPlayer.StarterPlayerScripts.Client.Controllers.ActionController`(C4-04·C4-05·C4-06), `StarterPlayer.StarterPlayerScripts.Client.Core.Sfx`(C4-03만, 아래 SFX-1~SFX-5만. PM이 질문 Q-CA1을 ①로 정했을 때만). 미러는 `departments/dev/src` 아래 같은 경로다. 웨이브 3 결정 2.5의 'Sfx는 아무도 고치지 않는다'는 이 절이 C4-03 범위에서만 푼다.
- **고치지 않는 것**: SellReceipt, HudController, MiningController, MiningInput, TargetSelector, NodeUi, DebrisPool, Client.Main, NetClient, UIState, Platform, Shared(Names·Config·Strings·UI), 서버 전부, StarterGui 트리, 문서(레포 문서는 아래 '다른 작업·문서로 넘기는 것'에 적었다).
- **고치는 순서**:
  1. C4-03의 에셋 확인(정보보안 조건 C4-A01, 아래 '시험 코드 2')을 맨 먼저 Edit에서 한 번 돌린다. 통과 기준에 못 미치면 C4-03의 편집(MF-2·MF-5·SFX-1~SFX-5)만 멈추고 출력 한 줄을 questionsForPM에 그대로 적는다. 나머지 행은 계속한다.
  2. 고치기 전에 '시험 코드 1·3·4·5·6'을 한 번씩 돌려 '고치기 전' 값을 적는다(지금 Source 사본이다. FAIL이 나야 할 사례가 FAIL인지 본다).
  3. MiningFeedback: MF-1(C4-02 상수) → MF-3(C4-02 noteEarly) → MF-4(C4-01과 C4-02를 합친 playBreak 블록, 한 번에) → (에셋 확인 통과 시) MF-2 → MF-5.
  4. Sfx(에셋 확인 통과 + Q-CA1 ①일 때): SFX-1 → SFX-2 → SFX-3 → SFX-4 → SFX-5.
  5. ActionController: C4-06(AC-1·AC-2·AC-4·AC-5·AC-6·AC-7·AC-8·AC-13·AC-15·AC-16) → C4-05(AC-3·AC-11) → C4-04(AC-9·AC-10·AC-12·AC-14).
  6. 파일마다 미러를 먼저 고치고(Edit 도구) Studio의 같은 스크립트를 맞춘 뒤(multi_edit나 조각 올리기, 인스턴스를 지우고 새로 만들지 않는다) 서명(길이·줄바꿈 수·crc32)을 한 번 잰다. 그다음 '시험 코드 1·3·4·5·6'을 다시 돌려 모두 PASS인지 본다. RT-57 v1.2를 고친 세 스크립트에 돌린다.
  - 편집은 모두 줄 번호가 아니라 앞 글(앵커)로 찾는다. 세 행이 한 파일을 고치므로 줄 번호가 밀린다. 편집끼리 겹치는 줄은 없다(MF-4만 C4-01과 C4-02를 한 블록으로 합쳤다).
- **더해도 되는 새 이름**(이것 말고는 0이다. 새 스크립트·ModuleScript·리모트·속성·문구 키·Config 칸·Sfx 키·UI 인스턴스 0):

| 행 | 파일 | 새 이름과 종류 |
|---|---|---|
| C4-01 | MiningFeedback | 없음 |
| C4-02 | MiningFeedback | 지역 상수 `BROKEN_KEEP_MAX`(32)·`EARLY_KEEP_MAX`(8), playBreak 안 지역 변수 `count`·`oldestId`·`oldestAt` |
| C4-03 | MiningFeedback | 지역 상수 `BREAK_SOUND_ID`(에셋 주소 `rbxassetid://9118587493` 한 줄, 이 게임의 유일한 rbxassetid), `BREAK_FALLBACK_FILE`, `BREAK_FALLBACK_PITCH`, SFX 표 항목의 칸 `id`·`fallback`, Init 반복 안 지역 변수 `fallback` |
| C4-03 | Sfx | `Sfx.register(key, soundId, opts)`의 opts 선택 칸 `fallback = { id, volume?, pitch? }`(공개 함수의 선택 인자 칸 하나. 이름·인자 순서·반환은 그대로이고 없으면 지금과 같다), 지역 변수 `ContentProvider`(서비스)·`preloadEntry`, 지역 함수 `newSound`·`useFallback`, 항목 표의 칸 `fallback`. 런타임: fallback을 준 두 키의 풀 첫 Sound 2개와 `SoundService.SmtSfx` 폴더가 첫 재생 때가 아니라 Init 때 생긴다(이름·클래스·자리는 지금과 같다) |
| C4-04 | ActionController | `_hintStep` 입력 표의 선택 칸 `touch`, 지역 변수 `canShow`. `hiddenAt`은 새 칸이 아니고 뜻만 넓힌다(창이 열린 채 숨으면 멈춘 시각) |
| C4-05 | ActionController | 지역 변수 `TextService`(서비스) |
| C4-06 | ActionController | 지역 상수 `SELL_DENY_LOCK_SECONDS`(1.0), 상태 칸 `S.sellDeniedAt`, `_sellAllowed` ctx 선택 칸 `deniedAt`, 지역 함수 `onSellResult`, 시험 이음매 `Controller._onSellResult`(W4-06과 같은 종류, PM 허락 Q-CA6), NetClient 연결 하나(`M.Net.on(SellResult)`, 새 리모트가 아니다) |

- **PM이 고를 것**(이 절은 권고안으로 썼다. 다른 것을 고르면 아래 줄만 바꾼다. 자세한 까닭은 questionsForPM):

| 질문 | 이 절이 쓴 것(권고) | 다른 선택지와 바뀌는 곳 |
|---|---|---|
| Q-CA1 C4-03을 Sfx에서 고칠지 | ① Sfx.register에 opts.fallback, 등록 때 미리 불러오기 | ② Sfx 그대로, MiningFeedback에 대신할 Sfx 키 둘을 더하고 playBreak에서 고른다: C4-03 절을 다시 써야 한다 |
| Q-CA2 대신할 소리 높이 | 0.9 | 0.8: MF-2의 `BREAK_FALLBACK_PITCH` 줄 하나와 시험 코드 3의 C3-E1c 기대값 |
| Q-CA3 C4-03 Edit 예외 | 예외 없음(정적 대조 + 확인 Play P-SND7) | Init 기록기 시험·Edit에서 SmtSfx를 만드는 시험을 허락하면 C4-03의 'Edit 확인' 끝 문단대로 더한다 |
| Q-CA4 PC·패드 힌트 규칙 | (라) 터치 Mine만, PC·패드 Mine·Shop | (가) 터치 Mine만, PC·패드 Hidden만 빼고: AC-9의 둘째 주석 줄과 AC-10의 `canShow` 줄, 시험 코드 4의 `RULE` |
| Q-CA5 글자 폭 재는 법 | ①+② | ①만: AC-11의 `textWidth`를 C4-05 절의 (나) 모양으로, 시험 코드 5의 C2를 뺀다 |
| Q-CA6 판매 잠금 코드 | (나) 모든 거절(ok가 true가 아닌 SellResult) | (가) TooFar·Empty만: AC-13의 함수 하나, 시험 코드 6의 `VARIANT_B = false` |
| Q-CA7 건수 상한이 넘칠 때 | ㉮ 가장 오래된 것부터 지운다 | ㉯ 새 것을 받지 않는다: C4-02를 다시 써야 한다(권하지 않는다) |

- **이 절의 공통 규칙**:
  - Edit 점검 사본은 `ServerStorage.__SelfCheck_CA` 한 폴더에만 만들고 호출 끝에 지운다(행 계획의 `__SelfCheck_C4-02`·`__SelfCheck_C403`·`__SelfCheck_C4-05`는 쓰지 않는다. 고치기 워크플로 규칙이다). 시험 코드는 시작할 때 그 폴더가 있으면 `BUSY`를 돌려주고 멈춘다.
  - 클라이언트 사본의 `Init`·`Start`는 부르지 않는다. 실제 `Sfx.play`, 실제 플레이어, `Workspace.ClientFx`, 진짜 PlayerGui를 쓰지 않는다(웨이브 3 결정 2.6, 조건 C4-S13·C4-A09). 돌려주는 글은 ASCII와 숫자뿐이다.
  - 새 줄과 주석에 'TX' 바로 뒤 'BEGIN'·'END', 대문자 금지 토큰, 8자리 이상 숫자(예외: `BREAK_SOUND_ID` 줄 하나), `FireServer`·`InvokeServer`, `isStudio`, `JumpHeight`·`JumpPower` 대입, `MoveTo`·`SetPrimaryPartCFrame`, `MarketplaceService`·`InsertService`·`HttpService`, `Random.new`를 쓰지 않는다. 아래 조각에는 없다(사본에서 확인했다).
  - **RT-57 v1.2 기대**: MiningFeedback FAIL 정확히 1(`digits8`, `BREAK_SOUND_ID` 줄. 조건 C4-A07의 알려진 예외라 보고에 '경로:줄:digits8 — C4-03 에셋 상수(C4-A07)'로 따로 적는다)·나머지 규칙 0·목록 0, Sfx FAIL 0·목록 0, ActionController FAIL 0·목록 0. 에셋 확인이 실패해 C4-03을 멈췄으면 MiningFeedback도 FAIL 0이다. 숫자를 쪼개거나 바꿔 써서 스캐너를 피하지 않는다(C4-A07).
  - 서버로 가는 호출은 늘지 않는다: MiningFeedback·Sfx는 서버에 아무것도 보내지 않는다. ActionController의 `NetClient.fire` 줄은 `_trySell`의 `net.fire(remoteName)` 하나 그대로이고 C4-06은 보내는 횟수를 줄이기만 한다(조건 C4-S01·C4-S05).

- **편집 표**(줄은 dev c26526e 기준. 앞 글로 찾는다):

| 편집 | 행 | 파일 | 앞 글 첫 줄(앵커) | 줄 수 |
|---|---|---|---|---|
| MF-1 | C4-02 | MiningFeedback | `local BROKEN_KEEP_SECONDS = 2 …`(57줄) | +2 |
| MF-2 | C4-03 | MiningFeedback | `-- 임시 효과음: Studio 설치본에 …`(62~67줄) | +6 |
| MF-3 | C4-02 | MiningFeedback | `kept[#kept + 1] = { nodeId = nodeId, at = t }`(276~277줄) | +4 |
| MF-4 | C4-01·C4-02 | MiningFeedback | `brokenAt[nodeId] = nowSeconds()`(879~885줄) | +12 |
| MF-5 | C4-03 | MiningFeedback | `for _, def in ipairs(SFX) do`(1040~1042줄) | +4 |
| SFX-1 | C4-03 | Sfx | 머리 주석 `-- 플레이어 속성 Setting_Sfx가 0이면 …`(6줄) | +3 |
| SFX-2 | C4-03 | Sfx | `local ReplicatedStorage = …`(11줄) | +1 |
| SFX-3 | C4-03 | Sfx | `local warnedMissing = {}`(24줄) | +1 |
| SFX-4 | C4-03 | Sfx | register의 `opts = if type(opts) …`부터 `return true`(56~65줄) | +12 |
| SFX-5 | C4-03 | Sfx | `local function nextSound(entry)`부터 그 `end`(81~93줄) | +37 |
| AC-1 | C4-06 | ActionController | 머리 6줄 `--   판매는 NetClient.fire('Sell') …` | 0 |
| AC-2 | C4-06 | ActionController | 머리 9줄 `-- 이 파일은 목표 카드를 쓰지 않는다. …` | 0 |
| AC-3 | C4-05 | ActionController | `local TweenService = …`(15줄) | +1 |
| AC-4 | C4-06 | ActionController | 18줄 `-- 시험용 이음매(Edit 자체 점검만 쓴다): …` | 0 |
| AC-5 | C4-06 | ActionController | `local FEEDBACK_COOLDOWN = 3 …`(23줄) | +1 |
| AC-6 | C4-06 | ActionController | `local S = { ready = false, …`(38줄) | 0 |
| AC-7 | C4-06 | ActionController | `-- 판매를 보내도 되는가. …`부터 `_sellAllowed`의 `end`(178~186줄) | +2 |
| AC-8 | C4-06 | ActionController | `-- 가드를 통과하면 net.fire …`(188~190줄) | +1 |
| AC-9 | C4-04 | ActionController | `-- 입력 힌트와 말풍선 한 걸음. …`(262줄) | +2 |
| AC-10 | C4-04 | ActionController | `local eligible = …`부터 shows 블록의 `end`(282~298줄) | +11 |
| AC-11 | C4-05 | ActionController | `local function textWidth(label, text)`부터 그 `end`(376~388줄) | +27 |
| AC-12 | C4-04 | ActionController | `local show = touch and hint ~= "none" …`(458줄) | 0 |
| AC-13 | C4-06 | ActionController | sendSell 끝 `return sent` / `end` / 빈 줄 / `local function setHeld(on)`(549~552줄) | +8 |
| AC-14 | C4-04 | ActionController | recompute의 `mode = mode,` / `}, now())`(594~595줄) | +1 |
| AC-15 | C4-06 | ActionController | Init의 `S.core = Controller._newCore(effects())` / `end`(694~695줄) | +1 |
| AC-16 | C4-06 | ActionController | `Controller._renderHints = renderHints`(831줄) | +1 |

#### C4-01 playBreak의 nodeId nil·NaN 가드 (근거: W4-27 ①, W4-66 ①, 4a 완결성 점검 VFA-1. T18 결함 없음)

- **원인(코드에서 확인한 것)**: `MiningFeedback.playBreak`(873~935줄)의 879줄 `brokenAt[nodeId] = nowSeconds()`는 이 파일에서 nodeId를 표 키로 쓰는 유일한 쓰기다. nodeId가 nil이면 'table index is nil', NaN이면 'table index is NaN' 오류로 함수가 소리·조각·글자를 내기 전에 멈춘다. 같은 함수의 다른 nodeId 사용(`TargetSelector.getRecord`의 `byId[id]` 읽기, `matcher.clearNode`·`takeLastNumber`의 비교)과 `onMineHit`의 `brokenAt[nodeId]` 읽기는 nil·NaN에서도 오류가 없다. 이 줄은 4a(VT15-13)가 더했고 웨이브 3 코드(dev 7b75fee)의 playBreak에는 없었다(그때는 id가 없어도 position이 있으면 깨짐 연출이 났다). 부르는 곳은 같은 파일의 `onNodeBroken` 하나이고 서버(MiningService)는 늘 정수 `node.id`를 보내므로 정직한 플레이에서는 나지 않는다(T18 아홉 묶음에 'table index' 줄 0, 묶음 G의 K2-06 25/25 정상). 남는 위험은 공개 함수 playBreak를 뒤 패키지(Z2·Z7·Z9)가 id 없이 부를 때다. 4a 완결성 점검의 VFA-1 원문(레포 밖 4a 실행 출력에서 찾았다)도 '그 한 줄만 `if nodeId ~= nil and nodeId == nodeId then … end`로 감싸고 아래 2초 정리 반복은 그대로 둔다'이다. 반박 검토는 원문을 못 찾았다고 적었으나 원문이 있고 행 계획의 인용과 같다.
- **자리**: `MiningFeedback.playBreak` 안 879줄 한 줄. C4-02가 같은 블록(879~885줄)을 고치므로 **MF-4 한 편집**으로 같이 넣는다.
- **바꿀 내용**: 기록 한 줄만 감싼다. 함수 머리의 return 가드가 아니다(return으로 하면 nil id의 깨짐 연출이 사라져 4a 전 동작과 다르다). 막는 값은 nil·NaN 둘뿐이다(`type(nodeId) == "number"`나 `isPositiveInteger`로 좁히지 않는다. 숫자가 아닌 id도 지금처럼 기록한다). 정리 반복과 C4-02의 수 세기·상한은 가드 밖이라 nil·NaN 호출 때도 돈다. 그때는 기록이 늘지 않아 상한이 아무것도 지우지 않는다. 878줄 주석, 그 위 `nodePosition`·`clearNode`, 아래 연출은 그대로다. 정리 반복 안의 `nowSeconds()`(기록마다 한 번)는 밖으로 빼지 않는다(E8·E9(c)의 기대값이 그 모양에 기댄다).

MF-4 앞(지금 코드, 글자 그대로. 탭 들여쓰기):

```lua
	brokenAt[nodeId] = nowSeconds()
	for id, at in pairs(brokenAt) do
		if nowSeconds() - at > BROKEN_KEEP_SECONDS then
			brokenAt[id] = nil
		end
	end
	if position == nil then
```

MF-4 뒤:

```lua
	if nodeId ~= nil and nodeId == nodeId then -- W4-27 ①(VFA-1): nil·NaN 은 표 키가 될 수 없어 기록만 건너뛴다. 아래 정리·상한과 연출은 그대로 돈다
		brokenAt[nodeId] = nowSeconds()
	end
	local count, oldestId, oldestAt = 0, nil, nil
	for id, at in pairs(brokenAt) do
		if nowSeconds() - at > BROKEN_KEEP_SECONDS then
			brokenAt[id] = nil
		else
			count += 1
			if id ~= nodeId and (oldestAt == nil or at < oldestAt) then
				oldestId, oldestAt = id, at
			end
		end
	end
	-- W4-25: 시간으로 지운 뒤에도 BROKEN_KEEP_MAX 를 넘으면 방금 적은 노드는 두고 가장 오래된 기록 하나를 지운다(기록은 위 한 줄에서만 하나씩 늘어 한 번이면 상한 안으로 돌아온다. nodeId 가 nil·NaN 이면 늘지 않아 지우지 않는다)
	if count > BROKEN_KEEP_MAX and oldestId ~= nil then
		brokenAt[oldestId] = nil
	end
	if position == nil then
```

- **Edit 확인 사례**('시험 코드 1'. 고치기 전과 뒤에 한 번씩 돌린다. P = (5, 0, 5), FAR = (500, 0, 500), 내 id 111, 남 222. '노드'는 사본 안 Model(Body 4×4×4, 물리 끔, NodeId·MaxHp·Hp 속성)을 `TS._track`으로 등록한 것):
  1. E1 nil id, 내 깨짐: clock 10에 `pcall(MF.playBreak, nil, { position = P, mine = true })`. 고치기 전 false('table index is nil'), plays ''. 고친 뒤 true, plays 'break'.
  2. E2 NaN id(0/0): E1과 같다. 고치기 전 false('table index is NaN'). 고친 뒤 true, 'break'.
  3. E3 서버 이벤트 길: `pcall(MF._onNodeBroken, nil, "Stone", nil, false, 111, P)`. 고치기 전 false. 고친 뒤 true, 'break'.
  4. E4 위치도 없음: `pcall(MF.playBreak, nil)`. 고치기 전 false. 고친 뒤 true, plays ''.
  5. E5 한 방 풀 연출 가지: `pcall(MF.playBreak, nil, { position = P, mine = true, oneShot = true, full = true, ordinal = 1 })`. 고친 뒤 true, plays 'break_one', 그 사례 풀에서 켜진 글자 1개 'ONE|', 토스트 1. 고치기 전 false·글자 0·토스트 0. 켜진 글자는 그 사례가 만든 pool 표의 항목만 센다(showFloat가 진짜 `task.delay`로 끄므로 폴더를 훑으면 앞 사례 글자가 섞인다).
  6. E6 남이 깬 노드 가지: 사본 안 Model에 Part 'HumanoidRootPart'(5, 0, 5)를 넣어 `_deps.player.Character`로 두고 `pcall(MF.playBreak, nil, { position = (6, 0, 5), mine = false })`. 고친 뒤 true·'break'(30스터드 안). 고치기 전 false.
  7. E7 nil 호출이 다른 노드의 기록을 건드리지 않음: 노드 1(MaxHp 8). clock 40 `_onNodeBroken(1, …, 111, POS)` → 'break'. clock 40.2 `pcall(_onNodeBroken, nil, …, 222, POS)`. clock 40.5 `_onMineHit(1, 4, 0, 111)`. 고친 뒤 둘째 pcall true, plays 'break'(1번 노드의 늦은 MineHit은 그대로 버려진다). 고치기 전 둘째 pcall false.
  8. E8 정리 반복은 nil 호출 때도 돈다: clock 60 `playBreak(3, { position = P, mine = false })`. clock 62.5에 nil 호출 한 번의 now 호출 수 d1, clock 62.6에 한 번 더 d2. 고친 뒤 두 pcall true, d1 = 1(3번 기록을 보고 2초가 지나 지움), d2 = 0. 고치기 전 두 pcall false.
  9. E9 주 경로 회귀(앞뒤 같아야 한다): (a) 노드 1. clock 40 `_onNodeBroken(1, …, false, 111, POS)` → 'break'. clock 40.5·40.99 `_onMineHit(1, 4, 0, 111)` → 그대로 'break'. clock 41.0 → 'break,hit'. (b) 노드 1. clock 20 `_onNodeBroken(1, …, true, 111, POS)` → 'break_one'. clock 20.05 `_onMineHit(1, 8, 0, 111)` → 그대로, 켜진 글자 1개 '-8|ONE'. (c) 남(222)이 깬 1~4번(FAR)을 clock 100, 100.5, 102.6, 102.7에 `_onNodeBroken` → playBreak 한 번당 now 호출 수 2, 3, 4, 3(C4-02 뒤에도 같다).
  10. E10 숫자가 아닌 id도 기록(가드를 숫자 검사로 좁히지 않았는지, 앞뒤 같다): clock 50 `playBreak("n1", { position = P, mine = true })` → 'break'. clock 50.5 `_onMineHit("n1", 4, 0, 111)` → 버려져 그대로 'break'.
  11. E11 32개 찬 표에서 nil 호출: 남이 깬 1~32를 clock 300 + i × 0.01에(FAR). clock 300.5에 now 호출 수 dN을 재며 `pcall(MF.playBreak, nil, { position = P, mine = false })`. clock 300.6 `_onMineHit(1, 4, 0, 111)`. 고친 뒤 pcall true, dN = 32, plays ''(1번 기록이 남아 늦은 MineHit이 버려진다 = nil 호출이 상한으로 남의 기록을 지우지 않는다). 고치기 전 pcall false.
  12. 정적 (가)(고친 Source): 'brokenAt[nodeId] = nowSeconds()'가 든 줄이 정확히 1이고 그 줄이 탭 2개 + 그 글, 윗줄이 탭 1개 + 'if nodeId ~= nil and nodeId == nodeId then'으로 시작, 아랫줄이 탭 1개 + 'end', 탭 1개 'for id, at in pairs(brokenAt) do' 줄이 그 end 뒤이고 탭 1개 'if position == nil then' 앞, 함수 머리와 가드 사이에 'return' 0. 고치기 전 FAIL. C4-02 줄이 같은 블록에 있어도 맞는다.
  13. MF 공개 키 목록(`pairs(MF)`로 모은 이름)이 고치기 전과 같다(새 공개 이름 0).
- **확인 Play로 넘길 것**: P-MF1, P-MF2(아래 모음).
- **지킬 것**: VT15-13 주 경로(깨진 뒤 1초 안 같은 노드의 늦은 MineHit 버리기)는 E9(a)(b)와 P-MF1이 지킨다. 조건을 거꾸로 쓰거나 함수 머리 return으로 바꾸면 E1·E3·E5·E6·정적 (가)가 잡는다. 정리 반복을 가드 안에 넣으면 E8이 잡는다. 서버 호출·리모트·속성 변화 0(조건 C4-S04·C4-S10).

#### C4-02 MiningFeedback의 brokenAt·matcher.early 건수 상한 (근거: W4-25, W4-27 ④, W4-66 ④, 조건 4a-C09·C4-S09, VFA-2. T18 결함 없음)

- **원인(코드에서 확인한 것)**: ① `brokenAt`(334줄, 강한 표, [nodeId] = 깨짐 연출 시각)은 playBreak가 NodeBroken마다 채우고(남이 깬 노드도) 880~884줄이 '2초가 지난 것'만 지운다. 이 정리는 playBreak가 불릴 때만 돌고 건수 제한이 없다. 읽는 곳은 onMineHit 983~986줄 하나다(내 MineHit이 깨진 지 1초 안이면 버린다). ② `matcher.early`(268줄)는 onMineHit의 else 가지(1000~1003줄)에서 `noteEarly`로 끝에 붙고 noteEarly·takeEarly가 맞춤 창(0.25초)을 지난 것만 버린다. 건수 제한이 없다. 같은 시각에 몰리면 시간 정리가 아무것도 못 지운다. 예: QA `forceHit`은 노드가 깨질 때까지(존 1은 구리를 1단계 곡괭이로 쳐도 최대 20번) 한 서버 프레임에 치고, NodeBroken보다 먼저 처리된 내 MineHit만 early에 쌓인다. 4a가 조건 4a-C09의 '크기 상한'을 시간 정리로만 채웠고 W4-25가 건수 상한(early 8, brokenAt 32)을 4c로 넘겼다. 4a 완결성 점검 VFA-2가 제안한 (나)(넘치면 가장 오래된 것부터 지운다)와 같은 방법이다. 1주 차 정직한 플레이에서는 상한에 닿지 않는다(1초 안 깨짐은 5명 × 1초 안 최대 5번 = 25개 이하, 0.25초 창 안 내 MineHit은 1~2개). 뒤 단계의 빠른 곡괭이에서 2초 보관 구간이 32를 넘어도 지우는 것은 1초 무시 창 밖의 기록뿐이다.
- **자리**: 맨 위 상수 구역(57줄 바로 아래, `_newMatcher`보다 앞이어야 noteEarly가 이 값을 본다), `MiningFeedback._newMatcher` 안 `matcher.noteEarly`(269~278줄), `MiningFeedback.playBreak`의 기록·정리 블록(879~884줄, C4-01과 합친 MF-4).
- **바꿀 내용**: (1) MF-1: 상수 두 줄. (2) MF-3: noteEarly가 새 기록을 붙인 뒤 `for _ = 1, #kept - EARLY_KEEP_MAX do table.remove(kept, 1) end`로 앞(가장 오래된 것)부터 버린다. 새 기록은 늘 끝에 붙고 시계는 늘기만 하므로 앞이 가장 오래된 것이다. 횟수가 정해진 for이고 while이 없다. takeEarly·take·expire·cancelUnplayed·clearNode·matcher.list는 그대로다. (3) MF-4: 정리 반복이 남은 수(count)와 '방금 적은 nodeId를 뺀 가장 오래된 기록'을 같이 구하고, 반복 뒤 `count > BROKEN_KEEP_MAX and oldestId ~= nil`이면 그 하나를 지운다. 기록은 위 한 줄에서만 하나씩 늘고 `_reset`이 비우므로 한 번 지우면 늘 32 안이다. 방금 적은 노드는 지우지 않는다(T18 G K2-06에서 25번 모두 방금 깬 노드의 기록이 늦은 MineHit을 버렸다). `oldestId ~= nil` 검사가 `brokenAt[nil] = nil` 오류를 막는다. (4) 267줄·334줄 주석은 고치지 않는다(고칠 필요가 없고 앵커를 늘리지 않는다). 바꾸지 않는 것: onMineHit, onSwing, BROKEN_IGNORE_SECONDS·BROKEN_KEEP_SECONDS·맞춤 창 값, 공개 함수, 시험 이음매.

MF-1 앞:

```lua
local BROKEN_KEEP_SECONDS = 2 -- 깨진 노드 기록을 지우는 시간(노드 id 는 다시 쓰지 않아서 창이 지나면 필요 없다)
```

MF-1 뒤:

```lua
local BROKEN_KEEP_SECONDS = 2 -- 깨진 노드 기록을 지우는 시간(노드 id 는 다시 쓰지 않아서 창이 지나면 필요 없다)
local BROKEN_KEEP_MAX = 32 -- 깨진 노드 기록(brokenAt)의 건수 상한(W4-25, 조건 4a-C09). 시간으로 지운 뒤에도 넘으면 방금 적은 노드는 두고 가장 오래된 것을 지운다
local EARLY_KEEP_MAX = 8 -- 스윙보다 먼저 온 내 MineHit 기록(matcher.early)의 건수 상한(W4-25). 시간으로 지운 뒤에도 넘으면 가장 오래된 것(앞)부터 버린다
```

MF-3 앞:

```lua
		kept[#kept + 1] = { nodeId = nodeId, at = t }
		matcher.early = kept
```

MF-3 뒤:

```lua
		kept[#kept + 1] = { nodeId = nodeId, at = t }
		-- W4-25: 시간으로 지운 뒤에도 EARLY_KEEP_MAX 를 넘으면 앞(가장 오래된 것)부터 버린다. 새 기록은 늘 끝에 붙는다
		for _ = 1, #kept - EARLY_KEEP_MAX do
			table.remove(kept, 1)
		end
		matcher.early = kept
```

MF-4는 C4-01 절의 블록이다(C4-01과 C4-02를 합친 최종 모습. 따로 넣지 않는다).

- **Edit 확인 사례**('시험 코드 1'. 남 = 222, 위치 nil이면 playBreak가 정리까지만 하고 돌아와 소리를 내지 않는다):
  1. (가) 깨짐 33개 뒤 가장 오래된 노드: i = 1..33을 clock 10 + i × 0.01에 `_onNodeBroken(i, "Stone", 1, false, 222, nil)`. clock 10.40 `_onMineHit(1, 4, 0, 111)` → 고친 뒤 hit 1(1번 기록이 33번째 때 지워짐), 고치기 전 0. 이어 `_onMineHit(2, …)`, `_onMineHit(33, …)` → hit 증가 0(앞뒤 같다).
  2. (가-경계) 정확히 32개면 아무것도 안 지운다: 같은 방법으로 32개 뒤 clock 10.40 `_onMineHit(1, …)` → hit 0(앞뒤 같다. 비교를 `>=`로 잘못 쓰면 1).
  3. (나) 같은 시각 40개: clock 20에 101..140, clock 20.1 `_onMineHit(140, …)` → hit 0(방금 적은 노드는 남는다, 앞뒤 같다). 이어 101..139의 MineHit → hit 증가 8(= 40 − 32. 같은 시각이라 어느 8개인지는 정하지 않는다), 고치기 전 0.
  4. (다) matcher.early 순수: `m = MF._newMatcher(0.25)`, i = 1..12를 `m.noteEarly(i, 10 + i × 0.01)` → `#m.early` 8, 첫 nodeId 5, 끝 12(고치기 전 12, 1, 12). `m.takeEarly(1, 10.2)` → false(고치기 전 true), `m.takeEarly(12, 10.2)` → true. 몰림: `m2.noteEarly(9, 30)` 50번 → `#m2.early` 8(고치기 전 50), `m2.takeEarly(9, 30.1)` → true.
  5. (라) 회귀(앞뒤 같다, 4a VT15-12): ① noteEarly('A', 10.00) → takeEarly('A', 10.20) true, 한 번 더 false ② takeEarly('B', 10.10) false, 새 m에 noteEarly('A', 10.00) 뒤 takeEarly('A', 10.30) false ③ 10.00부터 0.05초 간격 20번 noteEarly → 길이 최대 6 이하 ④ 가짜 대기열로 onSwing과 MineHit 순서 바꾸기: r4(9.95 MineHit → 10.00 onSwing → 10.30까지) hit 1, r5(10.00 onSwing → 10.16 → 10.20 MineHit → 10.30) hit 1, r7(10.00 onSwing → 10.05 MineHit → 10.30) hit 1, live(9.70 MineHit → 10.00 onSwing → 10.30) hit 2. live가 1이면 대기열이 안 도는 것이니 ④를 믿지 않는다.
  6. (마) 회귀(앞뒤 같다, VT15-13 위치 nil 판): ① 10.00 내 한 방 `_onNodeBroken(1, …, true, 111, nil)` → 10.05 `_onMineHit(1, 8, 0, 111)` hit 0 ② 10.00 `_onMineHit(1, 8, 0, 111)` hit 1 → 이어 `_onNodeBroken(1, …)` hit 합계 1 ③ 10.00 깨짐 → 11.2 MineHit hit 1(1초 창 밖) ④ 1000개를 40 + i × 0.001에 깬 뒤 41.05 `_onMineHit(2000, …)` hit 0, 오류 0. ④에 걸린 실제 시간을 os.clock으로 적는다(고친 뒤 짧아진다).
  7. (사) C4-01과 합친 Source: 남이 깬 501..532(clock 50) 뒤 clock 50.5 `pcall(MF.playBreak, nil, {})`·`pcall(MF.playBreak, 0/0, {})` → 둘 다 true. clock 50.6 501..532의 MineHit → hit 0(nil·NaN 호출이 기록을 지우지 않는다). 고치기 전 두 pcall false.
  8. 정적: `local BROKEN_KEEP_MAX = 32`·`local EARLY_KEEP_MAX = 8`이 각각 1줄이고 `function MiningFeedback._newMatcher(`보다 앞(뒤에 있으면 noteEarly가 전역 nil로 산술 오류를 낸다), `if count > BROKEN_KEEP_MAX and oldestId ~= nil then` 1줄, `for _ = 1, #kept - EARLY_KEEP_MAX do` 1줄, `if id ~= nodeId and (oldestAt == nil or at < oldestAt) then` 1줄. 고치기 전 FAIL.
- **확인 Play로 넘길 것**: P-MF1(K2-06 다시), P-MF3(K2-05, 지연 0.25 정직한 15분 2회차에서), P-MF4(선택, QA 몰림 뒤 오류 0).
- **지킬 것**: 늦은 MineHit 버리기(VT15-13): 방금 적은 nodeId를 지울 대상에서 빼고 32는 1초 안 기록을 지우지 않는다(사례 3의 첫 값 0, 6①, P-MF1). 예측 맞춤(VT15-12): early 8은 0.25초 창 안 MineHit 수(1~2)보다 크고 새 기록은 늘 남는다(사례 5, P-MF3). 실행 오류가 나면 깨짐 연출 전체가 멈추므로 새 반복은 횟수가 정해진 for 하나뿐이다(계획 8장 (9)). 비용은 지금보다 가볍다(몰림 때 표가 커지지 않는다). QA 몰림에서만 보이는 차이: 한 프레임에 근처 노드 33개 넘게 깨면 가장 오래된 노드의 늦은 MineHit에 '-N'이 (깬 수 − 32)개까지 더 뜰 수 있다(QA 전용, T18-C02로 정직한 회차와 섞지 않는다).

#### C4-03 깨지는 소리를 크리에이터 스토어 에셋으로 바꾸기 (근거: W4-44, W4-50, W4-66 ⑧, T18 묶음 G K7-10, 정보보안 조건 T15-7 개정·C4-A01~A11)

- **원인(코드에서 확인한 것)**: MiningFeedback SFX 표(66·67줄)의 `break`·`break_one`이 둘 다 Studio 설치본 폭발음 `impact_explosion_03.mp3`(2.59초)를 크기 0.35·높이 1.6 / 0.7·높이 1로 쓰고, Init(1040~1042줄)이 `SOUND_ROOT .. def.file`로 등록한다. `break_one` 0.7은 효과음 14키 가운데 가장 크다(나머지는 0.6 이하). 62줄 주석대로 조건 T15-7이 설치본 파일만 허락해서 고른 것이다. 새 에셋은 내려받아야 하는데 지금 Sfx(`Client.Core.Sfx`)는 소리를 첫 재생 때 만들고(81~93줄 nextSound) 미리 불러오는 곳이 없다. Sfx의 entries·pool은 모듈 안 지역 값이고 바깥 API는 register·has·play뿐이며 같은 키 재등록은 false로 거절한다(웨이브 3 결정 2.3의 6). 그래서 새 Sfx 키 없이 '실제로 울릴 Sound를 미리 불러오고, 못 불러오면 대신할 소리로 바꾸기'를 하려면 Sfx.register에 선택 칸 하나를 더하는 것이 가장 작다(Q-CA1). 겹침: 키마다 Sound 4개를 돌려 쓰고(POOL_SIZE) 같은 키는 0.06초 안에 다시 안 내며 높이를 ±5% 흔든다. 1.2초 소리를 0.48초 간격(곡괭이 2단계 한 방)으로 내면 동시에 3개이고 다섯째가 첫 Sound를 다시 쓸 때(1.92초)는 이미 끝나 있어 끊김이 없다. 그래서 겹침 규칙은 그대로 두고 CEO가 듣고 크기만 정한다.
- **자리**: MiningFeedback 맨 위 소리 구역(62~67줄)과 `MiningFeedback.Init`의 등록 반복(1040~1042줄). Sfx(Q-CA1 ①일 때): 머리 주석 6줄, 서비스 줄, 상태 줄, `Sfx.register`(56~65줄), `nextSound`(81~93줄)를 지역 함수 넷(`newSound`·`nextSound`·`useFallback`·`preloadEntry`)으로. `Sfx.play`·`Sfx.has`·`ensureFolder`는 그대로다. playBreak·onNodeBroken·onMineHit는 고치지 않는다(키 이름 `break`·`break_one` 그대로라 C4-01·C4-02의 시험 기대값도 그대로다).

**정보보안 조건(구현 전 검토 S4c-pre 2장. 이 행은 이 조건을 그대로 지킨다)**:

- **T15-7 개정**: 효과음은 `rbxasset://sounds/`(Studio 설치본) 파일만 쓴다. 예외는 깨지는 소리 에셋 하나(`rbxassetid://9118587493`, 크리에이터 스토어 'Rock Drop On Concrete Drops Breaks 1 (SFX)', W4-50)뿐이고 C4-A01~A11을 지킨다. 다른 에셋 ID는 같은 절차로 PM 승인과 정보보안 검토를 다시 받는다.
- **C4-A01 확인 먼저**: 아래 확인 절차를 통과하기 전에는 C4-03 코드를 고치지 않는다. 못 미치면 C4-03만 멈추고(같은 작업의 다른 행은 계속) 확인 출력 한 줄을 PM에게 보고한다. 검수도 같은 확인을 다시 돌린다.
- **C4-A02 주소 한 곳**: 글자 `rbxassetid://9118587493`은 `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`의 지역 상수 한 줄(`BREAK_SOUND_ID`)에만 둔다. break·break_one 등록과 미리 불러오기가 모두 이 상수를 쓴다. 주석·Sfx·다른 컨트롤러·공개 Config·Names·Strings에 같은 숫자를 다시 쓰지 않는다(문서에는 적어도 된다).
- **C4-A03 다른 에셋 0**: 4c 뒤 src 전체에서 `rbxassetid://` 줄 1, `http://`·`https://` 0, `impact_explosion_03` 0. 나머지 효과음은 모두 `rbxasset://sounds/`.
- **C4-A04 못 불러올 때**: 미리 불러오기 상태가 Failure·TimedOut이거나 호출이 오류면 break·break_one은 `rbxasset://sounds/action_jump_land.mp3`(지금 hit 파일)를 낮게 낸다. 옛 폭발음으로 돌아가지 않는다. 판단은 클라이언트 안에서만, 서버로 보내는 것 0, 다시 시도 반복 0(시작 때 한 번), 라이브 경고 줄 0(Studio에서만 한 번).
- **C4-A05 미리 불러오기**: 클라이언트 세션마다 한 번, Init·Start를 막지 않는 task.spawn 스레드에서 `ContentProvider:PreloadAsync`를 pcall로 감싸 이 상수 하나만 부른다. 문자열로 부르거나 Sfx 풀(`SoundService.SmtSfx`) 안의 Sound로 부른다. 그 밖의 곳(Workspace·PlayerGui·ReplicatedStorage)에 Sound나 새 인스턴스를 만들지 않는다. 스크립트에서 MarketplaceService·InsertService·HttpService를 부르지 않는다.
- **C4-A06 크기 상한**: Volume은 break 0.3 이하, break_one 0.45 이하(W4-44 시작값. 낮추기는 자유, 올리려면 PM). Looped 끔. 피치는 원음 근처에서 시작해 0.5~2.0 안(Sfx의 ±5% 흔들기 그대로). 동시 소리는 Sfx 풀(키당 4, 두 키 합 8)을 넘지 않고 새 풀·폴더를 만들지 않는다. 확인 Play에서 그 Sound의 TimeLength(1.0~1.5초)와 IsLoaded를 적는다. 3초를 넘으면 에셋이 바뀐 것으로 보고 PM에게 묻는다.
- **C4-A07 RT-57**: 에셋 상수 줄이 digits8에 FAIL로 걸리는 것은 알고 있는 예외다. 숫자·문자열을 쪼개 붙이거나 지수 표기로 써서 스캐너를 피하지 않는다(rt57 문서 2장: 고의적인 우회 자체가 실패다). 4c 스캔 보고에 그 한 줄을 '경로:줄:digits8 — C4-03 에셋 상수(C4-A07)'로 따로 적고 나머지 FAIL은 0.
- **C4-A08 서버와 무관**: 소리 고침은 서버 호출·리모트·속성·Config 칸을 만들지 않는다. 새 Sfx 키가 필요하면 통합 절 newNames에 적힌 것만(이 절은 새 Sfx 키 0).
- **C4-A09 Edit 점검**: 웨이브 3 결정 2.6대로 가짜 sfx = { register, play }를 넣고 실제 Sfx.play를 부르지 않는다(SoundService에 SmtSfx가 생겨 저장본에 남는다). 확인 호출은 점검 사본 밖의 한 번짜리 execute_luau다.
- **C4-A10 에셋이 내려가거나 바뀔 때**: 검열·삭제·비공개면 불러오기가 실패해 C4-A04 대체음이 나고 게임·서버에는 영향이 없다. 내용이 바뀌면 다른 소리가 날 뿐이다(오디오 에셋에 같은 id로 새 판을 올리는 길이 없다고 알지만 확인하지 못했다). 게시 전 점검마다 확인을 다시 돌려 updated와 길이를 비교하고(Q-05) CEO가 확인 Play에서 듣는다.
- **C4-A11 허용 목록**: 바꾸지 않는다(`SoundService.**<TAB>*`가 Sfx의 Sound를 덮는다). 확인 Play 비교에서 SoundService 아래가 UNLISTED로 나오면 멈추고 PM에게 알린다.
- **확인 절차(C4-A01)**: 누가: 작업 CA 구현 에이전트가 C4-03을 고치기 전에 한 번, PM 독립 검수가 한 번 더, 게시 전 점검(기준서 §13.3)마다 PM이 한 번(Q-05). 어떻게: Studio Edit에서 한 번의 execute_luau('시험 코드 2'). 어떤 스크립트에도 넣지 않는다(RT-57 marketplace 규칙). 반복 없음, 30초 안. 계정 번호는 돌려주지 않는다. ① `GetProductInfo(9118587493, Asset)`. 실패면 'INFO_FAIL'을 돌려주고 한 번만 다시 해 본다. 또 실패하면 C4-03을 멈추고 PM에게 묻는다 ② 참·거짓으로만 돌려준다: audio(AssetTypeId가 Audio), type, name(제목이 'Rock Drop On Concrete Drops Breaks 1 (SFX)'), creator(만든 쪽 이름이 기준 문서 W4-44 괄호 안의 계정 이름을 그대로 옮긴 글자와 같다), creatorType 글자. 기록만: verified, updated ③ 부모 없는 Sound(SoundId = 'rbxassetid://9118587493')를 PreloadAsync(pcall)로 불러와 상태와 TimeLength를 읽고 지운다. **통과 기준(모두 참)**: GetProductInfo 성공이고 audio=true / creator=true이고 creatorType이 User 또는 Group / name=true / preload가 Enum.AssetFetchStatus.Success / 길이 1.0~1.5초. 못 미치면 C4-03 구현을 멈추고(같은 작업의 다른 행은 계속) 출력 한 줄(참·거짓, 종류 번호, 만든 쪽 종류 글자, updated, preload 상태, 길이)을 그대로 PM에게 보고한다. updated 값은 검토 기록에 남겨 게시 전마다 비교한다. 게시본의 사용 권한(경험 단위)은 확인 Play와 T19 게시본에서 소리가 나는 것으로 본다(CEO가 듣는다, W4-50).

- **바꿀 내용**: (1) MF-2: break·break_one이 상수 `BREAK_SOUND_ID` 하나를 크기 0.3·0.45, 높이 1로 쓰고 `fallback = true`를 단다. 대신할 소리는 파일 상수 `BREAK_FALLBACK_FILE`(action_jump_land.mp3)과 높이 상수 `BREAK_FALLBACK_PITCH`(0.9. 타격음 hit 1.0보다 낮고, 같은 파일을 쓰는 ui_deny 0.7·bag_full 0.6과 떨어지게. Q-CA2). swing·hit·bag_add 줄은 그대로다. (2) MF-5: Init 반복이 `fallback = true`인 키만 `{ id = SOUND_ROOT .. BREAK_FALLBACK_FILE, volume = 자기 크기, pitch = BREAK_FALLBACK_PITCH }`를 opts.fallback으로 넘기고, 주소는 `def.id or (SOUND_ROOT .. def.file)`이다. (3) SFX-1~SFX-5: register는 opts.fallback이 표이고 id가 비지 않은 글자이며 soundId와 다를 때만 항목에 fallback을 두고, 그런 키만 `pcall(preloadEntry, key, entry)`로 풀 첫 Sound(pool[1])를 지금 만들어 task.spawn 안에서 PreloadAsync(pcall)한다. 상태가 Success가 아니고 IsLoaded도 아니면(호출 오류 포함) `useFallback`이 그 키의 id·크기·높이를 fallback으로 한 번 바꾸고 이미 만든 풀 Sound의 SoundId·Volume도 바꾸며 Studio 경고 한 줄을 낸다(다시 시도 없음, 라이브 경고 0). preloadEntry가 시작하지 못하면 경고 한 줄을 내고 그 키는 지금처럼 첫 재생 때 소리를 만든다(Init이 멈추지 않는다). fallback이 없는 12키는 지금과 똑같다. nextSound는 Sound 만들기를 newSound로 나눴을 뿐 동작이 같다. 풀 4개, 같은 키 0.06초, ±5% 흔들기, Setting_Sfx 0이면 무음은 그대로다. (4) 조건 C4-A05의 '세션마다 한 번'은 '키마다 한 번(두 키라 같은 에셋을 두 번), 다시 시도 0'으로, C4-A04의 '경고 한 번'은 '키마다 한 줄'로 읽는다(정보보안 확인이 필요하다. Q-CA1).

MF-2 앞:

```lua
-- 임시 효과음: Studio 설치본에 있는 rbxasset://sounds/ 파일만 쓴다(조건 T15-7). 길이는 이 PC 의 설치본 실측이다.
local SFX = {
	{ key = "swing", file = "action_get_up.mp3", volume = 0.35, pitch = 1.4 }, -- 0.58초 천 스치는 소리를 빠르게
	{ key = "hit", file = "action_jump_land.mp3", volume = 0.5, pitch = 1 }, -- 0.26초 둔탁한 착지음
	{ key = "break", file = "impact_explosion_03.mp3", volume = 0.35, pitch = 1.6 }, -- 2.59초 폭발음을 작고 높게
	{ key = "break_one", file = "impact_explosion_03.mp3", volume = 0.7, pitch = 1 }, -- 같은 파일을 크고 낮게(한 방 컷 강조)
```

MF-2 뒤:

```lua
-- 임시 효과음: Studio 설치본에 있는 rbxasset://sounds/ 파일만 쓴다(조건 T15-7). 길이는 이 PC 의 설치본 실측이다.
-- 예외 하나(W4-44·W4-50, T15-7 개정): break·break_one 은 CEO 가 고른 크리에이터 스토어 소리(1.2초)다. 주소는 아래 상수 한 줄에만 둔다.
--   이 줄은 RT-57 digits8 에 걸리는 알려진 예외다(4c 정보보안 조건 C4-A07). 숫자를 쪼개거나 바꿔 쓰지 않는다. 크기·높이는 확인 Play 에서 CEO 가 듣고 정한다.
local BREAK_SOUND_ID = "rbxassetid://9118587493"
-- 이 소리를 못 불러오면 Sfx 가 두 키를 타격음 파일의 낮은 음으로 바꾼다(옛 폭발음으로 돌아가지 않는다. W4-66 ⑧, 조건 C4-A04)
local BREAK_FALLBACK_FILE = "action_jump_land.mp3"
local BREAK_FALLBACK_PITCH = 0.9 -- 타격음(hit 1)보다 낮게, 같은 파일을 쓰는 ui_deny(0.7)·bag_full(0.6)과는 떨어지게
local SFX = {
	{ key = "swing", file = "action_get_up.mp3", volume = 0.35, pitch = 1.4 }, -- 0.58초 천 스치는 소리를 빠르게
	{ key = "hit", file = "action_jump_land.mp3", volume = 0.5, pitch = 1 }, -- 0.26초 둔탁한 착지음
	{ key = "break", id = BREAK_SOUND_ID, volume = 0.3, pitch = 1, fallback = true }, -- 1.2초 바위가 떨어져 깨지는 소리(원음 높이)
	{ key = "break_one", id = BREAK_SOUND_ID, volume = 0.45, pitch = 1, fallback = true }, -- 같은 소리를 조금 크게(한 방 컷 강조)
```

MF-5 앞:

```lua
	for _, def in ipairs(SFX) do
		S.register(def.key, SOUND_ROOT .. def.file, { volume = def.volume, pitch = def.pitch })
	end
```

MF-5 뒤:

```lua
	for _, def in ipairs(SFX) do
		local fallback = nil
		if def.fallback == true then
			fallback = { id = SOUND_ROOT .. BREAK_FALLBACK_FILE, volume = def.volume, pitch = BREAK_FALLBACK_PITCH }
		end
		S.register(def.key, def.id or (SOUND_ROOT .. def.file), { volume = def.volume, pitch = def.pitch, fallback = fallback })
	end
```

SFX-1 앞:

```lua
-- 플레이어 속성 Setting_Sfx가 0이면 재생하지 않는다. 임시음은 rbxasset://sounds/ 경로를 쓴다.
```

SFX-1 뒤:

```lua
-- 플레이어 속성 Setting_Sfx가 0이면 재생하지 않는다. 임시음은 rbxasset://sounds/ 경로를 쓴다(예외: 깨지는 소리 에셋 하나, MiningFeedback 상수).
-- 4c(W4-44·W4-50): register 의 opts.fallback = { id, volume?, pitch? } 를 준 키(지금은 break·break_one 뿐)는 등록 때 풀의 첫 소리를 만들어
--   미리 불러온다(키마다 한 번, 다시 시도 없음). 못 불러오면(Success 가 아니고 IsLoaded 도 아니면, 오류 포함) 그 키를 fallback 소리로 한 번 바꾸고
--   Studio 에서만 경고 한 줄을 낸다. fallback 이 없는 키는 지금처럼 첫 재생 때 소리를 만든다. 풀(키마다 4개)과 같은 키 60ms 규칙은 그대로다.
```

SFX-2 앞:

```lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")
```

SFX-2 뒤:

```lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ContentProvider = game:GetService("ContentProvider")
```

SFX-3 앞:

```lua
local warnedMissing = {}
```

SFX-3 뒤:

```lua
local warnedMissing = {}
local preloadEntry -- register 가 부른다(아래 nextSound 뒤에서 정한다)
```

SFX-4 앞(Sfx.register의 56~65줄. 그 위의 인자 검사와 같은 키 거절 48~55줄은 그대로):

```lua
	opts = if type(opts) == "table" then opts else {}
	entries[key] = {
		id = soundId,
		volume = if type(opts.volume) == "number" then opts.volume else DEFAULT_VOLUME,
		pitch = if type(opts.pitch) == "number" and opts.pitch > 0 then opts.pitch else 1,
		pool = {},
		nextIndex = 1,
		last = -math.huge,
	}
	return true
```

SFX-4 뒤:

```lua
	opts = if type(opts) == "table" then opts else {}
	local entry = {
		id = soundId,
		volume = if type(opts.volume) == "number" then opts.volume else DEFAULT_VOLUME,
		pitch = if type(opts.pitch) == "number" and opts.pitch > 0 then opts.pitch else 1,
		pool = {},
		nextIndex = 1,
		last = -math.huge,
	}
	local fb = opts.fallback
	if type(fb) == "table" and type(fb.id) == "string" and fb.id ~= "" and fb.id ~= soundId then
		entry.fallback = {
			id = fb.id,
			volume = if type(fb.volume) == "number" then fb.volume else entry.volume,
			pitch = if type(fb.pitch) == "number" and fb.pitch > 0 then fb.pitch else entry.pitch,
		}
	end
	entries[key] = entry
	if entry.fallback ~= nil and not pcall(preloadEntry, key, entry) then
		studioWarn("미리 불러오기를 시작하지 못했다: " .. key) -- 그 키는 지금처럼 첫 재생 때 소리를 만든다
	end
	return true
```

SFX-5 앞:

```lua
local function nextSound(entry)
	local index = entry.nextIndex
	entry.nextIndex = index % POOL_SIZE + 1
	local sound = entry.pool[index]
	if sound == nil or sound.Parent == nil then
		sound = Instance.new("Sound")
		sound.SoundId = entry.id
		sound.Volume = entry.volume
		sound.Parent = ensureFolder()
		entry.pool[index] = sound
	end
	return sound
end
```

SFX-5 뒤:

```lua
local function newSound(entry)
	local sound = Instance.new("Sound")
	sound.SoundId = entry.id
	sound.Volume = entry.volume
	sound.Parent = ensureFolder()
	return sound
end

local function nextSound(entry)
	local index = entry.nextIndex
	entry.nextIndex = index % POOL_SIZE + 1
	local sound = entry.pool[index]
	if sound == nil or sound.Parent == nil then
		sound = newSound(entry)
		entry.pool[index] = sound
	end
	return sound
end

-- 못 불러온 키를 fallback 소리로 한 번 바꾼다. 이미 만든 풀 소리도 바꾼다.
local function useFallback(key, entry)
	local fb = entry.fallback
	if fb == nil or entry.id == fb.id then
		return
	end
	entry.id, entry.volume, entry.pitch = fb.id, fb.volume, fb.pitch
	for _, sound in pairs(entry.pool) do
		sound.SoundId = fb.id
		sound.Volume = fb.volume
	end
	studioWarn("소리를 못 불러와 대신할 소리로 바꿨다: " .. key)
end

-- 풀의 첫 소리를 지금 만들어 미리 불러온다(첫 재생이 늦거나 무음이 되지 않게). 기다림은 따로 도는 스레드가 한다(register 는 양보하지 않는다).
preloadEntry = function(key, entry)
	local sound = newSound(entry)
	entry.pool[1] = sound
	task.spawn(function()
		local status = nil
		local ok = pcall(function()
			ContentProvider:PreloadAsync({ sound }, function(_, fetched)
				status = fetched
			end)
		end)
		if ok and (status == Enum.AssetFetchStatus.Success or sound.IsLoaded) then
			return
		end
		useFallback(key, entry)
	end)
end
```

Q-CA2에서 0.8을 고르면 MF-2의 높이 줄만 이렇게 쓴다:

```lua
local BREAK_FALLBACK_PITCH = 0.8 -- 타격음(hit 1)보다 낮게(같은 파일을 쓰는 ui_deny 0.7 과 가깝다. PM 판정)
```

- **Edit 확인 사례**('시험 코드 2'는 확인 절차, '시험 코드 3'은 정적 대조와 Sfx 사본 가드. 고치기 전과 뒤에 돌린다):
  1. E0 확인 절차(시험 코드 2): 통과 기준 모두 참. 못 미치면 C4-03만 멈춘다.
  2. E1 MiningFeedback 줄(정적 대조, Init을 부르지 않는다): `local BREAK_SOUND_ID = "rbxassetid://9118587493"` 1줄, `local BREAK_FALLBACK_FILE = "action_jump_land.mp3"` 1줄, `local BREAK_FALLBACK_PITCH = 0.9 `로 시작하는 줄 1, break 줄(`id = BREAK_SOUND_ID, volume = 0.3, pitch = 1, fallback = true`)·break_one 줄(0.45) 각 1, swing·hit·bag_add 줄이 지금과 같음, Init 반복의 fallback 줄과 register 줄 각 1. 고치기 전 FAIL(폭발음 줄).
  3. E2 주소 한 곳(C4-A02·A03): ServerScriptService·ReplicatedStorage·ReplicatedFirst·StarterPlayer·StarterGui·StarterPack·Workspace 아래 모든 스크립트 Source(QAOwners는 건너뛴다)에서 주석 포함 '9118587493'이 든 줄 1(그 줄의 경로가 MiningFeedback), 'rbxassetid' 줄 1, 'impact_explosion' 0, 'http://'·'https://' 0. 고치기 전 0·0·2·0이라 FAIL.
  4. E3 Sfx 사본 가드(앞뒤 같다. fallback을 준 등록은 하지 않아 SoundService에 아무것도 생기지 않는다): Sfx 사본을 require해 `register("c403_plain", "rbxasset://sounds/volume_slider.ogg", { volume = 0.25 })`, `register("c403_nil", …)`(opts 없음), `register("c403_same", "rbxasset://sounds/x.mp3", { fallback = { id = "rbxasset://sounds/x.mp3" } })`(id가 같아 fallback 없음), `{ fallback = { id = "" } }`, `{ fallback = "oops" }` → 모두 true, has true, SoundService 직계 자식 수 그대로, SmtSfx 0. 시작 때 SoundService에 SmtSfx가 있으면 멈추고 보고한다. 같은 키 두 번 등록은 하지 않는다(경고 줄이 출력에 섞인다).
  5. E4 Sfx 정적(고친 Source): 'local preloadEntry'로 시작하는 줄 1이 `function Sfx.register(`보다 앞, `local function useFallback(key, entry)`이 `preloadEntry = function(key, entry)`보다 앞, 'pcall(preloadEntry, key, entry)' 1, 'ContentProvider:PreloadAsync(' 1, 'task.spawn(' 1, while·repeat 0, 8자리 이상 숫자 0, 'rbxassetid' 0. 고치기 전 FAIL.
  6. E5 회귀: '시험 코드 1'의 C4-01·C4-02 사례가 그대로 PASS(깨짐 키 이름 그대로).
  7. E6 RT-57 v1.2 전체 규칙을 MiningFeedback·Sfx 두 뿌리에: MiningFeedback FAIL 정확히 1(digits8, BREAK_SOUND_ID 줄)·목록 0, Sfx FAIL 0·목록 0. 보고에 '경로:줄:digits8 — C4-03 에셋 상수(C4-A07)'를 따로 적는다.
  8. E7 정리: `__SelfCheck_CA` 없음, SoundService·ServerStorage·Workspace 직계 자식 수가 시작 때와 같음, shared 키 0.
  - Q-CA3에서 PM과 정보보안이 예외를 허락하면 더한다(허락이 없으면 하지 않는다): (가) MiningFeedback 사본의 `Init()`을 가짜 names·sfx(기록기)·net 셋을 모두 넣었을 때만 한 번 불러 등록 5키의 (id, volume, pitch, fallback)을 기록하고, 가짜 net.on이 정확히 3번이며 Init 앞뒤로 SoundService·Workspace 직계 자식 수가 같은지 본다 (나) Sfx 사본에 fallback을 준 등록(없는 파일 'rbxasset://sounds/c403_missing.mp3'과 있는 파일 'action_get_up.mp3')을 해 SmtSfx에 Sound 2개가 생기고 없는 쪽이 action_jump_land.mp3로 바뀌는지 5초 안에 보고, 본문 전체를 pcall로 감싸 끝에 반드시 SmtSfx와 사본을 지운다.
- **확인 Play로 넘길 것**: P-SND1~P-SND9(아래 모음).
- **지킬 것**: Sfx는 14키가 같이 쓰는 공유 모듈이다. 바뀌는 것은 fallback을 준 두 키뿐이다(E3, P-SND5). register 안의 새 일은 pcall로 감싸 Init이 멈추지 않는다(멈추면 Client.Main이 MiningFeedback의 Start를 건너뛰어 채광 연출 전체가 죽는다. P-SND0). 숫자 주소는 한 줄(E2). 깨짐 두 키가 같은 SoundId라 소리 집계는 Volume(0.3/0.45)으로 가르고, hit은 SoundId action_jump_land.mp3 + Volume 0.5로 센다(대신할 깨짐 소리 0.3/0.45와 구별). 클라이언트 실행 때 SmtSfx와 Sound 2개가 Init 무렵 생긴다(Edit 저장본에는 생기지 않는다). 겹침 규칙은 그대로다: CEO가 듣고 어지러우면 4c에서는 크기만 낮추고, 키별 동시 재생 상한이나 소리 뒤 자르기는 빠른 곡괭이를 들일 때(W4-28) 정한다.

#### C4-04 가판 앞·판매·가득에서 첫 안내 숨기고 10초 창 멈추기 (근거: W4-48, W4-66 ⑨, T18 묶음 IA X-IA-01, G의 K2-02)

- **원인(코드에서 확인한 것)**: ① `Controller._hintStep`(267~300줄)은 첫 안내를 켤 조건을 `eligible = (i.tutorialStep or 1) <= 1 and not h.swung and i.mode ~= "Hidden"` 하나로만 정한다. 그래서 버튼이 Shop(가판 10스터드 안)·Sell·Full이어도 intro가 켜지고 10초 창과 세션 3번(`h.shows += 1`)을 쓴다. ② `renderHints`(454줄~)의 TouchHint 보임 조건(458줄)이 `touch and hint ~= "none" and S.mode ~= "Hidden"`이라 금색 '상점' 단추 위에 '버튼을 꾹 누르면 캐요'가 뜬다(IA Play 2, 61.51~71.61초, 화면 T18IA_4). ③ 모드가 Hidden(모달·로딩)이 되면 284줄이 `h.visibleSince = nil`로 열린 창을 버리고 hiddenAt은 적지 않는다. 돌아오면 바로(첫 창이었으면) 새 창을 열어 shows를 하나 더 쓴다. 보고(X-IA-01)의 짐작 '켜질 조건에 Mine만이 빠졌다'는 코드와 같고, ③은 보고에 없던 것이다(Mine 조건만 더하면 가판을 지날 때마다 창이 버려지고 새 창이 열려 3번이 금방 다 쓰인다). PC: renderHints는 Sell 모드에서 KeyHint에 판매 글('[E] 판매 +N')을 먼저 그려 첫 안내가 안 보이는데도 지금은 창이 흐르고, Full 모드에서는 '마우스 왼쪽 버튼을 꾹 누르세요'가 보이지만 누르면 '가방이 가득' 토스트만 난다. UI 스펙 4.4 표는 '가방 가득 → 힌트 숨김', '상인 근처 → PC는 [E] 판매 칩'이다. 가판 앞 PC 안내는 클릭으로 캐는 말이라 어긋나지 않는다(G의 K2-02).
- **자리**: ActionController `_hintStep` 위 주석(262줄)과 본문(282~298줄), recompute의 `_hintStep` 입력 표(590~595줄), renderHints의 TouchHint 줄(458줄).
- **바꿀 내용**: (1) AC-9·AC-10: eligible에서 Hidden 조건을 빼고(첫 스윙 전·1단계만 본다) 그 아래 `canShow`(권고 (라): `i.mode == "Mine" or (i.mode == "Shop" and not i.touch)`)를 둔다. 숨는 동안(not canShow)에는 열린 창이 있고 아직 안 멈췄으면 `h.hiddenAt = t`만 적고 'none'을 돌려준다(새 창을 열지 않아 횟수를 쓰지 않는다. 20초 다시 보이기 간격은 숨은 동안에도 흐른다). 창이 열린 채 다시 보이면 `h.visibleSince += t - h.hiddenAt`로 멈춘 만큼 밀고 남은 시간만 보인다. 새 창을 여는 줄은 `h.visibleSince, h.hiddenAt = t, nil`. 말풍선 부분, 10초 끝 처리, 3번 검사, `_newHintState`는 그대로다. (2) AC-14: recompute가 `touch = M.UIState.get("inputMode") == "Touch"`를 넘긴다(touch가 없는 옛 호출은 PC 규칙). (3) AC-12: TouchHint는 첫 안내를 모드가 Mine일 때만 그린다(입력 방식이 PC에서 터치로 바뀐 직후 다음 recompute(0.15초)까지 옛 intro가 상점 단추 위에 깜빡이는 것을 막는다). 말풍선은 그대로다. 바꾸지 않는 것: `_decideMode`, `_newCore`, 판매·상점 열기 경로, KeyHint 그리기, Pin 맥동 함수, 상수(10초·20초·3번), 서버 호출.

AC-9 앞:

```lua
-- 입력 힌트와 말풍선 한 걸음. h = 지속 상태, i = { tutorialStep, miningState, mode }. 돌려주는 값: 'bubble' | 'intro' | 'none'
```

AC-9 뒤:

```lua
-- 입력 힌트와 말풍선 한 걸음. h = 지속 상태, i = { tutorialStep, miningState, mode, touch }. 돌려주는 값: 'bubble' | 'intro' | 'none'
-- W4-48: 첫 안내는 그 입력으로 지금 캘 수 있을 때만 보인다(터치는 Mine, PC·패드는 Mine·Shop. 가득은 UI 스펙 4.4 대로 숨김). 숨은 동안은 10초 창과 세션 3번을 쓰지 않는다.
--   hiddenAt = 힌트가 마지막으로 숨은 시각. 창이 열린 채(visibleSince ~= nil) 숨으면 멈춘 시각이고, 다시 보일 때 멈춘 만큼 visibleSince 를 뒤로 민다.
```

AC-10 앞:

```lua
	local eligible = (i.tutorialStep or 1) <= 1 and not h.swung and i.mode ~= "Hidden"
	if not eligible then
		h.visibleSince = nil
		return "none"
	end
	if h.visibleSince ~= nil then
		if t - h.visibleSince < HINT_SHOW_SECONDS then
			return "intro"
		end
		h.visibleSince, h.hiddenAt = nil, t
		return "none"
	end
	if h.shows < HINT_MAX_SHOWS and (h.hiddenAt == nil or t - h.hiddenAt >= HINT_REPEAT_AFTER) then
		h.shows += 1
		h.visibleSince = t
		return "intro"
	end
```

AC-10 뒤:

```lua
	local eligible = (i.tutorialStep or 1) <= 1 and not h.swung
	if not eligible then
		h.visibleSince = nil
		return "none"
	end
	local canShow = i.mode == "Mine" or (i.mode == "Shop" and not i.touch)
	if not canShow then
		if h.visibleSince ~= nil and h.hiddenAt == nil then
			h.hiddenAt = t -- 보이던 창을 멈춘다(횟수는 이미 셌다. 남은 시간은 다시 보일 때 쓴다)
		end
		return "none" -- 숨은 동안에는 새 창을 열지 않는다(20초 간격은 계속 흐른다)
	end
	if h.visibleSince ~= nil then
		if h.hiddenAt ~= nil then
			h.visibleSince += t - h.hiddenAt -- 멈춘 동안은 10초 창에 넣지 않는다
			h.hiddenAt = nil
		end
		if t - h.visibleSince < HINT_SHOW_SECONDS then
			return "intro"
		end
		h.visibleSince, h.hiddenAt = nil, t
		return "none"
	end
	if h.shows < HINT_MAX_SHOWS and (h.hiddenAt == nil or t - h.hiddenAt >= HINT_REPEAT_AFTER) then
		h.shows += 1
		h.visibleSince, h.hiddenAt = t, nil
		return "intro"
	end
```

AC-12 앞:

```lua
		local show = touch and hint ~= "none" and S.mode ~= "Hidden"
```

AC-12 뒤:

```lua
		local show = touch and S.mode ~= "Hidden" and (hint == "bubble" or (hint == "intro" and S.mode == "Mine")) -- W4-48: 첫 안내는 버튼이 채굴(Mine)일 때만, 말풍선은 그대로
```

AC-14 앞:

```lua
		mode = mode,
	}, now())
```

AC-14 뒤:

```lua
		mode = mode,
		touch = M.UIState.get("inputMode") == "Touch", -- W4-48: 터치 안내는 버튼이 Mine 일 때만 센다
	}, now())
```

Q-CA4에서 (가)를 고르면 AC-9 뒤의 둘째 줄과 AC-10 뒤의 canShow 줄만 이렇게 쓴다:

```lua
-- W4-48: 첫 안내가 숨은 동안(터치는 버튼이 Mine 이 아닐 때, PC·패드는 Hidden 일 때)은 10초 창과 세션 3번을 쓰지 않는다.
	local canShow = if i.touch then i.mode == "Mine" else i.mode ~= "Hidden"
```

- **Edit 확인 사례**('시험 코드 4'. `RULE = "ra"`. 고치기 전 FAIL: E0·E1·E2·E3·E4·E5(둘)·E10a·E11·E12·E13. 고친 뒤 모두 PASS. 기대값은 지금 코드와 고친 코드를 파이썬 상태기계로 옮겨 돌려 맞췄다):
  1. E0 소스 글자: recompute의 `_hintStep` 입력 표 안에 `touch = M.UIState.get("inputMode") == "Touch"`가 있다((2)가 빠지면 E1~E4는 통과해도 터치가 PC 규칙으로 돈다).
  2. E1 터치 가판: t=0 Shop(touch) → 'none:0'(지금 'intro:1').
  3. E2 터치 판매·가득: t=0 Sell, 1 Full → 'none:0,none:0'.
  4. E3 멈춤과 이어 보임(터치): 0 Mine, 4 Shop, 9 Mine, 14.5 Mine, 15 Mine → 'intro:1,none:1,intro:1,intro:1,none:1'(보인 시간 0~4 + 9~15 = 10초).
  5. E4 숨은 동안 새 창 없음(터치): 0 Mine, 10 Mine, 31 Shop, 40 Mine → 'intro:1,none:1,none:1,intro:2'.
  6. E5a·E5b 모달 멈춤(touch false·true): 0 Mine, 3 Hidden, 8 Mine, 14.5 Mine, 15 Mine → 'intro:1,none:1,intro:1,intro:1,none:1'(지금은 8초에 새 창 'intro:2').
  7. E6 PC 가판(회귀): touch false, 0 Shop, 10 Shop → 'intro:1,none:1'.
  8. E7 세션 3번(회귀, 터치 Mine): 0, 10, 30, 40, 60, 70, 90, 200 → 'intro:1,none:1,intro:2,none:2,intro:3,none:3,none:3,none:3'.
  9. E8 첫 스윙 뒤(회귀): swung = true, 0 Mine → 'none:0'.
  10. E9 말풍선(회귀): 터치 Mine HoldNoTarget, 0, 0.5, 2.4, 2.6 → 'intro:1,bubble:1,bubble:1,intro:1'.
  11. E10a 그리기(가짜 표, 인스턴스 0): 터치, hintKind 'intro', mode 'Shop' → TouchHint.Visible false(지금 true). E10b 'intro'+'Mine' → true·'mine.hint.touch'. E10c 'bubble'+'Shop' → true·'mine.no_target'.
  12. E11 PC 가득: touch false, 0 Full → (라) 'none:0'((가)면 'intro:1').
  13. E12 PC 판매: touch false, 0 Mine, 3 Sell, 8 Mine, 14.5 Mine, 15 Mine → (라) 'intro:1,none:1,intro:1,intro:1,none:1'((가)면 'intro:1,intro:1,intro:1,none:1,none:1').
  14. E13 멈춘 채 첫 스윙(터치): 0 Mine, 3 Shop, 그 뒤 swung = true, 8 Mine, 30 Mine → 'intro:1,none:1,none:1,none:1'(지금 'intro:1,intro:1,none:1,none:1').
  15. 코드 읽기: `_hintStep`을 부르는 곳은 recompute 하나이고 그 입력 표에 touch가 있다. `hiddenAt`을 읽는 곳은 `_hintStep`뿐이다.
- **확인 Play로 넘길 것**: P-HINT1~P-HINT6(아래 모음).
- **지킬 것**: 주 경로 G-04(새 플레이어의 첫 안내 → 첫 스윙에 숨김)는 Mine에서 지금과 같은 길이다(E7·E8·E9, P-HINT5). touch 한 줄이 빠지면 화면에는 안 보이는 채 터치가 PC 규칙으로 도니 E0이 지킨다. 알려진 한계(고치지 않는다): 창이 끝나기 한 걸음(0.15초) 안에 숨었다가 다시 보이면 0.15초 이하로 한 번 깜빡이고 Pin이 새로 맥동을 시작했다가 끊긴다. 다시 보일 때마다 Pin이 새로 3번 맥동한다(N1 규칙). 말풍선 2초와 사망·부활 대기·ESC 메뉴 동안은 창이 지금처럼 흐른다. 숨은 시간만큼 다음 힌트가 늦어질 수 있다(3번 안에서). 같은 함수 renderHints를 C4-05가 고치지만 줄이 겹치지 않는다.

#### C4-05 PC 키 안내 글자가 줄임표로 잘리는 것 (근거: W4-52, W4-66 ⑩, T18 묶음 G G-01)

- **원인(코드에서 확인한 것)**: ① `textWidth`(376~388줄)는 `label.TextBounds.X`를 그대로 폭으로 쓴다(못 읽을 때만 글자 수 × 크기 × 0.62). ② `KeyHint.Face.Label`은 TextTruncate = AtEnd, TextWrapped = false다(design `build/ui/10_hud.luau` 103줄 `trunc = true`, `ui_tree_dump.txt` 94줄). ③ renderHints가 그 값으로 KeyHint 폭을 정하고(506줄 `width = min(320, x + labelW + 12)`) 라벨 폭을 'KeyHint 폭 − x − 8'로 다시 맞춘다(509줄). 그래서 라벨이 글보다 좁으면 TextBounds는 줄임표로 잘린 폭을 돌려주고 그 값으로 또 좁게 잡혀 한 번 잘리면 다시 넓어지지 않는다(보고의 원인 문장과 같다). 더해서 (가) KeyHint 하나를 안내(`mine.hint.mouse`)·말풍선(`mine.no_target`)·판매(`sell.action_amount`)가 같이 써서 짧은 글 뒤의 긴 글이 처음부터 잘린다. T18 G의 '판매…'는 상인 앞 Sell 모드에서 말풍선 뒤에 나왔다(Sell 모드는 0.15초마다 다시 그려 매 틱 좁아진다). (나) 추정(확인 못 함): TextBounds는 화면 배율(Hud.Canvas.Scale, 이 PC 0.9375)이 곱해진 화면 픽셀 값인데 코드는 dp로 쓴다. 이 추정이 맞아야 템플릿 라벨(132dp)이 글(129dp)보다 넓은데도 첫 안내부터 잘린 것이 설명된다. 실제 ko 문구는 '마우스 왼쪽 버튼을 꾹 누르세요'(Strings.Mining 9줄)이고 보고가 옮긴 '…꾹 눌러 캐요'와 다르다.
- **자리**: ActionController 맨 위 서비스 줄(15줄 아래 한 줄)과 지역 함수 `textWidth`. renderHints 본문은 그대로다(textWidth를 부르는 곳은 495·499줄 둘뿐).
- **바꿀 내용**: textWidth가 두 값 가운데 큰 값을 올림한다. ① `TextService:GetTextSize(text, label.TextSize, label.Font, Vector2.new(10000, 10000)).X`(기본 글자 크기의 자연 폭, dp. Font가 Unknown이면 건너뛴다) ② 잘림을 잠깐 끄고(TextTruncate None → TextBounds.X 읽기 → 원래 값으로 되돌리기, 한 프레임 안) 읽은 폭 ÷ 화면 배율(KeyHint의 AbsoluteSize.Y ÷ Size.Y.Offset)(지금 배율에서 실제로 그려지는 폭. 엔진이 글자 크기를 반올림해 그리는 차이까지 담는다). 둘 다 못 읽으면 지금의 어림값. 엔진 읽기는 모두 pcall이고 되돌리기는 측정 pcall 밖에서 따로 한다. ②는 폭을 넓히기만 해서(최대 320) 잘림 쪽으로는 해가 없다. 양보하는 GetTextBoundsAsync는 쓰지 않는다(0.15초 판매 틱 안에서 양보하지 않는다). 그대로 두는 것: 보임 조건, 캡·안내 글 고르기, 여백 8·8·12, 캡 최소 44, 최대 폭 320, 라벨 위치·크기 식.

AC-3 앞:

```lua
local TweenService = game:GetService("TweenService")
```

AC-3 뒤:

```lua
local TweenService = game:GetService("TweenService")
local TextService = game:GetService("TextService")
```

AC-11 앞:

```lua
local function textWidth(label, text)
	local width = 0
	local ok, bounds = pcall(function()
		return label.TextBounds.X
	end)
	if ok and type(bounds) == "number" and bounds > 0 then
		width = bounds
	end
	if width <= 0 then
		width = (utf8.len(text) or #text) * label.TextSize * 0.62 -- TextBounds 를 못 읽을 때의 어림값
	end
	return math.ceil(width)
end
```

AC-11 뒤:

```lua
-- G-01(W4-52): 글자의 자연 폭(줄임표로 잘리기 전)을 dp 로 잰다. 잘리는 라벨(TextTruncate = AtEnd)의 TextBounds 는 지금 라벨 폭에 잘린 뒤의 폭이라 그대로 쓰지 않는다.
--   ① TextService:GetTextSize: 기본 글자 크기에서의 폭(화면 배율과 지금 라벨 폭에 무관)
--   ② 잘림을 잠깐 끄고 읽은 TextBounds 를 화면 배율(KeyHint 의 AbsoluteSize.Y ÷ Size.Y.Offset)로 나눈 값: 지금 배율에서 실제로 그려지는 폭
--   둘 중 큰 값을 쓴다. 둘 다 못 읽으면 글자 수 어림값. 최대 폭(KEY_MAX_WIDTH)은 부르는 쪽(renderHints)이 지킨다.
local function textWidth(label, text)
	local width = 0
	local ok, size = pcall(function()
		local font = label.Font
		if font == Enum.Font.Unknown then
			return nil
		end
		return TextService:GetTextSize(text, label.TextSize, font, Vector2.new(10000, 10000))
	end)
	if ok and typeof(size) == "Vector2" and size.X > 0 then
		width = size.X
	end
	local okScale, scale = pcall(function()
		return E.keyHint.AbsoluteSize.Y / E.keyHint.Size.Y.Offset
	end)
	if okScale and type(scale) == "number" and scale > 0 and scale < math.huge then
		local truncate = nil
		local okBounds, bounds = pcall(function()
			truncate = label.TextTruncate
			label.TextTruncate = Enum.TextTruncate.None
			return label.TextBounds.X
		end)
		if truncate ~= nil then
			pcall(function()
				label.TextTruncate = truncate -- 잴 때만 끈 잘림을 바로 되돌린다
			end)
		end
		if okBounds and type(bounds) == "number" and bounds > 0 and bounds / scale > width then
			width = bounds / scale
		end
	end
	if width <= 0 then
		width = (utf8.len(text) or #text) * label.TextSize * 0.62 -- 잴 수 없을 때의 어림값
	end
	return math.ceil(width)
end
```

Q-CA5에서 (나) ①만을 고르면 AC-11 뒤를 이렇게 쓴다(②와 그 주석을 뺀다. 시험 코드 5의 C2는 뺀다):

```lua
-- G-01(W4-52): 글자의 자연 폭(줄임표로 잘리기 전)을 dp 로 잰다. 잘리는 라벨(TextTruncate = AtEnd)의 TextBounds 는 지금 라벨 폭에 잘린 뒤의 폭이라 쓰지 않는다.
--   TextService:GetTextSize: 기본 글자 크기에서의 폭(화면 배율과 지금 라벨 폭에 무관). 못 읽으면 글자 수 어림값. 최대 폭(KEY_MAX_WIDTH)은 부르는 쪽(renderHints)이 지킨다.
local function textWidth(label, text)
	local width = 0
	local ok, size = pcall(function()
		local font = label.Font
		if font == Enum.Font.Unknown then
			return nil
		end
		return TextService:GetTextSize(text, label.TextSize, font, Vector2.new(10000, 10000))
	end)
	if ok and typeof(size) == "Vector2" and size.X > 0 then
		width = size.X
	end
	if width <= 0 then
		width = (utf8.len(text) or #text) * label.TextSize * 0.62 -- 잴 수 없을 때의 어림값
	end
	return math.ceil(width)
end
```

- **Edit 구현 전 읽기**(판정 아님, 보고에 적는다): Studio의 `StarterGui.Hud.Canvas.KeyHint.Face.Label`의 Font(기대 Enum.Font.GothamBold)·TextSize 14·TextTruncate AtEnd·TextWrapped false·TextScaled false·RichText false, `KeyCap.Face.Key`의 Font GothamBold·TextSize 12·TextTruncate None, `Enum.Font.Unknown`이 있는지. `GetTextSize('마우스 왼쪽 버튼을 꾹 누르세요', 14, GothamBold).X`와 `GetTextSize('판매 +3', 14, GothamBold).X`를 T18 값(GetTextBoundsAsync 129·35)과 비교해 적고 2 넘게 다르면 PM에게 알린다(②와 Play가 받친다). Font가 Unknown으로 읽히면 진행하되 보고에 적는다.
- **Edit 확인 사례**('시험 코드 5'. 가짜 글 라벨 fakeText: TextBounds를 읽으면 drawn = GetTextSize(Text, TextSize, GothamBold).X × s × k이고 TextTruncate가 AtEnd면 min(drawn, cut), None이면 drawn. nat(t, n) = ceil(GetTextSize(t, n, GothamBold).X). 라벨 폭 L = KeyHint 폭 + 라벨 Size.X.Offset. 가짜 Strings.get은 셋째 인자 언어를 본다):
  1. C1 PC 첫 안내(ko, s 0.9375, cut 88): nat + 4 ≤ L ≤ nat + 5, KeyHint ≤ 320, 캡 폭 = max(44, nat('좌클릭 꾹', 12) + 16)(±1), 캡 보임, 부른 뒤 라벨 AtEnd·캡 글자 None. 고치기 전 L = 92.
  2. C2 글자 크기 반올림 흉내(en·ko, s 0.9, k 13/12.6, cut 88): x + ceil(nat × k) + 12 ≤ 320이면 L ≥ nat × k. 고치기 전 L = 92. ①만이면 en에서 FAIL(ko는 여유 4dp와 거의 같아 경계라 ①만 판정은 en으로 한다).
  3. C2b 되돌리기 길(TextBounds를 읽으면 오류를 던지는 라벨, ko): renderHints가 오류 없이 끝나고 라벨 AtEnd, L = nat + 4(①). 고치기 전 L = 152(어림값).
  4. C3 TextBounds가 배율을 안 곱한 dp인 엔진 흉내(s 1.5, unscaled): ②가 작아도 ①이 이겨 nat + 4 ≤ L ≤ nat + 5. 고치기 전 92.
  5. C4 잘림을 꺼도 TextBounds가 바로 안 바뀌는 엔진 흉내(frozen 88): ①이 이겨 nat + 4 ≤ L ≤ nat + 5. ①이 늘 건너뛰어지는 잘못도 여기서 잡힌다.
  6. C5 짧은 글 뒤 긴 글(라벨이 지금 폭으로 잘린다): intro → bubble → Sell(BagValue 3, 5번) → Sell(BagValue 125) → intro. 단계마다 L ≥ 그 글의 nat + 4, Sell 5번의 KeyHint 폭이 모두 같다. 고치기 전 FAIL.
  7. C5b T18 재현 길(Sell 중 말풍선): Sell(BagValue 3) 3번 → bubble(모드 Sell 그대로) 13번 → Sell 5번. 말풍선 단계마다 L ≥ nat('광석에 가까이 가세요', 14) + 4, 끝 판매 5번은 L ≥ nat('판매 +3', 14) + 4이고 폭이 말풍선 전 판매 폭과 같다. 고치기 전 FAIL.
  8. C6 최대 폭: 안내 글이 'W' 60자 → KeyHint 320, L = 320 − x − 8. 고치기 전 160.
  9. C7 어림값: 라벨 Font = Enum.Font.Unknown, KeyHint AbsoluteSize = 0 → 오류 0, L = ceil(17 × 14 × 0.62) + 4 = 152. 고치기 전 92. `Enum.Font.Unknown`이 없는 엔진이면 이 사례는 오류로 나오니 그 사실을 적고 넘어간다.
  10. C8 패드 판매: 캡 'X', 캡 44, x 60, L ≥ nat('판매 +3', 14) + 4.
  11. C9 터치(회귀, 앞뒤 같다): KeyHint 숨김, 크기 그대로, 라벨 TextBounds 읽기 0번.
  12. 끝: RT-57 v1.2 ActionController FAIL 0, 대조표 일치(C4-06·C4-04와 같이 한 번).
- **확인 Play로 넘길 것**: P-KEY0~P-KEY7(아래 모음).
- **지킬 것**: ②의 되돌리기가 빠지면 긴 글이 판 밖으로 넘친다(C1·C2b가 부른 뒤 AtEnd를 보고, P-KEY3이 판매 중 20번 표본에서 AtEnd를 본다). KeyHint가 지금보다 넓어진다(안내 글은 약 40dp). 최대 320과 가운데 정렬은 그대로이고 DepthChip과는 겹치지 않는다(P-KEY1 캡처). 판매 모드에서 0.15초마다 GetTextSize 2번과 TextBounds 읽기 2번이 더해진다(작다). 힌트 보임 조건·시간·횟수와 판매·채굴 입력 경로는 건드리지 않는다(C9, P-KEY6). 같은 모양의 TextBounds 측정이 ToastController.fitChip에도 있으나 그 라벨은 잘림이 없어 G-01이 아니고 CA 경로 밖이다(고치지 않는다).

#### C4-06 판매 거절 응답 뒤 1초 잠금 (근거: W4-33, W4-66 ⑤, W3-71, T18 묶음 A A-02, 조건 C4-S01·C4-S05)

- **원인(코드에서 확인한 것)**: 판매를 서버로 보내는 길은 ActionController 하나다(터치 탭·키보드 E·패드 X → `sendSell`(531~550줄) → `Controller._trySell`(189줄) → `NetClient.fire('Sell')`). 보낼지 정하는 `Controller._sellAllowed`(179~186줄)는 모드 Sell·살아 있음·DataLoaded·로딩 닫힘·BagKg > 0과 '보낸 뒤 `Config.Play.Ui.sellLockSeconds`(0.5초)'만 본다. ActionController는 SellResult를 받지 않는다. SellResult는 SellReceipt(실패면 토스트·ui_deny·`ActionController.shakeButton()`, 코드는 넘기지 않음)와 HudController(ok일 때만)만 받는다. 그래서 거절이 이어져도 잠금이 늘지 않고 정직한 연타가 0.5초마다 나가 서버 Sell 속도 제한 버킷(`SecurityConfig.Rate.Remotes.Sell`, 값은 정보보안 검토 파일)에 걸린다. 보고와 다른 점: A-02의 'MiningInput 쪽'은 판매 경로가 아니다. A-02 재현은 Client에서 `Remotes.Sell:FireServer()`를 직접 불러 ActionController를 거치지 않았고 그 자리(상인 약 17스터드)는 클라이언트 판매 사거리 12 밖이라 정직한 클라이언트는 보내지 않는다. 그래서 같은 재현으로는 고친 뒤에도 드롭이 그대로 난다(확인에 쓰지 않는다). 정직한 연속 거절의 실제 후보는 지연 중 접근의 TooFar(드물게 Unreachable, 서버 오류의 Busy)이고, Empty는 성공 응답과 같은 프레임에 BagKg 0이 먼저 오므로(묶음 G) 왕복이 0.5초를 넘어 앞 응답 전에 둘째 요청이 나갈 때 많아야 한 번이다.
- **자리**: ActionController 머리 주석 6·9·18줄, 상수 구역(23줄 아래), S 표(38줄), `Controller._sellAllowed`, `Controller._trySell`, sendSell 바로 아래 새 지역 함수 `onSellResult`, `Controller.Init` 끝, 파일 끝 시험 이음매.
- **바꿀 내용**: SellResult를 Init에서 따로 받아(NetClient.on은 BindableEvent라 받는 쪽이 여럿이어도 된다. 서버로 가는 것은 없다) 거절이면 받은 시각을 `S.sellDeniedAt`에 적고, `_sellAllowed`에 '그 뒤 `SELL_DENY_LOCK_SECONDS`(1.0초) 동안 보내지 않는다'를 AND로 더한다. 기존 0.5초 잠금(보낸 시각 기준, 응답 전 중복 막기)과 새 1초 잠금(거절 응답 받은 시각 기준)은 뜻이 달라 하나로 합치지 않는다. 둘 다 통과해야 보낸다. `deniedAt`이 nil이면 예전과 같다. 잠금 중 누름은 지금의 0.5초 잠금처럼 조용히 무시한다(토스트·ui_deny·흔들기는 SellReceipt가 같은 SellResult로 이미 낸다). 1초는 파일 맨 위 지역 상수다(Shared.Config.PlayData가 CA 경로 밖이고, 4c 규칙이 새 Config 칸을 막고, 웨이브 3 결정 2.3의 15(W3-46)가 Config에 없는 화면 상수를 컨트롤러 맨 위 지역 상수로 두라고 한다). 잠그는 응답: 권고 (나) ok가 true가 아닌 모든 SellResult(Q-CA6. (가)면 TooFar·Empty만). 풀릴 때 자동으로 보내지 않는다(C4-S05). sendSell 안의 `HudController.noteSellRequest()` 호출(보낸 직후)은 그대로 둔다(C4-08이 기댄다).

AC-1 앞:

```lua
--   판매는 NetClient.fire('Sell')(인자 없음) 하나뿐이다. 모드 Sell + 살아 있음 + DataLoaded + 로딩 닫힘 + 0.5초 잠금 + BagKg > 0 일 때만 보내고, 탭·키보드 E·패드 X 가 잠금 하나를 같이 쓴다.
```

AC-1 뒤:

```lua
--   판매는 NetClient.fire('Sell')(인자 없음) 하나뿐이다. 모드 Sell + 살아 있음 + DataLoaded + 로딩 닫힘 + 0.5초 잠금 + 거절 응답 뒤 1초 잠금(W4-33) + BagKg > 0 일 때만 보내고, 탭·키보드 E·패드 X 가 두 잠금을 같이 쓴다.
```

AC-2 앞:

```lua
-- 이 파일은 목표 카드를 쓰지 않는다. 판매 결과 표시는 SellReceipt 가 한다. 서버 값(속성·SellResult)을 서버에 되묻거나 다시 보내지 않는다.
```

AC-2 뒤:

```lua
-- 이 파일은 목표 카드를 쓰지 않는다. 판매 결과 표시는 SellReceipt 가 한다. 이 파일은 SellResult 에서 거절 시각만 읽는다(W4-33). 서버 값(속성·SellResult)을 서버에 되묻거나 다시 보내지 않는다.
```

AC-4 앞:

```lua
-- 시험용 이음매(Edit 자체 점검만 쓴다): names, config, strings, format, theme, uiState, net, sfx, player, playerGui, peers, now, 그리고 파일 끝의 _E·_renderHints(N1: Start 없이 Pin 맥동을 시험한다)
```

AC-4 뒤:

```lua
-- 시험용 이음매(Edit 자체 점검만 쓴다): names, config, strings, format, theme, uiState, net, sfx, player, playerGui, peers, now, 그리고 파일 끝의 _E·_renderHints(N1: Start 없이 Pin 맥동을 시험한다)·_onSellResult(W4-33: Init 없이 거절 응답 처리를 시험한다)
```

AC-5 앞:

```lua
local FEEDBACK_COOLDOWN = 3 -- 5.5.1 가득 토스트, 5.6.1 빈 가방 토스트 쿨다운
```

AC-5 뒤:

```lua
local FEEDBACK_COOLDOWN = 3 -- 5.5.1 가득 토스트, 5.6.1 빈 가방 토스트 쿨다운
local SELL_DENY_LOCK_SECONDS = 1.0 -- W4-33(5.6.1): 판매 거절 응답을 받은 뒤 판매 입력을 잠그는 시간. 보낸 뒤 잠금(Config.Play.Ui.sellLockSeconds)과 따로 둘 다 걸린다
```

AC-6 앞:

```lua
local S = { ready = false, lastSellAt = -math.huge, lastFeedbackAt = -math.huge, mode = "Hidden", hintKind = "none" }
```

AC-6 뒤:

```lua
local S = { ready = false, lastSellAt = -math.huge, sellDeniedAt = -math.huge, lastFeedbackAt = -math.huge, mode = "Hidden", hintKind = "none" }
```

AC-7 앞:

```lua
-- 판매를 보내도 되는가. ctx = { mode, alive, dataLoaded, loading, now, lastSellAt, lockSeconds, bagKg }
function Controller._sellAllowed(ctx)
	return ctx.mode == "Sell"
		and ctx.alive == true
		and ctx.dataLoaded == true
		and not ctx.loading
		and (ctx.bagKg or 0) > 0
		and ctx.now - ctx.lastSellAt >= ctx.lockSeconds
end
```

AC-7 뒤:

```lua
-- 판매를 보내도 되는가. ctx = { mode, alive, dataLoaded, loading, now, lastSellAt, lockSeconds, bagKg, deniedAt? }
-- deniedAt = 마지막 거절 응답을 받은 시각(W4-33). 그 뒤 SELL_DENY_LOCK_SECONDS 동안 막는다. nil 이면 이 조건은 없다(예전과 같다).
function Controller._sellAllowed(ctx)
	return ctx.mode == "Sell"
		and ctx.alive == true
		and ctx.dataLoaded == true
		and not ctx.loading
		and (ctx.bagKg or 0) > 0
		and ctx.now - ctx.lastSellAt >= ctx.lockSeconds
		and (ctx.deniedAt == nil or ctx.now - ctx.deniedAt >= SELL_DENY_LOCK_SECONDS)
end
```

AC-8 앞(그 아래 가드·기록·fire 줄은 그대로):

```lua
-- 가드를 통과하면 net.fire(remoteName) 한 번(인자 없음)과 잠금 시각 기록. state = { lastSellAt }
function Controller._trySell(ctx, net, remoteName, state)
	ctx.lastSellAt = state.lastSellAt
```

AC-8 뒤:

```lua
-- 가드를 통과하면 net.fire(remoteName) 한 번(인자 없음)과 잠금 시각 기록. state = { lastSellAt, sellDeniedAt? }
function Controller._trySell(ctx, net, remoteName, state)
	ctx.lastSellAt = state.lastSellAt
	ctx.deniedAt = state.sellDeniedAt
```

AC-13 앞:

```lua
	return sent
end

local function setHeld(on)
```

AC-13 뒤:

```lua
	return sent
end

-- W4-33: SellResult 가 거절(ok 가 true 가 아닌 응답)이면 받은 시각을 적는다. 그 뒤 SELL_DENY_LOCK_SECONDS 동안 탭·E·X 판매가 막힌다(_sellAllowed).
-- 토스트·ui_deny·흔들기는 SellReceipt 가 같은 SellResult 로 한다. 여기서는 시각만 적고 서버에 아무것도 보내지 않는다.
local function onSellResult(ok, _code)
	if ok ~= true then
		S.sellDeniedAt = now()
	end
end

local function setHeld(on)
```

AC-15 앞:

```lua
	S.core = Controller._newCore(effects())
end
```

AC-15 뒤:

```lua
	S.core = Controller._newCore(effects())
	M.Net.on(M.Names.Remote.SellResult, onSellResult) -- W4-33. SellReceipt·HudController 도 같은 이벤트를 따로 받는다
end
```

AC-16 앞:

```lua
Controller._renderHints = renderHints
```

AC-16 뒤:

```lua
Controller._renderHints = renderHints
Controller._onSellResult = onSellResult -- W4-33: Init 없이 거절 응답 처리를 시험한다(Edit 자체 점검만 쓴다)
```

Q-CA6에서 (가)를 고르면 AC-13 뒤의 함수와 그 위 첫 주석 줄만 이렇게 쓴다(나머지 주석의 '거절 응답'은 그대로 맞다):

```lua
-- W4-33: SellResult 가 거절(TooFar·Empty)이면 받은 시각을 적는다. 그 뒤 SELL_DENY_LOCK_SECONDS 동안 탭·E·X 판매가 막힌다(_sellAllowed).
-- 토스트·ui_deny·흔들기는 SellReceipt 가 같은 SellResult 로 한다. 여기서는 시각만 적고 서버에 아무것도 보내지 않는다.
local function onSellResult(ok, code)
	local codes = M.Names.Code
	if ok ~= true and (code == codes.TooFar or code == codes.Empty) then
		S.sellDeniedAt = now()
	end
end
```

- **Edit 확인 사례**('시험 코드 6'. ActionController·Names·Config 사본, 가짜 net(fire는 이름·시각·인자 수 기록), 가짜 시계. 사례마다 pcall이라 고치기 전에는 이음매가 없어 'error'로 FAIL이 나온다. 사례 16개, 고치기 전 FAIL 11개(E1·E2·E3·E4·E5'·E7·E9·E10·E14·E15·E16), 앞뒤 PASS 5개(E6·E8·E11·E12·E13)):
  1. E14 첫 상태(다른 사례보다 먼저): `_S.sellDeniedAt == -math.huge`, `_S.lastSellAt == -math.huge`, `_trySell(mk(0))` true. 고치기 전 sellDeniedAt nil이라 FAIL.
  2. E1 이음매: `type(AC._onSellResult) == "function"`.
  3. E2 TooFar 시각 기록: 시계 100에서 `_onSellResult(false, "TooFar", 0, {})` → `_S.sellDeniedAt == 100`.
  4. E3 잠금 창(실제 가드 `_trySell`): lastSellAt 99, deniedAt 100 → mk(100.5) false·fire 0, mk(100.99) false, mk(101.0) true·fire 1번(이름 Sell, 추가 인자 0)·lastSellAt 101. 고치기 전 100.5에서 보내 FAIL.
  5. E4 Empty도 잠근다: 시계 200 → deniedAt 200, mk(200.6) false.
  6. E5' 응답마다 따로(시계 300, lastSellAt 299, deniedAt −∞로 매번 되돌림, mk(300.5)): TooFar·Empty는 (가)(나) 모두 잠금, Busy·Unreachable·(false, nil)·(nil, nil)은 (나) 잠금 / (가) 안 잠금, (true, 'OK')는 둘 다 안 잠금. 잠금이면 보냄 0, 아니면 보냄 1.
  7. E6 회귀(앞뒤 같다): deniedAt 없는 옛 ctx(now 10, lastSellAt 9.5, lock 0.5, bagKg 1) true, lastSellAt 9.6 false, mode Mine·bagKg 0·alive false·loading true 각각 false. state = { lastSellAt = −∞ }(sellDeniedAt 칸 없음)로 `_trySell` → 보낸다.
  8. E7 순수 함수: deniedAt 10.0, lastSellAt 0 → now 10.9 false, 11.0 true(경계 포함). 고치기 전 10.9 true.
  9. E8 두 잠금이 같이(앞뒤 같다): deniedAt 10.0, lastSellAt 10.8 → now 11.1 false, 11.3 true.
  10. E9 A-02 모양 모의: 0.5초 간격 8번 누름, 가짜 서버가 왕복 r 뒤 TooFar를 `_onSellResult`로 돌려준다. 보낸 수 r = 0.05 → 3(0·1.5·3.0초), r = 0.55 → 4(0·0.5·2.5·3.0초). 고치기 전 8·8. 선택(정보보안 검토가 허락하면): 보낸 시각을 `SecurityConfig.Rate.Remotes.Sell` 버킷 식(실행 때 서버 모듈 사본에서 읽고 값은 출력하지 않는다)에 넣어 드롭 수만 낸다(고치기 전 1 이상, 고친 뒤 0).
  11. E10 소스 줄(주석 뗀 줄): `.fire(` 1줄(`net.fire(remoteName)`), FireServer·InvokeServer 0, `Instance.new("RemoteEvent"…`·`"BindableEvent"` 0.
  12. E11 RT-57 v1.2 전체 규칙을 ActionController에: FAIL 0·목록 0.
  13. E12 정직한 호출 표(웨이브 3 결정 2.3의 12) 다시: Sell은 인자 없음, 사망·로딩·모달·빈 가방에서 0건, 0.5초 간격 3번 버킷 시뮬 드롭 0 그대로.
  14. E13 미러 대조: Studio Source와 미러의 길이·줄바꿈 수·crc32가 같다.
  15. E15 거절 처리는 시각만 적는다: 가짜 sfx.play·ToastController.show 기록기, 가짜 `_E.action`·`_E.keyHint`의 Rotation → `_onSellResult(false, "TooFar", 0, {})` 뒤 소리 0·토스트 0·전송 0·Rotation 그대로·deniedAt만 400.
  16. E16 Init 순서(주석 뗀 Init 본문): `loadModules()`가 `M.Net.on(M.Names.Remote.SellResult, onSellResult)`보다 앞이고 on 줄이 마지막 문장(앞에 오면 M.Names가 nil이라 Init 오류 → Client.Main이 Start를 건너뛰어 판매·버튼·힌트가 모두 죽는다).
  - ActionController 공개 키 목록(`pairs(AC)`)은 고치기 전과 비교해 `_onSellResult` 하나만 늘어야 한다.
- **확인 Play로 넘길 것**: P-SELL0~P-SELL7(아래 모음).
- **지킬 것**: 판매 전체가 막힐 위험(새 조건이나 S 첫 값이 틀리면 정직한 판매 0): E6·E14·E3의 101.0, P-SELL2. Init 실패: E16, P-SELL0. 정직한 판매가 최대 1초 늦어질 수 있다(거절 직후 더 다가가 바로 누르면 1초 동안 조용히 무시. 그 거절의 토스트·흔들기는 SellReceipt가 이미 냈다). 왕복이 아주 길면(첫 거절 응답 전에 0.5초 잠금만으로 여러 번 보낼 만큼) 드롭이 다시 날 수 있다(남는 위험, 결정 밖). QA triggerSell의 거절 응답도 같은 SellResult로 와서 클라이언트를 1초 잠근다(QA 때만, 해 없음. 확인 Play 절차에서 1초 넘게 기다린다). 변조 클라이언트를 막는 서버 버킷과 SELL_RANGE·이동 신호는 바뀌지 않는다(이 고침은 클라이언트 편의일 뿐이다). 같은 파일의 C4-04·C4-05와 줄이 겹치지 않는다.

#### CA 시험 코드

모두 execute_luau(Edit) 한 번짜리이고 30초 안에 끝난다. 반복은 횟수 상한이 있는 for이거나 os.clock 5초 상한이 있는 대기뿐이다. 시작할 때 `ServerStorage.__SelfCheck_CA`가 있으면 'BUSY'를 돌려주고 멈춘다(앞 호출이 남긴 것이면 지우고 다시). 끝에 `left=false`를 확인한다. 줄이 길어 보이는 곳은 글자 그대로 쓴다(탭 들여쓰기를 비교하는 곳이 있다).

##### 시험 코드 1: MiningFeedback(C4-01·C4-02)

```lua
-- [CA 시험 코드 1] C4-01·C4-02 MiningFeedback. execute_luau(Edit) 한 번. 고치기 전에 한 번, 고친 뒤에 한 번 돌린다.
-- 사본만 require 하고 Init·Start 는 부르지 않는다. 실제 플레이어·Sfx·ClientFx·PlayerGui 를 쓰지 않는다. 돌려주는 글은 ASCII 와 숫자뿐이다.
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local Client = game:GetService("StarterPlayer").StarterPlayerScripts.Client
if SS:FindFirstChild("__SelfCheck_CA") ~= nil then
	return "BUSY: __SelfCheck_CA exists"
end
local box = Instance.new("Folder")
box.Name = "__SelfCheck_CA"
local sharedCopy = Instance.new("Folder")
sharedCopy.Name = "Shared"
sharedCopy.Parent = box
local namesCopy = RS.Shared.Names:Clone()
namesCopy.Parent = sharedCopy
local formatCopy = RS.Shared.Format:Clone()
formatCopy.Parent = sharedCopy
local themeCopy = RS.Shared.UI.Theme:Clone()
themeCopy.Parent = sharedCopy
local client = Instance.new("Folder")
client.Name = "Client"
client.Parent = box
Client.Core:Clone().Parent = client
local ctl = Instance.new("Folder")
ctl.Name = "Controllers"
ctl.Parent = client
for _, n in ipairs({ "MiningFeedback", "DebrisPool", "TargetSelector", "MiningInput" }) do
	Client.Controllers[n]:Clone().Parent = ctl
end
local gui = Instance.new("Folder")
gui.Name = "Gui"
gui.Parent = box
local fx = Instance.new("Folder")
fx.Name = "Fx"
fx.Parent = box
local nodes = Instance.new("Folder")
nodes.Name = "Nodes"
nodes.Parent = box
box.Parent = SS
local L, rerr = nil, nil
task.spawn(function()
	local ok, res = pcall(function()
		return {
			MF = require(ctl.MiningFeedback),
			TS = require(ctl.TargetSelector),
			Names = require(namesCopy),
			Format = require(formatCopy),
			Theme = require(themeCopy),
		}
	end)
	if ok then
		L = res
	else
		rerr = tostring(res)
	end
end)
local t0 = os.clock()
while L == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if L == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local MF, TS, Names = L.MF, L.TS, L.Names
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function case(name, fn)
	local ok, err = pcall(fn)
	if not ok then
		check(name, false, "error " .. tostring(err))
	end
end
local ME, OTHER = 111, 222 -- 가짜 id(계정 번호가 아니다)
local clock, nowCalls, toasts = 0, 0, 0
local plays, queue, pool = {}, {}, {}
local function fakeDelay(seconds, fn)
	queue[#queue + 1] = { at = clock + seconds, fn = fn }
end
local function advance(to) -- 가짜 시계를 to 까지 보내며 예약을 시각 순서로 돌린다(횟수 상한 100, while 없음)
	for _ = 1, 100 do
		local bi = nil
		for i, q in ipairs(queue) do
			if q.at <= to and (bi == nil or q.at < queue[bi].at) then
				bi = i
			end
		end
		if bi == nil then
			break
		end
		local q = table.remove(queue, bi)
		clock = q.at
		q.fn()
	end
	clock = to
end
local function played()
	return table.concat(plays, ",")
end
local function count(key)
	local n = 0
	for _, k in ipairs(plays) do
		if k == key then
			n += 1
		end
	end
	return n
end
local function lit() -- 이 사례의 풀에서 켜진 글자 수와 마지막 'Main|Sub'
	local n, text = 0, ""
	for _, item in ipairs(pool) do
		if item.gui.Enabled then
			n += 1
			text = item.main.Text .. "|" .. (if item.sub.Visible then item.sub.Text else "")
		end
	end
	return n, text
end
local function sc()
	MF._reset()
	TS._reset()
	gui:ClearAllChildren()
	fx:ClearAllChildren()
	nodes:ClearAllChildren()
	clock, nowCalls, toasts, plays, queue = 0, 0, 0, {}, {}
	MF._deps = {
		names = Names,
		config = {
			Play = {
				Feel = { predictedImpact = true, hitStopMaxMs = 100, matchWindowMs = 250 },
				Fx = { oneHitFullCount = 3, floatTextPool = 8, debrisPool = 24 },
			},
			ById = { Ore = {} },
		},
		theme = L.Theme,
		strings = {
			get = function(k)
				return if k == "mine.one_hit" then "ONE" else k
			end,
			has = function()
				return true
			end,
		},
		format = L.Format,
		net = {
			on = function() end,
		},
		sfx = {
			register = function()
				return true
			end,
			play = function(key)
				plays[#plays + 1] = key
			end,
		},
		player = { UserId = ME, Character = nil },
		playerGui = gui,
		fxRoot = fx,
		tweenService = {
			Create = function()
				return { Play = function() end, Cancel = function() end }
			end,
		},
		now = function()
			nowCalls += 1
			return clock
		end,
		delay = fakeDelay,
		peers = {
			ToastController = {
				show = function()
					toasts += 1
				end,
			},
		},
	}
	TS._deps = { names = Names }
	pool = MF._buildFloatPool(gui, fx, 8)
	MF._setState({ myUserId = ME, oneHit = MF._newOneHit(0, 3), floatPool = pool })
end
local function node(id, maxHp, pos)
	local m = Instance.new("Model")
	m.Name = "Node_" .. id
	local body = Instance.new("Part")
	body.Name = "Body"
	body.Size = Vector3.new(4, 4, 4)
	body.Anchored = true
	body.CanCollide = false
	body.CanTouch = false
	body.CanQuery = false
	body.Position = pos or Vector3.new(5, 2, 5)
	body.Parent = m
	m.PrimaryPart = body
	m:SetAttribute(Names.Attr.NodeId, id)
	m:SetAttribute(Names.Attr.MaxHp, maxHp)
	m:SetAttribute(Names.Attr.Hp, maxHp)
	m.Parent = nodes
	TS._track(m)
	return body.Position
end
local P = Vector3.new(5, 0, 5)
local FAR = Vector3.new(500, 0, 500)

-- ===== C4-01 =====
case("C1-E1", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, nil, { position = P, mine = true })
	check("C1-E1 nil id", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E2", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, 0 / 0, { position = P, mine = true })
	check("C1-E2 NaN id", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E3", function()
	sc()
	clock = 10
	local ok = pcall(MF._onNodeBroken, nil, "Stone", nil, false, ME, P)
	check("C1-E3 event path", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E4", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, nil)
	check("C1-E4 no info", ok and played() == "", tostring(ok) .. "|" .. played())
end)
case("C1-E5", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, nil, { position = P, mine = true, oneShot = true, full = true, ordinal = 1 })
	local n, text = lit()
	check("C1-E5 one-shot full", ok and played() == "break_one" and n == 1 and text == "ONE|" and toasts == 1, tostring(ok) .. "|" .. played() .. "|" .. n .. "|" .. text .. "|" .. toasts)
end)
case("C1-E6", function()
	sc()
	clock = 10
	local char = Instance.new("Model")
	char.Name = "Char"
	local hrp = Instance.new("Part")
	hrp.Name = "HumanoidRootPart"
	hrp.Anchored = true
	hrp.CanCollide = false
	hrp.CanTouch = false
	hrp.CanQuery = false
	hrp.Position = Vector3.new(5, 0, 5)
	hrp.Parent = char
	char.Parent = nodes
	MF._deps.player.Character = char
	local ok = pcall(MF.playBreak, nil, { position = Vector3.new(6, 0, 5), mine = false })
	MF._deps.player.Character = nil
	check("C1-E6 others near", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E7", function()
	sc()
	local pos = node(1, 8)
	clock = 40
	MF._onNodeBroken(1, "Stone", nil, false, ME, pos)
	clock = 40.2
	local ok = pcall(MF._onNodeBroken, nil, "Stone", nil, false, OTHER, pos)
	clock = 40.5
	MF._onMineHit(1, 4, 0, ME)
	check("C1-E7 nil keeps others", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E8", function()
	sc()
	clock = 60
	MF.playBreak(3, { position = P, mine = false })
	clock = 62.5
	local n0 = nowCalls
	local ok1 = pcall(MF.playBreak, nil, { position = P, mine = false })
	local d1 = nowCalls - n0
	clock = 62.6
	n0 = nowCalls
	local ok2 = pcall(MF.playBreak, nil, { position = P, mine = false })
	local d2 = nowCalls - n0
	check("C1-E8 prune on nil", ok1 and ok2 and d1 == 1 and d2 == 0, tostring(ok1) .. tostring(ok2) .. "|" .. d1 .. "," .. d2)
end)
case("C1-E9a", function()
	sc()
	local pos = node(1, 8)
	clock = 40
	MF._onNodeBroken(1, "Stone", nil, false, ME, pos)
	clock = 40.5
	MF._onMineHit(1, 4, 0, ME)
	clock = 40.99
	MF._onMineHit(1, 4, 0, ME)
	local mid = played()
	clock = 41.0
	MF._onMineHit(1, 4, 0, ME)
	check("C1-E9a late hit dropped", mid == "break" and played() == "break,hit", mid .. "|" .. played())
end)
case("C1-E9b", function()
	sc()
	local pos = node(1, 8)
	clock = 20
	MF._onNodeBroken(1, "Stone", nil, true, ME, pos)
	clock = 20.05
	MF._onMineHit(1, 8, 0, ME)
	local n, text = lit()
	check("C1-E9b one-shot text", played() == "break_one" and n == 1 and text == "-8|ONE", played() .. "|" .. n .. "|" .. text)
end)
case("C1-E9c", function()
	sc()
	local d = {}
	local times = { 100, 100.5, 102.6, 102.7 }
	for i = 1, 4 do
		clock = times[i]
		local n0 = nowCalls
		MF._onNodeBroken(i, "Stone", nil, false, OTHER, FAR)
		d[i] = nowCalls - n0
	end
	local got = table.concat(d, ",")
	check("C1-E9c now calls", got == "2,3,4,3", got)
end)
case("C1-E10", function()
	sc()
	clock = 50
	MF.playBreak("n1", { position = P, mine = true })
	clock = 50.5
	MF._onMineHit("n1", 4, 0, ME)
	check("C1-E10 non-number id", played() == "break", played())
end)
case("C1-E11", function()
	sc()
	for i = 1, 32 do
		clock = 300 + i * 0.01
		MF._onNodeBroken(i, "Stone", nil, false, OTHER, FAR)
	end
	clock = 300.5
	local n0 = nowCalls
	local ok = pcall(MF.playBreak, nil, { position = P, mine = false })
	local dN = nowCalls - n0
	clock = 300.6
	MF._onMineHit(1, 4, 0, ME)
	check("C1-E11 nil on full table", ok and dN == 32 and played() == "", tostring(ok) .. "|" .. dN .. "|" .. played())
end)
case("C1-static", function()
	local Lns = string.split(Client.Controllers.MiningFeedback.Source, "\n")
	local head, write, forLine, posLine, writes = nil, nil, nil, nil, 0
	for i, l in ipairs(Lns) do
		if l == "function MiningFeedback.playBreak(nodeId, info)" then
			head = i
		end
		if string.find(l, "brokenAt[nodeId] = nowSeconds()", 1, true) then
			writes += 1
			write = i
		end
		if head ~= nil and forLine == nil and l == "\tfor id, at in pairs(brokenAt) do" then
			forLine = i
		end
		if head ~= nil and posLine == nil and l == "\tif position == nil then" then
			posLine = i
		end
	end
	local noEarlyReturn = head ~= nil and write ~= nil and head < write
	if noEarlyReturn then
		for i = head + 1, write - 2 do
			if string.find(Lns[i], "return", 1, true) then
				noEarlyReturn = false
			end
		end
	end
	local okA = writes == 1
		and noEarlyReturn
		and Lns[write] == "\t\tbrokenAt[nodeId] = nowSeconds()"
		and string.sub(Lns[write - 1], 1, 43) == "\tif nodeId ~= nil and nodeId == nodeId then"
		and Lns[write + 1] == "\tend"
		and forLine ~= nil
		and posLine ~= nil
		and write + 1 < forLine
		and forLine < posLine
	check("C1-static guard", okA, tostring(writes) .. "|" .. tostring((forLine or 0) - (write or 0)))
end)

-- ===== C4-02 =====
case("C2-a", function()
	sc()
	for i = 1, 33 do
		clock = 10 + i * 0.01
		MF._onNodeBroken(i, "Stone", 1, false, OTHER, nil)
	end
	clock = 10.40
	MF._onMineHit(1, 4, 0, ME)
	local h1 = count("hit")
	MF._onMineHit(2, 4, 0, ME)
	MF._onMineHit(33, 4, 0, ME)
	check("C2-a oldest dropped at 33", h1 == 1 and count("hit") == 1, h1 .. "|" .. count("hit"))
end)
case("C2-a-edge", function()
	sc()
	for i = 1, 32 do
		clock = 10 + i * 0.01
		MF._onNodeBroken(i, "Stone", 1, false, OTHER, nil)
	end
	clock = 10.40
	MF._onMineHit(1, 4, 0, ME)
	check("C2-a-edge 32 keeps all", count("hit") == 0, count("hit"))
end)
case("C2-b", function()
	sc()
	clock = 20
	for i = 1, 40 do
		MF._onNodeBroken(100 + i, "Stone", 1, false, OTHER, nil)
	end
	clock = 20.1
	MF._onMineHit(140, 4, 0, ME)
	local h0 = count("hit")
	for i = 1, 39 do
		MF._onMineHit(100 + i, 4, 0, ME)
	end
	check("C2-b same time 40", h0 == 0 and count("hit") == 8, h0 .. "|" .. count("hit"))
end)
case("C2-c", function()
	local m = MF._newMatcher(0.25)
	for i = 1, 12 do
		m.noteEarly(i, 10 + i * 0.01)
	end
	local n, first, last = #m.early, m.early[1].nodeId, m.early[#m.early].nodeId
	local took1 = m.takeEarly(1, 10.2)
	local took12 = m.takeEarly(12, 10.2)
	local m2 = MF._newMatcher(0.25)
	for _ = 1, 50 do
		m2.noteEarly(9, 30)
	end
	local n2 = #m2.early
	local took9 = m2.takeEarly(9, 30.1)
	check(
		"C2-c early cap",
		n == 8 and first == 5 and last == 12 and took1 == false and took12 == true and n2 == 8 and took9 == true,
		n .. "," .. first .. "," .. last .. "," .. tostring(took1) .. "," .. tostring(took12) .. "," .. n2 .. "," .. tostring(took9)
	)
end)
case("C2-d", function()
	local m = MF._newMatcher(0.25)
	m.noteEarly("A", 10.00)
	local a1 = m.takeEarly("A", 10.20)
	local a2 = m.takeEarly("A", 10.20)
	local b1 = m.takeEarly("B", 10.10)
	local m3 = MF._newMatcher(0.25)
	m3.noteEarly("A", 10.00)
	local a3 = m3.takeEarly("A", 10.30)
	local m4 = MF._newMatcher(0.25)
	local maxLen = 0
	for i = 0, 19 do
		m4.noteEarly("A", 10 + 0.05 * i)
		maxLen = math.max(maxLen, #m4.early)
	end
	check("C2-d matcher regression", a1 == true and a2 == false and b1 == false and a3 == false and maxLen <= 6, tostring(a1) .. tostring(a2) .. tostring(b1) .. tostring(a3) .. "|" .. maxLen)
end)
case("C2-d4", function()
	sc()
	clock = 9.95
	MF._onMineHit(1, 4, 4, ME)
	clock = 10.00
	MF.onSwing(1)
	advance(10.30)
	local r4 = count("hit")
	sc()
	clock = 10.00
	MF.onSwing(1)
	advance(10.16)
	clock = 10.20
	MF._onMineHit(1, 4, 4, ME)
	advance(10.30)
	local r5 = count("hit")
	sc()
	clock = 10.00
	MF.onSwing(1)
	clock = 10.05
	MF._onMineHit(1, 4, 4, ME)
	advance(10.30)
	local r7 = count("hit")
	sc()
	clock = 9.70
	MF._onMineHit(1, 4, 4, ME)
	clock = 10.00
	MF.onSwing(1)
	advance(10.30)
	local live = count("hit")
	check("C2-d4 swing order", r4 == 1 and r5 == 1 and r7 == 1 and live == 2, r4 .. "," .. r5 .. "," .. r7 .. "," .. live)
end)
case("C2-e", function()
	sc()
	clock = 10
	MF._onNodeBroken(1, "Stone", 1, true, ME, nil)
	clock = 10.05
	MF._onMineHit(1, 8, 0, ME)
	local e1 = count("hit")
	sc()
	clock = 10
	MF._onMineHit(1, 8, 0, ME)
	MF._onNodeBroken(1, "Stone", 1, true, ME, nil)
	local e2 = count("hit")
	sc()
	clock = 10
	MF._onNodeBroken(1, "Stone", 1, false, ME, nil)
	clock = 11.2
	MF._onMineHit(1, 8, 0, ME)
	local e3 = count("hit")
	sc()
	local tStart = os.clock()
	for i = 1, 1000 do
		clock = 40 + i * 0.001
		MF._onNodeBroken(1000 + i, "Stone", 1, false, OTHER, nil)
	end
	clock = 41.05
	MF._onMineHit(2000, 4, 0, ME)
	local e4 = count("hit")
	local ms = math.floor((os.clock() - tStart) * 1000)
	check("C2-e VT15-13 regression", e1 == 0 and e2 == 1 and e3 == 1 and e4 == 0, e1 .. "," .. e2 .. "," .. e3 .. "," .. e4 .. " ms=" .. ms)
end)
case("C2-g", function()
	sc()
	clock = 50
	for i = 1, 32 do
		MF._onNodeBroken(500 + i, "Stone", 1, false, OTHER, nil)
	end
	clock = 50.5
	local okNil = pcall(MF.playBreak, nil, {})
	local okNaN = pcall(MF.playBreak, 0 / 0, {})
	clock = 50.6
	for i = 1, 32 do
		MF._onMineHit(500 + i, 4, 0, ME)
	end
	check("C2-g nil NaN on full table", okNil and okNaN and count("hit") == 0, tostring(okNil) .. tostring(okNaN) .. "|" .. count("hit"))
end)
case("C2-static", function()
	local src = Client.Controllers.MiningFeedback.Source
	local function lineOf(prefix)
		local at, n = nil, 0
		for i, l in ipairs(string.split(src, "\n")) do
			if string.sub(l, 1, #prefix) == prefix then
				at = at or i
				n += 1
			end
		end
		return at, n
	end
	local kMax, nMax = lineOf("local BROKEN_KEEP_MAX = 32")
	local kEarly, nEarly = lineOf("local EARLY_KEEP_MAX = 8")
	local kMatcher = lineOf("function MiningFeedback._newMatcher(")
	local _, nCap = lineOf("\tif count > BROKEN_KEEP_MAX and oldestId ~= nil then")
	local _, nLoop = lineOf("\t\tfor _ = 1, #kept - EARLY_KEEP_MAX do")
	local _, nOld = lineOf("\t\t\tif id ~= nodeId and (oldestAt == nil or at < oldestAt) then")
	local ok = nMax == 1 and nEarly == 1 and kMatcher ~= nil and kMax < kMatcher and kEarly < kMatcher and nCap == 1 and nLoop == 1 and nOld == 1
	check("C2-static", ok, nMax .. "," .. nEarly .. "," .. nCap .. "," .. nLoop .. "," .. nOld)
end)

local keys = {}
for k in pairs(MF) do
	keys[#keys + 1] = tostring(k)
end
table.sort(keys)
MF._deps = nil
TS._deps = nil
MF._reset()
TS._reset()
box:Destroy()
out[#out + 1] = "MF keys " .. #keys .. " " .. table.concat(keys, ",")
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild("__SelfCheck_CA") ~= nil) .. " clientFx=" .. tostring(workspace:FindFirstChild("ClientFx") ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 2: C4-03 에셋 확인(정보보안 S4c-pre 2.3 그대로. 고치기 전에 한 번)

```lua
-- [CA 시험 코드 2] C4-03 에셋 확인(정보보안 S4c-pre 2.3 그대로, 조건 C4-A01). Edit, execute_luau 한 번. 어떤 스크립트에도 넣지 않는다.
-- 계정 번호는 돌려주지 않는다. EXPECT_CREATOR 는 기준 문서 W4-44 괄호 안의 계정 이름을 그대로 옮겨 쓴다(보고에는 참·거짓만 적는다).
local ID = 9118587493
local EXPECT_NAME = "Rock Drop On Concrete Drops Breaks 1 (SFX)"
local EXPECT_CREATOR = "<기준 문서 W4-44 괄호 안의 계정 이름>"
local MPS = game:GetService("MarketplaceService")
local CP = game:GetService("ContentProvider")
local t0 = os.clock()
local ok, info = pcall(MPS.GetProductInfo, MPS, ID, Enum.InfoType.Asset)
if not ok or type(info) ~= "table" then
	return "INFO_FAIL"
end
local c = if type(info.Creator) == "table" then info.Creator else {}
local snd = Instance.new("Sound") -- 부모 없음. 끝에 지운다
snd.SoundId = "rbxassetid://" .. ID
local status = "none"
pcall(function()
	CP:PreloadAsync({ snd }, function(_, s)
		status = tostring(s)
	end)
end)
local len = snd.TimeLength
snd:Destroy()
return table.concat({
	"audio=" .. tostring(info.AssetTypeId == Enum.AssetType.Audio.Value),
	"type=" .. tostring(info.AssetTypeId),
	"name=" .. tostring(info.Name == EXPECT_NAME),
	"creator=" .. tostring(c.Name == EXPECT_CREATOR),
	"creatorType=" .. tostring(c.CreatorType),
	"verified=" .. tostring(c.HasVerifiedBadge),
	"updated=" .. tostring(info.Updated),
	"preload=" .. status,
	string.format("len=%.2f secs=%.1f", len, os.clock() - t0),
}, " ")
```

##### 시험 코드 3: C4-03 정적 대조와 Sfx 사본 가드

```lua
-- [CA 시험 코드 3] C4-03 정적 대조(E1·E2·E4)와 Sfx 사본 가드(E3). execute_luau(Edit) 한 번. 고치기 전과 뒤에 돌린다.
-- 소리를 내지 않고 SoundService 에 아무것도 만들지 않는다(fallback 을 준 등록은 하지 않는다. 그 길은 확인 Play P-SND7). 돌려주는 글은 ASCII 와 숫자뿐이다.
local SS = game:GetService("ServerStorage")
local SoundService = game:GetService("SoundService")
local Client = game:GetService("StarterPlayer").StarterPlayerScripts.Client
if SS:FindFirstChild("__SelfCheck_CA") ~= nil then
	return "BUSY: __SelfCheck_CA exists"
end
if SoundService:FindFirstChild("SmtSfx") ~= nil then
	return "STOP: SoundService.SmtSfx already exists in Edit"
end
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function countLines(src, pred)
	local n = 0
	for _, l in ipairs(string.split(src, "\n")) do
		if pred(l) then
			n += 1
		end
	end
	return n
end
local function exact(src, line)
	return countLines(src, function(l)
		return l == line
	end)
end
local function prefix(src, p)
	return countLines(src, function(l)
		return string.sub(l, 1, #p) == p
	end)
end
local mf = Client.Controllers.MiningFeedback.Source
local sx = Client.Core.Sfx.Source

-- E1 MiningFeedback 의 표와 등록 줄(Init 을 부르지 않는다)
local e1 = {
	exact(mf, 'local BREAK_SOUND_ID = "rbxassetid://9118587493"'),
	exact(mf, 'local BREAK_FALLBACK_FILE = "action_jump_land.mp3"'),
	prefix(mf, "local BREAK_FALLBACK_PITCH = 0.9 "),
	prefix(mf, '\t{ key = "break", id = BREAK_SOUND_ID, volume = 0.3, pitch = 1, fallback = true },'),
	prefix(mf, '\t{ key = "break_one", id = BREAK_SOUND_ID, volume = 0.45, pitch = 1, fallback = true },'),
	prefix(mf, '\t{ key = "swing", file = "action_get_up.mp3", volume = 0.35, pitch = 1.4 },'),
	prefix(mf, '\t{ key = "hit", file = "action_jump_land.mp3", volume = 0.5, pitch = 1 },'),
	prefix(mf, '\t{ key = "bag_add", file = "volume_slider.ogg", volume = 0.25, pitch = 1.5 },'),
	exact(mf, "\t\t\tfallback = { id = SOUND_ROOT .. BREAK_FALLBACK_FILE, volume = def.volume, pitch = BREAK_FALLBACK_PITCH }"),
	exact(mf, "\t\tS.register(def.key, def.id or (SOUND_ROOT .. def.file), { volume = def.volume, pitch = def.pitch, fallback = fallback })"),
}
local e1ok = true
for _, n in ipairs(e1) do
	e1ok = e1ok and n == 1
end
check("C3-E1 MiningFeedback lines", e1ok, table.concat(e1, ","))

-- E2 주소 한 곳(C4-A02·A03): 스크립트 전체(QAOwners 는 건너뛴다). 주석 포함으로 센다
local roots = {
	game:GetService("ServerScriptService"),
	game:GetService("ReplicatedStorage"),
	game:GetService("ReplicatedFirst"),
	game:GetService("StarterPlayer"),
	game:GetService("StarterGui"),
	game:GetService("StarterPack"),
	workspace,
}
local nId, nRbx, nExp, nHttp, where = 0, 0, 0, 0, {}
local deadline = os.clock() + 15
for _, root in ipairs(roots) do
	for _, d in ipairs(root:GetDescendants()) do
		if os.clock() > deadline then
			error("watchdog: scan")
		end
		if d:IsA("LuaSourceContainer") and d.Name ~= "QAOwners" then
			for i, l in ipairs(string.split(d.Source, "\n")) do
				if string.find(l, "9118587493", 1, true) then
					nId += 1
					where[#where + 1] = d:GetFullName() .. ":" .. i
				end
				if string.find(l, "rbxassetid", 1, true) then
					nRbx += 1
				end
				if string.find(l, "impact_explosion", 1, true) then
					nExp += 1
				end
				if string.find(l, "http://", 1, true) or string.find(l, "https://", 1, true) then
					nHttp += 1
				end
			end
		end
	end
end
local oneAt = where[1] or ""
check(
	"C3-E2 one address",
	nId == 1 and nRbx == 1 and nExp == 0 and nHttp == 0 and string.find(oneAt, "Client.Controllers.MiningFeedback:", 1, true) ~= nil,
	nId .. "," .. nRbx .. "," .. nExp .. "," .. nHttp .. " " .. table.concat(where, " ")
)

-- E4 Sfx 정적
local Ls = string.split(sx, "\n")
local function firstIndex(pred)
	for i, l in ipairs(Ls) do
		if pred(l) then
			return i
		end
	end
	return nil
end
local iDecl = firstIndex(function(l)
	return string.sub(l, 1, 18) == "local preloadEntry" and string.sub(l, 1, 20) ~= "local preloadEntry ="
end)
local iReg = firstIndex(function(l)
	return string.sub(l, 1, 22) == "function Sfx.register("
end)
local iUse = firstIndex(function(l)
	return l == "local function useFallback(key, entry)"
end)
local iAssign = firstIndex(function(l)
	return l == "preloadEntry = function(key, entry)"
end)
local nPcall = countLines(sx, function(l)
	return string.find(l, "pcall(preloadEntry, key, entry)", 1, true) ~= nil
end)
local nPreload = countLines(sx, function(l)
	return string.find(l, "ContentProvider:PreloadAsync(", 1, true) ~= nil
end)
local nSpawn = countLines(sx, function(l)
	return string.find(l, "task.spawn(", 1, true) ~= nil
end)
local nLoop = countLines(sx, function(l)
	local code = string.gsub(l, "%-%-.*$", "")
	return string.find(code, "%f[%w_]while%f[^%w_]") ~= nil or string.find(code, "%f[%w_]repeat%f[^%w_]") ~= nil
end)
local nDigits = countLines(sx, function(l)
	return string.find(l, "%d%d%d%d%d%d%d%d") ~= nil
end)
local nRbxSfx = countLines(sx, function(l)
	return string.find(l, "rbxassetid", 1, true) ~= nil
end)
local e4ok = iDecl ~= nil and iReg ~= nil and iUse ~= nil and iAssign ~= nil and iDecl < iReg and iUse < iAssign and nPcall == 1 and nPreload == 1 and nSpawn == 1 and nLoop == 0 and nDigits == 0 and nRbxSfx == 0
check("C3-E4 Sfx static", e4ok, tostring(iDecl) .. "," .. tostring(iReg) .. "," .. tostring(iUse) .. "," .. tostring(iAssign) .. "|" .. nPcall .. nPreload .. nSpawn .. nLoop .. nDigits .. nRbxSfx)

-- E3 Sfx 사본 가드(앞뒤 같다): fallback 이 없거나 잘못된 등록은 Sound 를 만들지 않는다
local box = Instance.new("Folder")
box.Name = "__SelfCheck_CA"
local sfxCopy = Client.Core.Sfx:Clone()
sfxCopy.Parent = box
box.Parent = SS
local childrenBefore = #SoundService:GetChildren()
local Sfx2, rerr = nil, nil
task.spawn(function()
	local ok, res = pcall(require, sfxCopy)
	if ok then
		Sfx2 = res
	else
		rerr = tostring(res)
	end
end)
local t0 = os.clock()
while Sfx2 == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if Sfx2 == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local okRun, runErr = pcall(function()
	local r1 = Sfx2.register("c403_plain", "rbxasset://sounds/volume_slider.ogg", { volume = 0.25 })
	local r2 = Sfx2.register("c403_nil", "rbxasset://sounds/volume_slider.ogg")
	local r3 = Sfx2.register("c403_same", "rbxasset://sounds/x.mp3", { fallback = { id = "rbxasset://sounds/x.mp3" } })
	local r4 = Sfx2.register("c403_empty", "rbxasset://sounds/x.mp3", { fallback = { id = "" } })
	local r5 = Sfx2.register("c403_str", "rbxasset://sounds/x.mp3", { fallback = "oops" })
	local has = Sfx2.has("c403_plain") and Sfx2.has("c403_same") and Sfx2.has("c403_str")
	local childrenAfter = #SoundService:GetChildren()
	check(
		"C3-E3 no Sound without valid fallback",
		r1 == true and r2 == true and r3 == true and r4 == true and r5 == true and has and childrenAfter == childrenBefore and SoundService:FindFirstChild("SmtSfx") == nil,
		tostring(r1) .. tostring(r2) .. tostring(r3) .. tostring(r4) .. tostring(r5) .. "|" .. childrenBefore .. "/" .. childrenAfter
	)
end)
box:Destroy()
if not okRun then
	out[#out + 1] = "ERROR " .. (string.gsub(tostring(runErr), "[\128-\255]+", "?"))
end
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild("__SelfCheck_CA") ~= nil) .. " smtSfx=" .. tostring(SoundService:FindFirstChild("SmtSfx") ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 4: C4-04 힌트 상태기계와 그리기

```lua
-- [CA 시험 코드 4] C4-04 힌트 상태기계와 TouchHint 그리기. execute_luau(Edit) 한 번. ActionController 사본만 require 한다(Init·Start 0).
-- RULE = PM 이 고른 PC·패드 규칙("ra" = 권고 (라), "ga" = (가)). E11·E12 기대값만 달라진다.
-- 고치기 전 FAIL: E0 E1 E2 E3 E4 E5(둘) E10a E11 E12 E13(RULE "ga" 이면 E11·E12 는 앞뒤 PASS). 고친 뒤 모두 PASS, 마지막 줄 left=false.
local RULE = "ra"
local SS = game:GetService("ServerStorage")
local src = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ActionController
if SS:FindFirstChild("__SelfCheck_CA") ~= nil then
	return "BUSY: __SelfCheck_CA exists"
end
local box = Instance.new("Folder")
box.Name = "__SelfCheck_CA"
local copy = src:Clone()
copy.Parent = box
box.Parent = SS
local AC, rerr = nil, nil
task.spawn(function()
	local ok, v = pcall(require, copy)
	if ok then
		AC = v
	else
		rerr = tostring(v)
	end
end)
local t0 = os.clock()
while AC == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if AC == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local okRun, runErr = pcall(function()
	-- E0: recompute 가 _hintStep 에 touch 를 넘기는가(소스 글자)
	local text = copy.Source
	local a = string.find(text, "S.hintKind = Controller._hintStep(S.hint, {", 1, true)
	local b = if a ~= nil then string.find(text, "}, now())", a, true) else nil
	local block = if a ~= nil and b ~= nil then string.sub(text, a, b) else ""
	check("E0 recompute passes touch", string.find(block, 'touch = M.UIState.get("inputMode") == "Touch"', 1, true) ~= nil, if block ~= "" then "block found" else "block missing")
	local function run(seq, touch, h)
		h = h or AC._newHintState()
		local r = {}
		for _, s in ipairs(seq) do
			local k = AC._hintStep(h, { tutorialStep = 1, mode = s[2], touch = touch, miningState = s[3] }, s[1])
			r[#r + 1] = k .. ":" .. h.shows
		end
		return table.concat(r, ",")
	end
	local got = run({ { 0, "Shop" } }, true)
	check("E1 touch Shop", got == "none:0", got)
	got = run({ { 0, "Sell" }, { 1, "Full" } }, true)
	check("E2 touch Sell/Full", got == "none:0,none:0", got)
	got = run({ { 0, "Mine" }, { 4, "Shop" }, { 9, "Mine" }, { 14.5, "Mine" }, { 15, "Mine" } }, true)
	check("E3 pause/resume", got == "intro:1,none:1,intro:1,intro:1,none:1", got)
	got = run({ { 0, "Mine" }, { 10, "Mine" }, { 31, "Shop" }, { 40, "Mine" } }, true)
	check("E4 no new show while hidden", got == "intro:1,none:1,none:1,intro:2", got)
	for _, touch in ipairs({ false, true }) do
		got = run({ { 0, "Mine" }, { 3, "Hidden" }, { 8, "Mine" }, { 14.5, "Mine" }, { 15, "Mine" } }, touch)
		check("E5 modal touch=" .. tostring(touch), got == "intro:1,none:1,intro:1,intro:1,none:1", got)
	end
	got = run({ { 0, "Shop" }, { 10, "Shop" } }, false)
	check("E6 pc Shop (regression)", got == "intro:1,none:1", got)
	got = run({ { 0, "Mine" }, { 10, "Mine" }, { 30, "Mine" }, { 40, "Mine" }, { 60, "Mine" }, { 70, "Mine" }, { 90, "Mine" }, { 200, "Mine" } }, true)
	check("E7 three shows (regression)", got == "intro:1,none:1,intro:2,none:2,intro:3,none:3,none:3,none:3", got)
	local hs = AC._newHintState()
	hs.swung = true
	got = run({ { 0, "Mine" } }, true, hs)
	check("E8 after first swing (regression)", got == "none:0", got)
	got = run({ { 0, "Mine", "HoldNoTarget" }, { 0.5, "Mine", "HoldNoTarget" }, { 2.4, "Mine", "HoldNoTarget" }, { 2.6, "Mine", "HoldNoTarget" } }, true)
	check("E9 bubble (regression)", got == "intro:1,bubble:1,bubble:1,intro:1", got)
	got = run({ { 0, "Full" } }, false)
	check("E11 pc Full " .. RULE, got == (if RULE == "ra" then "none:0" else "intro:1"), got)
	got = run({ { 0, "Mine" }, { 3, "Sell" }, { 8, "Mine" }, { 14.5, "Mine" }, { 15, "Mine" } }, false)
	check("E12 pc Sell " .. RULE, got == (if RULE == "ra" then "intro:1,none:1,intro:1,intro:1,none:1" else "intro:1,intro:1,intro:1,none:1,none:1"), got)
	local hp = AC._newHintState()
	got = run({ { 0, "Mine" }, { 3, "Shop" } }, true, hp)
	hp.swung = true
	got = got .. "," .. run({ { 8, "Mine" }, { 30, "Mine" } }, true, hp)
	check("E13 swing while paused", got == "intro:1,none:1,none:1,none:1", got)
	AC._deps = {
		names = {},
		config = {},
		format = {},
		theme = {},
		net = {},
		sfx = {},
		strings = {
			get = function(k)
				return k
			end,
			has = function()
				return true
			end,
		},
		uiState = {
			get = function(k)
				return ({ inputMode = "Touch", locale = "ko" })[k]
			end,
		},
	}
	AC._load()
	local th, tx = { Visible = false }, { Text = "" }
	AC._E.touchHint, AC._E.touchText, AC._E.touchPin, AC._E.pinScale, AC._E.keyHint = th, tx, nil, nil, nil
	local function draw(kind, mode)
		AC._S.hintKind, AC._S.mode = kind, mode
		AC._renderHints()
		return tostring(th.Visible) .. "/" .. tx.Text
	end
	got = draw("intro", "Shop")
	check("E10a draw intro+Shop hidden", th.Visible == false, got)
	got = draw("intro", "Mine")
	check("E10b draw intro+Mine (regression)", th.Visible == true and tx.Text == "mine.hint.touch", got)
	got = draw("bubble", "Shop")
	check("E10c draw bubble (regression)", th.Visible == true and tx.Text == "mine.no_target", got)
end)
AC._deps = nil
box:Destroy()
if not okRun then
	out[#out + 1] = "ERROR " .. (string.gsub(tostring(runErr), "[\128-\255]+", "?"))
end
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild("__SelfCheck_CA") ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 5: C4-05 키 안내 폭

```lua
-- [CA 시험 코드 5] C4-05 PC 키 안내 폭. execute_luau(Edit) 한 번. ActionController 사본의 renderHints 를 가짜 화면 표로 그린다(인스턴스 0, Init·Start 0).
-- 가짜 글 라벨: TextBounds 를 읽으면 drawn = GetTextSize(Text, TextSize, GothamBold).X * s * k, TextTruncate 가 AtEnd 면 min(drawn, cut), None 이면 drawn.
-- 고치기 전 FAIL: C1 C2 C2b C3 C4 C5 C5b C6 C7 C8. 앞뒤 PASS: C9. 돌려주는 글은 ASCII 와 숫자뿐이다.
local SS = game:GetService("ServerStorage")
local TS = game:GetService("TextService")
local src = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ActionController
if SS:FindFirstChild("__SelfCheck_CA") ~= nil then
	return "BUSY: __SelfCheck_CA exists"
end
local box = Instance.new("Folder")
box.Name = "__SelfCheck_CA"
local copy = src:Clone()
copy.Parent = box
box.Parent = SS
local AC, rerr = nil, nil
task.spawn(function()
	local ok, v = pcall(require, copy)
	if ok then
		AC = v
	else
		rerr = tostring(v)
	end
end)
local t0 = os.clock()
while AC == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if AC == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function case(name, fn)
	local ok, err = pcall(fn)
	if not ok then
		check(name, false, "error " .. tostring(err))
	end
end
local BIG = Vector2.new(10000, 10000)
local TEXTS = {
	ko = {
		["mine.hint.mouse"] = "마우스 왼쪽 버튼을 꾹 누르세요",
		["mine.hint.gamepad"] = "R2를 꾹 누르세요",
		["key.mouse_left"] = "좌클릭 꾹",
		["sell.action_amount"] = "판매 +{n}",
		["mine.no_target"] = "광석에 가까이 가세요",
		["key.interact"] = "E",
	},
	en = {
		["mine.hint.mouse"] = "Hold the left mouse button",
		["mine.hint.gamepad"] = "Hold R2",
		["key.mouse_left"] = "Hold LMB",
		["sell.action_amount"] = "Sell +{n}",
		["mine.no_target"] = "Get closer to an ore",
		["key.interact"] = "E",
	},
}
local function T(lang, key, n)
	local t = TEXTS[lang][key]
	if n ~= nil then
		t = (string.gsub(t, "{n}", tostring(n)))
	end
	return t
end
local function raw(text, size)
	return TS:GetTextSize(text, size, Enum.Font.GothamBold, BIG).X
end
local function nat(text, size)
	return math.ceil(raw(text, size))
end
local function fakeText(size, trunc, o) -- o = { s, k?, cut?, cutFn?, unscaled?, frozen?, boom? }
	local p = { Text = "", TextSize = size, Font = Enum.Font.GothamBold, TextTruncate = trunc, Size = UDim2.new(1, -68, 1, 0), Position = UDim2.new(0, 60, 0, 0) }
	local reads = 0
	return setmetatable({}, {
		__index = function(_, key)
			if key == "TextBounds" then
				reads += 1
				if o.boom then
					error("boom")
				end
				if o.frozen then
					return Vector2.new(o.cut, 17)
				end
				local drawn = raw(p.Text, p.TextSize) * (if o.unscaled then 1 else o.s) * (o.k or 1)
				if p.TextTruncate == Enum.TextTruncate.AtEnd then
					return Vector2.new(math.min(drawn, if o.cutFn then o.cutFn() else o.cut), 17)
				end
				return Vector2.new(drawn, 17)
			elseif key == "_reads" then
				return reads
			end
			return p[key]
		end,
		__newindex = function(_, key, v)
			p[key] = v
		end,
	})
end
local attrs = {}
local function setup(inputMode, lang, s, o)
	attrs = { BagValue = 3 }
	AC._deps = {
		names = { Attr = { BagValue = "BagValue" } },
		config = {},
		theme = {},
		net = {},
		sfx = { play = function() end },
		format = {
			coins = function(n)
				return tostring(n)
			end,
		},
		strings = {
			get = function(key, args, l)
				local t = (TEXTS[l] or TEXTS.ko)[key] or key
				if args ~= nil and args.n ~= nil then
					t = (string.gsub(t, "{n}", tostring(args.n)))
				end
				return t
			end,
			has = function(key)
				return TEXTS.ko[key] ~= nil
			end,
		},
		uiState = {
			get = function(k)
				return ({ inputMode = inputMode, locale = lang })[k]
			end,
		},
	}
	AC._load()
	AC._S.player = {
		GetAttribute = function(_, n)
			return attrs[n]
		end,
	}
	local hint = { Size = UDim2.fromOffset(200, 28), AbsoluteSize = Vector2.new(200 * s, 28 * s), Visible = false }
	local label = nil
	o = o or {}
	o.s = s
	if o.follow then
		o.cutFn = function()
			return (hint.Size.X.Offset + label.Size.X.Offset) * s
		end
	end
	label = fakeText(14, Enum.TextTruncate.AtEnd, o)
	local key = fakeText(12, Enum.TextTruncate.None, { s = s, cut = 1000 })
	local cap = { Size = UDim2.fromOffset(44, 20), Visible = false }
	AC._E.touchHint, AC._E.touchText, AC._E.touchPin, AC._E.pinScale = nil, nil, nil, nil
	AC._E.keyHint, AC._E.keyLabel, AC._E.keyKey, AC._E.keyCap = hint, label, key, cap
	return hint, label, key, cap
end
local function draw(kind, mode)
	AC._S.hintKind, AC._S.mode = kind, mode
	AC._renderHints()
end
local function Lw(hint, label)
	return hint.Size.X.Offset + label.Size.X.Offset
end

case("C1", function()
	local hint, label, key, cap = setup("MouseKeyboard", "ko", 0.9375, { cut = 88 })
	draw("intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	local capW = math.max(44, nat(T("ko", "key.mouse_left"), 12) + 16)
	local ok = L >= n + 4
		and L <= n + 5
		and hint.Size.X.Offset <= 320
		and math.abs(cap.Size.X.Offset - capW) <= 1
		and cap.Visible == true
		and label.TextTruncate == Enum.TextTruncate.AtEnd
		and key.TextTruncate == Enum.TextTruncate.None
	check("C1 pc intro ko", ok, L .. "/" .. n .. "/" .. cap.Size.X.Offset)
end)
case("C2", function()
	local okAll, res = true, {}
	for _, lang in ipairs({ "en", "ko" }) do
		local hint, label = setup("MouseKeyboard", lang, 0.9, { cut = 88, k = 13 / 12.6 })
		draw("intro", "Mine")
		local need = raw(T(lang, "mine.hint.mouse"), 14) * 13 / 12.6
		local L = Lw(hint, label)
		local x = label.Position.X.Offset
		local fits = (x + math.ceil(need) + 12 > 320) or (L >= need)
		okAll = okAll and fits
		res[#res + 1] = lang .. ":" .. L .. "/" .. string.format("%.1f", need)
	end
	check("C2 rounding", okAll, table.concat(res, " "))
end)
case("C2b", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88, boom = true })
	local ok = pcall(draw, "intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	check("C2b restore on error", ok and label.TextTruncate == Enum.TextTruncate.AtEnd and L >= n + 4 and L <= n + 5, tostring(ok) .. "/" .. L .. "/" .. n)
end)
case("C3", function()
	local hint, label = setup("MouseKeyboard", "ko", 1.5, { cut = 88, unscaled = true })
	draw("intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	check("C3 unscaled bounds", L >= n + 4 and L <= n + 5, L .. "/" .. n)
end)
case("C4", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88, frozen = true })
	draw("intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	check("C4 frozen bounds", L >= n + 4 and L <= n + 5, L .. "/" .. n)
end)
case("C5", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { follow = true })
	local okAll, res = true, {}
	local function need(text)
		return nat(text, 14) + 4
	end
	draw("intro", "Mine")
	local L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "mine.hint.mouse"))
	res[#res + 1] = L
	draw("bubble", "Mine")
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "mine.no_target"))
	res[#res + 1] = L
	attrs.BagValue = 3
	local widths = {}
	for i = 1, 5 do
		draw("none", "Sell")
		widths[i] = hint.Size.X.Offset
	end
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "sell.action_amount", 3))
	res[#res + 1] = L
	for i = 2, 5 do
		okAll = okAll and widths[i] == widths[1]
	end
	attrs.BagValue = 125
	draw("none", "Sell")
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "sell.action_amount", 125))
	res[#res + 1] = L
	draw("intro", "Mine")
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "mine.hint.mouse"))
	res[#res + 1] = L
	check("C5 short then long", okAll, table.concat(res, ","))
end)
case("C5b", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { follow = true })
	attrs.BagValue = 3
	local okAll, minBubble = true, 9999
	for _ = 1, 3 do
		draw("none", "Sell")
	end
	local sellW = hint.Size.X.Offset
	for _ = 1, 13 do
		draw("bubble", "Sell")
		local L = Lw(hint, label)
		minBubble = math.min(minBubble, L)
		okAll = okAll and L >= nat(T("ko", "mine.no_target"), 14) + 4
	end
	for _ = 1, 5 do
		draw("none", "Sell")
		okAll = okAll and Lw(hint, label) >= nat(T("ko", "sell.action_amount", 3), 14) + 4 and hint.Size.X.Offset == sellW
	end
	check("C5b sell then bubble", okAll, minBubble .. "/" .. sellW)
end)
case("C6", function()
	local saved = TEXTS.ko["mine.hint.mouse"]
	TEXTS.ko["mine.hint.mouse"] = string.rep("W", 60)
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88 })
	draw("intro", "Mine")
	TEXTS.ko["mine.hint.mouse"] = saved
	local x = label.Position.X.Offset
	check("C6 max width", hint.Size.X.Offset == 320 and Lw(hint, label) == 320 - x - 8, hint.Size.X.Offset .. "/" .. Lw(hint, label))
end)
case("C7", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88 })
	label.Font = Enum.Font.Unknown
	hint.AbsoluteSize = Vector2.zero
	draw("intro", "Mine")
	local expect = math.ceil(utf8.len(T("ko", "mine.hint.mouse")) * 14 * 0.62) + 4
	check("C7 estimate fallback", Lw(hint, label) == expect, Lw(hint, label) .. "/" .. expect)
end)
case("C8", function()
	local hint, label, key, cap = setup("Gamepad", "ko", 0.9375, { cut = 88 })
	attrs.BagValue = 3
	draw("none", "Sell")
	local x = label.Position.X.Offset
	check(
		"C8 pad sell",
		key.Text == "X" and cap.Size.X.Offset == 44 and x == 60 and Lw(hint, label) >= nat(T("ko", "sell.action_amount", 3), 14) + 4,
		key.Text .. "/" .. cap.Size.X.Offset .. "/" .. x .. "/" .. Lw(hint, label)
	)
end)
case("C9", function()
	local hint, label = setup("Touch", "ko", 1, { cut = 88 })
	draw("intro", "Mine")
	check("C9 touch (regression)", hint.Visible == false and hint.Size.X.Offset == 200 and label._reads == 0, tostring(hint.Visible) .. "/" .. label._reads)
end)

AC._deps = nil
box:Destroy()
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild("__SelfCheck_CA") ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 6: C4-06 판매 거절 뒤 잠금

```lua
-- [CA 시험 코드 6] C4-06 판매 거절 뒤 잠금. execute_luau(Edit) 한 번. ActionController·Names·Config 사본만 require 한다(Init·Start 0).
-- VARIANT_B = 이 절의 권고 (나)(ok 가 true 가 아닌 모든 SellResult 를 잠근다). PM 이 (가)(TooFar·Empty 만)를 고르면 false.
-- 고치기 전 FAIL: E14 E1 E2 E3 E4 E5' E7 E9 E10 E15 E16(이음매가 없으면 'error' 로 나온다). 앞뒤 PASS: E6 E8. 돌려주는 글은 ASCII 와 숫자뿐이다.
local VARIANT_B = true
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local src = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ActionController
if SS:FindFirstChild("__SelfCheck_CA") ~= nil then
	return "BUSY: __SelfCheck_CA exists"
end
local box = Instance.new("Folder")
box.Name = "__SelfCheck_CA"
local copy = src:Clone()
copy.Parent = box
local namesCopy = RS.Shared.Names:Clone()
namesCopy.Parent = box
local configCopy = RS.Shared.Config:Clone()
configCopy.Parent = box
box.Parent = SS
local L, rerr = nil, nil
task.spawn(function()
	local ok, res = pcall(function()
		return { AC = require(copy), Names = require(namesCopy), Config = require(configCopy) }
	end)
	if ok then
		L = res
	else
		rerr = tostring(res)
	end
end)
local t0 = os.clock()
while L == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if L == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local AC, Names, Config = L.AC, L.Names, L.Config
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function case(name, fn)
	local ok, err = pcall(fn)
	if not ok then
		check(name, false, "error " .. tostring(err))
	end
end
local clock, sent, plays, toasts = 0, {}, 0, 0
local net = {
	fire = function(name, ...)
		sent[#sent + 1] = { name = name, t = clock, n = select("#", ...) }
	end,
	on = function()
		return { Disconnect = function() end }
	end,
	invoke = function()
		return { ok = false, code = "ServerError" }
	end,
}
AC._deps = {
	names = Names,
	config = Config,
	strings = {
		get = function(k)
			return k
		end,
		has = function()
			return false
		end,
	},
	format = {
		coins = function(n)
			return tostring(n)
		end,
	},
	theme = {},
	uiState = {
		get = function()
			return nil
		end,
		set = function() end,
	},
	net = net,
	sfx = {
		register = function()
			return true
		end,
		play = function()
			plays += 1
		end,
	},
	peers = {
		ToastController = {
			show = function()
				toasts += 1
			end,
		},
	},
	now = function()
		return clock
	end,
}
AC._load()
local LOCK = Config.Play.Ui.sellLockSeconds
local SELL = Names.Remote.Sell
local C = Names.Code
local function mk(t)
	return { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = t, lockSeconds = LOCK, bagKg = 3 }
end

case("E14", function() -- 첫 상태: 다른 사례보다 먼저 본다
	local first = AC._S.sellDeniedAt == -math.huge and AC._S.lastSellAt == -math.huge
	clock = 0
	local sentFirst = AC._trySell(mk(0), net, SELL, AC._S)
	check("E14 first state", first and sentFirst == true and #sent == 1, tostring(AC._S.sellDeniedAt) .. "|" .. #sent)
end)
case("E1", function()
	check("E1 seam", type(AC._onSellResult) == "function", type(AC._onSellResult))
end)
case("E2-E3", function()
	sent = {}
	clock = 100
	AC._S.lastSellAt, AC._S.sellDeniedAt = 99, -math.huge
	AC._onSellResult(false, C.TooFar, 0, {})
	local recorded = AC._S.sellDeniedAt == 100
	local a = AC._trySell(mk(100.5), net, SELL, AC._S)
	local b = AC._trySell(mk(100.99), net, SELL, AC._S)
	local n0 = #sent
	local c = AC._trySell(mk(101.0), net, SELL, AC._S)
	check("E2 TooFar recorded", recorded, AC._S.sellDeniedAt)
	check(
		"E3 lock window",
		a == false and b == false and n0 == 0 and c == true and #sent == 1 and sent[1].name == SELL and sent[1].n == 0 and AC._S.lastSellAt == 101,
		tostring(a) .. tostring(b) .. tostring(c) .. "|" .. #sent
	)
end)
case("E4", function()
	clock = 200
	AC._S.lastSellAt, AC._S.sellDeniedAt = 198, -math.huge
	AC._onSellResult(false, C.Empty, 0, {})
	local locked = AC._S.sellDeniedAt == 200
	check("E4 Empty locks", locked and AC._trySell(mk(200.6), net, SELL, AC._S) == false, AC._S.sellDeniedAt)
end)
case("E5'", function()
	local rows = {
		{ "TooFar", false, C.TooFar, true, true },
		{ "Empty", false, C.Empty, true, true },
		{ "Busy", false, C.Busy, false, true },
		{ "Unreachable", false, C.Unreachable, false, true },
		{ "false,nil", false, nil, false, true },
		{ "nil,nil", nil, nil, false, true },
		{ "OK", true, C.OK, false, false },
	}
	for _, r in ipairs(rows) do
		clock = 300
		AC._S.lastSellAt, AC._S.sellDeniedAt = 299, -math.huge
		local okCall = pcall(AC._onSellResult, r[2], r[3], 0, {})
		local want = if VARIANT_B then r[5] else r[4]
		local locked = AC._S.sellDeniedAt == 300
		local before = #sent
		local sentNow = AC._trySell(mk(300.5), net, SELL, AC._S)
		local pass = okCall and locked == want and sentNow == (not want) and #sent == before + (if want then 0 else 1)
		check("E5' " .. r[1], pass, tostring(locked) .. "/" .. tostring(sentNow))
	end
end)
case("E6", function()
	local base = { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = 10, lastSellAt = 9.5, lockSeconds = 0.5, bagKg = 1 }
	local function with(k, v)
		local t = table.clone(base)
		t[k] = v
		return AC._sellAllowed(t)
	end
	local okA = AC._sellAllowed(table.clone(base)) == true
		and with("lastSellAt", 9.6) == false
		and with("mode", "Mine") == false
		and with("bagKg", 0) == false
		and with("alive", false) == false
		and with("loading", true) == false
	local before = #sent
	clock = 5
	local okB = AC._trySell(mk(5), net, SELL, { lastSellAt = -math.huge }) == true and #sent == before + 1
	check("E6 old ctx (regression)", okA and okB, tostring(okA) .. tostring(okB))
end)
case("E7", function()
	local function ctx(t)
		return { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = t, lastSellAt = 0, lockSeconds = 0.5, bagKg = 1, deniedAt = 10.0 }
	end
	local a, b = AC._sellAllowed(ctx(10.9)), AC._sellAllowed(ctx(11.0))
	check("E7 deniedAt boundary", a == false and b == true, tostring(a) .. tostring(b))
end)
case("E8", function()
	local function ctx(t)
		return { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = t, lastSellAt = 10.8, lockSeconds = 0.5, bagKg = 1, deniedAt = 10.0 }
	end
	local a, b = AC._sellAllowed(ctx(11.1)), AC._sellAllowed(ctx(11.3))
	check("E8 both locks (regression)", a == false and b == true, tostring(a) .. tostring(b))
end)
case("E9", function()
	local function simulate(r)
		AC._S.lastSellAt, AC._S.sellDeniedAt = -math.huge, -math.huge
		local sends, pending = 0, {}
		for i = 0, 7 do
			local t = i * 0.5
			table.sort(pending)
			for _ = 1, 16 do
				if pending[1] == nil or pending[1] > t then
					break
				end
				clock = table.remove(pending, 1)
				AC._onSellResult(false, C.TooFar, 0, {})
			end
			clock = t
			if AC._trySell(mk(t), net, SELL, AC._S) then
				sends += 1
				pending[#pending + 1] = t + r
			end
		end
		return sends
	end
	local s1, s2 = simulate(0.05), simulate(0.55)
	check("E9 A-02 shape", s1 == 3 and s2 == 4, s1 .. "," .. s2)
end)
case("E10", function()
	local fires, direct, newRemote = 0, 0, 0
	for _, line in ipairs(string.split(copy.Source, "\n")) do
		local code = string.gsub(line, "%-%-.*$", "")
		if string.find(code, ".fire(", 1, true) then
			fires += 1
		end
		if string.find(code, "FireServer", 1, true) or string.find(code, "InvokeServer", 1, true) then
			direct += 1
		end
		if string.find(code, 'Instance.new("RemoteEvent"', 1, true) or string.find(code, 'Instance.new("BindableEvent"', 1, true) then
			newRemote += 1
		end
	end
	local hasOn = string.find(copy.Source, "M.Net.on(M.Names.Remote.SellResult, onSellResult)", 1, true) ~= nil
	check("E10 source lines", fires == 1 and direct == 0 and newRemote == 0 and hasOn, fires .. "/" .. direct .. "/" .. newRemote .. "/" .. tostring(hasOn))
end)
case("E15", function()
	plays, toasts = 0, 0
	local fakeAction, fakeHint = { Visible = true, Rotation = 0 }, { Rotation = 0 }
	AC._E.action, AC._E.keyHint = fakeAction, fakeHint
	local before = #sent
	clock = 400
	local ok = pcall(AC._onSellResult, false, C.TooFar, 0, {})
	AC._E.action, AC._E.keyHint = nil, nil
	check(
		"E15 no side effects",
		ok and plays == 0 and toasts == 0 and #sent == before and fakeAction.Rotation == 0 and fakeHint.Rotation == 0 and AC._S.sellDeniedAt == 400,
		plays .. "/" .. toasts .. "/" .. tostring(AC._S.sellDeniedAt)
	)
end)
case("E16", function()
	local body, inInit = {}, false
	for _, line in ipairs(string.split(copy.Source, "\n")) do
		local code = string.gsub(line, "%-%-.*$", "")
		if string.find(code, "^function Controller%.Init%(%)") then
			inInit = true
		elseif inInit then
			if string.find(code, "^end") then
				break
			end
			code = string.match(code, "^%s*(.-)%s*$")
			if code ~= "" then
				body[#body + 1] = code
			end
		end
	end
	local iLoad, iOn = nil, nil
	for i, s in ipairs(body) do
		if s == "loadModules()" then
			iLoad = i
		elseif s == "M.Net.on(M.Names.Remote.SellResult, onSellResult)" then
			iOn = i
		end
	end
	check("E16 Init order", iLoad ~= nil and iOn ~= nil and iLoad < iOn and iOn == #body, tostring(iLoad) .. "/" .. tostring(iOn) .. "/" .. #body)
end)

local keys = {}
for k in pairs(AC) do
	keys[#keys + 1] = tostring(k)
end
table.sort(keys)
AC._deps = nil
box:Destroy()
out[#out + 1] = "AC keys " .. #keys .. " " .. table.concat(keys, ",")
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild("__SelfCheck_CA") ~= nil)
return table.concat(out, "\n")
```

#### CA 확인 Play로 넘길 것(모음)

4c 뒤 확인 Play 묶음에서 본다. 정직한 회차와 QA·적대 시험은 다른 Play에서 한다(T18-C02). 지연 설정은 PM이 Edit에서 넣고 끝에 0으로 되돌려 읽는다(W4-63). 소리는 들을 수 없으니 SoundService.SmtSfx 아래 Sound의 Played로 센다(처음 쓰는 풀 Sound는 DescendantAdded 때 Playing도 본다). hit 소리는 SoundId `action_jump_land.mp3` + Volume 0.5로 센다(대신할 깨짐 소리 0.3·0.45, ui_deny 0.4, bag_full 0.6과 구별). 깨짐 두 키는 같은 SoundId라 Volume(0.3/0.45)으로 가른다. QA triggerSell을 쓴 단계 바로 뒤에 E·탭을 누르는 단계가 있으면 1초 넘게 기다린다(C4-06 잠금).

- **P-MF1 K2-06 다시**(PC, 지연 0, 정직한 입력만, 새 Mock 프로필): 돌 20개 이상을 깬다(한 방 포함). hit·break·break_one 재생 시각과 MineHit·NodeBroken 도착 순서를 센다. 기대: 깬 노드마다 깨짐 소리 1번, 깨진 뒤 1초 안 같은 노드 hit 0번, 평범한 '-N' 한 번 더 0, 한 방 풀 연출 글자 1개('-8' + '한 방!'), 'MineHit 먼저 / NodeBroken 먼저' 횟수(G는 0 / 25)를 적는다.
- **P-MF2 오류 줄**: Play 전체 동안 Client 출력에 'table index is nil'·'table index is NaN'·MiningFeedback 오류 줄 0, 부팅에 '[SMT][Client] MiningFeedback Init 오류' 0.
- **P-MF3 K2-05**(W4-63의 지연 0.25 정직한 15분 2회차에서 같이): 곡괭이 1단계 3.5초 홀드 둘과 2단계 홀드 하나. 기대(W4-59 새 기대문): MineHit마다 도착 때 충격음(hit 또는 깨짐) 1번, 한 타에 두 번 0, 소리 없는 타격 0, 타격과 무관한 예측음은 홀드당 2개 이하.
- **P-MF4(선택, QA Play)**: 내 가까이 노드에 QA forceHit을 한 번 몰아 친 뒤 R2를 3.5초 누른다. 기대: Client 출력 오류 0, 이어지는 홀드의 소리·숫자가 P-MF1과 같은 모양. 모듈 안 표 크기는 Play에서 읽지 않는다(상한은 Edit 사례가 본다).
- **P-SND0 부팅**: Client 출력에 '[SMT][Client] MiningFeedback Init 오류'·'[SMT][Sfx]' 줄 0.
- **P-SND1 첫 깨짐이 들리는지(미리 불러오기)**: 새 Play, Client. 접속 직후부터 0.25초마다 SmtSfx에서 SoundId 'rbxassetid://9118587493'인 Sound를 센다. 기대: 첫 스윙 전에 2개(Volume 0.3 하나, 0.45 하나), 둘 다 IsLoaded true(접속에서 걸린 시각과 첫 깨짐 시각을 적는다), TimeLength 1.0~1.5, Looped false. 첫 돌을 깨기 전에 둘의 Played를 연결해 두면 첫 깨짐(내 것)에서 0.3짜리 Played 1번, 0.1초 뒤 TimePosition > 0.
- **P-SND2 크기·높이**: 곡괭이 1단계로 돌 5개 → 깨짐마다 0.3짜리 Played 1번, PlaybackSpeed 0.95~1.05. 새 Mock 프로필에서 곡괭이 2단계로 처음 한 방 3번 → 0.45짜리 Played 3번, 넷째부터 0.3짜리. impact_explosion_03.mp3인 Sound 0.
- **P-SND3 겹침(한 방 연속)**: 곡괭이 2단계로 15초 홀드 두 번. 매 프레임 에셋 Sound 가운데 IsPlaying인 것의 최댓값(키마다 3 이하, 두 키 합 8 이하), 다시 시작 횟수(같은 Sound의 Played 간격 < 앞 재생의 TimeLength ÷ PlaybackSpeed, 기대 0), 내 NodeBroken 수 = 깨짐 두 키 Played 합(소리 없는 깨짐 0, 한 번에 두 번 0), 깨진 뒤 1초 안 같은 노드 hit 0을 적는다. 2~4번째 깨짐(나중에 만든 풀 Sound)의 Play 순간 IsLoaded와 0.1초 안 TimePosition > 0을 적는다(늦으면 PM이 fallback 키의 풀 4개를 모두 미리 만들지 정한다). 15fps면 그 사실을 적는다.
- **P-SND4 효과음 끔**: 설정에서 효과음을 끄고(서버 속성 약 1초 뒤) 돌 2개 → 깨짐 두 키 Played 0. 다시 켜면 난다.
- **P-SND5 14키 회귀**: G 묶음 K7-10 방식으로 14키가 모두 한 번 이상 나고 중복 등록 경고 0. 접속 직후 SmtSfx에 재생 전 Sound 2개가 있는 것은 정상이다.
- **P-SND6 CEO 듣기(확인 Play)**: 보통 깨짐(1단계), 한 방 처음 3번(break_one), 한 방 15초 연속(겹침)을 듣고 크기·높이를 정한다. 낮추는 것은 CEO가 정하고, 0.3·0.45보다 올리거나 피치를 0.5~2.0 밖으로 하려면 PM에게 묻는다(C4-A06). 바꾸면 MF-2의 두 줄 숫자만 고치고 시험 코드 3의 C3-E1d·E1e 기대값과 UI 스펙 3.7 숫자를 같이 고친다.
- **P-SND7 대신할 소리(실패 길)**: 확인 Play 끝(허용 목록 비교가 끝난 뒤). Client execute_luau에서 `Client.Core.Sfx`를 Clone해 `LocalPlayer.PlayerScripts` 아래 임시 Folder에 두고 require한 뒤 `register("c403_bad", "rbxassetid://0", { volume = 0.3, pitch = 1, fallback = { id = "rbxasset://sounds/action_jump_land.mp3", volume = 0.3, pitch = 0.9 } })`. 기대: 10초 안에 그 사본의 Sound(SoundService 아래 둘째 SmtSfx 폴더)가 SoundId action_jump_land.mp3·Volume 0.3이 되고 '[SMT][Sfx] 소리를 못 불러와 대신할 소리로 바꿨다: c403_bad' 1줄. 끝에 사본·임시 Folder·둘째 SmtSfx를 지운다. 엔진이 내는 불러오기 실패 줄이 같이 보이면 그 사실을 적는다. 이때 CEO가 대신할 소리를 한 번 들을 수 있다(사본으로 `play("c403_bad")`). 평소 Play에서 '[SMT][Sfx] 소리를 못 불러와' 줄이 보이면 그 Play의 깨짐 Sound가 action_jump_land.mp3, Volume 0.3/0.45, PlaybackSpeed 0.855~0.945인지 적고 PM에게 알린다(에셋 권한·서비스 문제).
- **P-SND8 허용 목록**(C4-A11·C4-S11): 비교 두 번에서 SoundService 아래 UNLISTED 0, PlayerGui·Workspace 직속 새 인스턴스 0.
- **P-SND9 넘기는 것**: 남이 30스터드 안에서 깬 노드의 소리와 여럿이 같이 캘 때의 겹침은 T19 G-25(2인), 폰에서 첫 깨짐이 들리는지와 크기는 T18M 실폰.
- **P-HINT1 터치 가판**(CEO가 Device Simulator에서 '폰844'를 고른 뒤, W4-46의 폰 확인 Play와 같이): 새 Mock 프로필, 약 150초까지 스윙하지 않는다. Client 표본기(0.2초)로 Hud.Canvas.TouchHint.Visible·Face.Text.Text, ActionButton.Visible과 Face.Icon의 Pickaxe·Shop·Coin Visible(= 모드), TouchHint.Pin.Pulse.Scale을 적는다. 순서: (a) 첫 힌트가 Mine에서 보이는지 (b) 첫 힌트가 끝나면 가판 앞 (23.7, 1, −38.5)으로 가서 '첫 힌트 끝 + 20초'를 넘겨 10초 더 서 있는다 (c) 군집 (31.5, 1, −50.8)으로 나온다 (d) 둘째 힌트가 4초쯤 보이면 가판 앞에 5초 서 있다가 나온다. 기대: 단추가 금색 상점이거나 숨은 표본에서 TouchHint.Visible true 0개 / (b) 동안 새 힌트 시작 없음, (c)에서 바로 시작 / 둘째 힌트의 보인 시간 합 9.6~10.5초, 남은 시간만 이어짐 / 다시 보일 때마다 Pulse 1.0~1.06으로 3번 맥동 뒤 1.0 / 셋째는 둘째가 끝나고 약 20초 뒤, 넷째 없음.
- **P-HINT2 터치 가득·판매**(P-HINT1과 다른 새 Play, 첫째나 둘째 힌트로): 힌트가 보이는 동안 QA fillBag(그 자리에서 가득 빨강) → 상인 앞 (4.8, 1, −37.9)(판매 초록) → QA clearBag 뒤 채굴(주황). 기대: 가득·판매 동안 TouchHint 숨김, 채굴로 돌아오면 남은 시간만 보임(합 약 10초). 9.4 N1의 '판매 모드에서 맥동이 끊겨 다시 시작하지 않는지'는 '터치 판매 모드에서는 힌트·맥동이 없다'로 읽는다.
- **P-HINT3 터치 모달**(새 Play): 힌트가 보이는 동안 user_mouse_input으로 Hud.Canvas.SideMenu.SettingsButton을 탭해 설정을 열고 5초 뒤 Settings.Canvas.Panel.Face.Header.CloseButton.HitArea로 닫는다(키보드 B는 입력 방식을 바꾸므로 쓰지 않는다). 기대: 열린 동안 숨김, 닫으면 남은 시간만, 다음 힌트는 그 힌트가 끝나고 약 20초 뒤, 모두 3번.
- **P-HINT4 PC**(창에 포커스가 있으면 좋다, 새 프로필): 둘째 KeyHint가 보이고 3초쯤 뒤 B로 상점을 열고 5초 뒤 X로 닫는다 → 열린 동안 숨김, 닫은 뒤 남은 시간만(합 약 10초), 셋째는 약 20초 뒤, 넷째 없음. (라)이면 더 본다: 첫 안내가 보이는 동안 QA fillBag → 가득에서 KeyHint 숨김, 상인 앞에서는 '[E] 판매 +N'만, QA clearBag 뒤 채굴에서 남은 시간만 이어짐. 가판 6~8스터드 안에서는 PC 안내가 지금처럼 보인다.
- **P-HINT5 회귀(PC·터치)**: 첫 스윙에 바로 숨는다(G-04), 이펙트 줄이기면 Pulse.Scale 1 고정, 대상 없이 0.4초 누르면 말풍선 '광석에 가까이 가세요', Client 출력 [SMT][Action] 경고·오류 0, 서버 state.remote의 MineStart·MineStop·Sell·ShopBuy·SettingsSet 건수 모양이 고치기 전과 같고 신호·드롭 0.
- **P-HINT6 입력 방식 전환**(폰 시뮬레이터 새 Play): 첫 스윙 전, 첫 안내 창이 남아 있을 때 가판 앞에 서서 게임과 Roblox 기본 조작에 묶이지 않은 글자 키(예: K) 하나를 user_keyboard_input으로 눌러 입력 방식을 MouseKeyboard로 바꾼다 → 0.15초 안에 KeyHint에 PC 첫 안내((라)에서 Shop은 보임). 그 뒤 user_mouse_input으로 Hud.Canvas.StatusBlock을 탭해 터치로 돌린다. Heartbeat마다 표본: Face.Icon.Shop.Visible이 true인 프레임에서 TouchHint.Visible true 0개, 터치로 돌아온 프레임부터 KeyHint.Visible false.
- **P-KEY0 조건**: UIScaler 고침(C4-10)이 들어간 뒤의 확인 Play, PC 창 788×675(기본 배율 0.9375), 새 Mock 프로필. Client에서 KeyHint(Visible, Size, AbsoluteSize), Face.Label(Text, TextFits, TextTruncate, AbsoluteSize, TextBounds), KeyCap(Size)·Key(Text, TextFits)를 읽기만 한다(TextTruncate를 바꾸지 않는다). 화면은 screen_capture로 본다.
- **P-KEY1 첫 안내(0~10초)**: KeyHint 보임, 라벨 '마우스 왼쪽 버튼을 꾹 누르세요', TextFits true, TextTruncate AtEnd, KeyHint ≤ 320, 캡 '좌클릭 꾹' TextFits true·폭 ≥ 44. 수치로도 본다: n = GetTextSize(같은 글, 14, GothamBold).X, s = KeyHint.AbsoluteSize.Y ÷ 28일 때 Label.TextBounds.X ≥ n × s − 1이고 Label.AbsoluteSize.X ≥ Label.TextBounds.X. 원인 (나) 가르기: Label.TextBounds.X ÷ n을 적는다(약 0.94면 TextBounds는 화면 픽셀, 약 1.0이면 dp). 둘째·셋째 안내에서도 같은 폭과 TextFits(창마다 줄지 않는다). 캡처에서 줄임표 없이 끝까지 보인다.
- **P-KEY2 말풍선**: 가판 앞이나 광석이 먼 곳에서 좌클릭 1초 → '광석에 가까이 가세요' TextFits true. 상인 앞 Sell 모드에서 좌클릭(또는 R2)을 1초 눌렀다 뗀다 → 말풍선 2초 동안과 그 뒤 판매 글 모두 TextFits true·줄임표 없음, 판매로 돌아온 뒤 KeyHint 폭이 말풍선 전 판매 폭과 같다(T18 G가 밟은 길).
- **P-KEY3 판매 모드**(상인 12스터드 안): QA fillBag로 BagValue가 한 자리인 경우와 가장 큰 경우 두 번. 1초 간격 5번 표본에서 KeyHint 폭이 같고 TextFits true, 캡처에서 '판매 +N'이 끝까지 보인다. 0.25초 간격 20번 표본의 Label.TextTruncate가 모두 AtEnd다(되돌리기 빠짐 감시). E로 판매한 뒤에도 TextFits true.
- **P-KEY4 UI 크기**: 설정 Row_UiScale의 Opt_0·Opt_1·Opt_2마다 설정을 닫은 뒤 안내 또는 판매 글에서 TextFits true, KeyHint ≤ 320. UIScaler 고침이 아직 안 들어갔으면 BLOCKED로 적는다.
- **P-KEY5 영어**: 새 Play에서 첫 창(0~10초) 안에 설정을 열어 en으로 바꾸고 닫거나(C4-04 뒤에는 모달 동안 창이 멈췄다가 이어진다), 둘째 창(약 30초) 전에 바꿔 둔다. 'Hold LMB' + 'Hold the left mouse button', 'Sell +N', 'Get closer to an ore'가 TextFits true, KeyHint ≤ 320. en 안내의 KeyHint 폭을 적는다(320에 닿으면 PM에게). 남은 창이 없으면 en 안내는 BLOCKED로 적고 말풍선·판매만 본다.
- **P-KEY6 회귀**: 안내가 세션 3번(0·30·60초 창, 10초씩)이고 첫 스윙에 숨는다. E 판매는 지금처럼(빈 가방 토스트·잠금). [SMT][Action] 경고·오류 0. 서버 Sell·MineStart·MineStop 건수 모양 그대로.
- **P-KEY7 넘기는 것**: 패드 캡('[X] 판매 +N', '[R2] R2를 꾹 누르세요')은 T18M에서 CEO 눈으로(도구가 입력 방식을 Gamepad로 못 바꾼다). 배율 1.25·1.5 이상(1080p, 창 높이 900)의 긴 영어 글은 T18M·T19.
- **P-SELL0 부팅**: Client 출력에 'ActionController Init 오류'·'Start 오류'·[SMT][Action] 경고 0. 상인 12스터드 안 + 가방이 있으면 KeyHint '판매 +N'(PC)·초록 판매 버튼(터치)이 전처럼 뜬다.
- **P-SELL1 거절 연타가 줄어드는지**(지연 0, 입력 도구 경로, Empty는 서버 신호가 없어 깨끗하다): QA clearBag → QA teleport (0, 3, −47)(상인 약 9스터드) 뒤 2초, 앞 단계의 QA 판매 거절에서 1초 넘게 기다린다. Client에서 LocalPlayer의 BagKg 속성을 1로 로컬 설정(시험 조작. 서버 가방은 0이라 서버가 Empty로 답한다)하고 Remotes.SellResult.OnClientEvent에 기록기(os.clock, ok, code)를 붙인다. 누르기 전 KeyHint가 판매 글인지(또는 UIState actionMode가 Sell인지) 본다. Server Q('state').remote의 handled.Sell·dropped.Sell을 읽고 user_keyboard_input으로 E를 약 0.5초 간격 8번 누른 뒤 다시 읽는다. 기대: handled.Sell 증가가 누른 시간(초) + 1 이하(보통 3, 키 간격이 흔들리면 2~4), dropped.Sell +0, REMOTE_RATELIMITED 0, 받은 SellResult는 모두 (false, Empty)이고 이웃한 도착 간격이 모두 1.0초 이상, 'Client가 받은 SellResult 수 == handled.Sell 증가량'(버린 Sell에는 응답이 없다). 끝에 BagKg를 0으로 되돌리고 Client 속성 == 서버 Q('state').bag.kg, 기록기를 끊는다.
- **P-SELL2 정상 판매 회귀**(지연 0): QA fillBag 뒤 같은 자리에서 E 10번 빠르게 → handled.Sell +1(OK), 영수증 1, dropped 0, 코인 + BagValue(묶음 G와 같다).
- **P-SELL3 잠금이 남지 않는지**: P-SELL1의 마지막 Empty에서 1초 넘게 지난 뒤 QA fillBag, E 한 번 → OK와 영수증.
- **P-SELL4 빈 가방 E 10번**(9.4의 줄 그대로): Sell 전송 0, toast.nothing_to_sell과 흔들기 3초에 1번.
- **P-SELL5(선택, W4-63의 지연 0.25 2회차에 덧붙임)**: 가득 찬 가방으로 상인 밖에서 상인 쪽으로 걸으며 E를 0.25초 간격으로 누른다. 기대: TooFar 응답 사이 간격 1초 이상, dropped.Sell 0, REMOTE_RATELIMITED 0, 서버 판매 한도 안에 든 뒤 약 1초 안에 OK. 정직한 15분 2회차의 Sell 드롭 0 그대로.
- **P-SELL6(선택, 폰 확인 Play 또는 T18M)**: 거절 직후 1초 안의 판매 버튼 탭은 보내지 않고 1초 뒤 탭은 보낸다.
- **P-SELL7(대조, 실패로 보지 않는다)**: A-02 원래 재현(Client에서 Remotes.Sell:FireServer()를 직접 0.5초 간격 8번)은 ActionController를 거치지 않으므로 고친 뒤에도 드롭이 그대로 난다. 서버 버킷과 SELL_RANGE 신호가 그대로라는 대조로만 쓴다.

#### 다른 작업·문서로 넘기는 것(이 절에서 고치지 않는다)

- **작업 D(C4-18, 디자인 문서)** `departments/design/docs/ui-ux-spec.md`: §3.7 표의 `break`·`break_one` 행(한 에셋 `rbxassetid://9118587493` 1.2초, 크기 0.3·0.45, 높이 1, 접속 때 미리 불러오기, 못 불러오면 `action_jump_land.mp3` 높이 0.9·같은 크기, 겹침은 풀 4·같은 키 60ms 그대로)과 머리 문장 '에셋 ID는 Client.Core.Sfx(T04)의 표 한 곳'을 '각 키를 등록하는 컨트롤러가 갖고, 이 에셋은 MiningFeedback 상수 한 곳'으로. §5.3.5 '언제'에 '터치 안내는 버튼이 채굴(Mine)일 때만, PC·패드 안내는 채굴·상점일 때만 보이고((가)면 모달·로딩 때만 멈춘다), 숨은 동안은 10초와 3번을 쓰지 않는다'. §4.4 표에 '가판 앞(Shop)' 행(터치: 힌트 숨김, PC·패드: 첫 안내 보임). C4-18이 같은 표의 '상인 근처 + 가방 있음' 행을 고치므로 한 번에 고친다. §5.6.1 '요청한 뒤 0.5초는 버튼을 잠근다' 뒤에 '거절 응답을 받으면 그때부터 1초 더 잠근다(W4-33)'. 까닭: 코드와 스펙이 어긋난다. W4-66의 문서 목록에 W4-33·W4-44·W4-48이 없어 PM이 C4-18에 더할지 정한다.
- **PM(hq 문서)**: 계획 4.4(415줄 `Sfx.register`의 opts에 `fallback: { id: string, volume: number?, pitch: number? }?` — Q-CA1 ①일 때), 4.7(822줄 사운드 행: rbxasset 임시음 + 예외 에셋 하나, MiningFeedback 상수), 부록 A-T16의 'Sell(0.5초 잠금, 인자 없음)'에 '거절 응답 뒤 1초'. 웨이브 3 결정 2.3의 6(T15-7 개정 문장), 2.3의 12 호출 표 Sell 줄(거절 뒤 1초), 2.4 S2C SellResult 받는 쪽에 ActionController, 2.5 Sfx 행(4c에서 CA가 C4-03 범위만 고쳤다), T16 절 4. 이월 문서 K3-04 절차(Client 직접 FireServer → P-SELL1 방법), K2-02 판단 자료('모달로 줄지 않는다'), 기준 문서 9.4 N1('터치 판매 모드에서는 힌트·맥동이 없다').
- **정보보안(security 레포)**: T15-7 개정 문장을 기준서·조건 표에 적는다. RT-57 v1.3의 정확한 글자 예외(Q-03 ①, 4c 뒤 확인 Play 전). Q-CA6이 (나)면 C4-S05의 '거절 응답(SellResult의 TooFar·Empty)'을 '거절 응답(ok가 true가 아닌 SellResult)'으로. C4-A04·C4-A05의 '한 번'을 '키마다 한 번'으로 읽는지 확인(Q-CA1). Q-05(게시 전 점검에 에셋 확인 한 줄).
- **PLAYPLAN(확인 Play 묶음)**: 위 P-MF·P-SND·P-HINT·P-KEY·P-SELL을 묶음에 나눠 넣는다. P-MF3·P-SELL5는 W4-63의 지연 0.25 정직한 15분 2회차와 같이, P-HINT1~3·P-HINT6은 폰 화면(CEO가 기기를 바꾼다), P-KEY4는 C4-10 뒤, P-SND6은 CEO 듣기, P-SND7은 허용 목록 비교가 끝난 뒤 맨 끝. QA triggerSell(거절) 바로 뒤 E·탭은 1초 넘게 기다린다.
- **CB(C4-08, HudController)**: 고칠 것은 없다. C4-06은 `sendSell` 안의 `HudController.noteSellRequest()` 호출(보낸 직후)을 그대로 둔다(C4-08의 판매 창이 기댄다). CB가 그 함수의 이름·뜻을 바꾸지 않는지만 맞춘다. C4-10(UIScaler)이 ActionController의 약한 표(`live`·`shakeToken`)를 그대로 두는 판단과 이 절은 부딪히지 않는다.

#### 참고 서명(권고안을 이 절의 코드 블록 글자 그대로 넣었을 때. 다르다고 실패가 아니다. 기준은 미러 = Studio 대조와 위 정적 점검이다)

| 파일 | 고치기 전(c26526e) | 고친 뒤(권고안) |
|---|---|---|
| MiningFeedback.luau | 40441 / 1102 / aad2d0e1 | 42820 / 1130 / af14b365 |
| ActionController.luau | 27597 / 833 / 83c63dc4 | 31629 / 889 / 47405cae |
| Sfx.luau | 3545 / 123 / ca6e97dd | 5987 / 177 / eab05e04 |
