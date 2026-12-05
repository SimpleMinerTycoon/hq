### 10.3 CC 상점·설정 쪽 고치기

이 절이 작업 CC(개발팀 클라이언트 상점·설정)의 구현 기준이다. 행 계획(`row-C4-12.json`, `row-C4-13.json`), 반박 검토(`crit-C4-12.json`, `crit-C4-13.json`), C4-11의 계획과 반박(`row-C4-11.json`, `crit-C4-11.json`)은 참고 자료이고, 이 절과 다르면 이 절이 이긴다. 날짜 2026-12-05, 대상 커밋 dev `c26526e`(미러 = Studio). 이 절을 쓰는 동안 Studio는 쓰지 않았고 Luau도 돌려 보지 못했다. 아래 기대값은 코드를 손으로 따라간 값과 같은 규칙을 옮긴 파이썬 모형(`pm9/c4/_intcc_sim12.py`, `_intcc_sim13.py`)의 값이다.

- **맡은 경로**: `StarterPlayer.StarterPlayerScripts.Client.Controllers.ShopController`(행 C4-12), `StarterPlayer.StarterPlayerScripts.Client.Controllers.SettingsController`(행 C4-13, 그리고 PM이 C4-11의 짝 줄 (A)를 고르면 행 C4-11b). 미러는 `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/` 아래 같은 이름이다. 이 둘 밖의 스크립트, UI 트리(StarterGui), 서버, Config, 문구 모듈은 읽기만 한다.
- **시작 서명**: 구현을 시작할 때 Studio(Edit) Source가 아래 표와 같은지 먼저 잰다. 다르면 고치지 말고 PM에게 묻는다.

| 스크립트 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|
| ShopController | 53953 | 1639 | 821695fe |
| SettingsController | 20252 | 676 | 674f7040 |

- **참고 서명(고친 뒤)**: 이 절의 Luau 조각을 글자 그대로(탭 들여쓰기, LF) 미러 사본에 넣어 잰 값이다(`pm9/c4/_intcc_apply.py`). 구현이 주석 글자를 다르게 써서 달라지는 것은 실패가 아니다. 기준은 '고친 Studio Source = 고친 미러'다.

| 스크립트 | 고친 행 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|---|
| ShopController | C4-12 | 54937 | 1645 | b10988aa |
| SettingsController | C4-13만 | 20810 | 680 | a8f0fac1 |
| SettingsController | C4-13과 C4-11b | 20997 | 681 | 32e70554 |

- **고치는 순서**: ① 두 스크립트의 Studio 서명을 위 표와 대조한다. ② 고치기 전 Source의 사본으로 아래 Edit 사례를 한 번 돌려 '고치기 전' 값을 적는다(실패해야 하는 사례가 실제로 실패하는지 본다). ③ ShopController: C4-12의 네 자리(71줄 선언 주석, `coinsNow`, `handleReply` 성공 갈래, `onModalChanged` 여는 갈래)를 한 번에 고친다. ④ SettingsController: C4-13의 두 함수(`userChange`, `onAttribute`)와 C4-11b의 `versionArgs` 한 줄을 한 번에 고친다(세 곳은 함수가 달라 서로 겹치지 않는다). ③과 ④는 파일이 달라 어느 쪽을 먼저 해도 된다. ⑤ 고친 Source의 새 사본으로 Edit 사례를 다시 돌린다. ⑥ 고친 스크립트마다 '길이 · 줄바꿈 수 · crc32'를 Studio와 미러에서 대조하고, RT-57 v1.2를 고친 두 스크립트 범위로만 돌린다(W4-29). ⑦ `ServerStorage.__SelfCheck_CC`와 shared 키가 남지 않았는지 다시 찾는다.
- **더해도 되는 새 이름**: 없음. 새 스크립트·ModuleScript·리모트·속성·문자열 키·Config 칸·인스턴스·에셋 주소는 0이다. 함수 안의 지역 이름만 생긴다: ShopController의 지역 표 `coinOverride`의 칸 `tierAttr`·`tier`, `handleReply` 성공 갈래의 지역 변수 `attr`. SettingsController는 새 이름이 0이다(줄을 옮기고 식 하나를 바꾼다).
- **공통으로 지킬 것**: 공개 함수와 밑줄 이음매의 이름·인자·반환(`ShopController.open`, `SettingsController.requestSet`, `_requestBuy`, `_onModalChanged`, `_renderTab`, `_refresh`, `_userChange`, `_onAttribute`, `_flush`, `_shown`, `_initValues` 등), 리모트 페이로드(`ShopBuy(kind, tier)` → `{ ok, code, tier?, coins? }`, `SettingsSet(key, value)`), 속성 이름과 뜻을 바꾸지 않는다. 서버로 가는 호출의 종류·횟수·간격을 늘리지 않는다(C4-S01. C4-13이 살리는 정당한 입력 1건은 늘어난 것으로 치지 않는다). 구매 잠금(`pending`, `lastReplyAt`, `BUY_GAP_SECONDS`), W4-24의 pcall 구조, `ShopBuy` 전송 줄, 설정 큐(디바운스·간격·로컬 버킷·`flush`의 전송 줄)는 한 글자도 바꾸지 않는다. 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 클라이언트에 `FireServer`·`InvokeServer` 줄, `isStudio` 이음매 읽기, `JumpHeight`·`JumpPower` 대입, `MoveTo`·`SetPrimaryPartCFrame`을 새로 만들지 않는다. 정보보안 조건은 C4-S01·S04·S06·S07·S10·S13이다(행별 판정: C4-12는 표시만, C4-13은 전송 고리 0 유지, C4-11b는 표시만).
- **이 절이 바꾸는 앞 문서의 읽는 법**(PM이 10장에 그대로 옮긴다):
  - 웨이브 3 결정 T17 (가) 5의 '성공하면 남은 코인을 응답의 `coins`로 바로 보여 준다'는 '코인 속성이 아직 구매 전 값이고 산 단계의 속성도 아직일 때만 응답 `coins`를 보여 준다. 속성이 먼저 왔으면 속성(목표 보상 포함)을 보인다'로 좁힌다(W4-57). UI 스펙 5.7.6의 '즉시 반영'은 그대로 지켜진다.
  - T17 (가) 15의 '서버 속성이 바뀌면 그 값으로 다시 맞춘다'는 '보낸 값이 없을 때나 보낸 값의 메아리가 왔을 때 맞춘다. 더 새 값이 가는 중이면 앞선 값의 늦은 메아리로는 되돌리지 않는다'로 읽는다(C4-13, PM 질문 3).
  - T17 (가) 16의 '마지막으로 보낸(또는 처음 받은) 값과 같으면 보내지 않는다'에서 '처음 받은 값'은 4a(VT17-1) 뒤 '받은 모든 서버 값'으로 넓어져 있었다. C4-13 뒤에는 '가는 중인 값이 없을 때 받은 서버 값'으로 다시 좁아진다. 4a가 `flush`의 else 가지에 단 주석('서버 값에 맞춘다')은 글자를 바꾸지 않고 '대기 값을 뺀 표시 값(가는 중인 값 또는 서버 값)에 맞춘다'로 읽는다.
  - T17 (가) 20과 W3-43의 '비면 studio'는 '비었거나 0과 하이픈뿐이면 studio'로 읽는다(C4-11과 C4-11b. Studio Play의 Client JobId는 0으로만 된 GUID다).

#### CC Edit 점검 틀 (세 행 공통)

- 웨이브 3 결정 2.6과 계획 8장 (5)·(9)·(10)대로 한다. 한 번의 `execute_luau`(Edit)에는 한 스크립트의 사례만 넣고 30초 안에 끝낸다. 사본 폴더는 `ServerStorage.__SelfCheck_CC` 하나이고 호출 끝에 지운다(사례 코드는 `pcall`로 감싸 오류가 나도 지운다). 사본의 `Init`·`Start`는 부르지 않는다. 실제 `Sfx.play`, 실제 플레이어, 실제 PlayerGui를 쓰지 않는다. 돌려주는 값은 ASCII(사례 id, true/false, 숫자)뿐이다. Source 글자를 돌려주지 않는다.
- 진짜 공유 모듈을 쓰지 않도록 `ReplicatedStorage.Shared`를 통째로 복제해 `_deps.sharedRoot`로 넣는다. `UIState`는 사본 `Client.Core`의 것을 쓴다(사본 컨트롤러가 `script.Parent.Parent.Core`로 같은 사본을 찾는다). 사본 `UIState`가 `locale`을 처음 정할 때 진짜 `Shared.Strings`를 pcall로 한 번 읽는 것은 지금 코드의 동작이라 받아들인다.
- 두 행의 사례를 한 호출에 섞지 않는다(사본 `UIState`의 모듈 상태가 사례 사이에 남는다). 가짜 시계는 멈춰 두고, 양보가 필요한 사례(E3·E3b)는 진짜 `task.wait`만 쓴다(가짜 wait와 섞지 않는다, 8장 (9)(c)).

