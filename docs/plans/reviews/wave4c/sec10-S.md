### 10.x S 지연에서 정직한 채굴이 보안 신호를 올리는 것 고치기(F-01)

이 절이 작업 S(개발팀 서버)의 구현 기준이다. 근거는 행 계획(`pm9/c4/row-C4-14.json`), 반박 검토(`pm9/c4/crit-C4-14.json`), 정보보안 사전 검토 파일의 F-01 절(1.1~1.10, 조건 C4-F01~C4-F09)이고, 이 절과 다르면 이 절이 이긴다. 정책과 값은 정보보안 설계를 그대로 쓴다. 행 계획과 정보보안 설계가 달랐던 곳(죽은 시각을 어디서 얻는지와 그 이름, 시험 이음매)은 정보보안 설계와 반박 검토 쪽으로 정했다(PM 질문 Q-02). 날짜 2026-12-05, 대상 커밋 dev `c26526e`(미러 = Studio). 이 절을 쓰는 동안 Studio는 쓰지 않았고 Luau도 돌려 보지 못했다. 원인과 기대값은 미러 코드를 손으로 따라간 것이다.

- **맡은 경로**(이 절이 적어 준 세 곳뿐이다):
  - `ServerScriptService.Server.Services.MiningService`: 머리 주석 한 줄, `MiningService.startMining`의 ③ 죽은 노드 가지.
  - `ServerScriptService.Server.Services.NodeService`: `NodeService.damageNode`의 파괴 가지에 한 줄.
  - `ServerScriptService.Server.Security.SecurityConfig`: `Mining` 표에 키 하나, `validateConfig`에 `range` 한 줄. 정보보안팀이 정한 한 칸이고, T18-C07과 4c 공통 조건 C4-S03의 'SecurityConfig를 바꾸지 않는다'에 이 행만 둔 예외다(C4-F02, PM 승인 Q-01).
  - 미러: `departments/dev/src/ServerScriptService/Server/Services/MiningService.luau`, `departments/dev/src/ServerScriptService/Server/Services/NodeService.luau`, `departments/dev/src/ServerScriptService/Server/Security/SecurityConfig.luau`.
  - 그 밖은 한 글자도 바꾸지 않는다: `Enforcement`·`RemoteGuard`·`SecLog`와 다른 Security 파일, `Net`, `Tables.Play`, 클라이언트 `MiningController`·`TargetSelector`.
- **시작 서명**: 구현을 시작할 때 Studio(Edit) Source가 아래와 같은지 먼저 잰다(계획 8장 (3)의 방법). 다르면 고치지 말고 PM에게 묻는다.

| 스크립트 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|
| MiningService | 32388 | 995 | 41f78083 |
| NodeService | 27832 | 841 | c496a3b2 |
| SecurityConfig | 18349 | 378 | 64b2526c |

- **고치는 순서**:
  1. 위 서명을 대조한다.
  2. SecurityConfig를 고치기 전에 원본의 사본으로 Edit 사례 E13을 돌려 '고치기 전'(키 메시지 없음)을 적는다.
  3. SecurityConfig: 키 한 칸과 `range` 한 줄을 **한 번의 `multi_edit` 호출**로 넣는다(`range` 줄만 들어간 채 부팅하면 `assertValid()`가 서버를 세우지 않는다). 새 사본으로 E13을 돌려 통과를 본다.
  4. MiningService·NodeService가 아직 옛 Source인 채로, 고친 SecurityConfig의 사본과 함께 E1·E2·E3·E9·E12를 돌려 '고치기 전 실패'를 적는다(유예 값 G를 사본에서 읽어야 해서 SecurityConfig를 먼저 고친다).
  5. NodeService 한 줄을 넣고, 이어서 MiningService(머리 주석 한 줄과 ③ 가지)를 고친다.
  6. 새 사본으로 E1~E13을 모두 다시 돌린다(E12는 사본 폴더를 지우므로 맨 끝에 돌린다).
  7. E14 정적 검사, RT-57 v1.2(고친 세 스크립트 범위만, W4-29), 세 파일의 미러 대조.
  8. `ServerStorage.__SelfCheck_S`, `OreNode` 태그가 붙은 임시 모델, shared 키가 남지 않았는지 본다.
  - 중간 상태는 모두 닫힌 쪽이다. 키만 있고 MiningService가 옛것이면 지금처럼 신호가 오르고, MiningService만 새것이고 `deadAt`이 없으면 그것도 지금처럼 신호가 오른다. 그래서 3~5 사이에서 멈춰도 동작이 나빠지지 않는다.
- **더해도 되는 새 이름**: 둘뿐이다. ① `SecurityConfig.Mining.DEAD_NODE_GRACE`(서버 전용 보안 값 한 칸)와 `validateConfig`의 `range` 한 줄 ② NodeRecord 칸 `deadAt`(NodeService 서버 표 `nodes`의 레코드 칸. 속성·이름·StringValue로 복제하지 않는다). 그 밖은 0이다: 리모트·속성·신호 이름·QA 명령·문자열 키·공개 Config 칸·TestLog 키·SessionMetrics 키·로그 줄·`_` 시험 이음매·새 지역 함수를 만들지 않는다. ③ 가지 안의 지역 변수 `grace`·`since`만 생긴다. 점검용 `ServerStorage.__SelfCheck_S`는 계획 8장 (5)대로 만들고 지운다.
- **보안 값**: `DEAD_NODE_GRACE`의 값과 `range`의 하한·상한은 정보보안 검토 파일 1.3절에만 숫자로 있다. 구현자는 그 절에서 읽어 Studio의 SecurityConfig Source와 그 미러에만 쓴다(미러는 Studio와 글자까지 같아야 한다, 8장 (3)). 보고·질문·노션·hq 문서·Edit 점검 출력에는 키 이름만 쓰고 숫자를 쓰지 않는다(C4-F06, C4-S12). 점검 출력은 'G가 유한하고 0보다 크다' 같은 불리언만 낸다. 검토 파일을 찾지 못하면 SecurityConfig를 고치지 말고 멈춰 PM에게 묻는다(값을 짐작하지 않는다).
- **공통으로 지킬 것**: 공개 함수의 이름·인자·반환(`startMining`은 `true` 또는 `(false, 사유)`, `damageNode`의 반환 표), 리모트 페이로드(`MineState(state, nodeId, reason)`), 노드 속성 아홉 개, `startMining` 검사 순서 ①~⑦을 바꾸지 않는다. 신호를 올리는 다른 경로(② 없는 id `missing`, ③ 아래 존 잠김 `locked`, ⑥ `MINE_FAR`, 핸들러 앞의 속도 제한)는 한 글자도 바꾸지 않는다. 새 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 핸들러에 양보(`task.wait`·`WaitForChild`·`:Wait(`)를 넣지 않는다. 정보보안 조건은 C4-F01~F09와 C4-S02·S03(예외 C4-F02)·S10·S12·S13이다.

