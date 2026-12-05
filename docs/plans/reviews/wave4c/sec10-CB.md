### 10.x CB HUD·안내·화면 배율 쪽 고치기

- **맡은 경로(단위)**: 네 단위가 같은 시간에 자기 파일만 고친다(PM 실행 인자의 단위 표).
  - CB1 `StarterPlayer.StarterPlayerScripts.Client.Controllers.HudController`: C4-08, C4-07의 HudController 쪽.
  - CB2 `…Controllers.GuideController`: C4-07의 GuideController 쪽(가장자리 화살표), C4-09.
  - CB3 `ReplicatedStorage.Shared.UI.UIScaler`와 `ReplicatedStorage.Shared.UI.TouchLayout`: C4-10과 그 짝(W4-71. TouchLayout은 Scale 값 변경 연결 하나만).
  - CB4 `…Controllers.LoadingController`: C4-11. 설정 꼬리의 짝 행 C4-11b(SettingsController)는 CC2 몫이다(W4-73).
  - 미러는 `departments/dev/src/` 아래 같은 경로다. 이 다섯 파일 밖(SettingsController, ActionController, ShopController, SellReceipt, ToastController, MiningFeedback, NodeUi 포함)은 읽기만 한다.
- **고치는 순서(단위 안)**: ① 내 파일의 시작 서명이 아래 표와 같은지 본다 → ② 내 행의 '고치기 전' Edit 확인을 지금 Studio Source로 한 번 돌려 값을 적는다(실패해야 하는 사례가 실제로 실패하는지 본다) → ③ 미러를 고친다 → ④ Studio를 같은 글로 맞춘다(CB1은 C4-08 (1)(2)(3) 다음 C4-07 (1)(2), CB2는 C4-07 (3)(4) 다음 C4-09 (1)(2), CB3은 UIScaler (1)~(5) 다음 TouchLayout (6), CB4는 C4-11 하나) → ⑤ '고친 뒤' Edit 확인 → ⑥ 서명 대조와 RT-57(내 파일만). 행끼리 같은 줄을 고치지 않아 순서를 바꿔도 결과는 같다. 단위끼리는 파일이 달라 서로 기다리지 않는다(Edit 시험은 모두 사본과 가짜 폴더로 돌아 남의 고침에 영향을 받지 않는다).
- **더해도 되는 새 이름**: `HudController._barPlan`(C4-08의 순수 판정 함수 겸 시험 이음매. **PM 승인이 조건이다.** 승인하지 않으면 C4-08의 (다) 안으로 하고 새 이름은 0이다). 지역 이름(모듈 표에 넣지 않는다): UIScaler의 지역 함수 `prune`과 지역 표 `conns`의 칸 `removing`, TouchLayout.apply 안의 지역 변수 `scaleObj`, renderBag 안의 지역 변수 `seconds`·`recolor`·`flash`·`slots`. 그 밖의 새 인스턴스·속성·리모트·문자열 키·Config 칸·에셋 주소·QA 명령은 0이다.

#### CB 공통 (모든 행)

- **고치는 방법.** 아래 '앞' 블록을 '뒤' 블록으로 바꾼다. multi_edit의 old_string·new_string은 블록 글자 그대로다(탭 포함). '앞' 블록은 지금 파일에 꼭 한 번 나온다(dev c26526e 미러 사본에 모두 적용해 확인했다). 줄 번호는 c26526e 기준이라 고치는 동안 밀린다. 함수 이름과 '앞' 글로 찾는다.
- **주석 규칙.** 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 8자리 이상 이어진 숫자를 쓰지 않는다(0으로만 된 GUID를 코드·주석에 글자로 쓰지 않는다. digits8, W4-73). FireServer·InvokeServer·isStudio·JumpHeight·JumpPower·MoveTo·SetPrimaryPartCFrame·Random.new를 새로 쓰지 않는다. 아래 조각은 이 규칙을 지킨다(사본에 적용한 뒤 더한 줄을 검사해 걸린 줄 0을 확인했다).
- **서버 쪽은 바뀌지 않는다.** 다섯 파일 모두 NetClient 호출·리모트·속성 쓰기가 지금처럼 0줄이다. 공개 함수(`setActionChip`, `setShopBadgeForced`, `getActionChip`, `noteSellRequest`, `setOverride`, `UIScaler.compute`·`bind`·`current`·`refresh`, `TouchLayout.compute`·`apply`·`refresh`·`stop`·`scaleFor`)의 이름·인자·반환과 기존 이음매(`_deps`, `_load`, `_S`, `_renderBag`, `_fallbackOrigin`, `_edgeArrow`, `_visuals`, `_isManaged`, `_applyTo`, `_versionParts`)는 그대로다. 정보보안 조건: C4-S04(표시 전용), C4-S08(UI 배율), C4-S10(RT-57), C4-S13(Edit만).
- **시작 값과 끝 값.** 시작 값은 dev c26526e 미러이고 지금 Studio와 같아야 한다. 끝 값은 이 절의 '뒤' 블록을 글자 그대로 넣었을 때의 값이다(참고. 다르면 '뒤' 블록과 한 줄씩 대조한다. 실패 기준은 Studio = 미러다).

  | 단위 | Studio 경로 | 시작 길이·줄바꿈·crc32 | 끝 길이·줄바꿈·crc32(참고) | 고치는 행 |
  |---|---|---|---|---|
  | CB1 | `…Controllers.HudController` | 40716 · 1216 · dc71635a | 42480 · 1238 · 50251d7b | C4-08, C4-07 |
  | CB2 | `…Controllers.GuideController` | 22479 · 604 · 2223013c | 22788 · 604 · 77f0745b | C4-07, C4-09 |
  | CB3 | `ReplicatedStorage.Shared.UI.UIScaler` | 4743 · 159 · da437a31 | 5687 · 174 · 4519c93f | C4-10 |
  | CB3 | `ReplicatedStorage.Shared.UI.TouchLayout` | 9896 · 215 · 713caad8 | 10241 · 219 · 8de283f0 | C4-10의 짝(W4-71) |
  | CB4 | `…Controllers.LoadingController` | 12366 · 353 · 13fa8b9f | 12737 · 355 · aea5541c | C4-11 |

  행 하나만 넣었을 때의 값(검수가 나눠 볼 때): HudController C4-07만 40979 · 1218 · bf89767e, C4-08만 42217 · 1236 · aae54873. GuideController C4-07만 22592 · 604 · ae496005, C4-09만 22675 · 604 · d88d2922. C4-08을 (다) 안으로 하면 HudController 끝 값은 구현 때 다시 낸다.
- **RT-57.** `departments/security/requirements/rt57-patterns.md` v1.2 전체 규칙을 내 단위의 파일 범위로 돌린다(쓰는 법은 그 문서 1장). 기대 FAIL 0, 목록 0(다섯 파일 모두 클라이언트 복제 컨테이너다).
- **Edit 확인의 공통 머리.** 행마다 execute_luau(Edit) 한 번에 아래 머리를 붙이고 `UNIT`(내 단위 id)과 `SUB`만 바꾼다. 검수는 `UNIT`을 `"VCB1"`처럼 앞에 V를 붙인 이름으로 바꾼다. 한 호출 안의 모든 반복은 마감 `deadline` 하나를 같이 쓰고(8장 (9)(d)), 사본 require는 task.spawn·마감·task.wait 폴링으로 감싼다((9)(h)). 클라이언트 사본의 Init·Start는 부르지 않는다(결정 W3 2.6). 실제 플레이어는 쓰지 않는다((10). 플레이어가 필요하면 가짜 표). 돌려주는 글은 ASCII 한 줄이다. 본문이 오류여도 `run`이 사본 폴더를 지운다. 한 호출은 10초 안을 목표로 한다(GC 시험만 길어질 수 있다).

```lua
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local CTRL = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers
local UNIT = "CB1" -- 내 단위 id(CB1·CB2·CB3·CB4). 검수는 "VCB1" 처럼 앞에 V 를 붙인다
local ROOT = "__SelfCheck_" .. UNIT
local SUB = "C4_xx" -- 행·호출마다 바꾼다
local deadline = os.clock() + 20 -- 이 호출 하나의 마감(8장 (9)(d))
local root = SS:FindFirstChild(ROOT)
if root == nil then
  root = Instance.new("Folder")
  root.Name = ROOT
  root.Parent = SS
end
local box = Instance.new("Folder")
box.Name = SUB
box.Parent = root
local function cleanup()
  box:Destroy()
  if #root:GetChildren() == 0 then
    root:Destroy()
  end
end
local function req(mod) -- 사본 require(8장 (9)(h))
  local copy = mod:Clone()
  copy.Parent = box
  local res, err, done = nil, nil, false
  task.spawn(function()
    local ok, v = pcall(require, copy)
    if ok then res = v else err = tostring(v) end
    done = true
  end)
  local limit = math.min(os.clock() + 5, deadline)
  while not done do
    if os.clock() > limit then error("watchdog: require " .. mod.Name) end
    task.wait()
  end
  if res == nil then error("require failed: " .. mod.Name .. " " .. tostring(err)) end
  return res
end
local function run(body) -- 본문이 오류여도 사본 폴더를 지우고 ASCII 한 줄만 돌려준다
  local ok, res = pcall(body)
  cleanup()
  local text = if ok then tostring(res) else "error: " .. tostring(res)
  return (string.gsub(text, "[\128-\255]+", "?"))
end
local function count(s, needle) -- 글자 그대로 센다(패턴 아님)
  local c = 0
  local a, b = string.find(s, needle, 1, true)
  while a ~= nil do
    if os.clock() > deadline then error("watchdog: count") end
    c += 1
    a, b = string.find(s, needle, b + 1, true)
  end
  return c
end
local function near(a, b, e)
  return type(a) == "number" and math.abs(a - b) <= (e or 1e-4)
end
local function crc32(s) -- 계획 8장 (3)의 함수
  local t = {}
  for i = 0, 255 do
    local c = i
    for _ = 1, 8 do
      c = bit32.bxor(bit32.rshift(c, 1), if bit32.band(c, 1) == 1 then 0xEDB88320 else 0)
    end
    t[i] = c
  end
  local r = 0xFFFFFFFF
  for i = 1, #s do
    r = bit32.bxor(t[bit32.bxor(bit32.band(r, 0xFF), string.byte(s, i))], bit32.rshift(r, 8))
  end
  return bit32.bxor(r, 0xFFFFFFFF)
end
local function sig(src)
  return string.format("%d|%d|%08x", #src, select(2, string.gsub(src, "\n", "")), crc32(src))
end
local function gcCycle() -- GC 한 바퀴(CB3 만 쓴다). 0.1초마다 양보하고 마감을 지킨다
  local ref = setmetatable({}, { __mode = "v" })
  ref[1] = {}
  local n, slice = 0, os.clock()
  while ref[1] ~= nil do
    if os.clock() > deadline then error("watchdog: gcCycle") end
    for _ = 1, 1000 do
      n += #table.create(64, 0)
    end
    if os.clock() - slice > 0.1 then
      task.wait()
      slice = os.clock()
    end
  end
  return n
end
```

- **끝 점검.** `ServerStorage.__SelfCheck_<내 단위 id>`가 남지 않았다, `ServerStorage` 속성 0, 내가 만든 shared 키 0, Studio 저장·Play 0을 보고에 적는다.

#### C4-07 판매 코인·광석 칩의 출발점과 가장자리 화살표를 위 여백만큼 바로잡는다 (근거: W4-52, T18 G의 G-02와 K7-07. 위 여백 58은 9.7·9.8. 단위: HudController 쪽 CB1, GuideController 쪽 CB2)

- **원인(코드에서 확인한 것).**
  - HudController의 지역 함수 `worldToLayer`는 `camera:WorldToViewportPoint(position)`의 X·Y를 `toCanvasDp(E.flyLayer, …)`에 넘긴다. `toCanvasDp`는 `layer.AbsolutePosition`을 빼고 `UIScaler.current()`로 나눈다. WorldToViewportPoint는 화면 맨 위(상단 바 자리 포함)부터 잰 픽셀이고, AbsolutePosition은 위 여백(GuiInset)을 뺀 GUI 좌표다(HudFx는 ScreenInsets = CoreUISafeInsets. `ui_tree_dump.txt`의 `insets=Core`). 기준이 다른 두 값을 빼서 출발점이 위 여백 58px, 캔버스 단위로 58/s dp만큼 아래로 밀린다(이 PC의 s 0.9375에서 61.9dp, 폰의 s 1.0에서 58dp). T18 G 실측과 맞는다: 상인 뷰포트 y 267.1 → 칩 284dp이고, WorldToScreenPoint y 209.1이면 223.0dp다.
  - 부르는 곳은 둘이다: `onSellResult`(상인 `GetPivot().Position + (0, 3, 0)`), `onOreGained`(캐릭터 + (0, 2, 0)). 카메라 뒤(`v.Z <= 0`)면 nil이라 `fallbackOrigin`(N2)을 쓰고, 이 자리는 맞다(T18 G K7-07 (1)).
  - `GuideController.step`의 가장자리 화살표도 같은 식이다(확인했다). `camera:WorldToViewportPoint(anchorPos)`를 `Controller._edgeArrow(v, E.arrowCanvas.AbsolutePosition, s, rect)`에 넘기고, `_edgeArrow`가 `(v.XY − canvasAbs) / s`를 만든다(`E.arrowCanvas`도 HudFx.Canvas다). 그래서 위 HUD 띠 뒤에 숨은 대상은 '화면 안'으로 잘못 보아 화살표를 숨기고, 아래 여백 바로 위에 보이는 대상은 '화면 밖'으로 잘못 보아 화살표를 띄운다. T18에서는 재지 않았고 코드와 계산으로만 봤다.
  - dev/src 전체에서 월드 → 화면 변환은 이 두 줄뿐이다. TargetSelector의 GetMouseLocation·ViewportPointToRay는 둘 다 뷰포트 기준이라 맞고, `centerOf`·TouchLayout은 AbsolutePosition끼리 뺀다. 보고의 짐작과 같다.
- **자리.** CB1: HudController `worldToLayer`(c26526e 899~909줄). CB2: GuideController `step`의 화살표 줄(465줄)과 `Controller._edgeArrow` 머리 주석(167줄. 함수 본문은 그대로).
- **바꿀 내용.** 두 호출을 `WorldToScreenPoint`로 바꾼다. 이 값은 엔진이 위 여백을 빼 준 GUI 좌표라 AbsolutePosition과 기준이 같다(여백을 숫자로 쓰지 않고 엔진 값으로 읽는다). `GuiService:GetGuiInset()`을 직접 빼는 방법은 쓰지 않는다(서비스 변수와 줄이 늘고, WorldToScreenPoint는 ScreenInsets가 바뀌어도 AbsolutePosition과 같이 움직인다). 그대로 두는 것: `v.Z <= 0` 검사와 nil 반환, `toCanvasDp`, `fallbackOrigin`, 부르는 두 줄, `_edgeArrow` 본문(뒤집기·rect·각도), rect 값, `s = UIScaler.current()`. 새 시험 이음매는 더하지 않는다(두 줄은 모듈 지역 E에 닿아 지금 이음매로 직접 볼 수 없지만, 낱말 하나를 바꾸는 고침이라 소스 대조·엔진 전제·확인 Play로 충분하다고 정했다).

  (1) CB1 HudController `worldToLayer` 위 주석 두 줄:
앞:
```lua
local function worldToLayer(position)
```
뒤:
```lua
-- 월드 점을 FlyLayer 안의 dp 로 바꾼다. WorldToScreenPoint 는 위 여백(GuiInset)을 뺀 GUI 좌표라 layer.AbsolutePosition 과 기준이 같다(G-02).
-- 카메라 뒤(Z <= 0)면 nil 이고, 부르는 쪽이 fallbackOrigin 을 쓴다(N2 그대로).
local function worldToLayer(position)
```

  (2) CB1 HudController `worldToLayer`의 호출:
앞:
```lua
	local v = camera:WorldToViewportPoint(position)
```
뒤:
```lua
	local v = camera:WorldToScreenPoint(position)
```

  (3) CB2 GuideController `_edgeArrow` 머리 주석:
앞:
```lua
-- 가장자리 화살표(UI 스펙 5.5.2 의사코드). v = WorldToViewportPoint 결과(X, Y 픽셀, Z 깊이), canvasAbs = 캔버스 AbsolutePosition, s = 배율, rect = 허용 영역(캔버스 dp)
```
뒤:
```lua
-- 가장자리 화살표(UI 스펙 5.5.2 의사코드). v = WorldToScreenPoint 결과(X, Y 는 위 여백을 뺀 GUI 픽셀이라 canvasAbs 와 기준이 같다(G-02), Z 깊이), canvasAbs = 캔버스 AbsolutePosition, s = 배율, rect = 허용 영역(캔버스 dp)
```

  (4) CB2 GuideController `step`의 화살표 호출:
