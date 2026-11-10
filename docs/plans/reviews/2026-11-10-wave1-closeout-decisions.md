# 웨이브 1 마무리 결정 (2026-11-10, PM)

웨이브 1 마무리 워크플로(`smt-wave1-finish`)의 기준 문서다. CEO가 계획 질문을 PM에 맡긴 범위(2026-11-10 '알아서 최적화로 진행해') 안에서 PM이 정했다. 웨이브 1 마무리 범위에서는 이 문서가 계획보다 앞선다. 마지막 단계에서 PM 기록 담당이 이 결정을 계획(`docs/plans/phase1-plan.md`)·작업 JSON·GAME_DESIGN에 옮긴다.

## 0. 사고 기록: 15:31 Studio 멈춤

- **무슨 일:** 15:31:51 T04 1회차 수정 에이전트가 `execute_luau`로 TestLog 쓰기 시험(testlogwrite)을 돌렸다. 시험은 `deps.wait`를 양보하지 않는 가짜로, `deps.clock`을 멈춘 가짜(`waitJump = 0`)로 바꿨다. 그 상태에서 가짜 `SetAsync`가 진짜 `task.wait(0.15)`로 양보했다. `TestLog.waitIdle`의 `while pendingCount > 0 and osClock() < deadline do pause(0.1) end`가 끝나지 않았다. 양보한 쓰기 코루틴은 Luau 스레드가 한 번도 양보하지 않아 다시 돌지 못했고, 가짜 시계는 움직이지 않았다.
- **증상:** Studio 창은 Windows에서 '응답함'이었고 CPU 코어 하나가 100%였다. 그러나 리본, 탐색기, 속성, 뷰포트가 하얗게 비었다. 모든 MCP 호출(`get_studio_state` 포함)이 5분 뒤 `Request timeout`으로 끝났다.
- **복구:** PM이 워크플로를 멈췄다. CEO가 작업 관리자로 Studio를 강제 종료하고 다시 열었다. 플레이스는 **15:29:32 저장본**(Open Cloud `updateTime`)으로 열렸다. 스크립트 58개는 미러와 바이트 단위로 같았다(길이·줄바꿈 수·crc32). 공유 폴더 골격은 20/20이고, Zone1 속성·태그와 스트리밍 값도 그대로였다. 남은 임시 인스턴스는 `ServerStorage.__SelfCheck_T04` 하나다. 잃은 것은 15:29~15:31 사이 T04 샌드박스 시험과 런타임 값(`shared.__t04h` 등)뿐이다.
- **새 실측:**
  1. `StarterGui.ShowDevelopmentGui`는 플레이스에 저장되지 않는다. 다시 열면 `true`로 돌아온다. PM이 Studio를 열 때마다 `false`로 쓴다.
  2. `ScriptContext:SetTimeout(2)`는 호출은 되지만, MCP `execute_luau`로 실행한 코드에는 듣지 않는다. 6초짜리 반복이 끝까지 돌았다. 지금은 60으로 되돌려 두었다.
  3. 멈춘 Luau 반복을 끊을 방법은 Studio 강제 종료뿐이다. Studio 자동 복구 파일은 이 PC에 남지 않았다.
- **중간 백업 커밋:** dev `9129fff`, design `e564dd3`, security `4a1e2c4`(모두 푸시함). hq는 `16376c7`.

## 1. 새 공통 규칙: 8장 '모든 작업 공통'에 (9)로 넣는다

(9) **Studio를 멈추게 하지 않는다.** `execute_luau`가 끝나지 않으면 Studio를 강제 종료해야 하고, 저장하지 않은 작업이 모두 사라진다.