#### C4-14 방금 죽은 노드로 늦게 온 MineStart는 신호 없이 NodeGone으로만 거절한다 (근거: W4-62, W4-63, W4-66 ⑫, 결함 F-01·K9-01)

**원인(코드에서 확인한 것)**

- 서버. `MiningService.startMining`(477~539줄)의 ③(499~501줄)은 `if not node.alive then return reject(P, Reason.NodeGone, now, "MINE_NONODE", "dead") end`다. 누가 언제 깼든 죽은 노드로 온 `MineStart`에는 신호를 올린다. `reject`(460~470줄)는 신호 이름이 있으면 `signal` → `Enforcement.signal`(SecLog `[SEC]` 줄·totals·점수·증거 링버퍼)을 부르고, 세션이 있으면 `endSession`, 없으면 `sendIdle`(`MineState("Idle", 0, 사유)`와 TestLog `stop_<사유>` +1)을 한다.
- 서버. `NodeService.damageNode`(675~716줄)의 파괴 가지(702~714줄)는 `alive = false`, `removeAt = now + brokenLinger`, `respawnAt = now + 등급 respawnSeconds`를 쓴다. 깨진 기록은 리스폰 때 `spawnInto`가 새 id로 슬롯을 채우며 `nodes[old.id] = nil`(480줄)로 지울 때까지 표에 남는다. 그래서 깨진 id로 온 `MineStart`는 ② `missing`이 아니라 ③ `dead`로 간다. id는 `nextId`로 늘기만 해서 다시 쓰이지 않는다. 죽은 시각은 이름 붙은 칸이 없고 `removeAt`에서 간접으로만 안다(`respawnAt`은 리스폰 연기·재시도가 바꾸므로 쓸 수 없다). `alive = false`를 쓰는 곳은 `damageNode`와 QA `qaForceRespawn`의 `refill`뿐이다. `refill`은 새 노드를 만들면 옛 id를 표에서 지우고 못 만들면 `alive = true`로 되돌리므로, 죽은 채 표에 남는 기록은 `damageNode`에서만 생긴다.
- T18 F Play 4(지연 0.25, 정직한 15분): `MINE_NONODE` 83건이 모두 `d=dead`이고 `stop_NodeGone` 83 = Client `Idle NodeGone` 83이다. `MineStart` 처리 232는 깬 노드 133 + 죽은 노드에 닿은 두 번째 전송 83 + 곡괭이 1단계 구간의 두 번째 전송 등 16으로 읽힌다. 곡괭이 1단계 구간과 지연 0 회차(묶음 C)는 0이다. 지연 0.15의 곡괭이 2단계 3.5초 홀드는 깬 노드 6에 신호 5(= 깬 노드 − 1)다. 가짜 기여자가 내 대상을 깬 시험(F Play 2, 지연 0.15)에서도 +2가 났다(같은 ③ 가지다).
- 클라이언트(보고와 다른 점. Play로 확인하지 못했다). 보고는 '이어 캐기·킵얼라이브가 이미 깨진 자기 노드를 가리킨다'고 짐작했다. 코드로 읽으면 킵얼라이브(2초 간격)와는 관계없고, 늦게 닿는 것은 **다음 노드로 한 번 더 보낸 `MineStart`**다.
  1. 서버는 노드 B를 깨는 프레임에 가방 `BagKg` 속성 → 노드 `Hp`·`Broken` 속성 → `MineHit`·`NodeBroken` → `MineState("Idle", 0, "NodeBroken")` 순으로 보낸다(`performHit`).
  2. `TargetSelector.Start`의 `BagKg` 핸들러(661~664줄)가 `evaluateNow()`로 다음 노드 C를 고르고, `MiningController` 셸이 `_newMachine.update`(252~262줄)에서 첫 `MineStart(C)`를 보낸다(`sentNode = C`).
  3. 뒤이어 처리되는 B 세션의 `Idle`(노드 id 0)을 `_newMachine.onMineState`(306~318줄)가 받아 `sentNode`(이미 C)를 지운다. 클라이언트는 이것이 B의 끝인지 C의 거절인지 가리지 못한다.
  4. 셸이 C를 다시 골라 `retargetDelay`(0.2초) 뒤에 두 번째 `MineStart(C)`를 보낸다. 그 전에 `Mining(C)`이 오면 VT15-8 가지(298~303줄)가 기록을 되살려 두 번째가 없다(왕복 0.2초 미만인 지연 0).
  5. 서버는 '첫 `MineStart(C)` 도착 + `firstSwingDelay`(0.15초)'와 '이전 타격 + 스윙 간격(2단계 0.48초)' 가운데 늦은 때에 한 방으로 C를 깬다. 두 번째는 첫 것보다 약 0.2초 늦게 닿으므로, 왕복이 약 0.28초를 넘으면 C가 죽은 뒤에 ③에 걸린다(왕복이 약 0.33초 이상이면 죽은 지 약 0.05초 뒤). 곡괭이 1단계는 그때 C가 아직 살아 있어 ⑦ 킵얼라이브(멱등)로 끝난다.
  - 행 계획의 '늦은 `Idle(NodeGone)`이 살아 있는 다음 노드를 1초(`NODE_GONE_SKIP`) 뺀다'는 처리 순서에 따라 있을 수도 있다. 다만 코드로 따라가면 그 `Idle`이 올 때 `sentNode`가 이미 비어 있어(`previous` = nil) 대개 일어나지 않는다. 확인하지 못했고 서버 고침과는 관계없다.
- 결론. 원인이 이 경로든 다른 늦은 도착(남이 내 대상을 깬 직후의 전송)이든, 서버에는 '죽은 지 왕복 시간 안팎인 노드로 온 `MineStart`'로 보인다. 서버가 죽은 시각을 알고, 죽은 뒤 유예 안의 요청만 조용히 거절하면 클라이언트를 바꾸지 않고(W4-62) 신호만 없앨 수 있다.

**자리**