앞:
```lua
			local v = camera:WorldToViewportPoint(anchorPos)
```
뒤:
```lua
			local v = camera:WorldToScreenPoint(anchorPos) -- 위 여백(GuiInset)을 뺀 GUI 좌표(G-02)
```

  - 덧붙임(기록만): `_edgeArrow`는 rect 가운데를 중심으로 뒤집으므로, 카메라 정확히 뒤의 대상은 화살표 자리가 바뀐다(이 PC: 전 왼쪽 위 (24.0, 140.6)·−61도 → 뒤 아래 왼쪽 (197.1, 558.1)·220.7도. 스펙의 '정확히 뒤면 아래로'에 더 가깝다). 카메라 뒤이면서 뒤쪽 축보다 조금 위인 대상은 고친 뒤 화살표가 아래를 가리킬 수 있다. 뒤집기 중심은 이번에 바꾸지 않는다(W4-52 밖).
- **Edit 확인 사례.** 단위마다 한 호출이다.
  - CB1(공통 머리, `UNIT = "CB1"`, `SUB = "C4_07h"`): E1h 소스 대조, E2 엔진 전제, E4 `fallbackOrigin` 회귀.

```lua
return run(function()
  local out = {}
  local h = CTRL.HudController.Source
  out[#out + 1] = string.format("E1h hud=%d/%d", count(h, ":WorldToScreenPoint("), count(h, "WorldToViewportPoint"))
  local cam = workspace.CurrentCamera
  local inset = game:GetService("GuiService"):GetGuiInset()
  local p = cam.CFrame.Position + cam.CFrame.LookVector * 30
  local q = cam.CFrame.Position - cam.CFrame.LookVector * 30
  local sp, vp = cam:WorldToScreenPoint(p), cam:WorldToViewportPoint(p)
  local sq, vq = cam:WorldToScreenPoint(q), cam:WorldToViewportPoint(q)
  out[#out + 1] = string.format("E2 inset=(%.1f,%.1f) front=(%.2f,%.2f,%.2f) back=(%.2f,%.2f,%.2f) backZ=%.1f", inset.X, inset.Y, vp.X - sp.X, vp.Y - sp.Y, vp.Z - sp.Z, vq.X - sq.X, vq.Y - sq.Y, vq.Z - sq.Z, sq.Z)
  local H = req(CTRL.HudController)
  local function fo(cur, x, y)
    H._S.scaler = if cur == nil then nil else { current = function() return cur end }
    local v = H._fallbackOrigin(Vector2.new(x, y))
    return string.format("%.2f,%.2f", v.X, v.Y)
  end
  out[#out + 1] = "E4 " .. fo(1.5, 1920, 1080) .. " " .. fo(0.9375, 788, 617) .. " " .. fo(nil, 1920, 1080)
  return table.concat(out, " ")
end)
```

  - CB2(공통 머리, `UNIT = "CB2"`, `SUB = "C4_07g"`): E1g 소스 대조, E3 `_edgeArrow` 회귀.

```lua
return run(function()
  local out = {}
  local g = CTRL.GuideController.Source
  out[#out + 1] = string.format("E1g guide=%d/%d", count(g, ":WorldToScreenPoint("), count(g, "WorldToViewportPoint"))
  local G = req(CTRL.GuideController)
  local s = 0.9375
  local rect = { l = 24, t = 122, r = 788 / s - 96, b = 617 / s - 100 } -- 이 PC(788x617 캔버스 픽셀)
  local cases = { -- { 이름, v, 기대 { x, y, 각도 } 또는 nil(숨김) }
    { "A1", Vector3.new(400, 100, 10), { 423.88, 122.00, 10.30 } },
    { "A2", Vector3.new(400, 158, 10), nil },
    { "B1", Vector3.new(400, 500, 10), nil },
    { "B2", Vector3.new(400, 558, 10), { 420.51, 558.13, 170.56 } },
    { "C1", Vector3.new(394, 279.5, -10), { 197.06, 558.13, 220.65 } },
    { "C2", Vector3.new(394, 337.5, -10), { 24.00, 140.59, -61.03 } },
    { "D1", Vector3.new(394, 279.5, 10), nil },
  }
  local fails = 0
  for _, c in ipairs(cases) do
    local pos, ang = G._edgeArrow(c[2], Vector2.zero, s, rect)
    local w = c[3]
    local ok = if w == nil then pos == nil else (pos ~= nil and near(pos.X, w[1], 0.02) and near(pos.Y, w[2], 0.02) and near(ang, w[3], 0.02))
    if not ok then
      fails += 1
      out[#out + 1] = c[1] .. "=FAIL"
    end
  end
  out[#out + 1] = "E3 fails=" .. fails
  return table.concat(out, " ")
end)
```

  1. E1h·E1g 소스 대조(고치기 전 실패 → 고친 뒤 통과): CB1 고치기 전 `E1h hud=0/1`, 고친 뒤 `E1h hud=1/0`. CB2 고치기 전 `E1g guide=0/2`, 고친 뒤 `E1g guide=1/0`. 미러 파일의 수도 같아야 한다. 두 단위가 다 끝나면 dev/src 전체에서 `WorldToViewportPoint` 3건(코드 2 + 주석 1) → 0건, `:WorldToScreenPoint(` 0 → 2건이다(검수와 끝 점검이 본다).
  2. E2 엔진 전제(전후 같음): front와 back 모두 (inset.X, inset.Y, 0)과 차 0.01 이하이고 backZ가 음수다. Edit의 inset 값은 지금 모른다(구현 때 읽는다). 0이면 Edit에서는 차이를 보이지 못하므로 확인 Play P0에서 Client로 같은 식을 한 번 더 본다(기대 (0, 58, 0)).
  3. E3 `_edgeArrow` 회귀(본문이 안 바뀌어 전후 같음): `E3 fails=0`. 사례의 뜻: A는 위 HUD 띠 뒤의 점(A1 화면값 → 위 가장자리 y 122에 화살표, A2는 같은 점의 뷰포트값 → 숨김), B는 아래 여백 바로 위에 보이는 점(B1 화면값 → 숨김, B2 뷰포트값 → 아래 가장자리), C는 카메라 정확히 뒤(C1 화면값, C2 뷰포트값), D는 화면 가운데 대상(숨김. 주 경로). 호출 줄이 화면값을 넘기는지는 E1g가 본다. 차 0.02 이하(Vector2가 단정밀도다).
  4. E4 `fallbackOrigin` 회귀(전후 같음): `E4 640.00,432.00 420.27,394.88 960.00,648.00`(T18 G K7-07 (1)의 (420.3, 394.9)와 같다).
- **확인 Play로 넘길 것.** 이 PC는 788×675, 위 여백 58, s 0.9375다. 카메라는 Client에서 `BindToRenderStep`으로 매 프레임 CFrame을 써서 고정하고, 끝에 Unbind하고 CameraType을 Custom으로 되돌린다(T18 G가 쓴 방법). 기대값을 구하는 화면값은 그 Play의 Client에서 `camera:WorldToScreenPoint(…)`로 잰다.
  - P0: Client에서 E2와 같은 식을 돌린다. 기대 front·back 모두 (0, 58, 0), backZ 음수. Client 출력에 `[SMT][Hud]`·`[SMT][Guide]` 오류 줄 0.
  - P1(K7-07 다시, 코인): 상인이 화면 가운데쯤 보이게 12스터드 안에 서고 가방에 광석을 둔다(판매 직전 1초는 채굴하지 않는다). `PlayerGui.HudFx.Canvas.FlyLayer.ChildAdded`를 잇고 `Size.X.Offset == 20`인 첫 `Fly`(FlyingCoin)의 처음 Position(Offset X·Y)을 적은 뒤 E로 판다. 기대값 = (`camera:WorldToScreenPoint(상인:GetPivot().Position + Vector3.new(0, 3, 0))`의 X·Y − `FlyLayer.AbsolutePosition`) ÷ `HudFx.Canvas.Scale.Scale`(상인 = 태그 Merchant이고 Workspace 안의 첫 것). 기대: 차 1dp 이하. 고치기 전(T18 G)에는 y가 약 61.9dp 컸다. 끝에 연결을 끊는다.
  - P2(광석 칩): 화면 안에서 돌을 깨 OreGained가 올 때 `Size.X.Offset == 16`인 첫 Fly(OreChip)의 처음 Position과 (`WorldToScreenPoint(HumanoidRootPart.Position + Vector3.new(0, 2, 0))`의 X·Y − FlyLayer.AbsolutePosition) ÷ s를 비교한다. 기대: 차 1dp 이하.
  - P3(폴백 그대로): 카메라를 상인 반대쪽으로 고정하고 판다. 판매 순간 `camera:WorldToScreenPoint(상인 피벗 + (0, 3, 0)).Z <= 0`인지 같이 적는다(Z > 0이면 그 판은 무효로 하고 다시 한다). 기대: 첫 FlyingCoin의 Position = (FlyLayer.AbsoluteSize.X ÷ 2, AbsoluteSize.Y × 0.6) ÷ s = 이 PC에서 (420.3, 394.9)dp.
  - P4(가장자리 화살표, 가득 안내): QA `fillBag {}`로 가방을 채워 상인 안내를 켜고 상인에서 30스터드 넘게 떨어진다. 카메라를 고정한 자세마다 0.3초 넘게 두고 `HudFx.Canvas.EdgeArrow.Visible`·`Position`·`Pin.Rotation`을 읽어 비교값과 맞춘다. 비교값은 Client execute_luau에서 `require(Players.LocalPlayer.PlayerScripts.Client.Controllers.GuideController)._edgeArrow(camera:WorldToScreenPoint(Workspace.ClientFx.GuideAnchor.Position), HudFx.Canvas.AbsolutePosition, s, rect)`로 구한다(순수 함수다. 모듈 맨 위는 서비스와 표뿐이라 불러도 부작용이 없다. Init·Start·setOverride는 부르지 않는다. rect는 step과 같은 식: l 24, t 122, r = 캔버스 폭dp − 96(PC)·90(터치), b = 캔버스 높이dp − 100(PC)·150(터치)). 기대: (a) 상인이 화면 가운데 → 숨김. (b) 닻이 위 HUD 띠 뒤(캔버스 x 약 300~500, y 약 60~120dp) → 보임, 위 가장자리 y 122, 위치 차 1dp·각도 차 1도 이하(예: 닻 (420, 90)dp → (415.4, 122.0)·8.1도. 고치기 전에는 숨김이었다). (c) 상인이 카메라 뒤 → 보임, 위치 차 1dp 이하. (d) 닻이 화면에 보이되 아래 여백 바로 위(x 약 300~500, y 약 500~550dp) → 숨김(고치기 전에는 보였다. 예: (420, 520)dp → (416.5, 558.1)·171.6도).
  - P5(폰 843×390, 터치, s 1.0. CEO가 `폰844`를 골라 준 확인 Play): 입력 방식이 터치인지(`UserInputService:GetLastInputType()`이 Touch이고 ActionButton이 보인다)와 `HudFx.Canvas.Scale.Scale == 1`인지 먼저 적는다(키보드를 누르면 배율과 rect가 PC 식이 된다. Client execute_luau의 UIState는 게임 쪽 표와 다를 수 있어 쓰지 않는다). P1 한 번, P4 (b) 한 번(예: 닻 (421.5, 90)dp → (404.5, 122.0)·28.0도. 고치기 전 숨김), P4 (a) 한 번(상인이 화면 가운데(캔버스 약 (421.5, 137)) → 숨김. 고치기 전에는 (411.5, 182)·142.5도로 보였다. 폰은 허용 영역이 y 122~182dp뿐이라 이 차이가 가장 크게 보인다). 기대: 차 1dp 이하.
  - P6(UI 크기 작게·크게, C4-10이 들어간 빌드에서만): P1을 크기마다 한 번. 기대: 차 1dp 이하이고 `HudFx.Canvas.Scale.Scale == UIScaler.current()`. 둘이 다르면 G-02가 아니라 C4-10으로 적는다.
  - P7(CEO 눈, W4-53): 상인을 보며 팔면 코인이 상인 머리 근처에서 날아오르고, 돌을 깨면 광석 칩이 캐릭터 가슴께에서 가방으로 간다. 안내 대상이 위쪽 코인 알약 뒤에 숨으면 화살표가 HUD 바로 아래 위 가장자리에 붙는다. 상인을 등지고 걸으면 화살표가 아래나 옆 가장자리에 뜬다(카메라 뒤이면서 조금 위인 대상은 아래를 가리킬 수 있다. 결함으로 적지 않는다).
  - P8(T18M 실폰, 노치 있는 기기): P7을 눈으로 보고 `HudFx.Canvas.AbsolutePosition`과 `GetGuiInset()` 값을 W4-49 점검표와 같이 적는다(시뮬레이터 기기에는 좌우 노치 여백이 없다).
- **지킬 것.** 판매 코인·광석 칩: 출발점만 58/s dp 위로 옮겨진다. 도착점(`centerOf`로 잰 코인·가방 아이콘), 개수, 시간표(0.25초 시작, 0.04초 간격), ui_tick, 가방 Bump은 그대로다(P1·P2, E1h). 폴백: `v.Z <= 0` → nil → `fallbackOrigin` 길이 그대로이고 WorldToScreenPoint의 Z도 같은 깊이 값이다(P3, E2·E4). 화살표: 위 띠 뒤 대상은 이제 뜨고 아래 띠 위 대상은 이제 숨는다(의도한 변화. 9.4 VT14-1의 '4a 전과 같게 보인다'는 이 두 띠에서 맞지 않는다. P4·P5). 배율: 나누는 s는 `UIScaler.current()`라 C4-10이 없으면 UI 크기를 바꾼 화면에서 여전히 어긋난다(P6). 서버로 가는 것·속성·공개 함수는 바뀌지 않는다.

#### C4-08 판매 뒤 0.5초 비움과 가득 때 흰 번쩍을 다른 호출이 덮지 않게 한다 (근거: W4-52, T18 G의 G-03. 단위: CB1)

- **원인(코드에서 확인한 것).**
  - 두 번 불림: `HudController.Start`의 `watch`가 BagKg·BagCapacity·BagFull·StrLv가 바뀔 때마다 `renderBag`를 부른다(BagFull은 `renderBag` 뒤 `onBagFullAttr`). 서버 `BagService.present`는 값이 바뀐 속성만 BagKg → BagCapacity → BagValue → BagFull 순서로 한 번에 쓴다(`show`). 그래서 가득 가방을 팔 때(BagKg 10 → 0, BagFull true → false)와 가방이 가득 찰 때(BagKg 9 → 10, BagFull false → true) `renderBag`가 같은 프레임에 두 번 돈다.
  - 판매 비움: 첫 호출은 적재율이 줄어 `_sellSignal`이 `drainUntil`을 정하고 0.5초 트윈을 `play()`의 'fill' 칸에 건다. 둘째 호출은 `view.f == S.lastF`라 0.5초 조건(`view.f < S.lastF`)이 거짓이 되어 `ti(BarFill)`(0.15초 Quad Out)을 같은 칸에 다시 걸고, `play()`가 0.5초 트윈을 Cancel한다. T18 표본 0.298·0.013은 0.15초 Quad Out의 67·133ms 값(0.31·0.013)과 맞고, 0.5초 값(0.75·0.54)과는 안 맞는다.
  - 흰 번쩍: 돌만 캐면 kg가 용량과 같아진다(존 1 광석 1.0·1.2·1.5, BagFull은 '남은 용량 < 1.0'). 첫 호출(BagKg 10, `_bagView`가 kg ≥ cap − epsilon이라 이미 가득)이 흰색을 쓰고 0.3초 번쩍을 'flash' 칸에 건다. 둘째 호출은 가득 → 가득이라 번쩍은 다시 걸지 않지만 `E.fill.BackgroundColor3 = C[view.color]`(Red)를 조건 없이 써서 흰 시작색을 덮는다. T18은 첫 표본부터 ff4f63이었다. 이 관찰은 TweenService가 트윈 시작값을 첫 단계에서 읽을 때 코드와 맞는다(엔진 동작은 확인하지 못했다. E0이 판정 자료다). 보고의 짐작은 비움에는 맞고, 번쩍은 트윈끼리가 아니라 '색 바로 쓰기'가 덮는 것이다.
  - 신호 순서: 이 플레이스의 `workspace.SignalBehavior`는 레포에 없어 모른다. Immediate면 첫 호출이 BagFull의 옛 값을 보고, Deferred면 두 호출 모두 새 값을 본다. 고침은 두 경우 모두 맞다(E1의 E11·E12). 석탄이 섞여 kg < 용량에서 가득이 되는 경우는 Immediate면 지금도 번쩍이 보이고 Deferred면 지금도 덮인다.
  - 접속 때: `Start`는 `renderBag`를 다섯 번 부른다(watch 넷 + 끝의 `renderBag()`). 지금은 가방이 가득이면 둘째 호출이 번쩍을 덮는다. 고친 뒤에는 접속 때 흰 번쩍 0.3초가 실제로 돈다(이미 있는 아이콘 흔들기와 같이 돌고, 배너·소리는 지금처럼 없고, 대개 로딩 화면 아래에서 끝난다). **받아들인다**(번쩍 조건 `not S.wasFull`은 지금 코드 그대로이고, 덮이던 것이 풀린 것이다).