```lua
-- [안내] CC Edit 점검 틀의 공통 부분. TARGET 만 바꿔 쓴다. 사례 부분은 아래 행마다 있다.
local SS, RS, SP, SG = game:GetService("ServerStorage"), game:GetService("ReplicatedStorage"), game:GetService("StarterPlayer"), game:GetService("StarterGui")
local TARGET = "ShopController" -- SettingsController 사례면 "SettingsController"
local prev = SS:FindFirstChild("__SelfCheck_CC")
if prev then
	prev:Destroy()
end
local root = Instance.new("Folder")
root.Name = "__SelfCheck_CC"
local client = Instance.new("Folder")
client.Name = "Client"
client.Parent = root
SP.StarterPlayerScripts.Client.Core:Clone().Parent = client -- UIState·NetClient·Sfx·Platform 사본
local ctrls = Instance.new("Folder")
ctrls.Name = "Controllers"
ctrls.Parent = client
local src = SP.StarterPlayerScripts.Client.Controllers:FindFirstChild(TARGET):Clone()
src.Parent = ctrls
local shared = RS.Shared:Clone() -- Names·Config·Strings·Format·UI 사본(_deps.sharedRoot)
shared.Parent = root
root.Parent = SS
local function req(m)
	local done, res = false, nil
	task.spawn(function()
		local ok, r = pcall(require, m)
		res = if ok then r else nil
		done = true
	end)
	local t0 = os.clock()
	while not done do
		if os.clock() - t0 > 5 then
			root:Destroy()
			error("watchdog: require")
		end
		task.wait()
	end
	if res == nil then
		root:Destroy()
		error("require failed")
	end
	return res
end
local UIState = req(client.Core.UIState)
local M = req(src)
-- 사례(pcall 로 감싼다) → root:Destroy() → 'E1|true|...;E2|...' 모양의 ASCII 문자열을 돌려준다
```

#### C4-12 상점을 연 채 사면 머리 코인이 목표 보상만큼 모자라게 남는 것과 다시 열 때 남는 옛 값 (근거: W4-57, W4-27 ③, W4-66 ③, 결함 H-01, VFB-3)

- **원인**(코드에서 확인했다. 보고 H-01의 짐작과 같고, ⑤는 보고에 없던 틈이다):
  - ① 서버 `ShopService.process`는 양보 없는 한 처리 안에서 `EconomyService.spend`(속성 `Coins` = 구매 전 − 가격) → `applyChange` 끝의 `publish`(속성 `PickaxeTier` 또는 `BagTier` = 새 단계) → `TutorialService.notify(player, "buy")` → `run` → `runLocked` → `cascade` → `EconomyService.add`(속성 `Coins` = 구매 전 − 가격 + 보상) → `TutorialStep` 등의 순서로 쓴 뒤 `{ ok = true, code, tier = newTier, coins = spent.balance }`를 돌려준다. 응답 `coins`는 '차감 직후, 보상 전' 잔액이다.
  - ② 클라이언트 `handleReply` 성공 갈래는 `coinOverride = { value = result.coins, base = attrNumber(Coins) }`로 base를 '응답을 처리하는 순간의 속성'으로 잡는다. 속성이 응답보다 먼저 와 있으면 base = 보상까지 오른 값, value = 보상 전 값이 된다.
  - ③ `coinsNow`는 속성 == base인 동안 value를 돌려준다. 그 뒤 코인 속성은 더 바뀌지 않으므로 머리 코인(`paintHeader`)뿐 아니라 카드 상태(`syncCards`의 Next·NextShort), HintLine(`paintHint`), 기본 탭 판단(`applyOpen`)도 보상만큼 모자란 값으로 계산된다. T18 H의 세 번(머리 20·5·0 = 속성 30·20·20 − 보상 10·15·20)이 '속성이 응답보다 먼저 왔다'와 맞는다. 닫으면 닫는 갈래(4a VT17-6)가 지워서 다시 열면 맞는다.
  - ④ VFB-3: 구매 대기 중에 닫으면 닫을 때의 지우기가 응답보다 먼저 돌고, 뒤늦게 처리된 응답이 `handleReply`에서 덮어쓰기를 다시 만든다(`handleReply`는 열림 여부와 상관없이 만들고, 여는 갈래는 지우지 않는다). 다시 열 때 속성 == base이면 그 낡은 값이 나온다.
  - ⑤ 가격과 그 구매로 끝나는 목표 보상의 합이 같으면(지금 9단계 표에서 곡괭이 2단계 가격 25 = `buy_pick2` 15 + `one_hit` 10, `Stats.OneHits`가 미리 1 이상일 때) 코인 속성이 구매 전 값으로 돌아온다. 그러면 '코인 속성이 구매 전 값과 같은가'만으로는 구매가 속성에 닿았는지 모른다. 한 처리 안의 코인 세 번 쓰기가 클라이언트에 마지막 값 하나로 오면 코인 변경 신호도 없다(Roblox가 합쳐 보내는지 따로 보내는지는 확인하지 못했다. P4로 본다). 구매가 성공하면 단계 속성은 늘 바뀌므로(값이 바뀔 때 `publish`가 쓴다) 단계 속성이 '구매가 속성에 닿았다'는 표지다.
- **자리**: ShopController의 네 곳이다. 71줄 `coinOverride` 선언 주석, `coinsNow`(247~256줄), `handleReply` 성공 갈래(1312~1320줄), `onModalChanged`의 `new == "Shop"` 갈래(1201~1213줄). 줄 번호는 `c26526e` 기준이라 함수 이름으로 찾는다. `_requestBuy`(`coinsBefore = coinsNow()` 자리, 전송 줄, `pending = nil`과 `lastReplyAt` 순서, W4-24의 pcall), `_buyPlan`, NoCoins 부족액 계산, `Start`의 속성 연결, `_reset`, 공개 함수는 바꾸지 않는다. `Start`는 이미 `Coins`·`PickaxeTier`·`BagTier`가 바뀔 때 `scheduleRefresh`를 부르므로 고칠 필요가 없다(다시 그릴 때 `coinsNow`가 버린다).
- **바꿀 내용**(앞 → 뒤): (가) 응답을 처리할 때 코인 속성이 구매 전 값(`coinsBefore`)과 같을 때만 덮어쓰기를 만들고, 다르면 만들지 않고 남아 있던 값도 지운다(W4-57 앞 절). (나) `coinsNow`는 코인 속성이 base와 다르거나 산 단계의 속성이 이미 그 단계 이상이면 바로 버린다(W4-57 뒤 절과 ⑤의 틈. 단계 속성 조건은 W4-57 문장에 없는 덧붙임이라 PM 질문 1로 확인한다). (다) 상점을 열 때도 지운다(VFB-3). 덮어쓰기 표에는 탭 표 대신 속성 이름 문자열 `tierAttr`를 넣는다. `attrNumber`가 pcall로 감싸 이름이 nil이어도 기본값 1을 내므로, pcall 밖의 `refresh`·`applyOpen`이 부르는 `coinsNow`에서 오류가 날 길이 없다.