| 파일 | 함수와 줄(미러 기준) | 바꾸는 것 |
|---|---|---|
| MiningService | 머리 주석 8줄('신호는 MINE_NONODE·MINE_FAR뿐이고 …') 바로 다음 | 주석 한 줄 더하기 |
| MiningService | `MiningService.startMining`의 ③ 죽은 노드 가지(499~501줄) | 같은 `if` 안에 유예 판정 넣기 |
| NodeService | `NodeService.damageNode`의 파괴 가지, 705줄 `rec.alive = false` 바로 다음 | `rec.deadAt = now` 한 줄 |
| SecurityConfig | `local Mining` 표(68~70줄)와 `validateConfig`의 `RANGE_SLACK` `range` 줄(243줄) 바로 다음 | 키 한 칸과 `range` 한 줄 |

**바꿀 내용(앞 → 뒤)**

(1) MiningService 머리 주석. 8줄 뒤에 한 줄을 더한다.

앞:

```lua
--     신호는 MINE_NONODE·MINE_FAR뿐이고 d에 노드 ID를 싣지 않는다. 프로필 쓰기는 없다.
```

뒤:

```lua
--     신호는 MINE_NONODE·MINE_FAR뿐이고 d에 노드 ID를 싣지 않는다. 프로필 쓰기는 없다.
--     죽은 노드는 죽은 지 SecurityConfig.Mining.DEAD_NODE_GRACE 안이면 신호 없이 NodeGone 으로만 거절한다(W4-62. 누가 깼는지 보지 않는다).
```

(2) `MiningService.startMining` ③.

앞:

```lua
	-- ③ 노드 생존, 존 해금(프로필 Zones.MaxUnlocked)
	if not node.alive then
		return reject(P, Reason.NodeGone, now, "MINE_NONODE", "dead")
	end
```

뒤:

```lua
	-- ③ 노드 생존, 존 해금(프로필 Zones.MaxUnlocked)
	if not node.alive then
		-- 방금 죽은 노드(지연 경합, W4-62): NodeGone 으로 거절만 하고 신호·점수는 올리지 않는다. 누가 깼는지는 보지 않는다.
		-- 죽은 시각을 모르거나, 시계가 거꾸로이거나, 유예가 지났거나, 유예 키가 없거나 0 이하이면 전처럼 신호를 올린다.
		local grace = securityConfig().Mining.DEAD_NODE_GRACE
		local since = if isFinite(node.deadAt) then now - node.deadAt else nil
		if isFinite(grace) and grace > 0 and since ~= nil and since >= 0 and since <= grace then
			return reject(P, Reason.NodeGone, now)
		end
		return reject(P, Reason.NodeGone, now, "MINE_NONODE", "dead")
	end
```

- 쓰는 이름은 이 파일에 이미 있는 것뿐이다(`securityConfig`, `isFinite`, `reject`, `Reason.NodeGone`, `now`, `node`, `P`). 새 것은 칸 `node.deadAt`과 키 `DEAD_NODE_GRACE`뿐이다.
- 유예 안 거절은 신호 인자가 없을 뿐 나머지가 지금과 같다: 반환 `(false, "NodeGone")`, 세션이 있으면 끝내고 `MineState("Idle", 0, "NodeGone")` 한 번, TestLog `stop_NodeGone` +1. 응답이 유예 안팎으로 글자까지 같아서 클라이언트가 가릴 수 없다.
- 경계는 포함이다(경과가 정확히 유예와 같아도 조용하다). 유예 판정은 ③ 안에서만 하고, ④ `verifyNow`·⑤ 장착·⑥ 거리는 지금처럼 살아 있는 노드에서만 돈다.
- 이 파일의 다른 줄(②의 `missing`, ③ 아래의 `locked`, ④~⑦, `reject`·`endSession`·`sendIdle`, `stepPlayer`, `performHit`, QA 함수)은 바꾸지 않는다. 옛 `return reject(..., "MINE_NONODE", "dead")` 줄은 글자와 들여쓰기가 그대로다. 그래서 diff는 더한 줄 8개(머리 주석 1 + ③ 안 7)이고 지우거나 바뀐 줄은 0이다.

(3) `NodeService.damageNode` 파괴 가지.

앞:

```lua
		rec.alive = false
		rec.deferTotal = 0
```

뒤:

```lua
		rec.alive = false
		rec.deadAt = now -- 죽은 시각(Core.Clock). MiningService 가 방금 죽은 노드로 늦게 온 MineStart 를 가린다(W4-62). 서버 표 칸이고 속성·이름으로 복제하지 않는다
		rec.deferTotal = 0
```

- `now`는 같은 함수 687줄의 `local now = clockNow()`다. MiningService와 같은 `Core.Clock`이다(C4-F03).
- `buildNode`(새 레코드)·`spawnInto`·`tryRespawn`·`respawnStep`·`qaForceRespawn`과 머리 주석은 바꾸지 않는다(살아 있는 노드는 `deadAt`이 nil인 것이 맞다. 줄 끝 주석이 '복제하지 않는다'를 적는다). `SetAttribute` 줄을 더하지 않는다.

(4) SecurityConfig. 아래 `<…>`는 자리표시다. 값과 하한·상한은 정보보안 검토 파일 1.3절에서 읽어 숫자로 넣는다(이 문서에는 적지 않는다).

앞:

```lua
local Mining = {
	RANGE_SLACK = …, -- (지금 줄 그대로)
}
```

뒤:

```lua
local Mining = {
	RANGE_SLACK = …, -- (지금 줄 그대로)
	DEAD_NODE_GRACE = <값: 검토 파일 1.3절>, -- 방금 죽은 노드로 늦게 온 MineStart 를 신호 없이 거절하는 시간(초). 0이면 끈다(W4-62)
}
```

`validateConfig` 안, 지금 243줄 `range(mining, "Mining", "RANGE_SLACK", …)` 바로 다음 줄:

```lua
	range(mining, "Mining", "DEAD_NODE_GRACE", <하한: 검토 파일 1.3절>, <상한: 검토 파일 1.3절>)
```

- 두 곳은 한 번의 `multi_edit` 호출로 넣는다. `REQUIRED_SIGNALS`·`Enforce.SIGNALS`·다른 묶음·머리 주석·깊은 동결·`assertValid()`는 바꾸지 않는다.
- 세는 방법은 새 이름 0이다(정보보안 설계 1.4, C4-F05). 지연 탓 거절은 `testLogDump`의 `counts.stop_NodeGone` − `state.sec.totals.MINE_NONODE`로 읽는다(행 계획의 선택 TestLog 줄은 넣지 않는다).

**Edit 확인 사례**