- (a) `execute_luau` 안의 모든 반복(`while`·`repeat`·대기 반복)에는 **실제 시간 상한**을 둔다. 주입한 가짜 시계와 별개로 `os.clock()` 기준이고, 기본 5초, 길어도 20초다. 상한에 걸리면 `error("watchdog: <이름>")`로 끝낸다. 시험 대상 모듈의 반복도 같다. 가짜 deps로 모듈 반복을 돌릴 때는 가짜 wait 안에서 실제 시간 상한을 검사해 오류를 던진다.
- (b) 가짜 `wait`는 가짜 시계를 반드시 앞으로 움직인다(`clock += s`, 0이면 최소 0.01). '시간이 흐르지 않는' 경우를 시험할 때는 반복 횟수 상한(예: 1,000번)을 함께 둔다.
- (c) 양보하지 않는 가짜 wait와 **실제로 양보하는 코드**(`task.wait`·`task.delay`·`:Wait()`·DataStore·HTTP·`WaitForChild`)를 한 시험에 섞지 않는다. 양보해야 하는 경로는 `deps.wait = task.wait`처럼 진짜로 양보하는 deps와 짧은 실제 시간 상한으로 시험한다.
- (d) `execute_luau` 한 번은 길어도 30초 안에 끝나게 나눈다. 많이 만들 때는 묶음마다 `task.wait()`를 둔다. `ScriptContext` 시간 제한은 MCP 실행 코드에 듣지 않는다. 그래서 안전망은 (a)~(c)뿐이다.
- (e) 돌려주는 문자열은 유효한 UTF-8이어야 한다. 바이트 단위 `string.sub`로 한글을 자르지 않는다. 글자 경계에서 자르거나 `utf8.len`으로 확인한다. 잘못된 UTF-8을 돌려주면 `execute_luau`가 응답하지 않는다(T07 검수 실측). 큰 결과는 요약 수와 앞부분만 돌려준다.
- (f) 새 시험 코드는 먼저 작은 입력과 짧은 상한으로 한 번 돌려 본다.
- (g) `Request timeout`이 나면 같은 코드를 다시 보내지 않는다. 먼저 `get_studio_state` 한 번으로 Studio가 살아 있는지 본다. 그것도 시간 초과면 Studio에 더 보내지 말고 `status: "blocked"`로 바로 보고한다(사유: Studio 무응답, 마지막 코드 요약). 강제 종료와 복구는 PM과 CEO가 한다.

## 2. 지금 상태

- **Studio:** '심플 마이너 타이쿤'(placeId 95514498463321). 다시 열어서 id가 바뀌었으니 `list_roblox_studios`로 다시 받는다. Edit 모드다. PM이 `ShowDevelopmentGui = false`를 다시 썼다.
- **검수 결과:**
  - T01·T02·T03·T05: 1회차 통과.
  - T06: 2회차 통과.
  - T04·T07: 1회차 불합격. 고치던 1회차 수정은 Studio가 멈추며 끝났다.
- **지난 결과 원본:** `C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/wave1_results_by_label.json`. 키는 라벨이고 값은 그 에이전트의 결과 JSON이다.
  - 작업 보고: `build:T01`~`build:T07`, `fix:T06#1`
  - 검수: `verify:T01#1`~`verify:T07#1`, `verify:T06#2`
  - 이 파일은 PM 세션의 임시 폴더라 커밋하지 않는다. 보안 세부가 있으니 다른 곳에 옮기지 않는다.
- **다른 부서 문서를 읽는 커밋:** dev `9129fff`, design `e564dd3`, security `4a1e2c4`, hq `16376c7`(`git -C <레포> show <커밋>:<경로>`). 같은 마무리 실행에서 T05·T06·T07이 자기 문서를 고치는 중이다.
- **이번에 함께 도는 작업:** T04 고치기, T07 고치기, T01·T02·T03·T05·T06 마무리. 모두 같은 Studio를 쓰니 자기 경로만 고친다. 스크린샷과 Play는 아무도 하지 않는다.
- **RT-57 점검(8장 (7)):** T07 스캐너(`departments/security/requirements/rt57-patterns.md`, security `4a1e2c4` 본)를 쓴다. 단 T07이 `clip()`을 고치기 전이므로, 각자 쓰는 사본에서 `clip()`을 글자 경계 자르기로 바꾸고, 결과를 돌려주기 전에 `utf8.len`으로 확인한다(규칙 (9)(e)).