- **자리.** HudController 머리 주석의 이음매 목록 줄(20줄), 새 순수 함수 `Controller._barPlan`('순수 계산' 절의 `Controller._sellSignal` 바로 뒤), 지역 함수 `renderBag`의 info·drain·`E.fill` 블록(555~570줄).
- **바꿀 내용.** 앞: `renderBag`가 불릴 때마다 Fill 크기 트윈을 새로 걸고 색을 조건 없이 쓴다. 뒤: 판정을 `_barPlan(S, t, view, lowFx(), ti(barTime).Time)`으로 빼고 `renderBag`는 그 답대로만 그린다. (1) 적재율이 바뀐 호출만 크기 트윈을 새로 건다. 시간 판정은 지금과 같다(판매 창 안의 감소는 0.5초, 그 밖은 BarFill, 이펙트 줄이기 배율도 같다). (2) 가득이 이어지는 호출(가득 → 가득)은 색을 쓰지 않는다. 그 밖에는 남아 있는 번쩍 트윈(`live[E.fill].flash`)을 Cancel하고 지운 뒤 상태색을 쓴다(번쩍 도중 판매·가방 구매로 가득이 풀릴 때 빈 바가 빨강으로 끝나지 않게). (3) 번쩍 조건은 지금과 같다(가득이 처음 되고 이펙트 줄이기가 꺼져 있을 때). `_barPlan`은 `_sellSignal` 다음에 불려야 한다(`drainUntil`이 먼저 정해져야 0.5초가 된다). 그대로 두는 것: bagLabel·bump·shake·느려짐 칩·끝의 상태 저장 줄, 반환값 `became`, `onBagFullAttr`, `S`의 키(`_barPlan`은 기존 키 lastF·wasFull·drainUntil만 읽는다), UI 스펙 5.2(고칠 문장 없음).

  (1) 머리 주석의 이음매 목록:
앞:
```lua
-- 시험용 이음매(Edit 자체 점검만 쓴다): names, config, strings, format, theme, iconKit, uiState, net, sfx, player, playerGui, peers, now, merchant, scaler, touchLayout, 그리고 _fallbackOrigin(N2)
```
뒤:
```lua
-- 시험용 이음매(Edit 자체 점검만 쓴다): names, config, strings, format, theme, iconKit, uiState, net, sfx, player, playerGui, peers, now, merchant, scaler, touchLayout, 그리고 _fallbackOrigin(N2), _barPlan(G-03)
```

  (2) `_barPlan`(`_sellSignal` 끝 바로 뒤에 넣는다):
앞:
```lua
	st.drainUntil = t + DRAIN_SECONDS + 0.2
	return true
end
```
뒤:
```lua
	st.drainUntil = t + DRAIN_SECONDS + 0.2
	return true
end

-- 가방 바 그리기 판정(순수, G-03). 가득 가방 판매와 가득이 되는 순간에는 서버가 BagKg 와 BagFull 을 같은 프레임에 따로 써서 renderBag 가 연달아 두 번 불린다.
-- 뒤 호출이 앞 호출의 0.5초 비움 트윈과 흰 번쩍을 덮지 않게, 적재율이 바뀐 호출만 크기 트윈을 새로 걸고 가득이 이어지는 동안은 색을 다시 쓰지 않는다.
-- st = 상태 표(S. lastF·wasFull 은 renderBag 끝에서, drainUntil 은 _sellSignal 이 쓴다), view = _bagView 결과, low = 이펙트 줄이기, baseSeconds = BarFill 시간(줄이기 배율 적용).
-- 돌려주는 값: seconds(크기 트윈 시간. nil 이면 새로 걸지 않는다), recolor(남은 번쩍을 멈추고 상태색을 바로 쓴다), flash(흰 번쩍을 건다)
function Controller._barPlan(st, t, view, low, baseSeconds)
	local seconds = nil
	if view.f ~= st.lastF then
		local drain = st.drainUntil ~= nil and t < st.drainUntil and view.f < (st.lastF or 0)
		seconds = if drain then DRAIN_SECONDS else baseSeconds -- 판매 뒤에는 0.5초에 걸쳐 비운다
	end
	local flash = view.full and not st.wasFull and not low
	return seconds, not flash and not (view.full and st.wasFull), flash
end
```

  (3) `renderBag`의 블록(`local barTime` 줄과 그 위, `if E.bagLabel` 아래는 그대로):
앞:
```lua
	local info = ti(barTime)
	local t = now()
	if view.f < (S.lastF or 0) then
		Controller._sellSignal(S, t, "bag") -- Sell 요청 뒤 1초 안의 감소는 판매 결과로 본다(속성이 SellResult 보다 먼저 와도 0.5초에 걸쳐 비운다)
	end
	if S.drainUntil ~= nil and t < S.drainUntil and view.f < (S.lastF or 0) then
		info = TweenInfo.new(DRAIN_SECONDS, barTime.Style, barTime.Direction) -- 판매 뒤에는 0.5초에 걸쳐 비운다
	end
	if E.fill ~= nil then
		play(E.fill, info, { Size = UDim2.new(view.f, 0, 1, 0) }, "fill")
		E.fill.BackgroundColor3 = C[view.color]
		if view.full and not S.wasFull and not lowFx() then
			E.fill.BackgroundColor3 = C.White
			play(E.fill, TweenInfo.new(FLASH_SECONDS), { BackgroundColor3 = C.Red }, "flash")
		end
	end
```
뒤:
```lua
	local t = now()
	if view.f < (S.lastF or 0) then
		Controller._sellSignal(S, t, "bag") -- Sell 요청 뒤 1초 안의 감소는 판매 결과로 본다(속성이 SellResult 보다 먼저 와도 0.5초에 걸쳐 비운다)
	end
	local seconds, recolor, flash = Controller._barPlan(S, t, view, lowFx(), ti(barTime).Time) -- _sellSignal 다음에 부른다(drainUntil 이 먼저 정해져야 한다)
	if E.fill ~= nil then
		if seconds ~= nil then
			play(E.fill, TweenInfo.new(seconds, barTime.Style, barTime.Direction), { Size = UDim2.new(view.f, 0, 1, 0) }, "fill")
		end
		if recolor then
			local slots = live[E.fill]
			if slots ~= nil and slots.flash ~= nil then
				slots.flash:Cancel() -- 번쩍 도중 가득이 풀리면(판매, 가방 구매) 번쩍을 멈추고 새 색을 쓴다
				slots.flash = nil
			end
			E.fill.BackgroundColor3 = C[view.color]
		end
		if flash then
			E.fill.BackgroundColor3 = C.White
			play(E.fill, TweenInfo.new(FLASH_SECONDS), { BackgroundColor3 = C.Red }, "flash")
		end
	end
```

  (다) PM이 `_barPlan`을 승인하지 않을 때만 쓴다(새 이름 0). (1)·(2)는 하지 않는다. (3)의 '뒤'를 아래로 바꾸고, `renderBag` 끝의 `return became`을 `return became, seconds, recolor, flash -- 둘째~넷째 값은 Edit 자체 점검만 쓴다(watch 처리기는 반환을 쓰지 않는다)`로 바꾼다. 이때 Edit 확인은 E1의 사례를 가짜 속성(BagKg·BagCapacity·BagFull)과 `HC._S`(lastF·wasFull·drainUntil·sellWindowUntil·sellStartedAt를 사례의 st 값으로)로 바꿔 `HC._renderBag()`의 둘째~넷째 반환을 같은 기대값과 비교하고, E3(배선 기록기)는 하지 않는다.

```lua
	local t = now()
	if view.f < (S.lastF or 0) then
		Controller._sellSignal(S, t, "bag") -- Sell 요청 뒤 1초 안의 감소는 판매 결과로 본다(속성이 SellResult 보다 먼저 와도 0.5초에 걸쳐 비운다)
	end
	-- 같은 프레임에 두 번 불려도(서버가 BagKg 와 BagFull 을 따로 쓴다) 뒤 호출이 0.5초 비움과 흰 번쩍을 덮지 않게 한다(G-03)
	local seconds = nil -- 적재율이 바뀐 호출만 크기 트윈을 새로 건다
	if view.f ~= S.lastF then
		local drain = S.drainUntil ~= nil and t < S.drainUntil and view.f < (S.lastF or 0)
		seconds = if drain then DRAIN_SECONDS else ti(barTime).Time -- 판매 뒤에는 0.5초에 걸쳐 비운다
	end
	local flash = view.full and not S.wasFull and not lowFx()
	local recolor = not flash and not (view.full and S.wasFull) -- 가득이 이어지는 동안은 색을 다시 쓰지 않는다
	-- (이 아래 'if E.fill ~= nil then … end' 블록은 (3)의 '뒤'와 같다)
```

- **Edit 확인 사례.** 세 호출로 나눈다(E0은 실제로 0.1초 양보하므로 다른 시험과 섞지 않는다, 8장 (9)(c)). 모두 `UNIT = "CB1"`.
  1. **E0 신호 순서와 엔진 탐침(구현 전에 한 번. 판정 자료이고 문(門)이 아니다).** 공통 머리, `SUB = "C4_08e0"`. `workspace.SignalBehavior`는 읽기만 한다(Studio 설정은 CEO만 바꾼다, 3장 규칙 9).

```lua
return run(function()
  local TS = game:GetService("TweenService")
  local RED = Color3.fromRGB(255, 79, 99)
  local function mk(name)
    local f = Instance.new("Frame")
    f.Name = name
    f.BackgroundColor3 = Color3.new(1, 1, 1)
    f.Parent = box
    return f
  end
  local a, b, c = mk("A"), mk("B"), mk("C")
  local ta = TS:Create(a, TweenInfo.new(0.3), { BackgroundColor3 = RED })
  ta:Play()
  local tb = TS:Create(b, TweenInfo.new(0.3), { BackgroundColor3 = RED })
  tb:Play()
  b.BackgroundColor3 = RED -- 지금 renderBag 둘째 호출의 '색 바로 쓰기'
  local tc = TS:Create(c, TweenInfo.new(0.3), { BackgroundColor3 = RED })
  tc:Play()
  local tz = TS:Create(c, TweenInfo.new(0.15), { Size = UDim2.new(0.5, 0, 1, 0) })
  tz:Play() -- 지금 renderBag 둘째 호출의 '크기 트윈 새로 걸기'
  task.wait(0.1)
  local function g(f)
    return math.floor(f.BackgroundColor3.G * 255 + 0.5)
  end
  local text = string.format("signal=%s A=%d B=%d C=%d", tostring(workspace.SignalBehavior), g(a), g(b), g(c))
  for _, tw in ipairs({ ta, tb, tc, tz }) do
    tw:Cancel()
  end
  return text
end)
```

  읽는 법(Red의 G는 79, 흰색은 255):

  | A | B | C | 읽기 | 할 일 |
  |---|---|---|---|---|
  | 80~254 | 79 | A와 비슷 | 시작값을 첫 단계에서 읽는다(위 원인과 같다) | 고친다 |
  | 80~254 | A와 비슷 | A와 비슷 | 시작값을 Play() 때 읽는다. T18의 '번쩍 안 보임'이 코드로 설명되지 않는다 | 고친다(비움 원인은 숫자로 확인됐고 고침은 해가 없다). 값을 보고 questionsForPM에 적고 P3을 꼭 본다 |
  | 80~254 | 아무 값 | 255 | 새 크기 트윈이 같은 Frame의 색 트윈을 끊는다 | 고친다(둘째 호출이 크기 트윈도 걸지 않는다). 값을 보고에 적는다 |
  | 255 | 아무 값 | 아무 값 | Edit에서 트윈이 돌지 않는다 | 판정 못 함. 고치고 P3에 맡긴다 |

  2. **E1 순수 판정(고치기 전 실패 → 고친 뒤 통과).** 공통 머리, `SUB = "C4_08a"`. 고치기 전 사본에는 `_barPlan`이 없어 첫 사례에서 오류(`error: …`)가 난다. 고친 뒤 기대 `fails=0`.

```lua
return run(function()
  local HC = req(CTRL.HudController)
  local Cfg = req(RS.Shared.Config) -- 자식까지 복제된다
  local ui, eps = Cfg.Play.Ui, Cfg.Play.Bag.epsilon
  local function V(kg, cap, full) return HC._bagView(kg, cap, full, ui, eps) end
  local function key(s, r, f)
    return (if s == nil then "nil" else string.format("%.3f", s)) .. "/" .. tostring(r) .. "/" .. tostring(f)
  end
  local function draw(st, t, view, low, base) -- renderBag 과 같은 순서: 줄면 _sellSignal 먼저, 판정, 끝에 상태 옮김
    if view.f < (st.lastF or 0) then HC._sellSignal(st, t, "bag") end
    local k = key(HC._barPlan(st, t, view, low, base))
    st.lastF, st.wasFull = view.f, view.full
    return k
  end
  local fails, out = 0, {}
  local function expect(name, got, want)
    if got ~= want then
      fails += 1
      out[#out + 1] = name .. "=FAIL(" .. got .. ")"
    end
  end
  local st, v
  -- E1 가득 가방 판매, Immediate 순서(BagKg 먼저 -> BagFull)
  st = { lastF = 1, wasFull = true }; HC._sellRequested(st, 0)
  expect("E1a", draw(st, 0.1, V(0, 10, true), false, 0.15), "0.500/false/false")
  expect("E1b", draw(st, 0.1, V(0, 10, false), false, 0.15), "nil/true/false")
  -- E2 돌로 10/10, Immediate 순서
  st = { lastF = 0.9, wasFull = false }
  expect("E2a", draw(st, 0, V(10, 10, false), false, 0.15), "0.150/false/true")
  expect("E2b", draw(st, 0, V(10, 10, true), false, 0.15), "nil/false/false")
  -- E3 BagFull 먼저 -> BagKg
  st = { lastF = 0.9, wasFull = false }
  expect("E3a", draw(st, 0, V(9, 10, true), false, 0.15), "nil/false/true")
  expect("E3b", draw(st, 0, V(10, 10, true), false, 0.15), "0.150/false/false")
  -- E4 석탄 9.6 kg에서 가득, Immediate 순서
  st = { lastF = 0.84, wasFull = false }
  expect("E4a", draw(st, 0, V(9.6, 10, false), false, 0.15), "0.150/true/false")
  expect("E4b", draw(st, 0, V(9.6, 10, true), false, 0.15), "nil/false/true")
  -- E5 이펙트 줄이기에서 가득
  st = { lastF = 0.9, wasFull = false }
  expect("E5a", draw(st, 5, V(10, 10, false), true, 0.075), "0.075/true/false")
  expect("E5b", draw(st, 5, V(10, 10, true), true, 0.075), "nil/false/false")
  -- E6 판매, BagFull 먼저 -> BagKg
  st = { lastF = 1, wasFull = true }; HC._sellRequested(st, 0)
  expect("E6a", draw(st, 0.1, V(10, 10, false), false, 0.15), "nil/false/false")
  expect("E6b", draw(st, 0.1, V(0, 10, false), false, 0.15), "0.500/true/false")
  -- E7 평소·요청 없는 감소·판매 창 끝(회귀)
  st = { lastF = 0.3, wasFull = false }
  expect("E7a", draw(st, 0, V(4, 10, false), false, 0.15), "0.150/true/false")
  st = { lastF = 0.5, wasFull = false }
  expect("E7b", draw(st, 0, V(0, 10, false), false, 0.15), "0.150/true/false")
  st = { lastF = 1, wasFull = true }; HC._sellRequested(st, 0); HC._sellSignal(st, 0.1, "bag")
  expect("E7c", key(HC._barPlan(st, 0.81, V(0, 10, false), false, 0.15)), "0.150/true/false")
  -- E8 처음 그리기와 같은 값 다시 그리기(언어·StrLv 변경)
  expect("E8a", key(HC._barPlan({}, 0, V(0, 10, false), false, 0.15)), "0.150/true/false")
  expect("E8b", key(HC._barPlan({}, 0, V(10, 10, true), false, 0.15)), "0.150/false/true")
  expect("E8c", key(HC._barPlan({ lastF = 0.5, wasFull = false }, 0, V(5, 10, false), false, 0.15)), "nil/true/false")
  expect("E8d", key(HC._barPlan({ lastF = 1, wasFull = true }, 0, V(10, 10, true), false, 0.15)), "nil/false/false")
  -- E9 가득에서 가방 구매(BagCapacity 먼저 -> BagFull)
  st = { lastF = 1, wasFull = true }
  expect("E9a", draw(st, 0, V(10, 20, true), false, 0.15), "0.150/false/false")
  expect("E9b", draw(st, 0, V(10, 20, false), false, 0.15), "nil/true/false")
  -- E11 판매, Deferred 순서(두 호출 모두 마지막 값)
  st = { lastF = 1, wasFull = true }; HC._sellRequested(st, 0); v = V(0, 10, false)
  expect("E11a", draw(st, 0.1, v, false, 0.15), "0.500/true/false")
  expect("E11b", draw(st, 0.1, v, false, 0.15), "nil/true/false")
  -- E12 석탄 9.6 kg 가득, Deferred 순서
  st = { lastF = 0.84, wasFull = false }; v = V(9.6, 10, true)
  expect("E12a", draw(st, 0, v, false, 0.15), "0.150/false/true")
  expect("E12b", draw(st, 0, v, false, 0.15), "nil/false/false")
  -- E13 접속 때 가득(Start 의 다섯 번 호출)
  st = {}; v = V(10, 10, true)
  expect("E13a", draw(st, 0, v, false, 0.15), "0.150/false/true")
  for i = 2, 5 do
    expect("E13" .. i, draw(st, 0, v, false, 0.15), "nil/false/false")
  end
  -- E15 이펙트 줄이기에서 가득 가방 판매, Immediate 순서
  st = { lastF = 1, wasFull = true }; HC._sellRequested(st, 0)
  expect("E15a", draw(st, 0.1, V(0, 10, true), true, 0.075), "0.500/false/false")
  expect("E15b", draw(st, 0.1, V(0, 10, false), true, 0.075), "nil/true/false")
  return "fails=" .. fails .. " " .. table.concat(out, " ")
end)
```

  기대 글의 뜻은 '크기 트윈 시간(nil이면 새로 걸지 않음)/상태색을 쓰는지/흰 번쩍을 거는지'다. 옛 규칙(지금 코드)이면 E1b·E2b·E9b·E11b·E12b·E13의 둘째~다섯째가 모두 '0.150/true/false'(E5b·E15b는 '0.075/true/false')라서 앞 호출의 0.5초 비움과 흰 시작색을 덮는다. 위 사례의 기대값은 같은 식을 파이썬으로 옮겨 미리 맞춰 보았다(Studio에서는 돌리지 못했다).
  3. **E2 주 경로 회귀(전후 같음)와 E3 배선 기록기(고치기 전 실패 → 고친 뒤 통과).** 공통 머리, `SUB = "C4_08b"`. 기대: 고치기 전 `E2=true,true,true,true,true E3=FAIL(no _barPlan)`, 고친 뒤 `E2=true,true,true,true,true E3=PASS`. E3은 `renderBag`가 `_sellSignal` 다음에 `_barPlan`을 부르고 인자(S, t, view, lowFx(), BarFill 시간)를 맞게 넘기는지 본다. Fill에 실제로 쓰는 것(색 쓰기를 건너뛰는지)은 Edit에서 못 보므로 P1·P3은 꼭 돌린다.