방식은 웨이브 3 결정 2.6(서버)과 계획 8장 (5)·(9)·(10)이다. `ServerStorage.__SelfCheck_S`에 사본을 Studio와 같은 구조로 넣고 사본을 require한다. `Init(가짜 S)`만 부르고 `Start`·Heartbeat·`Remotes.on`은 부르지 않는다. 실제 플레이어·`Players`·`Workspace.Nodes`를 건드리지 않는다. `execute_luau` 한 번은 30초 안에 끝내고, 반복에는 `os.clock()` 상한을 둔다. 결과에는 G 값을 내지 않는다(불리언과 건수만). 사례마다 `clear()`로 기록기를 비운다.

준비 조각:

```lua
local SSS = game:GetService("ServerScriptService")
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local CollectionService = game:GetService("CollectionService")
local Config = require(RS.Shared.Config) -- 읽기만 한다
local stale = SS:FindFirstChild("__SelfCheck_S")
if stale then
	stale:Destroy() -- 내 이름이다. 남의 __SelfCheck_* 는 건드리지 않는다
end
local root = Instance.new("Folder")
root.Name = "__SelfCheck_S"
local server = Instance.new("Folder")
server.Name = "Server"
server.Parent = root
local dirs = {}
for _, name in { "Core", "Services", "Tables", "Security" } do
	local f = Instance.new("Folder")
	f.Name = name
	f.Parent = server
	dirs[name] = f
end
local src = SSS.Server
src.Core.Clock:Clone().Parent = dirs.Core
src.Core.Log:Clone().Parent = dirs.Core
src.Services.MiningService:Clone().Parent = dirs.Services
src.Services.NodeService:Clone().Parent = dirs.Services
src.Tables.Play:Clone().Parent = dirs.Tables
src.Security.SecurityConfig:Clone().Parent = dirs.Security
root.Parent = SS

local function req(mod) -- 8장 (9)(h): task.spawn + os.clock() 5초 상한, 멈추면 사본 폴더를 지워서 끝낸다
	local done, ok, res = false, nil, nil
	task.spawn(function()
		ok, res = pcall(require, mod)
		done = true
	end)
	local t0 = os.clock()
	while not done do
		if os.clock() - t0 > 5 then
			root:Destroy()
			error("watchdog: require " .. mod.Name)
		end
		task.wait()
	end
	if not ok then
		root:Destroy()
		error(res)
	end
	return res
end
local M = req(dirs.Services.MiningService)
local N = req(dirs.Services.NodeService)
local PlayCopy = req(dirs.Tables.Play) -- 읽기만 한다(대입하지 않는다)
local SC = req(dirs.Security.SecurityConfig)
local G = SC.Mining.DEAD_NODE_GRACE -- 출력하지 않는다
local gOk = type(G) == "number" and G == G and G > 0 and G < math.huge -- 이 불리언만 적는다

local T = 100
local sigs, fired, counts = {}, {}, {}
local function clear()
	table.clear(sigs)
	table.clear(fired)
	table.clear(counts)
end
local nodes = {}
local zoneOpen = true
M._deps = {
	clock = function()
		return T
	end,
	tables = PlayCopy,
	securityConfig = SC,
	remotes = {
		fire = function(_, _, state, nodeId, reason)
			table.insert(fired, tostring(state) .. "/" .. tostring(nodeId) .. "/" .. tostring(reason))
		end,
		fireNear = function() end,
	},
	enforcement = {
		signal = function(_, name, d)
			table.insert(sigs, tostring(name) .. ":" .. tostring(d))
		end,
	},
	testLog = {
		count = function(_, key, n)
			counts[key] = (counts[key] or 0) + n
		end,
		event = function() end,
	},
	sessionMetrics = { max = function() end, add = function() end },
	movementGuard = {
		verifyNow = function()
			return true
		end,
	},
	getParts = function()
		return { root = { Position = Vector3.zero } }
	end,
}
local fakeS = {
	NodeService = {
		getNode = function(id)
			return nodes[id]
		end,
		distanceTo = function()
			return 0
		end,
		noteNodeWait = function() end,
	},
	ZoneService = {
		isUnlocked = function()
			return zoneOpen
		end,
	},
	ToolService = {
		isPickaxeEquipped = function()
			return true
		end,
	},
}
M.Init(fakeS)
local keep = {} -- MiningService 의 players 표는 약한 키다. 가짜 플레이어를 여기에 붙잡아 둔다(놓으면 사라져 NotReady 가 된다)
local nextUid = -200 -- 실제 계정 번호를 쓰지 않는다
local function newPlayer()
	local p = { UserId = nextUid, SetAttribute = function() end }
	nextUid -= 1
	table.insert(keep, p)
	M.OnPlayerReady(p, nil)
	return p
end
```

- 가짜 의존은 모두 함수로 넣는다. 코드가 `d.getParts(player)`, `movementGuard().verifyNow(player, false)`, `zoneSvc.isUnlocked(player, zone)`을 함수로 부르고, `ToolService.isPickaxeEquipped`가 함수가 아니면 장착 안 함으로 본다(272줄). `securityConfig` 가짜에는 `Mining` 표가 꼭 있어야 한다(③과 ⑥이 바로 읽는다).
- 경계 사례는 뺄셈이 정확한 값으로 만든다(E2: `deadAt = 0`, `T = G`). 유예 안 사례는 G에 기대지 않게 `G / 2`를 쓴다.