## 3. 작업별 결정

### T01 마무리 (개발팀)

| ID | 결정 |
|---|---|
| W1-01 | 기본 9단계 `save_portal`의 `after = { kind = "portal" }`는 **그대로 둔다**. 14단계 사다리 `save_400`과 같은 규칙이다. 코드는 고치지 않는다. PM이 6.1 표 9번 행과 A-T14에 적는다. |
| W1-02 | dev `README.md`의 tools 행은 그대로 둔다. |
| W1-03 | `ConfigCheck.validate`·`assertValid`의 세 번째 선택 인자 `options({ requireProductIds })`를 승인한다(4.4에 기록). |
| W1-04 | `Strings.has`는 'ko와 en 모두 있을 때만 true'로 확정한다(4.8에 기록). |
| W1-05 | `Server.Tables.Play` 서버 전용 상한(config-notes 9.4 표)은 임시 확정값이다. 바꾸려면 T12·T13이 PM 승인을 받는다(4.6에 기록). |
| W1-06 | ConfigCheck에 `pct`를 복사하지 않은 것을 승인한다. |
| W1-07 | `departments/dev/docs/config-notes.md` 9.6의 선행 조건 번호를 **SB-P2-05**만 남기고 PR-07을 지운다. PR-07은 SpawnKey 항목이다. PM이 A-T01 문구도 고친다. |
| W1-08 | 집계 모듈의 `--!strict`는 유지한다. 스크립트 분석 확인은 CEO 선택 요청으로 모은다. |
| W1-09 | `Strings.Core`에 키 12개를 ko·en으로 더한다. ① `loading.brand` = '심플 마이너 타이쿤' / 'Simple Miner Tycoon'(UI 스펙 1695행) ② 월드 간판 11개는 design `build/README.md` '간판 문구와 StringKey' 표의 한국어와 영어 제안을 그대로 쓴다. `world.portal2.progress`의 숫자(400 코인, 총 Lv 10)가 Config에 있으면 4.8 자리표시 형식으로 쓰고 값은 채우는 쪽이 Config에서 넣게 한다. 없으면 문구 그대로 둔다(보고에 어느 쪽인지 적는다). 두 줄은 `\n` 하나로 잇는다. Studio Source와 미러를 함께 고치고, 서명을 대조하고, BootCheck·ConfigCheck의 Strings 검사가 통과하는지 확인한다. |
| W1-10 | 문서 위생(브리프상 T01이 '대체됨' 한 줄을 넣는 파일): `departments/dev/docs/architecture-A.md`에 실제 UserId와 같은 숫자가 4곳(649행, 2268~2270행 근처) 있다. 모두 자리표시 `<uid>`로 바꾼다. 숫자는 보고·로그에 쓰지 않는다. git 이력은 고치지 않는다(비공개 레포, 기록만). 같은 파일과 `config-notes.md` 8.3 등에 남은 옛 경로 `Server/Core/SecurityConfig`·`Server.Core.SecurityConfig`를 `ServerScriptService.Server.Security.SecurityConfig`로 고친다. 고친 위치는 보고에 적는다. |

### T02 마무리 (개발팀)