```lua
return run(function()
  local Names = req(RS.Shared.Names)
  local Cfg = req(RS.Shared.Config)
  local Theme = req(RS.Shared.UI.Theme)
  local A = Names.Attr
  local function newHC() -- E 는 비어 있다(Start 를 부르지 않는다)
    local HC = req(CTRL.HudController)
    local b = { clock = 0, attrs = {} }
    HC._deps = {
      names = Names, config = Cfg, theme = Theme,
      uiState = { get = function(k) if k == "lowFx" then return false end return nil end },
      strings = {}, format = {}, iconKit = {},
      net = { on = function() end },
      sfx = { register = function() return true end, play = function() end },
      now = function() return b.clock end,
    }
    HC._load()
    HC._S.player = { GetAttribute = function(_, k) return b.attrs[k] end }
    return HC, b
  end
  local HC, b = newHC()
  local r = {}
  b.attrs[A.BagKg], b.attrs[A.BagCapacity], b.attrs[A.BagFull] = 9, 10, false
  r[1] = HC._renderBag() == false
  b.attrs[A.BagKg] = 10
  r[2] = HC._renderBag() == true
  b.attrs[A.BagFull] = true
  r[3] = HC._renderBag() == false and HC._S.wasFull == true and HC._S.lastF == 1
  b.clock = 1
  HC.noteSellRequest()
  b.clock = 1.05
  b.attrs[A.BagKg] = 0
  r[4] = HC._renderBag() == false and near(HC._S.drainUntil, 1.75, 1e-9) and HC._S.sellStartedAt == 1.05
  b.attrs[A.BagFull] = false
  r[5] = HC._renderBag() == false and HC._S.lastF == 0 and HC._S.wasFull == false
  local e2 = {}
  for i = 1, 5 do e2[i] = tostring(r[i]) end
  local head = "E2=" .. table.concat(e2, ",")
  local HC2, b2 = newHC() -- E3 은 새 사본
  local orig = HC2._barPlan
  if type(orig) ~= "function" then return head .. " E3=FAIL(no _barPlan)" end
  local rec = {}
  HC2._barPlan = function(st, t, view, low, base) -- renderBag 는 모듈 표에서 찾아 부르므로 이 기록기가 불린다
    local s, rc, f = orig(st, t, view, low, base)
    rec[#rec + 1] = { du = st.drainUntil, low = low, base = base, s = s, r = rc, f = f }
    return s, rc, f
  end
  b2.attrs[A.BagKg], b2.attrs[A.BagCapacity], b2.attrs[A.BagFull] = 9, 10, false
  HC2._renderBag() -- 1 처음 그리기
  b2.attrs[A.BagKg] = 10
  HC2._renderBag() -- 2 가득이 되는 호출
  b2.attrs[A.BagFull] = true
  HC2._renderBag() -- 3 같은 프레임 둘째 호출
  b2.clock = 1
  HC2.noteSellRequest()
  b2.clock = 1.05
  b2.attrs[A.BagKg] = 0
  HC2._renderBag() -- 4 판매 첫 호출(BagFull 아직 true)
  b2.attrs[A.BagFull] = false
  HC2._renderBag() -- 5 판매 둘째 호출
  HC2._barPlan = orig
  local ok = #rec == 5
    and near(rec[2].s, 0.15, 1e-6) and rec[2].r == false and rec[2].f == true
    and rec[3].s == nil and rec[3].r == false and rec[3].f == false
    and near(rec[4].du, 1.75, 1e-9) and rec[4].s == 0.5 and rec[4].r == false and rec[4].f == false
    and rec[5].s == nil and rec[5].r == true and rec[5].f == false
  for _, x in ipairs(rec) do
    ok = ok and x.low == false and near(x.base, 0.15, 1e-6)
  end
  return head .. " E3=" .. (if ok then "PASS" else "FAIL")
end)
```

  4. 소스 대조(고친 뒤): HudController Source에서 `play(E.fill, info` 0건(고치기 전 1), `function Controller._barPlan(` 1건(고치기 전 0), `E.fill.BackgroundColor3 = C[view.color]` 1건이고 그 줄이 `if recolor then` 블록 안에 있다(색을 조건 없이 쓰는 줄이 남지 않았는지).
- **확인 Play로 넘길 것.** 가방 바는 `PlayerGui.Hud.Canvas.StatusBlock.BagBar.Face.Track.Fill`이다. Client에서 RenderStepped로 매 프레임 `Fill.Size.X.Scale`·`Fill.BackgroundColor3`과 `os.clock()`을 적는다(15fps여도 된다).
  - P1(가득 가방 판매): QA `fillBag { fraction = 0.9 }` 뒤 `fillBag {}`로 9 → 10 kg을 addOre 한 번에 만든다(채굴과 같은 속성 순서다). 상인 12스터드 안에서 E. 기대: 바가 1.0에서 0까지 약 0.5초(0.45~0.55)에 걸쳐 준다. 줄기 시작한 뒤 약 67ms 표본 0.70~0.80, 약 133ms 표본 약 0.54, 0.5초 뒤 0. 색은 비우기 시작부터 초록(5fcd55). 고치기 전(T18 G)은 0.298·0.013이었다.
  - P2(가득이 아닌 가방, 약 5 kg 판매): P1과 같은 0.5초(지금도 0.5초인 경로라 회귀 확인).
  - P3(가득이 되는 순간): `fillBag { fraction = 0.9 }` 뒤 `fillBag {}`. 기대: BagFull이 켜진 뒤 0.3초 안 표본 가운데 하나 이상이 G 150 이상(흰색 쪽. 15fps면 약 185), 0.35초 뒤부터는 계속 ff4f63. bag_full 소리 1번, 가득 배너 1번, BagIcon 흔들기 1번은 지금과 같다.
  - P4(석탄 9.6 kg에서 가득): QA `clearBag` 뒤 `fillBag { oreId = "Coal" }`(빈 가방에서만 9.6 kg이 된다). 기대: P3과 같다. E0의 signal 값이 Immediate였으면 회귀 확인, Deferred였으면 이번에 고쳐지는 경우다.
  - P5(이펙트 줄이기 켬): 가득 때 번쩍 없이 바로 ff4f63, 광석 채움 약 0.075초. 판매 비움: 가득 가방은 지금 0.075초 → 고친 뒤 0.5초, 가득이 아닌 가방은 지금도 0.5초. 이펙트 줄이기에서 비움을 줄이지 않는 것은 UI 스펙 3.6('모든 시간 ×0.5')과 다르지만 지금 코드부터 그렇고 이 행 밖이다(기록만).
  - P6(번쩍 도중 판매, 할 수 있으면): 상인 12스터드 안에서 `fillBag {}` 직후 0.3초 안에 E. 기대: 바가 초록으로 0.5초에 걸쳐 비고 빨강으로 돌아가지 않는다. 도구 속도로 0.3초 안에 못 누르면 '못 봄'으로 적는다(Edit E1의 E6·E9로 갈음).
  - P7(회귀): 광석마다 바가 0.15초에 늘고 60%·90%에서 Gold·Orange, 느려짐 칩, 판매 연출(코인 카운트업 +0.35초 시작, 코인 비행 clamp(ceil(√합계), 3, 14)개, 영수증)이 T18 G와 같다. 가득(10/10)에서 가방 2단계 구매(코인은 QA `grantCoins`): 바가 0.15초에 0.5로 줄고 번쩍 없이 Red → Green, 라벨 Gold 0.4초. Client 출력의 `[SMT][Hud]` 오류 0.
  - P8(선택): 가방이 가득인 채 다시 접속해 로딩 화면이 닫히기 전후의 Fill 색을 매 프레임 적는다(접속 때 번쩍이 로딩 화면 아래에서 끝나는지). CEO 눈 확인 목록에 '포커스가 있는 60fps 화면에서 가득 때 흰 번쩍이 보이는지, 판매 뒤 바가 부드럽게 비는지'를 한 줄 넣는다.
- **지킬 것.** 크기 트윈을 적재율이 바뀐 호출에서만 건다. Fill.Size를 쓰는 곳은 `renderBag`뿐이고 Hud는 ResetOnSpawn이 꺼져 있어(덤프 `reset=0`) 리스폰 때 Fill이 새로 생기지 않는다(E2, P7). 가득이 이어지는 동안 색을 다시 쓰지 않는다. Fill 색을 쓰는 다른 코드는 없다(E1, P3). 번쩍 도중 가득이 풀리면 번쩍을 꼭 멈춘다. 안 멈추면 빈 바가 빨강으로 끝난다(E1의 E6·E9, P6). `_barPlan`은 `_sellSignal` 다음이다(E3, P1). 바뀌지 않는 것: 이펙트 줄이기의 BarFill 0.075초와 판매 비움 0.5초, 반환값 `became`, 가득 배너·소리(`onBagFullAttr`), 서버로 가는 것·속성·리모트. 새 코드가 `live[E.fill].flash`를 읽고 지운다(`live`는 약한 키 표지만 `E.fill`은 `E`가 붙잡아 사라지지 않는다).

#### C4-09 상인 앞 12~14스터드에서도 안내 핀을 남긴다 (근거: W4-54, T18 G의 K3-01. 단위: CB2)

- **원인(코드에서 확인한 것).** `GuideController._visuals`(141~153줄)가 핀·비콘·화살표를 한 번에 정한다. `near = d <= cfg.guideNearHide`(Config.Play.Ui.guideNearHide = 14), `sellHere = sel.kind == "merchant" and d <= cfg.sellRange and bagKg > 0`(Config.Play.Sell.rangeStuds = 12), 반환은 `pin = (not near) or sellHere`, `beacon = BEACON_KINDS[kind] and not near`, `arrow = not near`다. 그래서 상인이 대상이고 광석이 있어도 12 < d ≤ 14에서는 셋이 모두 false다. `step()`(유일하게 부르는 곳)은 이 값을 그대로 `E.pin.Enabled`, 비콘 Transparency, `E.arrow.Visible`에 쓴다. d는 HumanoidRootPart에서 상인 모델 `GetPivot().Position`까지다(`refresh`가 상인 대상의 target을 피벗으로 바꾼다). T18 G K3-01(13.8에서 셋 다 꺼짐, 11.5에서 핀이 '여기서 팔아요'로 다시 켜짐)과 같다. 머리 주석 6줄도 이 옛 규칙을 적고 있다.
- **자리.** GuideController `Controller._visuals`의 반환 표 `pin` 줄(148줄)과 머리 주석 6줄. `step`·`_select`·`_labelKey`·`refresh`는 고치지 않는다.
- **바꿀 내용.** 두 줄만 바꾼다(줄 수 그대로, 새 이름 0). `pin`을 '(not near) 또는 (상인 대상이고 BagKg > 0)'으로 한다. `sellHere` 계산, `beacon`, `arrow`, `sellHere` 반환은 그대로라 12 안의 문구 전환('여기서 팔아요')과 14 안의 비콘·화살표 숨김은 지금과 같다. 이 규칙은 bag_full 안내만이 아니라 '대상 종류가 상인이고 광석이 있으면' 모두에 걸린다(목표 3단계 first_sell 안내 포함). W4-54 문장과 지금 `sellHere` 규칙이 이미 종류 기준이라 맞춘 것이다. 빈 가방으로 상인을 안내할 때는 지금처럼 14 안에서 숨긴다. `pin` 식의 글자는 C4-18(디자인 문서)의 코드 대조가 그대로 찾으니 바꾸지 않는다.

  (1) 머리 주석:
앞:
```lua
--   상대가 14스터드(Config.Play.Ui.guideNearHide) 안이면 비콘·화살표를 숨기고, 핀도 숨긴다. 단 상인 앞(12스터드, BagKg > 0)에서는 핀이 남고 문구가 guide.sell_here 로 바뀐다.
```
뒤:
```lua
--   상대가 14스터드(Config.Play.Ui.guideNearHide) 안이면 비콘·화살표를 숨기고, 핀도 숨긴다. 단 대상이 상인이고 BagKg > 0 이면 14 안에서도 핀이 남고(W4-54), 상인 사거리(12스터드) 안에서는 문구가 guide.sell_here 로 바뀐다.
```

  (2) `_visuals`의 `pin` 줄:
앞:
```lua
		pin = (not near) or sellHere,
```
뒤:
```lua
		pin = (not near) or (sel.kind == "merchant" and (bagKg or 0) > 0), -- 상인이 대상이고 가방에 광석이 있으면 14 안에서도 핀을 남긴다(W4-54)
```

- **Edit 확인 사례.** 모두 `UNIT = "CB2"`.
  1. **E1~E3 순수 함수(한 호출, 공통 머리, `SUB = "C4_09a"`).** 고치기 전 `fail=4`(C1·C2·C3 실패, `S1_blank=20`), 고친 뒤 `fail=0`(`S1_blank=0`). 같은 식을 파이썬으로 돌려 앞 20·뒤 0과 사례 값을 미리 맞춰 보았다.