| 번호 | 입력 | 기대(고친 뒤) | 고치기 전 |
|---|---|---|---|
| E1 유예 안 | `p1 = newPlayer()`, `nodes[7] = { id = 7, alive = false, zone = 1, deadAt = 100 }`, `T = 100 + G / 2`, `M.startMining(p1, 7)` | 반환 `false, "NodeGone"`. `sigs` 0건. `fired` = `{ "Idle/0/NodeGone" }`. `counts.stop_NodeGone` = 1 | `sigs` = `{ "MINE_NONODE:dead" }` → 실패 |
| E2 경계 그 자체 | 같은 노드, `nodes[7].deadAt = 0`, `T = G`(경과가 뺄셈 오차 없이 정확히 G) | `sigs` 0건, 반환 `false, "NodeGone"` | 실패 |
| E3 경계 바로 안 | `deadAt = 100`, `T = 100 + G - 0.01` | `sigs` 0건 | 실패 |
| E4 경계 바로 밖 | `deadAt = 100`, `T = 100 + G + 0.01` | `sigs` = `{ "MINE_NONODE:dead" }`, 반환 `false, "NodeGone"`, `fired` = `{ "Idle/0/NodeGone" }` | 통과(지킴) |
| E5 없는 id | `nodes[8]`은 비워 둔다, `T = 100`, `M.startMining(p1, 8)` | `sigs` = `{ "MINE_NONODE:missing" }`, `fired` = `{ "Idle/0/NodeGone" }` | 통과(지킴) |
| E6 죽은 시각을 모름 | `nodes[7].deadAt`을 `nil`, `0/0`, `math.huge`, `"100"`(문자열)로 바꿔 가며 `T = 100` | 넷 모두 `sigs` = `{ "MINE_NONODE:dead" }` | 통과(지킴) |
| E7 시계가 거꾸로 | `deadAt = 100`, `T = 99.5` | `sigs` = `{ "MINE_NONODE:dead" }` | 통과(지킴) |
| E8 유예 키가 이상함 | `M._deps.securityConfig = { Mining = { RANGE_SLACK = SC.Mining.RANGE_SLACK, DEAD_NODE_GRACE = v } }`, `v`는 `nil`, `0`, `-1`, `0/0`, `math.huge` 하나씩. 입력은 E1과 같다(`deadAt = 100`, `T = 100 + G / 2`). 끝에 `M._deps.securityConfig = SC`로 되돌린다 | 다섯 모두 `sigs` = `{ "MINE_NONODE:dead" }`(키가 빠지거나 0이면 옛 동작) | 통과(지킴) |
| E9 세션 중 | `p2 = newPlayer()`, `nodes[9] = { id = 9, alive = true, zone = 1 }`, `T = 100`에 `M.startMining(p2, 9)`, 이어 `nodes[7] = { id = 7, alive = false, zone = 1, deadAt = 100 }`, `T = 100 + G / 2`에 `M.startMining(p2, 7)` | 첫 호출 `true`, 둘째 `false, "NodeGone"`. `fired` = `{ "Mining/9/", "Idle/0/NodeGone" }`. `sigs` 0건. `M.getSession(p2) == nil`. `counts.stop_NodeGone` = 1 | 둘째에서 `sigs` 1건 → 실패 |
| E10 살아 있는 노드 | `p3 = newPlayer()`, `T = 100`, `M.startMining(p3, 9)` 두 번 | 둘 다 `true`. `fired` = `{ "Mining/9/" }` 한 건(둘째는 킵얼라이브라 보내지 않는다). `sigs` 0건 | 통과(지킴) |
| E11 존 잠김 | `p4 = newPlayer()`, `zoneOpen = false`, `M.startMining(p4, 9)`. 끝에 `zoneOpen = true` | `false, "Error"`. `sigs` = `{ "MINE_NONODE:locked" }`. `fired` = `{ "Idle/0/Error" }` | 통과(지킴) |
| E12 맞물림 | 아래 조각. NodeService 사본이 적고 MiningService 사본이 읽는다. 두 사본이 같은 가짜 시계 `T`를 쓴다 | (가)~(마)가 모두 참, 태그 수가 시작 때와 같다 | (나)·(다)가 거짓 → 실패 |
| E13 설정 검사 | 아래 조각 | `SC.validate()` 빈 목록, `gOk` 참, 키를 뺀 사본·큰 값·음수에서 그 키의 메시지가 한 건씩 | 원본 사본으로는 키 메시지가 없다 → 실패 |
| E14 정적 | 아래 목록 | 모두 기대대로 | 해당 없음 |

E12 조각(require가 끝난 뒤의 이 본문은 `task.wait` 없이 한 덩어리로 돌리고, 같은 덩어리 안에서 `root`를 지운다. `OreNode` 태그가 붙는 모델이 생기기 때문이다):

```lua
local tagBefore = #CollectionService:GetTagged("OreNode") -- Edit 기대 0
local tpl = Instance.new("Folder")
tpl.Name = "Tpl"
tpl.Parent = root
local model = Instance.new("Model")
model.Name = "Ore_" .. Config.Zones[1].oreIds[1] .. "_V1"
local part = Instance.new("Part")
part.Anchored = true
part.Parent = model
model.Parent = tpl
local nf = Instance.new("Folder")
nf.Name = "NodesCopy"
nf.Parent = root
N._deps = {
	clock = function()
		return T
	end,
	tables = PlayCopy,
	isStudio = false,
	templates = tpl,
	nodesFolder = nf,
	players = function()
		return {}
	end,
}
N._registerSlots({ { key = "K1", cframe = CFrame.new(0, -500, 0), zone = 1, band = "Entrance", forcedGrade = 1 } })
local rec = N._spawnInto(N._slot("K1"))
T = 49
N.damageNode(rec.id, rec.hp * 0.5, { userId = -101 })
local a = rec.alive == true and rec.deadAt == nil -- (가) 깨지 않은 타격 뒤에는 칸이 없다
T = 50
N.damageNode(rec.id, rec.hp + 1, { userId = -101 })
local b = rec.alive == false and rec.deadAt == 50 -- (나) 깬 시각이 그대로 적힌다(대입이라 정확히 같다)
M.Init({ NodeService = N, ZoneService = fakeS.ZoneService, ToolService = fakeS.ToolService })
local p5 = newPlayer()
clear()
T = 50 + G / 2
local r1, r2 = M.startMining(p5, rec.id)
local c = r1 == false and r2 == "NodeGone" and #sigs == 0 and fired[1] == "Idle/0/NodeGone" -- (다) 가짜 기여자 -101 이 깼어도 조용하다
clear()
T = 50 + G + 0.01
M.startMining(p5, rec.id)
local d = #sigs == 1 and sigs[1] == "MINE_NONODE:dead" -- (라) 유예가 지나면 전처럼 신호
local oldId = rec.id
local fresh = N._spawnInto(N._slot("K1")) -- 리스폰과 같은 함수
clear()
M.startMining(p5, oldId)
local e = N.getNode(oldId) == nil and fresh ~= nil and fresh.id ~= oldId and fresh.alive == true and #sigs == 1 and sigs[1] == "MINE_NONODE:missing" -- (마) 리스폰 뒤 옛 id 는 missing
root:Destroy()
local tagOk = #CollectionService:GetTagged("OreNode") == tagBefore
-- 돌려줄 값: a, b, c, d, e, tagOk (불리언만)
```

E13 조각(SecurityConfig는 깊게 동결돼 있으므로 깊은 복사본으로 `_validate`를 부른다. 값은 출력하지 않는다):