| ID | 결정 |
|---|---|
| W1-11 | verify:T02#1 minor ①을 고친다. 핸들러 오류 출력은 오류 문자열의 crc32를 써서 키 '이름\|해시'로 300초에 1번만 낸다. 카운트는 지금처럼 매번 올린다. SecLog의 `HANDLER_ERROR` 억제도 키 (sig, d)와 창 300초로 바꾼다. `d`에는 '이름 h=<해시>'만 넣는다(원문 금지). |
| W1-12 | minor ②: `LOG_DROP` 합계를 버린 줄마다 올린다. 자체 점검 B11에 사례를 더한다. |
| W1-13 | minor ③: `UNREGISTERED_REMOTE`의 상세에서 Players 아래 경로의 사용자 이름을 UserId로 바꾼다(`Players.<uid>.…`). 그 밖에는 ClassName·최상위 컨테이너·`inst.Name`만 남긴다. 감사 1회가 끝나면 'found=<수> first=<경로>' 요약 1줄을 남긴다. 자체 점검 사례를 더한다. |
| W1-14 | minor ④: `PlayArea`·`MovementGuard`의 이름 글자를 `Server.Core.ServerNames`와 `Shared.Names` 상수로 바꾼다. 모듈이 없을 때만 지금 글자로 돌아가는 폴백을 둔다. |
| W1-15 | 공개 API 3개(`Enforcement.mode()`, `RemoteGuard.hasProfile(player)`, `Enforcement.init`의 `deps.kick`)를 승인한다(4.4에 기록). |
| W1-16 | 질문 답: rate 행이 없는 `bindEvent`·`bindFunction`이 오류를 던지는 동작(실패 시 닫힘)을 유지한다. 표에 class가 없는 시스템 신호 7개(soft, 가중치 0, 쿨다운 5초, system 범주)를 승인한다. `WOULD_ACT`는 '후보 1건 = 1'로 센다. 새 신호 이름 4개(`MOVE_REVERT`·`ACT_KICK`·`UNKNOWN_SIGNAL`·`LOG_DROP`)와 `[SEC][SUM]` 형식을 승인하고, 4.6과 T07·T20 로그 규칙에 기록한다. PromptGuard 거절과 신호 대응, 참가 유예 5초·부활 유예 3초(둘 중 큰 쪽)도 승인한다. |
| W1-17 | RT-34 잔여 위험: 예산이 가득 찬 상태의 30스터드 순간이동은 흡수된다. 이를 알려진 잔여 위험(PR-04 정체 허용의 대가)으로 레드팀 계획과 위협 모델에 적는다(T07 고치기에서 반영). |
| W1-18 | 옛 SecurityConfig 경로가 남은 dev 문서는 T01 마무리가 고친다(W1-10). |

### T03 마무리 (개발팀)

| ID | 결정 |
|---|---|
| W1-20 | 4장에 없는 공개 이름을 승인한다: `DataService.qaStore`·`qaSuppressKick`·`qaReload`, Edit 점검용 `_deps`·`_decideMode`·`_liveStoreName`·`_takeoverSeconds`, `Sanitizer.run(data, cfg?, limits?)`, `Sanitizer.sizeOf`·`LIMITS`·`SIZE_ALERT_BYTES`, Mock 스토어 `SMT_Profiles_Mock`, Quarantine 구간 `OreCounts`. 4.4·4.5·4.6에 기록한다. 코드는 고치지 않는다. |
| W1-21 | `Server/Tables/Data.luau` 11줄의 PROBE_STORE 주석을 '예약(미사용). Dev 접근은 DataService가 ProfileStore.DataStoreState로 판정(T07 검토 6장 2)'으로 고친다. Studio Source와 미러를 함께 고치고 서명을 대조한다. PM이 4.6 문장도 같은 뜻으로 고친다. |
| W1-22 | 보고의 RT-57 행을 T07 스캐너 전체 규칙 결과로 다시 낸다. [목록] 4줄(DataService 177·278·280·388)에 사유를 적는다. 사유는 verify:T03#1 minor ③을 따른다. |
| W1-23 | 질문 답: 킥이 겹치는 문제는 둘 다 둔다(무해, 단독 점검 가능). `Tutorial.Rewarded` 정리 규칙은 승인한다. Z4·Z5a가 상자·장소 id를 바꾸면 새니타이저도 같이 고친다는 점을 A-Z4·A-Z5a에 적는다(PM). |

### T04 고치기 (개발팀)

