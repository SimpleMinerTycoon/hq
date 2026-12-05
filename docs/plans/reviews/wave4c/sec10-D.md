### 10.x D 게이트 탑 막기와 상점 카드·배너 글자 고치기

이 절은 디자인팀 리드(INT-D)가 행 계획 넷(C4-15~C4-18)과 반박 검토 넷을 합쳐 쓴 것이다. 행 계획과 반박 검토 파일(`row-C4-1x.json`, `crit-C4-1x.json`)은 참고이고, 이 절과 다르면 이 절이 이긴다. 바꿀 글과 코드는 모두 글자 그대로 적었다. design `52736f4`에 적용해 앞 글이 한 번씩만 있는지, 결과 서명이 아래 값인지 레포 밖 사본으로 확인했다(Studio에서는 아직 돌리지 않았다).

- **맡은 경로**: Studio `Workspace.Zone1.Plaza`(막이 상자 하나, 키트 `30_plaza`로 다시 만든다), `StarterGui.Shop.Templates.ItemCard.Face.LockOverlay.Lock`의 `Position` 한 속성, `StarterGui.Toasts.Templates.ToastBanner.Face.Title`의 속성 넷(`TextSize`·`TextWrapped`·`AutomaticSize`·`TextTruncate`). design 레포의 `build/30_plaza.luau`, `build/99_validate.luau`, `build/README.md`, `build/ui/40_shop.luau`, `build/ui/30_toasts.luau`, `build/ui/99_validate.luau`, `build/ui/ui_tree_dump.txt`, `build/ui/README.md`, `docs/ui-ux-spec.md`, `docs/zone1-level-design.md`. 그 밖의 레포 파일과 Studio 경로는 읽기만 한다.
- **키트가 Plaza 밖을 건드리는 것**: `30_plaza` 키트는 `Plaza`와 함께 `TempPhase1`도 새 인스턴스로 바꿔 끼우고 `SpawnLocation`의 색·태그·속성을 같은 값으로 다시 쓴다(W3-01). 이것은 받아들인다. 고치기 워크플로 D 메모의 'Plaza 밖의 폴더는 건드리지 않는다'는 '손으로 고치지 않는다'로 읽는다. 대신 `TempPhase1` `5930bf4c/116`과 `SpawnLocation` `befaa82f/1`이 그대로여야 한다(C4-15 E5).
- **`StarterGui.ShowDevelopmentGui`는 지금 true다**(끝 검수 VT18-EDIT가 읽었고 PM이 알고 그대로 둔다). D는 이 값을 바꾸지 않는다(3장 규칙 9, 카메라 잠금 규칙의 공용 상태). 그래서 UI 검증의 'StarterGui 속성' 행은 고치기 전후 모두 FAIL이고 이것이 예상값이다. UI 트리 덤프는 지금 Studio와 `ui_tree_dump.txt`가 323줄 모두 같다(같은 검수).
- **UI는 다시 만들지 않는다**: `Shop`·`Toasts` ScreenGui는 키트로 다시 빌드하지 않는다(`L.publish`가 옛 ScreenGui를 지운다). Studio에서는 적은 속성만 바꾸고, 키트 파일이 같은 트리를 내는지는 `L.publish`만 바꾼 사본 빌드로 견준다(C4-16 E4, C4-17 B).

**고치는 순서** (한 에이전트가 차례로 한다. Studio 호출은 한 번에 하나)

1. 시작: 3장 규칙 8대로 Studio를 고르고 `get_studio_state`가 Edit인지 본다.
2. 레포 코드 파일 여섯을 먼저 고친다(Edit 도구, UTF-8·LF): `build/30_plaza.luau`, `build/99_validate.luau`(C4-15), `build/ui/40_shop.luau`(C4-16), `build/ui/30_toasts.luau`(C4-17), `build/ui/99_validate.luau`(C4-16의 9b), `build/ui/ui_tree_dump.txt`(141줄 C4-16, 297줄 C4-17). 고친 뒤 로컬 서명이 아래 '기대 값' 표와 같은지 잰다. 다르면 이 절의 글과 다른 것이니 diff로 찾아 맞춘다.
3. 조각을 `ServerStorage.__Stage_D`에 올린다(아래 '공통 도구'). 맵 넷, UI 다섯.
4. 시작 값을 읽는다: 맵 snapshot 열두 곳(C4-15 E5 (가)), UI 구역 지문(F2 (가)), 맵 지문(C4-15 E6 (가)), CanQuery 계약(C4-15 E7 (가)). 하나라도 기대와 다르면 Studio를 바꾸지 말고 다른 값을 그대로 보고한다(questionsForPM).
5. C4-15: 고치기 전 확인(E1~E4 (가)) → 키트 `30_plaza` 한 번 → 고친 뒤 확인(E1~E4 (나), E6·E7 (나)) → 키트 두 번 더 + snapshot(E5).
6. C4-16: 고치기 전 확인(E1·E2·E4 (가)) → ① 속성 바꾸기(E3) → 고친 뒤 확인(E1·E2·E4·E5 (나), E6, E7).
7. C4-17: 고치기 전 확인(E1, B, E2·E5 (가)) → (A) 속성 바꾸기 → 고친 뒤 확인(E1, B, E2·E5 (나)).
8. UI 마무리: UI 검증 기본 실행(F1)과 구역 지문(F2 (나)).
9. 문서 넷을 고친다(C4-18 표. 레벨 디자인은 C4-15 몫 → C4-18 몫 순서, UI 스펙은 C4-16 → C4-17 → C4-18 순서, 버전 줄과 변경 기록은 한 번씩). `build/README.md`·`build/ui/README.md`의 `<값: …>`·`<새 값>` 자리는 5~8에서 잰 값으로 채운다. 문서 확인 스크립트 둘을 돌린다(C4-18 E1·E2).
10. 끝: 서명 대조, RT-57(내 경로 스크립트 0), 정리, 보고(아래 '10.x.9 D가 끝날 때').

C4-15(맵)와 C4-16·C4-17(UI)은 Studio 경로가 달라 순서를 바꿔도 되지만, `Workspace._Preview_D`를 쓰는 C4-17 E2·E5와 선택 화면 확인은 맵 지문(C4-15 E6)을 재는 동안 돌리지 않는다.

**더해도 되는 새 이름**

| 무엇 | 이름 | 까닭 |
|---|---|---|
| 맵 인스턴스 | `Workspace.Zone1.Plaza.Gate.Barrier_Tower`(Part, Block, 태그 `BarrierOnly` 하나, 속성 0) | 기준 문서 FD-VDZ-1·W4-56이 이름·치수·자리를 미리 정했다. 탑 첫 칸에 올라서지 못하게 하는 막이다 |
| 빌드 스크립트 안의 지역 이름 | `build/99_validate.luau`: `gateM`·`nGate`·`towerOk`·`towerTxt`·`tw`·`tb`·`tr`·`twBot`·`twTop`·`baseTop`·`roofTop`. `build/ui/99_validate.luau`(9b): `card`·`face`·`lov`·`lock`·`lbad`·`lnote`·`CW`·`CH`·`FW`·`FH`·`ov`·`lr`·`name`·`o`·`hit` | 검증 줄을 더하는 데 필요한 지역 변수다. `barrierOpts`는 새 이름이 아니라 자리만 옮긴다 |
| 임시 인스턴스(계획 8장 (5)의 세 곳) | `ServerStorage.__Stage_D` 아래 조각 ModuleScript `lib_00_common`·`data_zone1_layout`·`kit_30_plaza`·`kit_99_validate`·`chk_c415_e4`·`UiCommon`·`UiShop`·`UiToasts`·`UiDump`·`UiValidate`(실행기가 한 호출 안에서 만들고 지우는 `__run_D` 포함), `ServerStorage.__SelfCheck_D.C417`, `Workspace._Preview_D` | 끝에 `__Stage_D`만 검수용으로 남기고 나머지는 지운다 |

그 밖에 새 스크립트·ModuleScript(게임 코드)·리모트·속성·문자열 키·Config 칸·태그·ScreenGui·에셋 주소는 0이다. 서버로 가는 호출 변화도 0이다.

**기대 값** (고치기 전은 이 절의 새 검증·새 파일로 옛 Studio를 잰 값이다)

| 항목 | 고치기 전 | 고친 뒤 |
|---|---|---|
| 맵 `99_validate` 기본 실행 마지막 줄 | `RESULT PASS 52 / FAIL 1 / WARN 0 / SKIP 0`('`BarrierOnly` 위치 규칙' 행만 FAIL) | `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0` |
| `Workspace` 안 `BarrierOnly` 태그 | 11 | 12(`Cliffs.Barriers` 2 + `Plaza.Kiosk` 9 + `Plaza.Gate` 1) |
| snapshot `Plaza` | `e59fbfea/132` | 새 값/133(막이 줄만 빼면 `e59fbfea/132`, C4-15 E4) |
| 나머지 열한 곳 snapshot | build/README '웨이브 4a' 값 | 그대로 |
| 맵 지문(`Workspace` BasePart 수) | 1,449 | 1,450(위치 합에 (14, 16.4, −26)이 더해진다) |
| `99_validate` '부품 수' INFO의 투명 마커·벽 | 219 | 220 |
| UI 검증(`build/ui/99_validate`) 기본 실행 | `UI PASS 23 / FAIL 2`('StarterGui 속성'과 9b) | `UI PASS 24 / FAIL 1`('StarterGui 속성'만. `ShowDevelopmentGui`가 false면 25 / 0) |
| UI 덤프 구역 지문(순서 무시, F2) | Shop `77 46012c00`, Toasts `23 bbc5b3a1` | Shop `77 83951f54`, Toasts `23 d8499100` |
| `build/30_plaza.luau` | 22096 \| 356 \| `e8d47cbf` | 23340 \| 363 \| `f2c294a4` |
| `build/99_validate.luau` | 55623 \| 811 \| `686d9c76` | 57662 \| 836 \| `1e440f20` |
| `build/ui/40_shop.luau` | 6628 \| 80 \| `6a5cca24` | 6847 \| 81 \| `21464080` |
| `build/ui/30_toasts.luau` | 2035 \| 31 \| `20ea26ef` | 2298 \| 32 \| `c8d90f79` |
| `build/ui/99_validate.luau` | 29771 \| 521 \| `cee40042` | 31897 \| 556 \| `8886c4a5` |
| `build/ui/ui_tree_dump.txt` | 23452 \| 323 \| `65ba4993` | 23458 \| 323 \| `088578c5`(Shop 구역 108~184 5555 \| 77 \| `a4ad5f77`, Toasts 구역 288~310 1519 \| 23 \| `cd19b98e`) |
| `docs/ui-ux-spec.md` | 170886 \| 1963 \| `a963af48` | 180282 \| 1971 \| `a1d991ef`(날짜를 2026-12-05로 쓸 때) |
| `docs/zone1-level-design.md` | 168275 \| 1678 \| `af348201` | 172307 \| 1682 \| `6ce30500`(날짜를 2026-12-05로 쓸 때) |
| `build/README.md`, `build/ui/README.md` | 45294 \| 239 \| `0a12cc92`, 13331 \| 97 \| `151a9043` | 잰 값을 채운 뒤 잰다(줄 수는 260, 114) |
| 그대로인 파일 | `lib/00_common.luau` 25410 \| 539 \| `6ce3d08b`, `data/zone1_layout.luau` 4866 \| 135 \| `cace63d5`, `45_secrets.luau` 9956 \| 146 \| `2358166c`, `tools/kiosk_leak_check.luau` 6223 \| 127 \| `1a356926`, `ui/lib/00_ui_common.luau` 9439 \| 283 \| `59e235d0`, `ui/90_dump.luau` 8161 \| 206 \| `3e427240` | 같음 |

**정보보안 조건이 이 절에 거는 것** (구현 전 검토, 값은 없다)

- C4-15 막이 상자는 C4-B01~B08을 지킨다: Part 하나만(C4-B01), 이름 `Barrier_` 접두(C4-B02), 태그 `BarrierOnly` 하나·속성 0(C4-B03), `Anchored`·`CanCollide` 켬, `CanQuery`·`CanTouch`·`CastShadow` 끔, 투명 1(C4-B04), 윗면 30.5에 설 길 없음(C4-B05, C4-15 E3·P1), 서버·클라이언트 코드가 이 상자를 판정에 읽지 않음(C4-B06. 이 절은 게임 코드를 고치지 않는다), `Plaza.Gate` 안·길과 노드를 덮지 않음(C4-B07, C4-15 P4), 끝 확인(C4-B08). 허용 목록 v0.4의 `Workspace.Zone1.Plaza.**<TAB>*`가 덮으므로 v0.5는 만들지 않는다.
- C4-16·C4-17은 `StarterGui.Shop.**`·`StarterGui.Toasts.**`가 덮고 새 ScreenGui 이름이 0이다(C4-S11). C4-18 문서에는 계정 번호·이름과 `SecurityConfig` 값을 옮기지 않는다(C4-S12).
- 공통: 새 이름은 위 표뿐(C4-S02), Edit만·저장 안 함(C4-S13), 내 Studio 경로에 스크립트 0이라 RT-57은 '대상 스크립트 0, FAIL 0'(C4-S10), 확인 Play의 허용 목록 비교 기대는 `unlisted 0·forbidden 0·missing 0, disabled 69·studioOnly 1`(C4-S11).

**공통 도구**

- 조각 올리기: `python -I ops/tools/luau_chunks.py <파일> __Stage_D <모듈 이름> 8000 <출력 폴더>`(hq). 모듈 이름은 맵 `lib_00_common`(build/lib/00_common.luau)·`data_zone1_layout`(build/data/zone1_layout.luau)·`kit_30_plaza`·`kit_99_validate`, UI `UiCommon`(build/ui/lib/00_ui_common.luau)·`UiShop`(40_shop)·`UiToasts`(30_toasts)·`UiDump`(90_dump)·`UiValidate`(99_validate)이다. 맵 조각과 이름이 겹치지 않게 UI 쪽은 `Ui`를 붙인다(UI README의 `Toasts`·`Dump`·`Validate` 이름을 이번에는 쓰지 않는다). 조각마다 누적 길이·줄바꿈 수·crc32를 로컬과 맞춘다. 고친 파일은 로컬 서명이 위 '고친 뒤' 값과 같아야 올린다.
- 맵 실행기(한 번의 `execute_luau`, Edit). `NAMES`와 `ARGS`만 바꿔 쓴다. 돌려주는 글은 키트·검증의 출력(한국어, 유효한 UTF-8)이다.

```lua
local ST = game:GetService("ServerStorage"):FindFirstChild("__Stage_D")
local NAMES = { "lib_00_common", "data_zone1_layout", "kit_99_validate" }
local ARGS = {}
if ST == nil then
	return "STOP __Stage_D 없음"
end
local buf, t0 = { "return function(ARGS)\n" }, os.clock()
for _, n in ipairs(NAMES) do
	if os.clock() - t0 > 5 then
		error("watchdog: runner")
	end
	local m = ST:FindFirstChild(n)
	if m == nil then
		return "STOP 조각 없음 " .. n
	end
	buf[#buf + 1] = m.Source
end
buf[#buf + 1] = "\nend\n"
local tmp = Instance.new("ModuleScript")
tmp.Name = "__run_D"
tmp.Source = table.concat(buf)
tmp.Parent = ST
local okLoad, fn = pcall(require, tmp)
tmp:Destroy()
if not okLoad then
	return "LOAD " .. (string.gsub(tostring(fn), "[\128-\255]+", "?"))
end
local okRun, res = pcall(fn, ARGS)
if not okRun then
	return "ERR " .. (string.gsub(tostring(res), "[\128-\255]+", "?"))
end
return res
```

- crc32(Studio, 계획 8장 (3)과 같다. 아래 조각들이 필요할 때 이 함수를 앞에 붙인다):

```lua
local function crc32(s)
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
```

- F1 UI 검증 기본 실행(Edit, 읽기만): 새 `UiValidate`로 옛 Studio를 재면 `UI PASS 23 / FAIL 2 | ...`(FAIL 줄은 'StarterGui 속성'과 9b 줄. 한글은 `?`로 바뀐다), 고친 뒤 `UI PASS 24 / FAIL 1 | ...`('StarterGui 속성' 하나)이다.

```lua
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage").__Stage_D
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local rows = require(ST.UiValidate:Clone())(L)
local pass, fail, bad, t0 = 0, 0, {}, os.clock()
for _, r in rows do
	if os.clock() - t0 > 5 then
		error("watchdog: d-f1")
	end
	if r.pass then
		pass += 1
	else
		fail += 1
		bad[#bad + 1] = r.check
	end
end
return string.format("UI PASS %d / FAIL %d%s", pass, fail, if #bad > 0 then " | " .. (string.gsub(table.concat(bad, "; "), "[\128-\255]+", "?")) else "")
```

- F2 UI 덤프 구역 지문(순서 무시, Edit, 읽기만). 저장·다시 열기로 보조 객체 자리나 접힌 속성 순서가 바뀌어도 같은 트리면 같은 값이다(build/ui/README '규칙' 마지막 줄의 뜻). 줄마다 '조상 경로|클래스|속성 낱말 crc32의 합'을 만들고 그 crc32를 모두 더한다. 파일 쪽은 같은 식의 파이썬(`_intd/fp_dump.py`)으로 잰 값이 위 '기대 값' 표의 값이다. 고치기 전(4번 단계) Studio가 옛 파일 값과 다르면 Studio를 바꾸지 말고 보고한다. 끝(8번 단계)에는 새 파일 값과 같아야 한다.

```lua
-- 위 crc32 함수를 여기 앞에 붙인다
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage").__Stage_D
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local dumpFn = require(ST.UiDump:Clone())
local t0 = os.clock()
local function fp(txt)
	local stack, total, n = {}, 0, 0
	for _, l in string.split(txt, "\n") do
		if os.clock() - t0 > 5 then
			error("watchdog: d-f2")
		end
		if l ~= "" then
			local sp = #(string.match(l, "^ *"))
			local d = sp // 2
			local parts = string.split(string.sub(l, sp + 1), " | ")
			for k = #stack, d + 1, -1 do
				stack[k] = nil
			end
			stack[d + 1] = parts[1]
			local ts = 0
			if parts[3] then
				for _, tok in string.split(parts[3], " ") do
					ts = (ts + crc32(tok)) % 4294967296
				end
			end
			total = (total + crc32(table.concat(stack, "/", 1, d + 1) .. "|" .. parts[2] .. "|" .. string.format("%08x", ts))) % 4294967296
			n += 1
		end
	end
	return string.format("%d %08x", n, total)
end
return "Shop " .. fp(dumpFn(L, { "Shop" })) .. " | Toasts " .. fp(dumpFn(L, { "Toasts" }))
```

같은 식의 파이썬(파일 쪽, `ui_tree_dump.txt`의 108~184줄과 288~310줄): 줄마다 앞 공백 수 ÷ 2 = 깊이, `' | '`로 나눈 첫 칸이 이름, 둘째가 클래스, 셋째(있으면)를 `' '`로 나눈 낱말마다 zlib crc32를 더해(mod 2^32) `'%08x'`로 쓰고, '깊이까지의 조상 이름을 `/`로 이은 경로|클래스|그 값'의 crc32를 모두 더한다(mod 2^32). 출력은 '줄 수 합(16진 8자리)'이다. 레포 밖 사본 `C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/pm9/c4/_intd/fp_dump.py`가 이 식이다(`python -I -X utf8 fp_dump.py build/ui/ui_tree_dump.txt`).

#### C4-15 게이트 탑 첫 칸에 올라서지 못하게 막이 상자 하나를 더한다 (근거: W4-56, FD-VDZ-1, Q-17, 결함 H-05·K8-02)

- **원인(코드에서 확인한 것)**: design `build/30_plaza.luau`의 Gate 절(원점 `gateFr = at(0, 0.7, -26)`)에서 동쪽 탑은 `Tower_Base` 7×1.6×7(월드 y 0.7~2.3, x 10.5~17.5, z −29.5~−22.5), `Tower_Shaft1` 5.4(윗면 10.3), `Tower_Shaft2` 4.6(윗면 18.3), `Tower_Shaft3` 3.8(윗면 26.3)이 모두 `STRUCT`·`STRUCT_SH`(충돌·질의 켬)이고, `Tower_Lantern`·`Tower_Roof`(윗면 30.5)·`Tower_Spike`·`Tower_Coin`과 `Beam`·`BannerW`·`BannerE`는 옵션이 없어 충돌이 없다(lib `P`의 `collide` 기본 false). 그래서 땅(0.7) → 받침(2.3, 테두리 0.8) → Shaft1(10.3, 테두리 0.4) → … 층마다 8.0씩 오르는 계단이다. T18 K8-01 실측은 제자리 7.31, 키를 누른 채 이어 뛸 때 첫 두 번 8.72·8.05다. 땅 모서리에서 탑 가운데로 밀며 연타하면 첫 점프로 받침에 내려앉고 다음 점프로 첫 칸 윗면 10.3에 올라선다(4곳 중 3곳, 2.3~2.4초). 받침 테두리에서 시작하면 닿기만 하고(발 최고 9.94~10.29) 떨어졌다(T18 H 원자료). `Gate`에는 막이가 없다: `BarrierOnly`는 `Cliffs.Barriers` 2와 `Plaza.Kiosk.Booth` 9뿐이고 `99_validate` 274~282줄도 그 두 곳만 허용한다. 키오스크 벽 식의 S는 '지면에서 점프 한 번에 닿는 면'만 세서(Q-17) 탑을 층층이 오르는 길을 빼고 있었다. 서쪽 기둥은 `PillarW_Base` 윗면 2.3 위 첫 충돌 턱이 `PillarW_Shaft` 윗면 15.3이라(머리·보·깃발은 충돌 없음) 2.3 + 8.72 = 11.02로 4.28 모자라 같은 틈이 없다. 보고(H-05)의 원인 설명과 다른 점은 없다.
- **자리**: `build/30_plaza.luau`(머리 주석, 옵션 표 자리 35줄 다음, Gate 절 108줄 다음, 151줄), `build/99_validate.luau`(머리 주석 9줄 다음, 키오스크 `do` 블록의 274~282줄), Studio `Workspace.Zone1.Plaza.Gate`(키트를 다시 돌려 맞춘다), 문서 `build/README.md`(C4-18 표의 R1~R8)와 `docs/zone1-level-design.md`(C4-18 표의 L1·L3~L7·L10~L17).
- **바꿀 내용**: 이름·치수·자리는 FD-VDZ-1 그대로다(새로 설계하지 않는다). `P(gate, "Barrier_Tower", V(7, 28.2, 7), rel(gateFr, 14, 15.7, 0), "White", barrierOpts())` = 월드 중심 (14, 16.4, −26), x 10.5~17.5, y 2.3~30.5, z −29.5~−22.5(받침 자리 그대로, 받침 윗면부터 지붕 윗면까지). Anchored, CanCollide true, CanQuery·CanTouch·CastShadow false, Transparency 1, 태그 `BarrierOnly` 하나, 렌더 예산 밖(`hidden`). `Gate`(Atomic) 안이라 탑과 같이 스트리밍된다. `Gate` 경계 상자(x −16.5~17.5, y 0.7~35.0, z −29.5~−22.5) 안이라 `Gate` 피벗은 바뀌지 않는다.

`build/30_plaza.luau`:

① 머리 주석 5줄을 바꾼다. 앞:
```lua
--     Floors: 광장·장터 바닥·테두리, 엠블럼 2, 판매 링 2 (8)    Gate: 존 문 아치 + 게이트 타워 (14, Atomic, 보 앞뒤 간판 2)
```
뒤:
```lua
--     Floors: 광장·장터 바닥·테두리, 엠블럼 2, 판매 링 2 (8)    Gate: 존 문 아치 + 게이트 타워 (14 + 탑 막이 1, Atomic, 보 앞뒤 간판 2)
```
② 17줄(아래) 바로 아래에 한 줄을 넣는다:
```lua
--     웨이브 3(W3-51): 벽 윗면을 8.15 -> 13.2 로 올려 벽 위와 지붕 위에 올라서지 못하게 했다. 뚜껑은 그대로(윗면 8.15).
```
넣을 줄:
```lua
--   게이트 탑 막이 1(Gate 안 Barrier_Tower, 같은 규칙. 받침 7 x 7 자리를 y 2.3~30.5 로 덮는다. 웨이브 4c W4-56, 아래 Plaza.Gate 절).
```
③ 35줄 `local STRUCT_SH = …` 바로 아래에 두 줄을 넣는다(키오스크 벽 9와 탑 막이 1이 같은 함수를 쓴다. `D()`가 받은 표에 `shape`를 쓰므로 부를 때마다 새 표를 주는 모양은 그대로다):
```lua
-- 투명 벽 옵션(BarrierOnly 하나만·CanCollide·CanQuery 끔·투명 1·렌더 예산 밖). 부를 때마다 새 표(D() 가 받은 표에 shape 를 쓴다). 키오스크 벽 9 + 게이트 탑 막이 1
local function barrierOpts() return { collide = true, query = false, tag = "BarrierOnly", trans = 1, hidden = true } end
```
④ 108줄 `P(gate, "Tower_Coin", …)` 바로 아래에 다섯 줄을 넣는다:
```lua
-- 게이트 탑 막이(W4-56, FD-VDZ-1, 웨이브 4c). T18 H-05: 땅 모서리에서 밀며 점프를 연타하면 받침(윗면 2.3)을 거쳐 Shaft1 윗면(10.3)에 올라섰다
--   (연속 점프 첫 두 번 8.72·8.05 > 층 사이 8.0). 받침 7 x 7 자리를 받침 윗면 2.3 부터 지붕(Tower_Roof) 윗면 30.5 까지 덮어 받침·몸통 위 어디에도 서지 못한다.
--   둘레에서 설 수 있는 가장 높은 면 + 8.8 은 30.5 에 닿지 않는다. 가로세로가 받침과 같아 아치 아래 길과 탑 둘레 땅은 줄지 않는다. Gate(Atomic) 안이라 탑과 같이 스트리밍된다.
--   서쪽 기둥은 받침 윗면 2.3 + 8.8 = 11.1 이 몸통 윗면 15.3 보다 낮고 머리·보·깃발은 충돌이 없어 막지 않는다.
P(gate, "Barrier_Tower", V(7, 28.2, 7), rel(gateFr, 14, 15.7, 0), "White", barrierOpts())
```
⑤ 151줄(옛 `barrierOpts` 정의, 아래)을 지운다. 149·150줄(`WALL_BOTTOM`·`WALL_TOP`·`LID_TOP`)과 152~157줄(키오스크 벽 코드)은 한 글자도 바꾸지 않는다:
```lua
local function barrierOpts() return { collide = true, query = false, tag = "BarrierOnly", trans = 1, hidden = true } end
```

`build/99_validate.luau`(행 수는 그대로 53이다. 탑 막이 검사는 'BarrierOnly 위치 규칙' 행에 합친다):

① 머리 주석 9줄(아래) 바로 아래에 한 줄을 넣는다:
```lua
-- 웨이브 3(W3-51, Z5b): 키오스크 벽 윗면 13.2(식은 키오스크 행), 숨은 상자 검사 네 행(13절. Secrets 폴더가 없으면 SKIP), 외부 에셋 검사에 Attachment 허용(PromptAttachment).
```
넣을 줄:
```lua
-- 웨이브 4c(W4-56): BarrierOnly 위치 규칙 행에 게이트 탑 막이(Plaza.Gate.Barrier_Tower 1)의 자리·크기·규칙 값 검사를 합쳤다(행 수 그대로).
```
② 키오스크 `do` 블록 안의 274~282줄(9줄, `local nTagged, nBadLoc = 0, 0`부터 `check("BarrierOnly 위치 규칙: …")`까지)을 아래 33줄로 바꾼다. 283줄 `end`(키오스크 `do` 블록 닫기)는 그대로다. `plaza`·`barriers`·`kioskF`·`ruleOk`·`check`·`BUILD_CONSTRUCTION_FENCE`·`CollectionService`는 지금 있는 이름이다. 앞:
```lua
	local nTagged, nBadLoc = 0, 0
	for _, inst in ipairs(CollectionService:GetTagged("BarrierOnly")) do
		if inst:IsDescendantOf(workspace) then
			nTagged += 1
			if not ((barriers and inst:IsDescendantOf(barriers)) or (kioskF and inst:IsDescendantOf(kioskF))) then nBadLoc += 1 end
		end
	end
	local expBarrier = (BUILD_CONSTRUCTION_FENCE and 2 or 0) + 9
	check("BarrierOnly 위치 규칙: Workspace 안 태그는 Zone1.Cliffs.Barriers(울타리 뒤 2)와 Zone1.Plaza.Kiosk(키오스크 9) 아래에만 있다(계획 3장 태그 표)", nTagged == expBarrier and nBadLoc == 0, string.format("태그 %d (기대 %d), 자리 밖 %d", nTagged, expBarrier, nBadLoc))
```
뒤:
```lua
	-- 게이트 탑 막이(W4-56): Plaza.Gate 안 Barrier_Tower 하나. 규칙 값은 위 ruleOk, 가로세로 자리·크기는 Tower_Base 와 같고(아치 아래 길을 줄이지 않는다),
	--   아랫면 = Tower_Base 윗면(틈 0), 윗면 >= Tower_Roof 윗면이라 받침·몸통 위 어디에도 서지 못한다
	local gateM = plaza:FindFirstChild("Gate")
	local nTagged, nBadLoc, nGate = 0, 0, 0
	for _, inst in ipairs(CollectionService:GetTagged("BarrierOnly")) do
		if inst:IsDescendantOf(workspace) then
			nTagged += 1
			if gateM and inst:IsDescendantOf(gateM) then
				nGate += 1
			elseif not ((barriers and inst:IsDescendantOf(barriers)) or (kioskF and inst:IsDescendantOf(kioskF))) then
				nBadLoc += 1
			end
		end
	end
	local towerOk, towerTxt = false, "Barrier_Tower·Tower_Base·Tower_Roof 중 없는 것"
	do
		local tw = gateM and gateM:FindFirstChild("Barrier_Tower")
		local tb = gateM and gateM:FindFirstChild("Tower_Base")
		local tr = gateM and gateM:FindFirstChild("Tower_Roof")
		if tw and tb and tr and tw:IsA("Part") and tw.Shape == Enum.PartType.Block then
			local twBot, twTop = tw.Position.Y - tw.Size.Y / 2, tw.Position.Y + tw.Size.Y / 2
			local baseTop, roofTop = tb.Position.Y + tb.Size.Y / 2, tr.Position.Y + tr.Size.Y / 2
			towerOk = ruleOk(tw) and tw.CFrame.RightVector:Dot(Vector3.xAxis) > 0.99999 and tw.CFrame.UpVector:Dot(Vector3.yAxis) > 0.99999
				and math.abs(tw.Position.X - tb.Position.X) < 1e-3 and math.abs(tw.Position.Z - tb.Position.Z) < 1e-3
				and math.abs(tw.Size.X - tb.Size.X) < 1e-3 and math.abs(tw.Size.Z - tb.Size.Z) < 1e-3
				and math.abs(twBot - baseTop) < 1e-3 and twTop >= roofTop - 1e-3
			towerTxt = string.format("Barrier_Tower y %.2f~%.2f(받침 윗면 %.2f, 지붕 윗면 %.2f), 가로세로 %.1fx%.1f(받침 %.1fx%.1f)%s",
				twBot, twTop, baseTop, roofTop, tw.Size.X, tw.Size.Z, tb.Size.X, tb.Size.Z, ruleOk(tw) and "" or ", 규칙 값 다름")
		end
	end
	local expBarrier = (BUILD_CONSTRUCTION_FENCE and 2 or 0) + 9 + 1
	check("BarrierOnly 위치 규칙: Workspace 안 태그는 Zone1.Cliffs.Barriers(울타리 뒤 2)·Zone1.Plaza.Kiosk(키오스크 9)·Zone1.Plaza.Gate(게이트 탑 막이 1) 아래에만 있다(계획 3장 태그 표). 탑 막이는 규칙 값이 같고 받침 자리를 받침 윗면부터 지붕 윗면까지 덮는다(W4-56)",
		nTagged == expBarrier and nBadLoc == 0 and nGate == 1 and towerOk, string.format("태그 %d (기대 %d), 자리 밖 %d, 게이트 %d, %s", nTagged, expBarrier, nBadLoc, nGate, towerTxt))
```

Studio(Edit, Play가 아닐 때): 위 두 파일의 로컬 서명이 '기대 값' 표와 같은지 본 뒤 조각으로 올리고, 아래 Edit 확인 (가)를 모두 잰 다음, 실행기로 `NAMES = { "lib_00_common", "data_zone1_layout", "kit_30_plaza" }`, `ARGS = {}`를 한 번 돌린다(키트가 새 `Plaza`·`TempPhase1`을 DataModel 밖에서 다 만든 뒤 옛 폴더와 양보 없이 바꿔 끼운다, W3-01). 키트 로그 기대: `KIT 30_plaza: parts=<옛 키트와 같은 수> hidden=10`(옛 9), `Plaza 계약 위반 0 / TempPhase1 계약 위반 0, 외부 에셋·허용 밖 클래스 0 / 0`, `snapshot Plaza <새 값> (인스턴스 133), TempPhase1 5930bf4c (인스턴스 116), Fence 자식 26, SpawnLocation 자식 0`. 손으로 부품을 만들거나 옮기지 않는다.

- **Edit 확인 사례** (고치기 전 = 키트를 돌리기 전, 새 검증으로 옛 맵을 잰다. 모두 읽기만)
  1. **E1 맵 `99_validate` 기본 실행**(실행기 `NAMES = { "lib_00_common", "data_zone1_layout", "kit_99_validate" }`, `ARGS = {}`). (가) 'BarrierOnly 위치 규칙' 행만 FAIL, 상세 `태그 11 (기대 12), 자리 밖 0, 게이트 0, Barrier_Tower·Tower_Base·Tower_Roof 중 없는 것`, 마지막 줄 `RESULT PASS 52 / FAIL 1 / WARN 0 / SKIP 0`. (나) 같은 행 PASS, 상세 `태그 12 (기대 12), 자리 밖 0, 게이트 1, Barrier_Tower y 2.30~30.50(받침 윗면 2.30, 지붕 윗면 30.50), 가로세로 7.0x7.0(받침 7.0x7.0)`, 마지막 줄 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`. (가)·(나) 모두 키오스크 행 상세가 면 이름까지 `벽 윗면 13.20 >= 설 수 있는 가까운 최고 면 2.30(Gate/PillarW_Base) + 8.8 + 2 = 13.10`이고, 정적 렌더 합계 1,227 그대로, '부품 수' INFO의 투명 마커·벽 219 → 220, Plaza 자손 131 → 132다. 'rayGrid(BootCheck 규칙)' 행과 '지면 광선 격자(Baseplate 제외)' 행의 상세를 (가)·(나)에 나란히 적는다. 같아야 한다(막이는 `CanQuery`가 꺼져 서버 광선에 보이지 않는다는 C4-B05의 전제). 다르면 두 행이 PASS·구멍 0인지 보고 다른 글자를 그대로 적어 PM·정보보안팀에 넘긴다(그것만으로 멈추지 않는다).
  2. **E2 탑 윗면 노출**(아래 조각, 고치기 전 노출 > 0 → 고친 뒤 0). Gate 안 충돌 파트를 `BarrierOnly`와 나머지로 나누고, 여섯 부품 윗면을 가장자리 0.05 안쪽 21 × 21 점으로 나눠 점 + (0, 0.1, 0)이 다른 충돌 파트 안이거나 점 + (0, h, 0)(h = 0.1, 1, 2, 3)이 막이 안이면 덮인 점으로 센다. (가) `Tower_Base 2.30 216/441, Tower_Shaft1 10.30 152/441, Tower_Shaft2 18.30 152/441, Tower_Shaft3 26.30 441/441, PillarW_Base 2.30 216/441, PillarW_Shaft 15.30 441/441`. (나) `Tower_` 넷 모두 `0/441`, `PillarW` 둘은 그대로(받침 2.30은 설 수 있는 면이고, 몸통 15.30은 받침에서 13.00 위라 닿지 않는다). 파이썬으로 같은 식을 미리 돌려 맞췄다(Studio에서는 아직 못 돌렸다).
  3. **E3 막이 윗면에 닿는 길**(아래 조각, 고치기 전 FAIL → 고친 뒤 PASS). Zone1 안 충돌 파트(`BarrierOnly` 제외) 가운데 받침 자리까지 수평 거리(경계 상자 기준, 키오스크 행과 같은 식)가 15 안이고 윗면 가운데 + 0.1이 막이 안이 아닌 것의 가장 높은 윗면 S2에 8.8을 더해 30.5와 견준다. (가) `26.30(Gate/Tower_Shaft3) + 8.8 = 35.10 FAIL`. (나) `1.20(Booth/Base) + 8.8 = 10.00 PASS`(카운터 윗면 3.6은 키오스크 벽 안이라 빠진다).
  4. **E4 Plaza에서 막이 줄만 뺀 해시**(조각 `chk_c415_e4`, 실행기 `NAMES = { "lib_00_common", "chk_c415_e4" }`). (가) `rest e59fbfea/132, extra 0: `. (나) `rest e59fbfea/132, extra 1: Gate/Barrier_Tower|Part|S7.000,28.200,7.000|C14.000,16.400,-26.000,1.000,0.000,0.000,0.000,1.000,0.000,0.000,0.000,1.000|K255,255,255|SmoothPlastic/T1.000|A11000|Block|#BarrierOnly`. `rest`가 `e59fbfea`가 아니면 막이 말고 다른 줄(예: `Gate` 피벗)이 바뀐 것이니 멈추고, `Gate` 모델 줄(`PV`)만 따로 찍어 보고한다(경계 상자 가운데 (0.5, 17.85, −26)이 예상이지만 확인하지 못했다).
  5. **E5 snapshot과 재실행**(실행기 `kit_99_validate`, `ARGS = { snap = true }`). (가) 열두 곳이 build/README '웨이브 4a' 값과 같다: Ground `c22f239e/75`, Cliffs `4e487b88/303`, Plaza `e59fbfea/132`, OreSpawns `4a19fafd/239`, TempPhase1 `5930bf4c/116`, ZoneData.Zone1 `31868844/63`, Secrets `80169378/69`, Landmarks `7175eb90/78`, Props `e5205f0a/765`, Ores `f3a8a705/67`, Pickaxes `53b632ba/53`, SpawnLocation `befaa82f/1`. 하나라도 다르면 Studio 맵이 키트와 달라진 것이니 키트를 돌리지 말고 멈춰 보고한다. (나) Plaza만 `<새 값>/133`이고 나머지 열한 곳은 그대로다. 키트를 두 번 더 돌려도(모두 세 번) 같은 Plaza 값이다.
  6. **E6 맵 지문**(아래 조각, 키트 전과 뒤). 전 `1449 -6669.09 12177.31 -173080.35`(±0.1. 4a 기록 값), 뒤는 BasePart 1,450이고 합이 정확히 (+14.00, +16.40, −26.00)(±0.01)만큼 바뀐다(기대 (−6655.09, 12193.71, −173106.35)). 이 조각은 `Workspace._Preview_*`가 없을 때 돌린다.
  7. **E7 CanQuery 계약과 태그 수**(아래 조각, 전·뒤). (가) `violations 0, BarrierOnly 11`, (나) `violations 0, BarrierOnly 12`(`BootCheck.canQueryViolations`와 같은 식: mapRoots 아래 'CanCollide true·CanQuery false·BarrierOnly 아님' 파트 0).
  8. **E8 서명**: 로컬(`python -I -c "import sys,zlib;…"`) = Studio 조각 모듈(길이·줄바꿈 수·crc32). `30_plaza.luau` 23340 \| 363 \| `f2c294a4`, `99_validate.luau` 57662 \| 836 \| `1e440f20`. 그대로인 맵 파일은 '기대 값' 표대로다. 내 Studio 경로 `Workspace.Zone1.Plaza`에 스크립트 0(RT-57 대상 0, FAIL 0).

E2 조각:

```lua
local CS = game:GetService("CollectionService")
local z1 = workspace:FindFirstChild("Zone1")
local plazaF = z1 and z1:FindFirstChild("Plaza")
local gate = plazaF and plazaF:FindFirstChild("Gate")
if gate == nil then
	return "NO GATE"
end
local t0 = os.clock()
local function inside(b, p)
	local q = b.CFrame:PointToObjectSpace(p)
	return math.abs(q.X) <= b.Size.X / 2 and math.abs(q.Y) <= b.Size.Y / 2 and math.abs(q.Z) <= b.Size.Z / 2
end
local coll, bars = {}, {}
for _, d in ipairs(gate:GetDescendants()) do
	if d:IsA("BasePart") and d.CanCollide then
		if CS:HasTag(d, "BarrierOnly") then
			bars[#bars + 1] = d
		else
			coll[#coll + 1] = d
		end
	end
end
local out = {}
for _, nm in ipairs({ "Tower_Base", "Tower_Shaft1", "Tower_Shaft2", "Tower_Shaft3", "PillarW_Base", "PillarW_Shaft" }) do
	local part = gate:FindFirstChild(nm)
	if part then
		local c, s = part.Position, part.Size
		local top, n, exposed = c.Y + s.Y / 2, 20, 0
		for ix = 0, n do
			if os.clock() - t0 > 5 then
				error("watchdog: c415-e2")
			end
			for iz = 0, n do
				local x = c.X - s.X / 2 + 0.05 + ix * (s.X - 0.1) / n
				local z = c.Z - s.Z / 2 + 0.05 + iz * (s.Z - 0.1) / n
				local free = true
				for _, o in ipairs(coll) do
					if o ~= part and inside(o, Vector3.new(x, top + 0.1, z)) then
						free = false
					end
				end
				for _, h in ipairs({ 0.1, 1, 2, 3 }) do
					for _, b in ipairs(bars) do
						if inside(b, Vector3.new(x, top + h, z)) then
							free = false
						end
					end
				end
				if free then
					exposed += 1
				end
			end
		end
		out[#out + 1] = string.format("%s %.2f %d/%d", nm, top, exposed, (n + 1) * (n + 1))
	end
end
return table.concat(out, ", ")
```

E3 조각:

```lua
local CS = game:GetService("CollectionService")
local z1 = workspace:FindFirstChild("Zone1")
if z1 == nil then
	return "NO ZONE1"
end
local t0 = os.clock()
local bars = {}
for _, d in ipairs(CS:GetTagged("BarrierOnly")) do
	if d:IsA("BasePart") and d:IsDescendantOf(workspace) then
		bars[#bars + 1] = d
	end
end
local function inBar(p)
	for _, b in ipairs(bars) do
		local q = b.CFrame:PointToObjectSpace(p)
		if math.abs(q.X) <= b.Size.X / 2 and math.abs(q.Y) <= b.Size.Y / 2 and math.abs(q.Z) <= b.Size.Z / 2 then
			return true
		end
	end
	return false
end
local best, bestName = -math.huge, "none"
for i, d in ipairs(z1:GetDescendants()) do
	if i % 200 == 0 and os.clock() - t0 > 5 then
		error("watchdog: c415-e3")
	end
	if d:IsA("BasePart") and d.CanCollide and not CS:HasTag(d, "BarrierOnly") then
		local c = d.CFrame
		local ex, ey, ez = d.Size.X / 2, d.Size.Y / 2, d.Size.Z / 2
		local hx = math.abs(c.RightVector.X) * ex + math.abs(c.UpVector.X) * ey + math.abs(c.LookVector.X) * ez
		local hy = math.abs(c.RightVector.Y) * ex + math.abs(c.UpVector.Y) * ey + math.abs(c.LookVector.Y) * ez
		local hz = math.abs(c.RightVector.Z) * ex + math.abs(c.UpVector.Z) * ey + math.abs(c.LookVector.Z) * ez
		local ddx = math.max(10.5 - (c.X + hx), (c.X - hx) - 17.5, 0)
		local ddz = math.max(-29.5 - (c.Z + hz), (c.Z - hz) + 22.5, 0)
		local top = c.Y + hy
		if math.sqrt(ddx * ddx + ddz * ddz) <= 15 and top > best and not inBar(Vector3.new(c.X, top + 0.1, c.Z)) then
			best, bestName = top, (d.Parent and d.Parent.Name or "?") .. "/" .. d.Name
		end
	end
end
return string.format("%.2f(%s) + 8.8 = %.2f %s", best, bestName, best + 8.8, if best + 8.8 < 30.5 then "PASS" else "FAIL")
```

E4 조각(`__Stage_D.chk_c415_e4`의 `Source`. 작아서 `execute_luau` 한 번으로 `m.Source = [==[ … ]==]`로 넣어도 된다. lib 뒤에 이어 붙여 돌리므로 `describe`·`crc32`는 lib의 것이다):

```lua
local plazaF = workspace.Zone1:FindFirstChild("Plaza")
local lines, extra = { describe(plazaF, plazaF) }, {}
local t0 = os.clock()
for i, d in ipairs(plazaF:GetDescendants()) do
	if i % 50 == 0 and os.clock() - t0 > 5 then
		error("watchdog: c415-e4")
	end
	local l = describe(plazaF, d)
	if string.sub(l, 1, 19) == "Gate/Barrier_Tower|" then
		extra[#extra + 1] = l
	else
		lines[#lines + 1] = l
	end
end
table.sort(lines)
return string.format("rest %08x/%d, extra %d: %s", crc32(table.concat(lines, "\n")), #lines, #extra, extra[1] or "")
```

E6 조각:

```lua
local n, sx, sy, sz, t0 = 0, 0, 0, 0, os.clock()
for i, d in ipairs(workspace:GetDescendants()) do
	if i % 500 == 0 and os.clock() - t0 > 5 then
		error("watchdog: c415-e6")
	end
	if d:IsA("BasePart") then
		n += 1
		sx += d.Position.X
		sy += d.Position.Y
		sz += d.Position.Z
	end
end
return string.format("%d %.2f %.2f %.2f", n, sx, sy, sz)
```

E7 조각:

```lua
local CS = game:GetService("CollectionService")
local roots = { workspace:FindFirstChild("Zone1"), workspace:FindFirstChild("SpawnLocation"), workspace:FindFirstChild("Baseplate") }
local bad, nb, t0 = 0, 0, os.clock()
for _, r in ipairs(roots) do
	if r then
		local list = r:GetDescendants()
		table.insert(list, r)
		for i, d in ipairs(list) do
			if i % 200 == 0 and os.clock() - t0 > 5 then
				error("watchdog: c415-e7")
			end
			if d:IsA("BasePart") and d.CanCollide and not d.CanQuery then
				if CS:HasTag(d, "BarrierOnly") then
					nb += 1
				else
					bad += 1
				end
			end
		end
	end
end
return string.format("violations %d, BarrierOnly %d", bad, nb)
```

- **확인 Play로 넘길 것** (4c 확인 Play, PC 1인, 정직한 회차. '선 표본' = Heartbeat 표본 가운데 `Humanoid.FloorMaterial`이 Air가 아니고 `HumanoidRootPart.AssemblyLinearVelocity.Y`의 크기가 2보다 작은 것. 뛰는 첫 프레임과 내려앉는 프레임은 세로 속도가 커서 빠진다. T18 원자료에는 이런 한두 프레임짜리 접지 값(키오스크 곁 발 3.72, 탑 곁 11.97, 0.22초 이하)이 있었다. 발 = HRP.Y − 2.277)
  - P1 동쪽 탑(W4-56 검수): 땅 모서리 NE (18.6, −30.6)·SE (18.6, −21.4)·NW (9.4, −30.6)·SW (9.4, −21.4)마다 QA `teleport { pos = { x, 0.7, z } }`(y에 3이 더해져 떨어진다)로 놓고 2초 뒤 아래 측정 조각(Client)을 돌린다(9초씩). 기대: 네 곳 모두 발 최고 ≤ 받침 윗면 + 8.8 = 11.1(예상 약 9.4), 받침 자리(x 10.5~17.5, z −29.5~−22.5)에서 수평 1.5 안 선 표본 가운데 발 > 0.85인 것 0(받침 위에도 서지 못한다), 발 > 25인 표본 0(막이 윗면, C4-B05), 서버 `state.sec.totals`의 `MOVE_*` 변화 0. T18 값(SE·NW·SW에서 2.3~2.4초 만에 발 10.30)과 나란히 적는다. 받침 위로 순간이동하는 시험은 하지 않는다(상자 안에 넣게 된다).
  - P2 서쪽 기둥(W4-56 '같은 방법으로 시험'): 모서리 (−17.4, −29.4)·(−17.4, −22.6)·(−10.6, −29.4)·(−10.6, −22.6)에서 기둥 가운데 (−14, −26) 쪽으로 9초씩(측정 조각의 `CX, CZ = -14, -26`, 발자리 −16.3, −11.7, −28.3, −23.7, `LIMIT = 2.45`). 기대: 발 최고 ≤ 11.1, 발 > 2.45인 선 표본 0(받침 2.30 위에 서는 것은 된다), `MOVE_*` 0. 받침보다 높은 곳에 서면 다음 고치기에서 막는다(대비 사양: `P(gate, "Barrier_PillarW", V(4.6, 14.2, 4.6), rel(gateFr, -14, 8.7, 0), "White", barrierOpts())` = y 2.3~16.5. 기대 개수 13, `99_validate` 조건과 문서를 같이 고친다. 이번에는 만들지 않는다).
  - P3 카메라(막이가 카메라를 더 당기지 않는다): T18 H '가판 카메라'와 같은 방법(Client에서 `BindToRenderStep`(`Enum.RenderPriority.First.Value`)으로 `cam.CFrame`의 방향만 yaw 30도씩 12방향 돌리고 기본 카메라가 정한 거리를 읽는다. 기본 줌 12.5, DevCameraOcclusionMode Zoom)으로 A (9.5, −38)·B (12.2, −38)·C (15.5, −38)·D (13, −35). 기대: T18 값과 ±0.1 안에서 같다(A yaw210 11.1, B yaw180 9.7, C yaw180 9.7, D yaw180 6.6, 나머지 12.5). 판매 링 반지름 7 두 곳은 12.5 그대로다.
  - P4 길: `character_navigation`으로 아치 아래 (0, 0.7, −16) → (0, 0.7, −31), 탑 서쪽 옆 (9, 0.7, −16) → (9, 0.7, −34), 탑 동쪽 (20.5, 0.7, −18) → (20.5, 0.7, −34). 기대: 셋 다 목표 0.7 안에 닿는다(막이 가로세로 = 받침이라 길·땅이 줄지 않는다. (0, −36)은 키오스크 카운터 고리 안이라 목표로 쓰지 않는다).
  - P5 부팅·복제·허용 목록: Play 시작 `BootCheck` fail 0(CanQuery 행 '계약 위반 파트 0', RayGrid 통과). Client에 `Workspace.Zone1.Plaza.Gate.Barrier_Tower`가 있고 CanCollide true·CanQuery false·Transparency 1·태그 `BarrierOnly`. 허용 목록 v0.4 비교 `unlisted 0·forbidden 0·missing 0`, `disabled 69·studioOnly 1` 그대로(C4-S11, 판단은 정보보안팀).
  - P6 CEO 눈(W4-53처럼): 탑 앞·가판 앞 화면이 전과 같은지(막이는 보이지 않아야 한다), 받침(높이 1.6) 앞의 보이지 않는 벽이 어색한지.