```lua
return run(function()
  local G = req(CTRL.GuideController)
  local cfg = { guideNearHide = 14, sellRange = 12 } -- Config.Play.Ui.guideNearHide, Config.Play.Sell.rangeStuds 와 같은 값
  local MER = { kind = "merchant", target = Vector3.zero }
  local function key(v)
    return tostring(v.pin) .. "/" .. tostring(v.beacon) .. "/" .. tostring(v.arrow) .. "/" .. tostring(v.sellHere)
  end
  local cases = { -- { 이름, sel, d, bagKg, 기대 pin/beacon/arrow/sellHere }
    { "C1", MER, 13, 5, "true/false/false/false" }, -- 지금 false/false/false/false
    { "C2", MER, 14, 5, "true/false/false/false" }, -- 경계. 지금 false/...
    { "C3", MER, 12.01, 0.5, "true/false/false/false" }, -- 지금 false/...
    { "R1", MER, 12, 5, "true/false/false/true" },
    { "R2", MER, 11.5, 5, "true/false/false/true" },
    { "R3", MER, 14.5, 5, "true/true/true/false" },
    { "R4", MER, 13, 0, "false/false/false/false" },
    { "R5", MER, 13, nil, "false/false/false/false" },
    { "R6", { kind = "node", target = Vector3.zero }, 13, 5, "false/false/false/false" },
    { "R7", { kind = "portal", target = Vector3.zero }, 13, 5, "false/false/false/false" },
    { "R8", { kind = "point", target = Vector3.zero }, 13, 5, "false/false/false/false" },
    { "R9", MER, nil, 5, "true/true/true/false" },
    { "R10", nil, 13, 5, "false/false/false/false" },
    { "R11", { kind = "shop" }, 13, 5, "false/false/false/false" },
    { "R12", MER, 5, 0, "false/false/false/false" },
    { "R13", { kind = "node", target = Vector3.zero }, 20, 5, "true/false/true/false" },
    { "R14", MER, 13, 0 / 0, "false/false/false/false" }, -- NaN: (NaN or 0) > 0 은 거짓
    { "R15", MER, 12, 0, "false/false/false/false" },
    { "R16", MER, 14.0001, 0, "true/true/true/false" },
  }
  local out, fail = {}, 0
  for _, c in ipairs(cases) do
    local got = key(G._visuals(c[2], c[3], cfg, c[4]))
    if got ~= c[5] then
      fail += 1
      out[#out + 1] = c[1] .. "=FAIL(" .. got .. ")"
    end
  end
  local blank = 0 -- S1: 상인·bagKg 5, d = 0~20 을 0.1 간격(201점)으로 쓸어 셋 다 꺼진 점의 수
  for i = 0, 200 do
    local v = G._visuals(MER, i / 10, cfg, 5)
    if not (v.pin or v.beacon or v.arrow) then blank += 1 end
  end
  if blank ~= 0 then fail += 1 end
  local lk = G._labelKey("merchant", nil, false) == "guide.merchant" and G._labelKey("merchant", nil, true) == "guide.sell_here"
  if not lk then fail += 1 end
  return "fail=" .. fail .. " S1_blank=" .. blank .. " labelKey=" .. tostring(lk) .. " " .. table.concat(out, " ")
end)
```

  2. **E4 step 경로의 실제 핀(필수. 한 호출, 공통 머리, `SUB = "C4_09b"`).** Play 없이 `step()`이 `vis.pin`을 `E.pin.Enabled`에 쓰는 연결, 길 안내를 끈 가득 안내(I6), 튜토리얼 상인과 반쯤 찬 가방(I5)을 지나는 사례는 이것뿐이다. Init·Start를 부르지 않는다. `peers.FxStepper` 스텁을 꼭 넣는다(없으면 `refresh`가 task.spawn 대체 반복을 띄워 편집 세션에 남는다). 끝에 `_S.ready = false`, `_deps = nil`로 되돌린다. 고치기 전 `fail=3`(I1·I5·I6), 고친 뒤 `fail=0`. 읽는 값은 '핀 Enabled/이름 칩 글자/비콘 Transparency'다.

```lua
return run(function()
  local G2 = req(CTRL.GuideController)
  local NamesM = req(RS.Shared.Names)
  local ThemeM = req(RS.Shared.UI.Theme)
  local gui = Instance.new("Folder")
  gui.Name = "Gui"
  gui.Parent = box
  local fxRoot = Instance.new("Folder")
  fxRoot.Name = "Fx"
  fxRoot.Parent = box
  local function part(name, size, pos, parent)
    local p = Instance.new("Part")
    p.Name = name
    p.Anchored = true
    p.CanCollide = false
    p.CanTouch = false
    p.CanQuery = false
    p.Size = size
    p.CFrame = CFrame.new(pos)
    p.Parent = parent
    return p
  end
  local merchant = Instance.new("Model")
  merchant.Name = "Merchant"
  merchant.PrimaryPart = part("Body", Vector3.new(4, 6, 4), Vector3.new(0, 3, 0), merchant)
  merchant.Parent = box
  local char = Instance.new("Model")
  char.Name = "Char"
  local hrp = part("HumanoidRootPart", Vector3.new(2, 2, 1), Vector3.new(20, 3, 0), char)
  char.Parent = box
  local attrs = { BagFull = true, BagKg = 5, GuideKind = "none", GuideTarget = Vector3.zero, TutorialStep = 10 }
  local fakePlayer = { Character = char }
  function fakePlayer:GetAttribute(n) return attrs[n] end
  local ui = { guideOn = true, lowFx = false, locale = "ko", inputMode = "MouseKeyboard" }
  G2._deps = {
    names = NamesM,
    theme = ThemeM,
    config = { Play = { Ui = { guideNearHide = 14 }, Sell = { rangeStuds = 12 } }, getObjectives = function() return {} end },
    strings = { get = function(k) return k end },
    format = { meters = function(d) return tostring(math.floor(d * 0.28 + 0.5)) .. "m" end },
    iconKit = { build = function() return Instance.new("Frame") end },
    uiState = { get = function(k) return ui[k] end },
    peers = { HudController = { setShopBadgeForced = function() end }, FxStepper = { add = function() end, remove = function() end } },
    merchant = merchant,
    fxRoot = fxRoot,
    now = function() return 0 end,
  }
  G2._load()
  local S2 = G2._S
  S2.player, S2.playerGui, S2.ready = fakePlayer, gui, true
  local function at(dist)
    hrp.CFrame = CFrame.new(dist, 3, 0) -- 상인 피벗 (0, 3, 0) 에서 dist 스터드
    G2.setOverride("c409", nil) -- refresh -> step 한 번
    local pin = gui:FindFirstChild("World_GuidePin")
    local beacon = fxRoot:FindFirstChild("World_GuideBeacon")
    local label = if pin ~= nil then pin.Root.Chip.Face:FindFirstChild("Name") else nil -- .Name 은 속성이라 FindFirstChild 로 찾는다
    return tostring(pin ~= nil and pin.Enabled) .. "/" .. (if label ~= nil then label.Text else "-") .. "/" .. (if beacon ~= nil then string.format("%.3f", beacon.Transparency) else "-")
  end
  local steps = {
    { "I1", function() return at(13) end, "true/guide.merchant/1.000" }, -- 지금 false//1.000
    { "I2", function() return at(11.5) end, "true/guide.sell_here/1.000" },
    { "I3", function() return at(20) end, "true/guide.merchant/0.625" },
    { "I4", function() attrs.BagFull, attrs.BagKg, attrs.GuideKind = false, 0, "merchant"; return at(13) end, "false/guide.merchant/1.000" },
    { "I5", function() attrs.BagKg = 3; return at(13) end, "true/guide.merchant/1.000" }, -- 지금 false/...
    { "I6", function() ui.guideOn = false; attrs.BagFull, attrs.BagKg, attrs.GuideKind = true, 5, "none"; return at(13) end, "true/guide.merchant/1.000" }, -- 지금 false/...
  }
  local out, fail = {}, 0
  local ok, err = pcall(function()
    for _, s in ipairs(steps) do
      local got = s[2]()
      if got ~= s[3] then
        fail += 1
        out[#out + 1] = s[1] .. "=FAIL(" .. got .. ")"
      end
    end
  end)
  S2.ready = false
  G2._deps = nil
  if not ok then error(err) end
  return "fail=" .. fail .. " " .. table.concat(out, " ")
end)
```

  3. 소스 대조(고친 뒤): GuideController Source에서 `pin = (not near) or sellHere,` 0건(고치기 전 1), `pin = (not near) or (sel.kind == "merchant" and (bagKg or 0) > 0)` 1건, `arrow = not near,`와 `beacon = BEACON_KINDS[sel.kind] == true and not near,`는 그대로 1건씩.
- **확인 Play로 넘길 것.**
  - P1(PC, 값으로): 새 Play에서 가방을 가득 채우고(QA `fillBag {}` 또는 실제 채굴) 상인 쪽으로 똑바로 걸어 들어가며 Client에서 0.1초마다(20초 상한) 적는다: 상인 거리(HumanoidRootPart → 태그 Merchant 모델 `GetPivot().Position`), `PlayerGui.World_GuidePin.Enabled`, 핀 `Root.Chip.Face`의 `Name` 라벨 글자, `Workspace.ClientFx.World_GuideBeacon.Transparency`, `PlayerGui.HudFx.Canvas.EdgeArrow.Visible`. 기대: d > 14 핀 켜짐('상인' + 거리), 비콘 0.55~0.70(이펙트 줄이기면 0.65), 화살표는 상인이 화면 밖일 때만. 12 < d ≤ 14 핀 켜짐('상인' + 거리), 비콘 1, 화살표 꺼짐. d ≤ 12 핀 켜짐('여기서 팔아요'), 비콘 1, 화살표 꺼짐. **BagFull이 true이고 BagKg > 0인 걷기 표본 가운데 셋 다 꺼진 표본 0**(T18 G는 13.8에서 셋 다 꺼졌다). 핀은 FxStepper 30Hz로 갱신돼 표본보다 한 번 늦을 수 있으니 12±0.5와 14±0.5 표본은 글자·비콘 판정에서 뺀다. 판매 모드는 UIState 대신 PC `KeyHint` 글자('판매 …')나 ActionButton 모양으로 판정한다(Client execute_luau의 UIState가 게임 쪽 표와 같은지 확인되지 않았다). QA teleport로 옮기면 2초 기다린 뒤 읽는다.
  - P2: P1을 끝낸 자리(d ≤ 12, 핀 글자 '여기서 팔아요')에서 E로 판다. 기대: 서버 Sell 1번·영수증 1번. 판매 직후 영수증(`World_SellReceipt`)이 떠 있는 동안 BagKg가 0이라 14 안에서 핀이 꺼진다. 회귀: 12~14에서 E 3번 → Sell 0건, 토스트 0건(지금도 사거리 밖은 조용히 무시한다. ActionController `onInteract`).
  - P3(K3-01의 못 본 부분): 설정에서 길 안내를 끄고 P1을 한 번 더. 기대: 가득 안내 핀이 남고 12~14에서도 켜짐, 비콘·화살표는 14 안에서 꺼짐.
  - P4(선택): 목표 3단계(first_sell, 안내 merchant)에서 가방을 반만 채운 채(QA `tutorialSet`·`fillBag { fraction = 0.5 }`) 상인 12~14에 서면 핀 켜짐 '상인'. 빈 가방이면 14 안에서 핀 꺼짐(지금과 같음). 영어로 바꾸면 'Merchant'와 'Sell here'.
  - P5(CEO 눈, W4-53. 캡처 도구가 월드 GUI를 그리지 않는다): 가득 가방으로 상인에게 걸어갈 때 핀이 끊기지 않고, 12~14에서 '상인'과 거리, 12 안에서 '여기서 팔아요'로 바뀌는지. 상인 이름표와 겹쳐 보기 나쁘지 않은지(12 안·14 밖과 같은 모양이다).
  - P6: 이 Play 동안 서버 신호·드롭·오류 0, Output의 `[SMT][Guide]` 경고 0. GuideController는 서버로 아무것도 보내지 않는다.
  - 기록: 노드 대상의 10~14 빈 구간(첫 돌 14 안에서 핀이 사라진 뒤 채굴 사거리 10까지)은 W4-54 밖이라 그대로 남는다. 확인 Play 보고에 '설계대로'라고 적는다.
- **지킬 것.** 비콘·화살표의 14 안 숨김, 12 안의 문구 전환, 대상 고르기(`_select`)와 우선순위, 길 안내 끔은 바뀌지 않는다(E1 회귀 사례, E4의 I2·I3·I4). 12~14에서 핀과 상인 이름표(`World_MerchantTag`)가 같이 보이는 것은 12 안·14 밖과 같은 모양이라 새 배치가 없다(P5). 30Hz `step`의 비용 변화 없음(불린 식 하나). 서버 호출·리모트·속성·문구 키·Config 칸 변화 0. `GuideTarget`·`GuideKind`는 읽기만 한다(정보보안 C4-S04).

#### C4-10 UIScaler가 관리 대상 UIScale을 강한 표로 들고 빠진 것을 지운다, TouchLayout이 배율 변경을 따른다 (근거: W4-40·W4-47·W4-60·W4-71, D-02(T18 D·G·H·IA). 단위: CB3)

- **원인(코드에서 확인한 것).**
  - `UIScaler.luau` 26줄 `local scales = setmetatable({}, { __mode = "k" })`가 관리 대상 UIScale을 약한 키로만 든다. 등록은 `bind`의 훑기와 `DescendantAdded` 처리기이고, `refresh`는 이 표를 돌며 Scale과 `Canvas.Size`를 쓴다. 인스턴스의 Lua 값(프록시)은 Lua에서 아무도 붙잡지 않으면 인스턴스가 PlayerGui에 살아 있어도 가비지 컬렉션에 걷히고, 그때 약한 키 항목도 지워진다(나중에 FindFirstChild로 찾으면 새 프록시가 나와 표의 키와 다르다).
  - 그래서 다른 모듈이 같은 프록시를 붙잡은 10개만 따라온다: `MiningFeedback.buildFloat`의 풀 항목 scale(`World_FloatText` 8), `NodeUi._build`가 돌려준 표의 scale(`World_NodeHp`), `ShopController._bind`의 `ui.scale`(Shop 캔버스. Scale 변경 신호도 잇는다). 아무도 붙잡지 않는 8개는 첫 가비지 컬렉션 뒤 빠진다: Hud·HudFx·Loading·Settings·Toasts의 `Canvas.Scale`(TouchLayout의 `currentScaleOf`는 refresh 때 잠깐 읽고 버린다. GuideController는 HudFx의 Canvas 프레임만 든다), `GuideController.ensurePin`·`HudController.buildMerchantTag`·`SellReceipt.ensureBoard`의 지역 변수 `scaleObj`. T18 H·IA의 '10/18'과 같은 묶음이다. G의 9/18(Shop 캔버스도 빠짐)은 ShopController가 Early가 아니라 DataLoaded 뒤에 Start해서, 첫 bind와 `_bind` 사이에 첫 가비지 컬렉션이 있으면 Shop의 Scale도 새 프록시를 잡는 것으로 읽는다(코드 근거, 측정은 못 했다).
  - 접속 때는 `bind`가 바로 `refresh`하므로 18개가 다 맞고, 첫 가비지 컬렉션(H 실측 3.4초) 뒤의 refresh(UI 크기, 입력 방식, 화면 크기, 카메라 변경)부터 8개가 옛 값에 남는다. 묶음 D 보고의 첫 짐작(refresh 경로가 안 돈다)은 아니다: `SettingsController.applyDerived`가 `UIState.set("userScale")`을 부르고 UIScaler가 그 신호에 `refresh`를 이어 두어 refresh는 돈다(H에서 `World_FloatText1`이 0.1초 안에 따라왔다).
  - 정리 방법을 정한 근거(읽은 것): `bind`는 LoadingController.run(Early)과 HudController.Start가 같은 PlayerGui로 부른다. 둘째 호출은 `gui ~= playerGui`가 거짓이라 다시 훑지 않고, `bound` 때문에 UIState·카메라 연결도 늘지 않는다. `World_FloatText` 8은 `MiningFeedback.Start`가 한 번 만들고 Enabled만 바꾼다(옮기거나 지우지 않는다). StarterGui의 ScreenGui 7개(덤프 `reset=0`)와 월드 GUI 다섯 종(MiningFeedback, NodeUi, GuideController, HudController, SellReceipt)이 모두 ResetOnSpawn = false라 리스폰 때 PlayerGui에서 빠지는 관리 대상이 없다. 관리 대상 GUI를 지우는 코드도 없다. 그래서 지금 게임에서 표는 18개 그대로이고, 줄어드는 길은 누가 관리 대상을 지우거나 PlayerGui 밖으로 옮길 때뿐이다(`ensurePin`·`ensureBoard`·`ensureTag`가 Parent == nil이면 다시 만드는 안전망 포함).
  - TouchLayout(W4-71): `TouchLayout.refresh`는 `Hud.Canvas.Scale`(`currentScaleOf`)로 캔버스 dp를 계산하는데, `apply`가 잇는 신호는 캔버스 AbsoluteSize·AbsolutePosition, inputMode·userScale, ButtonScale 속성, CharacterAdded, 점프 버튼뿐이고 Scale 값 변경은 없다(178~197줄). 지금은 Hud 캔버스의 Scale이 접속 뒤 굳어 있어 드러나지 않았다. 고치면 이 값이 접속 중에 처음 바뀐다. 입력 방식·UI 크기 변경은 UIState 신호가 연결 순서대로 돌고 UIScaler가 Early인 LoadingController의 bind에서 먼저 잇기 때문에 TouchLayout이 새 Scale을 읽는다(코드로 확인). 화면 크기만 바뀔 때는 UIScaler(카메라 ViewportSize 신호)와 TouchLayout(캔버스 AbsoluteSize·점프 버튼 신호)의 순서를 코드가 보장하지 않고, Canvas.Size(1/s)와 Scale(s)이 서로 지워 AbsoluteSize 신호가 안 날 수도 있다.