```lua
local function deepCopy(t)
	local o = {}
	for k, v in t do
		o[k] = if type(v) == "table" then deepCopy(v) else v
	end
	return o
end
local okEmpty = #SC.validate() == 0
local c1 = deepCopy(SC)
c1.Mining.DEAD_NODE_GRACE = nil
local c2 = deepCopy(SC)
c2.Mining.DEAD_NODE_GRACE = 1e6
local c3 = deepCopy(SC)
c3.Mining.DEAD_NODE_GRACE = -1
local m1, m2, m3 = SC._validate(c1), SC._validate(c2), SC._validate(c3)
local ok1 = #m1 == 1 and m1[1] == "Mining.DEAD_NODE_GRACE: 없거나 유한한 수가 아니다"
local ok2 = #m2 == 1 and m2[1] == "Mining.DEAD_NODE_GRACE: 허용 상한을 넘었다"
local ok3 = #m3 == 1 and m3[1] == "Mining.DEAD_NODE_GRACE: 허용 하한보다 작다"
-- 돌려줄 값: okEmpty, gOk, ok1, ok2, ok3 (불리언만)
```

E14 정적 검사(고친 Studio Source를 줄마다 읽는다. '주석을 뗀 줄'은 줄에서 `--`부터 끝까지를 떼고 센 것이다):

1. MiningService, 주석을 뗀 줄: `MINE_NONODE` 3줄(missing·dead·locked), 신호 인자 없는 `reject(P, Reason.NodeGone, now)` 1줄, `deadAt` 1줄(③ 안), `DEAD_NODE_GRACE` 1줄. 주석까지 세면 `MINE_NONODE` 4줄(지금과 같다. 8줄 머리 주석이 하나다), `DEAD_NODE_GRACE` 2줄(새 머리 주석이 하나다).
2. NodeService, 주석을 뗀 줄: `deadAt` 1줄이고 바로 앞 줄이 `rec.alive = false`다. `SetAttribute` 12줄, `removeAt` 2줄(둘 다 지금과 같다).
3. SecurityConfig: `DEAD_NODE_GRACE` 2줄(표 칸과 `range` 줄. 주석을 떼도 같다).
4. 세 파일 모두 `brokenAt` 0줄. 'TX' 바로 뒤에 'BEGIN'·'END'가 오는 표식 줄은 지금과 같다(MiningService는 `performHit`의 짝 2줄, NodeService·SecurityConfig는 0줄. 새 주석에는 0). `startMining` 본문(`function MiningService.startMining`부터 `function MiningService.stopMining` 전까지)에 `task.wait`·`WaitForChild`·`:Wait(` 0.
5. 미러를 쓴 뒤 `git -C departments/dev diff --numstat -- src/ServerScriptService/Server/Services/MiningService.luau src/ServerScriptService/Server/Services/NodeService.luau src/ServerScriptService/Server/Security/SecurityConfig.luau`가 MiningService `8 0`, NodeService `1 0`, SecurityConfig `2 0`이다(더한 줄, 지운 줄. 다른 줄이 바뀌지 않았다는 증거다). SecurityConfig의 diff 본문은 보고에 붙이지 않는다(값이 들어 있다).
6. RT-57 v1.2 전체 규칙을 고친 세 스크립트 범위로만 돌려(W4-29) FAIL 0, `[목록]` 줄 수가 고치기 전과 같다. NodeService는 원래 `pivotTo`·`cframeAssign` 예외 경로지만 새 줄은 어느 규칙에도 닿지 않는다.
7. 세 스크립트의 '길이 · 줄바꿈 수 · crc32'가 Studio와 미러에서 같다(8장 (3)). 미러는 Write 도구로 UTF-8(BOM 없음)·LF로 쓰고 끝 줄바꿈은 Source와 같게 한다(지금 세 파일 모두 줄바꿈 하나로 끝난다).
8. 끝에 `ServerStorage.__SelfCheck_S`가 없고, `OreNode` 태그 수가 시작 때와 같고(Edit 기대 0), shared 키가 0이다.

**확인 Play로 넘길 것**(4c 뒤 확인 Play. 지연 설정은 PM이 Play를 끈 Edit에서 넣고 회차가 끝나면 0으로 되돌려 읽는다, W4-04·W4-63. 정직한 회차·QA 회차·적대 시험은 서로 다른 Play다, T18-C02)

1. P1 첫 부팅: S를 고친 뒤 첫 Play의 Server 출력. 기대: BootCheck fail 0, '보안 설정 검사 실패' 오류 줄 0, 서비스 14개, `[SMT][Node][I] nodes ready nodes=192 slots=192`(`assertValid()`가 새 키와 `range` 줄을 통과).
2. P2 지연 0.25 한 방 홀드(QA 회차, W4-62 검수 ①): 새 Mock 프로필, QA `setTier`로 곡괭이 2단계, 입구 무리 (30, -50.1)에서 R2 15초 홀드 3번. 홀드마다 앞뒤로 `state.sec.totals.MINE_NONODE`, `state.remote.handled.MineStart`·`dropped`, `testLogDump`의 `counts.stop_NodeGone`, 깬 노드 수를 읽어 차이를 적는다. 기대: `MINE_NONODE` +0(통과 기준은 합 5 이하), `[SEC] MINE_NONODE` 줄 0, `stop_NodeGone`은 홀드마다 '깬 노드 − 1' 근처로 는다(경합이 실제로 났고 조용해졌다는 증거), `MineStart` 처리 수는 깬 노드 × 2 근처(원인 경로 확인용. 다르면 적기만 한다), `dropped` 0. `stop_NodeGone`이 늘지 않은 회차는 경합이 안 난 것이라 통과로 세지 않고 지연 0.15로 한 번 더 한다.
3. P3 지연 0 회귀(W4-62 검수 ②): P2와 다른 Play(지연 0)에서 같은 자리, 곡괭이 2단계로 R2 15초 홀드 2번. 기대: `MINE_NONODE` 0, `stop_NodeGone` 0 근처, `MineStart` 처리 수 ≈ 깬 노드 수(두 번째 전송 없음), 신호·드롭·오류 0.
4. P4 지연 0.25 정직한 15분 다시(G-16 2회차, W4-63. 새 Mock 프로필, 값을 바꾸는 QA 0): 기대: `MINE_NONODE` 5 이하(기대 0), G-16 상한표의 나머지 줄은 T18 F Play 4처럼 통과, 코인 정산 정확, `OreGained` = `NodeBroken` = `nodesBroken`, Client `MineState Mining` 수 ≈ 깬 노드 수. `stop_NodeGone`과 깬 노드 수를 같이 적는다(`stop_NodeGone`이 깬 노드 수를 크게 넘으면 클라이언트 쪽 원인을 적는다).
5. P5 공격 재현 V-109·RT-109(W4-62 검수 ③, 적대 시험 Play, 지연 0, Enforce 모드 revert, 사례마다 `state.sec.totals`·`state.remote`·`state.mining`·가방·코인을 앞뒤로 읽는다): Client 데이터모델에서 `Remotes.MineStart:FireServer(id)`로 (a) 근처 노드를 정상으로 깨고 `NodeBroken`을 받은 즉시(유예 안) 그 id로 1회 → `MINE_NONODE` +0, `Idle 0 NodeGone` 1번 (b) 같은 id로 유예가 지난 뒤·리스폰 전에 1회(시각은 정보보안 검토 파일 1.9절) → +1(`d=dead`) (c) 그 슬롯이 리스폰한 뒤 옛 id로 1회 → +1(`missing`). 리스폰은 QA `nodes`로 확인하거나 QA `forceRespawn { id }`로 만든다(시험자가 슬롯 가까이 서 있으면 자리 점유 연기로 리스폰이 미뤄져 옛 id가 `dead`로 남는다) (d) 발급된 적 없는 큰 id로 1회 → +1(`missing`) (e) 다른 노드를 깬 즉시 그 id로 한 프레임에 30회 → 핸들러까지 온 호출은 신호 0, 버킷을 넘는 호출은 `dropped`와 `REMOTE_RATELIMITED`로 잡힌다(기대 건수는 검토 파일 1.9절). 모든 사례에서 세션 미생성(`state.mining.active` false), 가방·코인 그대로. 같은 Play에서 RT-13(없는 id → 신호), RT-15(죽은 노드 → 거절·세션 미생성·가방 그대로. 신호는 요구하지 않는다), RT-14(`MINE_FAR`), RT-12(킵얼라이브 만료), RT-16, RT-05·RT-102(몰아 보내기)가 그대로 PASS다.
6. P6(선택, QA 회차, 지연 0.15) 남이 내 대상을 깬 경우: 곡괭이 1단계(돌 두 타)로 노드 N을 R2로 캐다가 QA `nodes`로 N의 hp가 한 번 줄어든 것을 본 직후 Server에서 QA `forceHit { nodeId = N, times = 1, userId = -101 }`로 깬다. 3번 되풀이한다. 기대: `MINE_NONODE` +0(T18 F Play 2의 같은 시험은 +2), 클라이언트는 다음 노드로 넘어간다, 보상 모드는 LastHit 그대로(바꾸지 않는다). 실제 2인은 T19 G-25다.