```lua
-- [안내, Source에 넣지 않는다] (1) 71줄: 선언 주석만 바꾼다
-- 앞: local coinOverride = nil -- { value, base }
local coinOverride = nil -- { value, base, tierAttr, tier }: 구매 응답의 남은 코인(임시 표시값). 구매가 속성에 닿기 전까지만 쓴다(W4-57)

-- [안내, Source에 넣지 않는다] (2) coinsNow 전체. 앞과 다른 곳은 조건 한 줄(앞: 'if attr == coinOverride.base then')과 그 위 주석 두 줄이다
local function coinsNow()
	local attr = attrNumber(L().Names.Attr.Coins, 0)
	if coinOverride ~= nil then
		-- 코인 속성이 바뀌었거나 산 단계의 속성이 이미 왔으면 구매가 속성에 닿은 것이다: 바로 버린다(W4-57).
		-- 가격과 목표 보상이 같아 코인 속성이 구매 전 값으로 돌아온 경우도 단계 속성으로 알아챈다
		if attr == coinOverride.base and attrNumber(coinOverride.tierAttr, 1) < coinOverride.tier then
			return coinOverride.value
		end
		coinOverride = nil
	end
	return attr
end

-- [안내, Source에 넣지 않는다] (3) handleReply 성공 갈래. 바뀌는 곳은 'if result.coins ~= nil then' 안쪽뿐이다
-- 앞: coinOverride = { value = result.coins, base = attrNumber(lib.Names.Attr.Coins, 0) }
	if result.ok then
		lastOk[tab.kind] = math.max(lastOk[tab.kind] or 0, result.tier or tier)
		if result.coins ~= nil then
			-- 코인 속성이 아직 구매 전 값일 때만 응답의 남은 코인을 잠깐 보여 준다. 이미 달라졌으면 속성이 응답과 같거나
			-- 더 새 값(목표 보상 포함)이라 만들지 않고 남아 있던 값도 지운다(H-01, W4-57)
			local attr = attrNumber(lib.Names.Attr.Coins, 0)
			coinOverride = if attr == coinsBefore then { value = result.coins, base = attr, tierAttr = lib.Names.Attr[tab.attr], tier = result.tier or tier } else nil
		end
		theSfx().play("ui_buy")
		toast("success", "toast.buy_ok", { name = itemName(tab, tier) })
		return "ok"
	end

-- [안내, Source에 넣지 않는다] (4) onModalChanged 전체. 여는 갈래의 첫 줄 하나만 더한다. 닫는 갈래(VT17-6)는 글자 그대로다
local function onModalChanged(new, old)
	if new == "Shop" then
		coinOverride = nil -- 열 때도 버린다: 닫힌 뒤에 처리된 구매 응답이 만든 값이 다시 연 화면에 남지 않게(VFB-3)
		local opts = openOpts
		openOpts = nil
		applyOpen(opts)
	elseif old == "Shop" then
		coinOverride = nil -- 닫으면 응답이 알려 준 남은 코인(임시 표시값)을 버린다. 닫힌 사이 속성이 같은 값으로 돌아와도 옛 값이 남지 않게(VT17-6)
		if scrollTween ~= nil then
			scrollTween:Cancel()
			scrollTween = nil
		end
	end
end
```

- **Edit 확인 사례**: 위 공통 틀(TARGET = "ShopController")에 아래 준비를 붙인다. 사례마다 `setup`으로 새로 시작한다. 머리 코인은 `M._ui().coinAmount.Text`로 읽는다.

```lua
-- [안내] ShopController 사례 준비. StarterGui.Shop 은 이 호출에서 한 번만 Clone 한다(작업 D 가 같은 시간에 템플릿 속성을 고칠 수 있다)
local shopMaster = SG:FindFirstChild("Shop"):Clone()
local attrs, calls, invokeImpl, t, pg = {}, 0, nil, 0, nil
local function setup(a, tabId)
	M._reset()
	if pg ~= nil then
		pg:Destroy()
	end
	pg = Instance.new("Folder")
	pg.Name = "PlayerGui"
	pg.Parent = root
	shopMaster:Clone().Parent = pg -- 사례마다 새 Shop 사본(앞 사례의 연결이 붙은 화면을 다시 묶지 않는다)
	attrs, calls, t = a, 0, 0
	M._deps = {
		player = { GetAttribute = function(_, k) return attrs[k] end },
		playerGui = pg,
		sharedRoot = shared,
		net = {
			invoke = function(name, kind, tier)
				calls += 1
				return invokeImpl(name, kind, tier)
			end,
			fire = function() end,
		},
		sfx = { play = function() end, register = function() return true end },
		peers = {},
		clock = function() return t end,
		noTween = true,
		noSchedule = true,
	}
	assert(M._bind(pg), "bind")
	UIState.set("locale", "ko")
	UIState.set("lowFx", false)
	UIState.set("modal", "Shop")
	M._renderTab(tabId, false)
end
local function head()
	return M._ui().coinAmount.Text
end
local function closeShop()
	UIState.set("modal", nil)
	M._onModalChanged(nil, "Shop")
end
local function reopenShop()
	UIState.set("modal", "Shop")
	M._onModalChanged("Shop", nil)
end
```

표의 '기본 속성'은 `{ Coins = <값>, BagTier = 1, PickaxeTier = 1, MaxZone = 1, TutorialStep = 4 }`이다(다르면 칸에 적었다). '가짜 invoke'는 `invokeImpl`이고 끝에 응답 표를 돌려준다. 성공 응답은 `{ ok = true, code = "OK", tier = 2, coins = <값> }`이다.

| 번호 | 준비와 순서 | 고치기 전 | 고친 뒤 | 가르는 것 |
|---|---|---|---|---|
| E1 | 기본 속성 Coins 35, 가방 탭. 가짜 invoke: `attrs.Coins = 20` → `attrs.BagTier = 2` → `attrs.Coins = 30` 뒤 성공 응답 coins 20. `M._requestBuy("bag", 2)` | 반환 "ok", invoke 1번, 머리 "20" | 반환 "ok", invoke 1번, 머리 "30" | H-01 본 사례(속성이 응답보다 먼저) |
| E1b | E1과 같되 가짜 invoke는 `attrs.Coins = 20` → `attrs.Coins = 30`만 한다(BagTier 1 그대로) | 머리 "20" | 머리 "30" | `handleReply`의 구매 전 값 비교만 따로 본다(단계 조건만 있으면 "20") |
| E1c | E1에 이어서: `M._cards()[3].spec.state`와 `M._ui().hintLine.Text`에 "50"이 있는지(plain find) → `M._renderTab("pickaxe", false)` → `M._cards()[2].spec.state` | "NextShort", 힌트에 "60"(50 없음), 곡괭이 2단계 "NextShort" | "NextShort", 힌트에 "50", 곡괭이 2단계 "Next" | `coinsNow`를 쓰는 카드 상태와 HintLine. 문구는 언어마다 달라 숫자로만 본다 |
| E2 | 속성 `{ Coins = 40, PickaxeTier = 1, BagTier = 2, MaxZone = 1, TutorialStep = 5 }`, 곡괭이 탭. 가짜 invoke: `attrs.Coins = 15` → `attrs.PickaxeTier = 2` → `attrs.Coins = 40` 뒤 성공 응답 coins 15. `M._requestBuy("pickaxe", 2)` | 머리 "15" | 머리 "40" | 가격 = 보상(⑤), 속성이 먼저. 단계 속성 조건이 있어야 통과 |
| E2b | E2의 속성, 가짜 invoke는 속성을 안 바꾸고 성공 응답 coins 15 → 머리를 읽는다 → `attrs.PickaxeTier = 2`만 바꾼다(Coins 40 그대로) → `M._refresh()` | "15" 뒤 "15" | "15" 뒤 "40" | 가격 = 보상, 응답이 먼저. 코인 변경 신호 없이 단계 속성으로 푼다 |
| E3 | 기본 속성 Coins 80. 가짜 invoke: `task.wait(0.2)` 뒤 성공 응답 coins 65(속성 안 바꿈). `task.spawn`으로 `M._requestBuy("bag", 2)`(끝나면 done = true) → `task.wait(0.05)` → `closeShop()` → done을 os.clock 3초 상한으로 기다림 → `attrs.Coins = 65` → `attrs.Coins = 80` → `reopenShop()` | 머리 "65" | 머리 "80" | 여는 갈래의 지우기(VFB-3). BagTier는 1로 두어 단계 조건이 아니라 이 한 줄을 본다 |
| E3b | 기본 속성 Coins 35. 가짜 invoke: `task.wait(0.2)` 뒤 `attrs.Coins = 20` → `attrs.BagTier = 2` → `attrs.Coins = 30`, 성공 응답 coins 20. E3과 같은 순서로 닫고 기다린 뒤 `reopenShop()`(속성은 더 안 바꿈) | 머리 "20" | 머리 "30" | VFB-3의 실제 모양(속성이 먼저 오고 응답은 닫힌 뒤 처리됨) |
| E4 | 기본 속성 Coins 35. 가짜 invoke는 속성을 안 바꾸고 성공 응답 coins 20 → 머리 → `attrs.Coins = 30` → `M._refresh()` | "20" 뒤 "30" | "20" 뒤 "30" | 회귀: 속성이 늦으면 응답 coins를 바로 보인다(덮어쓰기의 원래 목적, T17 (가) 5) |
| E4b | E4와 같되 응답 뒤 `attrs.BagTier = 2`만 바꾸고 `M._refresh()` | "20" 뒤 "20" | "20" 뒤 "35" | 바뀌는 동작의 기록(실패로 치지 않는다): 단계 속성이 코인보다 먼저 오면 코인 속성이 올 때까지 구매 전 코인이 보인다 |
| E5 | 기본 속성 Coins 80. 가짜 invoke는 속성을 안 바꾸고 성공 응답 coins 65 → 머리 → `closeShop()` → `attrs.Coins = 65` → `attrs.Coins = 80` → `reopenShop()` | "65" 뒤 "80" | "65" 뒤 "80" | 회귀: 4a VT17-6 사례 그대로 |
| E6 | 기본 속성 Coins 10. 가짜 invoke는 `{ ok = false, code = "NoCoins" }`. `M._requestBuy("bag", 2)` → `t = t + 0.6` → `M._requestBuy("bag", 2)` | 첫 반환 "NoCoins", 머리 "10", 둘째 뒤 invoke 2번 | 같다 | 회귀: 실패 응답과 구매 잠금 풀림(W4-24 구조 그대로) |