- **자리.** `ReplicatedStorage.Shared.UI.UIScaler`: 머리 주석(9줄 뒤 한 줄), `scales` 선언(26줄), 새 지역 함수 `prune`(71줄 `UIScaler._applyTo = applyTo` 뒤), `UIScaler.refresh`의 쓰기 반복(97~101줄), `UIScaler.bind`의 `DescendantAdded` 연결 바로 뒤(144줄 뒤). `ReplicatedStorage.Shared.UI.TouchLayout`: `TouchLayout.apply`의 캔버스 AbsolutePosition 연결 바로 뒤(179줄 뒤). LoadingController·HudController의 bind 호출과 `DescendantAdded` 처리기 본문은 고치지 않는다.
- **바꿀 내용.**
  - UIScaler: 표를 강한 표로 바꾼다. PlayerGui에서 빠지는 것(지운 것 포함)은 그때 표에서 뺀다: `bind`가 `DescendantAdded`와 같이 PlayerGui의 `DescendantRemoving` 연결 **하나**를 두고 처리기에서 `scales[d] = nil`을 한다(W4-71의 '그 UIScale이 없어질 때(Destroying)도 지운다'를 이 한 연결로 한다. Destroy와 PlayerGui 밖으로 옮기기를 둘 다 바로 잡고, UIScale마다 Destroying을 잇지 않아 정보보안 C4-S08의 '등록할 때마다 새 연결을 만들지 않는다'와 맞는다. PM 확인 CB-Q2). `refresh`는 쓰기 전에 `prune`으로 한 번 더 정리한다(PlayerGui 아래에 없거나 관리 대상 모양이 아닌 것. W4-60의 'refresh 때 정리'). refresh마다 PlayerGui 전체를 다시 훑지 않는다(W4-71). 등록(`bind` 훑기와 `DescendantAdded` 처리기)은 지금 그대로다. 표 크기는 늘 '지금 PlayerGui 아래의 관리 대상 수'다(지금 18). PlayerGui 직속 새 인스턴스 0, 서버로 보내는 것 0. 순회 중에 있는 키를 nil로 지우는 것은 Luau에서 허용된다. 지운 인스턴스에도 `IsDescendantOf`·`isManaged`는 오류 없이 false다.
  - TouchLayout(W4-71, 'Scale 값 변경 연결 한 줄'): `apply`에서 캔버스의 `Scale`(UIScale)의 `Scale` 속성 변경을 `TouchLayout.refresh`에 잇는다(ShopController가 `ui.scale`에 쓰는 방식). 연결 줄은 하나이고, Scale이 없을 때 오류로 `apply`가 중간에 멈추지 않게 nil 검사 두 줄로 감싼다(`apply`는 HudController에서 pcall 안에서 불려, 오류가 나면 뒤의 연결이 빠진다). `apply`는 `state`가 있으면 refresh만 하고 돌아오므로 연결은 접속 중 한 번만 생긴다. `TouchLayout.stop`이 같은 `conns`로 끊는다.

  (1) UIScaler 머리 주석(9줄 뒤에 한 줄):
앞:
```lua
-- 부모가 Canvas 이면 Canvas.Size = fromScale(1/s, 1/s) 도 같이 맞춘다. 모달 패널 안의 Fit 같은 다른 UIScale 은 건드리지 않는다.
```
뒤:
```lua
-- 부모가 Canvas 이면 Canvas.Size = fromScale(1/s, 1/s) 도 같이 맞춘다. 모달 패널 안의 Fit 같은 다른 UIScale 은 건드리지 않는다.
-- 관리 표는 강한 표다(약한 키 표는 남이 붙잡지 않는 UIScale 을 가비지 컬렉션 때 잃는다, T18 D-02·W4-60). PlayerGui 에서 빠지는 것(지운 것 포함)은 그때(DescendantRemoving) 빼고, refresh 때 한 번 더 정리한다(W4-71).
```

  (2) UIScaler `scales` 선언:
앞:
```lua
local scales = setmetatable({}, { __mode = "k" }) -- UIScale -> true
```
뒤:
```lua
local scales = {} -- UIScale -> true (강한 표. 빠지는 것은 DescendantRemoving 과 prune 이 뺀다)
```

  (3) UIScaler `prune`(`UIScaler._applyTo = applyTo` 뒤에 넣는다):
앞:
```lua
UIScaler._applyTo = applyTo
```
뒤:
```lua
UIScaler._applyTo = applyTo

-- 지금 PlayerGui 아래에 없거나 관리 대상 모양이 아닌 것을 표에서 뺀다(W4-60 ④). refresh 때 부른다(빠질 때는 DescendantRemoving 이 먼저 뺀다).
local function prune()
	for scaleObj in pairs(scales) do
		if playerGui == nil or not scaleObj:IsDescendantOf(playerGui) or not isManaged(scaleObj) then
			scales[scaleObj] = nil
		end
	end
end
```

  (4) UIScaler `refresh`의 쓰기 반복:
앞:
```lua
	for scaleObj in pairs(scales) do
		if scaleObj.Parent ~= nil then
			applyTo(scaleObj, s)
		end
	end
```
뒤:
```lua
	prune()
	for scaleObj in pairs(scales) do
		applyTo(scaleObj, s)
	end
```

  (5) UIScaler `bind`의 `DescendantAdded` 연결 바로 뒤에 `DescendantRemoving` 연결:
앞:
```lua
				applyTo(d, currentScale)
			end
		end)
```
뒤:
```lua
				applyTo(d, currentScale)
			end
		end)
		if conns.removing ~= nil then
			conns.removing:Disconnect()
		end
		conns.removing = gui.DescendantRemoving:Connect(function(d)
			scales[d] = nil -- PlayerGui 에서 빠지는 것(지운 것 포함)은 그때 표에서 뺀다(W4-71). 등록마다 연결을 만들지 않는다
		end)
```

  (6) TouchLayout `apply`의 캔버스 AbsolutePosition 연결 바로 뒤:
앞:
```lua
	conns[#conns + 1] = canvas:GetPropertyChangedSignal("AbsolutePosition"):Connect(TouchLayout.refresh)
```
뒤:
```lua
	conns[#conns + 1] = canvas:GetPropertyChangedSignal("AbsolutePosition"):Connect(TouchLayout.refresh)
	local scaleObj = canvas:FindFirstChild("Scale") -- UIScaler 가 쓰는 캔버스 배율. 바뀌면 다시 놓는다(화면 크기만 바뀔 때 신호 순서와 상관없이 맞춘다, W4-71)
	if scaleObj ~= nil and scaleObj:IsA("UIScale") then
		conns[#conns + 1] = scaleObj:GetPropertyChangedSignal("Scale"):Connect(TouchLayout.refresh)
	end
```

  - 다른 클라이언트 약한 키 표(W4-40·W4-60의 '같은 눈으로'): ActionController 40·41줄, HudController 48·49줄, SellReceipt 38줄, ToastController 41줄의 `live`·`shakeToken`은 **고치지 않는다.** `live`는 `play()` 안에서 같은 칸의 앞 트윈을 Cancel하는 데만 쓰고, 키가 되는 인스턴스는 연출이 도는 동안 모듈의 `E` 표·연결된 클로저·`task.delay` 클로저가 붙잡는다. `shake()`는 task.spawn 클로저가 인스턴스를 들고 도는 동안 항목이 살아 있고, 끝난 뒤 빠져도 다음 흔들기가 토큰 1부터 다시 시작할 뿐이다. 연출 중에 아무도 안 드는 키는 `HudController.floatPop`의 지역 `stroke` 정도인데, 빠져도 같은 속성의 새 트윈이 앞 트윈을 덮어 보이는 차이가 거의 없다. W4-60의 '다른 참조가 붙잡고 있으면 그대로 둔다'에 따른다.
- **Edit 확인 사례.** 모두 `UNIT = "CB3"`. UIScaler 시험은 `U.bind(nil, { playerGui = 가짜 Folder })`로 부른다(source가 nil이라 UIState·카메라 연결이 생기지 않고, `DescendantAdded`·`DescendantRemoving` 연결은 가짜 Folder를 지울 때 끊긴다). 배율은 `U._deps = { viewportY = n }`로 바꾼다(inputMode가 nil이라 PC 규칙: 720 → 1.0, 1080 → 1.5, 540 → 0.75, 900 → 1.25). GC 시험(E2·E3)은 먼저 고치기 전 사본으로 한 번 돌려 원인을 재현하고 한 바퀴 시간을 적는다((9)(f)). `error: watchdog: gcCycle`이 나면 '판정 못 함'으로 적고 E1과 확인 Play P1·P2로 갈음한다(표 크기를 보는 시험용 새 이름은 만들지 않는다).
  1. **E0 정적·전제(고치기 전 실패 → 고친 뒤 통과).** 공통 머리, `SUB = "C4_10a"`. 기대: 고치기 전 `weak=1 removing=0 … sig=4743|159|da437a31 touchScale=0`, 고친 뒤 `weak=0 removing=1 api=true screenGuis=7 resetOff=true sig=5687|174|4519c93f touchScale=1`(sig는 참고).

```lua
return run(function()
  local src = RS.Shared.UI.UIScaler.Source
  local U = req(RS.Shared.UI.UIScaler)
  local api = type(U.compute) == "function" and type(U.bind) == "function" and type(U.current) == "function" and type(U.refresh) == "function" and type(U._isManaged) == "function" and type(U._applyTo) == "function" and U._deps == nil
  local n, allOff = 0, true
  for _, sg in ipairs(game:GetService("StarterGui"):GetChildren()) do
    if sg:IsA("ScreenGui") then
      n += 1
      allOff = allOff and sg.ResetOnSpawn == false
    end
  end
  local tsrc = RS.Shared.UI.TouchLayout.Source
  return string.format("weak=%d removing=%d api=%s screenGuis=%d resetOff=%s sig=%s touchScale=%d", count(src, "__mode"), count(src, "DescendantRemoving:Connect("), tostring(api), n, tostring(allOff), sig(src), count(tsrc, ':GetPropertyChangedSignal("Scale"):Connect(TouchLayout.refresh)'))
end)
```

  2. **E1 결정적: PlayerGui 밖으로 나간 것과 관리 대상 모양이 아니게 된 것은 쓰지 않는다(고치기 전 b·d 실패 → 고친 뒤 모두 통과).** 공통 머리, `SUB = "C4_10b"`. 시험이 cs·bs를 지역 변수로 붙잡고 있어 GC와 상관없다. 기대: 고친 뒤 `a=true b=true c1=true c2=true d=true e=true`, 고치기 전 `b=false`(밖으로 옮긴 bs에도 0.75를 쓴다), `d=false`(이름을 바꾼 cs에도 1.0을 쓴다), 나머지 true. b는 `DescendantRemoving`이, d는 `refresh`의 `prune`이 지킨다.

```lua
return run(function()
  local U = req(RS.Shared.UI.UIScaler)
  U._deps = { viewportY = 720 }
  local pg = Instance.new("Folder")
  pg.Name = "PG1"
  pg.Parent = box
  local sg = Instance.new("ScreenGui")
  sg.Name = "G"
  local canvas = Instance.new("Frame")
  canvas.Name = "Canvas"
  canvas.Parent = sg
  local cs = Instance.new("UIScale")
  cs.Name = "Scale"
  cs.Parent = canvas
  sg.Parent = pg
  local bb = Instance.new("BillboardGui")
  bb.Name = "World_Probe"
  local bs = Instance.new("UIScale")
  bs.Name = "Scale"
  bs.Parent = bb
  bb.Parent = pg
  U.bind(nil, { playerGui = pg })
  local r = {}
  U._deps.viewportY = 1080
  U.refresh()
  r.a = near(cs.Scale, 1.5) and near(bs.Scale, 1.5) and near(canvas.Size.X.Scale, 1 / 1.5) and near(canvas.Size.Y.Scale, 1 / 1.5)
  bb.Parent = nil -- 지우지 않고 밖으로 옮긴다
  task.wait()
  U._deps.viewportY = 540
  U.refresh()
  r.b = near(cs.Scale, 0.75) and near(bs.Scale, 1.5)
  bb.Parent = pg -- 다시 넣으면 DescendantAdded 가 지금 배율로 등록한다(풀처럼 돌려쓰는 경우)
  task.wait()
  r.c1 = near(bs.Scale, 0.75)
  U._deps.viewportY = 900
  U.refresh()
  r.c2 = near(cs.Scale, 1.25) and near(bs.Scale, 1.25)
  cs.Name = "NotScale" -- 관리 대상 모양이 아니게 된다
  U._deps.viewportY = 720
  U.refresh()
  r.d = near(cs.Scale, 1.25) and near(bs.Scale, 1)
  r.e = near(U.bind(nil, { playerGui = pg }), 1) and near(bs.Scale, 1) -- 같은 PlayerGui 로 두 번째 bind: 다시 훑지 않는다
  return string.format("a=%s b=%s c1=%s c2=%s d=%s e=%s", tostring(r.a), tostring(r.b), tostring(r.c1), tostring(r.c2), tostring(r.d), tostring(r.e))
end)
```

  3. **E2 GC: 원인 재현과 고침 확인(고치기 전 실패 → 고친 뒤 통과).** 공통 머리, `SUB = "C4_10c"`. 기대: 고친 뒤 `setup=true held=true follow=true`. 고치기 전 `setup=true held=false follow=false`(약한 표라 GC 뒤 프록시가 걷히고 캔버스·월드 GUI 둘 다 1.0에 남는다. T18 H의 '1.6초 뒤 변경은 따라오고 30초 뒤 변경은 안 따라옴'과 같은 모양). setup이 false면 준비 실패다.

```lua
return run(function()
  local U = req(RS.Shared.UI.UIScaler)
  U._deps = { viewportY = 720 }
  local pg = Instance.new("Folder")
  pg.Name = "PG2"
  pg.Parent = box
  local watch = setmetatable({}, { __mode = "v" })
  local function addCanvas() -- 시험 쪽은 참조를 남기지 않는다
    local g = Instance.new("ScreenGui")
    g.Name = "G2"
    local c = Instance.new("Frame")
    c.Name = "Canvas"
    c.Parent = g
    local s = Instance.new("UIScale")
    s.Name = "Scale"
    s.Scale = 0.5
    s.Parent = c
    g.Parent = pg
  end
  local function addBillboard()
    local g = Instance.new("BillboardGui")
    g.Name = "World_GcProbe"
    local s = Instance.new("UIScale")
    s.Name = "Scale"
    s.Scale = 0.5
    s.Parent = g
    g.Parent = pg
    task.wait() -- DescendantAdded 처리
    watch.s = s -- 이제부터 시험 쪽은 약한 표로만 본다
  end
  local function read(path)
    local x = pg
    for _, name in ipairs(path) do
      x = x and x:FindFirstChild(name)
    end
    return x and x.Scale
  end
  addCanvas()
  U.bind(nil, { playerGui = pg }) -- 훑기로 등록되는 길(캔버스 여섯과 같은 길)
  addBillboard() -- DescendantAdded 로 등록되는 길(월드 GUI 열둘과 같은 길)
  local setup = near(read({ "G2", "Canvas", "Scale" }), 1) and near(read({ "World_GcProbe", "Scale" }), 1)
  gcCycle()
  gcCycle()
  local held = watch.s ~= nil
  U._deps.viewportY = 540
  U.refresh()
  local follow = near(read({ "G2", "Canvas", "Scale" }), 0.75) and near(read({ "World_GcProbe", "Scale" }), 0.75)
  return string.format("setup=%s held=%s follow=%s", tostring(setup), tostring(held), tostring(follow))
end)
```

  4. **E3 GC: 지운 GUI가 표에 남지 않는다(W4-60 ④, W4-71).** 두 호출로 나눈다. 같은 머리에 아래 준비를 붙인다(`SUB = "C4_10d"`, 둘째는 `"C4_10e"`와 `pg.Name = "PG4"`).