측정 조각(Client 데이터모델, 읽기와 입력만, 약 9초. P1 값 그대로, P2는 위 세 값을 바꾼다):

```lua
local CX, CZ = 14, -26
local FX0, FX1, FZ0, FZ1 = 10.5, 17.5, -29.5, -22.5
local LIMIT = 0.85
local H0, DUR, VY_STAND, NEAR = 2.277, 9, 2, 1.5
local RunService = game:GetService("RunService")
local ch = game:GetService("Players").LocalPlayer.Character
local hum = ch and ch:FindFirstChildOfClass("Humanoid")
local hrp = ch and ch:FindFirstChild("HumanoidRootPart")
if not (hum and hrp) then
	return "NO CHARACTER"
end
local dir = Vector3.new(CX - hrp.Position.X, 0, CZ - hrp.Position.Z)
dir = if dir.Magnitude > 1e-3 then dir.Unit else Vector3.zero
local BIND = "__C4_15_push"
local samples, t0 = {}, os.clock()
RunService:BindToRenderStep(BIND, Enum.RenderPriority.Last.Value, function()
	hum.Jump = true
	hum:Move(dir, false)
end)
local conn = RunService.Heartbeat:Connect(function()
	local p, v = hrp.Position, hrp.AssemblyLinearVelocity
	samples[#samples + 1] = { foot = p.Y - H0, x = p.X, z = p.Z, vy = v.Y, g = hum.FloorMaterial ~= Enum.Material.Air }
end)
while os.clock() - t0 < DUR do
	task.wait(0.1)
end
conn:Disconnect()
RunService:UnbindFromRenderStep(BIND)
hum.Jump = false
hum:Move(Vector3.zero, false)
local maxFoot, maxGrounded, nearHigh, standHigh, topCount = -math.huge, -math.huge, 0, 0, 0
local bins = {}
for _, s in ipairs(samples) do
	maxFoot = math.max(maxFoot, s.foot)
	if s.foot > 25 then
		topCount += 1
	end
	if s.g then
		maxGrounded = math.max(maxGrounded, s.foot)
		if math.abs(s.vy) < VY_STAND then
			local dx = math.max(FX0 - s.x, s.x - FX1, 0)
			local dz = math.max(FZ0 - s.z, s.z - FZ1, 0)
			if math.sqrt(dx * dx + dz * dz) <= NEAR and s.foot > LIMIT then
				nearHigh += 1
			end
			if s.foot > 2.45 then
				standHigh += 1
			end
			local key = string.format("%.2f", math.floor(s.foot / 0.05 + 0.5) * 0.05)
			bins[key] = (bins[key] or 0) + 1
		end
	end
end
local binTxt = {}
for k, n in pairs(bins) do
	binTxt[#binTxt + 1] = k .. "x" .. n
end
table.sort(binTxt)
return string.format("samples %d, maxFoot %.2f (<= 11.10), above25 %d, standNear>%.2f %d, stand>2.45 %d, groundedMax %.2f (info), standHeights %s",
	#samples, maxFoot, topCount, LIMIT, nearHigh, standHigh, maxGrounded, table.concat(binTxt, " ", 1, math.min(#binTxt, 12)))
```

판정: P1은 `maxFoot ≤ 11.10`, `above25 0`, `standNear>0.85 0`이고, P2는 `maxFoot ≤ 11.10`, `stand>2.45 0`이다. 선 높이 분포는 고친 뒤 탑 곁에서 0.70 하나, 서쪽 기둥 곁에서 0.70과 2.30뿐이어야 한다. 한 프레임 접지 최고(`groundedMax`)는 참고로만 적는다. W4-56의 '받침보다 높은 곳에 선 프레임 0'도 이 '선 표본'으로 읽는다.

- **지킬 것**
  - 키트 재실행은 `Plaza`·`TempPhase1`을 새 인스턴스로 바꾸고 `SpawnLocation` 값을 다시 쓴다. Studio 맵이 키트와 달라져 있으면(손으로 고친 것) 그것이 사라진다 → E5 (가)에서 열두 곳을 먼저 보고, 뒤에는 E4(막이 줄 하나만 다름)·E5(나머지 열한 곳 그대로)로 지킨다. 같은 시간에 다른 작업이 `TempPhase1.Stall`·`Plaza.Kiosk.Merchant`를 잡고 있으면 그 참조가 옛 인스턴스가 되니, 키트를 돌리는 호출은 다른 작업의 Edit 점검 호출과 겹치지 않게 한다(바꿔 끼우기 자체는 양보 없는 한 번이다).
  - 막이가 카메라를 당기면 가판 둘레 카메라가 짧아진다 → 규칙 값이 키오스크 벽과 같고(T18에서 키오스크 벽은 카메라를 당기지 않았다) P3에서 본다. 가판 앞 카메라가 `Gate/Tower_Shaft1`에 당겨지는 것(T18 D yaw180 6.6)은 이번에 고치지 않는다(W4-66 목록 밖). 막이 뒤에도 같아야 한다.
  - 받침(높이 1.6)이 계단처럼 보이는데 그 위에 못 올라가는 보이지 않는 벽이 생긴다 → P6에서 CEO가 본다. 바꾸자고 하면 대안은 Shaft1 자리 5.4 × 20.2 × 5.4(y 10.3~30.5, 받침 위 서기 허용)인데 `99_validate` 탑 검사 조건과 문서를 같이 바꿔야 해 PM이 정한다.
  - `99_validate`는 lib·data와 이어 붙인 한 함수라 지역 변수 상한(200)이 있다. 새 코드는 키오스크 `do` 블록 안, S 계산 반복 바깥이라 같이 살아 있는 지역 변수가 S 반복 안쪽보다 적다 → E1을 한 번 돌려 문법·상한 오류가 없음을 본다.
  - 키오스크 벽 식의 S는 `BarrierOnly`를 빼고 세지만 덮인 면은 빼지 않아 `Tower_Base` 2.3을 그대로 센다(`PillarW_Base`도 2.3) → S와 벽 윗면 13.2는 바뀌지 않는다(E1 키오스크 행 상세가 전과 같아야 한다).
  - 막이는 클라이언트로 복제되는 맵 부품이라 보안 장치가 아니다(자기 화면에서 지우면 오를 수 있지만 탑에는 노드·상자·보상이 없다, C4-B06). 서버 코드는 건드리지 않는다.
  - 기록 값이 바뀐다: Plaza 해시, 맵 지문, `BarrierOnly` 개수, 투명 마커·벽 220. 끝 검수·확인 Play·다음 회차의 기대값이 낡으므로 PM이 같이 고친다(crossTask).

#### C4-16 잠긴 카드의 자물쇠를 제목 아래로 내린다 (근거: W4-58, 결함 H-02, K4-10)

- **원인(코드에서 확인한 것)**: `build/ui/40_shop.luau`가 카드 면(`Face` = `ItemCard` 156×228에서 립 5를 뺀 156×223) 위에 `LockOverlay`(Size (1,0,1,0), 위치 0 = 면 전체)를 깔고, 그 안에 `Lock` 아이콘 32×32를 Position (0.5,0,0.4,0)·AnchorPoint (0.5,0.5)로 둔다(73줄, `ui_tree_dump.txt` 141줄, T18 H-02가 Play에서 읽은 값과 같다). 중심 y = 0.4 × 223 = 89.2라 자물쇠 상자는 x 62~94, y 73.2~105.2다. 같은 면의 `NameLabel`(제목, Bold 16, 가운데 정렬, 말줄임)은 (8,76) 140×20이라 y 76~96 전부(32×20)가, `TierLabel`(96~110)은 위쪽 9.2가 덮인다. `LockOverlay`는 글자들 뒤에 만든 형제라 같은 ZIndex(Sibling)에서 위에 그려진다. `ShopController.makeCard`는 템플릿을 복제만 하고 `applyCard`는 `LockOverlay.Visible`과 `Reason.Text = ""`만 쓴다(자물쇠 위치를 읽거나 쓰는 줄 0, 미러 grep: `LockOverlay` 1곳, `"Lock"` 0곳, `Lock.Position` 0곳). 그래서 1주 차의 잠긴 카드 셋(곡괭이 3 `Soon`, 가방 3 `LockedOrder`, 가방 4 `Soon`)이 모두 같은 자리에서 제목을 가린다. 보고와 다른 점은 없다. 덧붙임: 보고의 제안 y 0.62(중심 138.3, y 122.3~154.3)는 위쪽이 `StatA`(114~130)에 걸리고 0.7(y 140~172)은 `Action`(171~)에 닿아, `StatA` 아래·`Action` 위의 빈 띠에 둔다.
- **자리**: Studio `StarterGui.Shop.Templates.ItemCard.Face.LockOverlay.Lock`의 `Position` 한 속성. 레포 `build/ui/40_shop.luau`(카드 템플릿의 Lock 줄), `build/ui/99_validate.luau`('9. 겹침' 절 뒤 9b, 머리 주석), `build/ui/ui_tree_dump.txt` 141줄, `build/ui/README.md`(C4-18 표의 Q1·Q2·Q4), `docs/ui-ux-spec.md`(C4-18 표의 S1·S2, 버전·변경 기록은 U19·U20에 합침).
- **바꿀 내용**: `Lock.Position` (0.5,0,0.4,0) → **(0.5,0,0,148)**. 크기 32×32, AnchorPoint (0.5,0.5), 가로 가운데는 그대로다. 새 자물쇠 상자는 `Face` 기준 x 62~94, y 132~164다: 제목(76~96)·단계(96~110)·`StatA`(114~130)보다 아래이고 `Action`(171, 판 외곽선 3이 바깥으로 그려져 보이는 위 끝은 168)보다 위다. `StatB`(130~146)·`StatC`(146~162) 줄의 가운데(가로 62~94)는 가려질 수 있고 받아들인다(잠긴 카드의 스탯은 아직 살 수 없는 단계의 맛보기이고 이미 어둡게 덮여 있다. 계획과 반박 검토가 같은 판단이다). `Reason`(늘 빈 글자)·`LockOverlay`·다른 카드 요소·`ShopController`·Strings·Config는 바꾸지 않는다. 9b 검증 줄을 더해 이 배치가 다시 깨지지 않게 한다(UI 검증 기대 줄 24 → 25).

`build/ui/40_shop.luau`:

73줄 한 줄을 두 줄로 바꾼다. 앞:
```lua
  I(lov, "Lock", "Lock", 32, { p = U(0.5, 0, 0.4, 0), a = V(0.5, 0.5) })
```
뒤:
```lua
  -- 자물쇠는 제목·단계·주 스탯(StatA) 아래, Action 위에 둔다: Face y 132~164(W4-58, T18 H-02). StatB·StatC 가운데는 가려도 된다. Reason은 비워 둔다(사유는 StatusPlate가 보인다)
  I(lov, "Lock", "Lock", 32, { p = U(0.5, 0, 0, 148), a = V(0.5, 0.5) })
```

`build/ui/99_validate.luau`:

① 머리 주석 5줄을 바꾼다('상점 카드 강조(…) 잘림 경계 계산,' 바로 뒤에 '상점 카드 자물쇠 자리(…, W4-58),'가 들어간다). 앞:
```lua
  터치 44dp와 글자 12dp, TextScaled 0, 외부 에셋 0, 템플릿 숨김, ActionButton 구조, 목표 카드 3상태 높이와 Footer 위치, 상점 탭 순서, 상점 카드 강조(외곽선·Halo·NextRibbon) 잘림 경계 계산, 640x360 포함 6개 캔버스 겹침(스펙 4.3), Theme와 IconKit의 RT-57 패턴.
```
뒤:
```lua
  터치 44dp와 글자 12dp, TextScaled 0, 외부 에셋 0, 템플릿 숨김, ActionButton 구조, 목표 카드 3상태 높이와 Footer 위치, 상점 탭 순서, 상점 카드 강조(외곽선·Halo·NextRibbon) 잘림 경계 계산, 상점 카드 자물쇠 자리(제목·단계·StatA·Action과 안 겹침, W4-58), 640x360 포함 6개 캔버스 겹침(스펙 4.3), Theme와 IconKit의 RT-57 패턴.
```
② '9. 겹침' 절의 `for _, c in CANV do … end`(497줄 `  end`)와 빈 498줄 다음, 499줄 `  -- 10. Theme와 IconKit의 RT-57 패턴 (8장 공통 (7), 주석 -- 뒤는 뗀다)` 바로 위에 아래 35줄(끝 줄은 빈 줄)을 넣는다. 9절의 지역 함수 `rectOf`·`over`와 맨 위의 `find`·`row`를 쓴다:
```lua
  -- 9b. 상점 카드 자물쇠 자리(스펙 5.7.3, W4-58·T18 H-02): 잠긴 카드의 Lock이 제목(NameLabel)·단계(TierLabel)·주 스탯(StatA)·Action과 겹치지 않고
  --     제목 아래, Face 안에 있는지 트리 값으로 경계 계산한다. StatB·StatC와 빈 Reason은 가려도 된다(잠긴 카드의 스탯은 맛보기, 사유는 StatusPlate가 보인다).
  do
    local card = find("Shop.Templates.ItemCard")
    local face = card and card:FindFirstChild("Face")
    local lov = face and face:FindFirstChild("LockOverlay")
    local lock = lov and lov:FindFirstChild("Lock")
    local lbad, lnote = {}, "ItemCard.Face.LockOverlay.Lock 구조 없음"
    if card and face and lov and lock then
      local CW, CH = card.Size.X.Offset, card.Size.Y.Offset
      local FW, FH = face.Size.X.Scale * CW + face.Size.X.Offset, face.Size.Y.Scale * CH + face.Size.Y.Offset
      local ov = rectOf(lov, FW, FH)
      local lr = rectOf(lock, ov[3] - ov[1], ov[4] - ov[2])
      lr = { lr[1] + ov[1], lr[2] + ov[2], lr[3] + ov[1], lr[4] + ov[2] }
      for _, n in { "NameLabel", "TierLabel", "StatA", "Action" } do
        local o = face:FindFirstChild(n)
        local hit = o and over(lr, rectOf(o, FW, FH))
        if o == nil then
          lbad[#lbad + 1] = n .. " 없음"
        elseif hit then
          lbad[#lbad + 1] = n .. " 겹침 " .. hit
        end
      end
      local name = face:FindFirstChild("NameLabel")
      if name and lr[2] < rectOf(name, FW, FH)[4] then
        lbad[#lbad + 1] = "제목 아래가 아님"
      end
      if lr[1] < 0 or lr[2] < 0 or lr[3] > FW or lr[4] > FH then
        lbad[#lbad + 1] = "Face 밖"
      end
      lnote = string.format("Face %.0fx%.0f, 자물쇠 x %.1f~%.1f y %.1f~%.1f", FW, FH, lr[1], lr[3], lr[2], lr[4])
    end
    row("상점 카드 자물쇠: 제목·단계·주 스탯(StatA)·Action과 안 겹침, 제목 아래, Face 안(경계 계산, W4-58)", #lbad == 0 and lock ~= nil, lnote .. (#lbad > 0 and ("; " .. table.concat(lbad, "; ")) or ""))
  end

```

`build/ui/ui_tree_dump.txt`(글자 수가 같아 이 줄만으로는 길이·줄 수가 그대로다. 파일 전체 값은 C4-17의 297줄까지 고친 뒤 '기대 값' 표대로다. Studio 덤프로 파일을 통째로 덮어쓰지 않는다):

141줄(앞 공백 10칸). 앞:
```text
          Lock | Frame | S=32x32 P=(0.5,0,0.4,0) A=(0.5,0.5) ar=1 icon=Lock
```
뒤:
```text
          Lock | Frame | S=32x32 P=(0.5,0,0,148) A=(0.5,0.5) ar=1 icon=Lock
```

Studio ① 바꾸기(한 번의 `execute_luau`, 양보 0. 시작 값 가드 → 7개 ScreenGui 깊은 덤프 → `Position` 한 속성 → 다시 깊은 덤프 → 다른 줄 수. 키트로 `Shop`을 다시 만들지 않는다. 다시 보내면 `ALREADY`):

```lua
local SG = game:GetService("StarterGui")
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild("__Stage_D")
if ST == nil or ST:FindFirstChild("UiCommon") == nil or ST:FindFirstChild("UiDump") == nil then
	return "STOP stage"
end
local lock = SG.Shop.Templates.ItemCard.Face.LockOverlay.Lock
local OLD, NEW = UDim2.new(0.5, 0, 0.4, 0), UDim2.new(0.5, 0, 0, 148)
if lock.Position == NEW then
	return "ALREADY " .. tostring(lock.Position)
end
if lock.Position ~= OLD or lock.AnchorPoint ~= Vector2.new(0.5, 0.5) or lock.Size ~= UDim2.fromOffset(32, 32) then
	return "STOP before " .. tostring(lock.Position) .. " / " .. tostring(lock.AnchorPoint) .. " / " .. tostring(lock.Size)
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local dumpFn = require(ST.UiDump:Clone())
local function ascii(s)
	return (string.gsub(s or "", "[\128-\255]+", "?"))
end
local a = string.split(dumpFn(L, nil, true), "\n")
lock.Position = NEW
local b = string.split(dumpFn(L, nil, true), "\n")
local t0, diff = os.clock(), {}
for i = 1, math.max(#a, #b) do
	if os.clock() - t0 > 5 then
		error("watchdog: c416-diff")
	end
	if a[i] ~= b[i] then
		diff[#diff + 1] = i
	end
end
return string.format("lines %d/%d diff %d | %s => %s", #a, #b, #diff, ascii(a[diff[1] or 0]), ascii(b[diff[1] or 0]))
```

- **Edit 확인 사례**
  1. **E1 템플릿 값으로 겹침 계산**(아래 조각, 스테이지 없이). 고치기 전 `face=156x223 lock=62,73.2,94,105.2 NameLabel=32x20 TierLabel=32x9.2 StatA=0 Action=0 below=false inside=true PASS=false`. 고친 뒤 `face=156x223 lock=62,132,94,164 NameLabel=0 TierLabel=0 StatA=0 Action=0 below=true inside=true PASS=true`.
  2. **E2 UI 검증의 새 9b 줄**(새 `UiValidate`를 올린 뒤, 아래 조각. ASCII로 돌려준다). Studio를 바꾸기 전 `UI PASS 23 / FAIL 2 | lockRow false | Face 156x223, ? x 62.0~94.0 y 73.2~105.2; NameLabel ? 32x20; TierLabel ? 32x9; ? ? ?`. 바꾼 뒤 `UI PASS 24 / FAIL 1 | lockRow true | Face 156x223, ? x 62.0~94.0 y 132.0~164.0`. 9b 말고 다른 줄의 결과는 바꾸기 전과 같아야 한다('StarterGui 속성' 행은 `ShowDevelopmentGui` = true 때문에 전후 모두 FAIL이다. PM이 false로 되돌려 두었으면 각각 `UI PASS 24 / FAIL 1` → `UI PASS 25 / FAIL 0`이다).
  3. **E3 한 줄만 바뀌었는지**: ①의 결과 자체다. 기대 `lines N/N diff 1 | …Lock | Frame | S=32x32 P=(0.5,0,0.4,0) A=(0.5,0.5) ar=1 icon=Lock => …Lock | Frame | S=32x32 P=(0.5,0,0,148) A=(0.5,0.5) ar=1 icon=Lock`. `diff`가 2 이상이거나 다른 줄이 Lock 줄이 아니면 실패로 보고 멈춘다(같은 호출 안에서 앞뒤를 재므로 C4-17의 변경과 섞이지 않는다).
  4. **E4 키트 = Studio**(새 `UiShop`을 올린 뒤, 아래 조각. `L.publish`를 바꾼 사본 빌드라 StarterGui에 붙지 않고 끝에 지운다). Studio를 바꾸기 전 `onlyStudio 1 onlyBuilt 1`(Lock 줄 하나씩), crc 다름, `builtLock {0.5, 0}, {0, 148}`. 바꾼 뒤 `onlyStudio 0 onlyBuilt 0`, crc 둘이 같음. 바꾸기 전에 1보다 크면(키트와 Studio가 다른 곳에서도 어긋남) Studio를 바꾸지 말고 다른 줄을 적어 보고한다.
  5. **E5 덤프 파일 줄**: `require(ST.UiDump:Clone())(L, { "Shop" })`에서 `^%s*Lock | Frame |`로 시작하는 줄을 꺼내 고친 파일의 141줄과 글자 하나까지 견준다(아래 조각). 기대 뒤 `1|          Lock | Frame | S=32x32 P=(0.5,0,0,148) A=(0.5,0.5) ar=1 icon=Lock`. Shop 구역 전체는 F2(순서 무시 지문)로 본다.
  6. **E6 멱등**: ①을 한 번 더 보내면 `ALREADY {0.5, 0}, {0, 148}`만 돌아온다. `40_shop.luau`는 `publish`하지 않으므로 Studio에 영향이 없다.
  7. **E7 컨트롤러가 자물쇠를 옮기지 않는다**(고치기 전후 같음): 아래 조각. 기대 `LockOverlay=1 quotedLock=0 lockPos=0`(CC의 C4-12 고침 뒤에도 같아야 한다).
  8. **(선택) E8 화면**: 카메라 잠금을 잡고 `Workspace._Preview_D`에 앵커 파트 하나(Anchored, 충돌·질의·접촉 끔, 투명 1)와 SurfaceGui(FixedSize 200×260, LightInfluence 0)를 만들고 `ItemCard` 사본을 런타임 '곧 공개' 카드처럼 꾸며(회색 판·체크 아이콘 숨김·글자 (8,0)/(1,−16,1,0), Halo 보라 2, `Preview.Viewport` 숨김과 평면 곡괭이 아이콘, `LockOverlay` 켬. 코드는 `crit-C4-16.json`의 `correctedLuau` 'E8 보강') 한국어·영어 글자로 한 장씩 `screen_capture`한다. 찍은 직후 `_Preview_D`를 지우고 잠금을 푼다. C4-15 E6을 재는 동안에는 하지 않는다. 창이 최소화돼 하얗게 나오면 ceoRequests에 적고 넘어간다(확인 Play P3이 대신한다).

E1 조각:

```lua
local card = game:GetService("StarterGui").Shop.Templates.ItemCard
local face = card.Face
local lov = face.LockOverlay
local lock = lov.Lock
local CW, CH = card.Size.X.Offset, card.Size.Y.Offset
local FW, FH = face.Size.X.Scale * CW + face.Size.X.Offset, face.Size.Y.Scale * CH + face.Size.Y.Offset
local function rectOf(o, W, H)
	local sx, sy = o.Size.X.Scale * W + o.Size.X.Offset, o.Size.Y.Scale * H + o.Size.Y.Offset
	local px = o.Position.X.Scale * W + o.Position.X.Offset - o.AnchorPoint.X * sx
	local py = o.Position.Y.Scale * H + o.Position.Y.Offset - o.AnchorPoint.Y * sy
	return { px, py, px + sx, py + sy }
end
local ov = rectOf(lov, FW, FH)
local l = rectOf(lock, ov[3] - ov[1], ov[4] - ov[2])
l = { l[1] + ov[1], l[2] + ov[2], l[3] + ov[1], l[4] + ov[2] }
local out, bad, t0 = { string.format("face=%gx%g lock=%g,%g,%g,%g", FW, FH, l[1], l[2], l[3], l[4]) }, 0, os.clock()
for _, n in { "NameLabel", "TierLabel", "StatA", "Action" } do
	if os.clock() - t0 > 5 then
		error("watchdog: c416-e1")
	end
	local r = rectOf(face[n], FW, FH)
	local w = math.min(l[3], r[3]) - math.max(l[1], r[1])
	local h = math.min(l[4], r[4]) - math.max(l[2], r[2])
	local hit = w > 1e-6 and h > 1e-6
	if hit then
		bad += 1
	end
	out[#out + 1] = n .. "=" .. (if hit then string.format("%gx%g", w, h) else "0")
end
local below = l[2] >= rectOf(face.NameLabel, FW, FH)[4]
local inside = l[1] >= 0 and l[2] >= 0 and l[3] <= FW and l[4] <= FH
out[#out + 1] = "below=" .. tostring(below) .. " inside=" .. tostring(inside) .. " PASS=" .. tostring(bad == 0 and below and inside)
return table.concat(out, " ")
```