| ID | 결정 |
|---|---|
| W1-30 | 이번 회차는 **지금 파일과 Studio**에서 시작한다. 지난 수정 시도가 14:41~14:44에 고친 파일은 `Main.server`, `PlayerService`, `Services`, `BootCheck`, `Client/Main.client`, `TestLog`, `Log`다(Studio와 같음). verify:T04#1 problems 9건이 각각 고쳐졌는지 하나씩 확인하고 남은 것을 고친다. |
| W1-31 | 광선 격자는 T05 정의(`lib/00_common` rayGrid: 최소 모서리부터 2스터드마다, 양 끝 가장자리 포함)로 통일한다. |
| W1-32 | TestLog 키 날짜가 UTC라는 점을 머리 주석과 보고에 적는다. PM이 9.4에 '수집은 `R<n>/` 접두사로 읽는다(날짜는 UTC)'를 적는다. |
| W1-33 | 질문 답: `NodeService.stats(uid)`의 모양은 T04 제안대로 A-T12에 적는다(PM). SessionMetrics·TestLog 호출 규칙은 T04가 정한 대로 A-T11~T14와 4.4에 적는다(PM). 더한 공개 이름은 4.4 동결 때 기록한다. 최종 보고에 빠짐없이 모두 적는다(verify가 지적한 `TestLog.isEnabled`·`approxSize`, `BootCheck.diffNames`·`canQueryViolations`·`rayGrid`·`compareStart`·`objectiveRow` 포함). 행동 선택 (1)~(4)는 모두 승인한다. architecture-A의 UserId는 T01 마무리가 처리한다. |
| W1-34 | Baseplate는 계획(2장 맵 루트, 4.4 MapRoots)대로 mapRoots에 둔다. 안전 바닥 역할이다. 지면 구멍은 T05 `99_validate`가 Baseplate를 빼고 본다(W1-58). BootCheck는 그대로 둔다. |
| W1-35 | TestLog 쓰기·대기 시험은 새 규칙 (9)대로 다시 짠다. 가짜 wait는 시계를 앞으로 움직인다. 진짜 양보하는 쓰기는 `deps.wait = task.wait`와 실제 시간 상한으로 시험한다. 권고: `TestLog.waitIdle`에 반복 횟수 상한(예: `math.ceil(timeout / 0.1) * 2 + 10`)을 더해 deps가 잘못돼도 끝나게 한다. 운영 동작은 바뀌지 않는다. |
| W1-36 | `ServerStorage.__SelfCheck_T04`에 지난 회차 사본(Core3·Core5·Core6 등)이 남아 있다. 지우고 새로 만들고, 끝나면 지운다. |

### T05 마무리 (디자인팀)