정적 대조(Source를 plain find로 센다. 반복에 os.clock 상한을 둔다):

| 확인 | 고치기 전 | 고친 뒤 |
|---|---|---|
| 'coinOverride = nil' 개수(선언 줄 포함) | 4 | 5 |
| 'base = attrNumber(' 개수 | 1 | 0 |
| 'tierAttr' 개수(주석 포함) | 0 | 3 |
| 'coinOverride = if attr == coinsBefore then {' 개수 | 0 | 1 |
| 'theNet().invoke(' 개수 | 1 | 1 |
| 'pending = nil' 개수 | 3 | 3 |
| 'lastReplyAt = clock()' 개수 | 1 | 1 |
| 'FireServer'·'InvokeServer'·'TX' 개수 | 0 | 0 |
| `git -C departments/dev diff c26526e` 의 바뀐 곳 | 없음 | 위 네 자리와 그 주석뿐 |
| RT-57 v1.2(ShopController 범위) | FAIL 0, 목록 0 | FAIL 0, 목록 0 |

- **확인 Play로 넘길 것**:
  - **P1 W4-57 검수(지연 0, PC, 막는 조건).** 새 Mock 프로필에서 QA `tutorialSet { stepIndex = 4 }` → QA `grantCoins { amount = 35 }`(보유 최고치 60 미만이라 4단계가 건너뛰어지지 않는다, W4-32). B로 상점을 연다(목표가 가방 탭을 먼저 연다). 구매 단추는 `user_mouse_input`의 instance_path `LocalPlayer.PlayerGui.Shop.Canvas.Panel.Face.CardScroller.Card_<단계>.Face.Action.BuyButton`으로, 탭은 `...Face.TabRail.Tab_Pickaxe`·`Tab_Bag`으로 누른다. 상점을 연 채 세 번 산다: ① 가방 탭 Card_2(천 가방, 15 → 보상 10) ② 곡괭이 탭 Card_2(돌 곡괭이, 25 → 보상 15) ③ 상점을 닫고 QA `tutorialSet { stepIndex = 7 }`(또는 곡괭이 2단계로 돌 하나를 한 방에 깨서 6단계를 끝낸다) → QA `grantCoins`로 80을 맞춘다(보유 최고치 160 미만) → 다시 열어 가방 탭 Card_3(가죽 가방, 80 → 보상 20). 누를 때마다 누른 뒤 1.5초와 3초에 Client에서 `PlayerGui.Shop.Canvas.Panel.Face.Header.CoinMini.Face.Amount.Text`, `LocalPlayer:GetAttribute("Coins")`, `PlayerGui.Hud.Canvas.StatusBlock.CoinPill.Face.Amount.Text`를 읽는다(HUD는 올라갈 때 최대 1.0초 동안 세어 올라간다). 기대: 두 시각 모두 세 값이 같다(30, 20, 20. T18 H의 머리 20·5·0이 사라진다). ①을 산 뒤 가방 탭 HintLine에 '50'이 있고, 곡괭이 탭 Card_2는 '다음!'(Next) 상태다.
  - **P2 회귀(P1과 같은 Play).** 출력에 '[SMT][Shop] 구매 대기 표시 오류'·'응답 처리 오류'·'구매 뒤 표시 오류' 0줄. 구매 뒤 닫았다 다시 열면 머리 = 속성. P1의 ①을 사고 3초 읽기를 마친 뒤, ②로 가기 전에 가방 탭 Card_3(30코인에서 가죽 가방, 모자란 카드)을 한 번 누른다: 전처럼 부족액(50) 토스트와 ui_deny, 서버 `ShopBuy` 1건(NoCoins), 신호 0. ②는 구매 단추를 빠르게 4번 누른다: 서버 `Q("state").remote.handled.ShopBuy` +1(같은 카드는 산 뒤 '현재 + 1'이 아니라 다시 나가지 않는다). 끝에 `state.sec.totals`의 `BUY_ORDER`·`BUY_INVALID`·`HANDLER_ERROR` +0, `remote.dropped` +0.
  - **P3 VFB-3(지연 0.25 회차에 붙인다. 되는 만큼만 하고 막는 조건이 아니다, PM 질문 2).** 지연은 PM이 Edit에서 넣고 끝에 0으로 되돌려 읽는다(W4-63). 새 Mock 프로필, QA `tutorialSet { stepIndex = 4 }`, `grantCoins`로 35~59코인. 상점을 열고 가방 탭 Card_2 구매 단추를 누른 직후 B로 닫고, 1초 뒤 B로 다시 연다. 닫기 전에 '구매 완료!' 스탬프나 구매 토스트가 보였으면 닫기가 응답보다 늦은 것이니 '못 봄'으로 적고 Edit E3·E3b로 갈음한다. 기대: 머리 = 속성 = HUD. 같은 회차에서 상점을 연 채 곡괭이 2단계를 한 번 더 사서 P1과 같은 세 값 일치를 본다. 같은 회차에서 K4-08의 '대기 중 다른 탭 단추 잠금'(W4-65)도 볼 수 있다(고친 것은 아니다).
  - **P4 가격 = 보상(선택, 지연 0, 약 3분. PM 질문 1의 실제 근거).** 새 Mock 프로필에서 QA `tutorialSet { stepIndex = 4 }` → `grantCoins { amount = 40 }`(최고치 60 미만) → QA `setTier { kind = "Pickaxe", tier = 2 }` → 돌 하나를 한 방에 깬다(`QA teleport { pos = { 30, 1, -50.1 } }` 뒤 1.2~1.5초 서 있다가 `ButtonR2`를 450ms 눌렀다 뗀다. T18 묶음 D의 방법) → `setTier { kind = "Pickaxe", tier = 1 }` → 상점을 열고 천 가방(코인 40 → 35, 5단계) → 곡괭이 탭에서 돌 곡괭이(25를 내고 보상 15 + 10을 받아 35로 돌아온다). 기대: 머리 = 속성 = HUD = 35(고치기 전 코드면 속성이 응답보다 먼저 올 때 머리가 10에 남는다). 첫 Client 호출에서 `LocalPlayer`의 `Coins`·`PickaxeTier` 변경 신호를 세는 기록기를 shared 표에 걸어 두면(호출 사이에 연결이 남는지 먼저 본다) 한 프레임의 코인 세 번 쓰기가 따로 오는지 하나로 오는지, 단계가 코인보다 먼저 오는 일이 있는지 알 수 있다. 끝에 기록기를 끊고 shared 키를 지운다.
- **지킬 것**:
  - 주 경로 '구매 성공 뒤 남은 코인을 바로 보임'(T17 (가) 5, UI 스펙 5.7.6): 속성이 먼저 와 있으면 속성(보상 포함)을, 늦게 오면 전처럼 응답 `coins`를 보인다. 지키는 확인: E1, E4, P1.
  - 구매 잠금과 전송: `_requestBuy`는 한 글자도 바뀌지 않는다. 서버로 가는 `ShopBuy`의 종류·인자·횟수 그대로, 응답·덮어쓰기 값을 서버로 되돌려 보내는 길 0(C4-S01·S06). 구매 가능 판정은 `_buyPlan`과 서버 응답이 정한다(NextShort 카드도 전처럼 보내고 서버가 NoCoins로 답한다). 지키는 확인: E6, 정적 대조, P2.
  - 바뀌는 드문 경우(받아들인다): 단계 속성이 코인 속성보다 먼저 오면 코인 속성이 올 때까지 구매 전 코인이 잠깐 보인다(E4b. 서버는 코인을 먼저 쓴다). 구매 대기 중에 닫았다 속성이 오기 전에 다시 열면 구매 전 코인이 잠깐 보이고 속성이 오면 맞춰진다. 앞 구매의 덮어쓰기가 살아 있는 채 다음 구매를 누르면 새 덮어쓰기를 만들지 않고 속성이 올 때까지 속성을 보인다(NoCoins 부족액 계산은 지금과 같다).
  - `coinOverride`를 만드는 곳은 `handleReply` 한 곳뿐이다. 앞으로 다른 곳에서 만들면 네 칸(`value`, `base`, `tierAttr`, `tier`)을 다 넣는다(선언 주석에 적었다).

#### C4-13 설정 메아리가 1초 넘게 늦으면 다시 누른 값이 버려지는 것 (근거: W4-27 ②, W4-66 ②, VFB-2)