E2 조각:

```lua
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage").__Stage_D
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local rows = require(ST.UiValidate:Clone())(L)
local t0, pass, fail, mine = os.clock(), 0, 0, nil
for _, r in rows do
	if os.clock() - t0 > 5 then
		error("watchdog: c416-e2")
	end
	if r.pass then
		pass += 1
	else
		fail += 1
	end
	if string.find(r.check, "상점 카드 자물쇠", 1, true) then
		mine = r
	end
end
local function ascii(s)
	return (string.gsub(s or "", "[\128-\255]+", "?"))
end
return string.format("UI PASS %d / FAIL %d | lockRow %s | %s", pass, fail, tostring(mine and mine.pass), ascii(mine and mine.detail or "none"))
```

E4 조각(공통 도구의 crc32 함수를 맨 앞에 붙인다):

```lua
local RS = game:GetService("ReplicatedStorage")
local SG = game:GetService("StarterGui")
local ST = game:GetService("ServerStorage").__Stage_D
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local built = nil
L.publish = function(g)
	built = g
	return g
end
require(ST.UiShop:Clone())(L)
local t0 = os.clock()
local function fp(root)
	local base = #root:GetFullName() + 2
	local lines = {}
	for _, d in root:GetDescendants() do
		if os.clock() - t0 > 5 then
			error("watchdog: c416-e4")
		end
		local s = string.sub(d:GetFullName(), base) .. "|" .. d.ClassName
		if d:IsA("GuiObject") then
			s ..= "|" .. tostring(d.Size) .. "|" .. tostring(d.Position) .. "|" .. tostring(d.AnchorPoint) .. "|" .. tostring(d.Visible) .. "|" .. tostring(d.Rotation)
		end
		lines[#lines + 1] = s
	end
	table.sort(lines)
	return lines
end
local A, B = fp(SG.Shop.Templates.ItemCard), fp(built.Templates.ItemCard)
local left = {}
for _, s in A do
	left[s] = (left[s] or 0) + 1
end
local onlyB = 0
for _, s in B do
	if (left[s] or 0) > 0 then
		left[s] -= 1
	else
		onlyB += 1
	end
end
local onlyA = 0
for _, n in left do
	onlyA += n
end
local lockB = tostring(built.Templates.ItemCard.Face.LockOverlay.Lock.Position)
built:Destroy()
return string.format("studio %d built %d onlyStudio %d onlyBuilt %d crc %08x/%08x builtLock %s", #A, #B, onlyA, onlyB, crc32(table.concat(A, "\n")), crc32(table.concat(B, "\n")), lockB)
```

E5 조각:

```lua
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage").__Stage_D
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local txt = require(ST.UiDump:Clone())(L, { "Shop" })
local hits, t0 = {}, os.clock()
for _, line in string.split(txt, "\n") do
	if os.clock() - t0 > 5 then
		error("watchdog: c416-e5")
	end
	if string.find(line, "^%s*Lock | Frame |") then
		hits[#hits + 1] = line
	end
end
return #hits .. "|" .. (hits[1] or "")
```

E7 조각:

```lua
local src = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ShopController.Source
local function count(p)
	return select(2, string.gsub(src, p, ""))
end
return string.format("LockOverlay=%d quotedLock=%d lockPos=%d", count("LockOverlay"), count('"Lock"'), count("Lock%.Position"))
```