```lua
return run(function()
  local U = req(RS.Shared.UI.UIScaler)
  U._deps = { viewportY = 720 }
  local pg = Instance.new("Folder")
  pg.Name = "PG3" -- 둘째 호출은 "PG4"
  pg.Parent = box
  U.bind(nil, { playerGui = pg })
  local watch = setmetatable({}, { __mode = "v" })
  local function stage(name, key) -- 관리 대상을 하나 넣고, 등록된 뒤 UIScale 은 약한 표에만 남긴다
    local g = Instance.new("BillboardGui")
    g.Name = name
    local s = Instance.new("UIScale")
    s.Name = "Scale"
    s.Parent = g
    g.Parent = pg
    task.wait()
    watch[key] = s
    return g
  end
  -- [E3-a, 첫 호출] 지우고 refresh 한 뒤
  local g1 = stage("World_Dead1", "dead1")
  g1:Destroy()
  g1 = nil
  task.wait()
  U.refresh()
  gcCycle()
  gcCycle()
  return "a=" .. tostring(watch.dead1 == nil)
  -- [E3-b, 둘째 호출] 위 [E3-a] 아래의 줄(local g1 줄부터 return 줄까지)을 지우고, 아래 줄들의 '-- '를 떼어 그 자리에 쓴다
  -- local g2 = stage("World_Dead2", "dead2")
  -- g2:Destroy()
  -- g2 = nil
  -- task.wait()
  -- stage("World_New", "live") -- refresh 를 부르지 않는다: 지운 것은 DescendantRemoving 이 이미 뺐다
  -- gcCycle()
  -- gcCycle()
  -- return "b=" .. tostring(watch.dead2 == nil and watch.live ~= nil)
end)
```

  기대: E3-a `a=true`(고치기 전에도 true다. 강한 표에서 지운 것을 빼는 길이 빠지지 않았는지 지키는 사례다), E3-b 고친 뒤 `b=true`(지운 dead2는 refresh 없이도 풀리고 살아 있는 live는 표가 붙잡는다), 고치기 전 `b=false`(live도 약한 표라 걷힌다).
  5. **E4 회귀(전후 같음).** 공통 머리, `SUB = "C4_10f"`. 기대 `true true true true true true true true`.

```lua
return run(function()
  local U = req(RS.Shared.UI.UIScaler)
  local r = {
    near(U.compute(390, "Touch", 1), 1),
    near(U.compute(360, "Touch", 1), 360 / 390),
    near(U.compute(300, "Touch", 1), 0.85),
    near(U.compute(675, "MouseKeyboard", 1.15), 0.9375 * 1.15),
    near(U.compute(675, nil, 0.9), 0.84375),
    near(U.compute(390, "MouseKeyboard", 1), 0.75),
    near(U.compute(0 / 0, "Touch", 1), 1),
  }
  U._deps = { viewportY = 720 }
  r[8] = near(U.refresh(), 1) and near(U.current(), 1) -- bind 전(표가 빈 채, playerGui nil)에도 오류 없이 돈다
  local out = {}
  for i = 1, 8 do out[i] = tostring(r[i]) end
  return table.concat(out, " ")
end)
```

  6. **E5 TouchLayout이 배율 변경을 따른다(W4-71. 고치기 전 실패 → 고친 뒤 통과).** 공통 머리, `SUB = "C4_10g"`. 가짜 Hud(Canvas·Scale·ActionButton·SideMenu·TouchHint·DepthChip)와 가짜 PlayerGui 폴더, 가짜 플레이어 표(실제 플레이어를 쓰지 않는다, (10)), 입력 방식은 MouseKeyboard로 둔다. 이때 `refresh`는 DepthChip을 가운데로 돌려놓기만 하므로, 그 표시를 보고 refresh가 돌았는지 안다. 기대: 고친 뒤 `quiet=true moved=true`, 고치기 전 `quiet=true moved=false`. 고치기 전에도 `moved=true`면 캔버스 AbsoluteSize 신호가 대신 돈 것이라 이 사례로는 가르지 못한다(E0의 `touchScale`과 확인 Play P3으로 갈음한다). `quiet`가 false면 준비가 시끄러운 것이다.

```lua
return run(function()
  local Names = req(RS.Shared.Names)
  local TL = req(RS.Shared.UI.TouchLayout)
  TL._deps = { names = Names }
  local pg = Instance.new("Folder")
  pg.Name = "PG"
  pg.Parent = box
  local hud = Instance.new("ScreenGui")
  hud.Name = "Hud"
  local canvas = Instance.new("Frame")
  canvas.Name = "Canvas"
  canvas.Parent = hud
  local sc = Instance.new("UIScale")
  sc.Name = "Scale"
  sc.Parent = canvas
  for _, n in ipairs({ "ActionButton", "SideMenu", "TouchHint", "DepthChip" }) do
    local f = Instance.new("Frame")
    f.Name = n
    f.Parent = canvas
  end
  hud.Parent = pg
  local fakeSignal = { Connect = function() return { Disconnect = function() end } end }
  local fakePlayer = { GetAttribute = function() return nil end, GetAttributeChangedSignal = function() return fakeSignal end, CharacterAdded = fakeSignal }
  local source = { get = function(k) if k == "inputMode" then return "MouseKeyboard" end return nil end, changed = function() return fakeSignal end }
  TL.apply(hud, source, { playerGui = pg, player = fakePlayer })
  local depth = canvas.DepthChip
  local mark = UDim2.fromOffset(7, 7)
  depth.Position = mark
  task.wait()
  local quiet = depth.Position == mark
  sc.Scale = 1.25
  task.wait()
  local moved = depth.Position ~= mark -- refresh 가 돌면 칩을 (0.5, 0, 1, -10) 으로 돌려놓는다
  TL.stop()
  return string.format("quiet=%s moved=%s", tostring(quiet), tostring(moved))
end)
```

- **확인 Play로 넘길 것.** 읽기 코드(Client execute_luau, 계정 이름이 섞이지 않게 부모 이름만 돌려준다. 캔버스는 `Scale/(Size.X.Scale × Scale)`이고 뒤 값은 늘 1.0000이어야 한다):

```lua
local pg = game:GetService("Players").LocalPlayer:FindFirstChildOfClass("PlayerGui")
local y = workspace.CurrentCamera.ViewportSize.Y
local out = {}
for _, d in ipairs(pg:GetDescendants()) do
  local p = d.Parent
  if d:IsA("UIScale") and d.Name == "Scale" and p ~= nil and (p:IsA("BillboardGui") or (p.Name == "Canvas" and p.Parent ~= nil and p.Parent:IsA("ScreenGui"))) then
    if p:IsA("BillboardGui") then
      out[#out + 1] = string.format("%s=%.4f", p.Name, d.Scale)
    else
      out[#out + 1] = string.format("%s=%.4f/%.4f", p.Parent.Name, d.Scale, p.Size.X.Scale * d.Scale)
    end
  end
end
return string.format("y=%.1f n=%d %s", y, #out, table.concat(out, " "))
```

  - P1(W4-60 ①, PC 788×675): 로딩이 닫힌 뒤 접속 약 5초에 `user_mouse_input`의 instance_path로 `LocalPlayer.PlayerGui.Hud.Canvas.SideMenu.SettingsButton` → `LocalPlayer.PlayerGui.Settings.Canvas.Panel.Face.Rows.Row_UiScale.Face.Seg.Opt_2`를 누르고 0.5초 뒤 읽는다. 기대: 개수 18이고 모두 s = clamp(뷰포트Y ÷ 720, 0.75, 1.75) × 1.15(이 PC 1.078125, 차 1e-4), 캔버스 6개의 뒤 값 1.0000. `Opt_0`(× 0.9 → 0.84375), `Opt_1`(× 1.0 → 0.9375)도 같은 방법. 접속 약 3분 뒤(가비지 컬렉션을 여러 번 지난 뒤) 같은 세 값을 한 번 더. 고치기 전은 9~10/18이었다(D·G·H).
  - P1b(연달아): 설정 패널을 연 채 `Opt_0` → `Opt_2` → `Opt_1`을 0.5초 간격으로 누르고 매번 18개가 새 s인지, 패널 자체가 커지고 작아진 뒤에도 다음 누름이 들어가는지(K5-09 '누르는 즉시'), SettingsSet이 입력당 1건 그대로인지 본다. 누른 단추가 손 밑에서 움직이는 것은 G-13·K5-09가 요구한 '바로'의 결과라 받아들인다(CEO가 눈으로 본다).
  - P2(W4-60 ②): Client execute_luau로 BillboardGui `World_C410Probe`(Enabled = false)와 그 직계 UIScale `Scale`(Scale = 0.5로 먼저 둔다)을 만들어 PlayerGui 바로 아래에 붙인다. 1초 뒤 프로브 Scale이 지금 s인지 읽는다. 30초 넘게(가능하면 60초) 기다린 뒤 UI 크기를 다른 값으로 누르고 0.5초 뒤 프로브가 새 s인지 본다. Client execute_luau는 게임 VM과 다른 VM이라 거기서 쥔 참조가 게임 쪽 표 항목을 지켜 주지 않으므로 유효한 시험이다(T18 H). 끝에 프로브를 지우고 PlayerGui에 `World_C410Probe` 0개를 확인한다(허용 목록 비교와 같은 때 하지 않는다). 기대: 30초 뒤 변경에도 따라온다. 고치기 전은 30초 뒤에 안 따라왔다.
  - P3(W4-60 ③, W4-47·W4-71의 검수, 폰은 에이전트가 값으로 재고 CEO는 기기만 바꾼다): (가) 입력 방식: CEO가 `폰844`(게임에 843×390)를 골라 준 Play에서 접속 뒤 18개가 1.0(터치 규칙)인지 읽고, `user_keyboard_input`으로 키보드 B를 한 번 눌러(상점이 열린다) 입력 방식이 MouseKeyboard가 된 0.6초 뒤 18개 모두 0.75(390 ÷ 720의 하한)와 캔버스 뒤 값 1.0000, 이어 instance_path로 상점 닫기(`LocalPlayer.PlayerGui.Shop.Canvas.Panel.Face.Header.CloseButton.HitArea`)를 눌러 터치로 돌아온 0.6초 뒤 18개 모두 1.0인지 본다. 고치기 전은 10/18이었다. (나) 화면 크기(K7-02): CEO가 Play 중에 기기를 `폰844` → `폰640`으로 바꾼 직후와 UI 크기를 바꾼 직후, 0.5초 뒤 18개 모두 clamp(새 뷰포트Y ÷ 390, 0.85, 1.5) × 사용자 배율(터치)인지 읽고, ActionButton 중심(`Position` 오프셋)이 그때의 값으로 계산한 `TouchLayout.compute`의 `action.cx`·`action.cy`와 같고 히트 영역이 SideMenu·TouchHint와 겹치지 않는지 본다. 계산 값은 Client execute_luau에서 `require(ReplicatedStorage.Shared.UI.TouchLayout).compute(캔버스 AbsoluteSize ÷ s, s, 점프 버튼({ pos = (JumpButton.AbsolutePosition − Canvas.AbsolutePosition) ÷ s, size = JumpButton.AbsoluteSize ÷ s }), TouchLayout.scaleFor(LocalPlayer의 Setting_ButtonScale 속성), 뷰포트 X, 뷰포트 Y)`로 낸다(compute는 순수 함수다. apply는 부르지 않는다. JumpButton은 `PlayerGui:FindFirstChild("JumpButton", true)`, s는 `Hud.Canvas.Scale.Scale`). 기대: 위치 차 1dp 이하, 겹침 0. Play 중 기기 전환이 안 되면 '못 봄'으로 적고 T18M 실폰 회전으로 넘긴다. 9.7의 K7-02 '확인'은 '일부'로 읽는다(W4-71).
  - P4(W4-60 ④): 표 안은 게임 VM 안에만 있어 Play로는 볼 수 없다. Edit E1·E3과 코드 읽기로 갈음한다. Play에서는 P2 프로브를 지운 뒤 UI 크기를 한 번 더 바꿔 출력 오류·경고 0줄이고 나머지 18개가 따라오는지만 본다.
  - P5(회귀): (가) 접속 직후 `Loading.Canvas.Scale`이 그 화면의 s이고 로딩이 전처럼 닫힌다(K1-09). (나) UI 크기 0·1·2에서 상점을 열면 `Panel.Fit` = min(1, (캔버스dp 폭 − 16) ÷ 640, (캔버스dp 높이 − 16) ÷ 320)(캔버스dp = `Shop.Canvas.AbsoluteSize ÷ Shop.Canvas.Scale.Scale`, K7-11). (다) 설정 패널이 0.9·1.0·1.15에서 화면 안이고(높이 = 캔버스dp − 16, 최대 415) 줄 5개가 보인다(K8-04). (라) 폰844·폰640에서 키보드 ↔ 터치를 오간 뒤 ActionButton·SideMenu 위치가 `TouchLayout.compute` 값과 같다(K7-01. W4-46의 폰 배치 측정은 이 고침 뒤에 하고, 기대값은 C4-18이 위 여백 58로 다시 정한 문서 값을 쓴다, W4-70). (마) '크게'에서 판매 코인 출발점(C4-07 P6). (바) 출력 오류·경고 0, 정직한 구간의 서버 신호·드롭 0. 월드 GUI(핀·이름표·영수증·HP 바·떠오르는 글자)의 크기 변화는 캡처에 안 나오므로 값으로 읽고 CEO가 눈으로 본다(W4-53). 폰 '크게'에서 상단 상태 블록과 목표 카드가 겹치면 C4-10 회귀가 아니라 P9(W4-70, 4c 밖)로 적는다.
  - P6(선택, 지연 부팅): 저장된 UiScale 2(크게) 프로필로 DataLoaded가 첫 가비지 컬렉션보다 늦는 부팅(묶음 E의 지연 부팅 방법)을 하고, 로딩이 닫힌 뒤 18개 모두 뷰포트 규칙 × 1.15인지 본다. 따로 지연 Play가 없으면 넘긴다.
- **지킬 것.** 지금까지 접속 뒤 굳어 있던 8개(Hud·HudFx·Loading·Settings·Toasts 캔버스, 안내 핀·상인 이름표·영수증 판)가 이제 실제로 커지고 작아진다. 그 위의 배치(TouchLayout, 상점 Fit, 설정 패널 높이, 토스트·목표 카드, HudFx의 코인 비행·가장자리 화살표)가 새 배율에서 처음 움직인다(P1·P3·P5). TouchLayout은 Scale 변경 연결로 화면 크기만 바뀐 때도 마지막 배율로 다시 놓는다(E5, P3 (나)). Immediate 신호에서는 UIScaler가 Scale을 쓴 순간과 Canvas.Size를 쓴 순간 사이에 TouchLayout이 한 번 더 돌 수 있지만, 마지막 신호에서 맞는 값으로 놓인다. `DescendantRemoving` 처리기는 PlayerGui 아래 모든 자손이 빠질 때 불리지만 표에서 키 하나를 지울 뿐이라 비용이 없다. PlayerGui 안에서 관리 대상을 다른 자리로 옮기면 엔진이 빠짐과 더함을 차례로 알려 `DescendantAdded`가 다시 등록한다고 읽었다(지금 게임에는 이런 경우가 없고, 확인하지 못했다). 지연 신호(Deferred)에서는 처리기가 늦게 돌지만 빠짐·더함이 생긴 순서대로 돌아 결과가 같다(E1 b·c1, P2). 공개 함수 `compute`·`bind`·`current`·`refresh`의 이름·인자·반환과 `current()`의 뜻은 그대로다(C4-07의 dp 계산이 쓴다). 키보드가 달린 터치 기기(태블릿·터치 노트북)에서는 키를 누를 때마다 입력 방식이 바뀌어 HUD 전체 배율이 터치 규칙과 PC 규칙 사이를 오간다(지금은 10개만 바뀌어 덜 보였다. 폰844에서 1.0 ↔ 0.75). W4-60 ③이 기대한 동작이라 이 행에서 규칙을 바꾸지 않는다('넘기는 것' 8).

#### C4-11 Studio에서 버전 글자를 '서버 studio'로 (근거: W4-41·W4-73, T18 E의 E-01과 K1-09. 단위: CB4. 설정 꼬리는 짝 행 C4-11b, CC2)