| ID | 결정 |
|---|---|
| W1-50 | verify:T05#1 minor ①: 태그 개수를 'Workspace 안 0'(`countTag(tag, workspace)`)과 'ZoneData 안 1/3/1/4/4'로 나눠 센다. Merchant·Portal·ZoneArrival·ShopStall도 `countTag(tag, workspace)`로 센다. |
| W1-51 | minor ②: Highlight 기대 개수를 스위치에서 계산한다(`1 + (BUILD_SHOP_STALL and 1 or 0)`). |
| W1-52 | minor ③: `assertNoExternalAssets`·`assertContract`는 root가 nil이면 SKIP을 돌려준다. 주석과 README 표에도 적는다. |
| W1-53 | minor ④: `tagExempt`를 Merchant 태그 Model과 이름이 Keeper인 NPC Model(또는 `opts.exempt`)로 좁힌다. `assertNoExternalAssets`는 모든 대상에서 TextureId·Texture·Image·MeshId·SoundId를 pcall로 읽어 'rbxassetid'를 찾는다. |
| W1-54 | minor ⑤: 문서 §6.4의 '템플릿'·'Tool' 검사를 `99_validate`에 넣는다. 폴더(`ServerStorage.Assets.Ores`·`ReplicatedStorage.Assets.Pickaxes`)가 없으면 SKIP이다. T08·T09가 그대로 쓸 수 있게 한다. |
| W1-55 | minor ⑥: `30_plaza`의 SpawnLocation `TopSurface`·`BottomSurface` 두 줄을 지운다. Studio의 지금 값은 읽어서 보고만 한다. |
| W1-56 | minor ⑦: 예산 검사 이름을 'Zone1 정적 렌더 합계'로 바꾼다. 목표 1,300(넘으면 WARN)과 한도 1,800(넘으면 FAIL)을 따로 출력한다. 이 키트 몫은 INFO로 적는다. |
| W1-57 | minor ⑧: 보고에 '간판·문구·StringKey 표'(11행)를 그대로 붙인다. |
| W1-58 | Baseplate 결정(W1-34)에 맞춘다. `99_validate`의 지면 광선 격자가 Baseplate를 빼고 Zone1의 걷는 면(Ground·Plaza 등)만 맞히는지 확인하고, 아니면 그렇게 바꾼다. 그래야 지면 구멍을 잡는다. 지금 맵에서 결과를 보고한다. |
| W1-59 | 질문 답: 소켓 속성 해석, 레벨 디자인과 다르게 정한 것(v0.2), `RESERVE_E07_E10` 복원 경로 46개, 포탈 2 Progress 한 라벨 두 줄을 모두 승인한다. 월드 간판 키 11개는 T01 마무리가 `Strings.Core`에 넣는다(W1-09). 간판을 Strings로 채우는 일은 T16에 넣는다(PM, A-T16). 레벨 디자인 §4(곡괭이 Tool) 정리는 A-T08에 넣는다(PM). |
| W1-5A | 고친 뒤 `99_validate`를 Studio에서 다시 돌려 `RESULT`를 보고한다. 키트는 다시 돌리지 않는다(Studio 맵은 바꾸지 않는다). `snap` 해시가 검수 당시와 같은지 확인한다. |

### T06 마무리 (디자인팀)

| ID | 결정 |
|---|---|
| W1-60 | 스펙 5.5.2: verify:T06#2 minor ①의 ①②를 그대로 고친다. ③ 비콘 '언제' 칸은 '상인·포탈처럼'으로 바꾼다(node 단계는 비콘 없음). |
| W1-61 | 스펙 3.10(485줄)과 6.5-14(1393줄)의 회전 문장을 minor ②의 문장으로 바꾼다. 보고의 T10 이월 4번 문구도 고친다. |
| W1-62 | 상점 카드 잘림(minor ③)은 **고친다**. 원칙은 두 가지다. ① 카드 높이와 5.7.3 Face 안 좌표는 될 수 있으면 바꾸지 않는다. ② 스펙의 캔버스(680x320·693x351 포함)에서 Halo, 외곽선, NextRibbon, Next 강조가 하나도 잘리지 않는다. 방법은 디자인팀이 고른다(Halo를 카드 경계 안으로, NextRibbon을 카드 안으로, Next 강조를 스크롤러 안에 들어오는 방식으로 바꾸기, CardScroller 위아래 패딩 늘리기 등). 고른 방법과 이유를 보고한다. `40_shop.luau`, 스펙 5.7.2~5.7.4, `ui_tree_dump.txt`를 같이 고친다. Shop을 다시 빌드하고 덤프를 두 번 비교한다. 잘리지 않는다는 것은 수치(경계 계산)로 보인다. |
| W1-63 | 스펙 8장(§8.7): T01 `Strings.Core`에 있는 실제 문구로 맞춘다. `kick.generic`(ko·en), `goal.skip`(ko·en), `loading.slow`(ko는 계획 4.10 문구, en은 T01 문구)다. 계획과 다른 `kick.load_failed`·`kick.session_locked` 행은 지운다(킥은 `kick.generic` 하나). 문구는 Studio `ReplicatedStorage.Shared.Strings.Core`(또는 dev `9129fff` 미러)에서 그대로 옮긴다. |
| W1-64 | 질문 답: ① `point`의 쓰임은 '서버가 계산한 GuideTarget 한 점'이다. 1주 차 기본 9단계와 Z1 14단계는 쓰지 않는다(W1-60). ② T17 프롬프트 두 줄과 카드 속성 이름 5개(HeightCollapsed 등)를 승인한다. PM이 A-T17과 4.4에 적는다. ③ MockBadge 문구 '저장 안 됨' / 'Not saved'를 승인한다. T16이 `hud.mock`를 정의한다(PM, A-T16). ④ 새 키 담당: `loading.brand`는 지금 T01 마무리, `mine.too_heavy`는 T15, `guide.portal`·`hud.depth.mid`는 T16, `obj.buy_bag2`·`obj.buy_pick2`·`obj.buy_bag3`는 T17이다(PM, 각 브리프). ⑤ 덤프 경로(Face 안)와 템플릿 `Visible = false`는 A-T15~T17에 적는다(PM). ⑥ ToastStack이 3~5dp 겹치는 것은 그대로 받아들인다. ⑦ UI 스크린샷은 웨이브 2 T09의 스크린샷 차례에 찍는다. ShowDevelopmentGui를 잠깐 켜서 HUD·상점·설정을 한 번씩 찍고 다시 끈다(PM, A-T09). ⑧ Theme 세부 구조를 승인한다(4.4 기록). |