**지킬 것(깨뜨리면 안 되는 주 경로와 그 확인)**

- 살아 있는 노드의 시작·킵얼라이브·노드 바꾸기(⑦)와 타격 루프(`stepPlayer`)·파괴 블록(`performHit`)은 손대지 않는다. 확인: E9 첫 호출, E10, P4(코인 정산, `OreGained` = `NodeBroken` = `nodesBroken`, `Mining` 수 ≈ 깬 노드).
- 신호를 올리는 다른 경로는 그대로다: 없는 id(`missing`), 존 잠김(`locked`, `Reason.Error`), 유예가 지난 죽은 노드(`dead`), 거리(`MINE_FAR`), 핸들러 앞의 속도 제한. 확인: E4·E5·E11·E12 (라)(마), E14의 줄 수, P5 (b)~(e)와 RT-13·RT-14·RT-05·RT-102.
- 닫힌 쪽이 기본이다: 죽은 시각이 없거나 유한하지 않거나, 경과가 음수이거나, 유예 키가 없거나 0 이하·NaN·무한이면 신호를 올린다. 확인: E6~E8. 앞으로 `alive = false`를 쓰는 새 코드는 `deadAt`도 같이 쓴다(C4-F04, 코드 리뷰 항목).
- 응답 모양: 유예 안팎 모두 `MineState("Idle", 0, "NodeGone")` 한 번, 세션이 있으면 끝냄, `stop_NodeGone` +1, 반환 `(false, "NodeGone")`이다. 확인: E1·E4·E9.
- 부팅: `SecurityConfig.assertValid()`가 통과한다. 확인: E13(`validate()` 빈 목록), P1.
- 노드 속성 아홉 개와 복제: `deadAt`은 서버 표 칸이고 속성·이름이 아니다. 확인: E14(NodeService `SetAttribute` 줄 수 그대로), 확인 Play의 허용 목록 비교(C4-S11, unlisted 0).
- 리스폰: `removeAt`·`respawnAt`·`spawnInto`·`tryRespawn`은 그대로다. 확인: E14(`removeAt` 2줄 그대로), E12 (마).
- 시계: 죽은 시각과 판정 시각은 같은 `Core.Clock`이다(시험은 같은 가짜 시계, C4-F03). QA `advanceTime`이 시계를 옮기면 그 사이 판정이 유예 밖으로 갈 수 있다(신호 쪽이고 QA 회차에서만 생긴다).
- 비용: 죽은 노드 가지에서만 표 읽기 두 번과 뺄셈이 는다. 양보는 없다.
- 기록이 줄어드는 것은 받아들인다: 유예 안 거절은 `[SEC]` 줄·totals·점수·`Data.Security.Flags`에 남지 않고 TestLog `stop_NodeGone`에만 남는다. 남는 위험(남이 내 대상을 깰 때 왕복이 아주 크면 정직한 `MINE_NONODE`가 가끔 남는다, 클라이언트 버그가 유예 안 죽은 노드로 몰아 보내도 `MINE_NONODE`로는 안 보인다)은 정보보안 검토 1.5절대로 받아들이고 P2·P4의 `stop_NodeGone`으로 본다.

**부딪히는 점**

- 같은 파일의 다른 행: 없다. 4c에서 MiningService·NodeService·SecurityConfig를 고치는 행은 C4-14뿐이고, 같은 작업 S의 다른 행도 없다.
- 다른 작업: CA(C4-01~C4-06, `MiningFeedback`·`ActionController`), CB, CC(클라이언트), D(디자인)는 이 세 파일을 고치지 않는다. 클라이언트 고침은 서버로 가는 `MineStart`의 종류·횟수·간격을 바꾸지 않으므로(C4-S01) 이 고침의 전제(늦은 두 번째 `MineStart`가 유예 안에 닿는다)도 그대로다. P2의 'MineStart 처리 수 ≈ 깬 노드 × 2'가 크게 다르면 클라이언트 쪽 변화를 먼저 본다.
- 클라이언트 `MiningController`·`TargetSelector`(같은 노드 중복 `MineStart`의 뿌리)는 4c에서 고치지 않는다(W4-62). 고치려면 `MineState`의 `Idle`에 끝난 노드 id를 싣는 페이로드(계약) 변경이 필요하다(Q-04).
- B-02(W4-39, ④ `verifyNow`의 `OutOfRange`)는 4c에 넣지 않았고(W4-66), 이 고침은 ③만 바꾸므로 줄이 겹치지 않는다.
- SecurityConfig: T18-C07과 4c 공통 조건 C4-S03의 'SecurityConfig를 바꾸지 않는다'와 부딪힌다. 이 행만 예외다(C4-F02, Q-01).
- NodeRecord: 계획 4.4(`docs/plans/phase1-plan.md` 573줄)의 NodeRecord 칸 목록에 없는 칸을 더한다. PM 승인(Q-02)과 4c 뒤 문서 고침이 필요하다.
- 이름: 클라이언트 `MiningFeedback`에 지역 표 `brokenAt`이 있다. 서버 칸은 `deadAt`으로 해서 헷갈리지 않게 한다(서버 코드에 `brokenAt` 0줄).