- **원인**(코드에서 확인했다. ①~③은 4a 완결성 점검의 VFB-2와 같고, ④·⑤는 보고에 없던 것이다):
  - ① 큐(`_newQueue`)의 `sent[key]`는 '마지막으로 보낸(또는 처음 받은) 값'이다. `poll`은 기한이 된 대기 값이 `sent[key]`와 같으면 보내지 않고 지운다(`if self.sent[key] == p.value then self.pending[key] = nil`).
  - ② 4a(VT17-1)가 `onAttribute`에 넣은 `queue:baseline(key, value)`는 조건 없이 돌아 `sent[key]`를 서버 속성 값으로 덮는다. 원래 목적은 Init 뒤 늦게 온 첫 속성인데, 내가 보낸 값의 메아리에도 똑같이 돈다.
  - ③ 같은 키를 A → B로 두 번 보낸 뒤(같은 키 두 전송 사이는 디바운스 1초 이상) A의 메아리가 B를 보낸 뒤에 오면 `sent`가 A로 되감긴다. 그 사이 다시 A를 누르면 `poll`이 'A는 이미 보냈다'로 보고 버리고, 서버는 B로 끝난다(마지막 입력이 버려짐). 메아리가 1초 넘게 늦을 때만 생긴다. T18에서는 속성이 보낸 뒤 약 0.05초(지연 0), 왕복 약 0.55초(지연 0.25)에 와서 보이지 않았다.
  - ④ `userChange`가 `awaiting[key] = nil`로 '보냈지만 아직 안 돌아온 값'을 지운다. 다시 누른 입력이 `awaiting`을 지운 뒤에 옛 메아리가 오므로 'awaiting이 비었을 때만 baseline' 조건 하나로는 못 막는다. 두 곳을 같이 고쳐야 한다(한쪽만 고치면 E1이 그대로 실패한다).
  - ⑤ 같은 뿌리의 표시 문제(웨이브 3부터): `onAttribute`가 어떤 메아리에서든 `awaiting`을 지워, 늦은 옛 메아리가 오면 줄과 UIState 네 값(`lowFx`·`guideOn`·`userScale`·`locale`)이 옛 값으로 잠깐 돌아간다(E2). 가는 중인 값으로 되돌린 입력이 `flush`에서 버려지면 `awaiting`이 이미 지워져 서버의 옛 값이 보인다(E3).
  - 서버 `SettingsService.set`은 받은 값을 쓰고 값이 바뀔 때만 속성을 쓴다(`publish`). 이 컨트롤러는 `DataLoaded` 뒤에만 `Init`·`Start`한다.
- **자리**: SettingsController의 `userChange`(464~479줄), `onAttribute`(489~503줄). `_newQueue`·`flush`(else 가지의 4a 주석 포함)·`scheduleFlush`·`requestSet`·`_initValues`·`Start`·상수·공개 함수는 바꾸지 않는다.
- **바꿀 내용**(앞 → 뒤): ① `userChange`에서 `awaiting[key] = nil` 한 줄을 지우고 머리 주석 한 줄을 더한다(대기 값이 표시에서 앞서므로 누른 직후의 표시는 같다). ② `onAttribute`에서 `queue:baseline`과 `awaiting[key] = nil`을 `if awaiting[key] == nil or awaiting[key] == value then ... end` 안으로 옮긴다. inRange 검사(맨 앞), `server[key] = value`, `applyDerived()`, `renderRow(key)`는 그대로다. 뜻: 보낸 값이 없거나(접속·늦은 첫 값, VT17-1) 보낸 값이 돌아왔을 때만 서버 값을 '이미 보낸 값'으로 맞추고 기다림을 푼다. 다른 값이면 앞서 보낸 값의 늦은 메아리이므로 `server[key]`만 고치고 `sent`·`awaiting`은 그대로 둔다. 고친 뒤에는 '`awaiting`에 값이 있으면 그 값 = `sent`'가 늘 성립해 표시와 전송 판정이 어긋나지 않는다. 버린 방법: 'awaiting이 nil일 때만 baseline' 하나만 하면 ④ 때문에 E1이 실패한다. 가는 중인 값의 목록을 새로 두면 새 이름이 생긴다. '한 번이라도 보냈으면 baseline 안 함'은 키를 가리지 않아 거칠고 ⑤를 못 고친다.

```lua
-- [안내, Source에 넣지 않는다] 바꿀 자리 1 userChange: 주석 '-- 사용자가 값을 바꿨다'부터 'Controller._userChange = userChange'까지를 아래로 바꾼다.
-- [안내, Source에 넣지 않는다] 앞과 다른 곳: 'awaiting[key] = nil' 한 줄을 지우고 둘째 주석 줄을 더한다. 나머지 줄은 글자 그대로다.
-- 사용자가 값을 바꿨다: 바로 표시와 UIState 에 반영하고 큐에 넣는다.
--   awaiting 은 여기서 지우지 않는다(앞서 보낸 값의 메아리를 아직 기다리는 중일 수 있다. 같은 값의 메아리가 오면 onAttribute 가 지운다, VFB-2).
local function userChange(key, value)
	if queue == nil then
		return false
	end
	local ok = queue:request(key, value, clock())
	if not ok then
		return false
	end
	applyDerived()
	renderRow(key)
	scheduleFlush()
	return true
end
Controller._userChange = userChange

-- [안내, Source에 넣지 않는다] 바꿀 자리 2 onAttribute: 'local function onAttribute(key)'부터 'Controller._onAttribute = onAttribute'까지를 아래로 바꾼다.
-- [안내, Source에 넣지 않는다] 앞과 다른 곳: baseline 호출과 'awaiting[key] = nil'을 조건 안으로 옮기고 그 위에 주석 두 줄을 더한다. baseline 줄의 주석은 글자 그대로다.
local function onAttribute(key)
	local value = readAttr(key)
	if not inRange(key, value) then
		return
	end
	server[key] = value
	-- 보낸 값이 없거나(awaiting 이 nil) 보낸 값이 돌아왔을 때만 맞춘다. 다른 값이면 앞서 보낸 값의 늦은 메아리이고 더 새 값이
	-- 아직 가는 중이다: sent 와 awaiting 을 그대로 두어 다시 누른 값이 버려지거나 표시가 옛 값으로 튀지 않게 한다(VFB-2)
	if awaiting[key] == nil or awaiting[key] == value then
		awaiting[key] = nil
		if queue ~= nil then
			queue:baseline(key, value) -- 서버가 알려 준 값을 '이미 보낸 값'으로 맞춘다(전송은 예약하지 않는다. Init 뒤 늦게 온 속성이 처음 값을 옛 기본값으로 남기지 않게, VT17-1)
		end
	end
	applyDerived()
	renderRow(key)
end
Controller._onAttribute = onAttribute
```

- **Edit 확인 사례**: 위 공통 틀(TARGET = "SettingsController")에 아래 준비를 붙인다. `_bind`는 부르지 않는다(`rows`가 비어 `renderRow`는 그냥 돌아온다). 시각은 due와 0.05초 넘게 떨어뜨렸다(부동소수점 경계를 피한다).

```lua
-- [안내] SettingsController 사례 준비
local Names = req(shared.Names)
local attrs, fired, now = {}, {}, 0
M._deps = {
	player = { GetAttribute = function(_, n) return attrs[n] end },
	sharedRoot = shared,
	net = { fire = function(name, k, v) table.insert(fired, name .. ":" .. tostring(k) .. ":" .. tostring(v)) end },
	sfx = { play = function() end },
	clock = function() return now end,
	noTween = true,
	noSchedule = true,
}
local function attrOf(k)
	return Names.Attr.SettingPrefix .. Names.Setting[k]
end
local function reset(init) -- init = { LowFx = 1, ... } 처음 받은 속성. reset({}) 은 속성 없음(기본값)
	table.clear(attrs)
	table.clear(fired)
	now = 0
	for k, v in pairs(init) do
		attrs[attrOf(k)] = v
	end
	M._initValues()
end
local function echo(k, v) -- 서버 속성이 v 로 바뀌었다(메아리)
	attrs[attrOf(k)] = v
	M._onAttribute(k)
end
-- 'tX' 는 now = X 다. 표시는 M._shown(k), UIState 는 사본 UIState.get(...) 으로 읽는다
```