### T07 고치기 (정보보안팀)

| ID | 결정 |
|---|---|
| W1-40 | 지난 수정 시도(15:26~15:31)는 `scratchpad/t07r1`에서 스캐너를 고치다 Studio 멈춤으로 끝났다. 레포 파일은 바뀌지 않았다(마지막 변경 14:34). 그 폴더는 참고만 하고 레포 파일을 기준으로 고친다. |
| W1-41 | verify:T07#1 problems 8건(major 1, minor 7)을 모두 고친다. 스캐너 실제 뿌리 스모크는 결과를 요약 수와 앞 20줄만 돌려주고, 돌려주기 전에 `utf8.len`으로 확인한다(규칙 (9)(e)). |
| W1-42 | RT-54(a): `ServerStorage` 속성 `QA_FORCE_LIVE`를 잠깐 켜는 예외를 허용한다. 조건은 PM 승인 기록, 시험 직후 원복, 원복 확인(속성 없음)이다. 레드팀 계획 §1.2-2 예외 문구를 이 조건으로 맞춘다. |
| W1-43 | RT-91: 정직한 신호는 실제 행동으로 만든다(한 프레임 MineStop 15회, 먼 곳에서 Sell, freeze+jump). `setStrikes` 확장안은 V-91에서 지운다(계약 변경 없음). |
| W1-44 | 패키지 전제·게이트 열(§6.8)은 제안대로 확정한다. Q1 결정은 Z1~Z5 1주 차, Z6~Z9 2주 차다. 그래서 2주 차 패키지에 기대는 케이스와 부분(RT-107의 StarterPet 등)은 1주 차 게이트에서 'N/A(2주 차 재시험)'로 적는다. 웨이브 3 전에 하려던 RT-103~108 전제 열 정리를 이것으로 끝낸다. |
| W1-45 | RT-103 판정 방식(플레이 중 HoldDuration=0 모사 + T02 PromptGuard 순수 함수 시험 인용)을 승인한다. |
| W1-46 | T02 결정을 레드팀 로그 읽기 규칙에 넣는다. `WOULD_ACT`는 후보 1건 = 1이다. 새 신호 이름 4개와 `[SEC][SUM]` 형식을 넣는다. RT-34 잔여 위험(W1-17)을 레드팀 계획과 위협 모델에 적는다. T02 마무리의 출력 한도(핸들러 오류 300초, `LOG_DROP` 합계, `UNREGISTERED_REMOTE` 경로의 uid 치환)를 기대값에 반영한다. |
| W1-47 | 웨이브 1 끝에 개발팀에 공유할 스캐너는 고친 판이다. RT-57 패턴 파일 머리에 판과 날짜를 적는다. |