**PM이 Q-02에서 ②(새 칸 없이 `removeAt`에서 구하기)를 고를 때만 바꿀 것**

- (3) NodeService를 고치지 않는다. 새 이름은 SecurityConfig 키 하나만 남는다.
- (2)의 `local since = …` 한 줄을 아래 세 줄로 바꾼다.

```lua
		local nodesCfg = playTables().Nodes
		local deadAt = if nodesCfg ~= nil and isFinite(node.removeAt) and isFinite(nodesCfg.brokenLinger) then node.removeAt - nodesCfg.brokenLinger else nil
		local since = if deadAt ~= nil then now - deadAt else nil
```

- Edit 사례의 `deadAt = x`는 `removeAt = x + PlayCopy.Nodes.brokenLinger`로 바꾸고, E2(경계 그 자체)는 뺀다(실수 뺄셈 오차). E12 (나)는 `math.abs((rec.removeAt - PlayCopy.Nodes.brokenLinger) - 50) < 1e-9`로 본다. E14는 MiningService의 `deadAt` 2줄(지역 변수), NodeService의 `deadAt` 0줄, diff 줄 수 MiningService `10 0`·NodeService `0 0`·SecurityConfig `2 0`으로 바꾼다.
- 판정이 연출 값(`brokenLinger`)과 계약 밖 칸(`removeAt`)에 묶이는 숨은 결합이 남아서 권고하지 않는다.

#### S가 다른 작업·문서와 맞물리는 것(이 절에서 고치지 않는다)

- PM(4c 뒤 문서 묶음, hq): `docs/plans/phase1-plan.md` 4.4의 NodeRecord 줄(573줄)에 `deadAt: number?`(서버 전용, `damageNode`가 깰 때 한 번 쓴다)를, 4.6 SecurityConfig 표의 Mining 줄에 `DEAD_NODE_GRACE`(키 이름만, 값은 security 레포)를 더한다. 웨이브 3 결정 2.4의 `MineStart` 줄은 '죽은 노드로 온 `MineStart`의 `MINE_NONODE`는 `DEAD_NODE_GRACE`가 지난 뒤만'으로 읽는다고 기준 문서에 적는다(C4-F09).
- 정보보안팀(security 레포, 4c 뒤): 기준서 §4.8 한 줄과 §9.2 `MINE_NONODE` 설명, 레드팀 계획 벡터 표 v1.2에 V-109·RT-109 줄(검토 파일 1.9절)을 더한다(C4-F09, W4-62 검수 ③).
- PM: 정보보안 검토 파일을 security 레포 `reviews/`로 옮기고 4c 고치기 워크플로(`ops/workflows/smt-wave4c-fix.js`)에 `secReviewPath` 또는 `secReviewFile`로 넘긴다. S 구현자가 값과 하한·상한을 그 파일 1.3절에서 읽는다.
- PM(확인 Play 묶음): 위 P1~P6을 넣는다. 정직한 회차(P4), QA 회차(P2·P3·P6), 적대 시험(P5)을 서로 다른 Play로 둔다.
- PM(4c 끝 전체 RT-57 스캔): S가 더하는 `[목록]` 줄은 0이다. 서버 뿌리의 기대 목록 줄 수는 S 때문에 바뀌지 않는다.
- 다음 고치기 후보(4c 밖): `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningController`의 `_newMachine.onMineState`가 노드 id 0인 `Idle`을 가장 최근 `sentNode`의 끝으로 보는 것이 같은 노드 중복 `MineStart`의 뿌리다. 계약(`MineState` 페이로드)을 바꿔야 해서 4c에서 하지 않는다(Q-04).

#### 이 절에서 PM이 정할 것

- Q-01 SecurityConfig 예외: C4-14가 `SecurityConfig.Mining`에 키 `DEAD_NODE_GRACE` 하나와 `validateConfig`의 `range` 한 줄을 더하는 것은 T18-C07·C4-S03과 부딪힌다. 선택지는 ① 이 행만 예외(키 하나 + `range` 한 줄, 다른 Security 파일 0) ② 값을 MiningService 지역 상수로 두기다. 권고는 ①이다(SecurityConfig 머리 규칙 3 '보안 숫자는 모두 여기', `RANGE_SLACK` 전례, `validate` 상한과 부팅 `assertValid()`가 따라온다). 이 절은 ①로 썼다.
- Q-02 죽은 시각의 출처: ① `NodeService.damageNode`에 `rec.deadAt = now`(NodeRecord 새 칸) ② `node.removeAt − Tables.Play.Nodes.brokenLinger`(새 이름 0, 행 계획의 권고). 정보보안 설계와 반박 검토가 ①을 권고해서 이 절은 ①로 썼다. 행 계획이 적은 칸 이름 `brokenAt`은 쓰지 않는다.
- 값의 자리: W4-62는 '값은 security 레포에만'이라고 했지만, SecurityConfig Source와 dev 미러는 글자까지 같아야 해서(8장 (3)) 값이 dev 레포(비공개)에도 들어간다. 지금 있는 다른 SecurityConfig 값도 같다. 권고는 '기준 문서·보고·노션·hq 계획에는 키 이름만, 값과 근거는 security 레포 검토 파일'로 읽는 것이다.
- Q-04 클라이언트 중복 `MineStart`는 4c에서 고치지 않고 다음 계약 개정 후보로만 적는 것을 권고한다(서버 유예로 보안 노이즈는 없어지고, 노드당 `MineStart` 약 두 번은 설계 간격 안이다).
- Q-06 V-109·RT-109는 4c 확인 Play의 적대 시험 Play(정직한 회차와 따로, 5분 안팎)에서 돌리는 것을 권고한다(W4-62 검수 ③을 4c 직후에 확인한다). T20은 정식 판정으로 둔다.
- P6(남이 내 대상을 깬 경우의 지연 QA 시험)을 확인 Play에 넣을지. 권고는 넣는 것이다(QA 회차에 5분 안팎. 실제 2인은 T19 G-25).