| 번호 | 순서(가짜 시계 초) | 고치기 전 | 고친 뒤 | 가르는 것 |
|---|---|---|---|---|
| E1 | `reset({ LowFx = 1 })` → t0 `_userChange("LowFx", 0)` → t1.05 `_flush()`(보냄 1: 0) → t1.10 `_userChange("LowFx", 1)` → t2.15 `_flush()`(보냄 2: 1) → t2.20 `_userChange("LowFx", 0)` → t2.30 `echo("LowFx", 0)`(보냄 1의 늦은 메아리) → t3.25 `_flush()` → t3.35 `echo("LowFx", 1)`(보냄 2의 메아리) → 고친 뒤만 t4.40 `echo("LowFx", 0)` | t3.25에 fired 2(셋째 입력이 버려짐). t3.35 뒤 `_shown("LowFx")` 1, `lowFx` true | t3.25에 fired 3, 셋째 "SettingsSet:LowFx:0", `_shown` 0, `lowFx` false. t3.35 뒤 0·false. t4.40 뒤 0, fired 3 | VFB-2 본 사례(토글) |
| E2 | `reset({ LowFx = 1 })` → t0 `_userChange("LowFx", 0)` → t1.05 `_flush()` → t1.10 `_userChange("LowFx", 1)` → t2.15 `_flush()` → t2.30 `echo("LowFx", 0)`(1이 아직 가는 중) → 읽기 → t3.30 `echo("LowFx", 1)` → `_flush()` | 읽기: `_shown` 0, `lowFx` false, fired 2. 끝: 1, fired 2 | 읽기: `_shown` 1, `lowFx` true, fired 2. 끝: 1, fired 2 | 늦은 옛 메아리에 표시가 튀지 않음(⑤) |
| E3 | `reset({ LowFx = 1 })` → t0 `_userChange("LowFx", 0)` → t1.05 `_flush()`(보냄 1: 0) → t1.10 `_userChange("LowFx", 1)` → t1.20 `_userChange("LowFx", 0)` → t2.25 `_flush()` → 읽기 → t2.40 `echo("LowFx", 0)` | 읽기: fired 1, `_shown` 1, `lowFx` true(서버 옛 값으로 튐). 끝: 0, fired 1 | 읽기: fired 1, `_shown` 0, `lowFx` false. 끝: 0, fired 1 | 가는 중인 값으로 되돌린 입력(⑤) |
| E7 | `reset({ UiScale = 1 })` → t0 `_userChange("UiScale", 2)` → t1.05 `_flush()` → t1.10 `_userChange("UiScale", 0)` → t2.15 `_flush()` → t2.20 `_userChange("UiScale", 2)` → t2.30 `echo("UiScale", 2)`(보냄 1의 늦은 메아리) → t3.25 `_flush()` → t3.35 `echo("UiScale", 0)`(보냄 2의 메아리) | t3.25에 fired 2. t3.35 뒤 `_shown` 0, `userScale` 0.9 | t3.25에 fired 3, 셋째 "SettingsSet:UiScale:2". t3.35 뒤 `_shown` 2, `userScale` 1.15 | 분할 키(VFB-2) |
| E4 | `reset({})`(속성 없음, LowFx 기본 0) → `echo("LowFx", 1)` → 읽기 → t0 `_userChange("LowFx", 0)` → t1.1 `_flush()` | 읽기: `_shown` 1, `lowFx` true, fired 0. 끝: fired 1 "SettingsSet:LowFx:0", `lowFx` false | 같다 | 지킴: 4a VT17-1(늦은 첫 값) |
| E4b | `reset({ LowFx = 1 })` → t0 `_userChange("LowFx", 0)` → t0.1 `_userChange("LowFx", 1)` → t1.2 `_flush()` | fired 0, `_shown` 1, `lowFx` true | 같다 | 지킴: 같은 값 되돌리기 |
| E5 | `reset({ Language = 0 })` → t0 `_userChange("Language", 2)` → t1.05 `_flush()` → t1.30 `echo("Language", 2)`(맞는 메아리) → t1.40 `echo("Language", 1)` → 읽기 → t1.50 `_userChange("Language", 1)` → t2.60 `_flush()` | 읽기: `_shown` 1. 끝: fired 1, `_shown` 1 | 같다 | 지킴: 맞는 메아리 뒤에는 서버 값을 따른다 |
| E6 | `reset({ LowFx = 1, Sfx = 0, Language = 2, Guide = 0, UiScale = 2, ButtonScale = 1, Music = 0 })` → 키마다 같은 값으로 `echo` → t5 `_flush()` | fired 0 | 같다 | 지킴: 속성으로는 보내지 않는다(조건 T17-1, 4a-C11, C4-S07) |
| E9 | `reset({ LowFx = 1 })` → t0 `_userChange("LowFx", 0)` → t1.05 `_flush()` → t1.10 `_userChange("LowFx", 1)` → t1.15 `echo("LowFx", 0)`(맞는 메아리가 flush 전에 옴) → 읽기 → t2.15 `_flush()` → t2.20 `echo("LowFx", 1)` | 읽기: `_shown` 1, fired 1. t2.15 뒤 fired 2, 둘째 "SettingsSet:LowFx:1". 끝: `_shown` 1, `lowFx` true, fired 2 | 같다 | 지킴: 가장 흔한 실제 경로(`awaiting[key] == value` 가지) |
| E10 | `reset({ LowFx = 0 })` → t0 `_userChange("LowFx", 1)` → t1.05 `_flush()` → t1.10 `_userChange("LowFx", 0)` → t2.15 `_flush()` → t2.25 `_userChange("LowFx", 1)` → t3.30 `_flush()` → t3.40 `echo("LowFx", 1)`(보냄 1) → t4.25 `_userChange("LowFx", 0)` → t4.45 `echo("LowFx", 0)`(보냄 2) → t5.30 `_flush()` → t5.55 `echo("LowFx", 1)`(보냄 3) | fired 3(넷째 입력 0이 버려짐), 끝 `_shown` 1 | 같다 | 남는 한계의 기록(실패로 치지 않는다): 같은 키 전송 셋이 함께 가는 중일 때 |

정적 대조(고친 Source를 plain find로 센다. 함수 본문은 'local function 이름(' 부터 'Controller._이름 = 이름' 까지로 자른다):

| 확인 | 고치기 전 | 고친 뒤 |
|---|---|---|
| 파일 전체 'awaiting[key] = nil' 개수 | 2 | 1(`onAttribute` 안) |
| 파일 전체 'awaiting[key] = value' 개수 | 1(`flush`) | 1 |
| 파일 전체 'table.clear(awaiting)' 개수 | 1(`_initValues`) | 1 |
| `userChange` 본문의 'awaiting[key] = nil' | 1 | 0 |
| `onAttribute` 본문의 'scheduleFlush'·'fire(' | 0 | 0 |
| `onAttribute` 본문에서 'if not inRange(key, value) then'이 'queue:baseline('보다 앞 | 예 | 예 |
| 파일 전체 'theNet().fire(' 개수 | 1 | 1 |
| 'FireServer'·'InvokeServer' 개수 | 0 | 0 |
| `git -C departments/dev diff c26526e` 의 바뀐 곳 | 없음 | `userChange`·`onAttribute`와 그 주석, C4-11b를 넣었으면 `versionArgs`의 판정 한 줄과 주석 한 줄 |
| RT-57 v1.2(SettingsController 범위) | FAIL 0 | FAIL 0 |

세 갈래 쓰기('awaiting[key] = nil' 1, 'awaiting[key] = value' 1, 'table.clear(awaiting)' 1) 밖에서 `awaiting`을 쓰지 않아야 '`awaiting`에 값이 있으면 그 값 = `sent`'가 지켜진다.