- **원인(코드에서 확인한 것).** `LoadingController.luau`의 `Controller._versionParts`는 `id = string.sub(tostring(jobId or ""), 1, 6)`을 만든 뒤 `id == ""`일 때만 'studio'로 바꾼다. 부르는 곳은 같은 파일의 `fill(gui, ctx)` 한 곳뿐이고(`Controller._versionParts(game.PlaceVersion, game.JobId)`), 결과를 `Backdrop.VersionLabel`에 `Strings.get("settings.version", { ver = ver, id = id }, locale)`로 넣는다. T18 E가 Studio Play에서 잰 Client JobId는 길이 36에 0과 하이픈뿐인 GUID이고(Server JobId는 빈 문자열, PlaceVersion 0), 그 앞 6자 '000000'이 빈 문자열이 아니라 그대로 나와 '빌드 0 · 서버 000000'이 된다. 여기까지는 보고와 같다. **보고와 다른 점**: E-01은 '로딩과 설정 꼬리가 같은 값을 쓴다'고 적었지만 설정 꼬리는 `_versionParts`를 부르지 않는다. `SettingsController`의 지역 함수 `versionArgs()`가 같은 규칙의 사본(`jobId ~= ""`)을 따로 들고 있다(두 화면의 주인이 다르다, 결정 W3 2.3의 4). 그래서 W4-73이 두 곳을 같은 규칙으로 고치게 했고 설정 꼬리는 짝 행 C4-11b(CC2)다.
- **자리.** LoadingController `Controller._versionParts`의 if 조건 한 줄과 함수 위 주석 두 줄.
- **바꿀 내용.** W4-73의 규칙 그대로다: JobId **전체**에 0이 아닌 16진 글자(`[1-9a-fA-F]`)가 하나도 없으면(빈 문자열 포함) 'studio', 하나라도 있으면 지금처럼 앞 6자다. 앞 6자로 판정하지 않는 까닭: 라이브 GUID가 '000000'으로 시작할 수 있고 그때는 진짜 앞 6자를 보여야 한다. `RunService:IsStudio()`를 쓰지 않는다(isStudio 이음매를 읽는 줄을 새로 만들지 않는다는 4a 교훈과 W3-43의 'id는 JobId에서 만든다'에 맞다). 새 지역 변수도 만들지 않는다. 짝 행 C4-11b(SettingsController.versionArgs)도 글자까지 같은 식(`string.find(jobId, "[1-9a-fA-F]") ~= nil`이면 앞 6자)을 써야 두 화면이 같다(아래 '넘기는 것' 1, PM 질문 CB-Q3). 그대로인 것: 인자 둘(placeVersion, jobId) → 문자열 둘(ver, id), `fill`이 pcall 안에서 부르는 구조(이 함수가 오류여도 로딩 닫힘은 막히지 않는다), 서버로 가는 호출 0, 라이브에서 보이는 글자(바뀌는 것은 Studio의 표시뿐이라 정보 노출 변화 0, 정보보안 C4-S04). UI 스펙 5.9·5.10.3의 'JobId 앞 6자 또는 studio'는 그대로 맞아 고칠 문장이 없다.
앞:
```lua
function Controller._versionParts(placeVersion, jobId)
	local id = string.sub(tostring(jobId or ""), 1, 6)
	if id == "" then
```
뒤:
```lua
-- id = JobId 앞 6자. JobId 에 0 이 아닌 16진 글자가 하나도 없으면(빈 문자열 포함) 'studio'(W3-43, W4-73: Studio Play 의 Client JobId 는 0 으로만 된 GUID 다). 앞 6자가 아니라 JobId 전체로 본다.
-- 설정 꼬리(SettingsController.versionArgs, 짝 행 C4-11b)도 같은 규칙이다.
function Controller._versionParts(placeVersion, jobId)
	local id = string.sub(tostring(jobId or ""), 1, 6)
	if string.find(tostring(jobId or ""), "[1-9a-fA-F]") == nil then
```

- **Edit 확인 사례.** 공통 머리, `UNIT = "CB4"`, `SUB = "C4_11"`. 고치기 전에 지금 Studio Source로 한 번, 고친 뒤 새로 한 번 돌린다(사본은 Clone이라 require 캐시와 상관없다). 이 모듈은 맨 위에서 GetService만 부르고 형제를 찾지 않는다(Core는 run 안에서만 찾는다). 0으로만 된 GUID는 `string.rep`으로 만든다(시험 사례에도 0이 이어진 글자를 쓰지 않는다, W4-73).

```lua
return run(function()
  local L = req(CTRL.LoadingController)
  local ZERO = string.rep("0", 8) .. "-" .. string.rep("0", 4) .. "-" .. string.rep("0", 4) .. "-" .. string.rep("0", 4) .. "-" .. string.rep("0", 12)
  local LAST1 = string.sub(ZERO, 1, 35) .. "1"
  local cases = { -- { 이름, placeVersion, jobId, 기대 ver, 기대 id }
    { "E1", 0, ZERO, "0", "studio" }, -- Studio Play 의 Client. 지금 '000000'
    { "E2", 0, "", "0", "studio" }, -- Studio 의 Server
    { "E3", 0, nil, "0", "studio" },
    { "E4", 169, "3f2a9c1e-7b4d-4e8a-9c3b-1d2e3f4a5b6c", "169", "3f2a9c" }, -- 라이브 주 경로
    { "E5", 169, "000000ab-1234-4abc-8def-01a3b5c7d9ef", "169", "000000" }, -- '000000'으로 시작하는 라이브 GUID
    { "E6", 169, LAST1, "169", "000000" }, -- 끝 한 글자만 0 이 아님
    { "E7", 169, "000000AB-1234-4ABC-8DEF-01A3B5C7D9EF", "169", "000000" }, -- 대문자 16진
  }
  local out = {}
  for _, c in ipairs(cases) do
    local r = table.pack(L._versionParts(c[2], c[3]))
    local ok = r.n == 2 and type(r[1]) == "string" and type(r[2]) == "string" and r[1] == c[4] and r[2] == c[5]
    out[#out + 1] = c[1] .. "|" .. tostring(ok) .. "|" .. tostring(r[1]) .. "," .. tostring(r[2])
  end
  local src = CTRL.LoadingController.Source
  out[#out + 1] = string.format("src old=%d new=%d def=%d call=%d studio=%d net=%d sig=%s", count(src, 'id == ""'), count(src, '"[1-9a-fA-F]"'), count(src, "function Controller._versionParts("), count(src, "Controller._versionParts(game.PlaceVersion, game.JobId)"), count(src, "IsStudio") + count(src, "isStudio"), count(src, "FireServer") + count(src, "InvokeServer") + count(src, "NetClient"), sig(src))
  return table.concat(out, ";")
end)
```

  1. E1(고치기 전 실패 → 고친 뒤 통과): 고치기 전 `E1|false|0,000000`(T18 E가 화면에서 읽은 값과 같다), 고친 뒤 `E1|true|0,studio`.
  2. E2~E7(주 경로 유지, 전후 같음): 모두 `true`. E5·E7이 'studio'로 나오면 앞 6자로 판정했거나 대문자를 빠뜨린 실수다. E4가 'studio'로 나오면 패턴 실수(`== nil`과 `~= nil`)다. 반환은 늘 정확히 둘이고 둘 다 문자열이다(`r.n == 2`).
  3. 소스 대조: 고치기 전 `src old=1 new=0 def=1 call=1 studio=0 net=0 sig=12366|353|13fa8b9f`, 고친 뒤 `src old=0 new=1 def=1 call=1 studio=0 net=0 sig=12737|355|aea5541c`(sig는 참고).
  4. (선택) 화면 글자 조합: 같은 사본 폴더에 `ReplicatedStorage.Shared`의 Names, Config, Format, Strings를 같은 구조로 Clone하고 Strings 사본을 require한 뒤, E1의 ver·id로 `Strings.get("settings.version", { ver = ver, id = id }, "ko")`와 `"en"`의 결과를 `utf8.codes`로 16진 코드포인트 줄로 바꿔 비교한다(한글을 돌려주지 않는다. 가운뎃점은 U+00B7). 기대 ko `be4c b4dc 20 30 20 b7 20 c11c bc84 20 73 74 75 64 69 6f`, en `42 75 69 6c 64 20 30 20 b7 20 53 65 72 76 65 72 20 73 74 75 64 69 6f`. 문구 틀은 4c에서 바뀌지 않고 실제 조합은 확인 Play P1이 보므로 빼도 된다.
- **확인 Play로 넘길 것.**
  - P1(PC, K1-09 다시): Client에서 먼저 시험 조건을 본다: `#game.JobId == 36`이고 `string.find(game.JobId, "[1-9a-fA-F]") == nil`(아니면 시험 조건이 T18과 다르다고 적고 판정하지 않는다). 그다음 `PlayerGui.Loading.Canvas.Backdrop.VersionLabel.Text`를 utf8.codes 코드포인트로 읽는다(닫힌 뒤에도 글자는 남는다). 기대: 위 ko 코드포인트('빌드 0 · 서버 studio'). 고치기 전은 끝이 `30 30 30 30 30 30`이었다.
  - P2: 같은 Play에서 언어를 English로 바꾼 뒤 같은 라벨을 다시 읽는다(로딩 화면은 locale이 바뀌면 다시 채운다). 기대: 위 en 코드포인트. 끝나면 언어를 되돌린다(SettingsSet 1건씩).
  - P3(C4-11b와 같이): `PlayerGui.Settings.Canvas.Panel.Face.Footer.VersionLabel.Text`를 같은 방법으로 읽는다. 기대: ko·en 둘 다 로딩 라벨과 글자까지 같다('빌드 0 · 서버 studio' / 'Build 0 · Server studio'). 다르면 C4-11b의 실패로 적는다(CC2).
  - P4(주 경로): Loading.Enabled가 DataLoaded·HumanoidRootPart·시작 뒤 1초 조건으로 0.4초 페이드 뒤 false가 되고, 출력에 `[SMT][Loading]` 경고 0줄.
  - P5(게시본, T18M 또는 G-28 게시 전 점검, CEO 눈): 로딩 화면과 설정 꼬리의 '서버' 뒤가 'studio'도 '000000'도 아닌 16진 6자이고 서로 같은지 본다. 'studio'가 보이면 접속 직후 Client JobId가 비어 있던 것이다(고치기 전과 같은 동작). Studio Play로는 만들 수 없다.
- **지킬 것.** 라이브의 서버 번호 표시: JobId에 0이 아닌 16진 글자가 없을 때만 'studio'라 라이브 GUID는 지금처럼 앞 6자가 보인다(E4·E5·E6·E7, P5). 반환 모양이 바뀌면 `fill`의 Strings.get 인자와 폴백 'v'..ver 줄이 깨진다(E1~E7의 `r.n == 2`, P1). 스캐너: 새 줄에 FireServer·InvokeServer·isStudio·IsStudio가 없고, 주석에 'TX'와 8자리 숫자가 없다(소스 대조, RT-57). 게시본에서 `fill`이 도는 순간 JobId가 아직 비어 있으면 'studio'가 보일 수 있는 것은 고치기 전에도 같은 동작이고 이 고침이 늘리지 않는다(확인하지 못했다. P5).

#### CB가 다른 작업·PM에게 넘기는 것

1. **CC2 `SettingsController.versionArgs`(짝 행 C4-11b, W4-73)**: `local id` 한 줄을 CB4와 글자까지 같은 판정식으로 쓴다. 뒤 `local id = if okJob and type(jobId) == "string" and string.find(jobId, "[1-9a-fA-F]") ~= nil then string.sub(jobId, 1, VERSION_ID_LENGTH) else "studio"`. 지금 CC 절(`sec10-CC.md`)의 C4-11b는 W4-73 전에 써서 `"[^0%-]"`를 쓴다. 실제 JobId(16진·하이픈)에서는 결과가 같지만 두 화면이 같은 규칙이어야 하므로 하나로 맞춘다(PM 질문 CB-Q3. 권고는 W4-73 글자 그대로인 `[1-9a-fA-F]`). 두 화면 모두 studio인지는 C4-11 P3이 본다.
2. **CA2 `ActionController.sendSell`**: Sell을 보낸 직후(`sent`일 때) `HudController.noteSellRequest()`를 부르는 줄을 C4-06(W4-72 판매 거절 뒤 잠금)에서도 그대로 둔다. 까닭: C4-08의 판매 뒤 0.5초 비움이 이 '판매 창(1초)'에 기댄다.
3. **D2·D1 C4-18(디자인 문서)**: UI 스펙 §5.5.2 의사코드의 `cam:WorldToViewportPoint` 줄과 주석, §6.5 규칙 11, §10.5의 5를 WorldToScreenPoint 기준으로, §5.5.2 표의 핀·화살표 '언제' 칸과 규칙 둘째 글머리, §4.4 '상인 근처' 행을 W4-54 규칙으로 고친다. C4-18 행 계획이 이미 모두 맡았다(확인만). C4-18의 코드 대조(E3)가 이 절의 글자 `pin = (not near) or (sel.kind == "merchant" and (bagKg or 0) > 0)`와 `:WorldToScreenPoint(`를 그대로 찾으니, 이 절의 글자를 바꾸면 C4-18도 같이 맞춘다. 문서는 CB 구현이 끝난 뒤 고친다.
4. **PM(기준 문서)**: 9.4 VT14-1의 '화살표가 4a 전과 같게 보인다'는 C4-07 뒤 위 HUD 띠와 아래 여백 띠에서 맞지 않는다. 확인 Play 기대는 C4-07 P4로 읽는다. 9.4 K7-07의 'WorldToViewportPoint와 AbsolutePosition 차이(인셋)' 줄은 C4-07로 닫는다.
5. **PM(실행 인자)**: 단위 표의 CB3 소유에 TouchLayout이 들어 있어야 한다(W4-71. 지금 `args_c4_fix12_test.json`에는 들어 있다). C4-11b의 판정식을 CB-Q3대로 정하면 10장 보완 파일의 C4-11b 글도 같이 맞춘다.
6. **PM(T19 전 문서 묶음)**: W3-43의 '비면 studio' 문장(계획 14.7의 W3-43 행, 웨이브 3 결정 문서 1장 W3-43과 3장 T17 절, 이월 문서의 버전 글자 항목)을 'JobId에 0이 아닌 16진 글자가 없으면 studio(Studio Play의 Client JobId는 0으로만 된 GUID다)'로 고친다.
7. **정보보안팀(T19 사전 검토)**: 서버에도 Player를 약한 키로 두는 표가 여럿 있다(Services와 Server/Security의 모듈들. 이름만 적는다). DataService의 강한 표 records·loading이 세션 동안 player를 붙잡아 D-02 같은 일은 생기지 않는다고 읽었지만(끝 검수 verify-R1도 같은 결론), 무엇이 붙잡는지에 기대는 구조다. Server/Security 아래 파일은 열지 않아 확인하지 못했다. '서버의 Player 약한 키 표가 가비지 컬렉션으로 빠지지 않는지'를 코드로 한 번 확인하기를 권한다(4c에서 고칠 것은 없다).
8. **디자인팀·PM(4c 밖, 판단 자료)**: C4-10 뒤에는 키보드가 달린 터치 기기에서 키를 누를 때마다 HUD 전체 배율이 바뀐다(위 C4-10 '지킬 것'). 배율 규칙을 마지막 입력이 아니라 TouchEnabled와 화면 크기로 정할지 UI 스펙 2.3에서 판단한다. 확인 Play에서 CEO가 눈으로 보고 정해도 된다.

#### CB에서 PM이 정할 것 (이 절은 권고 쪽으로 썼다)

| 번호 | 정할 것 | 권고 | 권고를 따르지 않을 때 이 절에서 바꿀 곳 |
|---|---|---|---|
| CB-Q1 | C4-08의 새 이름 `HudController._barPlan`(순수 판정 함수 겸 시험 이음매)을 받을지 | 받는다. 결정 W3 2.3의 13('판정은 순수 함수로 빼서 `_` 이음매로 시험')과 W4-06의 전례에 맞고, 이음매 없이는 '고치기 전 실패·고친 뒤 통과'하는 Edit 사례를 만들 수 없다 | C4-08의 (다) 안으로 한다. (1)·(2)를 빼고 E1을 `_renderBag` 반환 비교로 바꾸고 E3을 뺀다 |
| CB-Q2 | W4-71의 'UIScale이 없어질 때(Destroying)도 지운다'를 PlayerGui의 `DescendantRemoving` 연결 하나로 해도 되는지 | 된다. Destroy와 PlayerGui 밖으로 옮기기를 둘 다 그때 잡고, UIScale마다 연결을 만들지 않아 정보보안 C4-S08('등록할 때마다 새 연결을 만들지 않는다')과 부딪히지 않는다. 끝 검수(T18-VERIFY problems[1])의 '그 UIScale의 Destroying(또는 PlayerGui 밖으로 나갈 때)'과도 맞다 | UIScale마다 `Destroying`을 잇는다면 C4-S08의 예외로 정보보안팀 확인을 받고, 등록할 때 이미 이은 것은 다시 잇지 않는 표가 하나 더 필요하다(새 지역 이름). 이 절의 (5)를 바꾸고 E1 b의 기대는 '밖으로 옮긴 것은 refresh 의 prune 이 뺀다'로 읽는다 |
| CB-Q3 | 버전 글자 판정식을 두 화면에서 무엇으로 맞출지(C4-11과 C4-11b) | W4-73 글자 그대로 `[1-9a-fA-F]`(0이 아닌 16진 글자가 있으면 앞 6자). 이 절은 이 식으로 썼다 | 지금 CC 절처럼 `[^0%-]`(0과 하이픈뿐이면 studio)로 맞추면 C4-11의 '뒤' 조건과 E7 사례·소스 대조 글자를 그 식으로 바꾼다(실제 JobId에서는 결과가 같다) |