## 4. PM 기록 담당이 옮길 곳 (계약 동결)

워크플로 마지막 단계에서 한 에이전트가 hq 문서만 고친다. 부서 레포와 Studio는 건드리지 않는다.

1. **계획 14.5 '웨이브 1 마무리와 계약 동결 (2026-11-10)'** 절을 새로 만든다. 내용은 세 가지다.
   - 사고 기록 요약(0장).
   - 결정 표(W1-xx, 결정, 반영 위치).
   - 동결 선언: 4장 계약은 이 절의 추가분을 포함해 동결한다. 이후 변경은 PM 승인을 받는다.
2. **8장 공통 (9)**: 1장 규칙을 문장 그대로 넣는다.
3. **4.4 모듈 API**: 최종 보고들의 '더한 이름'을 모듈별로 적는다(T01 W1-03, T02 W1-15, T03 W1-20, T04 W1-33 최종 목록, T06 카드 속성과 Theme 구조). 이름과 한 줄 설명만 적는다.
4. **4.5·4.6·4.8·6.1·9.4** 반영 대상:
   - 4.5·4.6: Quarantine `OreCounts`, Mock 스토어 이름, PROBE_STORE 문장(W1-21), 시스템 신호 class, 새 신호 이름과 SUM 형식, Tables.Play 상한 임시값(W1-05).
   - 4.8: `Strings.has` 의미, `Strings.Core` 추가 키 12개.
   - 6.1: 9번 행 `after`.
   - 9.4: 수집 접두사와 UTC.
5. **부록 A 브리프와 작업 JSON** (같은 내용을 둘 다에):
   - A-T01: PR-07 → SB-P2-05, `Strings.Core` 목록.
   - A-T08: 레벨 디자인 §4 곡괭이 Tool 정리.
   - A-T09: UI 스크린샷 순서, `99_validate` 예산 목표 1,300/한도 1,800, 템플릿·Tool SKIP 검사.
   - A-T11~T14: SessionMetrics·TestLog 호출 규칙.
   - A-T12: `NodeService.stats` 모양.
   - A-T14: save_portal `after`.
   - A-T15: `mine.too_heavy`, Face 경로.
   - A-T16: `hud.mock`, `guide.portal`, `hud.depth.mid`, StringKey 라벨 채우기(월드 간판과 `loading.brand`. 스트리밍으로 늦게 오는 간판은 DescendantAdded로), Face 경로.
   - A-T17: 카드 속성, 탭 LayoutOrder, `obj.buy_*`, Face 경로.
   - A-T20: W1-17·W1-42~W1-46.
   - A-Z4·A-Z5a: W1-23.
6. **실측 기록**: `docs/plans/reviews/2026-11-10-wave1-probes.md` 표에 새 실측 2줄을 더한다(`ShowDevelopmentGui`는 저장 안 됨, `SetTimeout`은 MCP 실행 코드에 듣지 않음).
7. **GAME_DESIGN 변경 기록**: 날짜 2026-11-10으로 짧게 적는다(사고와 새 규칙, 웨이브 1 마무리 결정 요약, 계약 동결).
8. 질문(`questionsForPM`) 가운데 이 문서에 답이 없는 것은 14.5 표에 'PM 답 대기'로 남기고 보고한다.

## 5. CEO에게 모아 전할 것

PM이 웨이브 1 끝에 한 번에 안내한다. 에이전트는 `ceoRequests`에 적기만 한다.

1. Studio 저장(Ctrl+S).
2. Q13 설정 5개.
3. (선택) 스크립트 분석 창 확인.
4. (조건부) 네트워크 지연 모사.
5. (D8) 두 기기 수동 시험 RT-48·49·92.