- **확인 Play로 넘길 것**:
  - **P1 회귀(지연 0, PC, 4c 확인 Play. T18 H의 K5-09·G-13과 같은 기대값).** 설정을 연다(`LocalPlayer.PlayerGui.Hud.Canvas.SideMenu.SettingsButton`). 앞뒤로 서버 `Q("state").remote.handled.SettingsSet`, `remote.dropped`, `state.sec.totals`를 읽는다. Client에서 줄 모양은 토글 `Settings.Canvas.Panel.Face.Rows.Row_<키>.Face.Toggle.Face.Knob.Position.X.Scale`(1이면 켬, 0이면 끔. 0.12초 트윈이라 0.2초 뒤에 읽는다)과 분할 칸 `Row_<키>.Face.Seg.Opt_<값>.Face.BackgroundTransparency`(고른 칸만 0)로 읽는다. 속성은 `LocalPlayer:GetAttribute("Setting_<키>")`다. Client `execute_luau`는 게임과 다른 VM이라 `UIState`를 require해 읽지 않는다(T18 H forNextPart). 입력: ① 이펙트 줄이기 줄(`Row_LowFx`, 줄 자체가 단추)을 1.5초 간격으로 세 번 ② 언어 `Row_Language.Face.Seg.Opt_2` → 1.5초 뒤 `Opt_0` ③ UI 크기 `Row_UiScale.Face.Seg.Opt_2` → 1.5초 뒤 `Opt_1` ④ 길 안내 줄(`Row_Guide`) 한 번(목표 카드가 펼쳐져 있으면 카드의 길 안내 칩도 한 번. 접혀 있으면 클릭이 월드로 가니 건너뛴다) ⑤ 빠른 연타(묶음 사이는 2초 쉰다): 언어를 1초 안에 `Opt_1` → `Opt_2` → `Opt_1` → `Opt_2`, 이펙트 줄이기 줄을 1초 안에 3번, 2초 쉬고 다시 1초 안에 4번 ⑥ 설정 창을 열고 닫기만 ⑦ 끝에 바꾼 줄(이펙트 줄이기, 언어, UI 크기, 길 안내)을 처음 값으로 되돌린다(되돌리는 입력도 1건당 +1). 기대: ①~④는 입력 1건당 +1, ⑤는 언어 +1(마지막 값 2), 토글 3번 +1, 토글 4번 +0(처음 값으로 돌아와 보내지 않는다. 설계대로이고 고치기 전후 같다. T18 H의 '같은 키 연타 4번 → 1건'은 어느 줄인지 적혀 있지 않아 이렇게 나눠 본다), ⑥과 접속 때 +0. 줄 모양은 누른 뒤 0.2초 안에 바뀌고 메아리 뒤 옛 값으로 돌아가지 않는다. `Setting_<키>`는 누른 뒤 약 1.05초에 마지막으로 누른 값이 된다. 언어는 화면 글자가 바로 영어로 바뀐다(예: `Settings.Canvas.Panel.Face.Header.Title.Text`의 첫 바이트가 ASCII). `REMOTE_BADARGS`·`REMOTE_RATELIMITED` +0, dropped +0, 출력에 '[SMT][Settings] 전송 오류' 0줄. UI 크기를 바꿀 때 HUD·상점 배율 18개가 따라오는지는 C4-10 확인 몫이다(이 행의 판정에 넣지 않는다). 같은 Play에서 W4-55의 K7-08(이펙트 줄이기에서 배지 맥동·코인 알약 흔들기)과 K5-10(영어로 바꾼 뒤 숨어 있던 칩의 글자)을 볼 수 있다(고친 것은 아니다).
  - **P2 지연 회귀(지연 0.25 회차에 붙일 때만, 정직한 15분과 다른 Play, T18-C02).** 이펙트 줄이기 줄을 1.2초 간격으로 세 번(끔 → 켬 → 끔). 기대: `SettingsSet` +3, 마지막 `Setting_LowFx` = 셋째 값, 줄이 중간에 옛 값으로 튀지 않는다. 왕복이 약 0.55초라 VFB-2는 생기지 않는다(지연에서 회귀가 없는지만 본다).
  - **P3 VFB-2 자체(PM 질문 4가 (나)일 때만).** 지연 약 0.6초를 PM이 한 번 넣고 같은 세 번을 0·1.1·2.2초에 누른다. 기대(고친 뒤): `SettingsSet` +3, 마지막 `Setting_LowFx` = 셋째 값, 메아리가 모두 온 뒤 줄 = 속성. 권고 (가)를 고르면 하지 않고 '못 봄 — Edit E1·E7로 갈음'으로 적는다.
- **지킬 것**:
  - 접속과 늦은 첫 값(VT17-1): `awaiting`이 비어 있어 전과 같이 baseline한다. 지키는 확인: E4, E6, P1의 '접속 때·패널 열 때 +0'.
  - 전송 횟수: 큐·`flush`·`scheduleFlush`·`requestSet`·전송 줄을 바꾸지 않아 디바운스·간격·로컬 버킷이 그대로다. 달라지는 것은 VFB-2 경우뿐이고 버려지던 입력 1건이 보내진다(입력 1건당 최대 1번으로 돌아간다). 이것은 C4-S01이 '늘어난 것으로 치지 않는다'로 이미 정했다. 지키는 확인: E1(정확히 3건), E4(1건), E4b·E6(0건), 정적 대조, P1.
  - 4a-C11·C4-S07: `onAttribute`는 전송을 예약하지 않고 inRange 검사가 baseline 앞이다. 지키는 확인: 정적 대조.
  - 표시 규칙이 조금 바뀐다(PM 질문 3): 더 새 값이 가는 중일 때 온 늦은 옛 메아리로는 줄·UIState를 되돌리지 않고, 그 값의 메아리가 오면 서버 값에 맞춘다. 지키는 확인: E2(튀지 않음), E5(맞는 메아리 뒤에는 서버 값을 따름), E9.
  - 남는 한계 1(나빠지지 않는다): 같은 키 전송 셋이 함께 가는 중이면(메아리 지연이 2초를 넘을 때) 첫 메아리가 셋째 전송과 같은 값이라 기다림이 일찍 풀리고, 토글을 포함해 입력 하나가 버려질 수 있다. 고치기 전과 같거나 적다(E10). 고치려면 가는 중인 값의 목록이 필요해 새 이름이 생기므로 4c에서는 하지 않는다.
  - 남는 한계 2(받아들인다): 서버가 전송을 버리면(프로필 없음·속도 제한) 버려진 값이 `awaiting`에 남아 그 뒤 옛 메아리가 와도 표시가 서버 값으로 돌아오지 않는다. 같은 칸을 다시 누르면 `sent`와 같아 보내지 않고, 다른 값을 누르면 맞는다. 정직한 입력에서 버려진 전송은 T18에서 0이었고 로컬 큐가 서버 버킷보다 작게 잡혀 있다(W3-67).
  - 범위 밖(지금과 같다): `Client.Core.Sfx`(`Setting_Sfx`), `Shared.UI.TouchLayout`(`Setting_ButtonScale`), 언어 인자 없이 부른 `Strings.get`(`Setting_Language`)은 속성을 직접 읽어 메아리가 늦으면 옛 값을 잠깐 따른다. VFB-2(입력이 버려짐)와는 다른 일이다.

#### C4-11b 설정 꼬리의 버전 글자도 'studio'로 (C4-11의 짝 줄. 근거: W4-41, W4-66 ⑦, 결함 E-01. PM이 (A)를 고를 때만 하고, 아니면 이 행을 지운다)

- **원인**(코드에서 확인했다): `SettingsController`의 지역 함수 `versionArgs`(358~367줄)는 `okJob and type(jobId) == "string" and jobId ~= ""`이면 JobId 앞 6자, 아니면 'studio'를 쓴다. Studio Play의 Client JobId는 0과 하이픈뿐인 36자 GUID라 앞 6자 '000000'이 그대로 나와 설정 꼬리가 '빌드 0 · 서버 000000'이 된다(T18 E-01. 묶음 H·IA도 설정 꼬리에서 같은 값을 봤다). 로딩 화면 글자는 `LoadingController._versionParts`가 따로 만들고 C4-11(작업 CB)은 그쪽만 고친다. W4-41과 9.4 K1-09의 '로딩 화면과 설정 화면 둘 다 studio'를 채우려면 이 한 줄이 필요하다. 설정 꼬리는 T17 (가) 20과 웨이브 3 결정 2.3의 4('그 화면을 가진 쪽이 채운다')에 따라 SettingsController 몫이다.
- **자리**: SettingsController의 `versionArgs` 안 `local id =` 한 줄. `refillAll`, `fillLabels`, `VERSION_ID_LENGTH`, 다른 줄은 바꾸지 않는다. C4-13과 같은 파일·같은 편집이고 함수가 달라 겹치지 않는다.
- **바꿀 내용**(앞 → 뒤): 판정 `jobId ~= ""`를 `string.find(jobId, "[^0%-]") ~= nil`로 바꾼다(LoadingController 쪽 C4-11과 같은 판정식). JobId에 0과 하이픈이 아닌 글자가 하나라도 있으면 진짜 id라 앞 6자를 쓰고, 비었거나 0과 하이픈뿐이면 'studio'다. 0인지는 앞 6자가 아니라 JobId 전체로 본다('000000'으로 시작하는 진짜 GUID는 그대로 앞 6자). `RunService:IsStudio()`를 읽지 않는다.

```lua
-- [안내, Source에 넣지 않는다] versionArgs 안 'local id =' 한 줄을 바꾸고 그 위에 주석 한 줄을 더한다
-- 앞
	local id = if okJob and type(jobId) == "string" and jobId ~= "" then string.sub(jobId, 1, VERSION_ID_LENGTH) else "studio"
-- 뒤
	-- JobId 가 비었거나 0 과 하이픈뿐이면(Studio Play 의 Client) 'studio'. 로딩 화면(LoadingController._versionParts)과 같은 판정이다(W4-41)
	local id = if okJob and type(jobId) == "string" and string.find(jobId, "[^0%-]") ~= nil then string.sub(jobId, 1, VERSION_ID_LENGTH) else "studio"
```