- **확인 Play로 넘길 것**
  - P1(PC, Client에서 읽기만): 곡괭이 1~2단계·가방 1단계 프로필로 Play, B로 상점을 연다. 곡괭이 탭과 가방 탭(`Tab_Bag` 클릭)에서 `PlayerGui.Shop.Canvas.Panel.Face.CardScroller`의 `Card_*` 가운데 `Face.LockOverlay.Visible`인 카드마다 `Lock`과 `NameLabel`·`TierLabel`·`StatA`·`Action`의 `AbsolutePosition`·`AbsoluteSize` 겹침(0.5px 넘는 것만)과 `Lock` 위 끝 ≥ `NameLabel` 아래 끝, `Lock` 아래 끝과 `Action.StatusPlate`의 보이는 위 끝(AbsolutePosition.Y − 3 × 배율)의 틈을 적는다. 기대: 곡괭이 `Card_3`, 가방 `Card_3`(이전 단계 먼저, 전체 70% 투명)·`Card_4`(곧 공개) 모두 겹침 0, 아래 맞음, 틈 약 4 × 배율 이상(788×675에서 약 3.75px). 고치기 전 값은 제목 30×19·단계 30×9 꼴이었다.
  - P2(영어): 상점을 닫고(H-07: 연 채로 설정으로 갈 수 없다) 설정 > 언어 > English를 고른 뒤 다시 열어 P1을 가방 탭에서 다시 돈다. 기대: `Card_4`('Miner's Backpack') 겹침 0, 아래 맞음. `NameLabel.TextFits`도 적는다(false면 영어 제목이 칸보다 긴 것이라 이 행의 결함이 아니고 따로 보고한다). 끝나면 한국어로 되돌린다(`SettingsSet` 2건, 정직한 입력).
  - P3(화면, 카메라 잠금): 상점을 연 채 곡괭이 탭(`Card_3`)과 가방 탭(`Card_3`·`Card_4`, 필요하면 `ScrollRight`)을 한국어·영어로 `screen_capture`한다(상점 ScreenGui는 캡처에 그려진다). 기대(눈): 제목('구리 곡괭이', '가죽 가방', '광부 배낭', 'Miner's Backpack')과 'N단계'가 다 읽히고 자물쇠는 첫 스탯 줄과 회색 상태판 사이에 있으며 상태판 글자('곧 공개', '이전 단계를 먼저 사요')가 다 보인다. `StatB`·`StatC` 줄 가운데가 자물쇠 뒤로 가려지는 모양(영어 숫자 언저리, 한국어 단위)이 받아들일 만한지 CEO가 본다. 받아들이기 어려우면 값 하나만 바꾸는 대안 (1,−24,0,148)(오른쪽 끝)이 있다.
  - P4(바뀌지 않아야 하는 것): 사용 중·보유·다음·다음(모자람) 카드는 `LockOverlay.Visible` false로 자물쇠가 안 보인다. 가방 2단계를 사면 `Card_3`이 `Next`가 되어 자물쇠가 사라지고 리본·Halo가 보통대로 나온다. 이펙트 줄이기를 켜도 자물쇠 자리는 같다. 출력에 `[SMT][Shop]` 표시 오류 0줄.
  - P5(T18M 폰, CEO 눈): 폰 가로 화면에서 잠긴 카드 제목이 다 보이는지 본다.
- **지킬 것**
  - 상점 카드 그리기·구매(주 경로): `makeCard`는 복제만, `applyCard`는 `LockOverlay.Visible`과 `Reason.Text`만 쓰므로 상태 판정·구매·스크롤·패드 선택은 그대로다(E7, P1·P4).
  - Studio와 키트가 어긋날 위험: 속성 하나만 바꾸고(①), 앞뒤 깊은 덤프가 한 줄만 다르며(E3), 키트 사본 빌드 지문이 Studio와 같다(E4). F2(순서 무시 지문)로 Shop 구역 전체를 본다.
  - 새 가림: 자물쇠가 `StatB`·`StatC` 가운데를 가린다(제목·단계·`StatA`·상태판은 안 가린다. E1·E2·P3).
  - `Reason` 칸(y 138.3~170.3)은 새 자물쇠와 겹친다. 지금은 늘 비어 보이지 않는다. 나중에 `Reason`에 글자를 쓰게 되면 다시 배치해야 한다(스펙 문단과 40_shop 주석에 적었다).
  - 저장 전 손실: Studio 변경은 PM이 저장하기 전까지만 있다. Studio가 멈추면 레포 값과 ① 한 번으로 다시 맞춘다. 저장 필요: 예.
  - 허용 목록·보안: 새 인스턴스·클래스·스크립트 0이라 `StarterGui.Shop.**<TAB>*`에 그대로 든다(C4-S11). 클라이언트 `FireServer`·`InvokeServer`·`isStudio`·점프·`MoveTo` 줄을 만들지 않는다.

#### C4-17 배너 제목이 잘리지 않게 Title 20·두 줄·자동 높이로 바꾼다 (근거: W4-58, 결함 H-03, K5-06)

- **원인(코드에서 확인한 것)**: `build/ui/30_toasts.luau` 17줄 `T(bf, "Title", "Hero", { trunc = true, p = O(56, 4), s = U(1, -62, 0, 36), … })`가 배너 제목을 Hero(Bold 32 + 외곽선 2.5), `TextTruncate = AtEnd`, `TextWrapped` 거짓(lib `textLook` 기본)으로 만든다. 판은 240×76(Face 240×71)이고 제목 칸은 폭 240 − 62 = 178dp, 높이 36이다(`ui_tree_dump.txt` 297줄). `ToastController._build`의 `ToastBanner` 가지는 `toast.soon_zone`에 `.title`·`.sub` 키가 없어 key 문구 하나를 제목에 넣고 `Sub`를 숨긴 뒤 제목을 세로 가운데로만 옮긴다(Position (0,56,0.5,0), AnchorPoint (0,0.5)). 크기·글자 크기·줄바꿈은 건드리지 않는다. 그래서 '다음 지역은 곧 열려요!'(Bold 32에서 어림 약 210dp)가 178에 한 줄로 들어가다 '다음 지역은 곧…'이 되고(T18H_1_4), 영어 'The next area opens soon!'은 더 잘린다(T18은 영어 배너를 못 찍었다). '가방 가득!'·'Bag full!'은 짧아 들어간다. 판 폭은 `ToastController`의 쌓기 폭 `STACK_WIDTH = 240`과 CanvasGroup 여백(16, 8)에 묶여 템플릿만으로 넓힐 수 없고, 문구는 dev 몫(Strings.Hud)이다. 보고와 다른 점은 없다. 글자 폭은 T18 G-01이 잰 값(한글 한 자 약 0.60em)으로 어림했다: Bold 20에서 한국어 약 131dp(한 줄), 영어 'The next area' 약 135 / 'opens soon!' 약 118(두 줄).
- **자리**: Studio `StarterGui.Toasts.Templates.ToastBanner.Face.Title`의 속성 넷. 레포 `build/ui/30_toasts.luau`(머리 주석, 17줄), `build/ui/ui_tree_dump.txt` 297줄, `build/ui/README.md`(C4-18 표의 Q2·Q4), `docs/ui-ux-spec.md`(C4-18 표의 S3~S7, 버전·변경 기록은 U19·U20에 합침).
- **바꿀 내용**: 제목을 Hero(Bold 32) 한 줄 + 말줄임에서 **Title(Bold 20, `Theme.Type.Title`) + 외곽선 2.5(`Sh.TextStrokeBig`, 지금 두께 그대로) + `TextWrapped = true` + `AutomaticSize = Y` + 말줄임 없음(`TextTruncate = None`)**으로 바꾼다. 크기 (1,−62,0,36)·위치 (0,56,0,4)·`StringKey`·글자색·정렬·`Icon`·`Sub`·판 240×76·`ToastSmall`·`ToastGoal`·`ToastStack`은 그대로다. 20은 `Theme`에 있는 크기라 새 토큰이 없고, 한국어는 한 줄에 여유 있게(어림 약 26%) 들어가며 영어는 띄어쓰기에서 두 줄로 나뉜다. 높이가 글자에 맞춰 자라므로 부제가 없는 배너는 한 줄이든 두 줄이든 판 가운데에 오고(컨트롤러가 세로 가운데로 옮긴다), 부제가 있는 '가방 가득!'은 지금 칸(y 4~40)에 한 줄로 남아 `Sub`(y 42~60)와 겹치지 않는다. `TextScaled`는 쓰지 않는다(스펙 §2.3 규칙 8). **말줄임을 끈 까닭**(행 계획과 다르게 내가 정했다): 높이가 글자에 맞춰 자라므로 말줄임이 도울 일이 없고, 소수 배율(PC 0.9375, 폰 0.85~1.5)에서 자동 높이가 글자보다 아주 조금 작게 반올림되면 둘째 줄 끝에 '…'가 생길 수 있다(웨이브 3의 설정 줄 창과 같은 종류). 그래서 '재 보고 실패하면 뺀다'는 갈래를 두지 않고 처음부터 뺀다. 스펙 §3.4의 '이름·제목은 말줄임' 규칙에는 예외 줄을 더한다(S5). 가방 가득 배너 제목도 32 → 20이 된다(PM 질문 1, 권고는 받아들이기).

`build/ui/30_toasts.luau`:

① 머리 주석 4줄(아래) 바로 아래, `]]` 위에 한 줄을 넣는다(두 칸 들여쓰기):
```lua
  판의 바탕색(종류)과 아이콘은 ToastController가 정한다. Icon은 아이콘이 들어갈 자리(작은 토스트) 또는 기본 아이콘(배너 Bag, 목표 Check)이다.
```
넣을 줄:
```lua
  배너 Title은 Bold 20(Theme.Type.Title) + 외곽선 2.5이고 두 줄까지 감싼다. 높이는 글자에 맞춰 자라고(AutomaticSize Y) 말줄임은 쓰지 않는다(웨이브 4c W4-58·H-03).
```
② 17줄(배너 Title)을 바꾼다. 앞:
```lua
  T(bf, "Title", "Hero", { trunc = true, p = O(56, 4), s = U(1, -62, 0, 36), key = "toast.bag_full.title" })
```
뒤:
```lua
  T(bf, "Title", "Title", { st = Sh.TextStrokeBig, wrap = true, p = O(56, 4), s = U(1, -62, 0, 36), AutomaticSize = Enum.AutomaticSize.Y, key = "toast.bag_full.title" })
```

`build/ui/ui_tree_dump.txt`(Toasts 구역은 1513 \| 23 \| `e747600e` → 1519 \| 23 \| `cd19b98e`. Studio 덤프로 파일을 통째로 덮어쓰지 않는다):

297줄(앞 공백 8칸). 앞:
```text
        Title | TextLabel | S=(1,-62,0,36) P=(0,56,0,4) tx=Bold/32/White trunc str=2.5/Ink/ctx key=toast.bag_full.title
```
뒤:
```text
        Title | TextLabel | S=(1,-62,0,36) P=(0,56,0,4) tx=Bold/20/White wrap auto=Y str=2.5/Ink/ctx key=toast.bag_full.title
```

Studio (A) 바꾸기(한 번의 `execute_luau`, 양보 0. 시작 값 가드 → 7개 ScreenGui 깊은 덤프 → 속성 넷 → 다시 깊은 덤프 → 다른 줄. `Toasts`를 키트로 다시 만들지 않는다. 다시 보내면 `ALREADY`):

```lua
local SG = game:GetService("StarterGui")
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild("__Stage_D")
if ST == nil or ST:FindFirstChild("UiCommon") == nil or ST:FindFirstChild("UiDump") == nil then
	return "STOP stage"
end
local title = SG.Toasts.Templates.ToastBanner.Face.Title
if title.TextSize == 20 and title.TextWrapped and title.AutomaticSize == Enum.AutomaticSize.Y and title.TextTruncate == Enum.TextTruncate.None then
	return "ALREADY"
end
local st = title:FindFirstChildOfClass("UIStroke")
if title.TextSize ~= 32 or title.TextWrapped or title.AutomaticSize ~= Enum.AutomaticSize.None
	or title.TextTruncate ~= Enum.TextTruncate.AtEnd or title.Size ~= UDim2.new(1, -62, 0, 36)
	or title.Position ~= UDim2.new(0, 56, 0, 4) or st == nil or st.Thickness ~= 2.5 then
	return string.format("STOP before size=%g wrap=%s auto=%s trunc=%s", title.TextSize, tostring(title.TextWrapped), title.AutomaticSize.Name, title.TextTruncate.Name)
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local dumpFn = require(ST.UiDump:Clone())
local function ascii(s)
	return (string.gsub(s or "", "[\128-\255]+", "?"))
end
local a = string.split(dumpFn(L, nil, true), "\n")
title.TextSize = 20
title.TextWrapped = true
title.AutomaticSize = Enum.AutomaticSize.Y
title.TextTruncate = Enum.TextTruncate.None
local b = string.split(dumpFn(L, nil, true), "\n")
local t0, diff = os.clock(), {}
for i = 1, math.max(#a, #b) do
	if os.clock() - t0 > 5 then
		error("watchdog: c417-diff")
	end
	if a[i] ~= b[i] then
		diff[#diff + 1] = i
	end
end
return string.format("lines %d/%d diff %d | %s => %s", #a, #b, #diff, ascii(a[diff[1] or 0]), ascii(b[diff[1] or 0]))
```

기대: `lines N/N diff 1 | …Title | TextLabel | S=(1,-62,0,36) P=(0,56,0,4) tx=Bold/32/White trunc str=2.5/Ink/ctx key=toast.bag_full.title => …Title | TextLabel | S=(1,-62,0,36) P=(0,56,0,4) tx=Bold/20/White wrap auto=Y str=2.5/Ink/ctx key=toast.bag_full.title`. 바뀐 뒤 줄은 고친 `ui_tree_dump.txt` 297줄(앞 공백 8칸)과 글자 하나까지 같다.

- **Edit 확인 사례**
  1. **E1 템플릿 값**(아래 조각). 고치기 전 `E1 FAIL size=32 wrap=false auto=None trunc=AtEnd`, 고친 뒤 `E1 PASS size=20 wrap=true auto=Y trunc=None`.
  2. **B 키트 = Studio**(새 `UiToasts`를 올린 뒤, 아래 조각. `L.publish`를 바꾼 사본 빌드 두 번, StarterGui에 붙지 않고 끝에 지운다). (A) 전 `onlyStudio 1 onlyBuilt 1 same true`(Title 줄 하나씩), 뒤 `onlyStudio 0 onlyBuilt 0 same true`. (A) 전에 1보다 크면 Studio를 바꾸지 말고 보고한다.
  3. **E2·E5 글자 재기와 엔진 값**(아래 조각 한 번. 카메라 잠금을 잡고 돌린다. C4-15 E6을 재는 동안에는 돌리지 않는다). `__SelfCheck_D.C417`에 `ToastController`·`Strings.Hud`·`Theme` 사본을 넣고(Init·Start 안 부름, 문구·아이콘·UIState는 스텁) `C._build(StarterGui.Toasts.Templates, "banner", key)`로 한국어·영어 × `toast.soon_zone`·`toast.bag_full` 넷을 만든다.
     - E2(TextService): 고치기 전 `E2 FAIL`(soon_zone 둘은 자연 폭 > 178. bag_full 둘은 PASS). 고친 뒤 `E2 PASS`이고 ko soon_zone `lines=1`(자연 폭 natX ≤ 160을 기대. 161~178이면 PASS지만 '한국어 여유 부족'으로 적는다. `lines=2`면 PASS지만 줄이 음절 가운데서 갈라지는지 P1·P6에서 보도록 적는다), en soon_zone `lines=2`, bag_full 둘 `lines=1`. 고치기 전 natX(Bold 32)로 한글 한 자 폭을 다시 재어 적는다.
     - E5(SurfaceGui, 배율 1·0.85·0.9375·1.333): 고치기 전 `E5 FAIL`(soon_zone 칸 `fits=false`), 고친 뒤 `E5 PASS` 16칸. 영어 soon_zone `titleH`(dp) > 36(두 줄), 한국어는 36. `fits=false`인데 제목 높이가 글자 높이보다 반 dp 안에서만 작다면 반올림이라 적고 PASS로 친다(말줄임이 없어 '…'는 안 생긴다). 모든 높이가 0이면 `E5 NOMEASURE`로 적고 확인 Play에 맡긴다.
  4. **(선택) E6 화면**: E5와 같은 판(19 × 7 파트, 캔버스 760×280)을 남겨 카메라 잠금을 잡고 `screen_capture`(camera_position (0, 300, −10), look_at_position (0, 300, 0))로 '…' 없음, 한국어 한 줄, 영어 두 줄을 본다. 찍은 직후 `_Preview_D`를 지우고 잠금을 푼다. 편집 화면 SurfaceGui가 캡처에 안 찍히면 생략한다.
  5. 공통: 사본은 `ServerStorage.__SelfCheck_D.C417`에만 두고 같은 호출 안에서 지운다. 양보하는 호출(`GetTextBoundsAsync`, `task.wait`)은 `task.spawn` 안에서 돌리고 바깥에서 마감 하나(20초)로 기다린다. 돌려주는 글은 키 이름과 숫자뿐이다.

E1 조각:

```lua
local t = game:GetService("StarterGui").Toasts.Templates.ToastBanner.Face.Title
local st = t:FindFirstChildOfClass("UIStroke")
local ok = t.TextSize == 20 and t.TextWrapped and t.TextTruncate == Enum.TextTruncate.None
	and t.AutomaticSize == Enum.AutomaticSize.Y and t.FontFace.Weight == Enum.FontWeight.Bold
	and string.find(t.FontFace.Family, "GothamSSm", 1, true) ~= nil
	and t.Size == UDim2.new(1, -62, 0, 36) and t.Position == UDim2.new(0, 56, 0, 4)
	and st ~= nil and st.Thickness == 2.5 and st.ApplyStrokeMode == Enum.ApplyStrokeMode.Contextual
	and t:GetAttribute("StringKey") == "toast.bag_full.title" and t.Parent.Parent.Size == UDim2.fromOffset(240, 76)
return string.format("E1 %s size=%d wrap=%s auto=%s trunc=%s", if ok then "PASS" else "FAIL", t.TextSize, tostring(t.TextWrapped), t.AutomaticSize.Name, t.TextTruncate.Name)
```

B 조각(공통 도구의 crc32는 필요 없다):

```lua
local RS = game:GetService("ReplicatedStorage")
local SG = game:GetService("StarterGui")
local ST = game:GetService("ServerStorage").__Stage_D
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local builds = {}
L.publish = function(g)
	builds[#builds + 1] = g
	return g
end
require(ST.UiToasts:Clone())(L)
require(ST.UiToasts:Clone())(L)
local t0 = os.clock()
local function fp(root)
	local base = #root:GetFullName() + 2
	local lines = {}
	for _, d in root:GetDescendants() do
		if os.clock() - t0 > 5 then
			error("watchdog: c417-b")
		end
		local s = string.sub(d:GetFullName(), base) .. "|" .. d.ClassName
		if d:IsA("GuiObject") then
			s ..= "|" .. tostring(d.Size) .. "|" .. tostring(d.Position) .. "|" .. tostring(d.AnchorPoint) .. "|" .. tostring(d.Visible) .. "|" .. d.AutomaticSize.Name
		end
		if d:IsA("TextLabel") then
			s ..= "|" .. tostring(d.TextSize) .. "|" .. d.FontFace.Weight.Name .. "|" .. tostring(d.TextWrapped) .. "|" .. d.TextTruncate.Name
		elseif d:IsA("UIStroke") then
			s ..= "|" .. tostring(d.Thickness) .. "|" .. d.ApplyStrokeMode.Name
		end
		lines[#lines + 1] = s .. "|" .. tostring(d:GetAttribute("StringKey"))
	end
	table.sort(lines)
	return lines
end
local A, B, B2 = fp(SG.Toasts), fp(builds[1]), fp(builds[2])
local same = table.concat(B, "\n") == table.concat(B2, "\n")
for _, g in builds do
	g:Destroy()
end
local left = {}
for _, s in A do
	left[s] = (left[s] or 0) + 1
end
local onlyB = 0
for _, s in B do
	if (left[s] or 0) > 0 then
		left[s] -= 1
	else
		onlyB += 1
	end
end
local onlyA = 0
for _, n in left do
	onlyA += n
end
return string.format("studio %d built %d onlyStudio %d onlyBuilt %d same %s", #A, #B, onlyA, onlyB, tostring(same))
```

E2·E5 조각:

```lua
local RS, SS, SG = game:GetService("ReplicatedStorage"), game:GetService("ServerStorage"), game:GetService("StarterGui")
local TS = game:GetService("TextService")
local root = SS:FindFirstChild("__SelfCheck_D")
if root == nil then
	root = Instance.new("Folder")
	root.Name = "__SelfCheck_D"
	root.Parent = SS
end
local bin = Instance.new("Folder")
bin.Name = "C417"
bin.Parent = root
local prev = Instance.new("Folder")
prev.Name = "_Preview_D"
local CASES = { { "ko", "toast.soon_zone" }, { "en", "toast.soon_zone" }, { "ko", "toast.bag_full" }, { "en", "toast.bag_full" } }
local function run()
	local function copy(inst)
		local c = inst:Clone()
		c.Parent = bin
		return c
	end
	local C = require(copy(game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ToastController))
	local HUD = require(copy(RS.Shared.Strings.Hud))
	local Theme = require(copy(RS.Shared.UI.Theme))
	local LOCALE = "ko"
	C._deps = {
		names = {},
		config = {},
		net = {},
		sfx = {},
		format = { coins = tostring },
		theme = Theme,
		strings = {
			get = function(key, _, lang)
				return HUD[lang or "ko"][key] or HUD.ko[key] or ("?" .. key)
			end,
			has = function(key)
				return HUD.ko[key] ~= nil and HUD.en[key] ~= nil
			end,
		},
		uiState = {
			get = function(k)
				return if k == "locale" then LOCALE else nil
			end,
		},
		iconKit = {
			build = function(_, size)
				local f = Instance.new("Frame")
				f.Size = UDim2.fromOffset(size, size)
				return f
			end,
		},
	}
	C._load()
	local function measure(text, font, size, width)
		local p = Instance.new("GetTextBoundsParams")
		p.Text, p.Font, p.Size, p.Width = text, font, size, width
		return TS:GetTextBoundsAsync(p)
	end
	-- E2
	local e2, ok2 = {}, true
	for _, cs in CASES do
		LOCALE = cs[1]
		local clone, height = C._build(SG.Toasts.Templates, "banner", cs[2], nil)
		local face = clone.Face
		local title, sub = face.Title, face.Sub
		local W = clone.Size.X.Offset * title.Size.X.Scale + title.Size.X.Offset
		local faceH = clone.Size.Y.Offset * face.Size.Y.Scale + face.Size.Y.Offset
		local b = measure(title.Text, title.FontFace, title.TextSize, if title.TextWrapped then W else 10000)
		local one = measure("가A", title.FontFace, title.TextSize, 10000)
		local nat = measure(title.Text, title.FontFace, title.TextSize, 10000)
		local lines = math.floor(b.Y / one.Y + 0.5)
		local boxH = if title.AutomaticSize == Enum.AutomaticSize.Y then math.max(title.Size.Y.Offset, b.Y) else title.Size.Y.Offset
		local pass = b.X <= W + 0.5 and b.Y <= boxH + 0.5 and height == 76
		if cs[2] == "toast.bag_full" then
			pass = pass and sub.Visible and lines == 1 and title.Position == UDim2.new(0, 56, 0, 4)
		else
			pass = pass and not sub.Visible and lines <= 2 and boxH <= faceH - 5
				and title.Position == UDim2.new(0, 56, 0.5, 0) and title.AnchorPoint == Vector2.new(0, 0.5)
		end
		ok2 = ok2 and pass
		e2[#e2 + 1] = string.format("%s %s %s W=%d natX=%.1f lines=%d bY=%.1f boxH=%.1f faceH=%d", cs[1], cs[2], if pass then "PASS" else "FAIL", W, nat.X, lines, b.Y, boxH, faceH)
		clone:Destroy()
	end
	-- E5
	local part = Instance.new("Part")
	part.Name = "Board"
	part.Anchored, part.CanCollide, part.CanQuery, part.CanTouch = true, false, false, false
	part.Transparency = 1
	part.Size = Vector3.new(19, 7, 0.2)
	part.CFrame = CFrame.new(0, 300, 0)
	part.Parent = prev
	local sheet = Instance.new("SurfaceGui")
	sheet.Name = "Sheet"
	sheet.Face = Enum.NormalId.Front
	sheet.SizingMode = Enum.SurfaceGuiSizingMode.FixedSize
	sheet.CanvasSize = Vector2.new(760, 280)
	sheet.Parent = part
	local canvas = Instance.new("Frame")
	canvas.Name = "Canvas"
	canvas.BackgroundTransparency = 1
	canvas.BorderSizePixel = 0
	canvas.Parent = sheet
	local scale = Instance.new("UIScale")
	scale.Name = "Scale"
	scale.Parent = canvas
	local made = {}
	for i, cs in CASES do
		LOCALE = cs[1]
		local clone = C._build(SG.Toasts.Templates, "banner", cs[2], nil)
		clone.Position = UDim2.fromOffset(20 + ((i - 1) % 2) * 280, 20 + math.floor((i - 1) / 2) * 96)
		clone.Parent = canvas
		made[i] = clone
	end
	prev.Parent = workspace
	local e5, ok5, zero = {}, true, true
	for _, s in { 1, 0.85, 0.9375, 1.333 } do
		scale.Scale = s
		canvas.Size = UDim2.fromScale(1 / s, 1 / s)
		task.wait()
		task.wait()
		for i, clone in made do
			local face = clone.Face
			local title, sub = face.Title, face.Sub
			local tp, ts, fpos, fs = title.AbsolutePosition, title.AbsoluteSize, face.AbsolutePosition, face.AbsoluteSize
			if ts.Y > 0 then
				zero = false
			end
			local tol = 0.5 * s
			local inside = ts.Y > 0 and tp.Y >= fpos.Y - tol and tp.Y + ts.Y <= fpos.Y + fs.Y + tol
			local apart = (not sub.Visible) or (tp.Y + ts.Y <= sub.AbsolutePosition.Y + tol)
			local pass = title.TextFits and inside and apart
			ok5 = ok5 and pass
			e5[#e5 + 1] = string.format("s=%.4g %s %s %s fits=%s titleH=%.1f textH=%.1f", s, CASES[i][1], CASES[i][2], if pass then "PASS" else "FAIL", tostring(title.TextFits), ts.Y / s, title.TextBounds.Y / s)
		end
	end
	local r5 = if zero then "E5 NOMEASURE" else ((if ok5 then "E5 PASS" else "E5 FAIL") .. " | " .. table.concat(e5, " | "))
	return (if ok2 then "E2 PASS" else "E2 FAIL") .. " | " .. table.concat(e2, " | ") .. " || " .. r5
end
local done, ok, res = false, false, nil
task.spawn(function()
	ok, res = pcall(run)
	done = true
end)
local deadline = os.clock() + 20
while not done do
	if os.clock() > deadline then
		prev:Destroy()
		bin:Destroy()
		error("watchdog: c417-e2e5")
	end
	task.wait()
end
prev:Destroy()
bin:Destroy()
if ok then
	return res
end
return "E2E5 ERROR " .. (string.gsub(tostring(res), "[\128-\255]+", "?"))
```

- **확인 Play로 넘길 것**
  - P1(한국어, PC): 목표 9단계를 끝내 금색 배너를 띄운다(실제 진행 또는 T18-H와 같은 재현: QA `tutorialSet 1` 뒤 `questEvent`). 배너는 2.6초뿐이라 먼저 Client에서 `PlayerGui.Toasts.Canvas.ToastStack.ChildAdded`에 한 번 연결해 약 0.45초와 1.5초 뒤 값을 기록해 둔다(그 Play 안에서만). 읽을 것: `Toast_<id>.Group.ToastBanner.Face.Title`의 `TextFits`, 제목 사각형이 `Face` 안인지, `Title.AbsoluteSize.Y` ÷ `Toasts.Canvas.Scale.Scale`, `Toast_<id>.Size.Y.Offset` == 76, 글자가 `Strings.Hud.ko['toast.soon_zone']`와 같은지(불리언만). 화면에 '…'가 없다. 기대: 한 줄, `TextFits` true, 아이콘과 세로 가운데가 맞는다.
  - P2(영어): 설정 > 언어 > English 뒤 같은 배너를 다시 띄운다. 기대: 두 줄(줄 나눔이 낱말 사이면 통과. 'The next area' / 'opens soon!'이 기대), `TextFits` true, 제목 높이가 한 줄보다 크고 `Face` 안, '…' 없음.
  - P3(가방 가득, 한국어·영어): 제목 '가방 가득!'/'Bag full!' 한 줄, 부제 보임, 제목 아래 끝 ≤ 부제 위 끝, 둘 다 `TextFits` true. 32에서 20으로 작아진 제목이 어색한지 CEO가 본다(PM 질문 1).
  - P4(몰린 알림): 9단계를 몰아서 끝낼 때(토스트 2 + 배너 1) 셋이 겹치지 않고 배너가 맨 위이며 `Toast_<id>` 칸 높이는 76 그대로다.
  - P5(설정, C4-10 뒤): 이펙트 줄이기를 켜면 배너가 팝 없이 페이드로만 뜨고 글자 모양은 같다. UI 크기 작게·크게로 바꾼 뒤 먼저 `Toasts.Canvas.Scale.Scale`이 실제로 바뀌었는지 보고(T18 D-02), 바뀐 배율에서 줄 수와 `TextFits`를 다시 읽는다.
  - P6(T18M 폰, CEO): 폰 가로에서 한국어·영어로 두 배너를 본다. 한국어가 두 줄로 갈라지면 어디서 갈라지는지 적는다(음절 가운데면 PM에게. 문구 안 줄바꿈은 dev 몫).
  - P7(관찰만, 이 행 밖): 영어 작은 토스트(`ToastSmall`, 글자 칸 196dp, Bold 14 한 줄 + 말줄임)에서 `toast.buy_fail`·`error.generic`·`toast.not_enough_coins`·'Move closer to the merchant' 같은 긴 문구가 잘리는지 본다. 잘리면 보고만 한다(다음 묶음 후보).
- **지킬 것**
  - 가방 가득 배너(가장 자주 뜨는 배너, 빨강, 부제 있음): 같은 템플릿이라 제목이 20으로 작아진다. 한 줄·부제와 겹침 0은 E2·E5와 P3이 지키고, 크기 판단은 CEO(P3·T18M)와 PM 질문 1이 정한다.
  - 한국어 줄바꿈: 폰이나 다른 로케일의 폴백 글꼴이 넓으면 두 줄이 될 수 있다 → E2의 자연 폭 여유(≤ 160), P1·P6.
  - 다시 빌드하지 않는다: Title 속성 넷만 바꾸고(A), 앞뒤 깊은 덤프가 한 줄만 다르며, 키트 사본 빌드 지문이 Studio와 같다(B). F2로 Toasts 구역 전체를 본다. Hud·HudFx·ModalDim·Settings·Loading은 (A)의 덤프 비교로 그대로임이 보인다.
  - 쌓기·겹침: 판 240×76과 칸 높이(템플릿 높이 76)가 그대로라 `ToastStack` 배치와 UI 검증의 겹침 계산(ToastStack 160 가정)은 바뀌지 않는다. 제목은 `Face` 안이다(E2의 제목 칸 ≤ Face − 5, E5).
  - 앞으로의 배너: 부제가 있는 배너의 제목이 두 줄이 되면 부제와 겹친다 → 스펙 §5.5.1에 '부제 있는 배너 제목은 한 줄 문구'를 적는다(S7). 높이 상한이 없어 네 줄 문구면 판 밖으로 넘친다 → '문구는 두 줄 안에'를 적는다.
  - 보안: 바뀌는 것은 TextLabel 값 넷뿐이고 인스턴스·스크립트·리모트·속성 이름 변화는 0이다(`StarterGui.Toasts.**<TAB>*`, C4-S11). dev `ToastController`·Strings는 고치지 않는다(사본을 Edit 점검에서 읽기만 한다).

#### C4-18 디자인 문서를 T18 실측과 4c 코드에 맞춘다 (근거: W4-54·W4-52·W4-49·W4-59(H-06), 결함 G-02·H-06, 판단 자료 K3-01·K7-01·K7-11·K8-01·K8-03·K8-04)

- **원인(코드·문서·T18 보고에서 확인한 것)**
  - W4-54: dev `GuideController._visuals`는 `near = d ≤ Config.Play.Ui.guideNearHide(14)`, `sellHere = 상인 대상 ∧ d ≤ Config.Play.Sell.rangeStuds(12) ∧ bagKg > 0`, `pin = (not near) or sellHere`, 비콘·화살표 `not near`라 12 < d ≤ 14에서 셋이 모두 꺼진다(T18 G K3-01: 13.8에서 모두 꺼짐, 11.5에서 '여기서 팔아요'). 작업 CB의 C4-09가 `pin`을 `(not near) or (상인 대상 ∧ bagKg > 0)`으로 바꾼다. UI 스펙은 이 규칙을 여러 곳에서 다르게 적었다: §5.5.2 표의 핀 '언제'(14 숨김 없음)·화살표 '언제'(14 숨김 없음), §5.5.2 규칙('12 안으로 들어가거나 판매하면 꺼진다'. 코드는 `BagFull`인 동안 안내를 계속 고르고 12 안에서는 핀 문구만 바꾼다), §4.4 '상인 안내 꺼짐'(코드는 핀이 남는다). §5.8.5 0:45 행과 AC-07은 12~14 구간을 말하지 않는다.
  - 위 여백(W4-52·W4-49): UI 스펙 §2.1이 '상단바 약 36px, 하단 21px, 노치 좌우 47px'를 가정했고 캔버스 기대(750×333·693×351·870×340·683×469·1280×684)와 §4.1·§4.2·§4.3·§5.7.4가 이 값을 쓴다. T18 실측은 PC 788×675와 기기 시뮬레이터 843×390 모두 `GetGuiInset` 위 58, 좌우·아래 0이다. `UIScaler.compute`는 배율을 안전 영역이 아니라 뷰포트 높이로 정하므로 캔버스 높이 = (뷰포트 높이 − 여백) ÷ 배율이다: 시뮬레이터 843×332(IA 실측), PC 788×675 → 840.5×658.1, 1080p → 1280×681.3, 720p → 1280×662. §5.9의 '폰 가로 844×390 → 374dp, 640×360 → 344dp'는 여백을 빼지 않은 값이다(IA 실측 316). §5.5.2 의사코드와 §6.5-11이 정한 `WorldToViewportPoint − Canvas.AbsolutePosition`은 G-02의 원인 식 그대로다(작업 CB의 C4-07이 코드를 `WorldToScreenPoint`로 바꾼다).
  - H-06: 레벨 디자인 §2.3.2가 '점프 실측 8.8은 발이 오르는 높이'라 적었지만 T18 K8-01은 제자리 7.31, 키를 누른 채 이어 뛸 때 8.72·8.05·그 뒤 7.3~7.6이다. 8.8은 실측 최대보다 커서 못 오르게 막는 계산(벽 식, `JUMP_RISE`, 벽 윗면 13.2)에는 안전 쪽이다. UI 스펙 §5.9 첫 문단의 '6줄이 스크롤 없이 다 보이고(788×675)'는 PC에서 `SettingsController`가 `Row_ButtonScale`을 숨겨 5줄이다(T18 H K8-04). 보고의 짐작과 다른 점은 없다.
  - W4-42(E-02): 레벨 디자인 §6.3 1107줄이 'NorthEastLedge 디딤돌 윗면 사슬 한 칸은 모두 1.0 이하라 걸어서도 오른다'고 적었지만 T18 E는 한 칸 0.9 오름에 폭 3이라 걷기로는 막히고 점프로는 오른다고 쟀다. W4-42가 '문서를 점프로 오른다로 고친다'고 정했다(디딤돌을 바꾸는 일은 Z5a).
  - 끝 검수(VT18-EDIT): build/README '검증과 대조'의 지면 광선 격자 '지금 맵' 숫자(Slabs 12,575 등)는 웨이브 3 전 값이고, 지금은 `Secrets`의 턱·디딤돌(`Ground`)이 맞은 곳에 들어가 합만 같다.
- **자리**: `docs/ui-ux-spec.md`, `docs/zone1-level-design.md`, `build/README.md`, `build/ui/README.md`. 아래 표가 이 절(C4-15·C4-16·C4-17·C4-18)의 문서 고침 전부다. 행 계획에 없던 둘을 내가 더했다: L18(레벨 디자인 §6.3의 '걸어서도 오른다'를 W4-42 판정대로 '점프로 오른다'로. W4-66 문서 목록에 있고 같은 파일을 v0.2.7로 올리는 김에 한다)과 R9(build/README '검증과 대조'의 지면 격자 숫자가 웨이브 3 전 값이라는 끝 검수의 지적. 값은 E1 (나)의 그 행에서 옮긴다). 버전 줄과 변경 기록 행은 문서마다 한 번이다(UI 스펙 v0.2.2, 레벨 디자인 v0.2.7). 행 id(C4-xx)와 '합친다' 같은 지시문은 문서에 넣지 않는다.
- **바꿀 내용**: 아래 쌍을 글자 그대로 쓴다. '바꿈'은 앞 글을 찾아(파일에 한 번뿐이다) 뒤 글로 바꾸고, '넣음'은 기준 글이 든 줄(파일에 한 줄뿐)의 바로 아래나 위에 줄을 넣는다. 줄 번호에 기대지 않는다(넣으면 밀린다). 레벨 디자인 §2.3.2의 336줄 문단은 L10(끝 두 문장, C4-15 몫)과 L8·L9(앞부분, C4-18 몫)가 같이 고친다. 행 계획의 Z2d(끝 문장)는 L10과 같은 문장이라 뺐다. 문단을 통째로 덮어쓰지 않는다. 날짜 2026-12-05는 구현한 날이 다르면 그 날짜로 바꾼다(L1·L17·U19·U20·R4·R5·Q4). `build/README.md`·`build/ui/README.md`의 `<값: …>`·`<새 값>`은 Studio에서 잰 값으로 채운다(남기면 문서 확인 KP-2가 FAIL이다). PowerShell 리다이렉트로 쓰지 않는다(UTF-8·BOM 없음·LF).

##### docs/zone1-level-design.md

| 번호 | 자리 | 종류 | 행 | 근거 |
|---|---|---|---|---|
| L1 | 머리 표 '버전' 칸 | 바꿈 | C4-15·C4-18 | W4-56·W4-59 |
| L2 | §1.1 표 '점프' 줄 | 바꿈 | C4-18 | W4-59(H-06) |
| L3 | §1.3 트리의 Plaza 줄 | 바꿈 | C4-15 | W4-56 |
| L4 | §2.3.1 제목 | 바꿈 | C4-15 | W4-56 |
| L5 | §2.3.1 부품 표(Tower_Coin 행 아래) | 넣음(기준 줄 바로 아래) | C4-15 | W4-56 |
| L6 | §2.3.1 '충돌' 글머리 | 바꿈 | C4-15 | W4-56 |
| L7 | §2.3.1 새 글머리 '게이트 탑 막이' | 넣음(기준 줄 바로 아래) | C4-15 | W4-56(H-05) |
| L10 | §2.3.2 '지붕 위와 벽 위에는 서지 못한다' 문단의 끝 두 문장 | 바꿈 | C4-15 | W4-56(H-05)·W4-59 |
| L11 | §2.5 새 글머리 | 넣음(기준 줄 바로 아래) | C4-15 | W4-56 |
| L12 | §2.8 태그 표 BarrierOnly 행 | 바꿈 | C4-15 | W4-56 |
| L13 | §6.1 예산 표 '투명 마커·볼륨' 칸 | 바꿈 | C4-15 | W4-56 |
| L14 | §6.2 '충돌' 줄 | 바꿈 | C4-15 | W4-56 |
| L15 | §6.3 키트 표 30_plaza 행의 구성 칸 | 바꿈 | C4-15 | W4-56 |
| L16 | §6.3 키트 표 30_plaza 행의 부품 칸 | 바꿈 | C4-15 | W4-56 |
| L17 | 부록 F 변경 기록 새 행(v0.2.6 행 바로 아래) | 넣음(기준 줄 바로 아래) | C4-15·C4-18 | W4-56·W4-59 |
| L8 | §2.3.2 같은 문단 앞부분 '(발이 8.8 오른다)' | 바꿈 | C4-18 | W4-59(H-06) |
| L9 | §2.3.2 같은 문단의 식 설명 | 바꿈 | C4-18 | W4-59(H-06) |
| L18 | §6.3 숨은 상자 키트의 '바위 턱과 디딤돌' 글머리 끝 문장 | 바꿈 | C4-18(W4-42를 더함) | W4-42(E-02) |

**L1** 머리 표 '버전' 칸 — 바꿈. 앞:
```text
| 버전 | v0.2.6 (2026-11-21, 웨이브 4a 문서 갱신:
```
뒤:
```text
| 버전 | v0.2.7 (2026-12-05, 웨이브 4c: 게이트 탑 막이 `Barrier_Tower`(W4-56), 점프 실측 문장(W4-59 H-06)). v0.2.6은 2026-11-21(웨이브 4a 문서 갱신:
```

**L2** §1.1 표 '점프' 줄 — 바꿈. 앞:
```text
| 점프 | 높이 7.2 → 장애물·절벽은 최소 3배(26) 이상 |
```
뒤:
```text
| 점프 | 높이 7.2(설정값. 실측은 제자리 7.3, 키를 누른 채 이어 뛸 때 첫 번 최대 8.7, §2.3.2) → 장애물·절벽은 최소 3배(26) 이상 |
```

**L3** §1.3 트리의 Plaza 줄 — 바꿈. 앞:
```text
Gate(아치+타워), Kiosk
```
뒤:
```text
Gate(아치+타워+탑 막이), Kiosk
```

**L4** §2.3.1 제목 — 바꿈(줄이 `#`로 시작해 글 안에 적는다). 앞(줄 전체): `#### 2.3.1 존 문(아치)과 게이트 타워 — 14부품` 뒤(줄 전체): `#### 2.3.1 존 문(아치)과 게이트 타워 — 14부품 + 투명 막이 1`

**L5** §2.3.1 부품 표(Tower_Coin 행 아래) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
| Tower_Coin | 지름 3.6×두께 0.5 Cylinder(세움) | (14, 32.5, 0) | `Gold` | Metal | |
```
넣을 줄:
```text
| Barrier_Tower | 7×28.2×7 Block(투명 1) | (14, 15.7, 0) = 월드 y 2.3~30.5 | `White` | SmoothPlastic | 게이트 탑 막이(웨이브 4c, W4-56). `BarrierOnly`, 아래 |
```

**L6** §2.3.1 '충돌' 글머리 — 바꿈. 앞:
```text
- 충돌: 기둥·타워 `CanCollide = true`, 나머지 false. 보 아래 통과 높이 15.8.
```
뒤:
```text
- 충돌: 기둥·타워 `CanCollide = true`, 나머지 false. 보 아래 통과 높이 15.8. 게이트 탑 막이는 아래.
```

**L7** §2.3.1 새 글머리 '게이트 탑 막이' — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
- 타워 꼭대기(약 33)는 키오스크·장터 어디서나, 중층·심층에서도 보인다(바위 문 보 윗면 19.2, 수정 문 보 윗면 18보다 높고, 심층 한가운데에서 타워 꼭대기로 향하는 시선이 바위 문 보 위를 지난다). 깃발은 스폰 쪽(+z) 면에만 건다.
```
넣을 줄:
```text
- **게이트 탑 막이(웨이브 4c, W4-56)**: T18(K8-02, H-05)에서 땅 모서리에서 탑 가운데로 밀며 점프를 연타하면 받침(윗면 2.3, 테두리 0.8)을 거쳐 `Tower_Shaft1` 윗면(10.3)에 올라섰다(4곳 중 3곳). 층 사이가 8.0인데 누른 채 이어 뛰는 첫 두 번이 8.72·8.05라서다(제자리 7.31로는 못 오르고, 받침 테두리에서 시작하면 닿기만 하고 떨어졌다). 기준(VDZ-1)은 첫 칸도 못 오르는 것이라 받침 7.0 × 7.0 자리를 받침 윗면 2.3부터 지붕 윗면 30.5까지 덮는 투명 상자 `Barrier_Tower`(7 × 28.2 × 7, 로컬 (14, 15.7, 0)) 하나를 `Gate`(Atomic) 안에 둔다. 받침 위에도 서지 못하고, 둘레 15 안에서 설 수 있는 가장 높은 면(키오스크 `Base` 1.2) + 8.8 = 10.0은 상자 윗면 30.5에 한참 못 미친다. 가로세로가 받침과 같아 아치 아래 길(x −11.7 ~ 10.5, 폭 22.2)과 탑 둘레 땅은 줄지 않는다. 규칙은 키오스크 벽과 같다(§2.3.2: `BarrierOnly` 하나만, `CanCollide`, `CanQuery`·`CanTouch`·`CastShadow` 끔, 투명 1이라 카메라를 당기지 않는다). 서쪽 기둥은 받침 윗면 2.3 + 8.8 = 11.1이 다음 충돌 턱(몸통 윗면 15.3)보다 4.2 낮고 머리·보·깃발은 충돌이 없어 막지 않는다. Play 확인은 4c 확인 Play(탑·기둥 땅 모서리 4곳씩 9초).
```

**L10** §2.3.2 '지붕 위와 벽 위에는 서지 못한다' 문단의 끝 두 문장 — 바꿈. 앞:
```text
더 높은 `Gate/Tower_Shaft1` 윗면(10.3)은 지면에서 한 번에 오를 수 없고 키오스크 가장자리에서 11 이상 떨어져 있어(점프 거리 약 8) 식에 넣지 않는다. 실제 점프로 확인하는 일은 T18이다(`Base` 가장자리 8방향과 모서리 8곳에서 연속 점프 열 번씩).
```
뒤:
```text
탑 몸통 윗면(`Tower_Shaft1` 10.3 등)은 T18에서 받침을 거쳐 오를 수 있었지만(H-05) 웨이브 4c의 게이트 탑 막이(§2.3.1)가 받침 윗면부터 덮어 이제 받침·몸통 위 어디에도 서지 못한다. 그래서 S는 지금 정의(지면에서 점프 한 번에 올라설 수 있는 면, 이월 문서 Q-17)대로 2.3이다(`Tower_Base` 윗면은 덮였지만 `PillarW_Base`가 같은 2.3이고 `99_validate`는 덮인 면을 빼지 않아 S와 벽 윗면 13.2는 그대로다). 벽 실측은 T18 K8-03(가장자리 8방향 + 모서리 8곳에서 앞으로 밀며 연속 점프 4초씩, 발 최고 10.14, 벽 안·발 8.0 이상에 선 프레임 0, 판매 링 반지름 7에서 카메라 12.5).
```

**L11** §2.5 새 글머리 — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
- 키오스크 안 벽(웨이브 2d, W2-51)은 위 울타리 뒤 벽과 같은 규칙으로 `Plaza.Kiosk.Booth` 안에 9개(벽 8 + 뚜껑 1)가 있다(§2.3.2).
```
넣을 줄:
```text
- 게이트 탑 막이 1(`Plaza.Gate.Barrier_Tower`, 웨이브 4c, W4-56)도 같은 규칙이다(§2.3.1).
```

**L12** §2.8 태그 표 BarrierOnly 행 — 바꿈. 앞:
```text
| `BarrierOnly` | 투명 벽 11(울타리 뒤 2 + 키오스크 9) | `Workspace.Zone1.Cliffs.Barriers`, `Workspace.Zone1.Plaza.Kiosk.Booth` | — | BootCheck(CanQuery 계약 예외) |
```
뒤:
```text
| `BarrierOnly` | 투명 벽 12(울타리 뒤 2 + 키오스크 9 + 게이트 탑 막이 1) | `Workspace.Zone1.Cliffs.Barriers`, `Workspace.Zone1.Plaza.Kiosk.Booth`, `Workspace.Zone1.Plaza.Gate` | — | BootCheck(CanQuery 계약 예외) |
```

**L13** §6.1 예산 표 '투명 마커·볼륨' 칸 — 바꿈. 앞:
```text
Workspace 219(OreSpawn 208, 투명 벽 11: 울타리 뒤 2 + 키오스크 9)
```
뒤:
```text
Workspace 220(OreSpawn 208, 투명 벽 12: 울타리 뒤 2 + 키오스크 9 + 게이트 탑 1)
```

**L14** §6.2 '충돌' 줄 — 바꿈. 앞:
```text
투명 벽(절벽 울타리 뒤 2 + 키오스크 9)뿐
```
뒤:
```text
투명 벽(절벽 울타리 뒤 2 + 키오스크 9 + 게이트 탑 1)뿐
```

**L15** §6.3 키트 표 30_plaza 행의 구성 칸 — 바꿈. 앞:
```text
공사 울타리, 키오스크 투명 벽 9, SpawnLocation
```
뒤:
```text
공사 울타리, 키오스크 투명 벽 9, 게이트 탑 막이 1, SpawnLocation
```

**L16** §6.3 키트 표 30_plaza 행의 부품 칸 — 바꿈. 앞:
```text
84 + 88 = 172 (+ 투명 벽 9)
```
뒤:
```text
84 + 88 = 172 (+ 투명 벽 9 + 탑 막이 1)
```

**L17** 부록 F 변경 기록 새 행(v0.2.6 행 바로 아래) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
| 2026-11-21 | v0.2.6 |
```
넣을 줄:
```text
| 2026-12-05 | v0.2.7 | 웨이브 4c(PM 결정 W4-56·W4-59·W4-42, T18 H-05·H-06·E-02). §2.3.1: 게이트 탑 막이 `Barrier_Tower`(7×28.2×7, 받침 자리 y 2.3~30.5, `BarrierOnly`)와 까닭·치수, 서쪽 기둥을 막지 않는 까닭(받침 2.3 + 8.8 = 11.1 < 15.3). §2.3.2: 점프 실측을 T18 K8-01 값(제자리 7.3, 키를 누른 채 이어 뛸 때 첫 번 최대 8.7)으로 적고 식의 8.8은 못 오르게 막는 계산의 안전 쪽 값으로 두었다(다시 계산 없음), 탑 몸통 문장을 막이에 맞추고(S 값 그대로) T18 K8-03 결과를 적었다. §1.1 점프 줄. §1.3·§2.5·§2.8·§6.1~6.3: 투명 벽 11 → 12. §6.3: NorthEastLedge 디딤돌은 걸어서는 막히고 점프로 오른다(W4-42) |
```

**L8** §2.3.2 같은 문단 앞부분 '(발이 8.8 오른다)' — 바꿈. 앞:
```text
`Base` 가장자리(윗면 1.2)에서 제대로 뛰면(발이 8.8 오른다) 지붕 위에
```
뒤:
```text
`Base` 가장자리(윗면 1.2)에서 제대로 뛰면(발이 7.3~8.7 오른다. T18 K8-01 실측) 지붕 위에
```

**L9** §2.3.2 같은 문단의 식 설명 — 바꿈. 앞:
```text
그래서 벽 윗면을 '가까운 설 수 있는 가장 높은 면 + 점프 실측 + 2' 이상으로 올렸다. 식: **벽 윗면 ≥ S + 8.8 + 2**. 점프 실측 8.8은 발이 오르는 높이(뚜껑 위 연속 점프에서 HRP 최고 19.2)이고, S는
```
뒤:
```text
그래서 벽 윗면을 '가까운 설 수 있는 가장 높은 면 + 점프 높이 + 2' 이상으로 올렸다. 식: **벽 윗면 ≥ S + 8.8 + 2**. 8.8은 발이 오르는 높이의 위쪽 끝으로 잡은 값이다(웨이브 2d: 뚜껑 위 연속 점프에서 HRP 최고 19.2). T18 K8-01 실측(평지, 60Hz 표본)은 제자리 점프 7.3(7.31. 설정 7.2 + 0.11)이고, 키를 누른 채 이어 뛰면 첫 번이 가장 높아 최대 8.7(8.72. 둘째 8.05, 그 뒤 7.3~7.6)이다. 못 오르게 막는 계산(이 식, `99_validate`의 `JUMP_RISE`, 벽 윗면 13.2)은 8.8이 실측 최대보다 높아 안전 쪽이라 다시 계산하지 않는다. 거꾸로 점프로 오를 수 있어야 하는 높이는 제자리 7.3보다 낮게 잡는다(부록 `zone1-level-design-z5.md`의 디딤돌 한 칸 1.0 이하와 턱 4.6은 그렇다). S는
```

**L18** §6.3 숨은 상자 키트의 '바위 턱과 디딤돌' 글머리 끝 문장 — 바꿈. 앞:
```text
윗면 사슬 한 칸은 모두 1.0 이하라 걸어서도 오른다.
```
뒤:
```text
윗면 사슬 한 칸은 모두 1.0 이하지만 걸어서는 막히고 점프로 오른다(T18 E-02: 한 칸 0.9 오름에 폭 3이라 걷기로는 막히고, 지면에서 점프 한 번으로 턱 위에도 선다. 걸어서 오르게 바꾸는 일은 Z5a, W4-42).
```

##### docs/ui-ux-spec.md

| 번호 | 자리 | 종류 | 행 | 근거 |
|---|---|---|---|---|
| U19 | 머리 표 '버전' 칸 | 바꿈 | C4-16·C4-17·C4-18 | W4-58·W4-54·W4-52·W4-49·W4-59 |
| S1 | §5.7.3 트리의 LockOverlay 줄 | 바꿈 | C4-16 | W4-58(H-02) |
| S2 | §5.7.3 '자물쇠 자리' 문단(새, '타수 칩' 문단 앞) | 넣음(기준 줄 바로 위) | C4-16 | W4-58(H-02) |
| S3 | §3.4 타입 표 Hero 행 | 바꿈 | C4-17 | W4-58(H-03) |
| S4 | §3.4 타입 표 Title 행 | 바꿈 | C4-17 | W4-58(H-03) |
| S5 | §3.4 '예외 둘' 글머리(새) | 넣음(기준 줄 바로 아래) | C4-17 | W4-58(H-03) |
| S6 | §5.5.1 트리의 Title 줄 | 바꿈 | C4-17 | W4-58(H-03) |
| S7 | §5.5.1 '제목 글자' 글머리(새, 목록 끝) | 넣음(기준 줄 바로 아래) | C4-17 | W4-58(H-03) |
| U1a | §2.1 표 '폰 가로 기준' 행 | 바꿈 | C4-18 | W4-49 |
| U1b | §2.1 표 '폰 가로 최소' 행 | 바꿈 | C4-18 | W4-49 |
| U1c | §2.1 표 '폰 가로 와이드' 행 | 바꿈 | C4-18 | W4-49 |
| U1d | §2.1 표 '태블릿 가로' 행 | 바꿈 | C4-18 | W4-49 |
| U1e | §2.1 표 'PC' 행 | 바꿈 | C4-18 | W4-52 |
| U2 | §2.1 가정 문장 | 바꿈 | C4-18 | W4-49·W4-52 |
| U3 | §4.1 머리 문장 | 바꿈 | C4-18 | W4-49 |
| U4 | §4.1 '좌표 참고' 표 뒤 새 문단 | 넣음(기준 줄 바로 아래) | C4-18 | W4-49 |
| U5 | §4.2 PC 캔버스 문장 | 바꿈 | C4-18 | W4-52 |
| U6 | §4.3 표 뒤 첫 글머리(새) | 넣음(기준 줄 바로 위) | C4-18 | W4-49·W4-52 |
| U18 | §4.4 표 '상인 근처 + 가방 있음' 행 | 바꿈 | C4-18 | W4-54 |
| U7 | §5.5.2 표 핀 행의 '언제' 칸 | 바꿈 | C4-18 | W4-54 |
| U8 | §5.5.2 표 가장자리 화살표 행의 '언제' 칸 | 바꿈 | C4-18 | W4-54 |
| U9 | §5.5.2 규칙의 bag_full 글머리 | 바꿈 | C4-18 | W4-54 |
| U10a | §5.5.2 의사코드 첫째 줄(줄 첫 글자는 탭) | 바꿈 | C4-18 | W4-52(G-02) |
| U10b | §5.5.2 의사코드 둘째 줄(줄 첫 글자는 탭) | 바꿈 | C4-18 | W4-52(G-02) |
| U11 | §5.7.4 Fit 문단 끝 | 바꿈 | C4-18 | W4-49 |
| U12 | §5.8.5 표 0:45 행 | 바꿈 | C4-18 | W4-54 |
| U13 | §5.9 첫 문단 | 바꿈 | C4-18 | W4-59(H-06)·W4-49 |
| U14 | §6.5 규칙 11 | 바꿈 | C4-18 | W4-52(G-02) |
| U15 | §10.3 AC-07 행 | 바꿈 | C4-18 | W4-54 |
| U16 | §10.5-3 | 바꿈 | C4-18 | W4-49 |
| U17 | §10.5-5 | 바꿈 | C4-18 | W4-52(G-02) |
| U20 | §13 변경 기록 새 행(v0.2.1 행 바로 아래) | 넣음(기준 줄 바로 아래) | C4-16·C4-17·C4-18 | 위와 같음 |

**U19** 머리 표 '버전' 칸 — 바꿈. 앞:
```text
| 버전 | v0.2.1 (2026-11-21, 웨이브 4a) |
```
뒤:
```text
| 버전 | v0.2.2 (2026-12-05, 웨이브 4c) |
```

**S1** §5.7.3 트리의 LockOverlay 줄 — 바꿈. 앞:
```text
├─ LockOverlay Frame(카드 전체, Ink 투명 0.35) + Lock 아이콘 + 사유 Caption 12 White      (잠금 상태만)
```
뒤:
```text
├─ LockOverlay Frame(카드 전체, Ink 투명 0.35) + Lock 아이콘 32(위치 (0.5, 0, 0, 148): StatA 아래·Action 위) + Reason Caption 12 White(1주 차에는 비움)      (잠금 상태만)
```

**S2** §5.7.3 '자물쇠 자리' 문단(새, '타수 칩' 문단 앞) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 위에 2줄을 넣는다 (끝 줄은 빈 줄). 기준 글:
```text
**타수 칩**: 곡괭이 카드의 `EffectChip`은
```
넣을 줄:
```text
**자물쇠 자리**(웨이브 4c, W4-58): 잠긴 카드(`Soon`·`LockedZone`·`LockedOrder`)의 `Lock`(32×32, AnchorPoint (0.5,0.5))은 `LockOverlay` 안 (0.5, 0, 0, 148), 곧 `Face` 기준 x 62~94·y 132~164에 둔다. 제목(`NameLabel` 76~96)·단계(`TierLabel` 96~110)·주 스탯(`StatA` 114~130)·`Action`(171~)에는 닿지 않고, `StatB`·`StatC` 줄의 가운데(가로 62~94)는 가려질 수 있다(잠긴 카드의 스탯은 맛보기다). 잠금 사유는 `Reason`이 아니라 `StatusPlate`가 보인다(`ShopController`가 `Reason`을 늘 비운다). `Reason` 칸(y 138~170)은 자물쇠와 겹치므로 `Reason`에 글자를 쓰게 되면 다시 배치한다. 경계 계산은 `build/ui/99_validate`의 '상점 카드 자물쇠' 줄이다. 웨이브 3까지의 자리 (0.5, 0, 0.4, 0)(y 73~105)는 제목과 단계를 덮었다(T18 H-02).

```

**S3** §3.4 타입 표 Hero 행 — 바꿈. 앞:
```text
| Hero | 32 | Bold + 외곽선 2.5 | 배너 제목 '가방 가득!' |
```
뒤:
```text
| Hero | 32 | Bold + 외곽선 2.5 | 예비(웨이브 4c부터 배너 제목은 Title 20) |
```

**S4** §3.4 타입 표 Title 행 — 바꿈. 앞:
```text
| Title | 20 | Bold | 모달 제목 |
```
뒤:
```text
| Title | 20 | Bold | 모달 제목, 배너 제목(외곽선 2.5, 두 줄까지) |
```

**S5** §3.4 '예외 둘' 글머리(새) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
- 이름·제목은 `TextTruncate = AtEnd`, 설명은 `TextWrapped = true`. 줄 간격 1.0~1.1.
```
넣을 줄:
```text
- 예외 둘: 배너 제목(§5.5.1)은 두 줄까지 감싸고(`TextWrapped`) 높이가 글자에 맞춰 자라며(`AutomaticSize = Y`) 말줄임을 쓰지 않는다. 목표 문구 `StepText`(§5.8.1)는 높이 34에서 두 줄까지 감싸고 말줄임을 쓴다.
```

**S6** §5.5.1 트리의 Title 줄 — 바꿈. 앞:
```text
├─ Title   TextLabel Hero 32 White + 외곽선 2.5dp  "가방 가득!"
```
뒤:
```text
├─ Title   TextLabel Bold 20(Title) White + 외곽선 2.5dp, 두 줄까지·높이 자동  "가방 가득!"
```

**S7** §5.5.1 '제목 글자' 글머리(새, 목록 끝) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
- 가득 상태에서 채굴 입력을 하면 작은 토스트 `mine.bag_full`(쿨다운 3초)과 ActionButton `Shake`만 한다.
```
넣을 줄:
```text
- **제목 글자(웨이브 4c, W4-58·H-03)**: 제목 칸 폭은 178dp(240 − 아이콘 자리 56 − 오른쪽 6)다. 제목은 Bold 20(`Theme.Type.Title`) + 외곽선 2.5이고 `TextWrapped = true`, `AutomaticSize = Y`(높이 36에서 글자에 맞춰 자람)이며 말줄임은 쓰지 않는다(높이가 자라서 필요 없다). 부제가 없는 배너(`toast.soon_zone`)는 `ToastController`가 제목을 세로 가운데로 옮기므로 한 줄이든 두 줄이든 판 가운데에 온다(한국어는 한 줄, 영어 'The next area opens soon!'은 두 줄이 기대다. 잰 값은 `build/ui/README.md` '웨이브 4c'). 문구는 두 줄 안에 쓴다(높이 상한은 없어 Bold 20 세 줄(약 60dp)까지는 Face 71 안이고 네 줄이면 판 밖으로 넘친다). **부제가 있는 배너의 제목은 한 줄에 들어가는 문구만 쓴다**(두 줄이 되면 부제와 겹친다). 판 240×76은 그대로다.
```

**U1a** §2.1 표 '폰 가로 기준' 행 — 바꿈. 앞:
```text
| 폰 가로 기준 | iPhone 14 | 844×390 | 터치 | 1.00 | 약 750×333 |
```
뒤:
```text
| 폰 가로 기준 | iPhone 14 | 844×390 | 터치 | 1.00 | 약 750×311(실폰 추정). 기기 시뮬레이터 843×390은 843×332(실측) |
```

**U1b** §2.1 표 '폰 가로 최소' 행 — 바꿈. 앞:
```text
| 폰 가로 최소 | 16:9 안드로이드 | 640×360 | 터치 | 0.92 | 약 693×351 |
```
뒤:
```text
| 폰 가로 최소 | 16:9 안드로이드 | 640×360 | 터치 | 0.92 | 약 693×327 |
```

**U1c** §2.1 표 '폰 가로 와이드' 행 — 바꿈. 앞:
```text
| 폰 가로 와이드 | 21:9 폰 | 약 960×390 | 터치 | 1.00 | 약 870×340 |
```
뒤:
```text
| 폰 가로 와이드 | 21:9 폰 | 약 960×390 | 터치 | 1.00 | 약 870×318 |
```

**U1d** §2.1 표 '태블릿 가로' 행 — 바꿈. 앞:
```text
| 태블릿 가로 | iPad | 1024×768 | 터치 | 1.50(상한) | 약 683×469 |
```
뒤:
```text
| 태블릿 가로 | iPad | 1024×768 | 터치 | 1.50(상한) | 약 683×454 |
```

**U1e** §2.1 표 'PC' 행 — 바꿈. 앞:
```text
| PC | 1080p, 720p | 1920×1080, 1280×720 | 마우스+키보드 | 1.50, 1.00 | 약 1280×684 |
```
뒤:
```text
| PC | 1080p, 720p | 1920×1080, 1280×720 | 마우스+키보드 | 1.50, 1.00 | 약 1280×681(1080p), 1280×662(720p). Studio Play 788×675는 약 841×658(s 0.9375, 실측) |
```

**U2** §2.1 가정 문장 — 바꿈. 앞:
```text
- 캔버스 크기는 안전 영역(상단바·노치·홈 표시줄 제외)을 `s`로 나눈 **추정치**다. 상단바 약 36px, 하단 21px, 노치 좌우 47px를 가정했다. 실기 값은 §10에서 확인한다.
```
뒤:
```text
- 캔버스 크기는 안전 영역(상단바·노치·홈 표시줄 제외)을 `s`로 나눈 값이다. **상단바(위 여백)는 58px**로 확인했다(T18, 2026-11-21: Studio PC 788×675와 기기 시뮬레이터 843×390 모두 `GuiService:GetGuiInset()` 위 58, 좌우·아래 0. W4-49·W4-52. 처음에 가정한 36은 틀렸다). 하단 21px·노치 좌우 47px는 아직 가정이다(기기 시뮬레이터의 사용자 정의 기기에는 노치·홈 표시줄 여백이 없다). 실폰 값은 T18M에서 확인한다(§10.5-3). `s`는 안전 영역이 아니라 뷰포트 높이로 정하므로(§2.3) 높이 390 실폰의 캔버스는 약 750×311로 설계 최소 높이 320보다 낮을 수 있다(§4.3).
```

**U3** §4.1 머리 문장 — 바꿈. 앞:
```text
기준 폰 캔버스 750×333dp. 박스 이름은
```
뒤:
```text
기준 폰 캔버스 750×333dp(위 여백 36을 가정한 옛 추정이고, 아래 '좌표 참고' 표와 §4.3 표도 이 값으로 계산했다. 위 여백 58로는 실폰 추정 750×311, 기기 시뮬레이터 843×332다. §2.1). 박스 이름은
```

**U4** §4.1 '좌표 참고' 표 뒤 새 문단 — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 2줄을 넣는다 (첫 줄은 빈 줄). 기준 글:
```text
| ToastStack(최대) | x 255~495, y 122~282 | x 220~460, y 122~282 |
```
넣을 줄:
```text

위 여백 58로 다시 잰 값(점검용, dp). 기기 시뮬레이터 843×390(캔버스 843×332, `s` 1.0. T18 IA 실측이고 목표 카드는 펼침 136으로 계산): StatusBlock x 305.5~537.5 y 8~114, ObjectiveCard x 12~220 y 93~229, 점프 버튼 x 748~818 y 242~312, ActionButton 중심 (684, 254)·히트 영역 x 620~748 y 190~318, SideMenu x 775~831 y 94~226, DepthChip x 321.5~521.5 y 298~322, ToastStack(160 가정) y 122~282. 실폰 844×390 추정(캔버스 750×311. 아래 21·좌우 47은 가정이고 점프 버튼은 대체 상수로 계산): ObjectiveCard y 87~223, 점프 버튼 x 655~725 y 221~291, ActionButton 히트 영역 x 527~655 y 169~297, SideMenu y 73~205, DepthChip y 277~301. 실폰 값은 T18M에서 잰다.
```

**U5** §4.2 PC 캔버스 문장 — 바꿈. 앞:
```text
캔버스 약 1280×684dp(`s` = 1.5 또는 1.0). 구성은 같고
```
뒤:
```text
캔버스 약 1280×681dp(1080p, `s` = 1.5) 또는 1280×662dp(720p, `s` = 1.0)다(위 여백 58, §2.1). 구성은 같고
```

**U6** §4.3 표 뒤 첫 글머리(새) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 위에 1줄을 넣는다. 기준 글:
```text
- 목표 카드를 120 → 136dp로 늘려도
```
넣을 줄:
```text
- **위 여백 58로 다시 계산(4c, W4-49·W4-52)**: 위 표의 캔버스는 위 여백 36을 가정한 옛 추정이고(680×320은 설계 최소라 그대로) `build/ui/99_validate`의 캔버스 목록도 이 여섯이다. 같은 앵커 공식(점프 버튼은 대체 상수, ToastStack 높이는 §4.1의 '최대 160' 가정)으로 위 여백 58의 캔버스를 계산하면 상시 요소 겹침은 모두 0이다. 일시 요소 겹침은 기기 시뮬레이터 843×332(T18 IA 실측 배치와 같다)·870×318·PC 1280×662·1280×681·Studio 841×658에서 없고, 693×327은 TouchHint↔ToastStack 5dp·ToastStack↔히트 영역 4dp, 683×454는 TouchHint↔ToastStack 21dp·ToastStack↔히트 영역 약 10dp로 위 표와 같은 종류(무해)다. **실폰 추정 750×311**(아래 21·좌우 47 가정)은 ToastStack(160)이 DepthChip을 5dp 덮는다(`99_validate` 기준 FAIL). 다만 160은 배너 + 작은 토스트 2만 센 값이고, 목표 토스트(56)가 섞여 셋이 쌓이면 180~200이 된다(예: 가방이 가득 차며 목표 2가 끝날 때 배너 + 목표에 가득 토스트가 더해지면 180). 180이면 DepthChip을 843×332에서 4dp, 870×318에서 18dp, 750×311에서 칩 전체(24dp), 200이면 모든 폰 캔버스에서 칩 전체를 2초 남짓 덮는다(누르는 요소가 아니라 입력은 막지 않는다). 설계 최소 높이 320보다 낮은 화면이라 T18M 실폰에서 캔버스와 여백, 토스트 셋이 쌓인 화면을 보고, 그대로 둘지와 설계 최소·`99_validate` 캔버스 목록·ToastStack 높이 가정을 바꿀지는 PM이 정한다.
```

**U18** §4.4 표 '상인 근처 + 가방 있음' 행 — 바꿈. 앞:
```text
| 상인 근처 + 가방 있음 | 보임 | 보임 | 보임 | **판매 모드(초록)** | 보임 | PC: `[E] 판매` 칩 | 보임 | 상인 안내 꺼짐 |
```
뒤:
```text
| 상인 근처 + 가방 있음 | 보임 | 보임 | 보임 | **판매 모드(초록)** | 보임 | PC: `[E] 판매` 칩 | 보임 | 상인 안내 중이면 핀만 남아 '여기서 팔아요'(비콘·화살표 숨김, W4-54). 다른 대상 안내는 그대로 |
```

**U7** §5.5.2 표 핀 행의 '언제' 칸 — 바꿈. 앞:
```text
위아래 ±6dp, 0.8초 Sine 흔들림 | 안내 대상이 있는 동안 |
```
뒤:
```text
위아래 ±6dp, 0.8초 Sine 흔들림 | 안내 대상이 있는 동안. 대상까지 14스터드(`Config.Play.Ui.guideNearHide`) 안이면 숨긴다. 단 대상이 상인이고 가방에 광석이 있으면(`BagKg > 0`) 14 안에서도 남는다(W4-54) |
```

**U8** §5.5.2 표 가장자리 화살표 행의 '언제' 칸 — 바꿈. 앞:
```text
허용 영역(§4.1)의 경계에 붙고 목표 쪽으로 회전 | 목표가 화면 밖이거나 카메라 뒤일 때만 |
```
뒤:
```text
허용 영역(§4.1)의 경계에 붙고 목표 쪽으로 회전 | 목표가 화면 밖이거나 카메라 뒤일 때만. 대상까지 14스터드 안이면 숨긴다(상인도 같다) |
```

**U9** §5.5.2 규칙의 bag_full 글머리 — 바꿈. 앞:
```text
- `bag_full` 안내는 `BagFull`인 동안 켜지고, 상인 사거리 `Config.Play.Sell.rangeStuds`(12스터드) 안으로 들어가거나 판매하면 꺼진다. 상인 사거리 안에서는 핀 문구가 `guide.sell_here`('여기서 팔아요')로 바뀐다.
```
뒤:
```text
- `bag_full` 안내는 `BagFull`인 동안 켜지고, 판매 등으로 `BagFull`이 풀리면 끝난다. 상인 가까이에서는 이렇게 보인다(W4-54. 대상이 상인이고 가방에 광석이 있으면 튜토리얼의 상인 안내도 같다): 14스터드(`Config.Play.Ui.guideNearHide`) 안에서 비콘과 가장자리 화살표가 숨고 **핀은 남는다**. 상인 사거리 `Config.Play.Sell.rangeStuds`(12스터드) 안에서는 핀 문구가 `guide.sell_here`('여기서 팔아요')로 바뀐다. 그래서 12~14스터드 사이에서도 안내가 끊기지 않는다(`BagKg > 0`일 때). 가방이 비었으면 상인 핀도 14 안에서 숨긴다.
```

**U10a** §5.5.2 의사코드 첫째 줄(줄 첫 글자는 탭) — 바꿈. 앞:
```text
	local v, onScreen = cam:WorldToViewportPoint(targetPos)           -- v.Z < 0 이면 카메라 뒤
```
뒤:
```text
	local v, onScreen = cam:WorldToScreenPoint(targetPos)             -- 위 여백(GuiInset)을 뺀 GUI 좌표. v.Z < 0 이면 카메라 뒤
```

**U10b** §5.5.2 의사코드 둘째 줄(줄 첫 글자는 탭) — 바꿈. 앞:
```text
	local p = (Vector2.new(v.X, v.Y) - canvas.AbsolutePosition) / s   -- 캔버스 dp 좌표 (인셋 때문에 어긋나면 이 변환을 확인)
```
뒤:
```text
	local p = (Vector2.new(v.X, v.Y) - canvas.AbsolutePosition) / s   -- 캔버스 dp 좌표. WorldToViewportPoint를 쓰면 위 여백만큼(58/s dp) 아래로 어긋난다(T18 G-02)
```

**U11** §5.7.4 Fit 문단 끝 — 바꿈. 앞:
```text
693×351·870×340·683×469·1280×684에서 1.0배라 6개 캔버스 모두 잘림이 없다.
```
뒤:
```text
693×351·870×340·683×469·1280×684에서 1.0배라 6개 캔버스 모두 잘림이 없다. 위 여백 58로 다시 잡은 화면(§2.1)에서는 `Fit`이 기기 시뮬레이터 843×332에서 0.9875(T18 IA 실측), 실폰 추정 750×311에서 0.92, 693×327에서 0.97, 870×318에서 0.94, 683×454와 PC에서 1.0이다(식 min(1, (폭 − 16) ÷ 640, (높이 − 16) ÷ 320)). 패널 전체가 같은 비율로 줄 뿐이라 잘림은 없다.
```

**U12** §5.8.5 표 0:45 행 — 바꿈. 앞:
```text
| 0:45 | 상인 12스터드 안 | 비콘·화살표 꺼지고 핀이 '여기서 팔아요', ActionButton이 초록 '판매'(+10) |
```
뒤:
```text
| 0:45 | 상인 14 → 12스터드 안 | 14 안에서 비콘·화살표가 꺼지고 핀은 남는다. 12 안에서 핀이 '여기서 팔아요', ActionButton이 초록 '판매'(+10) |
```

**U13** §5.9 첫 문단 — 바꿈. 앞:
```text
그래서 캔버스 높이가 431dp 이상이면 6줄이 스크롤 없이 다 보이고(Studio Play 788×675), 그보다 낮으면(폰 가로 844×390 → 374dp, 640×360 → 344dp) 패널이 줄고 줄 창에 스크롤이 남는다(줄 높이 48은 그대로).
```
뒤:
```text
그래서 캔버스 높이가 431dp 이상이면 보이는 줄이 스크롤 없이 다 들어간다. PC는 `Row_ButtonScale`이 숨어 5줄이다(아래 '패널 높이는 보이는 6줄 기준이다'. T18 H K8-04 실측: Studio Play 788×675, 캔버스 약 841×658에서 패널 420×415dp, 줄 창 338dp, 스크롤 막대 없음). 그보다 낮은 터치 화면에서는 패널이 줄고 줄 창에 스크롤이 남는다(줄 높이 48은 그대로): 기기 시뮬레이터 843×390(캔버스 843×332)은 패널 316·줄 창 239(T18 IA 실측), 실폰 844×390 추정(캔버스 750×311)은 295·218, 640×360(캔버스 약 693×327)은 약 311·234다(위 여백 58, §2.1).
```

**U14** §6.5 규칙 11 — 바꿈. 앞:
```text
11. 화면 좌표 변환은 §5.5.2의 `WorldToViewportPoint − Canvas.AbsolutePosition` 방식을 쓴다. 인셋 때문에 어긋나면 이 변환부터 확인한다.
```
뒤:
```text
11. 월드 점을 캔버스 dp로 바꿀 때는 §5.5.2의 `(WorldToScreenPoint − Canvas.AbsolutePosition) / s`를 쓴다. `WorldToViewportPoint`는 화면 맨 위(상단바 포함)부터 잰 픽셀이고 `AbsolutePosition`은 위 여백(Studio PC와 기기 시뮬레이터 모두 58. 실폰은 T18M, §10.5-3)을 뺀 GUI 좌표라, 둘을 섞으면 58/s dp 아래로 어긋난다(T18 G-02. 4c에서 `HudController.worldToLayer`와 `GuideController`의 가장자리 화살표를 고쳤다). 반대 방향(화면 점 → 월드 광선)은 `GetMouseLocation`과 `ViewportPointToRay`처럼 둘 다 뷰포트 기준인 짝을 쓴다.
```

**U15** §10.3 AC-07 행 — 바꿈. 앞:
```text
| AC-07 | 안내 | 상인·첫 돌·심층 안내가 화면 안·밖·카메라 뒤에서 올바른 방향을 가리키고, 14스터드 안에서 비콘이 숨는다 |
```
뒤:
```text
| AC-07 | 안내 | 상인·첫 돌·심층 안내가 화면 안·밖·카메라 뒤에서 올바른 방향을 가리키고, 14스터드 안에서 비콘·화살표가 숨는다. 가방에 광석이 있으면 상인 핀은 14 안에서도 남아 상인 앞까지 끊기지 않는다(W4-54) |
```

**U16** §10.5-3 — 바꿈. 앞:
```text
3. 상단바·노치·홈 표시줄 인셋과 캔버스 dp 크기(§2.1)
```
뒤:
```text
3. 상단바·노치·홈 표시줄 인셋과 캔버스 dp 크기(§2.1). 상단바(위 여백) 58은 Studio PC와 기기 시뮬레이터에서 확인했다(T18). 노치 좌우·홈 표시줄 아래 여백과 실폰 캔버스(추정 750×311)는 T18M에서 `CurrentCamera.ViewportSize`, `Hud` ScreenGui의 `AbsolutePosition`·`AbsoluteSize`, `GuiService:GetGuiInset()`으로 읽는다(W4-49)
```

**U17** §10.5-5 — 바꿈. 앞:
```text
5. `WorldToViewportPoint` 좌표와 `AbsolutePosition`의 기준이 같은지(§5.5.2)
```
뒤:
```text
5. (확인됨, T18 G) `WorldToViewportPoint` 좌표와 `AbsolutePosition`의 기준은 위 여백(58)만큼 다르다. 그래서 §5.5.2·§6.5-11은 `WorldToScreenPoint`를 쓴다(4c, G-02). 남은 확인: 노치가 있는 실폰에서 좌우 여백까지 `WorldToScreenPoint`와 `AbsolutePosition`의 기준이 같은지(T18M)
```

**U20** §13 변경 기록 새 행(v0.2.1 행 바로 아래) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
| 2026-11-21 | v0.2.1 |
```
넣을 줄:
```text
| 2026-12-05 | v0.2.2 | 웨이브 4c(PM 결정 W4-58·W4-54·W4-52·W4-49·W4-59, T18 H-02·H-03·G-02·H-06). §5.7.3: 잠긴 카드의 자물쇠를 제목 아래로 내림(`Lock` 위치 (0.5,0,0.4,0) → (0.5,0,0,148), `Face` y 132~164)과 '자물쇠 자리' 문단(`StatB`·`StatC` 가운데 가림을 받아들임, `Reason`은 비움). §3.4·§5.5.1: 배너 제목을 Bold 20(Title) + 외곽선 2.5·두 줄까지·높이 자동·말줄임 없음으로(Hero는 예비), 부제 있는 배너 제목은 한 줄 문구. §4.4·§5.5.2·§5.8.5·AC-07: 대상이 상인이고 가방에 광석이 있으면 14스터드 안에서도 핀이 남는다(12~14 빈 구간을 없앰. 비콘·화살표는 14 안에서 숨김, 12 안에서 '여기서 팔아요'). §2.1·§4.1·§4.2·§4.3·§5.7.4·§5.9·§10.5-3: 위 여백 58(T18 실측)로 캔버스 기대를 다시 잡았다(기기 시뮬레이터 843×332 실측, 실폰 추정 750×311, PC 1280×662~681). §5.5.2 의사코드·§6.5-11·§10.5-5: 월드 → 캔버스 변환은 `WorldToScreenPoint`. §5.9: PC 설정은 5줄 |
```

##### build/README.md

| 번호 | 자리 | 종류 | 행 | 근거 |
|---|---|---|---|---|
| R1 | 3줄 설계 원본 버전 | 바꿈 | C4-15 | W4-56 |
| R2 | 파일 표 30_plaza 행 | 바꿈 | C4-15 | W4-56 |
| R3 | 파일 표 99_validate 행 | 바꿈 | C4-15 | W4-56 |
| R4 | '실행 순서와 방법' 10번(새, 9번 바로 아래) | 넣음(기준 줄 바로 아래) | C4-15 | W4-56 |
| R5 | '웨이브 4c' 절(새, '## 검증과 대조' 바로 앞) | 넣음(기준 줄 바로 위) | C4-15 | W4-56 |
| R6 | '검증과 대조' 첫 항목 끝 | 바꿈 | C4-15 | W4-56 |
| R7 | '검증과 대조' snap 항목의 '지금 값' 문장 | 바꿈 | C4-15 | W4-56 |
| R9 | '검증과 대조'의 지면 광선 격자 '지금 맵' 문장 | 바꿈 | C4-18(끝 검수가 짚은 낡은 숫자) | VT18-EDIT |
| R8 | '규칙 요약' 첫 항목 | 바꿈 | C4-15 | W4-56 |

**R1** 3줄 설계 원본 버전 — 바꿈. 앞:
```text
설계 원본은 `../docs/zone1-level-design.md`(v0.2.6, 
```
뒤:
```text
설계 원본은 `../docs/zone1-level-design.md`(v0.2.7, 
```

**R2** 파일 표 30_plaza 행 — 바꿈. 앞:
```text
벽 윗면 13.2, W2-51·W3-51), 깊이 안내판
```
뒤:
```text
벽 윗면 13.2, W2-51·W3-51), 게이트 탑 막이 `Barrier_Tower` 1(`Gate` 안, 받침 7 × 7 자리 y 2.3~30.5. 탑 첫 칸에 올라서지 못하게, W4-56), 깊이 안내판
```

**R3** 파일 표 99_validate 행 — 바꿈. 앞:
```text
계약·태그·`BarrierOnly` 위치 규칙·키오스크 투명 벽
```
뒤:
```text
계약·태그·`BarrierOnly` 위치 규칙(울타리 뒤 2·키오스크 9·게이트 탑 막이 1, 막이 자리·크기·규칙 값, W4-56)·키오스크 투명 벽
```

**R4** '실행 순서와 방법' 10번(새, 9번 바로 아래) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
9. 웨이브 4a(2026-11-21, 디자인 묶음 FD): 아래 '웨이브 4a' 절. `45_secrets`만 다시 돌렸다(`SpireBack`을 x −2.5로 옮겨 `Secrets` 해시만 바뀐다).
```
넣을 줄:
```text
10. 웨이브 4c(2026-12-05, 디자인 고치기 묶음 W4-56): 아래 '웨이브 4c' 절. `30_plaza`만 다시 돌렸다(게이트 탑 막이 1개, `Plaza` 해시만 바뀐다).
```

**R5** '웨이브 4c' 절(새, '## 검증과 대조' 바로 앞) — 줄 전체가 `## 검증과 대조`인 줄(파일에 한 줄뿐)의 바로 위에 20줄을 넣는다 (끝 줄은 빈 줄).
넣을 줄의 첫 줄(`#`로 시작해 글 안에 적는다): `## 웨이브 4c: 게이트 탑 막이 (2026-12-05)` 그다음 19줄 (그다음 첫 줄은 빈 줄):
```text

T18 플레이테스트(H-05)에서 동쪽 게이트 탑 첫 칸(`Tower_Shaft1` 윗면 10.3)에 올라설 수 있었다. 기준은 `docs/plans/reviews/2026-11-21-wave4-decisions.md`의 W4-56과 FD-VDZ-1이고, 새로 설계하지 않았다.

| 결함 | 고친 것 | 파일 |
|---|---|---|
| H-05 게이트 탑 첫 칸(`Tower_Shaft1` 윗면 10.3)에 올라섬(W4-56) | `Gate`(Atomic) 안에 `Barrier_Tower` 7 × 28.2 × 7(월드 중심 (14, 16.4, −26), y 2.3~30.5, 받침 자리 그대로). 규칙은 키오스크 벽과 같다(`barrierOpts()`를 Gate 절 앞으로 옮겨 같이 쓴다). 서쪽 기둥은 막지 않는다 | `30_plaza`, `99_validate`('`BarrierOnly` 위치 규칙' 행), 레벨 디자인 §2.3.1·§2.3.2·§2.5·§2.8·§6.1~6.3 |

**계산**: 탑은 받침(윗면 2.3, 테두리 0.8) 위로 8.0씩 오르는 충돌 계단(`Tower_Shaft1`~`3`)인데 키를 누른 채 이어 뛰는 첫 두 번이 8.72·8.05라 땅 모서리에서 밀며 연타하면 받침을 거쳐 첫 칸에 오른다(T18 K8-01·K8-02). 상자가 받침 자리를 받침 윗면부터 지붕 윗면 30.5까지 덮어 받침 위에도 서지 못한다. 둘레 15 안에서 설 수 있는 가장 높은 면은 키오스크 `Base` 1.2라 1.2 + 8.8 = 10.0 < 30.5다. 가로세로가 받침과 같아 아치 아래 길(x −11.7 ~ 10.5, 폭 22.2)은 그대로다. 서쪽 기둥은 받침 윗면 2.3 + 8.8 = 11.1이 몸통 윗면 15.3보다 낮다.

**결과(2026-12-05)**

- `99_validate` 기본 실행(`ARGS = {}`): 키트를 돌리기 전 <값: (가) RESULT 줄>, 돌린 뒤 **`RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`**. '`BarrierOnly` 위치 규칙' 행: <값: (나) 상세>. 키오스크 행과 두 광선 행의 상세는 돌리기 전과 같다. 투명 마커·벽 219 → 220, 정적 렌더 합계 1,227 그대로.
- 탑 윗면 노출(E2): <값: (가)·(나)>. 상자 윗면에 닿는 길(E3): <값: (가)·(나)>. Plaza에서 막이 줄만 뺀 해시(E4): <값: 빼고 낸 해시>(`e59fbfea/132`와 같아야 한다).
- 해시(`ARGS = { snap = true }`, 열두 곳): 바뀐 것은 **Plaza `e59fbfea/132` → `<새 값>/133`**뿐이다. 그대로인 열한 곳: Ground `c22f239e/75`, Cliffs `4e487b88/303`, OreSpawns `4a19fafd/239`, TempPhase1 `5930bf4c/116`, ZoneData.Zone1 `31868844/63`, Secrets `80169378/69`, Landmarks `7175eb90/78`, Props `e5205f0a/765`, Ores `f3a8a705/67`, Pickaxes `53b632ba/53`, SpawnLocation `befaa82f/1`. `30_plaza`는 세 번 돌려도 같은 해시다.
- 맵 지문(이월 문서 7.3 방법): `Workspace` BasePart 1,449 → 1,450, 합 (−6669.09, 12177.31, −173080.35) → <값: 합>(기대 (−6655.09, 12193.71, −173106.35)). 태그 `BarrierOnly` 11 → 12.
- 서명(`길이 | 줄바꿈 | crc32`, Studio 조각 모듈과 같다): `30_plaza.luau` <값: 서명>, `99_validate.luau` <값: 서명>. 그대로인 파일: `lib/00_common.luau` 25410 \| 539 \| `6ce3d08b`, `data/zone1_layout.luau` 4866 \| 135 \| `cace63d5`, `45_secrets.luau` 9956 \| 146 \| `2358166c`, `tools/kiosk_leak_check.luau` 6223 \| 127 \| `1a356926`.
- RT-57 스캐너 v1.2: `Workspace.Zone1.Plaza`에 스크립트 0개, FAIL 0.
- 올라서기 시험(탑·서쪽 기둥 땅 모서리 4곳씩 9초), 카메라 48방향, 길 걷기는 4c 확인 Play가 한다.

```

**R6** '검증과 대조' 첫 항목 끝 — 바꿈. 앞:
```text
웨이브 3 끝은 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`(합계 1,227)이고 늘어난 넷은 숨은 상자 검사(13절)다.
```
뒤:
```text
웨이브 3 끝은 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`(합계 1,227)이고 늘어난 넷은 숨은 상자 검사(13절)다. 웨이브 4c 끝도 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`이다(게이트 탑 막이 검사는 '`BarrierOnly` 위치 규칙' 행에 합쳐 행 수 그대로).
```

**R7** '검증과 대조' snap 항목의 '지금 값' 문장 — 바꿈. 앞:
```text
지금 값은 위 '웨이브 3' 결과에서 `Secrets`만 웨이브 4a에 `80169378/69`로 바뀐 것이고(위 '웨이브 4a'),
```
뒤:
```text
지금 값은 위 '웨이브 3' 결과에서 `Secrets`만 웨이브 4a에 `80169378/69`로, Plaza는 웨이브 4c에 `<새 값>/133`(게이트 탑 막이 1)으로 바뀐 것이고(위 '웨이브 4a'·'웨이브 4c'),
```

**R9** '검증과 대조'의 지면 광선 격자 '지금 맵' 문장 — 바꿈. 앞:
```text
지금 맵: 점 14,239, 구멍 0, 맞은 곳 Slabs 12,575·Floors 1,399·Sills 216·SpawnLocation 49.
```
뒤:
```text
지금 맵(웨이브 4c 끝): <값: 99_validate '지면 광선 격자(Baseplate 제외)' 행의 점 수·구멍·맞은 곳>. 웨이브 3부터 `Secrets`의 바위 턱·디딤돌(`Ground`)이 맞은 곳에 들어가 `Slabs` 수가 그만큼 줄었다(웨이브 2 값: 점 14,239, 구멍 0, 맞은 곳 Slabs 12,575·Floors 1,399·Sills 216·SpawnLocation 49).
```

**R8** '규칙 요약' 첫 항목 — 바꿈. 앞:
```text
자리는 `Cliffs.Barriers`(울타리 뒤 2)와 `Plaza.Kiosk.Booth`(키오스크 9)뿐이다.
```
뒤:
```text
자리는 `Cliffs.Barriers`(울타리 뒤 2), `Plaza.Kiosk.Booth`(키오스크 9), `Plaza.Gate`(게이트 탑 막이 1)뿐이다.
```

##### build/ui/README.md

| 번호 | 자리 | 종류 | 행 | 근거 |
|---|---|---|---|---|
| Q1 | 파일 표 99_validate 칸 | 바꿈 | C4-16 | W4-58 |
| Q2 | 파일 표 ui_tree_dump.txt 칸 | 바꿈 | C4-16·C4-17 | W4-58 |
| Q3 | '웨이브 2d' 절 표 아래 문단 뒤 '※ 4c' 문단(새) | 넣음(기준 줄 바로 아래) | C4-18 | W4-49·W4-52·W4-59 |
| Q4 | '웨이브 4c' 절(새, '## 규칙' 바로 앞) | 넣음(기준 줄 바로 위) | C4-16·C4-17 | W4-58 |

**Q1** 파일 표 99_validate 칸 — 바꿈. 앞:
```text
상점 카드 강조(외곽선·Halo·NextRibbon) 잘림 경계 계산(스크롤러 여백 8 안), 
```
뒤:
```text
상점 카드 강조(외곽선·Halo·NextRibbon) 잘림 경계 계산(스크롤러 여백 8 안), 상점 카드 자물쇠 자리(제목·단계·StatA·Action과 안 겹침, 웨이브 4c), 
```

**Q2** 파일 표 ui_tree_dump.txt 칸 — 바꿈. 앞:
```text
(웨이브 2d에 Settings 구역만 바꿨다)
```
뒤:
```text
(웨이브 2d에 Settings 구역만, 웨이브 4c에 Shop의 `Lock` 한 줄과 Toasts의 배너 `Title` 한 줄을 바꿨다)
```

**Q3** '웨이브 2d' 절 표 아래 문단 뒤 '※ 4c' 문단(새) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 2줄을 넣는다 (첫 줄은 빈 줄). 기준 글:
```text
스크롤이 남는 화면에서는 줄 창의 보이는 폭이
```
넣을 줄:
```text

※ 4c(W4-49·W4-52·W4-59): 위 표는 안전 여백 0인 `SurfaceGui`에서 컨트롤러 없이 잰 값이고, 바로 위 문단의 '폰 가로는 캔버스 높이가 약 390dp' 계산도 위 여백을 빼지 않았다. 실제 Play에서는 위 여백 58이 빠져 기기 시뮬레이터 843×390의 캔버스는 843×332이고 패널 316·줄 창 239다(T18 IA). PC에서는 `SettingsController`가 `Row_ButtonScale`을 숨겨 5줄이다(T18 H K8-04). 기준은 UI 스펙 §2.1·§5.9다.
```

**Q4** '웨이브 4c' 절(새, '## 규칙' 바로 앞) — 줄 전체가 `## 규칙`인 줄(파일에 한 줄뿐)의 바로 위에 15줄을 넣는다 (끝 줄은 빈 줄).
넣을 줄의 첫 줄(`#`로 시작해 글 안에 적는다): `## 웨이브 4c: 잠긴 카드의 자물쇠 자리와 배너 제목 (2026-12-05, W4-58, T18 H-02·H-03)` 그다음 14줄 (그다음 첫 줄은 빈 줄):
```text

T18이 찾은 상점·토스트 글자 결함 둘을 W4-58대로 고쳤다. 두 ScreenGui 모두 **다시 만들지 않고** Studio에서 적은 속성만 바꿨고, 키트 파일은 같은 값으로 맞췄다(키트를 `L.publish`만 바꾼 사본으로 빌드해 Studio 템플릿과 지문을 견줬다). 조각은 맵 조각과 같은 `ServerStorage.__Stage_D`에 `Ui` 접두 이름(`UiCommon`·`UiShop`·`UiToasts`·`UiDump`·`UiValidate`)으로 올렸다.

| 결함 | 자리 | 전 | 후 |
|---|---|---|---|
| H-02 잠긴 카드의 자물쇠가 제목을 가림 | `Shop.Templates.ItemCard.Face.LockOverlay.Lock`의 `Position` | (0.5,0,0.4,0): `Face` y 73.2~105.2, 제목(76~96)을 32×20·단계(96~110)를 32×9.2 덮음 | (0.5,0,0,148): `Face` y 132~164. 제목·단계·`StatA`·`Action`과 안 겹침. 크기 32·앵커·`Reason`·`LockOverlay`는 그대로 |
| H-03 배너 제목 '다음 지역은 곧…' 잘림 | `Toasts.Templates.ToastBanner.Face.Title`의 `TextSize`·`TextWrapped`·`AutomaticSize`·`TextTruncate` | Bold 32(Hero) 한 줄, 말줄임, 높이 36 고정 | Bold 20(Title) + 외곽선 2.5 그대로, 두 줄까지 감쌈, 높이는 36에서 글자에 맞춰 자람, 말줄임 없음. 크기·위치·`StringKey`·`Icon`·`Sub`·판 240×76은 그대로 |

**왜 이 방법인가**: 자물쇠는 W4-58의 '제목 아래'를 지키면서 `StatA` 아래·`Action` 위의 빈 띠에 두었다(`StatB`·`StatC` 가운데는 가려질 수 있고 받아들였다. 잠긴 카드의 스탯은 맛보기다). 배너 판 폭은 `ToastController`의 쌓기 폭 240과 CanvasGroup 여백에 묶여 템플릿만으로 넓힐 수 없고, 부제가 없는 배너는 컨트롤러가 제목을 세로 가운데로 옮길 뿐 크기는 건드리지 않는다. 그래서 글자를 `Theme`에 있는 Title 20으로 줄이고 두 줄과 자동 높이를 허락했다. `TextScaled`는 쓰지 않는다(스펙 §2.3 규칙 8). 자동 높이라 말줄임이 필요 없고, 소수 배율에서 마지막 줄에 '…'가 생기는 일을 막으려고 말줄임을 껐다.

**잰 값**(Edit): <값: 배너 E2의 ko·en 자연 폭·줄 수, E5의 배율별 제목 높이>

**결과(2026-12-05)**: `99_validate`(UI)에 9b '상점 카드 자물쇠' 줄이 늘어 모두 25줄이다. 4c 끝 Studio의 마지막 줄은 <값: UI 점검 마지막 줄>이다(`StarterGui.ShowDevelopmentGui`가 true면 'StarterGui 속성' 행이 FAIL이라 PASS 24 / FAIL 1, false면 PASS 25 / FAIL 0). `ui_tree_dump.txt`는 141줄(Shop `Lock`)과 297줄(Toasts 배너 `Title`) 두 줄만 바뀌었다(Shop 구역 108~184 <값: 서명>, Toasts 구역 288~310 <값: 서명>, 파일 <값: 서명>). 서명(`길이 | 줄바꿈 | crc32`, Studio 조각 모듈과 같다): `40_shop.luau` <값: 서명>, `30_toasts.luau` <값: 서명>, `99_validate.luau` <값: 서명>, `ui_tree_dump.txt` <값: 서명>. 그대로인 파일: `lib/00_ui_common.luau` 9439 \| 283 \| `59e235d0`, `90_dump.luau` 8161 \| 206 \| `3e427240`.

```

- **Edit 확인 사례**(Play·Studio 없이)
  1. **E1 C4-18 문서 확인**: `python -I -X utf8 C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/pm9/c4/_c418_doccheck.py <design 레포 루트>`. 고치기 전(design `52736f4`) `fail=21 / 38`, 고친 뒤 `fail=0 / 38`(이 절의 글을 레포 밖 사본에 적용해 돌려 확인했다).
  2. **E2 D 절 문서 확인**: `python -I -X utf8 C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/pm9/c4/_intd/doccheck_d.py <design 레포 루트>`. 고치기 전 `fail=12 / 14`, 고친 뒤 `fail=0 / 14`(버전 줄·변경 기록이 한 번씩, §2.3.2의 '10.14' 한 번, 옛 끝 문장 0, 투명 벽 12, §6.3 디딤돌 문장, 자물쇠·배너 글, README 두 개, 행 id·지시문 0, 채울 자리 0).
  3. **E3 문서 ↔ 코드**(작업 CB가 끝난 뒤, 완결성 점검에서): E1 스크립트에 dev 루트를 둘째 인자로 주면 CODE-1(`pin = (not near) or (sel.kind == "merchant" and (bagKg or 0) > 0)`), CODE-2(비콘·화살표 14 숨김 그대로), CODE-3(GuideController·HudController에 `:WorldToViewportPoint(` 0, `:WorldToScreenPoint(` 있음)이 더해진다. 지금(dev `c26526e`) CODE-1·CODE-3 FAIL, C4-09·C4-07 뒤 모두 PASS. 다르게 구현되면 PM이 문서를 코드에 맞춘다(문서가 코드를 따른다). D는 CB를 기다리지 않고 10장 글대로 고친다.
  4. **(선택) E4 숫자 대조**(Studio Edit, 읽기만, 아래 조각): `build/ui/99_validate` 9절과 같은 식으로 위 여백 58의 캔버스를 잰다. 기대(±1dp는 같은 값): 843×332 상시 0·일시 0·목표 카드 y 93~229. 750×311 상시 0, 일시 `ToastStack/DepthChip 200x5`. 693×327 `TouchHint/ToastStack 5x30`, 히트 영역만 `ToastStack/ActionHit 4x99`. 683×454 `TouchHint/ToastStack 21x30`, 히트 영역만 `20x10`. 870×318·1280×662·1280×681·841×658은 겹침 0. 다르면 U4·U6·U11의 숫자를 실측값으로 고친다.
  5. **E5 형식·범위**: 고친 문서 넷의 '길이 \| 줄바꿈 \| crc32'를 보고에 적는다(날짜가 2026-12-05면 UI 스펙 180282 \| 1971 \| `a1d991ef`, 레벨 디자인 172307 \| 1682 \| `6ce30500`). 문서에 계정 번호·이름과 `SecurityConfig` 값이 없다(C4-S12. 숫자는 `Config.Play` 공개 값 14·12와 화면 실측·계산값뿐이다). `git -C departments/design diff --stat`에 이 절의 파일 열 개만 있다.

E4 조각:

```lua
local SG = game:GetService("StarterGui")
local cv = SG.Hud.Canvas
local stack = SG.Toasts.Canvas.ToastStack
local function rectOf(inst, W, H, hOverride)
	local sx = inst.Size.X.Scale * W + inst.Size.X.Offset
	local sy = hOverride or (inst.Size.Y.Scale * H + inst.Size.Y.Offset)
	local px = inst.Position.X.Scale * W + inst.Position.X.Offset - inst.AnchorPoint.X * sx
	local py = inst.Position.Y.Scale * H + inst.Position.Y.Offset - inst.AnchorPoint.Y * sy
	return { px, py, px + sx, py + sy }
end
local function over(a, b)
	local w = math.min(a[3], b[3]) - math.max(a[1], b[1])
	local h = math.min(a[4], b[4]) - math.max(a[2], b[2])
	if w > 1e-6 and h > 1e-6 then
		return string.format("%.0fx%.0f", w, h)
	end
	return nil
end
local CANV = {
	{ "843x332", 843, 332, 1, false, true }, { "750x311", 750, 311, 1, false, true }, { "693x327", 693, 327, 360 / 390, false, true },
	{ "870x318", 870, 318, 1, false, true }, { "683x454", 683, 454, 1.5, true, true },
	{ "1280x662", 1280, 662, 1, false, false }, { "1280x681", 1280, 681, 1.5, false, false }, { "841x658", 841, 658, 0.9375, false, false },
}
local t0, out = os.clock(), {}
for _, c in CANV do
	if os.clock() - t0 > 5 then
		error("watchdog: c418-e4")
	end
	local name, W, H, s, big, touch = c[1], c[2], c[3], c[4], c[5], c[6]
	local R = { StatusBlock = rectOf(cv.StatusBlock, W, H), MockBadge = rectOf(cv.MockBadge, W, H), ObjectiveCard = rectOf(cv.ObjectiveCard, W, H), DepthChip = rectOf(cv.DepthChip, W, H) }
	local T = { ToastStack = rectOf(stack, W, H, 160) }
	if touch then
		local js, jx, jy = (big and 120 or 70) / s, W - (big and 170 or 95) / s, H - (big and 210 or 90) / s
		local cx, cy = jx - 12 - 52, jy + js - 6 - 52
		local hs = cv.ActionButton.HitArea.Size.X.Offset / 2
		R.ActionHit = { cx - hs, cy - hs, cx + hs, cy + hs }
		local sm = cv.SideMenu.Size
		R.SideMenu = { W - 12 - sm.X.Offset, jy - 16 - sm.Y.Offset, W - 12, jy - 16 }
		local hh = cv.TouchHint.Size
		T.TouchHint = { cx - hh.X.Offset / 2, cy - hs - 16 - hh.Y.Offset, cx + hh.X.Offset / 2, cy - hs - 16 }
	else
		local sm = cv.SideMenu.Size
		R.SideMenu = { W - 12 - sm.X.Offset, H / 2 - sm.Y.Offset / 2, W - 12, H / 2 + sm.Y.Offset / 2 }
		T.KeyHint = rectOf(cv.KeyHint, W, H)
	end
	local names = {}
	for k in R do
		names[#names + 1] = k
	end
	table.sort(names)
	local hits, temp, soft = {}, {}, {}
	for i = 1, #names do
		for j = i + 1, #names do
			local o = over(R[names[i]], R[names[j]])
			if o then
				hits[#hits + 1] = names[i] .. "/" .. names[j] .. " " .. o
			end
		end
	end
	for tk, tr in T do
		for _, rk in names do
			local o = over(tr, R[rk])
			if o then
				if tk == "ToastStack" and rk == "ActionHit" then
					soft[#soft + 1] = tk .. "/" .. rk .. " " .. o
				else
					temp[#temp + 1] = tk .. "/" .. rk .. " " .. o
				end
			end
		end
	end
	local tt = T.TouchHint and over(T.TouchHint, T.ToastStack)
	local oc = R.ObjectiveCard
	out[#out + 1] = string.format("%s oc y %.0f~%.0f hits[%s] temp[%s] soft[%s] tt[%s]", name, oc[2], oc[4], table.concat(hits, ","), table.concat(temp, ","), table.concat(soft, ","), tt or "")
end
return table.concat(out, " | ")
```

- **확인 Play로 넘길 것**
  - P1(PC 788×675, C4-10 뒤): Client에서 `GuiService:GetGuiInset()` = (0, 58)·(0, 0), `PlayerGui.Hud.AbsoluteSize` = 788×617, `Hud.Canvas.Scale.Scale` = 0.9375(관리 대상 18개 같음), 캔버스 dp ≈ 840.5×658.1. 설정을 열어 `Row_ButtonScale`·`Row_Music`이 숨고(5줄) 패널 420×415dp, 줄 창 338dp, `Rows.AbsoluteWindowSize.X` = `AbsoluteSize.X`(막대 없음). 기대: §2.1 PC 행과 §5.9 새 문장과 같다.
  - P2(폰 배치, W4-46, CEO가 `폰844` → `폰640`을 고른다, C4-10 뒤): `폰844`(게임 843×390) 캔버스 843×332, `JumpButton` (748, 242) 70×70, `ActionButton` 중심 (684, 254)·히트 x 620~748 y 190~318, `SideMenu` (775, 94) 56×132, `DepthChip` (321.5, 298), `ObjectiveCard` y 93, 상점 `Panel.Fit` 0.9875, 설정 패널 316·줄 창 239(스크롤 있음). `폰640`(게임 640×360) 캔버스 약 693.3×327.2, `Fit` 약 0.97, 설정 약 311·234, 상시 겹침 0. 기대: §4.1 덧붙임·§5.7.4·§5.9 숫자와 1dp(`Fit`은 0.005) 안. 다르면 실측으로 문서를 고친다.
  - P3(W4-54, C4-09의 확인과 같은 Play): 가득 찬 가방으로 상인에게 걸어 들어가며 0.1초마다 상인 거리, `World_GuidePin.Enabled`, 핀 이름 글자, `World_GuideBeacon.Transparency`, `HudFx.Canvas.EdgeArrow.Visible`을 읽는다. 기대: d > 14 핀 '상인' + 거리, 비콘 맥동, 화살표는 화면 밖일 때만 / 12 < d ≤ 14 핀 '상인', 비콘·화살표 꺼짐 / d ≤ 12 핀 '여기서 팔아요', 판매 모드 / 셋 다 꺼진 표본 0. 빈 가방으로 상인을 안내할 때는 14 안에서 핀도 꺼진다. 핀·비콘 모양은 CEO 눈(W4-53).
  - P4(폰 시뮬레이터 843×390, C4-10 뒤, 판단 자료): 가방이 가득 차며 목표 2가 끝나는 순간 채굴을 한 번 더 눌러 토스트 셋(배너·목표·가득)을 띄우고 `Toasts.Canvas.ToastStack.AbsoluteSize.Y` ÷ 배율과 `Hud.Canvas.DepthChip`의 `AbsolutePosition`을 읽는다. 기대(계산): 스택 180dp, 깊이 칩이 위에서 4dp 덮인다. U6과 PM 질문 2의 판단 자료다.
  - P5(T18M 실폰, CEO): `CurrentCamera.ViewportSize`, `Hud` ScreenGui의 `AbsolutePosition`·`AbsoluteSize`, `GetGuiInset`을 읽어 실제 위·아래·좌우 여백과 캔버스를 적고 750×311 추정과 견준다. 토스트 셋이 쌓일 때 깊이 칩을 덮는지 본다.
  - 점프 숫자(H-06)는 T18 K8-01 실측이라 새 Play가 없다. C4-15 P1·P2가 같은 값을 쓴다.
- **지킬 것**
  - 문서와 코드가 어긋날 위험: §5.5.2·§4.4·§5.8.5·AC-07 글은 C4-09의 규칙을, §5.5.2 의사코드·§6.5-11·§10.5-5는 C4-07의 `WorldToScreenPoint`를 옮긴 것이다(둘 다 반박 검토가 '그대로 구현'으로 판정). E3로 지킨다.
  - 추정을 실측으로 읽을 위험: 750×311(아래 21·좌우 47 가정), 693×327·870×318·683×454, `Fit`·패널 계산값은 추정이고 글마다 실측·추정·계산을 붙였다. P2·P5가 지킨다.
  - 표·마크다운: 고친 표 행에 칸(`|`)을 새로 넣지 않았다(E1의 TBL 점검, 레포 밖 사본에서 칸 수 그대로).
  - 같은 문단: 레벨 디자인 §2.3.2의 336줄 문단은 L10(C4-15)과 L8·L9(C4-18)가 같이 고치고, 겹치던 Z2d는 뺐다. 한 에이전트가 L10 → L8 → L9 차례로 고친다.
  - 버전·변경 기록: 문서마다 한 번(UI 스펙 U19·U20, 레벨 디자인 L1·L17). 
  - 게임·보안 영향 없음: Studio 인스턴스·스크립트·리모트·속성·문구 키·Config·서버 호출 변화 0(C4-S12).

#### 10.x.9 D가 끝날 때

- **numbers에 적을 것**: 맵 `99_validate` 기본 실행 마지막 줄((가)와 (나) 둘), '`BarrierOnly` 위치 규칙' 행 상세, 키오스크 행과 두 광선 행 상세((가)·(나)), snapshot 열두 곳(키트 세 번의 Plaza 값), 맵 지문 전·뒤, E2·E3·E4·E7 값, UI 검증 마지막 줄(F1), F2 전·뒤, C4-16 ①·E1·E2·E4·E5·E7 값, C4-17 (A)·E1·B·E2·E5 값(자연 폭과 배율별 제목 높이), 바꾼 템플릿 속성의 앞·뒤 값(`Lock.Position` (0.5,0,0.4,0) → (0.5,0,0,148), Title `TextSize` 32 → 20·`TextWrapped` false → true·`AutomaticSize` None → Y·`TextTruncate` AtEnd → None), RT-57(내 경로 `Workspace.Zone1.Plaza`·`StarterGui.Shop`·`StarterGui.Toasts`의 스크립트 0, FAIL 0), 문서 확인 둘의 결과.
- **signatures**: 고친 레포 파일 열 개의 '경로 \| 길이 \| 줄바꿈 수 \| crc32'와, Studio에 올린 조각 아홉(맵 넷 + UI 다섯)의 서명이 로컬과 같은지. 코드 파일 여섯은 '기대 값' 표의 값과 같아야 한다.
- **forVerifier**: `ServerStorage.__Stage_D`(조각 열 개: 맵 넷, `chk_c415_e4`, UI 다섯)는 검수가 다시 돌릴 수 있게 남긴다(검수가 지운다). 맵은 공통 도구의 실행기로 `kit_99_validate`(`ARGS = {}`와 `{ snap = true }`)와 `kit_30_plaza`를 다시 돌리면 된다(키트는 다시 돌려도 같은 Plaza 해시다). UI는 F1·F2, C4-16 ①(다시 보내면 `ALREADY {0.5, 0}, {0, 148}`), C4-17 (A)(다시 보내면 `ALREADY`), C4-16 E4·C4-17 B로 본다. 검수가 화면을 볼 때는 카메라 잠금을 잡는다. PM 저장은 검수가 `__Stage_D`를 지운 뒤에만 한다.
- **cleanup**: `__SelfCheck_D`, `Workspace._Preview_D`, 내가 만든 shared 키(`shared.__CamLock`이 내 것이면, `shared.__RT57_D`)를 지우고 남지 않았음을 다시 찾아 적는다. `ReplicatedStorage`·`Workspace`·`ServerStorage` 직계 자식 가운데 내가 바꾼 것은 `Workspace.Zone1` 아래 `Plaza`·`TempPhase1`의 바꿔 끼우기와 `ServerStorage.__Stage_D`뿐이다.
- **playCarry**: 위 행별 '확인 Play로 넘길 것' 전부(C4-15 P1~P6, C4-16 P1~P5, C4-17 P1~P7, C4-18 P1~P5).
- **summary**: '저장 필요: 예(Workspace.Zone1.Plaza, StarterGui.Shop·Toasts 템플릿)'를 적는다.

**PM 몫(이 절에서 고치지 않는다)**

- 계획 4.2 태그 표 287줄(기준 문서가 '계획 3장 태그 표'라 부르는 줄)의 `BarrierOnly` 행 자리 칸에 `Workspace.Zone1.Plaza.Gate`(게이트 탑 막이 `Barrier_Tower` 하나: `Tower_Base` 7 × 7 자리 y 2.3~30.5, 탑 첫 칸에 올라서지 못하게, W4-56)를 더한다. 이월 문서 4.2의 9번 `BarrierOnly` 11 → 12.
- 기준 문서 9.4의 'T18 시작 값'은 T18 때의 기록이라 고치지 않는다. 10장에 4c 뒤 값(맵 지문 BasePart 1,450, `BarrierOnly` 12, Plaza 새 값/133, 맵 `99_validate` 53/0/0/0, 투명 마커·벽 220, UI 점검 PASS 24 / FAIL 1(`ShowDevelopmentGui` true일 때. false면 25 / 0), `ui_tree_dump.txt` 23458 \| 323 \| `088578c5`)과 '9.4의 T18 시작 값은 4c 전 값이다'를 적고, 확인 Play·끝 검수 기대값을 이 값으로 바꾼다.
- 10장 공통 절에 적을 것: ① 고치기 워크플로 D 메모의 'Plaza 밖의 폴더는 건드리지 않는다'는 '손으로 고치지 않는다'로 읽는다(위 머리글). ② 전체 뿌리 RT-57 스캔(완결성 점검)은 `ServerStorage.__Stage_*`·`__SelfCheck_*` 아래 빌드 조각을 세지 않는다(또는 조각이 하나도 없을 때 돈다). `__Stage_D`의 UI 검증 조각(패턴 문자열 `InvokeClient`·`HttpService`·`PivotTo` 등)과 맵 lib(`p.CFrame = cf`)이 서버 범위(`ServerStorage`)라 FAIL로 잡힌다.
- Q-17(키오스크 벽 식의 S 정의)은 확인 Play P1이 통과하면 '승인, 닫음'으로 적는다(기준 문서 1673줄의 기본값). 기준 문서 6장의 '[T19] K8-01 점프 실측이 8.8이 아니면 다시 계산한다'는 '다시 계산할 곳 없음(못 오르게 막는 계산은 8.8이 안전 쪽, 오를 수 있어야 하는 높이는 제자리 7.3보다 낮게)'으로 닫는다.
- 이월 문서 3장 기대 문장(K3-01 12~14 빈 구간 → W4-54 새 기대, K7-01 750×333·693×351 → 843×332 실측·750×311 추정, K7-11 `Fit` → 0.9875·0.92·0.97, K8-01 → 제자리 7.3·연속 첫 8.7, K8-03 'HRP 최고 약 10~11' → 발 최고 10.14, K8-04 '6줄'·374·344 → PC 5줄, 316·239·약 311·234)과 기준 문서 9.4 K7-07의 PC 1080p 기대 (640, 432) → 위 여백 58이면 (640, 408.8). T18M 점검표에 '캔버스 크기와 위·아래·좌우 여백, 토스트 셋이 쌓일 때 깊이 칩'(W4-49)을 넣는다.

**PM에게 물을 것** (권고 쪽으로 이 절을 썼다)

1. 가방 가득 배너 제목도 32 → 20이 된다(같은 `ToastBanner` 템플릿). (A, 권고) 받아들인다: 템플릿만 고치고 dev 변경 0, 20은 `Theme`의 Title이며 확인 Play와 T18M에서 CEO가 본다. (B) 가방 가득은 32로 두고 부제 없는 배너만 작게 한다: `ToastController._build`의 부제 없음 가지에서 글자 크기를 바꾸는 dev 변경이 필요한데 `ToastController`는 4c 어느 작업 범위에도 없어 다음 묶음으로 간다. (C) 끝 검수 VT18이 권한 안: 템플릿은 그대로 두고 문구를 `toast.soon_zone.title`·`.sub`로 나눈다. 새 문자열 키 둘과 `Strings.Hud`의 키 수 계약(48개)이 바뀌어 dev와 계약 변경이 필요하다.
2. 실폰 추정 캔버스 750×311(위 58, 아래 21·좌우 47 가정)은 설계 최소 높이 320보다 낮고, `build/ui/99_validate` 9절과 같은 식이면 ToastStack(160 가정)이 깊이 칩을 5dp 덮는다(그 검사 기준 FAIL). 실제로 목표 토스트가 섞여 셋이 쌓이면 스택이 180~200이 되어 843×332에서도 4dp, 750×311에서는 칩 전체를 2초 남짓 덮는다(누르는 요소가 아니라 입력은 막지 않는다). (A, 권고) 4c는 문서만 고치고(U6) `99_validate` 캔버스 목록·설계 최소·ToastStack 160 가정은 T18M 실폰에서 여백과 토스트 셋을 본 뒤 정한다. (B) 4c에서 `99_validate` 캔버스 목록에 843×332·750×311을 더하고 겹침 판정을 바꾼다(UI 빌드·검증 변경이라 범위가 넓어진다). (C) `UIScaler`가 안전 영역 높이로 배율을 정하게 한다(dev, 모든 화면 배율이 바뀐다).
3. W4-66 '문서'와 끝 검수(VT18)가 짚은 디자인 문서 가운데 이 절에 넣지 않은 것: ① UI 스펙 §3.7(W4-44 깨지는 소리. '에셋 ID는 Sfx 표 한 곳' 문장과 `break`·`break_one` 행) ② UI 스펙 §5.3.5(W4-48 가판 앞 힌트의 '언제' 문장) ③ VDOC-4(UI 스펙 낡은 문장 일곱 곳. 목록은 4a 검수 보고에 있었고 레포에서 찾지 못했다) ④ `zone1-level-design-z5.md` 6장 2번('`Gate/Tower_Base` 윗면 2.3 + 8.8'은 값은 맞지만 받침이 덮여 `PillarW_Base`로)과 4번('디딤돌로 걸어 오르기', W4-42. 이 파일은 D가 맡은 경로 밖이다). ①②는 같은 시간에 도는 작업 CA(C4-03, C4-04·C4-05)의 결과에 따라 글이 정해지고(C4-03은 확인 절차에 못 미치면 멈춘다), ③④는 지금 글을 정할 자료나 권한이 없다. (A, 권고) 4c가 끝난 뒤 PM이 CA 결과를 보고 ①②를 같은 v0.2.2 행에 더하거나(문장 제안: ① 444줄 끝에 '예외 하나: 깨지는 소리 `break`·`break_one`은 크리에이터 스토어 에셋 하나(`rbxassetid://9118587493`, 약 1.2초)를 쓰고 그 주소는 `MiningFeedback`의 지역 상수 한 곳에만 둔다. 못 불러오면 타격음 파일을 낮게 낸다(W4-44·W4-50).' 457줄 비고 끝에 '. 크기 `break` 0.3·`break_one` 0.45 이하(4c)'. ② 766줄 '언제'에 '터치 힌트는 ActionButton이 채굴일 때만 보인다(W4-48)'와 CA가 정한 창·횟수 규칙), ③④는 T19 전 문서 묶음에서 한다. (B) ①②도 T19 전 문서 묶음으로 미룬다.