- **Edit 확인 사례**: `versionArgs`는 지역 함수이고 `game.JobId`를 직접 읽어(Edit에서는 빈 문자열) 모듈로는 0 GUID를 넣을 수 없다. 그래서 소스 대조와 식 시험으로 본다.
  - 1) 소스 대조(plain find): 'jobId ~= ""' 1 → 0, 'string.find(jobId, "[^0%-]") ~= nil' 0 → 1, 'local function versionArgs()' 1 → 1, 'fillLabels(gui, { ["settings.version"] = versionArgs() })' 1 → 1.
  - 2) 식 시험(보조, 고치기 전 실패): `execute_luau` 안에 새 식을 글자 그대로 옮긴 지역 함수 `local function ccId(jobId) local okJob = true return if okJob and type(jobId) == "string" and string.find(jobId, "[^0%-]") ~= nil then string.sub(jobId, 1, 6) else "studio" end`를 두고 돌린다. 입력과 기대: "00000000-0000-0000-0000-000000000000" → "studio"(옛 식이면 "000000"), "" → "studio", nil → "studio", "3f2a9c1e-7b4d-4e8a-9c3b-1d2e3f4a5b6c" → "3f2a9c", "000000ab-1234-4abc-8def-0123456789ab" → "000000", "00000000-0000-0000-0000-000000000001" → "000000". CB의 C4-11이 이미 들어가 있으면 같은 입력으로 LoadingController 사본의 `_versionParts(0, jobId)` 둘째 값과도 모두 같은지 본다.
  - 3) RT-57 v1.2(SettingsController 범위) FAIL 0(C4-13과 같이 한 번).
- **확인 Play로 넘길 것**: C4-11의 P1·P3과 같은 Play에서 본다(PC, 지연 0). 먼저 Client에서 `#game.JobId == 36`과 `string.find(game.JobId, "[^0%-]") == nil`을 적는다(아니면 시험 조건이 T18과 다르다고 적고 판정하지 않는다). `PlayerGui.Settings.Canvas.Panel.Face.Footer.VersionLabel.Text`를 utf8 코드포인트 16진 줄로 읽는다. 기대: 한국어 'be4c b4dc 20 30 20 b7 20 c11c bc84 20 73 74 75 64 69 6f'('빌드 0 · 서버 studio'), 언어를 English로 바꾼 뒤 '42 75 69 6c 64 20 30 20 b7 20 53 65 72 76 65 72 20 73 74 75 64 69 6f'('Build 0 · Server studio'). 두 언어에서 `PlayerGui.Loading.Canvas.Backdrop.VersionLabel.Text`와 같다. 게시본(T18M 또는 게시 전 점검)에서는 두 화면 모두 '서버' 뒤가 16진 6자이고 서로 같다(CEO 눈).
- **지킬 것**: 진짜 JobId는 전처럼 앞 6자를 보인다(식 시험의 넷째~여섯째 입력). `refillAll`이 꼬리를 채우는 길과 언어 전환 때 다시 채우는 길은 그대로다. 서버 호출 0, 새 이름 0, 표시만(C4-S04).

#### CC가 다른 작업과 맞물리는 것

- **CB C4-11(LoadingController)**: 설정 꼬리는 CC가 C4-11b로 고치고 CB는 SettingsController를 건드리지 않는다. CB 절의 C4-11은 '로딩 화면만'으로 적고, '두 화면 모두 studio'는 C4-11과 C4-11b가 둘 다 들어간 뒤 같은 Play에서 본다.
- **CB C4-10(UIScaler)**: CC는 UIScaler를 고치지 않는다. ShopController는 `Shop.Canvas.Scale`을 읽기만 한다(`updateFit`). UI 크기를 바꿀 때 배율 18개가 따라오는지는 C4-10의 W4-60 ①~④ 확인이 본다. C4-13 P1은 줄 모양과 속성으로만 판정한다. C4-13 뒤에는 늦은 옛 메아리에 `userScale`이 튀지 않는다(나빠지는 쪽이 아니다).
- **CB HudController(C4-07·C4-08)**: C4-12 P1이 HUD 코인 알약 글자를 같이 읽는다. HudController의 코인 세기(`onCoins`)는 4c에서 바뀌지 않는다. 고칠 것 없음.
- **D C4-16(StarterGui.Shop 카드 템플릿의 `LockOverlay.Lock` 위치)**: 코드 겹침이 없다. CC의 Edit 점검은 StarterGui.Shop을 한 호출에서 한 번만 Clone한다. C4-16의 소스 대조(ShopController의 'LockOverlay' 1곳, '"Lock"' 0곳, 'Lock.Position' 0곳)는 C4-12 뒤에도 그대로다.
- **ObjectiveController(4c 행 없음)**: 길 안내 칩은 `SettingsController.requestSet`을 부르고 다음 값을 `UIState.guideOn`으로 정한다. 호출 경로는 그대로이고, C4-13 뒤에는 늦은 옛 메아리에도 `guideOn`이 가는 중인 값으로 남는다.
- **확인 Play 계획(PLAYPLAN·PM)**: C4-12 P3과 C4-13 P2는 지연 0.25 회차에 붙인다(PM이 Edit에서 넣고 끝에 0으로 되돌려 읽는다, W4-63). 둘 다 막는 조건이 아니다. C4-11b의 확인은 C4-11의 Play에 붙인다.
- **고치기 워크플로 인자(PM)**: PM이 (A)를 고르면 `smt-wave4c-fix.js`의 실행 인자 `rows.CC`를 `["C4-12", "C4-13", "C4-11b"]`로 준다(기본값에는 C4-11b가 없어 CC 에이전트가 읽지 않는다). 다른 id를 쓰면 이 절의 행 머리도 같이 바꾼다.
- CA·S와는 겹치는 파일·함수·상태가 없다.

#### 이 절에서 PM이 정할 것

1. **C4-12의 단계 속성 조건.** W4-57 문장은 '코인 속성'만 말한다. 이 절은 `coinsNow`에 '산 단계의 속성이 이미 그 단계면 버린다'를 더했다(가격 = 보상이면 코인 속성이 제자리로 돌아오고, 한 프레임의 쓰기가 합쳐 오면 코인 변경 신호도 없어서 코인만 보면 머리 코인이 25 모자라게 남는다). (가, 권고) 넣는다: 세 함수 안에서 끝나고 E2·E2b로 확인된다. (나) 문장 그대로: `Start`의 속성 연결에서 코인이 바뀌면 지우는 한 줄로 하고 이 경우를 알려진 한계로 적는다(E2·E2b를 뺀다). (나)는 코인 변경 신호가 없는 경우를 못 막는다. 실제로 신호가 따로 오는지는 P4로 볼 수 있다.
2. **C4-12 P3(구매 대기 중 닫기)을 지연 회차에서 볼지.** 권고: 지연 0.25 회차에 끼워 넣되 되는 만큼만 하고(구매 두 번, 1분 안) 막는 조건은 Edit E3·E3b로 한다.
3. **C4-13의 표시 규칙(T17 (가) 15 읽기).** (가, 권고) 더 새 값이 가는 중이면 늦은 옛 메아리로는 되돌리지 않고, 보낸 값의 메아리가 오면 맞춘다(머리 주석 5줄의 표시 순서, T17 16번 '마지막으로 보낸 값'과 맞는다). (나) 어떤 메아리에서든 다시 맞춘다(입력이 버려지는 것은 막지만 메아리가 늦으면 언어·배율이 옛 값으로 잠깐 튄다). 이 절은 (가)로 썼다.
4. **VFB-2를 Play로 다시 만들지.** 메아리가 1초 넘게 늦어야 생기는데(지연 약 0.6초) W4-17은 0.15·0.25 두 값만 허락한다. (가, 권고) Edit E1·E2·E3·E7과 지연 0 P1, 지연 0.25 P2로 닫는다. (나) PM이 한 번만 약 0.6초를 넣고 P3을 돈다.
5. **C4-11b(설정 꼬리의 짝 줄).** (A, 권고) CC가 `versionArgs` 한 줄을 같은 판정식으로 바꾼다(새 이름 0, 서버 호출 0, 두 화면이 같은 규칙). (B) SettingsController가 `LoadingController._versionParts`를 부른다: 비권고(밑줄 이음매를 작업 사이에 쓰게 되고 새 의존이 생긴다). (D) 그대로 둔다: 비권고(W4-41과 9.4 K1-09가 실패로 남는다). (A)를 고르면 고치기 실행 인자 `rows.CC`에 이 행 id를 넣는다.

전송 횟수에 관한 행 계획의 질문(VFB-2로 버려지던 입력 1건이 보내지는 것을 '호출이 늘지 않는다'로 읽어도 되는가)은 정보보안 사전 검토의 C4-S01이 '늘어난 것으로 치지 않는다'로 이미 답했다. 따로 묻지 않는다.
