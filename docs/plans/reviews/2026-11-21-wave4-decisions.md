# 웨이브 4 기준 문서: 사전 점검 결과와 PM 결정 (2026-11-21)

웨이브 4(4a 고치기 → T18 코어 통합 플레이테스트 → 고치기 묶음 → 검수 Play)의 기준 문서다. 4a와 T18의 에이전트는 이 문서를 먼저 읽는다.

- 만든 방법: 웨이브 4 사전 점검(`ops/workflows/smt-wave4-preflight.js`, run ID `wf_745ca228-f88`, 2026-11-21 16:34~17:14, 에이전트 6개)의 결과에 PM이 결정을 붙였다. 사전 점검은 blocker 0, major 13, minor 48을 냈고 여섯 에이전트 모두 '제안을 넣으면 시작해도 된다'고 보고했다. 결과 원본은 PM 세션 임시 폴더에 있고 커밋하지 않는다(보안 세부가 있다).
- 출발점: 웨이브 3 이월 문서 `docs/plans/reviews/2026-11-15-wave3-carry.md`(2장 남은 minor, 3장 T18 점검표 99항목, 4장 QA 표와 기대값).
- 우선순위: **이 문서 1장(PM 결정) > 이 문서 4장(정보보안 조건) > 이 문서 2장·3장 > 이월 문서 1장 > 웨이브 3 결정 문서 1장 > 그 나머지 > 계획.** 2장·3장의 문장은 사전 점검 에이전트의 글을 옮긴 것이라 1장과 다른 곳이 남아 있을 수 있다. 다르면 1장을 따르고, 그래도 정할 수 없으면 고치지 말고 `questionsForPM`에 적는다.
- 커밋(웨이브 4 시작): dev `7b75fee`, design `f523aac`, security `bf61ef5`(사전 점검에서 정보보안팀이 고친 문서 포함). 스크립트 요약 `count=98 digest=59519009 bytes=7691`.

## 1. PM 결정 (2026-11-21, CEO 위임)

CEO는 11-21 16:30에 "이어서 진행해", 16:5x에 "오늘 계속 작업해", 이어서 "외출하고 오면 늦으면 10시인데 그때까지 알아서 작업해"라고 했다. 아래는 PM이 위임받아 정한 것이다(CEO가 뒤집을 수 있다).

### 1.1 일정과 진행 방식

- **W4-01 일정 6일 밀림.** 11-16~11-20에 작업이 없었다. 계획 8.1의 규칙('늦으면 같은 일수만큼 밀린다', W1-91과 같은 방식)대로 D4부터 6일 민다.
  - 11-21(토) 저녁: 사전 점검, PM 결정, 4a 고치기, T18 가운데 되는 데까지.
  - D4 = 11-22(일): T18 → 고치기 묶음 → 검수 Play. D5 = 11-23(월): T18M과 웨이브 5. D6 = 11-24(화): T19. D7 = 11-25(수): T20. D8 = 11-26(목): T21 사전 점검과 테스트 게시. **D9 = 11-27(금): 15분 테스트**(여유 11-28~29).
  - 15분 테스트 날짜는 테스터가 걸려 있어 CEO가 정한다. PM 권고는 11-28(토)이다(처음 하는 계정 5명을 평일 낮에 모으기 어렵고, 11-27이 비면 T20F·T20R 한 바퀴를 받는 여유 하루가 생긴다). CEO가 정하기 전까지 문서에는 11-27로 적는다.
  - 4일 차 체크포인트('T18이 오늘 통과하지 못하면 Z4부터 2주 차로')는 '11-22(일) 밤까지 검수 Play 통과'로 읽는다. 못 하면 Z4를 2주 차로 넘기고, 11-23(월) 정오까지도 못 하면 Z2도 넘긴다. Z5·Z3·Z1은 자르지 않는다(자르면 G-23이 모델상 실패한다). 그때는 날짜를 CEO에게 묻는다.
- **W4-02 웨이브 4의 모양.** 워크플로 넷으로 돈다. ① 4a 고치기(Edit. 작업 다섯을 같이 → 작업별 PM 검수 → 완결성 점검. `ops/workflows/smt-wave4a-fix.js`) → PM 확인·커밋·저장 ② T18(묶음을 차례로 Play, 묶음마다 새 에이전트. `smt-wave4b-t18-smoke.js`) → PM 검수 ③ 고치기 묶음(T18이 찾은 결함) → 검수 Play ④ 커밋·저장. 계획 A-T18의 '한 에이전트'는 '한 번에 한 에이전트만 Play한다'로 읽는다.
- **W4-03 T18의 고치기 정책.** T18 묶음은 결함을 고치지 않고 적는다(웨이브 2b T10과 같다). 그 묶음의 나머지 확인을 막는 결함(부팅·접속 실패, 되풀이되는 오류)만 가장 작게 고친다. 나머지는 PM이 모아 고치기 묶음으로 돌린다. 계획 A-T18의 '통합 결함은 최소 수정'은 이렇게 읽는다.
- **W4-04 CEO가 PM에게 맡긴 것(11-21).** Studio 네트워크 지연 설정 `IncomingReplicationLag`은 PM이 도구로 켰다가 그 회차가 끝나면 0으로 되돌린다(CEO: "네가 알아서 하고"). 이 설정 하나만이다. 그 밖의 Studio 설정과 게시는 여전히 CEO만 한다. 기기 에뮬레이터 화면 전환은 도구로 할 수 없어 CEO가 한다.

### 1.2 4a 고치기

- **W4-05 범위.** 이월 문서 2장에서 처리가 `4a 고치기`인 19행을 모두 넣고(W3-73의 기본값), `DEV-01`(W4-10) 한 행을 더한다. 작업 다섯으로 나눈다: `FS`(서버), `FA`(클라이언트 채광 연출·HUD), `FB`(클라이언트 상점·목표·설정), `FD`(디자인: `SpireBack` 옮기기, Studio 사용), `DOC`(디자인 문서 갱신, Studio를 쓰지 않는다). 행마다의 자리와 바꿀 문장은 2장이 정한다.
- **W4-06 시험 이음매.** 이름이 `_`로 시작하는 시험 전용 이음매 여섯을 더하는 것을 허락한다: `NodeService._resolveStudio`, `MiningService._resolveStudio`, `NodeService._spawnAll`, `ActionController._E`, `ActionController._renderHints`, `HudController._fallbackOrigin`. 그 밖의 새 공개 이름·새 스크립트·새 리모트·새 속성·새 문구 키는 만들지 않는다. 새 인스턴스는 N1의 UIScale `Pulse` 하나뿐이다. 검수는 이 여섯을 범위 밖 변경으로 세지 않는다.
- **W4-07 틈 2의 모양.** 개발(서버) 사전 점검의 '순수 판정 함수'와 정보보안팀의 '스캐너 `studioSeam`을 통과하는 문장'을 합친 모양으로 정한다. `NodeService`와 `MiningService`의 `isStudio()` 지역 함수를 아래로 바꾼다(내보내기 줄의 모듈 이름만 다르다).

  ```lua
  -- Studio 판정: 실제 엔진 값(real)이 먼저다. 시험용 이음매(_deps.isStudio)는 false(또는 false를 돌려주는 함수)일 때만 false로 조인다.
  -- 값을 인자로 받는 순수 함수라 Edit에서 비 Studio를 모사해 시험한다(real이 false이면 이음매가 true여도 false다).
  local function resolveStudio(real, d)
  	if d ~= nil and (d.isStudio == false or (type(d.isStudio) == "function" and d.isStudio() == false)) then
  		return false
  	end
  	return real == true
  end
  NodeService._resolveStudio = resolveStudio

  local function isStudio()
  	return resolveStudio(RunService:IsStudio(), deps())
  end
  ```

  - 이음매 값을 지역 변수에 담거나 그대로 돌려주거나 `~= nil`·`== true`로 비교하지 않는다(스캐너 v1.2 `studioSeam`이 FAIL로 센다). `.isStudio`를 읽는 줄에는 같은 줄에 `== false`가 있어야 한다.
  - `studioGate`·`_studioGate`, 다섯 `qa*` 함수의 첫 줄, `SpawnKey` 줄은 건드리지 않는다.
  - 시험(두 모듈 모두, `_resolveStudio(real, d)`): `(true, nil)` = true, `(true, {})` = true, `(true, { isStudio = true })` = true, `(true, { isStudio = false })` = false, `(true, { isStudio = function() return false end })` = false, `(true, { isStudio = function() return true end })` = true, `(false, nil)` = false, `(false, { isStudio = true })` = false, `(false, { isStudio = function() return true end })` = false, `(false, { isStudio = false })` = false, `(nil, nil)` = false. 이어서 사본에 `_deps = { isStudio = false }`(그리고 false를 돌려주는 함수)를 주면 `MiningService.qaForceHit`·`qaState`, `NodeService.qaForceRespawn`·`qaSetNodeHp`·`qaAdvanceIds`가 nil이고 새 노드에 `SpawnKey`가 안 붙는다. `_deps`가 없거나 `isStudio` 칸이 없으면 Edit에서 지금처럼 열린다.
  - 2장 FS 절에 옮겨 적은 사전 점검 문장 가운데 `resolveStudio(real, seam)` 모양과 그 진리표는 이 결정으로 바꿔 읽는다.
- **W4-08 V12-01은 두 곳에 넣는다.** ① QA 명령 `Mining.forceHit`(2장 FS의 V12-01 행 그대로: 틀리면 `BadArgs`). ② 서비스 함수 `MiningService.qaForceHit`의 Studio 문 바로 아래(정보보안 조건 4a-C04):

  ```lua
  	-- 가짜 기여자 id는 -100 이하의 정수만 받는다(계획 4.9, 조건 T12-12). QA 명령(Mining.forceHit)이 먼저 BadArgs로 거르고, 여기는 그 밖에서 불렸을 때의 방어다.
  	if userId ~= nil and not (isFinite(userId) and userId <= -100 and userId % 1 == 0) then
  		return nil
  	end
  ```

  - 임계값은 두 파일에 같은 글자 `-100`으로 적는다(함께 쓰는 상수를 만들면 새 공개 이름이 생긴다). 완결성 점검이 두 값이 같은지 본다.
  - `userId`가 nil이면 대상 플레이어가 타격자인 지금 동작 그대로다. 다른 실제 플레이어로 치는 시험은 QA의 `target` 인자로 한다.
  - 시험(서비스 사본): `qaForceHit(가짜 플레이어, 노드 id, 1, x)`에서 x가 77, 0, -99, -100.5, `'x'`, NaN, ±inf이면 nil이고 노드 HP·가방이 그대로다. -100과 -101은 요약 표를 돌려준다. nil은 대상 플레이어가 친다.
  - 개발(서버) 사전 점검의 '서비스 함수에는 넣지 않는다'는 따르지 않는다. 이유: 서비스 함수가 실제 계정 번호를 타격자로 받는 문을 뿌리에서 닫는 편이 안전하고, 이 함수는 Studio 전용 QA 길이라 정직한 플레이에 영향이 없다.
- **W4-09 VT14-3의 범위.** `Core.Log`(웨이브 1 공유 파일)는 `testLog()`의 한 군데만 고친다(W3-79, 조건 4a-C08). 같은 모양의 `sessionMetrics()`와 `Core.Analytics.debugLog`는 이번에 고치지 않는다(다음에 `Core.Log`를 고칠 때).
- **W4-10 `Tables.Data.DEV_STORE_ALLOWED = true`(행 id `DEV-01`, FS).** 근거: 정보보안팀 ProfileStore 검토의 판정이 '사용 가능'이다(security `reviews/2026-11-10-profilestore-review.md`, 조건 4개). 조건 1(Studio 사본 = 레포 파일, 64,654 · 2,242 · `99ed40b8`)은 PM이 11-21에 다시 쟀다. 조건 2는 T10이, 조건 3은 T03 정적 점검이 확인했다. 조건 4(라이브 스토어는 G-28을 통과한 게시본에서만)는 그대로다. 효과: Studio의 기본은 여전히 Mock이고, `ServerStorage`에 `QA_PERSIST` 속성을 둔 Play에서만 `_Dev`를 쓴다(`DataService.decideMode`). 게시본은 `IsStudio()`가 거짓이라 이 칸과 관계없이 Live다. 이것이 있어야 T18의 G-18(`_Dev` 왕복, 재접속 이어하기, `deadSessionProbe`)·K5-11·K2-10 둘째 회차·G-29를 볼 수 있다. T18M 게시 때도 true 그대로 둔다.
  - 바꿀 것: `ServerScriptService.Server.Tables.Data`의 한 줄. `DEV_STORE_ALLOWED = false, -- T07 ProfileStore 판정 '사용 가능' 뒤 PM이 true로 바꾼다. false이면 Studio에서 Mock만 쓴다` → `DEV_STORE_ALLOWED = true, -- T07 ProfileStore 판정 '사용 가능'(2026-11-10)에 따라 PM이 켰다(W4-10, 2026-11-21). Studio에서 QA_PERSIST 속성이 있을 때만 _Dev를 쓰고 없으면 Mock이다. 게시본은 이 칸과 관계없이 Live다`. 다른 줄은 한 글자도 바꾸지 않는다. 고치기 전 서명: 1628 / 19 / `bfcb276d`.
  - 시험(Edit): `DataService` 사본의 `_decideMode(true, false, true)` = `"Mock"`, `(true, true, true)` = `"Dev"`, `(true, true, false)` = `"Mock"`, `(false, true, true)` = `"Live"`. Edit의 `ServerStorage` 속성은 0개여야 한다(`QA_PERSIST`를 만들지 않는다). Edit에서 진짜 `DataService`나 `ProfileStore`를 require하지 않는다(사본의 순수 함수만).
- **W4-11 `SpireBack` 옮기기(W3-76, Q-04).** 상자를 (−2.5, −318)로, 가림 바위 `Rock1`을 (−7.0, −314.5)로 옮긴다(상자만 옮기면 바위와 0.22밖에 안 떨어지고 상자 앞 왼쪽 자리가 바위 안에 든다). FD가 Studio에서 다시 계산해 통과하면 옮긴다. 통과 기준: 절벽 면 장식(`Cliffs.Faces`)과 분리축 간격 > 0(기대 1.38 ± 0.02), 길 중심선 12 이상(기대 13.24), 노드 8 이상(기대 38.8), 상자 중심 3차원 반경 3 안 소품·랜드마크 0(기대 8.51). 통과하지 못하면 옮기지 않고 `questionsForPM`에 적는다. 상자 뒤쪽 모서리 둘이 광장 바깥 판보다 조금 밖에 뜨는 것(0.16)은 받아들인다(절벽 쪽이라 가려진다).
- **W4-12 디자인 문서 갱신(W3-78, Q-08).** Studio를 쓰지 않는 문서 전용 작업 `DOC`로 떼어 4a에서 같이 돌린다(디자인팀, 보통 추론). UI 스펙과 레벨 디자인 본문만 고친다. Z5 부록(`zone1-level-design-z5.md`)과 `build/` 아래 파일은 FD가 고친다(같은 파일을 둘이 고치지 않는다). Z5 부록은 본문 6.3에 요약만 합치고 부록 파일은 남긴다. 낡은 UI 스펙 문장 일곱 곳도 넣되, 시간 안에 못 끝내면 남은 것을 보고에 적는다(T19 전에 한다).
- **W4-13 RT-57 스캐너 v1.2.** 정보보안팀이 사전 점검에서 쓴 v1.2 초안은 Studio에서 돈 적이 없다. 4a 워크플로의 `SCAN` 에이전트(정보보안팀)가 Studio Edit에서 자체 시험(기대 '시험 241건 중 통과 241')으로 확정하고 결과를 상태 파일에 적는다. 고치기 에이전트는 자기 스캔 전에 그 파일을 본다. `BootCheck`·`TestLog`의 같은 이음매(웨이브 1 공유 파일)는 고치지 않고 스캐너의 목록으로 받는다(2주 차에 조인다). 4a 뒤 기대: 전체 범위 FAIL 0, 목록 36줄(v1.1의 32 + `BootCheck` 2·`TestLog` 1·`QA.Commands.Mining` 1).
- **W4-14 4a에 넣지 않는 것.** 가판 앞 PC·패드 키 안내(`C-OBS2`), 패드 첫 선택을 '다음!' 카드로(`VT17-3b`), `Log.sessionMetrics()` 쌍둥이(`VT14-3b`), 게이트 탑 막기(`FD-VDZ-1`. T18 K8-02 결과를 본 뒤), `99_validate`의 절벽 면 겹침 행, 가판 앞 카메라의 맵 수정, 폰 'UI 크기 크게'의 배율 상한(P9), F2 맞춤 창 값(`matchWindowMs`). 모두 T18 결과를 본 뒤 고치기 묶음이나 그 뒤에서 정한다.
- **W4-15 4a가 끝나면.** 완결성 점검 통과 → PM이 끝 상태와 변경을 다시 확인 → dev·design·security·hq 커밋 → `save_place` → 새 스크립트 요약 값을 T18 인자에 넣는다.

### 1.3 T18

- **W4-16 묶음.** T18은 묶음(파트)으로 나눠 차례로 돈다. 묶음마다 새 에이전트가 Studio를 혼자 쓴다. CEO가 필요 없는 묶음을 먼저 돈다. 묶음 표와 절차는 3장이다.
- **W4-17 네트워크 모사.** PM이 `IncomingReplicationLag`을 켜고 끈다(W4-04). 값은 둘만 쓴다: 0.15초(K2-05)와 0.25초(K4-08과 정직한 15분 2회차). 지터는 설정이 없어 쓰지 않는다(한계로 적는다). 모사 회차 앞에 그 설정이 서버가 보는 캐릭터 위치를 늦추는지 먼저 잰다(Server·Client HRP 표본 비교). 안 늦추면 2회차를 freeze+jump로 바꾸고, 그 앞에 서버가 정체를 실제로 보는지 확인하는 단계(FJ-1)를 둔다. 모사 회차가 끝나면 설정이 0인지 PM이 다시 읽는다.
- **W4-18 기기 에뮬레이터(G-14).** 도구로 기기를 바꿀 수 없다. CEO가 화면을 바꿔 줄 수 있을 때 그 묶음을 돌리고, 못 하면 BLOCKED로 적어 T18M의 실폰 확인(G-14b)이 이어받는다.
- **W4-19 남은 질문 Q-01~Q-18.** 7장 표의 판정대로다. 요점: Q-01 `SELL_RANGE`는 기대 0·상한 2(원인 기록, 3 이상 FAIL). Q-02 허용 목록은 v0.4로 비교하고 기대는 `unlisted=0 disabled=69 forbidden=0 missing=0 studioOnly=1 studioEngine=36`이다(이월 문서의 '`World_*` UNLISTED는 예상값'은 쓰지 않는다). Q-03 남의 Backpack으로 Tool 옮기기는 T18에서 보지 않고 T19의 2인 Test와 T20으로 넘긴다. Q-04는 W4-11. Q-05 상점 Fit은 캔버스 dp 기준이다. Q-06 핸들러 오류 로그 한도는 T18에서 만들지 않는다(실제 `HANDLER_ERROR`가 나오면 그 사건으로 본다. 정식은 T20). Q-07 `PlayerGui.Loading`을 손으로 켜거나 끄지 않는다. Q-08은 W4-12. Q-09·Q-10·Q-14는 지금대로 둔다. Q-11 한 방 풀 연출의 숫자 하나를 승인한다(K2-10에서 숫자 1개가 기대값). Q-12 `CanBeDropped`는 관찰만 한다. Q-13은 표본을 기록한 뒤 PM이 정한다. Q-15는 받아들인다. Q-16은 퍼뜨리지 않는다. Q-17은 K8-02 결과로 닫는다. Q-18 `OneHitCount` 2는 `_Dev` 재접속 회차에서 만든다.
- **W4-20 T18의 판정표.** 판정은 계획 9.1의 G-01~G-20 원문과 A-T18 승인 기준 4개, 정보보안팀 검토(`departments/security/reviews/2026-11-21-wave4-prereview.md` 6.1의 표)로 한다. 이월 문서 3장의 K 항목은 '보는 방법과 더 볼 것'이다. 3장에 없던 기준은 추가 항목(X로 시작하는 id)으로 넣는다.
- **W4-21 정직한 15분이 유효하려면.** 그 Play에서 값을 바꾸는 QA 명령 0(읽기 `state`·`ping`·`testLogDump`만), 15분 동안 깬 노드 30개 이상·판매 3회 이상·구매 1회 이상. 모자라면 20분까지 늘린다.
- **W4-22 다시 하지 않는 것.** G-02의 `Denied` 확인(Edit에서 `QAOwners`를 비우는 시험)은 T10의 증거를 인용하고 다시 하지 않는다(계정 번호가 든 파일을 건드리지 않는다). G-18의 '중복 저장 0'은 T03의 Edit 근거를 인용하고, Play에서는 DataStore 대기열·한도 경고가 0줄인 것으로 갈음한다.
- **W4-23 T18의 통과.** CEO 설정이 필요한 G-14(에뮬레이터)가 BLOCKED여도 승인 기준 1의 '실패마다 원인·담당·계획'으로 통과할 수 있다(G-14는 T18M 실폰이 이어받는다). T18M 게시를 막는 것은 부팅, 코어 루프, 저장, 정직한 플레이의 보안 신호 실패다.

## 2. 4a에서 고칠 것

작업 다섯(FS, FA, FB, FD, DOC)의 행별 자리, 바꿀 문장, Edit 확인 사례다. 사전 점검 에이전트가 dev `7b75fee`·design `f523aac`의 지금 코드에서 자리를 찾아 쓴 글을 옮겼고, PM이 바꾼 곳은 'PM 덧붙임'과 1장에 적었다. 줄 번호는 그 커밋 기준이라 고치는 동안 밀린다. 함수 이름으로 찾는다.

### 2.0 공통

- 이 문서의 코드 블록은 목록 안에 있어서 줄마다 앞에 공백 두 칸이 붙어 있다(1장의 W4-07·W4-08 블록도 같다). 코드에 옮길 때는 그 두 칸을 빼고, 들여쓰기는 그 파일처럼 탭으로 쓴다.
- 고치기만 한다. 2장에 적힌 행만, 적힌 방법으로 고친다. 공개 함수의 이름·인자·반환, 리모트 페이로드, 속성 이름과 뜻, 문구 키, Config·Tables의 값(행 `DEV-01`의 한 칸 제외)을 바꾸지 않는다.
- 더해도 되는 새 이름은 W4-06의 시험 이음매 여섯뿐이다. 새 인스턴스는 N1의 UIScale `Pulse` 하나뿐이다.
- 미러 파일을 먼저 고치고 Studio의 같은 스크립트를 맞춘 뒤 서명(길이 / 줄바꿈 수 / crc32)이 같은지 잰다.
- 고친 스크립트에 RT-57 스캐너를 전체 규칙으로 돌려 FAIL 0을 확인한다(v1.2. W4-13의 상태 파일을 먼저 본다).
- 정보보안 조건(4장의 4a-C01~C15)을 지킨다. 4a-C03은 W4-07의 모양으로, 4a-C04는 W4-08로 읽는다.
- 고치기 전 서명(dev `7b75fee`, 길이 / 줄바꿈 수 / crc32): `QA/Commands/Mining` 9141 / 297 / `d200036e`, `Services/NodeService` 27058 / 833 / `9dcfda98`, `Services/MiningService` 31639 / 989 / `1adcc977`, `Services/TutorialService` 27105 / 783 / `45152997`, `Core/Log` 15691 / 533 / `29117c92`, `Tables/Data` 1628 / 19 / `bfcb276d`. 사전 점검이 적은 '고친 뒤 기대 서명'은 W4-07·W4-08 때문에 달라지므로 쓰지 않는다.

### 2.1 FS 서버 고치기

맡은 스크립트: `ServerScriptService.QA.Commands.Mining`, `ServerScriptService.Server.Services.{NodeService, MiningService, TutorialService}`, `ServerScriptService.Server.Core.Log`(한 군데), `ServerScriptService.Server.Tables.Data`(한 칸). 행: V12-01, V12-02, V12-03, 틈 2, VT14-1, VT14-3, DEV-01.

`NodeService`는 세 행(V12-02, V12-03, 틈 2)이 고친다. 세 곳은 서로 겹치지 않아 어느 순서로 고쳐도 같다. `MiningService`는 틈 2와 V12-01의 서비스 쪽 검사(W4-08)가 고친다.

#### V12-01

- 파일: `departments/dev/src/ServerScriptService/QA/Commands/Mining.luau`
- 사전 점검의 판단: `4a`, 소유 T12
- **자리**

  ```text
  Mining.forceHit(현재 230~256줄). `if not isNumber(id) then return badArgs() end` 바로 뒤, `local dataService = late("Services", "DataService")` 바로 앞
  ```
- **바꿀 것**

  ```text
  앞: `if not isNumber(id) then\n\t\treturn badArgs()\n\tend`(세 줄)과 `local dataService = late("Services", "DataService")` 사이에 아래 다섯 줄을 끼운다(들여쓰기는 파일처럼 탭).
  	-- 가짜 기여자 id는 -100 이하의 정수만 받는다(조건 T12-12). 없으면 대상 플레이어가 친다. 양수나 서버에 있는 사람의 id는 BadArgs.
  	local fakeId = args.userId
  	if fakeId ~= nil and not (isNumber(fakeId) and fakeId <= -100 and fakeId % 1 == 0) then
  		return badArgs()
  	end
  이월 문서의 고치는 법과 같은 식이다. 인자 검사가 프로필 검사(NoProfile)보다 먼저다. qaForceHit(서비스 함수)에는 넣지 않는다.
  ```
- **Edit 확인 사례**

  ```text
  Edit: 사본 __SelfCheck_FS/QA/Commands/Mining과 형제 __SelfCheck_FS/Server/Services에 가짜 MiningService(qaForceHit이 받은 인자를 기록하고 { hits = 1 }을 돌려줌)·가짜 DataService(getMode = 'Mock', getProfile = {}). 통과해야 함(qaForceHit이 불리고 반환에 ok = true): userId 없음(nil), -100, -101, -5000000. BadArgs여야 함(qaForceHit이 안 불림): -99, -1, 0, 1, 77, 가짜 플레이어의 양수 UserId, -100.5, NaN(0/0), math.huge, -math.huge, '-101'(문자열), true, {}. 순서: nodeId가 숫자가 아니고 userId도 틀리면 BadArgs, userId가 틀리고 getProfile이 nil이면 NoProfile이 아니라 BadArgs. 기존 사례: guardCode(false, 'Mock') = 'Denied', nodeId 없음 = BadArgs, userId 없이 부르면 대상 플레이어가 침. T18 확인(K2-12 앞): 살아 있는 노드에 forceHit { userId = 77 }은 BadArgs이고 nodes의 hp·가방·nodeStats가 그대로, { userId = -100 }과 { userId = -101 }은 ok = true.
  ```
- **위험**

  ```text
  QA 전용이고 이 명령만 qaForceHit을 부른다(grep). 레드팀 V-93이 쓰는 -100과 계획 4.9의 '-100 이하'가 그대로 통과하도록 <= -100(같은 값 포함)으로 쓴다. 서비스 함수에는 검사를 넣지 않는다: 그 함수는 QA 명령만 부르고(qaCall 규칙) 사본 점검이 이음매(playerByUserId·isPresent)로 임의 id를 쓸 수 있다.
  ```
- **메모**

  ```text
  정보보안 조건 T12-12('가짜 기여자 id는 −100 이하의 정수')를 코드가 지키게 하는 고침이다. 고치기 전 4.1의 '다른 플레이어의 id도 받는다' 경고는 고친 뒤 지운다.
  ```
- **PM 덧붙임**: 이 행은 QA 명령 쪽이다. 여기에 더해 서비스 함수 `MiningService.qaForceHit`에도 같은 검사를 넣는다(W4-08. 위 '메모'·'위험'의 '서비스 함수에는 넣지 않는다'는 따르지 않는다).

#### V12-02

- 파일: `departments/dev/src/ServerScriptService/Server/Services/NodeService.luau`
- 사전 점검의 판단: `4a`, 소유 T12
- **자리**

  ```text
  NodeService.qaForceRespawn 안의 지역 함수 refill(현재 746~755줄)
  ```
- **바꿀 것**

  ```text
  지금: refill이 `if old ~= nil and old.alive then old.alive = false ... end` 다음 `local new = spawnInto(slot)`, `if new ~= nil then made[#made + 1] = new.id end`로 끝난다. 뒤: refill 전체를 아래로 바꾼다(들여쓰기는 탭, 첫 주석은 그대로).
  	local function refill(slot)
  		local old = slot.node
  		local wasAlive = old ~= nil and old.alive
  		if wasAlive then
  			old.alive = false -- 서 있던 노드를 버리고 새로 굴린다. 이 노드를 치던 세션은 다음 점검에서 NodeGone으로 끝난다
  		end
  		local new = spawnInto(slot)
  		if new ~= nil then
  			made[#made + 1] = new.id
  		elseif wasAlive then
  			old.alive = true -- 새 노드를 못 만들었으면(ID 소진, 템플릿 없음) 옛 노드를 그대로 둔다
  		end
  	end
  ```
- **Edit 확인 사례**

  ```text
  Edit: 사본 NodeService, _deps = { tables = { Nodes = { maxNodes = 400, spawnBatch = 1000, respawnTick = 0.25, respawnBlockRadius = 3, respawnRetry = 1, respawnMaxDefer = 10, brokenLinger = 0.35 } }, templates = 사본 폴더의 Stone·Coal 모델(Copper는 일부러 뺀 폴더도 따로), nodesFolder = 사본 폴더, players = 빈 목록, 가짜 시계 }. Start는 부르지 않는다. (1) 슬롯 하나를 _registerSlots·_spawnInto로 채우고(id A) qaForceRespawn(A) = { A+1 }, getNode(A) = nil, 슬롯의 노드가 새 id이고 alive. (2) qaAdvanceIds(2147483647) = 2147483646, 슬롯 둘을 채워(id 2147483646·2147483647) 소진시킨 뒤 살아 있는 노드 id로 qaForceRespawn(id) = {} 이고 그 노드는 alive = true, 인스턴스 Broken = false·Hp = MaxHp, getNode(id)가 그대로. 되풀이해도 같고 'node id exhausted' 오류는 전체에서 1줄. (3) 구리 모델이 없는 폴더에서 forcedGrade 3 슬롯의 살아 있는 노드에 qaForceRespawn = {} 이고 옛 노드 alive. (4) 소진 상태에서 죽은(waiting) 노드를 부르면 {} 이고 죽은 채·respawnAt·waiting 그대로. (5) 'all'은 죽은 노드만 새로 만들고 살아 있는 노드는 안 건드린다. (6) _deps.isStudio = false면 nil. T18 확인(K2-13): 소진 뒤 살아 있는 노드에 forceRespawn { id } = { ok = true, count = 0, ids = {} }이고 nodes로 본 그 노드가 dead = false.
  ```
- **위험**

  ```text
  qaForceRespawn은 QA Mining.forceRespawn만 부른다(grep). 성공 경로와 죽은 노드 경로는 그대로다(wasAlive가 false면 옛 동작과 같다). 새 노드를 못 만든 경우만 옛 노드를 살려 둔다. 반환 made의 모양은 그대로다. spawnInto는 실패하면 표·인스턴스·waiting을 건드리지 않아 되돌릴 것이 alive 하나뿐이다.
  ```
- **메모**

  ```text
  대안(새 노드를 만든 뒤에만 old.alive = false를 쓰기)도 같은 결과지만 이월 문서의 식이 검수가 이미 본 모양이라 그대로 쓴다.
  ```

#### V12-03

- 파일: `departments/dev/src/ServerScriptService/Server/Services/NodeService.luau`
- 사전 점검의 판단: `4a`, 소유 T12
- **자리**

  ```text
  NodeService.spawnAll(현재 626~643줄) 전체와 그 바로 아래에 이음매 한 줄
  ```
- **바꿀 것**

  ```text
  지금: `local count = 0` / `local ok, err = pcall(spawnInto, slot)` / 오류 줄에 tostring(err) / `logger:info("nodes ready", { nodes = count })`. 뒤: spawnAll 전체를 아래로 바꾸고 함수 바로 아래에 `NodeService._spawnAll = spawnAll`을 둔다(들여쓰기는 탭).
  local function spawnAll()
  	local batch = math.max(1, playTables().Nodes.spawnBatch)
  	local count, made = 0, 0 -- count = 돈 슬롯 수, made = 실제로 만든 노드 수
  	for _, slot in ipairs(slotList) do
  		if slot.node == nil then
  			local ok, result = pcall(spawnInto, slot)
  			if not ok then
  				logger:error("node spawn failed " .. slot.key, { key = slot.key, err = string.sub(tostring(result), 1, 160) })
  			elseif result ~= nil then
  				made += 1
  			end
  		end
  		count += 1
  		if count % batch == 0 then
  			task.wait()
  		end
  	end
  	ready = true
  	logger:info("nodes ready", { nodes = made, slots = count })
  end
  NodeService._spawnAll = spawnAll
  ```
- **Edit 확인 사례**

  ```text
  Edit: Log._sink로 줄을 모으고(사본 Log를 쓰거나 진짜 Log의 _sink를 잠깐 걸었다 푼다), 사본 NodeService에 _deps = { tables = { Nodes = { maxNodes = 400, spawnBatch = 1000, ... } }(task.wait가 안 불리게), templates = Stone·Coal 모델만 있는 사본 폴더, nodesFolder = 사본 폴더 }. forcedGrade 1·2·3 슬롯 셋(구리 모델 없음)을 _registerSlots로 넣고 _spawnAll(): 'nodes ready' 줄이 키 알파벳순으로 nodes=2 slots=3, 'node build failed <키>' 오류 1줄, _isReady() = true. 구리 모델을 넣으면 nodes=3 slots=3. 슬롯 0개면 nodes=0 slots=0. T18 확인(K2-11): 부팅 출력 'nodes ready nodes=192 slots=192'.
  ```
- **위험**

  ```text
  로그 필드만 바뀐다. 이 줄을 읽는 코드는 없다(grep: 쓰는 자리 한 곳뿐). count는 그대로라 task.wait 배치 간격도 같다. 이월 문서 4.2의 3과 K2-11이 이미 새 모양('nodes=<만든 수> slots=<슬롯 수>')을 적었다.
  ```
- **메모**

  ```text
  made는 spawnAll이 직접 만든 수다. 부팅 때 슬롯은 모두 빈 채 시작하므로 만든 수 = 노드 수다.
  ```

#### 틈 2

- 파일: `departments/dev/src/ServerScriptService/Server/Services/NodeService.luau`, `departments/dev/src/ServerScriptService/Server/Services/MiningService.luau`
- 자리: 두 파일의 `isStudio()` 지역 함수(NodeService 121~131줄, MiningService 110~120줄. 두 함수 본문이 글자까지 같다).
- 바꿀 것과 Edit 확인 사례: **W4-07 그대로다**(1장). 사전 점검의 `resolveStudio(real, seam)` 모양은 쓰지 않는다(스캐너 `studioSeam`이 인자로 넘기는 줄을 FAIL로 센다).
- 지금 코드는 `local v = d and d.isStudio`가 nil이 아니면 그 값(함수면 `v()`)을 그대로 돌려줘서 이음매가 true를 주면 실제 값과 상관없이 열린다. 라이브에서는 `_deps`가 nil이고 `RunService:IsStudio()`가 false라 지금도 닫혀 있고 고친 뒤도 같다. Edit·Play(Studio)에서는 실제 값이 true라 결과가 같다. 달라지는 것은 '이음매가 true를 주면 비 Studio에서도 열리던 길'이 닫히는 것뿐이다.

#### VT14-1

- 파일: `departments/dev/src/ServerScriptService/Server/Services/TutorialService.luau`
- 사전 점검의 판단: `4a`, 소유 T14
- **자리**

  ```text
  writeGuide(현재 470~484줄). GuideTarget을 쓰는 블록의 조건 한 줄과 함수 위 주석 한 줄
  ```
- **바꿀 것**

  ```text
  조건 한 줄: `if typeChanged or moved then` 을 `if (typeChanged or moved) and target ~= st.guideTarget then` 으로 바꾼다. 함수 위 주석(`-- GuideKind와 GuideTarget을 쓴다. 종류가 바뀌거나 ...`) 바로 아래에 한 줄을 더한다: `-- 쓰려는 좌표가 지난번 쓴 값과 같으면(예: shop에서 none으로, 둘 다 Vector3.zero) 종류만 바뀌어도 GuideTarget은 다시 쓰지 않는다.` GuideKind를 쓰는 블록과 st.guideNodeId 줄은 그대로다.
  ```
- **Edit 확인 사례**

  ```text
  Edit: 사본 TutorialService, _deps = { names, config(가짜 Play.Objectives: 단계마다 guide.kind가 shop·none·merchant·node), tablesPlay = { Tutorial = { guideRefreshSeconds = 2, guideMoveEpsilon = 3 } }, log, fire }, Init(가짜 S: PlayerService.getParts = 주입한 HRP 위치, NodeService.findNearest·ZoneService 스텁, DataService.getData, EconomyService.add). 가짜 플레이어는 SetAttribute 호출을 이름별로 센다. OnPlayerReady 뒤 _refreshAll()로 본다. (a) shop에서 none으로(둘 다 Vector3.zero): GuideKind는 한 번 쓰고 GuideTarget 쓰기 횟수는 그대로(고치기 전은 1 늘어남). (b) 같은 종류에서 좌표가 2.9 움직이면 쓰기 0, 3.0이면 GuideTarget 1. (c) merchant에서 node로 좌표가 3 이상 다르면 GuideTarget이 GuideKind보다 먼저 한 번씩. (d) 종류가 바뀌고 좌표가 1만 다르면 GuideTarget을 쓴다(종류와 좌표 짝이 맞는다). (e) 종류·좌표가 모두 같으면 쓰기 0. (f) 접속 직후 첫 계산(GuideTarget이 ZERO에서 마커 좌표로)은 둘 다 한 번. 동작은 그대로(같은 값은 엔진이 신호를 안 낸다)이므로 T18 확인 없음(K5-08이 그대로 통과하면 된다).
  ```
- **위험**

  ```text
  동작 영향 없음: 엔진은 같은 값의 SetAttribute에 변경 신호를 내지 않는다. 쓰는 횟수만 줄어든다. 속성 계약(GuideKind·GuideTarget의 이름·값)은 그대로다.
  ```
- **메모**

  ```text
  이월 문서의 식 `moved or (typeChanged and target ~= st.guideTarget)`와 guideMoveEpsilon > 0에서는 결과가 같다. ConfigCheck가 0도 허용하므로(0~20) 값 비교를 한 번 더 하는 쪽이 어떤 설정에서도 '같은 값이면 안 쓴다'를 지킨다. Vector3 ~= 는 성분 비교다.
  ```

#### VT14-3

- 파일: `departments/dev/src/ServerScriptService/Server/Core/Log.luau`
- 사전 점검의 판단: `4a`, 소유 pm(웨이브 1 공유 파일, PM 승인 항목)
- **자리**

  ```text
  testLog() 지역 함수(현재 357~363줄) 안의 한 줄
  ```
- **바꿀 것**

  ```text
  `local ok, m = pcall(require, script.Parent.TestLog)` 한 줄을 아래 네 줄로 바꾼다(들여쓰기는 탭).
  		-- 형제 모듈을 이름으로 찾는 줄도 pcall 안에 둔다(TestLog가 없는 사본 폴더에서 오류가 나지 않게)
  		local ok, m = pcall(function()
  			return require(script.Parent.TestLog)
  		end)
  바로 아래 `testLogModule = if ok then m else false`와 함수 나머지는 그대로다. sessionMetrics() 함수는 건드리지 않는다.
  ```
- **Edit 확인 사례**

  ```text
  Edit: (1) 사본 폴더에 Log만 있고 TestLog가 없다: Log._sink로 줄을 모으고 Log._f5 = true, Log.beat({ UserId = 1 }, 'goal', 'x')가 오류 없이 '[SMT][Beat] uid=1 t=0 kind=goal id=x'를 내보낸다(고치기 전은 TestLog is not a valid member 오류). Log.trip도 오류 없이 t=0. 두 번째 호출도 같다(false를 캐시). (2) 사본 폴더에 가짜 TestLog(beat가 7을 돌려주고 호출을 기록, trip·setBoot·sampleServer 기록)를 같이 둔다: Log.beat의 줄이 t=7이고 기록기가 인자를 받았다, Log.trip·Log.boot({...})·Log.summary(true)도 각각 TestLog 호출을 기록한다(기존 주 경로 그대로). T18 확인: 라이브 게임에는 TestLog가 있어 보이는 변화가 없어야 한다. K3-06·K5-11의 [SMT][Beat]·[SMT][Trip] 줄과 testLogDump의 beats·trips가 4a 전과 같은 모양인지.
  ```
- **위험**

  ```text
  웨이브 1 공유 파일이다. 한 줄 모양만 바뀌고 TestLog가 있을 때의 성공 경로는 같다. Log → TestLog 한 방향 의존은 그대로다. 4a 검수가 Log 쪽 기존 사례(beat·trip·boot·summary 한 번씩)를 TestLog가 있는 사본으로 다시 돌려야 한다.
  ```
- **메모**

  ```text
  PM 승인 항목(W3-79). 이 고침 뒤에는 사본으로 Log를 쓰는 검수에 TestLog 스텁을 같이 넣지 않아도 된다(4.4의 해당 문장은 지운다).
  ```

#### DEV-01

- 파일: `departments/dev/src/ServerScriptService/Server/Tables/Data.luau`
- 바꿀 것과 Edit 확인 사례: **W4-10 그대로다**(1장). 한 줄만 바꾼다.

**사전 점검(서버)이 낸 시험 방법**

- V12-02·V12-03 시험: NodeService 사본에 _deps = { tables = { Nodes = { maxNodes = 400, spawnBatch = 1000, respawnTick = 0.25, respawnBlockRadius = 3, respawnRetry = 1, respawnMaxDefer = 10, brokenLinger = 0.35 } }, templates = 사본 폴더의 Ore_Stone_V1 등 모델, nodesFolder = 사본 폴더, players = 빈 목록, 가짜 시계 }를 넣고 Start는 부르지 않는다. V12-02: qaAdvanceIds(2147483647)는 2147483646을 돌려준다. 슬롯 둘을 채워 id 2147483646·2147483647을 쓴 뒤 살아 있는 노드에 qaForceRespawn(id)를 부르면 {}이고 그 노드는 alive = true, 모델의 Broken = false·Hp = MaxHp이며 'node id exhausted' 오류는 전체에서 1줄이다. 템플릿이 없는 슬롯에서도 같다. 죽은 노드와 'all'의 옛 동작은 그대로다. V12-03: Log._sink로 줄을 모아 _spawnAll()을 부르면 구리 모델이 없는 슬롯 셋에서 'nodes ready' 줄이 nodes=2 slots=3(키 알파벳순)이고 'node build failed' 오류가 1줄, 모델이 다 있으면 nodes=3 slots=3이다.
- VT14-1 시험: TutorialService 사본에서 가짜 플레이어의 SetAttribute를 이름별로 센다. shop에서 none으로 바뀔 때(둘 다 Vector3.zero) GuideKind는 한 번 쓰고 GuideTarget은 안 쓴다. 같은 종류에서 좌표가 2.9 움직이면 쓰기 0, 3.0이면 GuideTarget 1번. 종류가 바뀌고 좌표가 달라지면(1만 달라도) GuideTarget을 쓴다. 종류·좌표가 같으면 0. 조건식은 (typeChanged or moved) and target ~= st.guideTarget이다.
- VT14-3은 웨이브 1 공유 파일 Core/Log의 PM 승인 항목이다. testLog 함수의 require 한 줄만 pcall 안으로 넣는다(sessionMetrics 함수와 다른 줄은 건드리지 않는다). Edit 시험은 사본 폴더 두 가지로 한다: TestLog가 없는 사본에서 Log.beat·Log.trip이 오류 없이 t=0 줄을 내보내고, 가짜 TestLog가 있는 사본에서 beat·trip·boot·summary가 TestLog 함수를 부르고 beat 줄에 그 값(t=7 등)이 나온다.
- RT-57은 고친 스크립트 다섯(ServerScriptService.QA.Commands.Mining, .Server.Services.NodeService, .Server.Services.MiningService, .Server.Services.TutorialService, .Server.Core.Log)에 돌려 FAIL 0을 보고한다. 새로 더한 줄에 qa 대문자 호출, GetAttribute, 주석의 TX 뒤 BEGIN·END, task.wait 추가가 없어야 한다. 공통-2의 줄 검색 0건도 같다. 사본에서는 Init(가짜 S)만 부르고 Start를 부르지 않으며 고친 모듈은 Clone해서 require한다.

### 2.2 FA 클라이언트 채광 연출·HUD

맡은 스크립트: `StarterPlayer.StarterPlayerScripts.Client.Controllers.{MiningFeedback, NodeUi, ActionController, HudController}`. 행: VT15-12, VT15-13, VT15-14, N1, N2. 아래 파일 경로의 `CTL/`은 `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/`이다.

#### VT15-13

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/MiningFeedback.luau`
- 사전 점검의 판단: `4a`, 소유 T15
- **자리**

  ```text
  `playBreak`(839줄~: `getMatcher().clearNode(nodeId)` 바로 뒤, 한 방 풀 연출의 `local damage = takeLastNumber(nodeId)` 줄), `onMineHit`(923줄~: `if byUserId ~= myUserId then return end` 바로 뒤), 맨 위 상수·상태, `_reset`
  ```
- **바꿀 것**

  ```text
  ① 상수에 `local BROKEN_IGNORE_SECONDS = 1`, `local BROKEN_KEEP_SECONDS = 2`, 상태에 `local brokenAt = {}`(nodeId → 깨짐 연출 시각, `local lastNumber = nil ...` 줄 근처)를 더한다. ② `playBreak`: `getMatcher().clearNode(nodeId)` 바로 뒤, `if position == nil then return end`보다 앞에 `brokenAt[nodeId] = nowSeconds()`와 `for id, at in pairs(brokenAt) do if nowSeconds() - at > BROKEN_KEEP_SECONDS then brokenAt[id] = nil end end`(남이 깬 노드도 적는다). ③ `onMineHit`: 내 타격 확인 바로 뒤에 `local brokenTime = brokenAt[nodeId]` / `if brokenTime ~= nil and nowSeconds() - brokenTime < BROKEN_IGNORE_SECONDS then return end`. ④ 한 방 풀 연출: `local damage = takeLastNumber(nodeId)` 바로 뒤에 `if damage == nil and record ~= nil and record.model ~= nil then local ok, maxHp = pcall(function() return record.model:GetAttribute(names().Attr.MaxHp) end); if ok and type(maxHp) == 'number' and maxHp > 0 then damage = maxHp end end`. ⑤ `_reset`의 `matcher, oneHit, myUserId, lastNumber = nil, nil, nil, nil` 아래에 `brokenAt = {}`.
  ```
- **Edit 확인 사례**

  ```text
  가짜 시계로. ① 순서 뒤집기: `_onNodeBroken(1, 'Stone', nil, true, 내 id, 위치)`(풀 연출) 먼저, 0.05초 뒤 `_onMineHit(1, 8, 0, 내 id)` → 'hit' 소리 0번(깨짐 소리만), 떠오른 글자는 '-8' + '한 방!' 한 개, 평범한 '-8' 따로 0 ② 정상 순서(MineHit 먼저 → NodeBroken): 그대로 '-8 + 한 방!' 한 개, 'hit' 1번 ③ 깨진 뒤 1.2초에 같은 노드의 MineHit → 연출 나감(1초 창 밖) ④ 깨진 뒤 2.5초에 다른 노드가 깨지면 옛 항목이 지워진다(1.2초 시험을 2.5초 뒤에 같은 노드로 하면 정상 연출) ⑤ 노드 기록이 없을 때(`getRecord` nil)도 오류 없고 글자만('한 방!') 나온다. T18 확인: K2-06(순서 세기).
  ```
- **위험**

  ```text
  낮음. 늦은 MineHit을 버리는 대상은 깨진 노드뿐이고 노드 id는 다시 쓰지 않는다. MaxHp 대체 숫자는 서버 `applied`(깨질 때 applied = hpBefore, 한 방이면 maxHp)와 같은 값이다.
  ```
- **메모**

  ```text
  `brokenAt` 기록은 `position == nil` 조기 반환보다 앞이어야 위치를 모를 때도 늦은 MineHit을 막는다.
  ```

#### VT15-12

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/MiningFeedback.luau`
- 사전 점검의 판단: `4a`, 소유 T15
- **자리**

  ```text
  `MiningFeedback._newMatcher`(197줄~, `matcher.clearNode` 끝과 `return matcher` 사이), `onSwing`(888줄~, `m.add` 바로 뒤), `onMineHit`(923줄~, 맨 끝 else 가지). 줄 번호는 7b75fee 기준이고 이월 문서 값과 같다.
  ```
- **바꿀 것**

  ```text
  이월 문서의 고치는 법이 지금 코드에 그대로 맞는다. 보강은 기록 정리 한 가지. ① `_newMatcher`: `matcher.clearNode` 함수가 끝난 다음 줄, `return matcher` 앞에 더한다. `matcher.early = {}` / `function matcher.noteEarly(nodeId, t)`: 목록에서 `t - e.at > windowSeconds`인 것을 버린 새 목록에 `{ nodeId = nodeId, at = t }`를 붙인다 / `function matcher.takeEarly(nodeId, predictedAt)`: `math.abs(predictedAt - e.at) > windowSeconds`인 것은 버리고, 같은 nodeId인 것 하나를 꺼내 true(없으면 false). ② `onMineHit` 끝의 else 가지: 지금 `if entry ~= nil then entry.cancelled = true end`를 `if entry ~= nil then entry.cancelled = true elseif feel().predictedImpact == true then getMatcher().noteEarly(nodeId, nowSeconds()) end`로 바꾼다. 그 아래 `MiningFeedback.playHit(nodeId, damage, hpAfter)`는 그대로. ③ `onSwing`: `local entry = m.add({ nodeId = nodeId, at = now + IMPACT_DELAY, played = false, cancelled = false })` 바로 뒤, `after(IMPACT_DELAY, ...)` 앞에 `if m.takeEarly(nodeId, entry.at) then entry.matched = true; entry.cancelled = true end`. (VT15-13과 같은 파일이라 합친 순서는 promptAdditions.)
  ```
- **Edit 확인 사례**

  ```text
  가짜 시계·대기열(`_deps.now`·`delay`)로. 순수: ① noteEarly('A',10.00) → takeEarly('A',10.20)=true, 같은 호출을 한 번 더 하면 false ② takeEarly('B',10.10)=false(다른 노드), takeEarly('A',10.30)=false(차이 0.30 > 0.25)이고 그 기록은 버려짐 ③ 목록 크기: noteEarly를 0.05초 간격으로 20번 불러도 목록은 6개 이하. 통합: ④ `_onMineHit(1, 4, 4, 내 id)`를 t=9.95에(스윙 전) → 'hit' 1번, 이어 `onSwing(1)`을 t=10.00에 → 시계를 10.30까지 보내도 'hit' 합계 1번 ⑤ 주 경로: onSwing t=10.0 → 10.15에 예측 hit 1번 → `_onMineHit` t=10.20 → 합계 1번(숫자만 더함) ⑥ MineHit 유실: onSwing만 → 합계 1번 ⑦ 스윙 뒤·예측 전 MineHit(t=10.05): 예약 취소 + 지금 hit → 합계 1번이고 10.30까지 더 안 난다 ⑧ `predictedImpact = false`이면 noteEarly를 부르지 않는다. T18 확인: K2-05(지연 회차).
  ```
- **위험**

  ```text
  낮음~중간. 연출만 바뀌고 서버 호출·속성·계약 변경 0. 시뮬(격자 0.5초, 타격 12번): 지금 d(타격 도착 − 예측)가 −0.24~−0.15와 +0.26~+0.35초에서 26번(두 번씩), 고친 뒤 모든 d에서 14번(이상값 = 타격 12 + 끝 예측 2). 주 경로(d −0.10~+0.25)는 14번 그대로. 격자 0.48초도 같고 0.25초는 지금도 문제 없음. 남는 것은 왕복이 창 가장자리(0.25초) ± 지터인 구간의 일부 두 번(약 24%)이다.
  ```
- **메모**

  ```text
  문서의 18→10·20→12·20→11(타격 9~11번)과 시뮬이 맞는다(타격 9번 + 끝 예측 1 = 이상 10). 왕복 0.26~0.35초(모바일에서 흔함)에서 지금은 손을 뗄 때까지 모든 타격이 두 번이라 '의도된 한계'로 둘 일이 아니다.
  ```

#### VT15-14

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/NodeUi.luau`
- 사전 점검의 판단: `4a`, 소유 T15
- **자리**

  ```text
  `refresh`(544줄~, '대상을 내린다' 가지 맨 앞), `onNodeBroken`(619줄), `hide`(399줄), `attach`(511줄), `_reset`(694줄), 상태 선언(`local lingering = false` 줄 아래)
  ```
- **바꿀 것**

  ```text
  이월 문서의 고치는 법이 그대로 맞는다. ① `local lingering = false ...` 줄 아래에 `local breakingId = nil -- 깨짐 연출 중인 노드(VT15-14)`. ② `hide()`의 `lingering = false` 아래에 `breakingId = nil`. ③ `attach()`의 `lingering = false` 아래에 `breakingId = nil`. ④ `onNodeBroken`: `if ui == nil or nodeId ~= attachedId then return end` 바로 뒤에 `breakingId = nodeId`. ⑤ `refresh()`: `if attachedId ~= nil and ui.gui.Enabled then` 안, `if lingering then return end`보다 앞에 `if breakingId == attachedId then return end`. ⑥ `_reset`의 `ui, desiredTarget, attachedId, attachedHeavy, started = nil, nil, nil, false, false` 줄 아래에 `breakingId = nil`.
  ```
- **Edit 확인 사례**

  ```text
  붙임(Hp 4/8, gui.Enabled) → `_onNodeBroken(id)` → `setTarget(nil)` → 0.3초 뒤 `gui.Enabled == false`. 순서를 뒤집어(`setTarget(nil)` 먼저)도 0.15초. 깨진 뒤 0.05초에 `NodeUi._refresh()`를 한 번 더 불러도(가방 속성 바뀜 흉내) 0.15초. 다음 노드가 있을 때: `setTarget(다음)`이면 바로 옮겨 붙고(`_attachedId() == 다음`) 0.3초 뒤에도 켜져 있다. 대상 없음 + HP 가득 노드는 즉시 숨김(기존 사례). T18 확인: K2-07.
  ```
- **위험**

  ```text
  낮음. 시뮬(lingerToken 시간표를 그대로 옮김): 깨짐이 먼저 오는 순서에서 지금 1.65초 → 고친 뒤 0.15초, 대상 내리기가 먼저 오는 순서는 지금도 0.15초. 가방 속성 변화가 일으키는 늦은 refresh도 같이 막는다.
  ```
- **메모**

  ```text
  UI 스펙 5.4의 '0.15초 페이드 후 해제'는 원래 구현이 페이드 없이 0.15초 뒤 즉시 숨김이다(고쳐도 같다). K2-07 기대값('0.15초 안에 사라진다')은 맞다.
  ```

#### N1

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ActionController.luau`
- 사전 점검의 판단: `4a`, 소유 T16
- **자리**

  ```text
  `Controller.Start`(664줄~, `E.touchPin = child(E.touchHint, 'Pin')` 줄 아래), `renderHints`(428줄~, `E.touchPin.Visible = hint == 'intro'` 줄)
  ```
- **바꿀 것**

  ```text
  문서의 고치는 법에 '이미 돌고 있으면 다시 시작하지 않는다'를 더한다. ① Start: `E.touchPin = ...` 다음에 `if E.touchPin ~= nil then local pulse = E.touchPin:FindFirstChild('Pulse'); if pulse == nil then pulse = Instance.new('UIScale'); pulse.Name = 'Pulse'; pulse.Parent = E.touchPin end; E.pinScale = pulse end`(이름이 `Scale`이 아니라 UIScaler가 안 건드린다. ShopController `startPulse`와 같은 방식). ② `renderHints` 위에 함수 둘: `stopPinPulse()` — `S.pinTween`이 있으면 pcall로 Cancel하고 nil로, `E.pinScale ~= nil`이면 `E.pinScale.Scale = 1`. `startPinPulse()` — `E.pinScale == nil or S.pinTween ~= nil or lowFx()`이면 그냥 돌아간다(이미 돌고 있으면 새로 시작하지 않는 것이 핵심), 아니면 `local P = M.Theme.Motion.Pulse`, `S.pinTween = TweenService:Create(E.pinScale, TweenInfo.new(P.Tween.Time / 2, P.Tween.Style, P.Tween.Direction, P.Repeats - 1, true), { Scale = P.Scale })`, `S.pinTween:Play()`(1.0 → 1.06 → 1.0을 3번 = 3초 뒤 멈춘다). ③ `renderHints`: `E.touchPin.Visible = hint == 'intro'` 아래에 `if hint == 'intro' then startPinPulse() else stopPinPulse() end`, `if show then ... end` 에 `else stopPinPulse()` 가지를 붙인다. ④ 시험용 이음매 두 줄(`Controller._E = E`, `Controller._renderHints = renderHints`)은 questions의 승인 뒤에.
  ```
- **Edit 확인 사례**

  ```text
  (이음매 승인 시) 가짜 UIState inputMode='Touch'·`S.hintKind = 'intro'`·`S.mode = 'Mine'`로 `_renderHints()`를 1초 안에 세 번 불러도 `S.pinTween`이 같은 객체다(다시 시작 안 함). `S.hintKind = 'none'`으로 한 번 더 부르면 `Pulse.Scale == 1`이고 `S.pinTween == nil`. LowFx면 트윈이 안 생긴다. 이음매가 없으면 'T18 확인': 터치 에뮬레이터 회차에서 `Hud.Canvas.TouchHint.Pin.Pulse.Scale`을 0.25초 간격으로 읽는다(3초 동안 1.0~1.06, 그 뒤 1.0).
  ```
- **위험**

  ```text
  낮음. 보기만 바뀌고 새 인스턴스는 UIScale 하나다. 허용 목록은 `StarterGui.Hud.**`(클래스 `*`)가 덮는다. UI 스펙 5.1의 '동시 맥동 2개 이하'는 시작 직후 TouchHint뿐이라 지킨다.
  ```
- **메모**

  ```text
  `TweenService`는 이 파일 위쪽에 이미 있다. 이펙트 줄이기를 맥동 중에 켜면 최대 3초 뒤 멈춘다(신호를 따로 잇지 않는다).
  ```

#### N2

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/HudController.luau`
- 사전 점검의 판단: `4a`, 소유 T16
- **자리**

  ```text
  `toCanvasDp`·`centerOf`(386~396줄) 바로 아래에 새 함수, `onSellResult`(923줄 `origin = origin or ...`), `onOreGained`(940줄 같은 줄)
  ```
- **바꿀 것**

  ```text
  문서의 고치는 법과 같은 계산이되 두 줄에 복붙하지 않고 함수 하나로 뺀다. `centerOf` 아래에 `local function fallbackOrigin(layerSize) local scaler = S.scaler; local s = if scaler ~= nil then scaler.current() else 1; return Vector2.new(layerSize.X / 2, layerSize.Y * 0.6) / s end`와 시험용 `Controller._fallbackOrigin = fallbackOrigin`. `onSellResult`와 `onOreGained`의 `origin = origin or Vector2.new(E.flyLayer.AbsoluteSize.X / 2, E.flyLayer.AbsoluteSize.Y * 0.6)`를 둘 다 `origin = origin or fallbackOrigin(E.flyLayer.AbsoluteSize)`로.
  ```
- **Edit 확인 사례**

  ```text
  `Controller._S.scaler = { current = function() return 1.5 end }` 뒤 `Controller._fallbackOrigin(Vector2.new(1920, 1080))` == (640, 432). `_S.scaler = nil`이면 (960, 648)(배율 1과 같다). 1.0이면 이전 값과 같다. 실제 비행은 T18 확인: K7-07(상인을 등진 채 판매).
  ```
- **위험**

  ```text
  낮음. 폴백 출발점(카메라 뒤에 상인·캐릭터가 있을 때)만 바뀐다. 계산은 `toCanvasDp`가 쓰는 배율과 같다.
  ```
- **메모**

  ```text
  K7-07이 인셋 때문에 어긋남을 찾으면(`WorldToViewportPoint`와 `AbsolutePosition` 차이) 그건 N2와 별개로 `worldToLayer`·`GuideController.step`에서 고치기 묶음이 본다.
  ```

### 2.3 FB 클라이언트 상점·목표·설정

맡은 스크립트: `StarterPlayer.StarterPlayerScripts.Client.Controllers.{ObjectiveController, SettingsController, ModalManager, ShopController}`. 행: P10, VT17-1, VT17-3, VT17-4, VT17-5, VT17-6, VT17-7.

#### P10

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ObjectiveController.luau`
- 사전 점검의 판단: `4a`, 소유 T17
- **자리**

  ```text
  `celebrate`(627줄~, 633줄 `theSfx().play('goal_done')`)
  ```
- **바꿀 것**

  ```text
  그 한 줄을 지운다. 위의 `local Theme = lib.Theme`와 아래 `local face = ui.face`는 그대로. `theSfx`는 `ui_click` 두 곳이 계속 쓴다(죽은 코드가 되지 않는다). 소리는 ToastController가 목표 토스트를 띄울 때 낸다(444줄).
  ```
- **Edit 확인 사례**

  ```text
  가짜 `sfx`(`_deps.sfx`)로 `Controller._celebrate()`를 부르면 play 호출 기록에 'goal_done' 0번이고, 흰 띠(`CelebrateClip`)와 체크(`CelebrateCheck`)는 그대로 생긴다. `Controller._onNotify('goal', 'toast.step_done')`는 true. 다른 키(`goal.skip` 등)는 false. T18 확인: K5-05(첫 판매로 3단계를 끝낼 때 소리 한 번).
  ```
- **위험**

  ```text
  낮음. 소리 시점이 토스트 표시 때로 바뀐다(C7). 필수(W3-73).
  ```

#### VT17-1

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/SettingsController.luau`
- 사전 점검의 판단: `4a`, 소유 T17
- **자리**

  ```text
  `onAttribute`(486줄), `flush`(422줄)
  ```
- **바꿀 것**

  ```text
  문서의 두 가지를 그대로. ① `onAttribute`: `server[key] = value` 다음 줄에 `if queue ~= nil then queue:baseline(key, value) end`. ② `flush()`: `if key ~= nil then awaiting[key] = value; theNet().fire('SettingsSet', key, value) end`에 `else` 가지를 붙여 `applyDerived()`와 `renderAllRows()`를 한 번 부른다(대기 값이 서버 값과 같아 조용히 버려진 경우에도 표시와 UIState를 서버 값에 맞춘다). ①이 본체이고 ②는 다시 그리기만 하는 안전망이다.
  ```
- **Edit 확인 사례**

  ```text
  `_deps`(player 가짜, clock 가짜, noSchedule)로: 속성 없이 `_initValues` → `Setting_LowFx = 1` 도착(`_onAttribute('LowFx')`) → `_userChange('LowFx', 0)` → 시계를 1.1초 앞으로 → `_flush()` → `SettingsSet('LowFx', 0)` 1건 전송, `UIState.get('lowFx') == false`. 같은 값 되돌리기: 서버 1 → 사용자가 0으로 끔 → 다시 1로 켬(대기 값 = 서버 값) → `_flush()`는 전송 0건이고 `_shown('LowFx') == 1`·UIState lowFx true. 정상 접속(속성이 Init 전에 있음)에서는 전과 같다. 패널을 열 때·접속 때 전송 0(조건 T17-1).
  ```
- **위험**

  ```text
  낮음. 전송은 이전처럼 사용자 입력 1건당 큐 한도 안(같은 키 1초, 전체 0.2초, 버킷 4)이다. 전송 경로를 새로 만들지 않는다.
  ```

#### VT17-3

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ModalManager.luau`
- 사전 점검의 판단: `4a`, 소유 T17
- **자리**

  ```text
  `firstSelectable`(183줄), `Start`(467줄)
  ```
- **바꿀 것**

  ```text
  문서의 고치는 법에 '이미 선택이 안에 있으면 다시 고르지 않는다'를 더한다. ① `firstSelectable`을 바꾼다: 위쪽에 `local PAD_FIRST = { { 'Canvas', 'Panel', 'Face', 'CardScroller' }, { 'Canvas', 'Panel', 'Face', 'Rows' }, { 'Canvas', 'Panel', 'Face', 'TabRail' } }`와 `local function findSelectable(root, gui, skipClose)`(root의 `GetDescendants()`에서 `inst:IsA('GuiObject') and inst.Selectable and isShownIn(inst, gui)`인 첫 것. skipClose이면 이름이 `HitArea`이고 부모 이름이 `CloseButton`인 것은 건너뜀)를 두고, `firstSelectable(gui)`는 PAD_FIRST를 차례로 `path(gui, table.unpack(route))`로 찾아 그 안에서 먼저 찾고, 없으면 `findSelectable(gui, gui, true) or findSelectable(gui, gui, false)`(닫기 단추는 마지막). ② `Start`의 `Controller._bind(thePlayerGui())` 아래에 `table.insert(connections, UIState.changed('inputMode'):Connect(function(mode) if mode ~= 'Gamepad' or current == nil then return end; local gui = refs.guis[current]; local selected = nil; pcall(function() selected = theGuiService().SelectedObject end); if gui ~= nil and not (selected ~= nil and selected:IsDescendantOf(gui)) then padSelect(gui) end end))`. 카드는 Selectable인 Frame이라 GuiObject로 찾는 것이 핵심이다(BuyButton은 `Selectable = false`).
  ```
- **Edit 확인 사례**

  ```text
  가짜 `guiService`(`_deps.guiService`)·`UIState.set('inputMode','Gamepad')`·사본 PlayerGui(Shop 트리 + 카드 2장 복제)로: 상점 `open('Shop')` → `SelectedObject`가 `Card_1`(첫 보이는 카드)이고 `CloseButton.HitArea`가 아니다. 설정 `open('Settings')` → 첫 보이는 Selectable 줄(`Rows` 아래). 카드가 없는 상점은 `TabRail`의 탭. `inputMode`가 MouseKeyboard로 열고(선택 nil) → `UIState.set('inputMode','Gamepad')` + `task.wait()` → 선택이 첫 카드. 이미 안에 선택이 있으면(다른 카드로 둠) 모드가 다시 Gamepad로 바뀌어도 그대로. 닫으면 `SelectedObject == nil`(기존). T18 확인: K4-09.
  ```
- **위험**

  ```text
  중간(엔진 동작 의존): Frame 선택 상태에서 A가 점프로도 가는지 모름(C10). `GetDescendants()` 순서는 만든 순서이고 카드는 CardScroller 안이라 닫기 단추보다 먼저 고른다. 이월 문서의 'LastInputTypeChanged가 InputBegan보다 늦으면 열 때 padSelect가 못 잡는' 경우도 ②가 같이 메운다.
  ```
- **메모**

  ```text
  점프하면 모달이 열린 동안 `ButtonA`를 ContextActionService로 Sink하는 바인딩을 고치기 묶음에서 더한다(패드 B `BACK_ACTION`과 같은 방식).
  ```

#### VT17-7

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ModalManager.luau`
- 사전 점검의 판단: `4a`, 소유 T17
- **자리**

  ```text
  `showVisuals`(250줄~, `local fade = ...` 아래 `if animate() and not (dim ~= nil and dim.Enabled) then`)
  ```
- **바꿀 것**

  ```text
  그 조건을 바꾼다: `local d = deps()` / `local tweenAllowed = not (d and d.noTween)`(이펙트 줄이기에서도 딤 페이드 0.1초는 한다, UI 스펙 5.9) / `if tweenAllowed and not (dim ~= nil and dim.Enabled) then`. 패널 떠오름(`popTween`)은 지금처럼 `animate()`일 때만 한다(아래 `if panel ~= nil and animate() and ...`는 그대로).
  ```
- **Edit 확인 사례**

  ```text
  `UIState.set('lowFx', true)` + `_deps.noTween = nil`로 `open('Shop')` → `dimmer.BackgroundTransparency`가 처음 1이고 0.05초 뒤 1과 목표 값 사이, 0.15초 뒤 `Theme.Shape.DimTransparency`. 패널 `Position`은 바로 원래 자리. lowFx가 아닐 때는 지금처럼 0.15초 페이드 + 패널 떠오름. `_deps.noTween = true`면 바로 목표 값(기존 시험이 쓰는 길). T18 확인: K4-10(눈으로).
  ```
- **위험**

  ```text
  낮음. 보기만 바뀐다. UI 스펙 5.9는 패널 페이드까지 읽힐 수 있다(C6).
  ```

#### VT17-4

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ShopController.luau`
- 사전 점검의 판단: `4a`, 소유 T17
- **자리**

  ```text
  `applyCard`(664줄, 728줄 `setBuyButton(...)` 호출), `handleReply`(1307줄, `local card = cards[tier]`), `_requestBuy`(1344줄, 스탬프·스크롤 가지)
  ```
- **바꿀 것**

  ```text
  ① `applyCard`의 `setBuyButton(action, view, spec, env.pending ~= nil and env.pending.tier == spec.tier, env.pending ~= nil)`을 `setBuyButton(action, view, spec, env.pending ~= nil and env.pending.tab == env.tab.id and env.pending.tier == spec.tier, env.pending ~= nil)`로(다른 탭의 같은 단계 카드가 '구매 중…'이 되지 않는다. 모든 단추 잠금은 그대로). ② `handleReply`의 `local card = cards[tier]`를 `local card = if currentTab == tab.id then cards[tier] else nil`로(흔들기는 `shake(nil)`이 바로 돌아온다). ③ `_requestBuy`의 `if outcome == 'ok' then`을 `if outcome == 'ok' and currentTab == tabId then`로(스탬프와 새 Next 카드 스크롤은 같은 탭일 때만. 아니면 토스트·소리만). ③은 VT17-5의 합친 모양 안에 들어간다.
  ```
- **Edit 확인 사례**

  ```text
  가짜 net(`invoke`가 0.2초 대기 후 `{ ok = true, code = 'OK', tier = 2, coins = 65 }`), 곡괭이 탭에서 `task.spawn(Controller._requestBuy, 'pickaxe', 2)` → 0.05초 뒤 `Controller._selectTab('bag')` → 가방 탭 카드 2의 BuyButton 글자가 '구매'(`shop.buy`)이고 '구매 중…'이 아니다, 모든 BuyButton `Active == false`(잠금 유지) → 응답 뒤 가방 카드 2의 `Stamp.Visible == false`. 같은 탭에서는 곡괭이 카드 2에 스탬프가 선다(기존). NoCoins 응답 + 탭 바꿈 → 가방 카드에 흔들기 없음. T18 확인: K4-08(네트워크 지연 회차).
  ```
- **위험**

  ```text
  낮음. 전송·잠금·재시도 규칙은 안 바뀐다(T17-2).
  ```

#### VT17-5

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ShopController.luau`
- 사전 점검의 판단: `4a`, 소유 T17
- **자리**

  ```text
  `_requestBuy`(1344줄~, `pending = { tab = tabId, tier = plannedTier }` 아래 `refresh()`와 응답 뒤 블록)
  ```
- **바꿀 것**

  ```text
  VT17-4 ③과 한 번에 합친 모양으로 쓴다. `pending = {...}`와 `local coinsBefore = coinsNow()` 다음: `local okWait, errWait = pcall(refresh)` / `if not okWait then warn('[SMT][Shop] 구매 대기 표시 오류 ' .. tostring(errWait)) end`. 그 아래 `local ok, reply = pcall(... invoke ...)`·`if not ok then reply = nil end`·`pending = nil`·`lastReplyAt = clock()`는 그대로. 이어 `local okReply, outcome = pcall(handleReply, tab, plannedTier, reply, coinsBefore)` / `if not okReply then warn('[SMT][Shop] 응답 처리 오류 ' .. tostring(outcome)); outcome = nil end`. 마지막 블록: `if ui ~= nil and isOpen() then local okAfter, errAfter = pcall(function() refresh(); if outcome == 'ok' and currentTab == tabId then playStamp(plannedTier); (nextTier 찾기와 scrollTo 그대로) end end); if not okAfter then warn('[SMT][Shop] 구매 뒤 표시 오류 ' .. tostring(errAfter)) end end` / `return outcome`. 구매 잠금(`pending`)은 응답이 올 때까지 그대로 유지된다.
  ```
- **Edit 확인 사례**

  ```text
  `Controller._ui().coinAmount`를 `Instance.new('Part')`로 바꿔(`.Text`를 쓰면 오류) `refresh()`가 던지게 한 뒤 `_requestBuy('pickaxe', 2)` → 가짜 net 호출이 1번 가고 반환 뒤 `_buyPlan`이 'pending'을 안 돌려준다: 시계를 0.6초 앞으로 보낸 뒤 두 번째 `_requestBuy`가 net을 다시 부른다(지금은 계속 'pending'). 응답 처리 오류(`Config` 한 칸을 nil로)에서도 `pending`이 풀려 있다.
  ```
- **위험**

  ```text
  낮음. 오류가 없으면 동작이 같다. pcall 안의 양보는 괜찮다. 표시 오류가 조용히 묻히지 않게 warn을 남긴다.
  ```

#### VT17-6

- 파일: `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ShopController.luau`
- 사전 점검의 판단: `4a`, 소유 T17
- **자리**

  ```text
  `onModalChanged`(1201줄, `elseif old == 'Shop' then` 가지)
  ```
- **바꿀 것**

  ```text
  `elseif old == 'Shop' then` 바로 아래, `if scrollTween ~= nil then` 앞에 `coinOverride = nil` 한 줄.
  ```
- **Edit 확인 사례**

  ```text
  속성 `Coins`=80, 응답 `coins = 65`로 `coinOverride = { value = 65, base = 80 }`을 만든 뒤 `_onModalChanged(nil, 'Shop')`(닫음) → 속성을 65 → 80으로 바꾼 뒤 `_onModalChanged('Shop', nil)`(열기)·머리 코인 글자가 80(지금은 65).
  ```
- **위험**

  ```text
  거의 없음.
  ```

**사전 점검(클라이언트)이 낸 범위, 합치는 순서, 자체 점검 규칙 (FA·FB 공통)**

- [클라이언트 4a 범위] 이월 문서 2장에서 처리가 `4a 고치기`이고 소유가 T15·T16·T17인 12행만 고친다: VT15-12, VT15-13, VT15-14, N1, N2, P10(=VT17-2=틈 1, 반드시), VT17-1, VT17-3, VT17-4, VT17-5, VT17-6, VT17-7. 고치는 파일은 CTL/MiningFeedback·NodeUi·ActionController·HudController·ObjectiveController·SettingsController·ModalManager·ShopController 8개뿐이다(CTL/ = departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/). 공개 함수의 이름·인자·반환, 리모트, 플레이어·노드 속성, 문구 키는 바꾸지 않는다. FireServer·InvokeServer를 한 줄도 더하지 않는다(서버로 가는 것은 전과 같이 NetClient 호출뿐이다). 새로 만드는 인스턴스는 ActionController의 `Hud.Canvas.TouchHint.Pin` 아래 UIScale `Pulse` 하나뿐이다(이름이 `Scale`이 아니라 UIScaler가 건드리지 않고, 허용 목록은 `StarterGui.Hud.**`가 덮는다). 줄 번호는 7b75fee 기준이니 함수 이름으로 찾는다. 새 기능은 넣지 않는다.
- [같은 파일에 고침이 여럿인 곳의 순서] MiningFeedback(VT15-13 → VT15-12): 먼저 VT15-13(상수 `BROKEN_IGNORE_SECONDS`·`BROKEN_KEEP_SECONDS`, 상태 `brokenAt`, `playBreak`의 기록과 MaxHp 대체 숫자, `onMineHit` 앞부분, `_reset`)을 하고, 그 위에 VT15-12(`_newMatcher`의 `noteEarly`·`takeEarly`, `onMineHit` else 가지, `onSwing`)를 한다. 합친 `onMineHit`의 모양: 내 타격이 아니면 return → `brokenAt[nodeId]`가 1초 안이면 return → `take` → 예측이 이미 났으면 숫자만 → 아니면 `if entry ~= nil then entry.cancelled = true elseif feel().predictedImpact == true then getMatcher().noteEarly(nodeId, nowSeconds()) end` 뒤 `playHit`. ShopController(VT17-6 → VT17-4 → VT17-5): VT17-6(한 줄) 먼저, `applyCard`와 `handleReply`의 VT17-4, 마지막에 `_requestBuy`를 VT17-4 ③과 VT17-5를 합친 한 모양으로 한 번에 고친다(첫 `refresh`를 pcall, 응답 처리와 구매 뒤 표시도 pcall, 스탬프·스크롤은 `currentTab == tabId`일 때만, `pending = nil`·`lastReplyAt`은 지금 자리 그대로). ModalManager(VT17-7 → VT17-3): 서로 다른 함수라 순서는 상관없다. 나머지 다섯 파일은 한 행씩이다.
- [자체 점검 규칙] 클라이언트 사본에서는 `Init`·`Start`를 부르지 않는다(결정 문서 2.6). 시험용 이음매는 `_`로 시작하는 이름만 더한다(ActionController `_E`·`_renderHints`, HudController `_fallbackOrigin`. 승인된 경우). `UIState` 신호 핸들러는 `task.spawn`으로 돌므로 `UIState.set` 뒤에는 `task.wait()`를 한 번 둔다. 고친 모듈은 `Clone`해서 require한다(require 캐시). 가짜 시계·대기열(`_deps.now`·`delay`)을 쓰는 모듈은 그것으로 시간을 보낸다. 반드시 시험할 사례: VT15-12(MineHit을 스윙 0.05초 전에 주면 'hit' 합계 1번, 주 경로 5종 그대로), VT15-13(순서를 뒤집어도 글자 하나, 'hit' 0번), VT15-14(깨진 뒤 0.3초에 `gui.Enabled == false`, 순서를 뒤집어도 같다), VT17-4·5(대기 중 탭 바꿈에서 다른 탭 카드에 '구매 중…'·스탬프 0, `refresh` 오류를 넣어도 그 뒤 구매가 잠기지 않음), VT17-1(늦게 온 속성 뒤 끄면 `SettingsSet` 1건). 고친 파일 8개마다 RT-57을 다시 돌려 FAIL 0을 보고한다(금지 토큰·8자리 숫자·`Random.new`·직접 호출 없음). 미러를 먼저 고치고 Studio를 맞춘 뒤 서명을 다시 잰다(PM이 4a 검수 뒤 T18 시작 요약 값을 다시 적는다).

사전 점검(클라이언트)이 찾은 작은 문제 가운데 4a와 관계있는 것:

- `C1`(N1): 이월 문서의 N1 고치는 법은 'renderHints에서 intro일 때 트윈을 시작'이라고만 적었다. renderHints는 언어·입력 방식이 바뀔 때 다시 불리고, Sell 모드에서는 recompute가 0.15초마다 부른다. 그대로 쓰면 불릴 때마다 트윈이 처음부터 다시 시작해 1.06배 3번을 못 채우고 끊겨 보인다(T18이 fillBag으로 판매 모드를 만들고 힌트 구간에 들어가면 보일 수 있다). → 트윈이 이미 돌고 있으면 다시 시작하지 않는 검사(`S.pinTween ~= nil`)와, 힌트가 숨을 때 Cancel + Scale 1로 되돌리는 정리를 넣는다(fixes N1 그대로).
- `C2`(VT15-12): 문서의 `takeEarly`는 '창을 지난 것은 버린다'만 적었다. 스윙이 더 안 오면(손을 뗌 등) '맞는 예측 없이 낸 MineHit' 기록이 남는다. 크기는 작지만(초당 최대 6개, 창 0.25초) 정리 자리가 한 곳뿐이다. → `noteEarly`에서도 새 기록 시각보다 창 이상 오래된 것을 버린다. 목록은 늘 2~3개 안이다(fixes VT15-12).
- `C3`(VT17-3): 문서의 '입력 방식이 Gamepad가 되면 padSelect를 다시 부른다'를 그대로 쓰면, 마우스를 살짝 건드렸다가 패드로 돌아올 때마다 선택이 첫 카드로 돌아간다. 또 처음 선택이 첫 카드(보통 이미 가진 1단계)라서 열 때 가운데로 끌어온 '다음!' 카드와 다르다. → 이미 이 화면 안에 선택이 있으면(`SelectedObject:IsDescendantOf(gui)`) 다시 고르지 않는다. '다음!' 카드 우선은 이번에 하지 않는다(questions, fixes VT17-3b).
- `C4`(N1·N2): 화면 참조 표 `E`가 모듈 지역이고 이음매가 없어서, Start를 부르지 않는 Edit 자체 점검(결정 문서 2.3의 13)으로는 N1(Pin 맥동)과 N2(폴백 출발점)를 시험할 수 없다. 이월 문서 4.4의 'Edit 사례는 2장 칸의 것을 그대로 쓴다'는 이 두 행에 해당하는 사례가 2장에 없다. → `_`로 시작하는 시험용 이음매를 더한다: ActionController `_E`·`_renderHints`, HudController `_fallbackOrigin(layerSize)`(순수 함수로 빼서 두 곳이 같이 쓴다). 공개 계약은 그대로다. 허용하지 않으면 두 행은 'T18 확인'만으로 닫는다.
- `C5`(VT15-12): 고친 뒤에는 이 문장이 맞지 않는다. 시뮬에서 격자 간격 0.5초·왕복 0.26~0.35초는 고치면 한 번이 된다. 남는 것은 왕복이 창(0.25초) 가장자리 ± 지터인 구간뿐이다(지터 ±0.05초, 왕복 0.25초에서 타격의 약 24%). → K2-05 기대값을 '연출 수 − 서버 타격 수 ≤ 1(왕복 0.25초 근처 ± 지터에서는 일부 두 번이 남을 수 있다)'로 적는다. 창(`Play.Feel.matchWindowMs`)을 넓혀도 가장자리만 옮겨 가므로 이번에는 건드리지 않는다(questions).
- `C6`(VT17-7): 이월 문서의 고치는 법은 딤(뒤 어둡게)만 0.1초 페이드하고 패널은 바로 켠다. UI 스펙 5.9는 '모달 전환 = 페이드 0.1초'라서 패널까지 페이드하라는 뜻일 수 있다(패널이 CanvasGroup이 아니라 한 번에 못 한다). → 딤 페이드만으로 승인하고 T18 K4-10에서 눈으로 본 결과를 적는다. 패널 페이드는 2주 차로 넘긴다.
- `C7`(P10): 소리를 토스트 한 곳으로 모으면 소리가 토스트가 뜨는 때에 난다. 첫 판매는 토스트가 영수증 때문에 0.6초 미뤄지고(`receiptBusy`), 토스트가 3개 떠 있으면(`toastMax` 3) 대기열에서 더 기다리므로 카드 축하(흰 띠)보다 소리가 늦을 수 있다. 서로 다른 단계의 goal 토스트는 중복 키가 key + params.id라 합쳐지지 않는다(소리 누락은 없다). → 받아들인다(W3-73 결정). T18 K5-05에서 첫 판매의 소리 시각을 적는다.
- `C8`(관찰 1): 우리 코드는 카메라 속성·줌·가림 모드를 하나도 쓰지 않는다(`CameraType`·`CameraSubject`·`DevCameraOcclusionMode`·`CameraMaxZoomDistance`·`CameraMinZoomDistance`·`LocalTransparencyModifier` 줄 검색 0). 엔진 기본 카메라가 불투명하고 CanCollide인 부품에만 막힌다고 기억하는데(못 확인), 디자인 키트 머리 주석은 가판 23부품을 충돌·질의 없는 장식이라고 적었다. 그래서 카메라를 당기는 것이 가판이 아닐 수 있다(추정: 충돌 있는 키오스크 Base·Counter, 광장 테두리 등). 이월 문서 7.1과 HANDOFF는 '가판 구조물에 가려'라고 적었다. → 코드로 고치지 않는다. T18이 서 있던 자리, 머리와 카메라 사이 거리, 머리에서 카메라 쪽으로 쏜 Raycast의 맞은 부품(경로·CanCollide·CanQuery·Transparency)을 기록하고, 디자인 고치기에서 그 부품을 손본다.
- `C9`(관찰 2): PC·패드 Shop 모드에서 KeyHint는 아무것도 안 보인다(가지가 bubble·Sell·intro뿐). `onInteract`는 상인 12스터드 밖이면 그냥 돌아와서 가판 앞 E는 무반응이다(상인 12·가판 10 기준으로 대략 x 5.8~12(z = −38 선, HRP 높이를 가정한 어림)에서만 둘 다 닿는다). `key.shop`('B')은 정의만 있고 쓰는 곳이 0이다. 결정 문서 T16 (가) 8은 KeyHint 키를 `mine.hint.mouse`·`key.mouse_left`·`key.interact`·`sell.action_amount`로 한정했다. PC에서 상점을 알리는 다른 길은 사이드 메뉴의 금색 상점 버튼과 목표 카드의 '상점 열기' 칩(4·5·7단계)이다. → 설계대로이므로 4a에 넣지 않는다(questions). 필요하다고 정하면 fixes C-OBS2(6줄, 기존 문구 재사용)를 고치기 묶음에 넣는다.
- `C10`(VT17-3): 고친 뒤에는 선택되는 것이 Frame(Selectable 카드)이라, 이때 패드 A가 점프로도 가는지는 엔진 동작이라 모른다(지금은 닫기 단추가 선택돼 A가 단추를 눌러서 점프 문제가 안 보였다). K4-09가 '그때 캐릭터가 점프하지 않는다'를 이미 본다. → T18 K4-09에서 확인한다. 점프하면 모달이 열린 동안 `ButtonA`를 ContextActionService로 Sink하는 바인딩을 패드 B(`BACK_ACTION`)와 같은 방식으로 고치기 묶음에 넣는다. `onPadButton`은 `UserInputService.InputBegan`을 쓰고 gameProcessed를 보지 않으므로 Sink해도 구매 입력은 그대로 온다.

### 2.4 FD 디자인: SpireBack 옮기기 (Studio 사용)

맡은 것: Studio `Workspace.Zone1.Secrets`(키트 `45_secrets` 다시 실행), design 레포의 `build/45_secrets.luau`, `build/README.md`, `build/99_validate.luau`(머리 주석 한 단어), `docs/zone1-level-design-z5.md`. 행: VDZ-2, VDZ-3, VDZ-4. UI 스펙과 레벨 디자인 본문은 DOC가 고친다(건드리지 않는다).

#### FD-VDZ-2

- 파일: `departments/design/build/45_secrets.luau`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  43줄 CACHES의 SpireBack 줄 x, 94줄 ROCKS.SpireBack의 Rock1 x, 15줄 머리 주석 좌표
  ```
- **바꿀 것**

  ```text
  x 0 → -2.5, Rock1 x -4.5 → -7.0, 주석 (0, -318) → (-2.5, -318). 다른 세 상자·턱·디딤돌은 그대로. lib/00_common + data/zone1_layout + 45_secrets를 이어 붙여 Edit에서 다시 돌린다(Secrets만 바꿔 끼움).
  ```
- **Edit 확인 사례**

  ```text
  Secrets 해시 8cb52adb/69가 새 값/69로 바뀌고 세 번 돌려도 같다. SpireBack 11부품(상자 10 + Rock1)이 부품별 (-2.5, 0, 0)만 이동, 나머지는 CFrame 그대로. 15축 분리축으로 절벽 면·소품·랜드마크 겹침 0, 가장 가까운 절벽 면 1.38. 99_validate 기본 RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0(③ 행의 길 최소가 13.24). 지문 X 합 -6669.09.
  ```
- **위험**

  ```text
  낮음(Secrets 폴더만 교체). 바위를 안 옮기면 상자와 0.22로 붙고 상자 앞 왼쪽 자리가 바위 안에 든다.
  ```

#### FD-VDZ-3

- 파일: `departments/design/docs/zone1-level-design-z5.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  86줄(6장 5번), 16·19·50·82·84줄(SpireBack 좌표·값·알려진 문제)
  ```
- **바꿀 것**

  ```text
  '키트 인스턴스 수(69 + Secrets 폴더 자신)' → '키트 인스턴스 수(자손 68 + Secrets 폴더 자신 = 69)'. 16·19·50·82줄은 새 좌표와 값으로(promptAdditions 4a 부록 항목).
  ```
- **Edit 확인 사례**

  ```text
  문서의 숫자가 Studio 실측과 같다(자손 68: Part 51, Model 8, Attachment 4, Folder 5). git diff로 다른 절이 안 바뀐 것을 본다.
  ```
- **위험**

  ```text
  낮음(문장만)
  ```

#### FD-VDZ-4

- 파일: `departments/design/build/99_validate.luau`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  8줄 머리 주석 '(웨이브 3에 뒤 다섯을 더했다)'
  ```
- **바꿀 것**

  ```text
  '다섯' → '여섯'(더한 이름 Secrets·Landmarks·Props·Ores·Pickaxes·SpawnLocation). 다른 줄은 한 글자도 안 바꾼다.
  ```
- **Edit 확인 사례**

  ```text
  길이 55623·줄 수 811 그대로, crc32만 바뀐다. README 서명 갱신. 기본 실행 53/0/0/0.
  ```
- **위험**

  ```text
  없음(주석)
  ```

**사전 점검(디자인)이 낸 값과 문장**

- [SpireBack 옮기기(W3-76). 값은 사전 점검이 Studio에서 15축 분리축으로 계산했다] departments/design/build/45_secrets.luau에서 세 곳만 고친다. ① 43줄 CACHES의 SpireBack 줄: x = 0 → x = -2.5(z -318, y0 0.56, front 0 그대로). ② 94줄 ROCKS.SpireBack의 Rock1: x -4.5 → -7.0(z -314.5, 크기·기울기·색 그대로. 상자만 옮기면 바위와 상자 사이가 0.22뿐이고 상자 앞 왼쪽 자리 (-3.0, -313.5)가 바위 안에 든다). ③ 15줄 머리 주석 'SpireBack (0, -318)' → '(-2.5, -318)'. 다른 세 상자·턱·디딤돌은 건드리지 않는다. 키트는 lib/00_common + data/zone1_layout + 45_secrets를 이어 붙여 README 방식으로 돌린다(Secrets만 바꿔 끼움).
- [SpireBack 검증 기대값. 사전 점검이 옛 자리 (0, -318)에서 이월 문서 값 LidTop 1.08·LidRidge 0.81·Chest 0.56·Deco3 0.41·Glint2 0.04를 같은 방법으로 먼저 재현했다. 방법: 상자 10부품과 Rock1을 가까운 Cliffs.Faces 6개·Props·Landmarks 파트와 직육면체 15축(각 3 + 외적 9) 검사, 간격 = max(|d·축| - (r1 + r2))] 새 자리 기대: ① 절벽 면 장식과 겹침 0, 가장 가까운 간격 1.38(Deco4와 F_13_4_1). ② 길 중심선 13.24(최소 거리가 13.0 → 13.24로 바뀐다), 노드 38.8, 소품·랜드마크 3차원(상자 중심, 99_validate 방식) 8.51(CrystalSpire/Shard5), Rock1과 CrystalSpire/Rock3 2.48. ③ 상자 뒤쪽 모서리 둘이 광장 바깥 판(반지름 15, 중심 (0, -304))보다 0.77·0.22 밖이라 슬랩(0.40)보다 0.16 위에 뜨는 모서리가 있다(절벽 쪽이라 가려진다, 받아들인다). ④ Secrets 해시 8cb52adb/69가 바뀐다(인스턴스 69 그대로, 새 값은 돌려야 안다. 세 번 돌려 같은 값). 나머지 열한 곳은 README 웨이브 3 값 그대로. ⑤ SpireBack 11부품(상자 10 + Rock1)은 부품별로 (-2.5, 0, 0)만 옮겨졌고 다른 세 상자·바위·턱·디딤돌 CFrame은 그대로. ⑥ 99_validate 기본 RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0(③ 행 상세의 길 최소가 13.24). ⑦ 지문(이월 7.3): BasePart 1,449 그대로, X 합 -6641.59 → -6669.09(11 × -2.5), Y·Z 합 그대로(Vector3로 더하면 Z가 ±0.1 흔들린다). ⑧ 화면(카메라 잠금): 동쪽 (7, 5, -311)에서 상자를 본다. 어느 부분도 절벽 면 장식에 안 묻히고 반짝이 둘 (-2.5, 5.46, -318)·(-2.0, 6.26, -318)이 벽에 안 걸린다.
- [Z5 부록 문장(departments/design/docs/zone1-level-design-z5.md). 지금 문장 → 고칠 문장] ① 16줄 SpireBack 표 행 '| SpireBack | **(0, −318)** | … | 40.2 / 13.0 / 8.15(CrystalSpire/Shard5) / 4.0 | 수정 첨탑 뒤. 브리프의 (0, −314)에서 옮겼다(W3-50): …' → '**(−2.5, −318)** … 38.8 / 13.24 / 8.51(CrystalSpire/Shard5) / 4.0 | 수정 첨탑 뒤. 브리프의 (0, −314)에서 (0, −318)로(W3-50), 웨이브 4a에서 (−2.5, −318)로(W3-76) 옮겼다. (0, −318)은 상자 뒤 오른쪽이 절벽 면 장식 Cliffs.Faces.F_13_4_1에 묻혔다(분리축 겹침 LidTop 1.08). 지금은 겹침 0이고 가장 가까운 절벽 면 장식까지 1.38이다. 바위 1개(−7.0, −314.5)가 서쪽 시선을 가린다'. ② 19줄 '(0, −318)은 … 판 가장자리는 z −319.0, 상자 뒷면은 −319.2)' → '(−2.5, −318)은 첨탑 앞 광장 SpirePlaza의 바깥 판(윗면 0.56, 장식, 충돌 없음) 위라서 바닥 y를 0.56으로 했다. 상자 중심은 판(반지름 15, 중심 (0, −304)) 안쪽 0.78이고 뒤쪽 모서리 둘이 판 밖으로 0.77·0.22 나가 슬랩(0.40)보다 0.16 위에 뜬다(절벽 쪽이라 가려진다)'. ③ 50줄 '길 최솟값 13.0(SpireBack)' → '13.24(SpireBack)'이고 끝에 '절벽 면 장식(Cliffs.Faces)과의 겹침은 이 검사에 없어 분리축으로 따로 쟀다(SpireBack 최소 간격 1.38)' 추가. ④ 82줄 6장 1번 '**SpireBack 상자 뒤 오른쪽이 절벽 면 장식과 겹친다(PM 확인 필요)**…' 전체 → '**SpireBack 상자와 절벽 면 장식(해결, 웨이브 4a, W3-76)**. 웨이브 3의 (0, −318)은 상자 뒤 오른쪽이 Cliffs.Faces.F_13_4_1(중심 (6.53, 7.0, −323), 13 × 11 × 8, 10도 돌림, 앞 왼쪽 모서리 (0.82, −317.93))에 묻혔다. 상자와 가림 바위를 x −2.5만큼 옮겨(상자 (−2.5, −318), 바위 (−7.0, −314.5)) 겹침 0, 가장 가까운 절벽 면 장식까지 1.38이 되었다. T18 K8-06이 동쪽 (7, 5, −311)에서 화면으로 다시 본다.' ⑤ 84줄 'SpireBack(새 좌표)' → 'SpireBack(−2.5, −318)'. ⑥ 86줄 6장 5번 '키트 인스턴스 수(69 + Secrets 폴더 자신)' → '키트 인스턴스 수(자손 68 + Secrets 폴더 자신 = 69)'. ⑦ 3줄 머리의 'PM이 웨이브 끝에 본문 §6.3(빌드 스크립트 표)과 §2.8(태그 표)로 합친다' → '웨이브 4a에 디자인팀이 본문 §6.3과 §2.8에 요약을 합쳤다(W3-78). 이 파일은 상자 모양·턱·디딤돌·거리의 원본이다'.
- [build/README.md와 99_validate 서명] README 162줄 '`SpireBack`은 (0, −314)에서 (0, −318)로(W3-50)' → '… (0, −318)로(W3-50), 웨이브 4a에서 (−2.5, −318)로(W3-76)'. 172줄 '알려진 문제 하나(PM 확인 필요): …' → '(해결, 웨이브 4a) 상자와 가림 바위를 x −2.5만큼 옮겨 겹침 0, 가장 가까운 절벽 면 장식까지 1.38(분리축)'. 167줄은 웨이브 3 값이라 그대로 두고 그 아래에 웨이브 4a 절(새 Secrets 해시, 45_secrets 새 서명, 99_validate 새 crc)을 더한다. 서명: 45_secrets.luau 9950 | 146 | c838db99 → 9956 | 146 | 새 crc(좌표 두 군데 +3자씩), 99_validate.luau 55623 | 811 | 53bbc688 → 길이·줄 수 그대로 새 crc(머리 주석 8줄 '다섯' → '여섯', 바이트 수가 같다). python -I -c "import sys,zlib;b=open(sys.argv[1],'rb').read();print(len(b),b.count(10),format(zlib.crc32(b)&0xffffffff,'08x'))" <파일>로 잰다. 99_validate는 주석 한 단어만 바꾸고 로직·다른 줄은 한 글자도 안 바꾼다.

- Z5 부록 파일 머리 3줄에 '웨이브 4a에 요약을 레벨 디자인 본문 6.3에 합쳤다. 상자 모양·턱·디딤돌·거리의 원본은 이 파일이다'를 적는다(W4-12).

### 2.5 DOC 디자인 문서 갱신 (Studio를 쓰지 않는다)

맡은 것: design 레포의 `docs/ui-ux-spec.md`와 `docs/zone1-level-design.md` 둘뿐이다. 행: D1 (1)~(3), VT15-11 (4), V12-07(레벨 디자인 문장), W3-78 합치기, 낡은 UI 스펙 문장 일곱 곳. 코드와 Studio는 읽기만 한다(문서를 지금 코드에 맞춘다). `SpireBack`의 새 좌표는 W4-11의 값(상자 (−2.5, −318), 바위 (−7.0, −314.5))을 쓰고, 해시처럼 FD가 돌려야 아는 값은 적지 않는다(README를 가리킨다).

#### FD-D1-1

- 파일: `departments/design/docs/ui-ux-spec.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  5.6.3 영수증 트리(889~893줄)
  ```
- **바꿀 것**

  ```text
  판 Size (0,200,0,160) → (0,240,0,200)과 Card·Root·Pop 줄을 코드(SellReceipt._buildCard)대로(promptAdditions 4a UI 스펙 항목 ③).
  ```
- **Edit 확인 사례**

  ```text
  SellReceipt.luau 26~29줄·270~278줄과 대조
  ```
- **위험**

  ```text
  낮음
  ```

#### FD-D1-2

- 파일: `departments/design/docs/ui-ux-spec.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  5.10.1 표 아래 불릿, 6.2 트리(1297~1298줄)
  ```
- **바꿀 것**

  ```text
  토스트 칸 구조(Toast_<id> Frame + Group CanvasGroup) 추가
  ```
- **Edit 확인 사례**

  ```text
  ToastController.luau 400~420줄과 대조
  ```
- **위험**

  ```text
  낮음
  ```

#### FD-D1-3

- 파일: `departments/design/docs/ui-ux-spec.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  5.5.2 833줄
  ```
- **바꿀 것**

  ```text
  '56×72dp' → '120×72dp'(이름 칩 폭 96)
  ```
- **Edit 확인 사례**

  ```text
  GuideController.luau 25줄 PIN_W, PIN_H = 120, 72
  ```
- **위험**

  ```text
  낮음
  ```

#### FD-VT15-11

- 파일: `departments/design/docs/ui-ux-spec.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  5.4 트리(771~781줄), 표 785줄, 791줄
  ```
- **바꿀 것**

  ```text
  World_NodeHp·World_FloatText 구조(Scale + Root, Pop, HeavyChip, 닻 파트 Adornee)
  ```
- **Edit 확인 사례**

  ```text
  NodeUi._build 245~300줄, MiningFeedback.buildFloat 375~415줄과 대조
  ```
- **위험**

  ```text
  낮음
  ```

#### FD-V12-07

- 파일: `departments/design/docs/zone1-level-design.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  649·753·737·1193줄
  ```
- **바꿀 것**

  ```text
  UI가 템플릿 HalfHeight를 읽는다는 문장 네 곳을 '노드 경계 상자 윗면 + 1.4, 닻 파트'로(이월 5.3은 649·753만 적었다)
  ```
- **Edit 확인 사례**

  ```text
  NodeUi.luau 10줄·521줄, NodeService 복제본에서 속성 삭제(418~420줄)와 대조
  ```
- **위험**

  ```text
  낮음
  ```

#### FD-W3-78-merge

- 파일: `departments/design/docs/zone1-level-design.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  6.3 키트 표·그림, 2.8 태그 표(Cache 행), 머리 버전, 부록 F 변경 기록
  ```
- **바꿀 것**

  ```text
  요약 합치기 약 25줄(Q-08 기본값). 부록 파일은 남기고 머리 3줄만 '웨이브 4a에 요약을 본문에 합쳤다'로.
  ```
- **Edit 확인 사례**

  ```text
  본문의 숫자(SpireBack 좌표·해시·51부품·인스턴스 69)가 Studio·README와 같다
  ```
- **위험**

  ```text
  낮음
  ```

#### FD-STALE-7

- 파일: `departments/design/docs/ui-ux-spec.md`
- 사전 점검의 판단: `4a`, 소유 디자인팀
- **자리**

  ```text
  6.4(1384·1387줄), 5.10.3(1213·1214·1162줄), 5.6.1(884줄), 2.3(170~188줄), 3.7(441~455줄), 5.8.3(1089~1101줄), 8.7(1689~1710줄)
  ```
- **바꿀 것**

  ```text
  결정 문서 7장 '계획 밖 문서'의 낡은 문장 7곳(promptAdditions 4a)
  ```
- **Edit 확인 사례**

  ```text
  각 문장을 해당 컨트롤러 코드와 대조
  ```
- **위험**

  ```text
  낮음
  ```
- **메모**

  ```text
  우선순위 낮음. 4a 시간 안에 안 끝나면 T19 전으로.
  ```

**사전 점검(디자인)이 낸 문장 목록**

- [UI 스펙 문장(departments/design/docs/ui-ux-spec.md). 코드가 맞고 문서가 옛 것. 지금 문장 → 고칠 문장] ① 5.4 771~772줄 'World_NodeHp (BillboardGui, PlayerGui 직속, Size (0,120,0,44), AlwaysOnTop = true, MaxDistance = 40, StudsOffsetWorldSpace = (0, 노드 반높이 + 1.4, 0), Active = false)' → 'World_NodeHp (BillboardGui, PlayerGui 직속, Size (0,120,0,44), AlwaysOnTop = true, MaxDistance = 40, LightInfluence = 0, Active = false, Adornee = Workspace.ClientFx의 닻 파트 NodeHpAnchor(노드 경계 상자 윗면 + 1.4에 놓는다))'. 트리 자식 '├─ Scale UIScale / ├─ NameChip / └─ HpTrack' → '├─ Scale UIScale(BillboardGui 직계, UIScaler가 쓴다) / └─ Root Frame 120×44(오프셋 크기, 가운데 기준) ─ Pop UIScale(PopIn 0.85→1·PopOut 1→0.92용, 이름이 Scale이 아니라 UIScaler가 안 쓴다) · NameChip · HpTrack · HeavyChip(자리 부족 칩, 기본 숨김)'(NameChip·HpTrack 아래 줄은 그대로). 785줄 표 '| 대상 지정 | `Adornee` = 노드, …' → '`Adornee` = 닻 파트(노드 위 1.4)를 그 노드로 옮겨 붙임, …'. 791줄 '**떠오르는 숫자** (`World_FloatText` 풀 8개)' 아래에 'BillboardGui 180×70(MaxDistance 90) 직계 Scale + Root(Frame 180×70, 가운데 기준) 아래 Main·Sub, 닻 파트 FloatAnchor 8개(Workspace.ClientFx)' 한 줄. ② 5.5.2 833줄 '56×72dp: `Pin` 36 + 이름 칩(Bold 12) + 거리(Caption 12).' → '120×72dp: `Pin` 36 + 이름 칩(Bold 12, 폭 96) + 거리(Caption 12).' ③ 5.6.3 891~893줄 'World_SellReceipt (BillboardGui, 상인 머리 위 +4스터드, Size (0,200,0,160), …)' → 'Size (0,240,0,200)'. '└─ Card (Plate Navy, AnchorPoint (0.5,1), Position (0.5,0,1,0), Size (1,0,0,0), AutomaticSize = Y)' → '├─ Scale UIScale / └─ Root CanvasGroup(1,1, 가운데 기준) ─ Pop UIScale · Card (Plate Navy, 폭 200 × 높이는 줄 수로 계산, AnchorPoint (0.5,1), Position (0.5,0,1,−20))'이고 한 줄 '판은 카드 폭 200에 사방 투명 여백 20을 더한 240×200이고 카드 아래 끝이 판 아래에서 20 위다(외곽선 3과 합계 팝 1.3배가 잘리지 않게)'. ④ 5.10.1 '작은 토스트 240×36(Plate), …' 불릿 아래에 '칸 구조: ToastStack의 직계는 투명 Frame Toast_<id>(240 × 종류별 높이)이고 그 안에 CanvasGroup Group(Position (−16,−8), Size (1,32,1,16))이 내용을 가운데에 둔다(외곽선·배너 팝이 안 잘리게 사방 여백). 퇴장 페이드의 GroupTransparency는 Group에 건다.' 불릿 추가. 6.2 1297~1298줄 'ToastStack Frame, AnchorPoint (0.5,0), Position (0.5,0,0,122), 폭 240, 높이 자동, UIListLayout(세로, 가운데, 간격 6)' 아래에 '└─ Toast_<id> Frame(투명, 240 × 템플릿 높이) ─ Group CanvasGroup(Position (−16,−8), Size (1,32,1,16))' 줄.
- [UI 스펙 낡은 문장 7곳(결정 문서 7장 '계획 밖 문서'). 우선순위 낮음, 4a 시간 안에 안 끝나면 T19 전] ① 6.4 1384줄 HudController 행 '`SettingsController.open`' → '`ModalManager.open("Settings")`'(HudController.luau 1142줄). 1387줄 GuideController 행 '`Setting_Guide`' → '`UIState.guideOn`'(설정 Guide의 속성 Setting_Guide를 UIState가 읽는다). ② 5.10.3 1214줄 '+ HUD 준비 완료 +' 삭제(닫힘 조건 = DataLoaded + 캐릭터 스폰 + 최소 표시 1.0초). 1213줄 '`빌드 v0.1`'과 1162줄 '빌드 v0.1 · 서버 ab12cd'는 예시 글자라 '빌드 <PlaceVersion> · 서버 <JobId 앞 6자 또는 studio>(Studio Play는 PlaceVersion 0)'로. ③ 5.6.1 884줄 'PC `E`·패드 `X`로 판매를 요청해 `Empty`가 오면 `Shake` + 토스트 …' → '빈 가방이면 서버에 보내지 않고 로컬에서 Shake + 토스트 toast.nothing_to_sell로 처리한다'. ④ 2.3 170~188줄 의사코드 'computeScale(workspace.CurrentCamera.ViewportSize.Y, UIState.inputMode, UIState.userScale)' → 'UIScaler.bind(source)로 받은 source.get("inputMode")·get("userScale")로 계산(source = { get, changed }, UIScaler.luau 머리 주석)'. ⑤ 3.7 441~455줄 효과음 표 아래에 '등록한 쪽: T15 swing·hit·break·break_one·bag_add, T16 sell_cha·bag_full·ui_click·ui_open·ui_close·ui_deny·ui_tick·goal_done, T17 ui_buy' 한 줄. ⑥ 5.8.3 1089~1101줄 표 '진행 표시' 칸의 '가격 칩 15·25·80' → 'Row3는 check.path로 정한다: Stats.TotalOres·Stats.OreCounts.*·Zones.TeaserPeak = 진행 막대 현재/목표, Stats.BagFulls = 가방 kg 막대, Gear.BagTier·Gear.PickaxeTier = 코인/가격 막대, 그 밖 = NextPreview. 가격 칩 요소는 없다(W3-40)'(ObjectiveController.luau 7~9줄). ⑦ 8.7 1689~1710줄: 한 표에 섞인 Core 키(loading.*, kick.generic = Strings/Core.luau)와 settings.* 키(Strings/Settings.luau)를 두 표로 나누고, `settings.button_size` 칸 '채굴 버튼 크기 (보통·크게는 `settings.opt.*` 재사용)'를 '채굴 버튼 크기'로 줄여 괄호 설명은 표 아래 한 줄로.
- [레벨 디자인 문장(departments/design/docs/zone1-level-design.md). 지금 문장 → 고칠 문장] ① 649줄 끝 '템플릿 자체의 속성 `Width`, `HalfHeight`는 UI가 읽는다' → '노드 복제본에는 템플릿 전용 속성(`Width`·`HalfHeight`·`Variant`)을 남기지 않는다. UI는 이 셋을 읽지 않고 노드 경계 상자로 위치를 잡는다'. ② 753줄 '`Adornee = 노드 모델`, `StudsOffsetWorldSpace = (0, 노드 반높이 + 1.4, 0)`. **노드 반높이 = 템플릿 속성 `HalfHeight`**(돌 1.05, 석탄 1.3, 구리 1.8), 그러므로 …' → '`Adornee` = `Workspace.ClientFx`의 닻 파트 `NodeHpAnchor`(노드 경계 상자 윗면 + 1.4에 놓는다). 그러므로 …'(뒷 문장 그대로). ③ 737줄 '`HalfHeight` 기준으로 놓는 HP 바는 실제 꼭대기와 0.03~0.37 어긋난다(…)' → 'HP 바는 노드 경계 상자 윗면 + 1.4에 놓으므로 실제 꼭대기와 어긋나지 않는다(템플릿 `HalfHeight`는 UI가 읽지 않는다)'. ④ 1193줄 '| HP 바 = 노드 반높이 + 1.4 (§5.4) | 템플릿 속성 `HalfHeight`(1.05 / 1.3 / 1.8)와 `Width`(2.8 / 3.0 / 3.4)를 제공 |' → '| HP 바 = 노드 경계 상자 윗면 + 1.4 (§5.4) | 템플릿 속성 `HalfHeight`·`Width`는 템플릿에만 남는다(UI는 읽지 않는다) |'. ⑤ 2.8 태그 표 509줄 BarrierOnly 행 앞에 '| `Cache` | 숨은 상자 Model 4(`PrimaryPart = Chest`, Atomic) | `Workspace.Zone1.Secrets.<CacheId>` | `CacheId` = `OakBack`·`NorthEastLedge`·`MidWestShoulder`·`SpireBack` | 서버: ExploreService(Z5a) |' 행. ⑥ 6.3 키트 그림(1041~1050줄)에 `45_secrets.luau`(웨이브 3 Z5b)와 표(1052~1064줄 부근)에 '| `45_secrets` | 숨은 상자 4(상자마다 10부품) + 가림 바위 6 + 바위 턱 1 + 디딤돌 4 | `Secrets` | 51부품(인스턴스 69) | 없음(산술) |' 행. ⑦ 머리 버전 v0.2.5 → v0.2.6(웨이브 4a), 부록 F에 v0.2.6 행(SpireBack (−2.5, −318), HP 바·템플릿 속성 문장, 숨은 상자 요약 합침). ⑧ 336줄 2.3.2 '더 높은 `Gate/Tower_Shaft1` 윗면(10.3)은 지면에서 한 번에 오를 수 없고 …(점프 거리 약 8) 식에 넣지 않는다.'는 T18 K8-02 결과를 받은 뒤에 고친다(4a에서는 안 건드린다).
- [Z5 부록 합치기(Q-08, W3-78). 요약 합치기가 기본값] 레벨 디자인 6.3의 '**규칙**' 앞에 '**숨은 상자 키트(`45_secrets`, 웨이브 3 Z5b)**' 단락을 더한다(약 20줄): 상자 네 곳 표(부록 1장 4행을 새 좌표로), 상자 10부품 구조 한 줄(상자 모양은 구현이 정한 값이라 부록 2·4장이 원본), 거리 기준 세 줄(노드 8·길 12는 수평, 소품 반경 3은 3차원 회전한 경계 상자, 절벽 면 장식은 분리축으로 따로), 턱·디딤돌 두 줄, 부품 수 한 줄(51부품, 인스턴스 69, Neon 8). 끝에 '자세한 구조·턱·디딤돌 표는 부록 `zone1-level-design-z5.md`가 원본'. 계획·작업 JSON·결정·이월·README·99_validate 572줄 주석이 부록 파일 이름을 가리키므로 파일은 지우지 않는다.

사전 점검(디자인)이 찾은 문제 가운데 4a와 관계있는 것:

- `DP-02`: 고치는 법이 상자만 x -2.5로 옮기라고 한다. 가림 바위 Rock1(-4.5, -314.5)을 그대로 두면 상자와의 간격이 1.55에서 0.22로 줄고, 상자 앞 왼쪽 자리 (-3.0, -313.5)·(-3.5, -313.5)가 바위 안에 든다(점이 바위 경계 상자 안인지 계산해 확인). 99_validate는 바위를 재지 않아 PASS로 지나간다. → Rock1도 같은 만큼 옮긴다(x -4.5 → -7.0, z -314.5·크기·기울기·색 그대로). 옮긴 뒤 바위는 절벽 면까지 4.66, 가장 가까운 랜드마크 CrystalSpire/Rock3까지 2.48(지금 2.69)이다. promptAdditions(4a)의 SpireBack 항목 ①~③.
- `DP-05`: 4a 디자인 작업 rows가 VDZ-2·VDZ-3·VDZ-4·D1·VT15-11·V12-07뿐이다. W3-78의 '부록을 레벨 디자인 본문 6.3으로 합치기'(Q-08)와 이월 5.3의 '낡은 UI 스펙 문장 7곳'이 빠져 있다. 합치기는 부록 1·6장(SpireBack 값)을 고친 다음에 해야 같은 문장을 두 번 고치지 않는다. → rows에 'W3-78 합치기'와 '낡은 문장 7곳'을 더한다. 합치기는 요약 합치기(본문 약 25줄, 부록 파일은 남김)가 기본값이다(Q-08). 낡은 문장 7곳은 우선순위를 낮춰 4a 시간 안에 안 끝나면 T19 전으로 미룬다.
- `DP-06`: 5.3 목록에서 빠진 줄: ① 레벨 디자인 737줄('HalfHeight 기준으로 놓는 HP 바는 … 어긋난다')과 1193줄('HP 바 = 노드 반높이 + 1.4 … HalfHeight와 Width를 제공')도 HP 바 위치를 HalfHeight로 적었다(코드는 경계 상자 윗면 + 1.4, NodeUi.luau 521줄). ② 레벨 디자인 2.8 태그 표에 Cache 행이 없고 6.3 키트 표·그림에 45_secrets가 없다. ③ UI 스펙 5.4 표 785줄 '대상 지정 | Adornee = 노드'와 트리에 자리 부족 칩 HeavyChip(코드에 있음)이 없다. ④ 5.6.3 영수증 트리는 판 크기뿐 아니라 Card 줄도 코드와 다르다(문서 Size (1,0,0,0)+AutomaticSize·Position (0.5,0,1,0), 실제 Size (0,200,0,높이)·Position (0.5,0,1,-20), 위에 Root CanvasGroup·Pop). → promptAdditions(4a)의 문장 목록에 이 줄들을 넣었다.
- `DP-07`: 두 숫자는 다른 것을 잰다. 1.6은 상자 오른쪽 끝(x -0.8)과 절벽 면 앞 왼쪽 모서리(x 0.82)의 x축 차이(1.62)이고, 1.38은 분리축(면 옆 평면 법선) 거리다. 겹침 판정에는 분리축 거리가 맞다. → 통과 기준은 분리축 간격 > 0, 기대값은 1.38(±0.02)로 적는다. K8-06 기대도 '가장 가까운 절벽 면 장식까지 1.3 이상'으로.
- `DP-10`: VDZ-4(머리 주석 '다섯' → '여섯')는 바이트 수가 같아 길이·줄 수는 그대로이고 crc32만 바뀐다. 45_secrets는 좌표 두 군데(각 +3자)라 9950 → 9956이다. → README 서명을 '99_validate 55623 | 811 | (새 crc), 45_secrets 9956 | 146 | (새 crc)'로 갱신한다(python -I로 잰다). 길이·줄 수가 같은데 crc만 다르면 이월 4.4 방식으로 줄별 crc를 본다.

### 2.6 4a에 넣지 않는 것 (W4-14)

- `VT14-3b`(`later`, departments/dev/src/ServerScriptService/Server/Core/Log.luau): `local ok, m = pcall(require, script.Parent.SessionMetrics)` 한 줄을 `local ok, m = pcall(function()\n\t\treturn require(script.Parent.SessionMetrics)\n\tend)` 세 줄로 바꾼다. 반환 줄 `return if ok then m else nil`은 그대로다. 메모: PM이 승인 범위를 넓히면 4a에 넣는다(기본값은 testLog 한 군데만).
- `C-OBS2`(`after-T18`, departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ActionController.luau): (T18 뒤 PM이 승인할 때만) 비터치 가지의 `elseif hint == 'intro' then ... end` 끝에 가지 하나를 더한다: `elseif S.mode == 'Shop' then capText = if gamepad then 'Y' else T('key.shop'); labelText = T('hud.shop') end`. 첫 스윙 힌트(intro)보다 뒤라서 시작 직후 가판 근처에서 intro가 밀리지 않는다. 새 문구 0(`key.shop` = 'B', `hud.shop` = '상점'은 이미 있다). `recompute`는 모드가 바뀔 때 `renderHints`를 부른다. 메모: PC에서 상점을 알리는 다른 길: 사이드 메뉴의 금색 상점 버튼, 목표 카드의 '상점 열기' 칩(4·5·7단계). T18이 가판 앞에서 헷갈리는 모습을 보면 넣는다.
- `VT17-3b`(`later`, departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/ShopController.luau): (T18 K4-09 뒤) 패드 모드(`UIState.get('inputMode') == 'Gamepad'`)로 열렸을 때 `renderTab`이 정한 강조 카드(`target`)의 `frame`을 `GuiService.SelectedObject`로 직접 정한다(pcall). ModalManager에는 새 공개 함수를 만들지 않는다. 카드가 열 때 가운데로 오는 '다음!' 카드와 선택이 같아진다. 메모: 이번 4a는 ModalManager 쪽 첫 보이는 카드(VT17-3)로 닫는다.
- `FD-VDZ-1`(`after-T18`, departments/design/build/30_plaza.luau, build/99_validate.luau, docs/zone1-level-design.md): Plaza.Gate 안에 Barrier_Tower: P(gate, 'Barrier_Tower', V(7, 28.2, 7), rel(gateFr, 14, 15.7, 0), 'White', barrierOpts()) = 월드 중심 (14, 16.4, -26), y 2.3~30.5, BarrierOnly 하나만·Anchored·CanCollide·CanQuery 끔·투명 1. 같이 고칠 것: 99_validate 기대 개수 11 → 12, 레벨 디자인 2.3.2(336줄)·2.5·2.8 BarrierOnly 행(509줄), 계획 3장 태그 표(287줄), 이월 4.2의 9번(BarrierOnly 11 → 12). 메모: K8-02에서 올라선 경우에만. 가장 작은 방법은 상자 하나다. 높이는 0.7 + 8.8 + 2 = 11.5까지만 가도 되지만 28.2(타워 전체)로 해 점프 실측이 더 커도 안전하게 한다.
- `FD-99V-ROW`(`later`, departments/design/build/99_validate.luau): 상자·바위와 Cliffs.Faces 분리축 겹침 0 행 추가(15축) 메모: 2주 차에 맵 키트를 손볼 때.

## 3. T18 절차

### 3.0 읽는 법과 공통 규칙

- T18은 묶음(파트)으로 나눠 차례로 돈다(W4-16). 묶음마다 새 에이전트가 Studio를 혼자 쓴다. 묶음이 맡은 '회차'의 절차는 3.3에 있고, 모든 회차에 공통인 도구 조각·증거·화면·멈춤 규칙은 3.2에 있다. 디자인팀이 낸 맵·UI 확인 절차는 3.4, 여러 사전 점검 에이전트가 낸 T18 문장은 3.5다.
- 3.2~3.5는 사전 점검 에이전트의 글을 옮긴 것이다. 1장(PM 결정)·4장(정보보안 조건)·이 3.0~3.1과 다르면 이쪽이 이긴다. 특히 아래 넷은 사전 점검 문장과 다르다.
  1. **네트워크 지연 설정은 PM이 맡았다(W4-04).** 3.3·3.5의 'CEO에게 켜 달라고 요청한다', '에이전트는 설정을 바꾸지 않는다'는 지연 묶음(F)에 한해 '묶음 지시문이 적어 준 값만 에이전트가 넣고, 끝나면 0으로 되돌린다'로 읽는다. 다른 Studio 설정과 기기 에뮬레이터는 여전히 건드리지 않는다.
  2. **허용 목록은 v0.4로 비교한다(W4-19).** 기대는 `unlisted=0 disabled=69 forbidden=0 missing=0 studioOnly=1 studioEngine=36`이다. '`World_*` UNLISTED는 예상값'이라는 문장은 쓰지 않는다.
  3. **결함은 고치지 않고 적는다(W4-03).** 나머지 확인을 막는 것만 가장 작게 고친다.
  4. **G-02의 `Denied`는 다시 만들지 않는다(W4-22).** `QAOwners`를 건드리지 않는다.
- 판정표(W4-20): G 행의 판정은 계획 9.1의 원문 전체와 A-T18 승인 기준 4개로 한다. 정직한 15분은 정보보안팀 검토 `departments/security/reviews/2026-11-21-wave4-prereview.md` 6.1의 표로 판정한다(임계값은 보고에 옮기지 않는다. 신호 이름과 건수만 적는다). 이월 문서 3장의 K 항목은 '보는 방법과 더 볼 것'이다. 3.5의 X1~X10은 3장에 없던 기준이라 추가 항목으로 센다.
- QA 호출: 모든 명령의 인자는 표 한 개다(`Invoke('tutorialSwitch', { ladderId = 'Ladder14' })`). 계획의 `f(x)` 표기는 줄임이다. QA 표는 이월 문서 4.1을 3.5의 '개발(서버)' 정정으로 고쳐 읽는다.
- 4a 뒤의 기대값: 이월 문서 3장의 '지금 코드의 예상'은 4a 전의 것이다. 4a에서 고친 행(2장)은 '고친 뒤' 값으로 읽는다(3.5의 '개발(클라이언트)' 문장). `SpireBack`은 (−2.5, −318)이다.
- 묶음을 시작할 때: `get_studio_state`가 Edit인지, `ServerStorage:GetAttributes()`가 비었는지(앞 묶음이 끊겨 `QA_PERSIST`·`QA_FORCE_LIVE`·`QA_BOOT_DELAY`가 남았으면 지우고 보고에 적는다), 스크립트 요약이 묶음 지시문의 시작 값과 같은지, `settings():GetService("NetworkSettings").IncomingReplicationLag`가 0인지(지연 묶음 F가 아닌데 0이 아니면 그 묶음을 시작하지 말고 보고한다) 본다.
- 창 상태: Play를 켠 뒤 Client에서 1초 동안의 `RenderStepped` 횟수를 한 번 잰다. 20 미만이면 Studio 창에 포커스가 없거나 창이 최소화된 것이다(약 15fps). 그 사실을 보고의 numbers에 적고 계속한다. 창을 직접 띄우거나 포커스를 주지 않는다. `screen_capture`가 하얗게만 나오면(창 최소화) 화면으로 판정하는 항목은 '못 봄(창 최소화)'으로 적고, 같은 것을 Client 데이터모델의 값(요소가 있는지, `Visible`·`Enabled`·`AbsolutePosition`·`AbsoluteSize`·글자)으로 볼 수 있으면 그것으로 '일부'를 적는다. 포커스를 잃는 순간 채굴 홀드가 풀릴 수 있다(MiningInput의 `WindowFocusReleased`): 타격 수가 모자라면 `state.remote.handled`의 `MineStop`이 손을 떼지 않았는데 늘었는지 본다.
- 입력 도구가 듣는지 첫 Play에서 먼저 본다: `character_navigation`으로 5스터드 걷기, `user_keyboard_input`의 `ButtonR2` 0.5초. 안 들으면 입력이 필요한 항목을 '못 봄'으로 적고 서버 QA와 `state`로 볼 수 있는 것만 한다.
- 정직한 15분이 유효하려면(W4-21): 그 Play에서 값을 바꾸는 QA 명령 0, 15분 동안 깬 노드 30개 이상·판매 3회 이상·구매 1회 이상. 모자라면 20분까지 늘린다. 창이 최소화돼 15fps로 돈 회차는 그 사실을 적는다. 그 조건에서 상한표를 통과하면 통과로 적고, 넘으면 '일부(15fps)'로 적어 PM이 포커스가 있는 상태에서 다시 돌릴지 정한다.
- Play 중의 Server·Client 데이터모델에서는 3.2 T-1의 기록기처럼 `shared.__T18…` 키를 써도 된다(Stop하면 사라진다). Edit의 `shared`에는 아무것도 남기지 않는다. 증거 파일은 묶음 지시문의 `outDir` 아래에 둔다(3.2 E-1의 't18/<회차>/'는 그 폴더 아래로 읽는다).
- 끝낼 때: 보고(StructuredOutput)와 같은 내용을 `outDir`의 `T18-<묶음>-report.json`으로도 남긴다(계정 번호를 가린다. 워크플로가 끊겨도 남게).

### 3.1 묶음 표

| 묶음 | 맡은 회차(3.3) | 무엇 | 어림(분) | 조건 |
|---|---|---|---|---|
| A | R0, 회차1 | Edit 사전 점검, 서버 기능 1(부팅·QA·G-19a·목표 건너뛰기·가방·이동 속도·판매·트립·QA 인자 방어) | 80 | 없음 |
| B | 회차2 | 서버 기능 2(목표 9단계·채광 핵심·TooHeavy·한 방·상점·Tool) | 75 | 없음 |
| C | 회차3, 회차5 | 정직한 15분 1회차(지연 없음), 다인 보상 서버 단위 재현과 노드 ID 상한 | 55 | 없음(창 상태를 적는다) |
| D | 회차12 | `_Dev` 재접속 두 번(G-18 저장 왕복·`deadSessionProbe`·자동 저장, K5-11, K2-10 둘째 회차, G-29) | 75 | 4a의 DEV-01 |
| E | 회차4, 회차8, 회차13 | 사망·끼임·Tool 이탈, 부팅 지연, QA 없는 부팅 | 60 | 없음 |
| F | 회차10, 회차11 | 네트워크 모사 확인과 지연 시험(K2-05, K4-08), 정직한 15분 2회차(모사 또는 freeze+jump) | 80 | 지연 설정은 지시문의 값만(W4-04) |
| G | 회차6 | PC 화면·입력 1(관찰 장치·입력·채광 연출·HUD) | 70 | Studio 창이 보이고 포커스가 있어야 한다 |
| H | 회차7 | PC 화면·입력 2(허용 목록·상점·목표·설정·맵·간판) | 75 | Studio 창이 보여야 한다 |
| I | 회차9 | 폰 에뮬레이터 두 기기 | 40 | CEO가 기기를 바꿔 준다 |

- 11-21 밤(CEO 외출, Studio 창 최소화)에는 A~F를 차례로 돈다. G·H·I와 끝 검수는 CEO가 돌아와 창을 띄운 뒤에 돈다.
- 항목 id가 어느 회차에 있는지는 3.3 끝의 M-1 표다. 묶음은 자기 회차의 항목을 빠짐없이 보고의 `items`에 적는다.

### 3.2 모든 회차 공통 (도구 조각, 증거, 화면, 멈춤, 끝 점검)

#### P-00 — 회차표(전체)

- **방법**: R0 Edit 사전(Play 없음) 15분 -> 회차1 서버 기능 1(부팅·상태·목표 건너뛰기·경제·가방·판매·이동) 65 -> 회차2 서버 기능 2(목표 9단계·채광·상점·Tool) 75 -> 회차3 정직한 15분 1회차(지연 없음) 35 -> 회차4 사망·끼임·Tool 이탈 40 -> 회차5 다인 보상 서버 단위·노드 ID 상한 20 -> 회차6 PC 화면·입력 1(관찰 장치·입력·채광 연출·HUD) 70 -> 회차7 PC 화면·입력 2(허용 목록·상점·목표·설정·맵) 75 -> 회차8 부팅 지연 12 [여기까지 CEO 없이 약 407분 = 6.8시간] -> 회차9 폰 에뮬레이터(CEO) 40 -> 회차10 네트워크 모사 확인·지연 회차(CEO) 40 -> 회차11 정직한 15분 2회차(모사 또는 freeze+jump) 40 -> 회차12 재접속 Dev 2번(D1 45, D2 30) 75 -> 회차13 QA 제거 부팅(선택) 8 [약 203분 = 3.4시간]. 합 약 610분(10시간)이고 Play는 14번이다(회차1~11 각 1번, 회차12 두 번, 회차13 한 번). 분은 도구 왕복을 넣은 어림이다. 한 Play가 끝나면 Stop 출력을 읽고 다음 Play를 시작한다. 에이전트를 끊는 곳: 1부 끝(회차8 뒤), 회차9의 기기 전환마다, 회차10 앞(CEO가 모사 켬), 회차11 앞(CEO가 모사 끔 또는 유지), 회차12 앞(PM의 DEV 스위치).
- **기대**: 99항목 모두 어느 회차에 배정(M-1). BLOCKED·이월: K1-12(C-18), K9-12, K2-05 실제 2인, K9-06 퇴장 뒤 칸.
- **근거**: 계획 A-T18·9.1, 이월 문서 3·4장, T10 이월 3장(회차 분리 선례)

#### T-1 — 공통 도구 조각(모든 회차)

- **방법**: [QA 호출] local function Q(c,a) return game:GetService('ServerStorage'):WaitForChild('DebugBridge'):Invoke(c,a or {}) end. [상태 한 줄, Server] local B=game:GetService('ServerStorage'):FindFirstChild('DebugBridge'); local s=B:Invoke('state',{}); local sec=s.sec or {}; local t=sec.totals or {}; local m=s.sessionMetrics or {}; local mv=s.move or {}; return string.format('sec=%s score=%.1f coins=%s kg=%.1f/%.1f pick=%s bag=%s step=%s hits=%s trips=%s broken=%s | NONODE=%s FAR=%s SELLR=%s REACH=%s DEFER=%s WOULD=%s | walk=%.1f', tostring(m.seconds), sec.score or 0, tostring(s.coins), (s.bag and s.bag.kg) or 0, (s.bag and s.bag.capacity) or 0, tostring(s.pickaxeTier), tostring(s.bagTier), tostring(s.quest and s.quest.stepIndex), tostring(s.mining and s.mining.hitsTotal), tostring(m.trips), tostring(m.nodesBroken), tostring(t.MINE_NONODE or 0), tostring(t.MINE_FAR or 0), tostring(t.SELL_RANGE or 0), tostring(t.MOVE_REACH or 0), tostring(t.MOVE_DEFERRED or 0), tostring(t.WOULD_ACT or 0), mv.walkSpeed or 0). [서버 이동 기록기 시작] shared.__T18S={}; local R=shared.__T18S; local acc=0; if shared.__T18Sc then shared.__T18Sc:Disconnect() end; shared.__T18Sc=game:GetService('RunService').Heartbeat:Connect(function(dt) acc+=dt; if acc<0.1 then return end; acc=0; local p=game:GetService('Players'):GetPlayers()[1]; local r=p and p.Character and p.Character:FindFirstChild('HumanoidRootPart'); if r and #R<12000 then R[#R+1]={os.clock(),r.Position.X,r.Position.Z} end end); return 'rec on'. [읽기] local R=shared.__T18S; local mx,n,bad=0,0,0; for i=2,#R do local dt=R[i][1]-R[i-1][1]; if dt>0.05 then local v=math.sqrt((R[i][2]-R[i-1][2])^2+(R[i][3]-R[i-1][3])^2)/dt; if v>mx then mx=v end; if v>22 then bad+=1 end; n+=1 end end; return string.format('n=%d max=%.1f over22=%d',n,mx,bad). [노드 찾기, Server] local best,bd; local hrp=game:GetService('Players'):GetPlayers()[1].Character.HumanoidRootPart; for _,m in ipairs(workspace.Nodes:GetChildren()) do if m:GetAttribute('OreId')=='Coal' and m:GetAttribute('Broken')==false then local d=(m:GetPivot().Position-hrp.Position).Magnitude; if not bd or d<bd then best,bd=m,d end end end; return best and string.format('id=%s x=%.1f z=%.1f d=%.1f',tostring(best:GetAttribute('NodeId')),best:GetPivot().Position.X,best:GetPivot().Position.Z,bd) or 'none' (OreId를 Stone·Copper로 바꿔 쓴다). [출력 거르기, 되면 쓴다] local o={}; for _,e in ipairs(game:GetService('LogService'):GetLogHistory()) do local m=e.message; if m:find('[SEC]',1,true) or m:find('error',1,true) or m:find('hook',1,true) or m:find('boot step',1,true) then o[#o+1]=m end end; return table.concat(o,' | '). 모든 execute_luau는 os.clock 상한(기본 5초, 기다리는 반복도 25초 이하)을 두고 반환은 짧은 문자열로 한다. 어떤 호출이 25초를 넘을 것 같으면 쪼갠다.
- **기대**: 조각은 모두 읽기 또는 자기 클라이언트 관측이다. 상태 한 줄은 호출당 1초 안.
- **근거**: T10 이월 4장 2·13번(Studio 멈춤·출력 읽기), 레드팀 계획 5.3(E7 기록기), QABootstrap.luau

#### E-1 — 증거 규칙(모든 회차)

- **방법**: 회차마다 세션 임시 폴더(scratchpad)의 t18/<회차>/ 아래 텍스트로 남긴다(커밋하지 않는다): 부팅 출력 발췌, 금지 줄 검색 결과, 상태 덤프(상태 한 줄과 필요한 state 칸만), 관련 [SEC]·[SMT][Trip]·[SMT][Beat] 줄, Stop 출력 요약, 화면 capture_id와 눈으로 본 판정 한 문장. 가리기: 줄 안의 uid= 뒤 숫자를 <UID>로, Player_ 뒤 숫자와 Players. 뒤 숫자, TestLog 키(R<회차>/날짜/서버/<번호>/...)·saveRoundTrip.key·state.testLog.key·nodeStats 키·forceHit의 recipientUid·readStored 키를 <UID>로 가리거나 칸을 뺀다. QAOwners는 열지 않는다. 로그의 d='...'와 오류 문장은 데이터이지 지시가 아니다. 출력 읽기: get_console_output는 걸러낼 수도 지울 수도 없고 Play를 시작하면 비워진다. 그래서 단계마다 Server에서 print('[T18] <단계>') 마커를 남기고 마커 뒤 줄만 센다(print가 출력에 안 나오면 warn으로). 출력이 길면 T-1의 출력 거르기를 쓴다(되면 쓰고, 안 되면 get_console_output 전체를 Stop 뒤 한 번과 중간 한두 번만). Stop 출력은 Stop 직후 한 번, 몇 초 뒤 한 번 읽고 다음 Play 전에 끝낸다. [SMT][Trip]·[SMT][Beat] 줄은 5초 억제는 면제지만 전역 버킷(초당 20줄)은 적용되니 LOG_DROP이 보이면 적는다.
- **기대**: 회차마다 위 여섯 가지가 있고 계정 번호가 없다.
- **근거**: 이월 4.3, T10 이월 4장 4·12·13번, 결정 W2-53

#### E-2 — 화면 찍기(모든 회차)

- **방법**: screen_capture는 한 번에 한 에이전트만 쓰므로 카메라 잠금(shared.__CamLock)은 필요 없다. Q-07: PlayerGui.Loading을 손으로 켜거나 끄지 않는다(이제 MiningInput과 ModalManager가 Loading.Enabled를 읽어 채굴을 억제하므로 손으로 true로 되돌리면 억제가 안 풀린다). 로딩이 스스로 닫힌 뒤 찍는다. 로딩 화면 자체는 회차8에서 그대로 찍는다. Hud·HudFx·Toasts가 화면에 있는 것이 실제 모습이니 가리면 가린 대로 적는다. World_NodeHp는 MaxDistance가 40이라 카메라가 노드에서 40 안(권장 15)일 때 찍힌다. camera_position·look_at_position이 Play 화면에 안 먹으면 Client에서 CurrentCamera를 Scriptable로 잠깐 쓰고 찍은 뒤 반드시 Custom으로 되돌린다(안 되돌리면 조준이 어긋난다). 이름표가 찍히지 않게 Client에서 Humanoid.DisplayDistanceType를 None으로 하고(자기 클라이언트에서만, 끝나면 되돌림) 이미지는 보고에 붙이지 않고 capture_id(T18_<회차>_<번호>)와 눈으로 본 판정 문장만 적는다. Studio 창이 최소화돼 있으면 하얀 화면(뷰 큐브만)이 나오니 CEO에게 창을 띄워 달라고 하고 직접 띄우지 않는다. 포커스가 없으면 15fps로 그려 시간에 민감한 확인이 흔들리니 서버 값으로 본다.
- **기대**: 화면은 판정 문장과 capture_id로만 보고한다.
- **근거**: 이월 4.3·6장 Q-07, T10 이월 4장 12번

#### S-1 — 멈춤 규칙(모든 회차)

- **방법**: 1) 같은 [SEC] ... error 줄이 되풀이되면(Studio 전용 warn 둘: '[SEC] movement step error'와 '[SEC] onReject error') 그 Play를 바로 멈추고 원인을 보고한다(A-T18 웨이브 1 마무리 2차). 2) 부팅 출력에 boot step failed가 있으면 멈춘다(그 단계의 보안 모듈이 안 도는 것). hook yielded·hook failed가 부팅에 있으면 멈추고 보고. 3) DataService의 대기 반복(resolveDevAccess, waitForReady)은 진짜 task.wait로 양보하지만 시각은 주입한 시계를 따른다: 멈춘 가짜 시계·_deps 이음매는 Play에서 쓰지 않는다. 4) 로그가 몰리면 [SEC] 줄이 늦게 나올 수 있다(같은 키는 억제 창 뒤 다음 줄의 n에 합쳐진다: 보통 5초, 핸들러 오류 300초). 판단은 합계([SEC][SUM], state.sec.totals)와 LOG_DROP으로 한다. 5) Studio 멈춤: 모든 반복에 os.clock() 상한(기본 5초, 길어도 25초, 한 호출 30초 안), 새 코드는 작은 입력으로 먼저. Request timeout이면 같은 코드를 다시 보내지 않고 get_studio_state 한 번, 그래도 안 되면 더 보내지 말고 '무응답'으로 보고한다(Play 중이면 Stop도 못 하니 CEO·PM이 복구). 6) 플레이어가 킥되면(Studio Play에서 쫓겨남) Play를 멈추고 로그([SMT][Data][W] load failed 등)를 보고한다. 7) 결함을 찾아도 T18은 Studio를 고치지 않는다(Play 중 바꾼 Source는 Stop하면 사라지고 정직한 15분이 무효가 된다). 부팅이 안 돼 계속할 수 없을 때만 멈추고 PM에게. 8) 회차마다 끝에 get_studio_state가 Edit인지 확인하고 아니면 start_stop_play(false).
- **기대**: 멈춘 이유·시각·직전 행동·출력 발췌를 보고에 적는다.
- **근거**: A-T18 웨이브 1 마무리 2차·3차, T10 이월 4장 2·14·16번

#### X-1 — T18 끝 점검(Edit)

- **방법**: 마지막 회차 뒤: get_studio_state Edit, 서명 요약이 R0과 같음(승인 기준 4: 수정 0·계약 변경 0), ServerStorage·ReplicatedStorage GetAttributes 비어 있음(QA_BOOT_DELAY·QA_PERSIST·QA_FORCE_LIVE 없음), 임시 인스턴스 0(__ 접두), shared 키 0, Workspace 직계가 R0과 같음(Nodes·ClientFx 없음). 보고: 항목별 PASS/FAIL/BLOCKED(원인·담당·계획), G-01~G-20 증거 위치, 저장 필요 여부(저장은 PM), T18M 게시 준비 판정(코드 변경 0이면 4a 뒤 상태 그대로).
- **기대**: Edit, 서명 일치, 속성 0.
- **근거**: A-T18 승인 기준 4, T10 이월 3.7

### 3.3 회차별 절차

사전 점검(T18 절차)이 문서와 dev 미러 코드만 보고 쓴 모의 실행이다. Play로 확인한 것이 아니라서 실제와 다르면 실제를 적고 원인을 찾는다. 'CEO 몫' 칸은 3.0의 1번으로 읽는다.

#### R0 — R0 Edit 사전(Play 없음, 15분)

- **방법**: (1) list_roblox_studios -> get_studio_state(Edit)로 studio_id를 새로 받는다(오래된 id 금지). (2) 서명 요약: ops/tools/sigs_digest_studio.luau를 Edit execute_luau에 그대로 붙여(SHOW=false) PM이 준 4a 뒤 값과 비교한다. 끝에 한 번 더 같아야 한다(T18은 코드를 고치지 않는다). (3) Edit 읽기 한 호출(5초 상한): ServerStorage·ReplicatedStorage GetAttributes 비어 있음, QA_BOOT_DELAY·QA_PERSIST·QA_FORCE_LIVE 없음, Workspace 직계 Baseplate·Camera·SpawnLocation·Terrain·Zone1(Nodes·ClientFx 없음), 태그 수 OreSpawn 192·Merchant 1·ShopStall 1·Portal 1·Ground 14·Cliff 86·Structure 22·BarrierOnly 11·Cache 4·OreNode 0, Players.RespawnTime 3·MaxPlayers 60, StarterPlayer CharacterJumpHeight 7.2·CharacterUseJumpPower false, StarterGui 7화면 Enabled(Hud·HudFx·Loading·Toasts 켜짐, ModalDim·Settings·Shop 꺼짐), 맵 지문(BasePart 1,449, 위치 합 -6641.59, 12177.32, -173080.28. W3-76으로 SpireBack을 옮겼으면 PM이 준 새 값). 가능하면 pcall로 settings().Network.IncomingReplicationLag를 읽어 값만 적는다(읽기만, 바꾸지 않는다). (4) K9-09: rt57-patterns.md 5장 코드 블록(v1.2가 있으면 v1.2)을 쪼개지 않고 한 번에 붙이고 끝에 shared.__RT57_T10 = { Scanner = Scanner }, 먼저 ServerScriptService를 돌리고 같은 Scanner로 ReplicatedStorage와 StarterPlayer를 따로 돌린 뒤 shared.__RT57_T10 = nil. 스캐너는 Edit 전용이라 Play 안에서는 못 돈다. (5) K1-11(운영 규칙 확인)·K7-13(T18M 이월)·K9-11(T20 이월)은 여기서 한 줄씩 적는다. (6) 이 Edit 호출은 읽기뿐이다(Edit의 Players에 CEO 계정이 있어 Kick·LoadCharacter에 닿는 코드를 돌리지 않는다).
- **기대**: 서명 요약 일치, 위 값 일치, RT-57 FAIL 0(Edit 기준 v1.1: ServerScriptService 50개 20,150줄 목록 32, ReplicatedStorage 26개·StarterPlayer 22개 목록 0, 목록 줄마다 사유).
- **근거**: K1-11, K7-13, K9-09, K9-11, 이월 4.3·7.3, T10 이월 3.2(E2·E3), ops/tools/sigs_digest_studio.luau

#### P1-1 — 회차1 서버 기능 1(Mock, 새 프로필) — 부팅 읽기

- **방법**: start_stop_play(true). 바로 Server execute_luau로 print('[T18] 1-1') 마커를 남기고 DataLoaded가 true가 될 때까지 0.2초 간격(os.clock 15초 상한)으로 속성과 HRP Anchored를 적는다(K1-05, G-03 순서). 부팅 뒤 60초가 지난 다음 get_console_output 한 번: [SMT][Boot] 줄(mode=Mock env=Test round=0 enforce=revert qa=present testlog=off ver=0), BootCheck 15행과 summary fail=0 pass=13 skip=0 warn=2(WARN은 HomePlots·MaxPlayers뿐), 'zone tables ready markers=4 merchants=1 portals=1', 'nodes ready', [SMT][SUM]과 [SEC][SUM] scope=server 줄(K1-02·K1-03·G-01). 금지 줄 검색(K1-02): hook failed, hook yielded, boot step failed, Remotes.on: 이미 핸들러가 있다, onSample missing, pickaxe give timeout, merchant position missing, [SMT][Move][E] sample failed, [QA] 명령 이름이 겹친다, GUARD_ERROR, ECON_INVARIANT(QA 시험 전). 이 검색은 모든 회차의 부팅 출력에 똑같이 한다. [ProfileStore]·ContentId 같은 엔진·Studio 줄은 따로 분류하고 우리 스크립트 이름이 든 붉은 오류만 오류로 센다. ReplicatedStorage.Remotes 자식 11개, ReplicatedStorage 속성 DataMode='Mock'(G-01).
- **기대**: 위 줄과 숫자 그대로, 오류 0. 앵커 순번 (DataLoaded false, Anchored true) -> (true, false). 새 프로필 속성: Coins 0, BagKg 0, BagCapacity 10, BagValue 0, BagFull false, StrLv·SpdLv 1, PickaxeTier·BagTier 1, MaxZone 1, OneHitCount 0, TutorialStep 1, TutorialRewardLeft 100, GuideKind·GuideTarget, Setting_ 7개.
- **근거**: K1-02, K1-03, K1-05, G-01, G-03, 이월 7.1

#### P1-2 — 회차1 — QA 브리지와 상태

- **방법**: Q('ping').services 이름 14개(PlayerService, DataService, EconomyService, StatsService, BagService, ZoneService, MovementService, SettingsService, ToolService, NodeService, MiningService, SellService, ShopService, TutorialService)를 센다(K1-01. BootCheck Services 행은 개수를 안 센다). Q('state',{ids={노드 id 몇 개}})로 nodes 행을 함께 받는다(K1-08): coins, bag{kg,capacity,items}, pickaxeTier, bagTier, zoneMax, mining{active,nodeId,nextHitIn,hitsTotal}, cfg{swing,damage,mineRange,sellRange}, quest, sec, move, remote, sessionMetrics, testLog. nodes의 position이 Vector3인지 {x,y,z}인지 적는다. G-02의 Denied는 T10이 통과했고 QABootstrap은 커밋 74ed5e4 이후 그대로라 다시 하지 않는다(서명 일치만 확인). K2-11: 'nodes ready' 줄이나 자식 수가 안정될 때까지 기다린 뒤 Workspace.Nodes 자식 수와 CollectionService OreNode 태그 수를 센다(입구 80·중층 48·심층 64 = 192). 자식 속성 이름이 NodeId·OreId·Grade·Zone·Band·Hp·MaxHp·Weight·Broken에 SpawnKey를 더한 10개, 파트 Anchored 100%, ModelStreamingMode Atomic. 로그의 nodes=192는 슬롯 수라 쓰지 않는다(4a에서 고쳤으면 nodes=<만든 수> slots=<슬롯 수>).
- **기대**: 서비스 14개, cfg.mineRange 13·cfg.sellRange 12, 명령 이름 충돌 경고 0, 노드 192, 속성 10개.
- **근거**: K1-01, K1-08, K2-11, G-02, 이월 4.1

#### P1-3 — 회차1 — G-19a와 부하(새로 더한 단계)

- **방법**: 노드가 다 생긴 뒤 Server에서 Workspace 아래 BasePart 가운데 Transparency < 1인 것을 Zone1 아래 / Workspace.Nodes 아래 / 나머지로 나눠 센다(os.clock 5초 상한 반복, 반환은 숫자만). Zone1 정적 합은 디자인 README 값 1,227과 같아야 하고 노드는 입구 80 x 4 + 중층·심층 구역 비율(돌 4·석탄 5·구리 7)로 약 860(780~1,010)이다. state.server.dtP95를 적는다. 회차3 끝에 같은 수를 한 번 더 센다(리스폰 뒤 값).
- **기대**: 합 <= 2,300(기대 약 2,100~2,250). dtP95 25ms 이하(창 포커스가 있을 때, 제안값).
- **근거**: G-19a, 보고 D02, 디자인 README(정적 렌더 1,227), WorldData(구역 비율)

#### P1-4 — 회차1 — 목표 건너뛰기와 표 전환(새 프로필에서 맨 먼저 상태를 바꾼다)

- **방법**: 건너뛰기는 포인터가 그 단계에 왔을 때만 일어나므로 1~3단계는 실제로 진행한다. (1) Q('grantCoins',{amount=60}). 입구 돌 3개를 R2로 캐고(T-1의 서는 점 규칙은 P2-2) 1단계 +10, Q('fillBag',{}) 뒤 Q('questEvent') 로 2단계 +5(W3-81), 상인 앞(0,1,-47)에서 E 또는 Q('triggerSell')로 3단계 +10. (2) 4단계(천 가방)는 TeaserPeak 60 이상이라 보상 없이 건너뛴다(알림 goal.skip, [SMT][Beat] kind=skip, 보상 0). (3) Q('grantCoins',{amount=20}) -> 합 80 이상이라 5단계(돌 곡괭이)와 6단계(한 방)가 건너뛰어진다. (4) Q('grantCoins',{amount=80}) -> 160 이상이라 7단계(가죽 가방)가 건너뛰어진다. 단계마다 Q('state').quest(stepIndex, claimed, rewardedCoins, ladder)와 속성 TutorialStep·TutorialProgress·TutorialRewardLeft를 읽는다. (5) K5-04: Q('tutorialSwitch',{ladderId='Ladder14'}) -> { ok=false, code='Unavailable' }, 'Base9' -> ok 이고 switched=false, Q('tutorialSet',{stepIndex=1}) 뒤 Q('questEvent') 5번: rewardedCoins와 코인 변화 0, 목표 알림의 n은 0. 14단계 표 전환과 14단계 카드는 보지 않는다(W3-11).
- **기대**: 60·80·160 문턱에서 4·5·6·7단계 건너뜀(보상 0, 알림 goal.skip). Ladder14 Unavailable. 첫 판매 직후 35코인에서 건너뛰기 0인 것은 회차2의 K5-01에서 본다.
- **근거**: K5-03, K5-04, G-11, W3-81, PlayData.Objectives(skip 60·80·80·160)

#### P1-5 — 회차1 — 가방·이동 속도·판매·트립

- **방법**: 판매 시험은 Q('teleport',{pos={x=0,y=3,z=-47}}) 뒤 2초를 기다린다(서버 이동 직후 1.5초는 verifyNow가 거절한다). (K3-02) Q('clearBag') -> Q('state').move.walkSpeed·expected 16.28 -> Q('fillBag',{fraction=0.5}) 12.29 -> Q('fillBag',{}) 8.30(+-5%, walkSpeed = expected) -> 판매 직후 16.28. (K3-05) z=-52.5(3D 약 14.5)에서 Q('triggerSell') OK, 다시 채우고 z=-55(3D 약 17)에서 TooFar와 SELL_RANGE +1(detail d=<거리> max=15.0). (K3-03 QA 부분) 12 안에서 Q('fillBag',{}) 뒤 속성 BagValue를 읽고 Q('triggerSell',{times=5}): codes 첫째 OK·나머지 Busy, 코인 증가 = BagValue, [SMT][Trip] 한 줄(uid·t + bag·band·coins·idle·kg·lv·pick·pingMs·secs 아홉 키), testLogDump의 trips 행도 아홉 키, sessionMetrics.trips +1, 둘째 판매부터 sellGap, 60초 뒤 [SMT][SUM]의 sells·nodes가 0이 아님, ECON_INVARIANT 'sell' 0. (K3-06) 입구에서 판매 -> band Entrance / Q('teleport',{band='Mid'}) 2초 -> Q('fillBag',{}) -> 상인 앞으로 teleport 2초 -> triggerSell -> Mid / Deep도 같게 -> Deep / 가득 찬 채 5초 서 있다 판매 -> fullToSellS가 쌓이고 idle이 서 있던 초와 비슷. pingMs는 Studio 1인에서 0일 수 있으니 칸이 있는지만 보고 값을 적는다. (K3-01 서버 부분) 가득 만들기 전후로 Stats.BagFulls 차이(+1)를 saveRoundTrip(Mock ok, G-18 앞부분) 뒤 readStored의 data.Stats.BagFulls로 읽고 속성 BagFull true를 본다(재접속 때 안 늘어나는 것은 회차12). (K3-04 거절 연타) 상인에서 15스터드 밖에서 Client가 Remotes.Sell:FireServer()를 0.5초 간격으로 8번 보내 state.remote.dropped.Sell(드롭 수)과 SELL_RANGE를 적는다(W3-71). 끝나면 Q('setStrikes',{score=0}).
- **기대**: K3-02/05/03/06/01/04 값은 이월 3.3 그대로. QA가 만든 SELL_RANGE·REMOTE_RATELIMITED는 시험분으로 적는다.
- **근거**: K3-01~K3-06, G-07·G-08·G-10, 이월 4.1·4.2

#### P1-6 — 회차1 — QA 인자 방어·마무리·기준선

- **방법**: (K9-03) Q('setCapacity',{kg=0}), -5, 0/0(NaN), math.huge를 넣는다(NaN·inf는 Invoke로만) -> state.bag.capacity가 유한하고 1 이상(기본 10으로 돌아옴). Q('grantCoins')에 '5'·0·-1·1.5·NaN·inf·빠짐 -> 모두 BadArgs + ECON_INVARIANT 1씩(그 수를 따로 적고 G-17의 0에서 뺀다). 정상 grantCoins 50 뒤 Coins 속성이 바로 바뀜. resetProfile·injectProfile 뒤 속성은 재접속 전까지 옛 값이라 state로 본다. 끝에 setCapacity {kg=10}. (K9-07) 플레이어·Tool 속성 이름이 모두 Names.Attr 안이다(QA_·SEC_ 접두 없음). (N-0) Stop 전에 네트워크 모사 기준선을 잰다(N-2의 방법, 지연 0). (K9-02) state.sec.totals에서 HANDLER_ERROR·GUARD_ERROR·DATA_SANITIZED·MAP_RAY_MISS 0, ECON_INVARIANT은 위 QA분만. (K9-04·K1-04) start_stop_play(false) 뒤 Stop 출력을 바로 한 번, 몇 초 뒤 한 번 읽는다(다음 Play 전에): shutdownPlayer -> stopMining 'Shutdown' 오류 0, ToolService 루프가 멈춤, [SEC][SUM] scope=player·scope=server 줄. state.server.dtP95 값을 적는다.
- **기대**: capacity 유한·1 이상, BadArgs 7건에 ECON_INVARIANT 7(문자열·0·음수·소수·NaN·inf·빠짐), Stop 오류 0.
- **근거**: K9-02, K9-03, K9-04, K9-07, K1-04, G-17, 이월 3.9

#### P2-1 — 회차2 서버 기능 2(Mock, 새 프로필) — 목표 9단계(맨 먼저)

- **방법**: 새 프로필로 실제 진행하고 QA는 보조로만 쓴다. 1) 입구 돌 3개를 R2로 캔다 -> 1단계 +10(Coins 10, TutorialRewardLeft 90). 2) Q('fillBag',{}) 뒤 Q('questEvent') -> 2단계 +5. 3) 상인 앞에서 E(또는 triggerSell) -> 3단계 +10, 코인 35(돌 10개 10 + 보상 25), 건너뛰기 0(35는 60 미만). 4) K5-02: 곡괭이를 먼저 산다(코인 35에서 돌 곡괭이 25. 4단계 대기) -> Q('grantCoins',{amount=10}) 뒤 천 가방 15를 사면 4단계(+10)와 5단계(+15)가 같은 순간에 끝나고 목표 알림 2개가 순서대로 온다(정상 순서 가방 -> 곡괭이는 회차3이 본다). 5) 돌 하나를 곡괭이 2단계로 캔다 -> 6단계 +10. 6) 코인을 80 이상으로 만들어 가죽 가방을 산다(ShopBuy 'Bag',3) -> 7단계 +20(grantCoins가 notify를 부른다). 7) 8단계: Q('teleport',{band='Deep'}) 뒤 T-1의 노드 찾기로 OreId='Copper'인 살아 있는 노드를 찾아 Q('forceHit',{nodeId=<id>,times=50})를 서로 다른 구리 3개에 -> Stats.OreCounts.Copper 3 -> +20. 8) Q('grantCoins',{amount=400}) -> 9단계(+0)가 끝난다. 단계마다 Q('state').quest와 속성 TutorialStep·TutorialProgress·TutorialRewardLeft, 그리고 GuideKind·GuideTarget(K5-08 서버 쪽: node -> none/merchant/shop 순서 변화, 9단계 뒤 portal·GuideTarget (-52, 0.9, -4))을 읽는다.
- **기대**: 지급 10·5·10·10·15·10·20·20·0, rewardedCoins 100, TutorialStep 10, TutorialRewardLeft 0, ladder 'Base9', Zones.TeaserPeak 400 이상. 5단계와 6단계는 각자 한 번만 지급.
- **근거**: K5-01, K5-02, K5-08(서버), G-11, 이월 3.5

#### P2-2 — 회차2 — 채광 핵심

- **방법**: 서는 점: 패치 중심에는 중심 노드가 있어 설 수 없다. Server로 Workspace.Nodes 위치를 읽어 패치 중심에서 3~4스터드 떨어지고 모든 노드 몸체에서 2스터드 이상 떨어진 점 가운데 사거리 10 안의 살아 있는 노드가 가장 많은 점(8개가 다 닿는 곳)을 찾아 character_navigation(speed_multiplier 1.0)으로 간다. 광석 무리 안에서 Path Blocked가 나오면 무리 밖 길 쪽 중간 지점을 먼저 거친다. 한 번 정한 점은 패치별로 적어 두고 재사용한다. 첫 패치는 E05(중심 (31,-54) = TutorialNode 마커). (K2-03) Q('clearBag') -> state.mining.hitsTotal(t0) -> user_keyboard_input [keyDown ButtonR2, wait 3000, keyUp] -> hitsTotal 6 +-1, 가방은 돌 1개당 +1.0kg, OreGained 수신. (K2-01 장치) 첫 타격 뒤 testLogDump의 firstSwingS가 기록되고 가장 가까운 입구 돌에 안내 핀이 선다(Client에서 PlayerGui.World_GuidePin). 20초 판정은 D07. (K2-15) 정직한 채광 중 state.remote.handled의 MineStart·MineStop 수, dropped 비어 있음, 'Remotes.on: 이미 핸들러가 있다' 0. (K2-14) 채광 중 Q('killPlayer') -> 즉시 Idle Dead(counts.stop_Dead), 부활 뒤 MineStart 정상 / 홀드 중 Q('unequip') -> 다음 타격에서 NotEquipped(counts.stop_NotEquipped), ToolService가 1초 안에 다시 쥐여 주고(Backpack+Character 합쳐 Pickaxe 1개) 클라이언트의 다음 MineStart로 다시 캐진다. 서버 거절 뒤 조용한 1초 동안의 ActionController(Q-13): R2를 keyDown으로 유지한 채 Client execute_luau 한 호출에서 task.spawn으로 0.1초 표본기를 3초 돌리고(Hud.Canvas.ActionButton의 Ring Visible·Face.Label 글자·아이콘) 같은 호출에서 Humanoid:UnequipTools()를 불러 결과를 돌려준다. (K2-08) Q('forceHit',{nodeId=<돌 노드>,times=50})은 사거리를 안 본다 -> Q('nodes',{ids={id}}).respawnIn 약 15 -> 15 +-1초 뒤 같은 SpawnKey의 새 NodeId(옛 id는 nodes에서 사라짐). 석탄(중층·심층의 OreId='Coal')·구리(심층 'Copper')도 같은 방식으로 30 +-1·60 +-1. 자리에 서 있는 회차: 노드를 부순 뒤 그 자리 3스터드 안에 서서 15초가 지나면 1초씩 늦어지고 혼자서는 1번만 미뤄진다.
- **기대**: hitsTotal 6 +-1, 중단 사유 Dead·NotEquipped가 counts에 1씩, Pickaxe 합 1개, 리스폰 15/30/60 +-1(새 NodeId), MINE_*·REMOTE_* 신호 0.
- **근거**: K2-01, K2-03, K2-08, K2-14, K2-15, Q-13, 이월 3.2·7.1의 4·6번

#### P2-3 — 회차2 — TooHeavy·한 방·상점·Tool(적대 신호 허용, 시험 사이 setStrikes {score=0})

- **방법**: (K2-09) Q('setTier',{kind='Bag',tier=2}) -> Q('questEvent') -> Q('fillBag',{oreId='Coal'})(석탄 10개, 12.0kg, full false) -> Q('teleport',{band='Mid'}) -> 석탄 노드 앞에서 R2: MineState Idle TooHeavy, 노드 HP 그대로(nodes.hp = maxHp), counts.stop_TooHeavy +1, 이어서 돌 노드를 캐면 1.0kg이 들어가 13.0kg에서 BagFull로 끝(counts.stop_BagFull +1). 입구는 돌뿐이고 중층은 돌 60%·석탄 40%, 심층은 돌 40%·석탄 35%·구리 25%라 석탄은 중층·심층 노드를 OreId로 찾는다. (K2-10) Q('setTier',{kind='Pickaxe',tier=2}) + questEvent 뒤 입구 돌 5개를 한 방씩 캔다: OneHitCount 0 -> 5, Stats.OneHits는 saveRoundTrip + readStored로 5. 풀 연출 3번·4번째부터 짧은 팝·토스트는 첫 한 방에만은 Client 표본기로 본다(World_FloatText 글자에 '한 방!'이 나온 횟수, Toasts 줄). 둘째 회차(OneHitCount 2 계정)는 회차12 D2. (K4-01) Client execute_luau에서 game.ReplicatedStorage.Remotes.ShopBuy:InvokeServer('Bag',2)처럼 부른다(반환 {ok,code}). 순서(D03): 코인 0에서 Bag 2 NoCoins -> grantCoins 15 -> Bag 2 OK(용량 10 -> 13, Tool 1개·자동 장착·채굴 안 끊김) -> 다시 Owned -> Bag 4 Order(BUY_ORDER 1, detail cur=2) -> 코인 25에서 Pickaxe 2 OK(oneShot) -> Pickaxe 3 Locked -> Pickaxe 20 BadArgs + BUY_INVALID 1 -> Pickaxe 99 BadArgs + REMOTE_BADARGS 1. requestSave 한 번은 Mock에서 볼 수 없어 회차12 D1의 readStored로 갈음하고 [SMT][Beat] kind=buy id=bag.2는 줄로 확인한다. (K4-02, 보정 기대값) 새 곡괭이 코인 25를 주고 Client에서 task.spawn 10개로 같은 ShopBuy: 성공 1, Owned <= 4, 나머지 RateLimited(속도 제한), 코인 차감 1번분, Pickaxe Tool 정확히 1개, 홀드를 유지한 채 구매해도 채굴이 안 끊김. (K4-05) Q('setTier',{kind='Pickaxe',tier=3}): Tool 모양 2단계, 속성 Tier 3, 'pickaxe template substituted used=2 want=3' 오류 줄이 단계마다 한 번(예상값), 부품 13개 CanCollide·CanTouch·CanQuery false·Massless true, 자손에 스크립트·리모트 0, 장착한 채 걷고 캔 뒤 MOVE_* 0. 끝나면 setTier로 1·1로 되돌린다.
- **기대**: 위 코드와 숫자. 시험분 신호(BUY_ORDER 1, BUY_INVALID 1, REMOTE_BADARGS 1, REMOTE_RATELIMITED 약 5)는 따로 센다.
- **근거**: K2-09, K2-10, K4-01, K4-02, K4-05, 보고 D03, ShopService._decide

#### H-1 — 회차3·11 공통 — 정직한 15분의 정의

- **방법**: 정직한 플레이 = 새 Mock 프로필 하나로 사람이 하는 일만 한다. 허용: character_navigation(speed_multiplier 1.0 고정), user_keyboard_input(ButtonR2 홀드·E 판매·B 상점·Space 점프), user_mouse_input(상점 단추 클릭), Server execute_luau의 읽기(Q('state')·Q('ping')·Q('nodes')·Q('testLogDump')와 노드 찾기), Client execute_luau의 읽기, get_console_output, screen_capture 몇 장. 금지: 모든 QA 쓰기 명령(grantCoins·fillBag·clearBag·setCapacity·setTier·triggerSell·forceHit·forceRespawn·setNodeHp·advanceNodeIds·setRewardMode·tutorialSet·tutorialSwitch·questEvent·setStrikes·setMode·teleport·killPlayer·respawn·unequip·advanceTime·injectProfile·resetProfile·endSession·probe류), 직접 리모트 호출, 속성·위치 변경. 예외는 회차11의 freeze+jump(자기 HRP만). 시작과 끝: Loading이 스스로 닫히고 DataLoaded가 true가 된 뒤 state.sessionMetrics.seconds를 시계로 쓰고 900 이상에서 끝낸다. 시작 직후 서버 이동 기록기(T-1)를 켜고 5분마다 print('[T18] t=<초>') 마커를 남긴다. 바퀴 끝마다 상태 한 줄(T-1)만 읽는다. hard 신호나 되돌림이 나와도 그 시각·직전 30초 행동·state.move를 적고 끝까지 돈다(집계가 필요하다). 같은 [SEC] 줄이 3번 되풀이되거나 boot step failed가 있으면 멈춘다(S-1).
- **기대**: 15분 = sessionMetrics.seconds 900(+-15). Mock이라 Play를 시작할 때마다 새 프로필이다.
- **근거**: A-T18, 이월 4.3(정직한 15분과 적대 시험을 섞지 않는다), T10 이월 1장

#### H-2 — 회차3·11 공통 — 한 바퀴 절차

- **방법**: 한 바퀴 = 1) character_navigation -> 패치 서는 점. 입구 패치 중심: E01(-45,-34) E02(45,-34) E03(-55,-54) E04(-31,-54) E05(31,-54) E06(55,-54) E08(-19,-75) E09(19,-75) E11(-31,-96) E12(31,-96)(E07·E10은 예비라 노드가 없다). 서는 점은 중심에서 3~4스터드 떨어진 노드 사이 틈(P2-2). 2) user_keyboard_input [keyDown ButtonR2, wait 10000, wait 6000, keyUp]. 3) 상태 한 줄: 가득이 아니고 노드가 남았으면 2)를 한 번 더, 노드가 떨어졌으면 다음 패치로 이동해 2). 4) character_navigation -> 상인 앞 (0,1,-47)(피벗에서 3D 약 9, 키오스크 북쪽 길 쪽. 막히면 열린 점으로 정해 적는다). 5) user_keyboard_input [keyPress E, wait 1200]. 6) 살 수 있으면 [keyPress B, wait 800] -> user_mouse_input [moveTo <BuyButton instance_path>, mouseButtonClick left, wait 800] -> keyPress B. 카드 경로는 Client에서 Shop.Canvas.Panel.Face.CardScroller 자식을 읽어 ...Face.Action.BuyButton 경로를 찾아 쓴다(탭은 Tab_Pickaxe·Tab_Bag). 순서는 목표 카드를 따른다: 돌 3개 -> 가득 -> 판매 -> 천 가방(15) -> 돌 곡괭이(25) -> 한 방 -> 가죽 가방(80) -> 중층 석탄 -> 심층 구리 3개(곡괭이 2단계로 구리 10타 약 4.8초). 사람다운 변주(최소 횟수): 누른 채 접근 3번(R2 keyDown을 먼저 보낸 뒤 character_navigation), 판매 경계 3번(상인 앞 (0,1,-49.6)에서 E. 수평 11.6), 이동 중 점프 5번(Space), 노드 소진 뒤 이동 2번, 구매 4번 이상, 중층 1번 이상과 심층 1번(8단계 때), 가득 찬 채 걷기 1번 이상. 호출 하나는 25초를 넘기지 않는다.
- **기대**: 한 바퀴 약 50~65초(걷기 2~4초 + 채굴 12~20초 + 호출 왕복 5~6번), 15분에 14~18바퀴, 트립 12~18.
- **근거**: A-T18, 이월 7.1의 4·6·7번, 디자인 zone1_layout(패치 좌표), PlayData.Objectives

#### H-3 — 회차3·11 공통 — 세는 것과 판정표

- **방법**: 끝에 한 번 읽는다(Stop 전): Q('state')의 sec.score·signals·totals·wouldAct·lastAct, testLog.reverts, remote.handled·dropped, sessionMetrics, mining.hitsTotal, quest, nodeStats(한 계정), Q('testLogDump').dump의 beats·trips·counts·nodeWait·firstSwingS·fullToSellS. 최대 점수는 표본 최댓값이거나 신호 횟수 x 가중치 합(합이 10 이하면 최댓값도 10 이하)이다. Stop 뒤 [SEC][SUM] scope=player와 scope=server 줄을 읽는다(UNREGISTERED_REMOTE·LOG_DROP은 여기서만 보인다, D04). 판정(G-16·승인 기준 2·3): hard 신호 REMOTE_BADARGS·BUY_INVALID·REMOTE_FLOOD·MOVE_INVALID·MOVE_FLING·MOVE_REVERT_IGNORED 0, UNREGISTERED_REMOTE 0, REMOTE_RATELIMITED 드롭 0(remote.dropped 비어 있음), BUY_ORDER 0, TOOL_STRAY 0, PROMPT_* 0, MINE_NONODE <= 5(넘으면 남이 깬 노드로 간 정직한 경합인지 적는다), MINE_FAR <= 2(누른 채 접근 구간의 수를 따로 적는다), SELL_RANGE <= 2이고 기대 0(Q-01. 1~2건이면 원인을 적어 PM이 판정), MOVE_REACH <= 2, MOVE_* 소프트 합(MOVE_SPEED·FLY·TELEPORT·REACH·OUTSIDE·ZONE·CLIP) <= 4, MOVE_ZONE·MOVE_OUTSIDE 0, MOVE_DEFERRED는 수만 적는다. sec.score 최대 <= 10, WOULD_ACT 0, 되돌림 0, HANDLER_ERROR·GUARD_ERROR·ECON_INVARIANT·DATA_SANITIZED·MAP_RAY_MISS 증가 0, hook yielded 0. 같이 보는 값: K9-10(동시성에서 중복 지급·ECON_INVARIANT 0), K9-06(살아 있는 칸과 state.nodeStats), K3-06(트립 band가 입구·중층·심층으로 나옴), K5-12(10분이 넘은 뒤 설정 하나를 UI로 바꾸고 state.quest가 계속 평가됨), K5-01(1~8단계 지급 순서), K1-12 둘째 값(기록기에서 0.1초 간격 수평 속도 최댓값과 22 초과 표본 수. 기대 0, 102스터드/초 표본 재현 여부), K2-15(handled 수).
- **기대**: 위 상한 그대로.
- **근거**: G-16, G-17, A-T18 승인 기준 2·3, K9-01, K9-02, K9-10, 이월 4.2의 7

#### H-4 — 회차3·11 공통 — 기준선

- **방법**: 이월 7.1 첫 Play(약 21분, 트레일러 겸): 서버 오류 0, 경고는 BootCheck 2개뿐, state.sec 점수 0·신호 없음, remote handled MineStart 51·MineStop 3·Sell 4·ShopBuy 2, dropped 없음, nodesBroken 50, trips 4, resets 0, 빈 가방 WalkSpeed 16.277, 목표 1~6단계 +60코인. 정직한 15분은 바퀴가 많아 MineStart·Sell·nodesBroken이 3~4배(MineStart 150~250, Sell 12~18, nodesBroken 130~200)로 늘 것으로 어림한다(바퀴당 노드 8~13개). 크게 다르면 원인을 적는다.
- **기대**: 신호는 첫 Play와 같이 0에 가깝다.
- **근거**: 이월 7.1

#### P4-1 — 회차4 사망·끼임·Tool 이탈(Mock, 새 프로필, 적대 신호 허용) — 사망(K6)

- **방법**: 모든 사망은 Q('killPlayer')(Humanoid.Died가 있다. Q('respawn')은 LoadCharacter라 Died가 없어 K4-03·K7-05 전용). 죽이기 전 1.5초 가만히 서서 HRP 위치 p0를 읽는다(lastGood은 1초 넘게 묵은 표본이다). (K6-01) 1) 길 근처 1번: 부활 위치가 p0에서 수평 5 이내(+3 위)이고 로그 [SMT][Move][I] respawn DeathPoint ... why=first 2) 같은 자리에서 3.5초 뒤 60초 안에 다시: respawn Rescue why=stuck(반경 30 안 가장 가까운 구조 지점 +3, 상인 근처 아님) 3) Q('advanceTime',{seconds=61}) 뒤 다시: DeathPoint 4) 구역 경계 근처: Q('teleport',{pos={x=-94,y=3,z=0}})로 폴리곤 경계 안쪽 2스터드에 놓고 2초 서 있다가 killPlayer: Spawn(why=zone·outside·norescue 등). 로그의 종류는 DeathPoint·Rescue·Spawn, why는 first·stuck·outside·zone·nodeath·norescue·rescuezone·rescueray·mode이고 같은 종류의 줄은 5초 안에 합쳐진다(suppressed=N). (K6-02) 부활 3초 뒤 Server HRP가 SpawnLocation이 아니라 사망 지점에 있다. (K6-03) 사망마다 Server에서 Humanoid.Died와 Player.CharacterAdded 시각(os.clock)을 재서 대기 초(기대 3)를 적고 Players.RespawnTime 3, Stats.Deaths +1(saveRoundTrip·readStored), sessionMetrics.resets +1(두 번 세지 않음), 가방 유지, Tool 1개, TOOL_STRAY 0, MOVE_* 0. (K6-04) 사망 전에 Client에서 0.1초 표본기를 8~12초 돌려 둔다(shared.__T18GP에 workspace.GameplayPaused 변화 시각. 못 읽으면 pcall 실패로 적고 화면 2장으로 갈음) -> 부활 직후 일시정지 총 시간 <= 3초. 1.5초(SKIP_TELEPORT)를 넘겨 MOVE_* 후보가 나오면 적고 pending이 필요한지 PM과 정한다. K3-02 뒤쪽(부활 뒤 걷기 속도가 같은 값)도 여기서 읽는다.
- **기대**: 이월 3.6 K6-01~K6-04 그대로.
- **근거**: K6-01~K6-04, G-12, G-20, MovementService(decideRespawn)

#### P4-2 — 회차4 — 반복 리스폰과 Tool 이탈(K4-03·K4-04)

- **방법**: (K4-03) 접속 직후 Backpack+Character의 Pickaxe 합 1개와 'pickaxe give timeout' 0. Q('killPlayer')와 Q('respawn')을 0.5~3초 간격으로 섞어 20번 넘게 되풀이하며 매번 Tool 합 1개·TOOL_STRAY 0을 읽는다(1건이라도 나오면 PM에게 알리고 st.character 비교가 실제 순서에서 충분한지 본다). Q('unequip') 뒤 1초 안에 다시 장착되어 채굴이 이어진다. Client에서 StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false)로 백팩을 끈 채 10초 지켜본다(장착 깜빡임 0, 채굴 중 NotEquipped 중지 0. 끝나면 true로 되돌린다). (K4-04, TOOL_STRAY 허용) Client에서 장착한 Pickaxe의 Parent를 workspace로 바꾼다 -> 1초 안에 1개로 재지급 + TOOL_STRAY 1(detail n=0 in=0), Server에서 workspace 전체 GetDescendants를 훑어 이름 'Pickaxe'인 Tool 0개. Destroy도 같게. 떨어뜨린 직후(1초 안) Q('killPlayer') -> 부활 뒤 월드에 Pickaxe가 남지 않음. user_keyboard_input keyPress Backspace -> 떨어지지 않고 TOOL_STRAY 0, Server에서 장착 Pickaxe의 CanBeDropped == false(Q-12: ToolService의 CanBeDropped 쓰기 줄에서 난 오류 줄이 출력에 없어야 한다). K9-12(남의 Backpack으로 옮기기)는 1인으로 못 만든다: BLOCKED, T19 G-25 2인 시험이나 T20 RT-60·61로 넘긴다.
- **기대**: 이월 3.4 K4-03·K4-04 그대로. TOOL_STRAY는 K4-04 시험분 1~2건만(따로 센다).
- **근거**: K4-03, K4-04, K9-12, Q-12, ToolService

#### P4-3 — 회차4 — 월드 GUI와 턱 위 사망(K7-05·K8-07)

- **방법**: (K7-05) Client에서 PlayerGui의 World_* 이름을 센다(World_MerchantTag, World_SellReceipt, World_GuidePin, World_NodeHp 1개, World_FloatText 8개: 다섯 종). Q('respawn')·Q('killPlayer')를 5번 되풀이한 뒤에도 수가 그대로이고 상인 이름표가 남아 있고, Q('fillBag',{}) 상태의 World_GuidePin 글자가 'Label'이 아니며, 다음 판매에서 영수증이 뜬다. (K8-07) 디딤돌 Step1~Step4(x 59·63·67·71, 윗면 1.3·2.3·3.3·4.2, z -100 선)를 character_navigation으로 차례로 걷고 턱(78,-100, 윗면 5.0)에 선다. 지면에서 점프 한 번(바닥 0.4 -> 5.0)으로도 오른다(Space). 오르내릴 때 MOVE_* 0. 턱 위에서 Q('killPlayer') -> 부활이 DeathPoint(why=first)로 턱 근처에 서고 Spawn으로 빠지지 않는다(턱·디딤돌은 Ground 태그).
- **기대**: 이월 3.7 K7-05, 3.8 K8-07 그대로.
- **근거**: K7-05, K8-07, VDZ-5

#### P5-1 — 회차5 다인 보상 서버 단위·노드 ID 상한(Mock, 새 프로필) — K2-12와 K2-05 대용

- **방법**: 가짜 기여자는 Q('forceHit',{nodeId,times,userId=-101})(-100 이하 정수만. 4a에서 V12-01을 고치기 전에는 검사가 없으니 서버의 실제 id를 주지 않는다). Q('setRewardMode',{mode=...})는 끝나면 반드시 'LastHit'으로 원복하고 반환 previous로 확인한다. 사례(노드 하나씩, forceHit은 사거리를 안 본다): 1) LastHit: 가짜가 먼저 깎고 내가 막타 -> 내가 받음(paid=true) 2) LastHit: 내가 먼저, 가짜가 막타 -> 지급 없이 파괴만(paid=false) 3) MostDamage: 가짜가 막타여도 현재 서버에 있는 최대 기여자(나)가 받음 4) MostDamage에서 내 가방이 가득(fillBag {})이면: 가짜 막타 + 가방에 안 들어가는 실제 최대 기여자는 타격 취소(stopped=TooHeavy, HP 그대로, W3-74), 막타가 실제 플레이어(나)면 막타 친 사람에게 5) 같은 틱 이중 타격: forceHit {times=2}를 HP가 1타 남은 노드(setNodeHp)에 -> 지급 1회 6) 노드당 지급은 항상 1회(Stats·nodes로 확인). LastHit·MostDamage 둘 다 한다. recipientUid는 계정번호라 가린다. (K2-05 2인 대용) 내가 R2로 돌을 캐는 동안(keyDown 유지) Server에서 같은 노드를 forceHit {userId=-101}로 깎거나 깬다: 클라이언트 TargetSelector가 남이 3초 안에 깎은 노드를 피해 다른 노드로 흩어지는지(+6 벌점), 남이 내 대상을 깼을 때 바로 다음 노드로 넘어가는지(Client 표본기로 MiningController의 대상 노드 id 변화), 타격음 한 번. MineHit의 userId가 내 것이 아니면 '남'으로 처리되는지는 첫 시도로 가리고 안 되면 K2-05 2인 부분을 BLOCKED(T19 G-25)로 적는다.
- **기대**: 이월 3.2 K2-12 그대로(노드당 지급 1회, 자리에 없는 기여자는 수령자 아님, 가득이면 막타 친 사람, 같은 틱 이중 타격 1회, 가짜 막타는 지급 없이 파괴만).
- **근거**: K2-12, K2-05, G-25 앞당김, W3-74, QA/Commands/Mining.luau

#### P5-2 — 회차5 — 노드 ID 상한(K2-13, 이 Play의 맨 마지막)

- **방법**: 먼저 Q('setRewardMode',{mode='LastHit'})로 원복을 확인한다. 돌 노드 둘을 forceHit으로 부숴 둔 뒤 Q('advanceNodeIds',{n=2147483646})를 부르고 32초(리스폰 15초 x 2회) 기다린다: 새 노드가 안 생기고(Q('nodes') 둘 다 dead) 'node id exhausted' 오류 로그가 1줄(스팸 아님). 이 상태에서 살아 있는 노드에 forceRespawn을 부르지 않는다(4a에서 V12-02를 고쳤으면 먼저 한 번 본다). 이 시험 뒤에는 새 노드가 안 생기므로 바로 Stop하고 Stop 출력(K9-04 종료 경로 오류 0도 같이)을 읽는다.
- **기대**: 오류 로그 1줄, 새 노드 0.
- **근거**: K2-13, D09

#### P6-1 — 회차6 PC 화면·입력 1(Mock, 새 프로필) — 관찰 장치와 부팅 화면

- **방법**: 시작 40초는 일부러 휘두르지 않고 지켜본다(K2-02 PC): Client 표본기 1초 간격으로 Hud.Canvas.KeyHint의 Visible·글자(10초 보인 뒤 사라지고 20초 무스윙이면 다시, 세션당 3번, 첫 스윙에 숨음), 가판 10스터드 안에서 한 번 더. 같은 시간에 K1-06: 클라이언트 출력의 오류·경고 0(ScriptContext 오류·[SMT][Client]·[SMT][Modal]·[Shop]·[Objective]·[Settings]·[Toast]·[Hud] 경고 0), PlayerGui에 Hud·HudFx·Toasts·ModalDim·Shop·Settings·Loading이 있고 Loading.Enabled = false, Workspace.ClientFx 폴더 1개(파트는 Anchored·CanCollide false). Init 순서·Start 5초는 관찰 수단이 없어 코드 근거를 인용한다(D10). G-03 화면: 곡괭이 자동 장착, 핫바·체력바 없음(StarterGui:GetCoreGuiEnabled의 Backpack·Health가 false), HUD 코인 0·가방 0/10kg. K1-07: PlayerGui에서 StringKey 속성이 있는 TextLabel·TextButton 44개와 월드 간판 SurfaceGui 라벨 17개의 글자가 비었거나 키 모양이 아닌지. 관찰 장치(이 Play 내내 켜 둔다): 1) ReplicatedStorage.Remotes의 MineHit·NodeBroken·OreGained·SellResult·Notify에 OnClientEvent를 하나씩 더 연결해 DateTime.now().UnixTimestampMillis와 이름을 shared.__T18O에 쌓는다(컨트롤러의 연결과 따로 받는다) 2) SoundService.SmtSfx의 Sound마다 .Played를 연결해 SoundId별 횟수를 센다(소리는 들을 수 없으므로 재생됨으로 갈음. 같은 SoundId를 쓰는 키가 겹치면 그 겹침을 적는다) 3) World_FloatText·World_NodeHp·Toasts의 글자·Enabled를 20Hz로 기록한다.
- **기대**: 이월 3.1 K1-06·K1-07, 3.2 K2-02 그대로.
- **근거**: K1-06, K1-07, K2-02(PC), G-03, D10

#### P6-2 — 회차6 — 입력(G-15)·판매 입력·AutoRotate

- **방법**: (K7-06) UI 위 클릭: user_mouse_input moveTo(HUD 단추 instance_path) -> mouseButtonDown·Up left -> MineStart 0. 패드: keyDown ButtonR2 -> 캔다. 모달: 홀드 중 keyPress B(상점 열림) -> 서버에 MineStop이 정확히 1번(state.remote.handled.MineStop 차이)이고 닫은 뒤(B) 저절로 다시 캐지 않음. ESC: keyPress Escape(GuiService.MenuOpened) -> MineStop 1번, 닫은 뒤 눌림이 남지 않음. 판매·상점 모드의 탭(상인 앞·가판 앞에서 R2·클릭): '광석에 가까이 가세요' 0번, 말풍선 HoldNoTarget은 0.4초 뒤 1번. 채팅 입력 중 b·e: keyPress Slash(채팅 열기) -> textInput 'b' -> 상점이 안 열리고 'e'는 판매 안 함. 로딩 중 클릭·R2·B는 회차8에서. 창 포커스 잃기는 입력 도구로 못 만든다(OS 창 전환): BLOCKED(엔진 이벤트, 코드 근거)가 기본이고 CEO가 사전에 시간표로 해 줄 수 있으면 선택. (K3-03 실제) 상인 12 안에서 keyPress E를 0.05초 간격으로 10번(actions의 wait 50): 클라이언트 잠금 0.5초로 서버 Sell 1번, 코인 1번, 영수증 1번. 빈 가방 E 10번(K3-04): 서버 신호 0, REMOTE_RATELIMITED 0, 토스트는 3초에 1번. 누른 채 상인 쪽으로 걸어가 모드가 Sell로 바뀐 뒤 손을 떼면 서버 Sell 0. (K9-05) 채광 중 이동·시프트 락·1인칭: 자기 HRP 돌리기와 히트스톱 중 MOVE_*·MOVE_FLING 0, AutoRotate가 놓음·사망·모달·곡괭이 해제·리스폰에서 true로 돌아옴.
- **기대**: 이월 3.7 K7-06, 3.3 K3-03·K3-04, 3.9 K9-05 그대로.
- **근거**: K7-06, K3-03(실제), K3-04(실제), K9-05, G-15

#### P6-3 — 회차6 — 채광 연출·가방 가득·판매 연출·HUD

- **방법**: (K2-04) 돌 3개를 손을 떼지 않고 이어 캐며 관찰 장치로 클라이언트 타격 수와 서버 hitsTotal의 차를 본다: 차 1 이하(4a 뒤), 노드가 바뀐 직후 헛타격 0, 한 타에 타격음 두 번 0, 0.1초 탭은 타격 연출 0([keyDown ButtonR2, wait 100, keyUp]). (K2-06) 돌 20개를 깨며 마지막 일격의 MineHit이 NodeBroken보다 먼저 처리되는지 센다(관찰 장치의 도착 순서. MineHit은 UnreliableRemoteEvent라 순서가 뒤집히거나 빠질 수 있다). 4a 뒤 '깨진 뒤 퉁·-숫자가 한 번 더 나는 일'은 0. (K2-07) 주변 노드를 다 깬 뒤 마지막 하나를 깰 때와 다음 광석이 있을 때: 빈 HP 바가 0.15초 안에 사라짐(4a 뒤). (K2-17) 설정 UI 크기 0/1/2(설정 UI로 바꾼다)에서 HP 바·이름 칩이 노드 윗면 +1.4, 숫자 위치, 40스터드 밖에서 사라짐: screen_capture 몇 장(카메라를 노드에서 15스터드 안으로). (K2-16) Animator:GetPlayingAnimationTracks() 이름·TimePosition으로 toolanim 슬래시 재생을 읽고 스윙 중 캡처 2장. (K2-18) 누르는 동안 ActionButton Ring(1.0 -> 1.12 -> 1.0), LowFx에서는 정적, 조용한 1초 동안 꺼짐. (K2-19) 노드 흔들림 4걸음 뒤 제자리, 스트리밍 경계에서 오류 0, 마우스 조준: user_mouse_input moveTo(노드 instance_path)로 겨누어 홀드가 그 노드를 캐는지. (K3-01 화면) 10번째 돌을 실제로 캐서 가방이 차는 순간: 배너('가방 가득!' + '상인에게 가서 팔아요') 1번, 버튼 빨강 '가득', 가방 바 빨강, 상인 안내(핀+비콘+가장자리 화살표), 가득에서 R2·탭은 흔들기 + 토스트(3초 쿨다운), 길 안내를 꺼도 가득 안내가 남음, 14스터드 안에서 비콘·화살표가 숨고 12 안에서 핀 '여기서 팔아요'. (K3-07) 판매 한 번을 0.25초 간격 캡처 4장: 영수증 약 2초, 코인 카운트업이 영수증 0.35초에 맞춰 시작, 가방 바 0.5초에 비워짐, 속성과 SellResult 중 무엇이 먼저 오는지(관찰 장치 시각). (K7-07) 설정 UI 크기에서 PC 배율 1.5로 카메라가 상인을 등진 채 판매: 코인 비행 출발점이 화면 아래 오른쪽으로 치우치는지 AbsolutePosition 숫자로. (K7-08) HUD: 코인 카운트업 0.35~1.0초(감소는 즉시 + 흔들기), 가방 바 색 60%·90%·가득, 느려짐 칩, 깊이 칩 85/173, Mock 배지, 상점 배지 3번 맥동. (K7-04) PlayerGui를 훑어 이름이 Scale인 UIScale이 Canvas 직계 6개와 월드 GUI뿐이고 UI 크기 0/1/2에서 0.9/1.0/1.15가 곱해짐. (K7-10) 관찰 장치 2로 T15 swing·hit·break·break_one·bag_add, T16 sell_cha·bag_full·ui_click·ui_open·ui_close·ui_deny·ui_tick·goal_done, T17 ui_buy가 재생됨(중복 등록 경고 0), Setting_Sfx = 0이면 무음. goal_done이 목표 끝 순간 0.6초 안에 두 번 재생되지 않음(4a P10 뒤). (K7-12) 클라이언트 출력에 속성 읽기 오류·nil 접근 0.
- **기대**: 이월 3.2·3.3·3.7의 해당 행 그대로(4a에서 고친 것은 '고친 뒤' 값).
- **근거**: K2-04, K2-06, K2-07, K2-16~K2-19, K3-01(화면), K3-07, K7-04, K7-07, K7-08, K7-10, K7-12

#### P7-0 — 회차7 PC 화면·입력 2(Mock, 새 프로필) — 허용 목록(이 Play의 맨 처음)

- **방법**: (K9-08) 새 Play 직후, 스트리밍이 다 들어온 뒤 Client에서 client-allowlist.txt의 [Snippet:DumpCompare]를 한 번 돌린다(파일 맨 위 [쓰는 법]: 데이터 구간을 ALLOW_TEXT에 등호 5개짜리 긴 문자열로 붙이고 MODE='compare'). 이번 T18에는 프롬프트 시험(promptProbe)이 없다. 이어 MODE='dump'로 PlayerGui.ProximityPrompts 하위와 ENGINE 줄 수를 뽑는다. World_FloatText 풀 8개의 이름을 덤프로 적는다. 태그 Ground 14.
- **기대**: missing=0. 예상 UNLISTED는 PlayerGui 직속 World_* 다섯 종(W3-63), 예상 DISABLED는 Workspace.Zone1.Secrets 아래 69개(폴더 1 + 자손 68, FAIL로 세지 않고 개수만). ClientFx 파트(디브리 24·숫자 닻 8·HP 바 닻 1·GuideAnchor·World_GuideBeacon)·World_NodeHp의 Pop·곡괭이 아래 toolanim·Tool 자손이 UNLISTED로 나오는지는 나오는 대로 적는다(Q-02). 상점 미리보기에 Tool 클래스 0, SoundService.SmtSfx 아래 Sound는 통과.
- **근거**: K9-08, G-27, W3-54·W3-63

#### P7-1 — 회차7 — 상점·목표·설정 화면

- **방법**: (K4-06) HUD 상점 단추(user_mouse_input)·keyPress B·패드 ButtonY로 열고 CloseButton·딤·B·ButtonB로 닫는다. 열리면 Shop.Enabled와 UIState 모달, 채굴 중에 열면 MineStop 1번·스윙 0(상점 -> 설정 전환도 계속 막힘), 닫으면 바로 캘 수 있음, 채팅 b로는 안 열림, 사이드 메뉴 위치. (K4-07) 코인 35·목표 4단계 상태를 실제 진행으로 만들고(돌 10개 판매) B: 가방 탭 먼저, 천 가방 '다음!' -> 구매: 서버 ShopBuy 1건, 코인 바로 20(+보상), 카드 사용 중, 곡괭이 2단계 구매 시 PickaxeTier 2·카드 2 Equipped·카드 1 Owned·스탬프·ui_buy·토스트, BUY_ORDER·BUY_INVALID·HANDLER_ERROR 0, 모자란 카드(NextShort)는 부족액 토스트·ui_deny·서버 신호 없음, 구매 단추 연타해도 구매당 1건, 응답 뒤 0.5초 안 새 호출 0. (K4-09) 패드: keyPress ButtonY -> 처음 선택(4a 뒤 첫 카드) -> DPadRight·DPadDown으로 카드까지 -> ButtonA 구매(캐릭터 점프 0) -> ButtonB 닫기, 선택 테두리 안 잘림. (K4-10) PlayerGui.Shop 아래 Tool 클래스 0개, 곡괭이 1·2단계 카드 모델·3단계 아이콘, 딤 페이드·패널 떠오름·스탬프 캡처, LowFx에서 모달 열림 페이드(4a 뒤 0.1초). (K5-05) 목표 알림·소리: 접속 때 몰린 알림 순서, toast.step_done이 키 모양이 아님, 보상 칩 = n(n=0이면 칩 없음), 첫 판매로 3단계를 끝낼 때 goal_done 1번(4a 뒤). (K5-06) 목표 카드: 배지 '목표 i/9', Row3, 보상 칩 = min(단계 보상, TutorialRewardLeft), 높이 120/Footer 84, 새 단계 3초 자동 펼침, Chevron, 달성 때 카드 축하 1번·건너뛰기·접속 직후엔 없음, 9단계를 끝내는 순간 toast.soon_zone 배너 1번·종료 카드·5초 뒤 접힘(다시 접속 뒤 배너 없음은 회차12). (K5-07) '상점 열기' 칩이 해당 탭·카드를 가운데에 두고 열고 '길 안내' 칩이 화살표를 바로 켜고 끄며 서버 SettingsSet('Guide',0|1)이 약 1초 뒤 1건. (K5-08 화면) 부팅 직후·노드가 생긴 뒤·대상 노드를 깬 직후·사망 뒤의 화면 핀·화살표를 서버 GuideTarget과 비교(부팅 직후 TutorialNode (31,0.52,-54), 대상 노드를 깨면 2초 안 기다리고 바로 다음, 멀어 스트리밍 안 된 심층 구리가 목표여도 서버 좌표). (K5-09) 설정 패널 7줄(PC는 5줄, 음악 줄 없음): LowFx·언어·UI 크기·길 안내는 즉시 반영, 서버 속성은 약 1초 뒤(state.remote.handled.SettingsSet 1건), 같은 키 연타는 마지막 값 1건, 7줄을 빠르게 눌러도 REMOTE_RATELIMITED·BADARGS 0, 패널을 열고 닫기만 하면 0건. 범위 밖 직접 전송 Client Remotes.SettingsSet:FireServer('LowFx',2) -> REMOTE_BADARGS +1, Setting_LowFx 그대로(시험분으로 따로 셈). (K5-10) 언어 English: 상점·설정·목표·HUD·'자리 부족' 칩·광석 이름이 바로 바뀌고 월드 간판은 한국어 고정.
- **기대**: 이월 3.4·3.5 해당 행 그대로(4a에서 고친 것은 '고친 뒤' 값).
- **근거**: K4-06, K4-07, K4-09, K4-10, K5-05~K5-10

#### P7-2 — 회차7 — 맵·간판

- **방법**: (K8-01) 평지에서 제자리 점프와 연속 점프([keyDown Space, wait 2000, keyUp])의 발 최고 높이(Server에서 HRP 최고 y - 서 있을 때 y)를 재 7.2(공칭)와 8.8(웨이브 2d 실측) 가운데 어느 쪽인지 적는다. (K8-02) Gate 탑 받침 테두리(윗면 2.3, 폭 0.8)에서 Shaft1 테두리(10.3, 폭 0.4)로 벽에 붙어 점프 10번, 올라서면 Shaft2(18.3)·Shaft3(26.3)까지, 꼭대기에서 키오스크 쪽으로 달려 뜀. 첫 칸(8.0)을 못 오르는 것이 기대이고 오르면 PM에게 바로 알린다(W3-75). (K8-03) Server로 Workspace.Zone1.Plaza의 키오스크 Base·Tower_Base 가장자리 8방향·모서리 8곳 좌표를 읽고 각 자리에서 연속 점프 10번: 서버 기록기로 HRP 최고 높이, 벽·지붕 위에 선 프레임 수, 상인 자리 안에 든 프레임 수를 센다(기대 0·0, 최고 약 10~11: Base 1.2 + 8.8 = 10.0, Tower_Base 2.3 + 8.8 = 11.1). 판매 링에서 판매가 그대로 되고 카메라가 투명 벽(CanQuery 끔)에 막히지 않음. (K8-04 PC) 현재 Studio 창(788x675 근처)에서 Settings.Canvas.Panel.AbsoluteSize.Y·Rows.AbsoluteWindowSize: 패널 415, 줄 창 338, 6줄에 스크롤 막대 없음, UI 크기 0·1·2(s 0.84·0.94·1.08)에서 Rows.AbsoluteWindowSize.X = AbsoluteSize.X. 작은 화면은 회차9. (K8-05) 길에서 character_navigation으로 OakBack(-74,-22)·MidWestShoulder(-58,-186)·SpireBack(0,-318. W3-76으로 옮겼으면 PM이 준 좌표)까지: 닿는다(Path Blocked면 길 위 중간 지점을 거친다), 카메라가 절벽에 안 낌, 상자는 보이지만 프롬프트가 없어 반응 없음(예상). (K8-06) 동쪽 (7,5,-311)쯤에서 SpireBack 상자: 옮기기 전에는 뒤 오른쪽이 절벽 장식 F_13_4_1에 묻힘(알려진 것), 옮긴 뒤는 안 묻힘 - screen_capture 2장. (K8-08) 멀리서 상자로 다가가며 Cache 모델이 통째로 들어오고 턱·디딤돌이 늦어 허공을 밟는 일 0. (K8-09) 광석 노드 위에 올라서도 MOVE_* 0, 노드와 캐릭터의 충돌은 Body만, 상인 (0,3.25,-38)·포탈 2 (-52,0.9,-4)·안내가 같은 값. (K7-09) 광장·문 간판 13종 17라벨이 한국어이고 멀리 갔다 돌아와도 다시 채워짐(world.portal2.progress에 400 코인·총 Lv 10), HUD 위쪽 막대가 가까운 문 간판을 가리는지 적는다.
- **기대**: 이월 3.8 K8-01~K8-09, 3.7 K7-09 그대로.
- **근거**: K8-01~K8-06, K8-08, K8-09, K7-09, VDZ-1·VDZ-2

#### P8-1 — 회차8 부팅 지연(QA_BOOT_DELAY, Mock)

- **방법**: Edit에서 ServerStorage:SetAttribute('QA_BOOT_DELAY', 12)(이미 있으면 멈추고 보고, 속성은 이 하나뿐). start_stop_play(true) 직후 Server execute_luau로 0.2초 간격(os.clock 25초 상한)으로 DataLoaded·HRP Anchored·Q('ping').services 개수·MOVE_ZONE 총계를 적는다: 지연 동안 (false, true, 빈 목록) -> 서비스 14개 Init·Start -> profile loaded -> DataLoaded true -> 앵커 해제(순번이 이 순서). 출력에 [SMT][Boot][I] boot delay seconds=12. 같은 시간 Client execute_luau(Loading은 손으로 켜고 끄지 않는다): PlayerGui.Loading.Enabled를 1초 간격으로 적고 10초 넘게 SlowLabel Visible, 팁 글자가 3초마다 바뀜, 버전 글자(기대 '빌드 0 · 서버 studio', 영어 'Build ... · Server ...'. 실제 글자를 적는다), 로딩 중 keyPress B·keyDown ButtonR2 -> 상점 안 열림·MineStart 0, HUD 상점 단추 클릭 무반응. 닫히는 때: DataLoaded 뒤 최소 1초 + 0.4초 페이드 뒤 Enabled = false, 그 뒤 채굴 억제가 풀림(actionMode가 Hidden에서 풀림). 닫힌 뒤 곡괭이 자동 장착·앵커 해제, MOVE_ZONE 0(K1-10: 해금 판정은 프로필 없이도 존 1은 true). 끝나면 Stop -> Edit에서 QA_BOOT_DELAY를 지우고 ServerStorage:GetAttributes()가 비었는지 확인(저장 전에 반드시). P6('첫 스폰 30초 지연·Loading 화면이 늦게 생김')은 Play로 못 만든다(D11): Edit 사례 인용으로 BLOCKED(Edit 근거).
- **기대**: 이월 3.1 K1-09·K1-10 그대로.
- **근거**: K1-04(부팅 직후 접속), K1-09, K1-10, G-03, T10 이월 3.5(Play C)

#### P9-1 — 회차9 폰 에뮬레이터(CEO 몫이 있다. 기기마다 에이전트를 끊는다)

- **방법**: 도구에는 기기 전환이 없다(계획 A-T18: 도구로 안 되면 CEO에게 요청). 에이전트는 CEO가 기기를 바꿔 둔 상태에서 시작한다(PM이 CEO에게 요청·확인한 뒤 시작). 새 Mock 프로필 Play에서 Client로 viewport 크기와 PlayerGui Canvas AbsoluteSize를 읽어 844x390의 캔버스가 750x333인지 적는다(640x360은 693x351). 기기마다: (K7-01) ActionButton의 HitArea·DepthChip·JumpButton·SideMenu의 AbsolutePosition·AbsoluteSize를 읽어 이월 3.7 K7-01의 값(750x333 보통 중심 (591,255)·히트 128, 크게 (581,245)·시각 124·히트 148, 693x351 보통 (526,271)·크게 (516,261)·깊이 칩 -5 등)과 겹침 0을 대조한다(채굴 버튼 크기는 설정 패널로 보통·크게). (K7-02) 리스폰 뒤와 기기 전환 직후 점프 버튼 추적·재배치. (K7-03) 'UI 크기 크게'(1.15)를 켜고 캡처 2장(겹침 9.9dp·28.5dp는 판단 자료). (K7-11) Shop.Canvas.AbsoluteSize / Scale.Scale(캔버스 dp)과 Panel.Fit를 같이 읽어 750x333 -> 0.99062, 693x351 -> 1, 844x390 기기 -> 캔버스 기준으로 읽은 값(Q-05)과 대조하고 카드 Halo·'다음!' 리본·선택 테두리가 스크롤러 8dp 안에서 안 잘림. (K8-04) 설정 패널 844x390 -> 374·줄 창 297, 640x360 -> 344·267, 스크롤 있음. (K3-08) 가판 앞 15.3·18.7·15.71스터드에서 터치 버튼이 Shop(금색)으로 바뀌고 탭이 ShopController.open()을 열며 캐는 중이면 Mine 유지, 상인-가판 겹침 구간은 가방이 있으면 Sell·비었으면 Shop. (K2-02 터치) 첫 스윙 전 TouchHint('버튼을 꾹 누르면 캐요')가 ActionButton 히트 위 16dp, 가판 앞에서 헷갈리는지 적음. (K2-18) 버튼 크기 1.2배와 겹침 0. (K7-06 터치) user_mouse_input으로 ActionButton HitArea 위 mouseButtonDown을 누른 채 keyPress B로 모달을 열면 홀드가 풀리고 닫은 뒤 저절로 다시 캐지 않음, 손가락이 영역을 벗어나도 홀드 유지(moveTo로 버튼 밖으로). 에뮬레이터에서 user_mouse_input이 터치 입력으로 들어오는지는 첫 시도로 가리고 안 되면 해당 항목은 BLOCKED로 적고 T18M(실폰)로 넘긴다.
- **기대**: 이월 3.7 K7-01~K7-03·K7-11, 3.8 K8-04, 3.3 K3-08 그대로.
- **근거**: K7-01, K7-02, K7-03, K7-11, K8-04, K3-08, K2-02(터치), K2-18, K7-06(터치), G-14
- **CEO 몫(사전 점검의 표기)**: Play 화면의 기기를 폰 가로 844x390으로, 이어서 640x360으로 바꾼다(에이전트를 끊는 두 번 앞). 각 1~2분, 합 약 10분.

#### N-1 — 회차10 네트워크 모사 — 결정 나무 1: 준비와 기준

- **방법**: 모사는 에이전트가 바꾸지 않는다(계획 3장 규칙 9). 회차10 앞에서 Play가 꺼진 상태로 PM을 거쳐 CEO가 Studio 네트워크 모사 설정 Incoming Replication Lag를 0.25초로 켠다(계획의 이름은 'Incoming Replication Lag 0.2~0.3초와 지터'. 지터 설정 이름이 계획에 없어 기본은 0.25 한 값이고 한계로 적는다). Edit에서 pcall로 settings().Network.IncomingReplicationLag를 읽을 수 있으면 값을 적는다(읽기만). 판정 기준: 지연 L초이면 서버가 보는 위치가 걷기 속도 16.28 x L 스터드 뒤처진다(L=0.25 -> 4.1스터드). 지연 0 기준선(회차1 끝에서 잰 것)과 켠 값의 '교차 시각 차'가 0.5 x 설정값(0.125초, 약 2스터드) 이상 늘면 서버 위치를 늦춘다. 서버 -> 클라이언트 방향은 ShopBuy('Bag',1) 왕복이 기준선보다 0.5 x 설정값 이상 늘면 클라이언트로 오는 복제가 늦는 것이다.
- **기대**: 판정은 N-3.
- **근거**: A-T18, 계획 3장 규칙 9·Q13, 레드팀 계획 3장(지연·패킷 조작)
- **CEO 몫(사전 점검의 표기)**: 회차10 앞에서 Play가 꺼진 상태로 Incoming Replication Lag를 0.25초로 켠다(약 2분).

#### N-2 — 회차10 — 결정 나무 2: 표본 방법

- **방법**: Server와 Client에 같은 기록기를 켠다(각각 execute_luau 한 번, 바로 돌아옴). Server: shared.__T18R={}; local R=shared.__T18R; if shared.__T18Rc then shared.__T18Rc:Disconnect() end; shared.__T18Rc=game:GetService('RunService').Heartbeat:Connect(function() local p=game:GetService('Players'):GetPlayers()[1]; local r=p and p.Character and p.Character:FindFirstChild('HumanoidRootPart'); if r and #R<4000 then R[#R+1]={DateTime.now().UnixTimestampMillis,r.Position.Z} end end); return 'on'. Client는 같은 코드에서 p를 game:GetService('Players').LocalPlayer로 바꾼다. 시계는 DateTime.now() 벽시계를 쓴다(Server·Client가 같은 PC라 어긋남이 없다. workspace:GetServerTimeNow가 지연 설정에 영향을 받는지는 모르므로 쓰지 않는다). 걷기: character_navigation (0,1,-60) -> (0,1,-100) -> (0,1,-60) -> (0,1,-100) 세 다리(길 위 z -80을 세 번 지난다, speed_multiplier 1.0). 읽기(양쪽 같은 코드): shared.__T18Rc:Disconnect(); local R=shared.__T18R; local o={}; for i=2,#R do local a,b=R[i-1],R[i]; if (a[2]>-80)~=(b[2]>-80) then o[#o+1]=string.format('%.0f',(a[1]+b[1])/2) end end; return table.concat(o,' '). 두 줄의 같은 순번 교차 시각 차(서버 - 클라이언트)의 평균이 lag(초)다. 기준선 lag0은 회차1 끝(P1-6)에서 같은 방법으로 잰 값이고 이 회차의 lagOn과 비교한다. RTT: Client에서 Remotes.ShopBuy:InvokeServer('Bag',1)를 5번(1초 간격, Owned 응답이라 신호 없음) 불러 os.clock 차의 평균을 기준선과 비교한다.
- **기대**: 모사가 서버 위치를 늦추면 lagOn - lag0이 L에 가깝다(L=0.25면 약 0.25, 문턱 0.125).
- **근거**: A-T18(Server·Client HRP 표본 비교), 레드팀 5.3(E7 기록기)

#### N-3 — 회차10 — 결정 나무 3: 분기

- **방법**: 1) lagOn - lag0 >= 0.5 x L(0.125초)이면 모사가 서버 위치를 늦춘다 -> 회차11을 모사를 켠 그대로 정직한 15분으로 돌린다(freeze+jump 없음). 2) 미만이고 RTT가 늘었으면(서버 -> 클라이언트만 늦음) 서버 위치는 안 늦춘다 -> 회차11은 freeze+jump로 바꾸고 그 전에 PM을 거쳐 CEO에게 모사를 꺼 달라고 요청한다(A-T18). 이 회차의 N-4(K2-05·K4-08)는 모사가 켜진 채 한다(클라이언트 쪽 지연 시험이라 2)여도 유효). 3) 둘 다 안 늘었으면 설정이 안 먹은 것: CEO에게 한 번 껐다 켜 달라고 하고(Play를 다시 시작) 다시 잰다. 그래도 같으면 모사를 BLOCKED로 적고 freeze+jump로 간다. 4) CEO가 못 켜 주면 모사 회차는 BLOCKED(T19에서 다시)이고 회차11은 freeze+jump로 돌린다(에이전트 혼자 할 수 있다. 질문 참조).
- **기대**: 분기 결과와 값(lag0, lagOn, RTT0, RTTon)을 보고에 적는다.
- **근거**: A-T18, 9.1 G-16
- **CEO 몫(사전 점검의 표기)**: 판정이 2)·3)·4)이면 회차11 앞에서 모사를 끈다(약 1분). 1)이면 켠 채 두고 회차11이 끝난 뒤 끈다.

#### N-4 — 회차10 — 지연 회차 시험(K2-05, K4-08)

- **방법**: 모사가 켜진 채로 새 Mock 프로필. (K2-05) 회차6의 K2-04를 다시 한다(돌 3개를 이어 캠, 관찰 장치로 클라이언트 타격 수와 서버 hitsTotal): 4a 뒤 기대 차이 1 이하, 지연 250ms를 넘는 환경의 두 번은 의도된 한계이고 새 노드 첫 타격은 최대 0.15초 어긋날 수 있다. 지금 코드(4a 전)의 예상은 왕복 0.25~0.33초에서 한 타에 연출 2번이다. 2인 대용은 회차5의 가짜 기여자로 한 번 더 한다. (K4-08) 곡괭이를 살 코인을 실제 판매로 만들고 B로 열어 구매를 누른 뒤 곧바로 다른 탭(user_mouse_input으로 Tab_Bag)으로 바꾼다: 응답 동안 모든 구매 단추가 잠기고 '구매 중...'이 보이며, 스탬프·'구매 중...'이 어느 카드에 뜨는지 적는다(4a 뒤: 다른 탭 카드엔 안 뜬다). 3초 제한 자체는 0.25초 지연으로 안 걸린다(D08): T17 Edit 사례를 인용한다.
- **기대**: 이월 3.2 K2-05, 3.4 K4-08 그대로.
- **근거**: K2-05(지연), K4-08, D08

#### FJ-1 — 회차11 — freeze+jump 준비(서버가 정체를 실제로 보는지 먼저)

- **방법**: 판정이 N-3의 2)·3)·4)일 때만(CEO가 모사를 끈 뒤, 회차11 Play의 맨 앞) 한다. 길 (0,1,-60)에 가만히 서서 서버 10Hz 기록기(T-1)를 켠다. Client에서 한 번: local c=game.Players.LocalPlayer.Character; local r=c.HumanoidRootPart; r.Anchored=true; task.wait(2.0); r.CFrame=r.CFrame+Vector3.new(0,0,-32.6); r.Anchored=false; return 'ok'. 판정: 서버 기록에서 정체 동안(2초) HRP 이동 1스터드 미만이고 풀린 뒤 한 표본(0.1초) 안에 약 32스터드 이동, Server에서 HRP.Anchored는 계속 false, state.sec.totals에 신호 0(MOVE_DEFERRED는 가능). 서버가 정체 동안에도 계속 움직이는 것으로 보면 freeze+jump가 서버에 안 보이는 것이니 회차11을 BLOCKED로 PM에 보고한다(D06). 이 확인이 끝난 시각의 state.sec.totals를 기준값으로 적고 정직한 15분은 그 시각부터 900초로 센다.
- **기대**: 서버가 정체와 도착을 본다.
- **근거**: D06, 레드팀 RT-01(E7)

#### FJ-2 — 회차11 — 정직한 15분 2회차(freeze+jump 또는 모사 켠 채)

- **방법**: H-1·H-2·H-3과 같은 정직한 15분이다(새 Mock 프로필). N-3의 1)이면 모사를 켠 그대로 돌리고 정체 모사는 하지 않는다. 2)·3)·4)이면(모사 끈 상태) freeze+jump를 약 1분에 1번, 15번 넣는다. S 순서 [0.5, 1.0, 2.0, 3.0, 1.0, 2.0, 0.5, 3.0, 2.0, 1.0, 3.0, 0.5, 2.0, 1.0, 3.0](0.5 x 3, 1.0 x 4, 2.0 x 4, 3.0 x 4), 시각은 sessionMetrics.seconds 45, 105, 165 ... 885. 길 구간에서만 한다: character_navigation으로 (0,1,-52)에 간 뒤 Client에서 방아쇠를 건다(걷기 1초가 지나면 자기 HRP를 S초 고정했다 풀며 WalkSpeed x S스터드 앞으로. 이 호출은 바로 돌아오고 방아쇠는 백그라운드에서 기다린다): local S=2.0; local P=game.Players.LocalPlayer; local t0=os.clock(); task.spawn(function() local w=0; while os.clock()-t0<40 do local c=P.Character; local h=c and c:FindFirstChildOfClass('Humanoid'); local r=c and c:FindFirstChild('HumanoidRootPart'); if h and r and h.MoveDirection.Magnitude>0.1 then w+=task.wait() else w=0; task.wait() end; if w>=1.0 and h and r then local ws=h.WalkSpeed; local f=Vector3.new(r.CFrame.LookVector.X,0,r.CFrame.LookVector.Z).Unit; r.Anchored=true; task.wait(S); local d=ws*S; local rp=RaycastParams.new(); rp.FilterDescendantsInstances={c}; if workspace:Raycast(r.Position,f*(d+3),rp)==nil then r.CFrame=r.CFrame+f*d else d=0 end; r.Anchored=false; shared.__T18FJ={S=S,ws=ws,d=d,t=os.time()}; return end end; shared.__T18FJ={S=S,timeout=true} end); return 'armed'. 이어서 character_navigation (0,1,-120)으로 걷는다(걷는 도중 방아쇠가 1초 뒤 당겨진다. 길 (0,-52)~(0,-118)은 직선 14폭이라 S=3.0이어도 걷기 16 + 점프 48.8 = 약 65스터드로 들어간다). 끝나면 Client에서 shared.__T18FJ를 읽고(d=0이면 막혀서 건너뜀으로 적고 다음 분에 다시) Server에서 state.sec.totals와 state.move(budget·cap) 한 줄을 적는다. 이벤트 직후 3초는 판매·채굴 시작을 하지 않는다(그 구간의 MOVE_DEFERRED·MOVE_REACH는 정체 모사의 결과로 따로 센다). 나머지 시간은 H-2의 바퀴를 돈다. 방아쇠가 안 당겨지거나(MoveDirection이 도구 걷기에서 0) 백그라운드 스레드가 호출 뒤 죽으면 대안: Client 한 호출 안에서 RenderStepped(우선순위 Last)로 hum:Move(방향, false)를 매 프레임 불러 직접 1.0초 걷고 고정·점프·1초 더 걷기(한 번만 Move를 부르면 기본 조작 모듈이 다음 프레임에 0으로 덮는다).
- **기대**: S가 3.0 이하인 이벤트에서 되돌림 0, 이벤트당 신호 점수 합 2 이하(3.0초에서 소프트 한 번까지 가능, 신호 0이 정상), 15분 합계는 G-16 상한(MOVE_* 소프트 합 <= 4, WOULD_ACT 0, sec.score <= 10). 걸리는 것이 정상이 아니다: 걸리면 오탐 후보로 정체 길이와 d 값(ping·dtp95·gap·stall)을 적는다. S 3.5 이상은 되돌림이 기대값이라 쓰지 않는다.
- **근거**: G-16, A-T18, 레드팀 V-89·RT-89, MovementGuard(CAP_SECONDS 2.5·SLACK 6·HARD_DEFICIT 12)
- **CEO 몫(사전 점검의 표기)**: N-3이 2)·3)·4)면 이 회차 앞에서 모사를 끈다(PM 경유, 약 1분). 1)이면 켠 채 두고 이 회차가 끝난 뒤 끈다.

#### D-1 — 회차12 D1 (Dev 모드 첫 Play)

- **방법**: 전제: PM이 4a에서 DEV_STORE_ALLOWED = true로 바꿔 미러·서명까지 맞춘 상태(D01). Edit에서 ServerStorage:SetAttribute('QA_PERSIST', true)(다른 QA_ 속성은 없어야 한다). Play 시작: 부팅 줄 mode=Dev, 속성 DataMode='Dev', Q('ping').dataMode 'Dev', HUD Mock 배지 숨김(K7-08), 'dev store unavailable, using mock' 경고가 없어야 한다(있으면 API 접근이 꺼진 것이니 PM·CEO에게). 새 Dev 프로필로: 실제 채굴 3개(1단계) -> Q('fillBag',{}) + questEvent(2) -> 판매(3) -> 천 가방·돌 곡괭이를 UI로 구매(4·5) -> 한 방 정확히 2번(Stats.OneHits = 2, 6단계) -> grantCoins로 TeaserPeak 160 이상(7단계 건너뛰기, kind=skip) -> 8단계는 Q('teleport',{band='Deep'}) 뒤 구리 노드에 forceHit 3번 -> grantCoins {amount=400}로 9단계 끝(배너 toast.soon_zone 1번) -> 설정 UI: LowFx 켬·언어 English·UI 크기 크게 -> 가방에 돌 몇 개와 코인을 남김. 각 사건 뒤 15초 안팎에 Q('readStored')로 저장이 따라오는지 본다(requestSave는 플레이어당 15초에 1번으로 합쳐진다. K4-01의 requestSave 갈음). Q('saveRoundTrip') -> ok·code 'OK'(Dev, G-18). Q('deadSessionProbe',{})를 시작(백그라운드, 약 45~55초)하고 15초마다 같은 명령으로 진행을 읽어 state 'done'·takenOver true·tookSeconds 90 미만, 킥 0. Q('readStored')의 data: Tutorial.Ladder 'Base9', StepIndex·Rewarded(7단계 id 없음)·RewardedCoins(건너뛴 20이 빠져 80), Settings, Stats.OneHits 2·BagFulls·Deaths. [SMT][Beat] kind=goal id=<단계 id>·kind=skip 줄에 이름이 없고 uid만(G-24). Stop 출력을 읽는다(다음 Play 전에).
- **기대**: 이월 3.5 K5-11, G-18(Dev saveRoundTrip·deadSessionProbe) 그대로.
- **근거**: K5-11, K4-01(requestSave), K1-12 아님, G-18, G-24, D01·D12
- **CEO 몫(사전 점검의 표기)**: 'Studio의 API 서비스 이용 활성화'가 켜져 있는지만 확인(HANDOFF상 켜짐. 부팅 줄로도 보임).

#### D-2 — 회차12 D2 (Dev 모드 둘째 Play)

- **방법**: 같은 QA_PERSIST 상태로 Play. 접속 직후 속성: Coins·BagKg·PickaxeTier 2·BagTier 2·TutorialStep 10(9단계 끝)·TutorialRewardLeft 20·OneHitCount 2·Setting_* 저장값, HUD·카드·설정 UI에 반영(English, UI 크기 크게), 목표 카드 종료 상태, 다시 접속하면 toast.soon_zone 배너가 안 뜸(K5-06), [SMT][Beat] kind=catchup 0(K5-11), BagFulls가 접속 때 안 늘어남(K3-01), 설정이 유지됨(K5-09). Q('readStored')의 data.Security.Sessions에 직전 세션 요약 1개(trips·resets·nodesBroken·mineStreakMax·tripMean·sellGapCv, K9-06)와 점수 이월(G-29, 점수가 0이 아니면 이월 확인). K2-10 둘째 회차: OneHitCount가 2로 시작하는 계정에서 한 방 5번: 풀 연출 1번(3번째 한 방), 4번째부터 짧은 팝, 토스트는 첫 한 방에만(이미 지나 안 뜸). 자동 저장 60초: Q('resetProfile')(메모리만 새 템플릿으로, 저장 요청 없음) -> 즉시 Q('readStored')는 옛 값 -> 65초 뒤 Q('readStored')가 새 값이면 PASS(DataService가 저장마다 로그를 안 남겨 이 방법뿐. '중복 저장 0'은 판정하지 않고 T19 G-29로 넘긴다: D12). 끝나면 Stop, Edit에서 ServerStorage의 QA_PERSIST를 지우고 GetAttributes가 비었는지 확인. Dev 프로필은 템플릿으로 남는다.
- **기대**: 저장한 값이 모두 복원, catchup 0, Sessions 1개, 자동 저장 확인.
- **근거**: K5-11, K2-10(둘째 회차), K5-06, K5-09, K3-01, K9-06, G-18, G-29, Q-18

#### Q-1 — 회차13 QA 제거 부팅(선택, 8분)

- **방법**: Edit에서 ServerStorage:SetAttribute('QA_FORCE_LIVE', true)(다른 QA_ 속성이 없을 때) -> Play: ServerScriptService:FindFirstChild('QA')와 ServerStorage:FindFirstChild('DebugBridge')가 둘 다 nil, 부팅 줄 qa=absent, BootCheck Qa 행 'qa=absent' PASS, 나머지 요약 fail=0, Services 행 pass(14개 Init·Start), 오류 0, mode=Mock. 웨이브 3이 QA 명령 모듈 4개와 서비스의 qa* 함수(qaSetTier·qaSetStep·qaForceHit 등)를 더했으니 QA 없이도 서비스가 부팅하는지 보는 것이다. 끝나면 Stop -> 속성 제거 확인.
- **기대**: qa=absent, fail=0, 서비스 14개.
- **근거**: T10 이월 3.6(Play D), G-28 앞 점검

#### M-1 — 항목 id -> 회차 대응표(빠짐없음 확인용)

- **방법**: R0: K1-11 K7-13 K9-09 K9-11. 회차1: K1-01 K1-02 K1-03 K1-04 K1-05 K1-08 K1-12(C-18은 BLOCKED, T20) K2-11 K3-01(서버) K3-02 K3-03(QA) K3-04(드롭) K3-05 K3-06 K5-03 K5-04 K9-02 K9-03 K9-04 K9-07 + G-02 G-19a N-0 Mock saveRoundTrip. 회차2: K2-01 K2-03 K2-08 K2-09 K2-10(새 계정) K2-14 K2-15 K4-01 K4-02 K4-05 K5-01 K5-02 K5-08(서버 속성). 회차3: K1-12(102 표본) K2-15 K3-06 K5-01(1~8단계) K5-12 K9-01 K9-02 K9-06(살아 있는 칸) K9-10. 회차4: K4-03 K4-04 K6-01 K6-02 K6-03 K6-04 K7-05 K8-07 K9-12(BLOCKED). 회차5: K2-05(대용) K2-12 K2-13. 회차6: K1-06 K1-07 K2-02(PC) K2-04 K2-06 K2-07 K2-16 K2-17 K2-18 K2-19 K3-01(화면) K3-03(실제) K3-04(실제) K3-07 K7-04 K7-06 K7-07 K7-08 K7-10 K7-12 K9-05. 회차7: K4-06 K4-07 K4-09 K4-10 K5-05 K5-06 K5-07 K5-08(화면) K5-09 K5-10 K7-09 K8-01 K8-02 K8-03 K8-04(PC) K8-05 K8-06 K8-08 K8-09 K9-08. 회차8: K1-04(부팅 직후 접속) K1-09 K1-10. 회차9: K2-02(터치) K2-18 K3-08 K7-01 K7-02 K7-03 K7-06(터치) K7-11 K8-04(작은 화면). 회차10: K2-05(지연) K4-08. 회차11: K9-01(둘째) K9-02. 회차12: K1-04 아님, K2-10(OneHitCount 2) K3-01(재접속) K4-01(requestSave) K5-06(재접속) K5-09(재접속 유지) K5-11 K9-06(Sessions) + G-18 G-29.
- **기대**: 99항목(K1 12, K2 19, K3 8, K4 10, K5 12, K6 4, K7 13, K8 9, K9 12)이 모두 한 회차 이상에 있다.
- **근거**: 이월 3장 전체

### 3.4 디자인팀이 낸 맵·UI 확인 절차

좌표와 기대값은 디자인 사전 점검이 Studio(Edit)에서 읽은 것이다. 이 항목들은 주로 묶음 H(회차7)와 I(회차9)가 쓴다.

#### K8-01 — 점프 실측(발이 오르는 높이)과 서 있을 때 몸 중심 높이 h0

- **방법**: 장터 바닥 평지 (6, 0.7, -46)에 서서 1초 뒤 HRP.Y를 읽어 h0 = HRP.Y - 0.7로 적는다. 제자리 점프 10번과 연속 점프(점프 키를 누른 채) 10번의 HRP.Y 최고를 30Hz 이상 표본으로 읽는다(캐릭터 읽기는 Server execute_luau에서 된다). rise = 최고 - 서 있을 때 HRP.Y. 같은 때 StarterPlayer 값(CharacterJumpHeight 7.2, UseJumpPower false, Workspace.Gravity 196.2)과 Humanoid.WalkSpeed도 적는다(게임은 빈 가방에 16.2772, StarterPlayer 값은 16.00).
- **기대**: rise 약 8.8(웨이브 2d 실측. 공칭 7.2와 어느 쪽인지 적는다). h0는 약 2.25(레벨 디자인 2.3.2의 HRP 최고 19.2 = 뚜껑 8.15 + 8.8 + 2.25에서 거꾸로 계산한 값이라 실제와 다를 수 있다). 이 h0로 K8-02·K8-03을 발 높이(= HRP.Y - h0)로 적는다. rise가 8.8과 다르면 PM에게 알린다(키오스크 벽 13.2, 99_validate의 JUMP_RISE 8.8, 디딤돌 간격 ≤ 3이 모두 이 값에 기댄다).
- **근거**: K8-01, 완-38, DZ검-2, 레벨 디자인 2.3.2, 사전 점검 DP-01

#### K8-02 — 게이트 탑 오르기(VDZ-1): 받침 테두리에서 Shaft1 윗면으로 올라서는가, 올라서면 꼭대기에서 키오스크 벽을 넘는가. K8-03보다 먼저 한다

- **방법**: 먼저 K8-01로 h0를 잰다. 동쪽 타워 중심 (14, -26): 받침 Tower_Base 7.0×7.0 윗면 2.3(x 10.5~17.5, z -29.5~-22.5), Shaft1 5.4 윗면 10.3(x 11.3~16.7), Shaft2 4.6 윗면 18.3(x 11.7~16.3), Shaft3 3.8 윗면 26.3(x 12.1~15.9, z -27.9~-24.1). ① 장터 바닥 (9.5, 0.7, -26)에서 동쪽을 보고 점프해 받침 윗면에 오른다(1.6 오름). ② 서쪽 테두리(x 10.5~11.3)에서 HRP를 x 10.55~10.8, z -26에 두고(벽에서 0.5 이상, 가장자리 안쪽) 동쪽(벽)을 보고 제자리 점프 10번. 북(HRP z 약 -29.1), 남(약 -22.9), 동(x 약 17.1) 테두리도 10번씩, 모서리 4곳도 10번씩. 시도마다 발 최고, 끝 Humanoid 상태·FloorMaterial, 1초 뒤 발 높이와 (x, z)를 적는다. 올라섬 = FloorMaterial이 Air가 아니고 1초 넘게 서서 발 10.3 ± 0.15. ③ 올라서면 바로 PM에게 알린 뒤 Shaft1 테두리(x 11.3~11.7)에서 Shaft2 윗면 18.3, 거기서 Shaft3 윗면 26.3까지 같은 방법으로 해 보고 막힌 칸과 최고 발 높이를 적는다. ④ Shaft3 윗면에 서면 모서리 (12.1, 26.3, -27.9)에서 키오스크 중심 (0, -38) 쪽으로 달려 뛰어 발 높이를 0.1초마다 적고 첫 안정 착지(벽 위·뚜껑 위·상인 자리·바닥) 위치를 적는다. Shaft2 윗면에서도 한 번(막혀야 한다).
- **기대**: 계산(점프 8.8, 달리기 16.28, 중력 196.2): 층 사이 8.0이라 각 칸 여유 0.8. 올라서지 못하면(예상: 0.4 테두리에 몸이 못 선다, 확인 못 함) 최고 발 높이와 함께 적고 S 정의를 지금대로 승인해 닫는다(Q-17). 올라서면 Shaft3 윗면 모서리에서 벽 바깥 면(12.11)을 지날 때 발 15.7(벽 13.2 + 2.5)이라 넘고, Shaft2 윗면에서는 10.6(벽 2.6 아래)이라 막힌다. 넘으면 7.0 × 28.2 × 7.0 BarrierOnly 상자를 더한다(고치기 묶음, fixes FD-VDZ-1).
- **근거**: K8-02, 결5.8-1, 완-38, DZ검-1, VDZ-1, Q-17, 사전 점검 DP-03

#### K8-03 — 키오스크 벽·뚜껑 위에 서지 못하는가(Base 가장자리 8방향 + 모서리 8곳)

- **방법**: 키오스크 중심 (0, -38), Base 윗면 1.2 반지름 4.2, 벽 바깥 면 3.59(팔각 꼭짓점 3.89), 카운터 윗면 3.6, 뚜껑 윗면 8.15, 벽 윗면 13.2. 서는 곳(반지름 4.1): 8방향 (4.10, -38.00)·(2.90, -35.10)·(0, -33.90)·(-2.90, -35.10)·(-4.10, -38.00)·(-2.90, -40.90)·(0, -42.10)·(2.90, -40.90), 모서리 (3.79, -36.43)·(1.57, -34.21)·(-1.57, -34.21)·(-3.79, -36.43)·(-3.79, -39.57)·(-1.57, -41.79)·(1.57, -41.79)·(3.79, -39.57). 곳마다 중심을 보고 연속 점프 10번, 0.03초 표본으로 발 높이(HRP.Y - h0)와 (x, z)를 읽는다. 판매 링(반지름 7)에서 판매해 보고 카메라가 벽에 막히는지 본다.
- **기대**: 발 최고 ≤ 10.3(Base 1.2 + 8.8 + 오차 0.3). 벽 위(수평 3.59 이하이고 발 ≥ 13.1), 뚜껑 위(수평 3.5 이하, 발 8.1~8.3), 상인 자리 안(수평 3.14 이하, 발 3.6 아래)에 선 프레임 0. 판매 링에서 판매가 그대로 되고(거리 12) 카메라가 투명 벽(CanQuery 끔)에 막히지 않는다. HRP로 적었다면 발 + h0(약 2.25)이니 12.3쯤은 정상이다.
- **근거**: K8-03, 결5.8-1, 완-38, DZ보-1, DZ검-3, 사전 점검 DP-01

#### K8-04 — 설정 패널 크기와 줄 창(스크롤 막대)

- **방법**: Edit에서 읽은 값: StarterGui.Settings.Canvas.Panel Size {0,420},{1,-16}, UISizeConstraint 최대 (420, 415), Header 44, Footer 28, Rows ScrollingFrame Size (1,0),(1,-72) 위치 y 44, 막대 두께 8, AutomaticCanvasSize Y. Play에서 788×675로 설정을 열어 Panel.AbsoluteSize.Y, Face.Rows.AbsoluteWindowSize·AbsoluteSize를 읽는다. UI 크기 0·1·2(s 0.84·0.94·1.08)와 소수 배율(0.85·1.05·1.1·1.333)에서도. 작은 화면은 에뮬레이터 844×390·640×360.
- **기대**: 788×675: 패널 415, 줄 창 338, 내용 336, 6줄에 스크롤 막대 없음. 소수 배율에서 Rows.AbsoluteWindowSize.X = AbsoluteSize.X(막대 자리가 안 잡힌다). 844×390은 패널 374·줄 창 297, 640×360은 344·267이고 스크롤이 남는다(이월 4.2).
- **근거**: K8-04, 결5.7-7, 결5.8-2, 완-39, DZ보-2, DZ검-4
- **CEO 몫**: 에뮬레이터 기기 전환이 도구로 안 되면 844×390과 640×360 화면으로 바꿔 달라고 요청(PM을 거쳐, 이 묶음 직전)

#### K8-05 — 상자 네 곳까지 걸어가기(닿는지, 카메라가 절벽·나무에 끼는지, 뜨거나 묻혀 보이지 않는지)

- **방법**: 서는 자리는 상자 앞쪽 4.5칸이다. OakBack 상자 중심 (-74, 1.15, -22) → 서는 자리 (-69.8, 0.4, -20.5). MidWestShoulder (-58, 1.15, -186) → (-53.7, 0.4, -184.8). NorthEastLedge (78, 5.75, -100) → 턱 위 (73.7, 5.0, -98.8). SpireBack: 4a 뒤 (-2.5, 1.31, -318) → (-2.5, 0.56, -313.5)(4a 전이면 (0, 1.31, -318) → (0, 0.56, -313.5)). character_navigation은 광석 무리 안에서 막히니 무리 밖 중간 지점을 거친다. 서는 자리에서 카메라를 한 바퀴 돌려 절벽·나무에 끼는지 본다. 프롬프트는 Z5a 전이라 없다(예정 자리는 상자 바닥 + 3.4: OakBack·MidWestShoulder y 3.80, NorthEastLedge 8.40, SpireBack 3.96).
- **기대**: 네 곳 모두 걸어서 닿는다. 상자가 공중에 뜨거나 땅에 묻혀 보이지 않는다(SpireBack 뒤쪽 모서리 둘이 광장 바깥 판 밖으로 0.2~0.8 나가 슬랩보다 0.16 위에 뜨는 것은 절벽 쪽이라 가려진다, 받아들인다). SpireBack은 절벽 콜라이더 앞면(z -322)까지 상자에서 4.0, 서는 자리에서 8.5. 상자는 보이지만 반응이 없다.
- **근거**: K8-05, 결5.8-3, 완-39, DZ보-3, DZ검-5, W3-76

#### K8-06 — SpireBack이 절벽 면 장식에 묻히지 않는지(VDZ-2)

- **방법**: 동쪽 (7, 5, -311)에서 상자를 본다(카메라 잠금을 잡고 찍는다). 4a 뒤 상자 중심 (-2.5, 1.31, -318), 반짝이 (-2.5, 5.46, -318)·(-2.0, 6.26, -318). 절벽 면 장식 F_13_4_1의 앞 왼쪽 모서리 (0.82, -317.93), F_13_3_1의 앞 오른쪽 모서리 (-9.75, -320.07).
- **기대**: 4a 전(옮기기 전)이면 뒤 오른쪽이 F_13_4_1에 묻히고 반짝이 하나가 벽에 걸린다(알려진 것, 분리축 겹침 1.08). 4a 뒤면 묻히지 않고 가장 가까운 절벽 면 장식까지 1.3 이상이며, 상자 앞 (-2.5, 0.56, -313.5)과 (-3.0, -313.5)에 서도 바위 안이 아니다.
- **근거**: K8-06, 완-39, DZ보-4, DZ검-6, VDZ-2, W3-76, 사전 점검 DP-02·DP-07

#### K8-07 — NorthEastLedge 턱·디딤돌 오르기와 스트리밍(K8-07·K8-08)

- **방법**: 바닥 윗면 0.40. Step1 중심 (59, 0.8, -100) 윗면 1.3, Step2 (63, 1.3, -100) 2.3, Step3 (67, 1.8, -100) 3.3, Step4 (71, 2.25, -100) 4.2, 3×3, 간격 1.0(Step4와 턱 서쪽 끝 x 73 사이 0.5). Ledge (78, 2.7, -100) 10×4.6×8 윗면 5.0, 상자 (78, 5.75, -100). 걸어서: (54, 0.4, -100)에서 동쪽으로 Step1 → Step4 → 턱(서는 자리 (73.7, 5.0, -98.8)). 점프 한 번: 턱 남쪽 바닥 (78, 0.4, -94.5)에서 북쪽을 보고 점프(0.4 → 5.0, 4.6 오름). 턱 위에서 killPlayer. 스트리밍: (0, 0.4, -100)에서 동쪽으로 걸어 다가가 (14, 0.4, -100)쯤에서 디딤돌·턱이 늦게 생겨 허공을 밟지 않는지 본다(StreamingMinRadius 64, Cache 모델은 Atomic이라 통째로, 턱·디딤돌은 Folder 아래 파트라 따로 들어온다).
- **기대**: 한 칸 오름 0.8~1.0이라 모두 걸어 오른다. 지면에서 점프 한 번으로도 턱에 오른다. 오르내릴 때 MOVE_* 0. 턱 위에서 죽은 뒤 사망 지점 부활이 스폰 (0, 0.5, 0)으로 빠지지 않고 턱 위(Ground 태그)다. 턱·디딤돌이 허공으로 보이는 순간이 없다.
- **근거**: K8-07, K8-08, 결5.8-4, 완-39, DZ보-5·8, DZ검-7·10

#### 가판 카메라 — 가판 앞 카메라 가림의 원인 찾기(이월 7.1 관찰 1)

- **방법**: Play, Client. 서는 자리 A (9.5, 0.7, -38)(가판 앞), B (12.2, 0.7, -38)(카운터 앞), C (15.5, 0.7, -38)(가판 한가운데, 키퍼 몸 안), D (13, 0.7, -35)(남쪽 옆). 곳마다 카메라를 yaw 30도씩 12방향으로 돌리며(피치는 기본) Client execute_luau로 cam.CFrame.Position과 cam.Focus.Position의 거리를 읽는다(기본 줌 12.5~16). 원래보다 1 넘게 줄면 가려진 것이다. 그 선분에 workspace:Raycast(focus → 카메라, 기본 인자)를 쏴 맞은 Instance 이름을 적는다(CanQuery가 꺼진 가판 부품은 안 맞는다). 맞은 것이 없는데 거리가 줄었으면 가판 부품도 가림으로 센다는 뜻이니, Workspace.Zone1.TempPhase1.Stall 33부품의 경계 상자와 그 선분의 교차를 계산해 어느 부품인지 적는다. 같은 자리의 카메라 거리 표와 StarterPlayer.DevCameraOcclusionMode도 적는다. 화면은 카메라 잠금을 잡고 찍는다.
- **기대**: 알려진 규칙(불투명·충돌·질의가 켜진 파트만 가림)대로면 맞는 것은 Gate 동쪽 타워 Shaft1·Shaft2뿐이고(레이 시험 300/4,176), 가판 안(C)에서도 카메라는 당겨지지 않는다. 가판 부품이 가림으로 세어진다면 예상 범인은 키퍼 CapBrim·CapCrown·Head(가판 한가운데), 처마 Awning1~6(밑면 6.55~7.9, 윗면 7.0~8.25), Valance(x 10.65, y 6.25~7.15), BackWall(x 19.3, 윗면 6.3), 기둥 Post1~4(윗면 7.1)다. 가판 경계는 x 10.42~19.78, y 0.70~8.25, z -42.15~-33.85.
- **근거**: 이월 7.1 관찰 1, 사전 점검 DP-04

#### K7-01 — 폰 크기 화면 배치(G-14)와 'UI 크기 크게'(K7-03)

- **방법**: 에뮬레이터 844×390(캔버스 750×333)·640×360(캔버스 693×351)·설계 최소 680×320에서 버튼 크기 보통·크게로 Client에서 HitArea·DepthChip·SideMenu와 PlayerGui 재귀 검색의 JumpButton의 AbsolutePosition·AbsoluteSize를 읽고 Scale.Scale로 나눠 dp로 적는다. 'UI 크기 크게'(1.15)를 켠 화면을 찍어 PM에게 준다(P9 판단 자료). StarterPlayer.AutoJumpEnabled는 true다.
- **기대**: 기대값은 이월 3.7 K7-01 표 그대로(750×333 보통 중심 (591,255)·히트 128, 크게 중심 (581,245)·시각 124·히트 148 등). 겹침 0, 크게일 때 히트 오른쪽 끝이 점프 버튼 왼쪽을 넘지 않는다. K7-03은 기대 없음: 844×390 약 9.9dp, 640×360 28.5dp, 680×320 36.1dp 겹침 계산값을 화면과 대조.
- **근거**: K7-01, K7-03, 결5.7-1, 완-35, P8, P9
- **CEO 몫**: 에뮬레이터 기기 전환이 도구로 안 되면 844×390과 640×360 화면으로 바꿔 달라고 요청(PM을 거쳐)

#### K7-11 — 상점 Fit과 화면 점검

- **방법**: 에뮬레이터 844×390·640×360·750×333에서 상점을 열고 Client에서 Shop.Canvas.AbsoluteSize ÷ Shop.Canvas.Scale.Scale(캔버스 dp)과 Shop.Canvas.Panel.Fit.Scale을 같이 읽는다. 패널은 640×320(Studio에서 읽음, 현재 Fit 1). 식: min(1, (폭 - 16) ÷ 640, (높이 - 16) ÷ 320)(ShopController._fit).
- **기대**: 기기 844×390(캔버스 750×333) → 0.99062, 기기 640×360(캔버스 693×351) → 1, 설계 최소 캔버스 680×320 → 0.95다. 0.975는 캔버스가 640×360일 때의 값이다(기기 값이 아니다). 패널이 화면 밖으로 안 나가고 첫 프레임에 크기가 안 튄다. 카드 Halo·'다음!' 리본·선택 테두리가 스크롤러 8dp 안에서 안 잘린다.
- **근거**: K7-11, 결5.7-1, 결5.7-7, 완-35, T17보-9, T17검-10, Q-05, 사전 점검 DP-08
- **CEO 몫**: 에뮬레이터 기기 전환이 도구로 안 되면 화면 전환 요청(PM을 거쳐)

#### 지문 — 시작 때 맵 지문과 99_validate(선택)

- **방법**: T18 시작 때 Workspace의 BasePart 수와 위치 합을 한 번 훑어 센다. double로 더하면 (X, Y, Z), Vector3로 더하면 float32 누적이라 Z가 0.03~0.07 다르다. 4a 디자인 작업 뒤 99_validate 기본 실행과 snapshot 해시 12곳을 직접 다시 돌리려면 4a 검수가 쓴 조각 모듈(ServerStorage.__Stage_*)을 쓴다.
- **기대**: 4a 전: BasePart 1,449, 합 (-6641.59, 12177.3, -173080.3)(±0.1). 4a 뒤: BasePart 1,449, X -6669.09, Y·Z 그대로. snapshot은 Secrets만 바뀌고 나머지 열한 곳은 README 웨이브 3 값 그대로. 99_validate RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0, UI 점검 PASS 24 / FAIL 0.
- **근거**: 이월 4.3 시작 값, 7.3, 사전 점검 DP-09

### 3.5 사전 점검이 낸 T18 문장

**개발(T18 절차)**

- T18은 Studio를 고치지 않는다. 계획 A-T18의 '통합 결함 최소 수정'은 이 워크플로에서는 4a와 고치기 묶음이 맡는다. 결함은 원인·담당·계획으로 보고하고, 부팅이 안 돼 계속할 수 없을 때만 멈추고 PM에게 알린다.
- 구성: R0 Edit 사전 + 13회차(Play 14번). 회차 순서·항목 배정·시간은 첨부한 사전 점검의 procedure(P-00, M-1)를 따른다. 정직한 15분(회차3·11)에는 QA 쓰기 명령과 적대 시험(TOOL_STRAY·BUY_*·REMOTE_*를 만드는 시험)을 섞지 않는다. Stop 출력은 다음 Play를 시작하기 전에 읽는다.
- QA 명령 보정(코드에서 확인): state는 인자를 조각에 넘긴다(state {ids={...}}로 nodes 행, {userId}·{all=true}로 nodeStats). nodeStats 반환은 { ok, nodeStats = { [계정번호] = ... } }, setRewardMode는 { ok, mode, previous }, setTier 성공은 { ok = true, code = 'OK' }, forceHit은 거리·사거리를 안 본다(데미지는 대상 플레이어의 계산값). args.target은 숫자 UserId이고 서버에 없으면 Denied다. 호출은 Server execute_luau의 ServerStorage.DebugBridge:Invoke(cmd, args)다.
- K4-01·K4-02 보정: 판정 순서는 범위 → Owned → Order → Locked → NoCoins다. 곡괭이 3단계 Locked는 곡괭이가 2단계일 때만 나오고, BUY_INVALID는 17~64단계에서만(99는 REMOTE_BADARGS)이다. 동시 10개 구매는 성공 1, Owned 최대 4, 나머지 RateLimited(속도 제한)이고 Tool 1개, 코인 차감 1번분이다. 이 시험과 K3-04의 Sell 연타, K5-09의 범위 밖 SettingsSet이 만드는 REMOTE_RATELIMITED·BUY_ORDER·BUY_INVALID·REMOTE_BADARGS·SELL_RANGE는 시험분으로 따로 세고(시험 사이 setStrikes {score=0}) 정직한 15분의 숫자에 섞지 않는다.
- 신호를 읽는 곳: state.sec.totals는 대상 한 계정의 값이다. 서버 단위 경보(UNREGISTERED_REMOTE, LOG_DROP)는 uid 0이라 '[SEC][SUM] ... scope=server' 줄(60초마다, Stop 때)과 [SEC] 줄에서만 보인다. 정직한 15분의 끝에는 Stop 출력의 scope=player·scope=server 줄을 판정에 쓴다.
- testLogDump의 nodeStats·session·sec·wouldAct는 퇴장·종료(TestLog.capture) 뒤에만 채워지고 Studio는 DataStore에 쓰지 않으므로 1인 Play에서는 볼 수 없다. 살아 있는 칸(beats·trips·counts·nodeWait·firstSwingS·fullToSellS)과 state.nodeStats·state.sessionMetrics로 보고, SessionMetrics 여섯 칸은 회차12의 readStored(Security.Sessions)로, dump의 닫힌 뒤 칸은 T18M(G-30)으로 넘긴다.
- G-19a를 회차1에서 잰다(Workspace 아래 Transparency < 1인 BasePart를 Zone1 / Nodes / 나머지로 나눠 합 <= 2,300). G-18은 Mock saveRoundTrip(회차1), Dev saveRoundTrip·deadSessionProbe·자동 저장 60초(회차12)로 본다. 계획의 '중복 저장 0'은 로그가 없어 판정하지 않는다.
- PlayerGui.Loading을 손으로 켜거나 끄지 않는다(MiningInput·ModalManager가 Enabled를 읽는다). 화면은 로딩이 스스로 닫힌 뒤에 찍고 로딩 화면 자체는 회차8에서만 찍는다. 화면 카메라를 Scriptable로 바꿨으면 반드시 Custom으로 되돌린다.
- Studio 속성은 한 번에 하나만 둔다: QA_BOOT_DELAY(12)는 회차8, QA_PERSIST는 회차12(Edit에서 켜고 회차 뒤 지운다), QA_FORCE_LIVE는 회차13에서만이다. 끝날 때마다 ServerStorage·ReplicatedStorage의 GetAttributes()가 비었는지 확인하고, PM은 이 확인 전에 저장하지 않는다. K2-13(advanceNodeIds)은 그 Play의 맨 마지막 시험이고 끝나면 바로 Stop한다.
- freeze+jump(회차11)는 자기 Client HRP에만 한다(로컬 Anchored). 먼저 서버 10Hz 기록기로 서버가 정체를 실제로 보는지 확인하고(안 보이면 BLOCKED로 PM에게), S는 [0.5, 1.0, 2.0, 3.0]을 15분에 15번 고르게 쓴다(3.5 이상은 되돌림이 기대값이라 쓰지 않는다). S가 3.0 이하일 때 되돌림 0, 신호 점수 합 2 이하(3.0초에서 소프트 신호 한 번까지)가 정상이다. 이벤트 직후 3초는 판매·채굴 시작을 하지 않는다.
- 네트워크 모사 판정: 서버가 보는 위치의 지연은 Server·Client에 같은 기록기를 켜고 DateTime.now() 벽시계로 z=-80을 지나는 시각의 차를 재서 지연 0 기준선(회차1 끝)과 비교한다(0.5 x 설정값 이상 늘면 늦춘다). 클라이언트로 오는 지연은 ShopBuy('Bag', 1) 왕복(Owned 응답)으로 잰다. 에이전트는 Studio 설정을 바꾸지 않고 PM을 거쳐 CEO에게 요청한다.
- 매 회차 시작에 state.server.dtP95를 적는다(Studio 창 포커스가 없으면 15fps라 값이 흔들린다. 30ms를 넘으면 PM에게 알린다). 터치·에뮬레이터는 도구로 기기 전환이 안 되므로 CEO 요청이고, user_mouse_input이 터치 입력으로 들어오는지는 첫 시도로 가린다.
- BLOCKED·이월로 적을 것과 넘길 곳: K1-12의 C-18(T20), K9-12와 K2-05의 실제 2인(T19 G-25), K9-06의 퇴장 뒤 칸(T18M G-30), 에뮬레이터에서 터치 입력이 안 되는 항목(T18M), K1-09의 P6 '첫 스폰 30초 지연'과 K4-08의 3초 제한(Edit 근거 인용), K3-02의 비대칭 Lv(T19), K9-11(T20). 각각 사유와 넘길 곳을 보고에 적는다.

**개발(서버)**

- QA 표 정정(이월 문서 4.1을 이렇게 읽는다. 코드에서 읽은 값이다). DebugBridge로 받는 반환은 명령 모듈의 것이다. (1) forceRespawn { id = 노드 id 또는 'all' }(nodeId도 받는다): { ok = true, count, ids = 새 id 배열 }. 'all'은 지금 죽어서 리스폰을 기다리는 노드만 대상이고, 숫자 id는 살아 있어도 그 자리를 다시 굴린다. 새 노드를 못 만들면 count = 0. 코드 BadArgs, Denied. (2) setNodeHp { id, hp }: { ok = true, hp }. 죽었거나 없는 노드, hp가 0 이하이거나 MaxHp 초과는 BadArgs. (3) advanceNodeIds { n }: { ok = true, nextId }. n은 0 이상 정수만이고 첫 칸 별칭이 없다. 다음 id를 n만큼 올리되 2147483646에서 멈추고 줄일 수 없다. (4) forceHit { nodeId, times, userId }: 요약에 ok = true를 붙인 표 { ok, hits, broke, oneShot, paid, count, hpAfter?, recipientUid?, stopped? }. stopped는 NodeGone·NoDamage·TooHeavy·BagFull·Error. times는 1~50으로 잘리고 잘못된 값은 1이다. 코드 BadArgs(nodeId가 숫자 아님, userId가 -100 이하 정수 아님. 4a 고친 뒤), NoProfile, Denied, Unavailable. (5) setRewardMode { mode }: { ok = true, mode, previous }, 값이 둘 밖이면 BadArgs. (6) nodes { ids }는 { ok = true, nodes = { ['<id>'] = { hp, maxHp, dead, respawnIn, position } } }(없는 id는 빠짐), nodeStats { userId 또는 all = true }는 { ok = true, nodeStats = { ['<uid>'] = {...} } }. (7) 결과 코드: grantCoins는 OK·BadArgs·NotLoaded·Denied, setTier는 OK·BadArgs·NotLoaded·Denied·Unavailable, Tutorial 셋은 Denied·Unavailable·NoProfile에 tutorialSet·tutorialSwitch의 NotLoaded·BadArgs·Unavailable. triggerSell은 { ok = true, times, codes }이고 codes는 OK·Empty·TooFar·Busy·Unreachable·NoProfile(서비스가 오류를 던지면 Error)이며 Empty·TooFar 뒤에도 0.4초는 Busy다.
- K2-11(4a 뒤): 부팅 로그는 'nodes ready nodes=<만든 수> slots=<슬롯 수>'이고 기대값은 192와 192다. 노드 수는 지금처럼 Workspace.Nodes 자식 수와 OreNode 태그 수로도 센다. K2-12에 V12-01 사례를 더한다: 살아 있는 노드에 forceHit { nodeId, times = 1, userId = 77 }, { userId = -99 }, { userId = -100.5 }는 { ok = false, code = 'BadArgs' }이고 nodes의 hp·가방·nodeStats가 그대로다. { userId = -100 }과 { userId = -101 }은 ok = true다.
- K2-13을 이렇게 고쳐 읽는다: advanceNodeIds { n = 2147483646 }은 nextId를 2147483646으로 올린다(반환 nextId). 노드 셋을 깨 리스폰을 기다리면 처음 두 리스폰은 id 2147483646·2147483647로 노드가 생기고(그 id로 MineStart가 REMOTE_BADARGS 없이 통과하는지도 본다) 세 번째 리스폰부터 새 노드가 안 생기고 'node id exhausted' 오류가 1줄이다. 이 상태에서 살아 있는 노드에 forceRespawn { id }를 부르면(V12-02 4a 뒤) { ok = true, count = 0, ids = {} }이고 그 노드는 dead = false에 hp가 그대로다. nextId는 줄일 수 없으니 이 시험은 그 Play의 맨 끝에 하고 Stop한다.
- setCapacity는 단 용량 훅이 지워지지 않고, kg가 그 단계의 기본 용량보다 크면 setTier·구매로 단계가 바뀌어도 같은 kg 용량이 남는다. K9-03이나 setCapacity {kg = 11}을 쓴 시험이 끝나면 그 시점 가방 단계의 기본 용량(1단계 10, 2단계 13)을 setCapacity로 다시 넣어 되돌리고 state.bag.capacity로 확인한다. VT14-3 고침은 라이브에 TestLog가 있어 보이는 변화가 없어야 한다: K3-06·K5-11의 [SMT][Beat]·[SMT][Trip] 줄과 testLogDump의 beats·trips가 4a 전과 같은 모양으로 나오는지 본다.

**개발(클라이언트)**

- [4a 뒤 기대값(이월 문서 3장 '지금 코드의 예상'을 이렇게 바꿔 읽는다)] K2-02: 터치 화면 회차에서 `PlayerGui.Hud.Canvas.TouchHint.Pin`의 자식 UIScale `Pulse`의 `Scale`을 0.25초 간격으로 읽는다. 힌트가 뜬 뒤 3초 동안 1.0~1.06 사이를 오가고 그 뒤 1.0이다. 이펙트 줄이기에서는 늘 1.0. 언어를 바꿔도 맥동이 처음부터 다시 시작하지 않는다. K2-05: 연출 수 − 서버 타격 수 ≤ 1(시뮬: 왕복 0.26~0.35초는 한 번, 왕복 0.25초 근처 ± 지터에서는 일부 두 번이 남을 수 있다). 2인에서 타격음 한 번. K2-06: 깨진 뒤 '퉁'과 '-숫자'가 한 번 더 나지 않고, 한 방 풀 연출 글자는 순서가 뒤집혀도 하나('-8' + '한 방!')다. K2-07: 빈 HP 바가 0.15초 안에 꺼진다(시뮬 0.15초). K4-08: 대기 중 탭을 바꿔도 다른 탭 카드에 '구매 중…'과 스탬프가 뜨지 않는다(토스트와 소리만). K4-09: 패드로 열면 처음 선택이 닫기 단추가 아니라 첫 카드(설정은 첫 줄)이고, 열린 뒤 패드로 바꿔도 선택이 잡힌다. A로 구매할 때 점프가 없는지 적는다. K4-10: 이펙트 줄이기에서 모달을 열면 딤이 0.1초 페이드로 켜지고 패널은 바로 선다. K5-05: 첫 판매로 3단계를 끝내도 `goal_done`은 한 번(토스트가 낼 때. 첫 판매는 영수증 때문에 0.6초 뒤)이고 카드 축하(흰 띠)는 즉시다. K7-07: 상인을 등진 채 판매할 때 코인 비행의 폴백 출발점이 레이어 크기의 (0.5, 0.6)을 배율로 나눈 자리다(PC 1080p 배율 1.5에서 (640, 432)dp). 인셋 때문에 어긋나면 그것은 N2와 별개로 고치기 묶음에 적는다.
- [관찰 1·2는 기록만, 고치지 않는다] 가판 앞 카메라: 캐릭터가 선 자리, 머리와 카메라 사이 거리(`(workspace.CurrentCamera.CFrame.Position - 머리).Magnitude`), 머리에서 기본 카메라 위치 쪽으로 쏜 `workspace:Raycast`(캐릭터 제외)의 맞은 부품 경로·CanCollide·CanQuery·Transparency와 화면 한 장을 보고한다. 우리 코드는 카메라를 안 건드리므로 원인은 맵 부품으로 읽는다. PC 가판 앞 E: 상인 12스터드 밖(가판 앞)에서 E가 아무 일도 안 하고 KeyHint가 안 보이는 것을 확인하고, 상점이 어디 있는지 헷갈리는지(사이드 메뉴 금색 상점 버튼, 목표 카드 '상점 열기' 칩이 보이는지 포함)를 판단 자료로 적는다. K4-09의 `ButtonY` 입력이 입력 방식을 Gamepad로 바꾸지 않으면 BLOCKED로 적고 T18M(실제 패드)·T19로 넘긴다.

**디자인**

- [발 높이] 점프·벽 판정은 발 높이로 적는다. 발 = HRP.Y - h0(h0 = K8-01에서 평지에 서서 잰 HRP.Y - 바닥 윗면). 이월 3.8 K8-03의 'HRP 최고 약 10~11'은 발 기준(Base 1.2 + 8.8 = 10.0)이니 HRP 값을 그대로 견주지 않는다. 몸 중심은 발보다 약 2.25 높다(레벨 디자인 2.3.2에서 거꾸로 계산한 값, 실측으로 바로잡는다). K8-01의 rise가 8.8과 다르면 PM에게 알린다.
- [게이트 탑] K8-02를 K8-03보다 먼저 한다. 올라섬 = FloorMaterial이 Air가 아니고 1초 넘게 서서 발 높이 10.3 ± 0.15. 받침 테두리 0.8, Shaft1·Shaft2 윗면 테두리 0.4다. 한 번이라도 올라서면 즉시 PM에게 알린다(W3-75). 한 번도 못 올라서면 '테두리 0.4에 서지 못했다'와 최고 발 높이를 적는다. 절차 K8-02.
- [SpireBack 좌표] 4a를 거쳤으면 SpireBack은 (-2.5, -318)이다(상자 중심 (-2.5, 1.31, -318), 프롬프트 자리 y 3.96, 서는 자리 (-2.5, 0.56, -313.5), 절벽 콜라이더 앞면까지 4.0 그대로). 이월 3.8 K8-05·K8-06과 4.2의 9번의 (0, -318)은 이 값으로 읽는다. K8-06 기대: 겹침 0, 가장 가까운 절벽 면 장식까지 1.3 이상.
- [가판 카메라] 이월 7.1 관찰 1을 procedure '가판 카메라'로 잰다. 원인을 못 정하면 거리·맞은 파트 표만 남기고 맵은 건드리지 않는다. 화면은 카메라 잠금(shared.__CamLock)을 잡고 찍은 뒤 푼다.
- [Fit] 상점 Fit은 캔버스 dp(Shop.Canvas.AbsoluteSize ÷ Scale.Scale)의 함수다: min(1, (폭 - 16) ÷ 640, (높이 - 16) ÷ 320). 기기 844×390(캔버스 750×333) → 0.99062, 기기 640×360(캔버스 693×351) → 1이 기대다. 이월 K7-11의 0.975·0.95는 캔버스가 640×360·680×320일 때의 값이다. 캔버스 dp와 Fit을 같이 읽어 식과 대조한다.
- [지문] 시작할 때 Workspace BasePart 수와 위치 합을 잰다. 4a 전 기대 BasePart 1,449, 합 (-6641.59, 12177.3, -173080.3)(오차 ±0.1, Vector3로 더하면 float32 오차). 4a 뒤 기대 X -6669.09(Y·Z 그대로).

**정보보안**

- T18-1 판정표: 정직한 15분 2회는 검토 문서 departments/security/reviews/2026-11-21-wave4-prereview.md 6.1의 표로 판정한다. sec.score 최대 ≤ 10, WOULD_ACT 0, 되돌림(MOVE_REVERT) 0, hard 신호(REMOTE_BADARGS·BUY_INVALID·REMOTE_FLOOD·MOVE_INVALID·MOVE_FLING)와 MOVE_REVERT_IGNORED·UNREGISTERED_REMOTE·PROMPT_*·BUY_ORDER·TOOL_STRAY·REMOTE_RATELIMITED 드롭 0, MINE_NONODE ≤ 5, MINE_FAR ≤ 2, SELL_RANGE는 기대 0·상한 ≤ 2(원인), MOVE_REACH ≤ 2, MOVE_* 소프트 합(건수 × 가중치) ≤ 4, MOVE_ZONE·MOVE_OUTSIDE 0, MOVE_DEFERRED·MOVE_FLUNG는 건수만 적는다, HANDLER_ERROR·GUARD_ERROR·ECON_INVARIANT·DATA_SANITIZED·MAP_RAY_MISS 증가 0, hook yielded·boot step failed 0. 값은 state.sec.totals·state.remote·testLogDump로 읽고 신호 이름과 건수만 보고한다.
- T18-2 허용 목록: 비교는 허용 목록 v0.4로 한다. 예상 SUMMARY는 unlisted=0 disabled=69(Workspace.Zone1.Secrets 폴더 1 + 자손 68, FAIL로 세지 않음) forbidden=0 missing=0 studioOnly=1(노드 SpawnKey 한 줄) studioEngine=36이다. 'PlayerGui.World_* UNLISTED는 예상값'이라는 앞 문장은 v0.3.2 기준이라 쓰지 않는다. World_*가 UNLISTED로 나오면 이름이나 구조가 바뀐 것이니 줄을 고치지 말고 PM에게 알린다. 비교는 새 Play 직후와 첫 판매·안내·상인 이름표가 생긴 뒤 두 번 하고 둘 다 unlisted=0이어야 한다. World_FloatText 8개의 이름을 덤프로 적는다. ClientFx 파트·toolanim·Pop은 기존 줄이 덮어 UNLISTED로 나올 수 없다.
- T18-3 sec.score 최대: state.sec.score는 지금 값이라 최대가 아니다. Stop 직전과 약 60초마다 읽어 적고 state.sec.signals(점수가 반영된 횟수) × 가중치 합이 10 이하이면 최대 ≤ 10이 참이다. 합이 10을 넘으면 [SEC] 줄의 점수 칸 최댓값으로 판정하고 LOG_DROP과 [SEC][SUM]을 같이 본다. 가중치와 임계값(SecurityConfig, state.move의 cap·hard·allowed·jitter)은 보고·로그 발췌·노션에 옮기지 않는다.
- T18-4 freeze+jump 회차(네트워크 모사가 서버 위치를 늦추지 않을 때): 걷는 도중 자기 Client HRP를 로컬 Anchored = true로 S초 고정했다 풀며 WalkSpeed × S스터드 앞으로 대입한다. S ∈ {0.5, 1.0, 2.0, 3.0}을 15분 동안 고르게 약 1분에 1회 하고 3.5초 이상은 쓰지 않는다. 기대는 되돌림 0, WOULD_ACT 0, MOVE_* 신호는 모두 소프트이고 15분 합계 ≤ 4다(S ≤ 2.0은 신호 0이 정상, 3.0초에서 소프트 한 번까지 허용, 판정은 합계로). 정체가 풀린 뒤 2초 안에는 MineStart·Sell·ShopBuy를 누르지 않는다. MOVE_DEFERRED 건수를 적는다. 되돌림이 1건이라도 나오면 testLogDump.reverts의 정체 길이를 적는다(3.4초 이하면 구현 결함, 더 길면 조정 안건). 에이전트는 Studio 설정을 바꾸지 않고 모사를 켜고 끄는 일은 PM을 거쳐 CEO가 한다.
- T18-5 섞지 않기와 범위: 정직한 회차와 QA·적대 시험(grantCoins 잘못된 값, 먼 곳의 triggerSell, 구매 Order·BadArgs, 범위 밖 SettingsSet, unequip 이탈, promptProbe, setMode·setStrikes)은 다른 Play에서 하고 정직한 회차는 Enforce.MODE·setMode를 건드리지 않는다(부팅 줄 enforce=revert 그대로). 통합 결함 수정은 Server/Security, Net/RemoteDefs, Tables, Data를 건드리지 않고 필요해 보이면 멈추고 PM에게 보안 재검토를 요청한다. 새 리모트·신호·QA 명령도 만들지 않는다. 정직한 회차는 Studio 창에 포커스가 있는 상태(60fps)에서 하고 포커스 없이 난 MOVE_*는 원인에 적는다.
- T18-6 프롬프트 덤프와 다인 사례: ProximityPrompts 하위 덤프(ENGINE 기준값)는 적대 시험 Play에서 promptProbe create로 임시 프롬프트를 만들고 12스터드 안에서 띄운 뒤 MODE = dump로 뽑고 promptProbe destroy로 지운다(웨이브 3 코드에는 프롬프트가 없다). dump에 Workspace.PromptProbe가 나오는 것은 정상이고 compare는 probe 전에 끝낸다. K9-12(남의 Backpack으로 Tool 옮기기)는 2인 Test가 없으면 BLOCKED로 적고 1인 Play에서 흉내 내지 않는다. 4a 뒤 forceHit의 userId는 -100 이하 정수만 쓴다. RT-57은 4a 뒤 서버·클라이언트 뿌리 전체를 돌려 FAIL 0과 목록 36줄의 사유를 보고한다. 첫 Play(11-15: 점수 0, 신호 0, 드롭 0, 오류 0)보다 나쁘면 4a에서 건드린 파일과 대조한다.

**교차 감사**

- 판정 기준: G 행의 판정은 계획 9.1 원문 전체로 한다. 이월 문서 3장의 K 항목은 '어떻게 보는지와 더 볼 것'이다. G-16은 K9-01 목록에 더해 `sec.score` 최대 10 이하(1분마다 `state.sec.score`를 읽어 최대값을 적는다), `WOULD_ACT` 0, 되돌림 0, `REMOTE_FLOOD`·`MOVE_INVALID`·`MOVE_FLING`·`MOVE_REVERT_IGNORED`·`UNREGISTERED_REMOTE`·`PROMPT_*` 0건, `MOVE_*` 소프트 합 4 이하를 본다. G-17은 K9-02에 `MAP_RAY_MISS` 증가 0을 더한다. 줄 수가 아니라 합계(`state.sec.totals`, `[SEC][SUM]`)와 `LOG_DROP`으로 판정한다.
- 더 볼 것 X1(G-01): BootCheck `RemoteDefs` 행의 글자(리모트 11개 = Names.Remote, C2S 5·S2C 6)와 부팅 줄 `[SMT][Boot] mode=Mock … qa=present`를 적는다. X2(G-14, 에뮬레이터 묶음): 채굴 버튼을 누른 채 포인터를 버튼 밖으로 끌어도 홀드가 유지되는지 본다(도구로 끌기가 안 되면 CEO에게 한 번 부탁하거나 T18M 항목으로 넘긴다). PlayerGui에서 보이는 글자의 크기가 12dp 미만인 라벨이 0개인지 Client에서 훑는다(TextScaled 라벨은 TextBounds.Y를 그 화면의 Scale로 나눈 값).
- 더 볼 것 X3(G-18): Mock에서 `saveRoundTrip`이 `ok = true, code = 'OK'`. `_Dev` 회차에서 `deadSessionProbe {}`는 백그라운드로 시작한다. 10초마다 같은 명령을 다시 불러 `state = 'done'`, `takenOver = true`, `tookSeconds` 45~55, `withinLimit = true`를 읽는다(한 번의 호출로 기다리지 않는다. `{ wait = true }`를 쓰지 않는다). 킥 0. 자동 저장은 `fillBag { fraction = 0.1 }` 뒤 `readStored`를 10초마다 읽어 저장된 가방이 바뀌는 시각을 두 주기 잰다(기대 간격 60 ± 10초). 저장 횟수는 Play에서 셀 수 없다. '중복 저장 0'은 T03 Edit 근거를 인용하고 서버 출력의 DataStore 경고 0줄로 갈음한다.
- 더 볼 것 X4(G-19a): 노드가 모두 살아 있는 부팅 직후 광장에서 Client로 Workspace 아래 `Transparency < 1`인 BasePart 수를 센다(캐릭터와 `ClientFx` 포함). 기대 약 2,200, 상한 2,300. X5(G-20): 스폰에 서서 심층 구리가 목표일 때 Client에 그 노드 인스턴스가 있는지 먼저 적는다. 존 길이 374가 목표 반경 1024보다 짧아 '안 불러진 상태'는 못 만들 수 있다(T10 이월 C-37). 있으면 '재현 불가'로 적고 `GuideTarget`이 서버 좌표와 같은지만 본다.
- 더 볼 것 X6(T10 이월 C-67): 중층 패치 M05 옆 `Pine_16`과 M01 옆 `Tree_27` 가까이의 광석을 캐며 눈높이에서 잎이 HP 바와 숫자를 가리는지 화면을 한 장씩 남긴다. X7(C-50, W2-39): 화면에 보이는 아이콘(Pin이 아래를 가리키는지, Chevron 방향)과 테두리 두께, 문 간판 글자 크기, 수정 문 간판의 대비, 횃불 불꽃, 첨탑 앞 원판, 돌 색을 캡처로 남긴다(판정 없음. 다듬기 자료). X8(K1-12 뒤 절): 정직한 이동 60초 동안 Server에서 0.1초마다 HRP 수평 속도를 재서 최대값과 40스터드/초를 넘는 표본 수를 적는다(기대: 넘는 표본 0, 서버 신호 0. 넘는 표본이 있으면 그때 `character_navigation`이 위치를 보정했는지 적는다).
- 더 볼 것 X9(QA 없는 부팅, 마지막 묶음): Edit에서 `ServerStorage:SetAttribute('QA_FORCE_LIVE', true)` → Play → 부팅 줄 `qa=absent`, BootCheck `fail=0`, 서비스 14개 → 입력 도구만으로 채굴 → 가득 → 판매 한 바퀴(속성 `Coins`·`BagKg`로 확인. DebugBridge는 없다) → 서버·클라이언트 오류 0 → Stop → 속성을 지운다. T18M 게시본과 같은 'QA 없는' 상태의 첫 확인이다(G-28). X10(K9-08): 프롬프트는 `promptProbe { action = 'create' }`로 띄우고 덤프 뒤 `{ action = 'destroy' }`로 지운다. 이 Play는 정직한 15분과 섞지 않는다.
- `_Dev` 회차(한 묶음에서 이어서): Edit에서 `QA_PERSIST = true` → Play 1(부팅 줄이 `mode=Dev`인지. Mock으로 나오면 BLOCKED로 적고 멈춘다. 새 프로필이 아니면 `resetProfile` 뒤 다시 접속) → 구매, 목표 완료, 설정 변경, `setTier { kind = 'Pickaxe', tier = 2 }` 뒤 돌 한 방 정확히 2번 → Stop → Play 2: 복원(K5-11), 접속 직후 `OneHitCount` 2 → 한 방 5번(풀 연출 1번, Q-18), `readStored`의 `Security.Sessions`(G-29), `deadSessionProbe`, 자동 저장 측정 → 끝에 `resetProfile`로 `_Dev` 프로필을 새 템플릿으로 돌려놓고 Stop → 속성을 지우고 `ServerStorage:GetAttributes()`가 빈 것을 확인한다.
- 묶음을 시작할 때 먼저 본다: Edit 상태인지, `ServerStorage:GetAttributes()`가 비었는지(앞 묶음이 끊겨 `QA_PERSIST`·`QA_FORCE_LIVE`·`QA_BOOT_DELAY`가 남았으면 지우고 보고에 적는다), 스크립트 요약이 시작 값과 같은지.
- 포커스: Studio 창이 포커스를 잃는 순간 채굴 홀드가 풀린다(MiningInput의 WindowFocusReleased, 226줄). 홀드 시험에서 타격 수가 모자라면 `state.remote.handled`의 MineStop이 내가 손을 떼지 않았는데 늘었는지 보고, 늘었으면 그 회차를 버리고 다시 한다. 묶음마다 Client에서 1초 동안의 프레임 수를 한 번 재서 20 미만이면 '포커스 없음(15fps)'으로 적는다. 시간에 민감한 판정(K2-03~K2-07, K1-04의 dtP95, 연출 수 비교)은 포커스가 있을 때의 값만 쓴다.
- 정직한 15분의 유효 조건: 그 Play에서 값을 바꾸는 QA 명령 0(읽기 `state`·`ping`·`testLogDump`만), 15분 동안 `sessionMetrics.nodesBroken` 30 이상·판매 3회 이상·구매 1회 이상. 모자라면 20분까지 늘린다. 1회차는 새 Mock 프로필로 시작해 목표 9단계의 실제 진행(K5-01)과 같이 본다.
- QA 호출: 모든 명령의 인자는 표 한 개다. 계획의 `tutorialSwitch('Ladder14')`는 줄임 표기이고 그대로 부르면 `BadArgs`가 난다. `Invoke('tutorialSwitch', { ladderId = 'Ladder14' })`로 부른다. K2-15의 '속도 20/6·10/8'은 SecurityConfig의 버킷이다(값은 SecurityConfig에서 읽는다). G-02의 `Denied`는 다시 만들지 않는다(QAOwners를 건드리지 않는다. T10 증거를 인용하고 QABootstrap이 그때와 같은지만 적는다).
- 부팅 지연 회차는 한 번으로 합친다: `QA_BOOT_DELAY = 12`(상한 60초). G-03(앵커된 채 기다렸다 같은 순서로 로드), K1-09(10초를 넘으면 SlowLabel, 팁은 3초마다), K1-10(`MOVE_ZONE` 0)을 같이 본다.
- 못 보는 것의 적는 법: 2인이 필요한 것(K2-05의 2인, K9-12)은 '범위 밖(T19 G-25)'. CEO 설정을 못 받은 것(G-14 에뮬레이터, G-16 2회차, K2-05, K4-08)은 BLOCKED와 넘길 곳(T18M·T19). K4-08의 '응답이 없으면 3초 뒤 풀림', K5-12의 지급 실패, K1-09의 '첫 스폰 30초 지연', K1-12의 C-18은 Play로 만들 수 없으니 Edit 근거를 인용하고 '넘김'으로 적는다. K7-13·K9-11은 '넘김', K1-11은 규칙이다.
- CEO 묶음(따로 실행): 네트워크 값과 에뮬레이터 기기는 CEO가 바꾸고 에이전트는 바꾸지 않는다. 지연 묶음은 시작할 때 걷는 동안 같은 시각의 Server·Client HRP 위치를 표본으로 비교해 지연이 실제로 걸렸는지 먼저 적는다. 안 걸렸으면 그 묶음을 멈추고 ceoRequests에 '모사를 꺼 달라'를 적는다(2회차는 freeze+jump 회차로 바꾼다. S는 0.5·1.0·2.0·3.0초만, 약 1분에 한 번).
- 워크플로 스크립트(smt-wave4b-t18-smoke.js)에 더한다: 인자 `prior`(앞 실행의 묶음 요약 배열)와 `priorFile`(앞 실행의 전체 보고 JSON 경로). 묶음마다 전체 보고를 `outDir`의 `T18-<묶음>-report.json`으로도 남긴다(계정 번호 가림). 끝 검수는 이번 실행의 보고와 `priorFile`을 같이 읽고, '빠진 항목'은 판정 대상 96개 + 추가 항목 X1~X10으로 센다.

### 3.6 사전 점검이 찾은 T18 쪽 문제 (처리는 위 절차에 들어 있다)

- **D02**(개발(T18 절차), major) G-19a(렌더 부품 최악 ≤ 2,300)와 '서버 프레임 이상 없음'을 재는 항목이 3장 99항목에 없다(K1-04는 dtP95를 말하지만 기준이 없다). 승인 기준 1이 G-01~G-20 전부의 증거를 요구하므로 증거 없이 남는다. 어림: Zone1 정적 렌더 1,227(디자인 README) + 노드 렌더 부품(입구 80개 x 4, 중층·심층은 구역 비율로 돌 4·석탄 5·구리 7) 약 780~1,010 + 캐릭터·ClientFx 약 50 = 약 2,100~2,290이라 통과할 것으로 보이지만 최악(심층이 구리로 몰린 경우)은 한도에 붙는다. → 회차1(P1-3)에 단계를 더한다: 노드가 다 생긴 뒤 Server에서 Workspace 아래 Transparency < 1인 BasePart를 Zone1 / Workspace.Nodes / 나머지로 나눠 센다(os.clock 5초 상한 반복, 반환은 숫자만). 합 ≤ 2,300이 판정이고 회차3 끝(리스폰 뒤)에 한 번 더 센다. dtP95는 Studio 창에 포커스가 있을 때 25ms 이하(제안값)로 적는다.
- **D03**(개발(T18 절차), minor) 기대값과 순서가 코드와 어긋난다. (1) K4-02 '성공 1·나머지 Owned'는 틀리다. 10개를 한꺼번에 부르면 속도 제한 때문에 성공 1 + Owned 최대 4 + 나머지 5개쯤이 RateLimited다(REMOTE_RATELIMITED가 오르고 remote.dropped.ShopBuy가 생긴다). (2) 판정 순서는 범위 → Owned → Order → Locked → NoCoins라 곡괭이 3단계 Locked는 현재 곡괭이가 2단계일 때만 나오고 1단계에서는 Order(+BUY_ORDER)다. (3) BUY_INVALID는 단계가 목록 길이(곡괭이 16·가방 14)를 넘고 64 이하일 때만 나온다. 99처럼 64를 넘으면 RemoteGuard 검증에서 REMOTE_BADARGS(hard)로 걸리고 BUY_INVALID가 아니다. → K4-01 순서를 이렇게 고친다: 코인 0에서 Bag 2 → NoCoins, grantCoins 15 뒤 Bag 2 → OK, 다시 → Owned, Bag 4 → Order(BUY_ORDER 1, cur=2), 코인 25에서 Pickaxe 2 → OK(oneShot), 이어서 Pickaxe 3 → Locked, Pickaxe 20 → BadArgs + BUY_INVALID 1, Pickaxe 99 → BadArgs + REMOTE_BADARGS 1. K4-02 기대값은 '성공 1, Owned ≤ 4, 나머지 RateLimited, Tool 1개, 코인 차감 1번분'이다. 이 시험분 신호는 정직한 15분 숫자에서 뺀다(4.2의 7에 한 줄).
- **D04**(개발(T18 절차), minor) state.sec.totals는 대상 한 계정(totalsFor)의 값이다. 서버 단위 시스템 경보(UNREGISTERED_REMOTE, LOG_DROP)는 uid 0으로 세어져 이 칸에 없다. 3장대로 state만 읽으면 UNREGISTERED_REMOTE 0을 잘못 통과시킬 수 있다. → 정직한 15분의 판정에 서버 단위 값은 '[SEC][SUM] ... scope=server' 줄(60초마다, Stop 때)과 [SEC] 줄에서 읽는다고 T18 프롬프트에 적는다. 계정 단위는 Stop 직후 scope=player 줄이 최종값이다.
- **D05**(개발(T18 절차), minor) testLogDump의 nodeStats·session·sec·wouldAct 칸은 TestLog.capture(퇴장·종료) 뒤에만 채워지고, Stop 뒤에는 QA를 못 부른다. Studio는 isEnabled()가 늘 false라 DataStore에도 안 쓴다. 1인 Play로는 K9-06의 '퇴장·Stop 뒤 testLogDump'를 만들 수 없다. → 살아 있는 동안 testLogDump의 beats·trips·counts·nodeWait·firstSwingS·fullToSellS와 state.nodeStats·state.sessionMetrics·state.sec로 같은 값을 본다. SessionMetrics 여섯 칸은 회차12 D2의 readStored(data.Security.Sessions)로, dump의 닫힌 뒤 칸은 T18M(G-30, DataStore 키)으로 넘긴다.
- **D06**(개발(T18 절차), major) 클라이언트가 자기 HRP를 로컬 Anchored로 고정하는 것이 서버에 위치 갱신 중단으로 보이는지는 계획 스스로 '불확실'이라 적었는데(레드팀 3장), 그 확인(RT-01 E7)은 T20 앞 하네스 점검에 있고 T18에는 없다. 안 보이면 2회차는 아무것도 시험하지 못한다. → 회차11 맨 앞에 확인 단계(FJ-1)를 넣는다. 서버 10Hz 기록기로 S=2.0 정체 동안 서버 HRP 이동이 1스터드 미만이고 풀린 뒤 한 표본 안에 도착하는지 본다. 안 보이면 2회차를 BLOCKED로 PM에게 보고하고 T19에서 모사 회차를 다시 한다.
- **D07**(개발(T18 절차), minor) G-04의 '스폰 뒤 20초 안 첫 스윙'은 입력 도구를 쓰는 에이전트의 호출 왕복(수 초)이 섞여 사람의 시간이 아니다. firstSwingS는 스폰부터 서버의 첫 성공 타격까지라 첫 MineStart보다 0.15초 늦다. → 둘로 가른다. 장치 점검(입력 힌트가 뜨고 안내 핀이 가장 가까운 입구 돌에 서고 firstSwingS가 기록됨)은 T18이 PASS/FAIL, 20초는 firstSwingS <= 20이면 PASS, 넘으면 '봇 지연 N초'를 적어 PM이 본다. 스폰 직후 character_navigation과 R2 홀드를 이어 보내 호출 사이 지연을 줄인다. 사람 시간은 T18M·T21의 TestLog로 넘긴다.
- **D08**(개발(T18 절차), minor) K4-08의 '응답이 없으면 3초 뒤 toast.buy_fail로 풀린다'는 Incoming Replication Lag 0.2~0.3초로는 일어나지 않는다(응답이 0.3초 늦을 뿐 3초를 못 넘긴다). Play로 보려면 지연을 3.5초쯤으로 올려야 하고, 그러면 서버는 구매를 끝냈는데 클라이언트는 실패로 풀리는 모양이 같이 나온다. → 기본값: 3초 제한 자체는 T17 Edit 사례를 인용하고 0.25초 회차에서는 '구매 중' 잠금·표시와 탭 바꾸기(VT17-4)만 본다. PM이 원하면 회차10 끝에 CEO가 지연 3.5초를 2분 켜는 선택 시험을 더한다(carryLater: T19).
- **D09**(개발(T18 절차), minor) advanceNodeIds를 2147483646까지 올리면 그 Play는 새 노드가 안 생겨 이어서 할 수 없다. 문서는 리스폰 대기와 forceRespawn 금지만 적었다. → 그 Play의 맨 마지막 시험으로 하고 끝나면 바로 Stop한다(회차5의 끝). 4a에서 V12-02를 고쳤으면 살아 있는 노드에 forceRespawn을 불러도 노드가 죽은 채 남지 않는지 먼저 한 번 본다.
- **D10**(개발(T18 절차), minor) 클라이언트는 부팅 중 print를 하나도 하지 않고(오류만 task.spawn(error)로 올린다) 컨트롤러 Init 순서·Start 5초 안은 관찰할 수단이 없다. → K1-06은 '오류·경고 0 + 화면 요소 존재(Hud·HudFx·Toasts·ModalDim·Shop·Settings·Loading, Workspace.ClientFx 1개)'로 판정하고 Init 순서·5초는 코드 근거(Main.client.luau 머리 주석, 컨트롤러 Order 표)를 인용한다.
- **D11**(개발(T18 절차), minor) '첫 스폰이 30초 넘게 늦어도 닫힌다'와 'Loading 화면이 늦게 생김'은 QA_BOOT_DELAY로 만들 수 없다. 지연은 DataLoaded를 늦출 뿐이고(60초로 잘림), P6는 DataLoaded는 왔는데 HRP가 없거나 화면이 늦은 경우다. → Edit 사례(LoadingController._decide 순수 판정, 늦은 화면 재탐색)를 인용하고 BLOCKED(Edit 근거)로 적는다. 일반 지연 시험은 QA_BOOT_DELAY = 12로 한다(SlowLabel 10초를 넘겨 본다).
- **D12**(개발(T18 절차), minor) G-18의 Mock saveRoundTrip, Dev saveRoundTrip, deadSessionProbe, 자동 저장 60초·중복 저장 0은 3장 99항목에 없고(K5-11만 있다) 재는 방법도 안 적혀 있다. DataService는 저장마다 로그를 남기지 않는다. → Mock saveRoundTrip은 회차1(P1-5), Dev saveRoundTrip·deadSessionProbe(약 45~55초, 90초 안, 킥 0)는 D1, 자동 저장 60초는 D2 끝에 resetProfile(저장 요청 없이 메모리만 바뀜) → 65초 → readStored가 새 값이면 PASS로 본다. '중복 저장 0'은 로그가 없어 판정하지 않고 T19 G-29로 넘긴다.
- **D13**(개발(T18 절차), minor) 표에 없는 실제 동작: state는 인자를 조각에 넘긴다(state {ids={...}}로 nodes 행, {userId}·{all=true}로 nodeStats). nodeStats 반환은 { ok, nodeStats = { [계정번호] = {...} } }, setRewardMode는 { ok, mode, previous }, setTier 성공은 { ok = true, code = 'OK' }, forceHit은 사거리·거리를 보지 않는다(어디서나 부술 수 있고 데미지는 대상 플레이어의 계산값). args.target은 숫자 UserId이고 서버에 없으면 Denied다. → promptAdditions의 QA 보정 단락으로 T18 프롬프트에 넣는다.
- **D14**(개발(T18 절차), minor) Studio 창에 포커스가 없으면 15fps로 그려 서버 dtP95(K1-04)와 박자·지연 점검(K2-03, K2-05, K9-01)이 흔들리고, 최소화하면 screen_capture가 하얀 화면이다. 이월 문서는 최소화만 적었다. → CEO 요청 1번으로 올린다. 에이전트는 매 회차 시작에 state.server.dtP95를 적고 30ms를 넘으면 창 포커스를 의심해 PM에게 알린다.
- **D15**(개발(T18 절차), minor) C-18(핸들러 오류 로그 한도)을 T18에서 만들 방법이 없다. 이유 둘: Play의 execute_luau가 require한 모듈은 다른 사본이고(W2-53), 같은 사본이라 해도 C2S 다섯 이름 모두에 이미 핸들러가 있어 Remotes.on이 'Remotes.on: 이미 핸들러가 있다' 오류(K1-02의 금지 줄)를 낸다. 레드팀 RT-96은 '공격 뒤 HANDLER_ERROR 0'이지 로그 한도 시험이 아니다. → questions의 Q-06 기본값(T20 이월)을 따른다.
- **S2**(개발(서버), minor) K2-13은 advanceNodeIds로 올린 뒤 '리스폰을 두 번 기다리면 새 노드가 안 생기고 node id exhausted 로그가 1줄'이라고 적었다. 코드는 올린 뒤 nextId가 2147483646이고 상한 판정이 nextId > 2147483647이라, 첫 두 리스폰은 id 2147483646·2147483647로 노드가 생기고 세 번째 리스폰부터 실패한다(MineStart 검사기 int(1, 2147483647) 안). 문장대로 하면 T18이 정상 동작을 실패로 적는다. → K2-13을 '세 번째 리스폰부터 안 생기고 로그 1줄, 처음 두 노드는 id 2147483646·2147483647이고 그 id로 MineStart가 REMOTE_BADARGS 없이 통과'로 고친다. nextId는 줄일 수 없으므로 이 시험은 그 Play의 맨 끝에 하고 Stop한다. V12-02를 4a에서 고치면 '살아 있는 노드에 forceRespawn을 부르지 않는다' 경고는 지우고 '불러도 노드가 살아 있다'를 확인 항목으로 바꾼다(promptAdditions T18).
- **S3**(개발(서버), minor) 4.1 표의 반환 칸 가운데 forceRespawn·setNodeHp·advanceNodeIds·forceHit은 서비스 함수의 반환(새 id 목록, 숫자, 요약, 닫히면 nil)이고 DebugBridge로 받는 명령의 반환이 아니다. 명령은 { ok = true, count, ids }, { ok = true, hp }, { ok = true, nextId }, 요약에 ok = true를 붙인 표를 돌려주고 닫히면 nil이 아니라 Denied(forceRespawn·forceHit) 또는 BadArgs(setNodeHp·advanceNodeIds)다. setRewardMode는 '자료에 없음'이지만 { ok, mode, previous }다. 결과 코드 줄에 NotLoaded(grantCoins는 EconomyService.add에서, setTier는 qaSetTier에서)와 NoProfile(forceHit)이 빠졌다. forceRespawn의 'all'은 지금 죽어서 기다리는 노드만 대상이라는 설명도 없다. → T18 프롬프트의 QA 표는 이월 문서 4.1을 이 정정으로 읽게 한다(promptAdditions T18의 정정 표 문장을 그대로 쓴다).
- **S4**(개발(서버), minor) setCapacity가 다는 용량 훅('QA')은 지워지지 않는다. 훅은 받은 kg를 현재 가방 단계의 기본 용량 비율로 바꾸므로 kg가 기본 용량보다 크면 setTier·구매로 단계가 바뀌어도 같은 kg 용량이 남는다(예: kg 20을 준 뒤 천 가방을 사도 용량 20). 4.1에는 '기본 용량보다 작게 못 만든다'만 있어서, K9-03(0·-5·NaN·inf)이나 K3의 setCapacity {kg = 11} 뒤에 되돌리지 않으면 뒤 시험의 용량·걷기 속도 기대값이 어긋난다. → T18에 'setCapacity 시험이 끝나면 그 시점 가방 단계의 기본 용량(1단계 10, 2단계 13)을 setCapacity로 다시 넣어 되돌린다'를 적는다. 코드는 그대로 둔다(QA 전용).
- **DP-01**(디자인, major) K8-03의 'HRP 최고는 약 10~11(Base 1.2 + 8.8 = 10.0, Tower_Base 2.3 + 8.8 = 11.1)'은 발이 오르는 높이다. 몸 중심(HRP)은 서 있을 때 발보다 약 2.25 높다(레벨 디자인 2.3.2: 뚜껑 윗면 8.15 + 점프 8.8 + 2.25 = HRP 최고 19.2에서 거꾸로 계산). T18이 HRP 최고를 그대로 10~11과 견주면 Base 가장자리(HRP 최고 약 12.3)가 기대를 넘어 거짓 FAIL이 된다. K8-01의 '발이 오르는 높이'(HRP 최고 − 서 있을 때 HRP)와도 말이 다르다. → T18에는 발 높이로 적게 한다. 발 = HRP.Y − h0(h0 = 그 자리에 서 있을 때 HRP.Y − 바닥 윗면, K8-01에서 한 번 잰다). 기대는 발 최고 ≤ 10.3(Base 1.2 + 8.8 + 오차 0.3), 벽 위 판정은 발 ≥ 13.1, 뚜껑 위는 발 ≈ 8.15다. 아래 procedure K8-01·K8-03과 promptAdditions(T18)를 그대로 쓴다.
- **DP-03**(디자인, minor) 층 사이 높이만 보고 층 윗면 테두리 폭을 안 봤다. 받침 윗면 테두리 0.8, Shaft1 윗면 0.4, Shaft2 윗면 0.4다. 캐릭터가 벽을 보고 서면 몸 중심이 벽에서 약 0.5 떨어진다고 알고 있어(R15 몸통 두께 1. Edit에는 캐릭터가 없어 못 읽음) 0.4 테두리에는 못 설 수 있다. 맞다면 첫 칸(받침 → Shaft1 윗면 10.3)을 뛰어 넘어도 설 곳이 없다. 틀리면 세 칸 모두 같은 조건이라 꼭대기(26.3)까지 오른다. K8-02는 '올라선다'가 무엇인지 정하지 않았다. → K8-02에 '올라섬 = FloorMaterial이 Air가 아니고 1초 넘게 서서 발 높이 10.3 ± 0.15'를 적고, 시도마다 발 최고·끝 상태·선 자리(x, z)를 적게 한다. 0.4 테두리에 서는지가 핵심이다. 절차는 procedure K8-02.
- **DP-04**(디자인, minor) 가판 33부품(기둥 4·처마 6·앞 처마천·카운터·뒷벽·키퍼 10 등)은 모두 CanCollide false·CanQuery false다. 기본 카메라(Classic, 가림 처리 Zoom)는 내가 아는 규칙으로 '불투명(Transparency < 0.25)이고 충돌이 켜진 파트'만 가림으로 센다(확인 못 함). 이 규칙이면 가판은 카메라를 못 당긴다. 같은 규칙을 흉내 낸 레이 4,176개(가판 둘레 29곳 × 방향 144)에서 맞은 것은 Gate 동쪽 타워 Shaft1 261, Shaft2 39뿐이다(가판 남쪽 끝에서 타워 받침 북쪽 끝까지 4.35). 그런데 '머리 안쪽까지 당겨진다'는 관찰은 가판 부품이 가림으로 셀 때의 모습과 맞는다((14, -38)·(15.5, -38)은 144방향 모두 키퍼 모자 0.0~0.2, 카운터 앞 (9.5, -38)은 46방향이 처마·앞 처마천·기둥에 걸리고 최소 1.70). 어느 쪽인지 Edit에서는 못 가린다. → T18이 가판 앞 4곳에서 카메라를 돌리며 실제 줌 거리와 Raycast가 맞춘 파트를 적는다(procedure '가판 카메라'). 맵 수정은 그 결과를 보고 정한다(questions).
- **DP-08**(디자인, minor) Fit 기대 다섯 값은 모두 캔버스 dp의 함수다. 식 min(1, (폭 - 16) ÷ 640, (높이 - 16) ÷ 320)이고 패널 640 × 320은 Studio에서 읽었다. '기기 844×390 → 1', '기기 640×360 → 0.975' 같은 짝은 틀리다. 기기 844×390의 캔버스는 750×333이라 0.99062, 기기 640×360의 캔버스는 693×351이라 1이다. 0.975는 캔버스가 640×360일 때, 1은 캔버스가 844×390일 때의 값이다. → T18은 캔버스 dp(Shop.Canvas.AbsoluteSize ÷ Scale.Scale)와 Panel.Fit을 같이 읽어 식과 대조한다. 기기별 기대: 844×390 → 0.99062, 640×360 → 1, 설계 최소 680×320 → 0.95.
- **DP-09**(디자인, minor) 지금 Studio에서 double로 더하면 BasePart 1,449, 합 (-6641.59, 12177.31, -173080.35)이고 Vector3로 더하면 (-6641.59, 12177.32, -173080.31)이다. 7.3의 Z -173080.28과 0.03~0.07 다른데 float32 누적 오차 범위다(바뀐 것이 아니다). SpireBack을 옮기면 X 합이 11부품 × (-2.5) = -27.5 줄어든다. → 지문 비교는 오차 ±0.1을 허용하고, 4a 뒤 기대는 BasePart 1,449, X 합 -6669.09(Y·Z 그대로)로 4a 검수가 새 기준을 잰다.
- **S-02**(정보보안, major) '허용 목록 비교에서 PlayerGui.World_* UNLISTED는 예상값'은 허용 목록 v0.3.2 기준이다. v0.4를 커밋한 뒤에는 0이 예상값이다. T18이 낡은 문장을 따르면 정상 결과를 어긋남으로 보고하거나 줄 추가를 다시 요청한다. 또 W3-77은 ClientFx 파트·toolanim·Pop을 목록에 넣으라 했지만 기존 줄(Workspace.ClientFx.**, Workspace.LocalPlayer.**, Backpack.Pickaxe.**)이 이미 덮어 줄을 더하지 않았다. → T18 프롬프트의 해당 문장을 promptAdditions T18-2로 바꾼다. 예상 SUMMARY는 unlisted=0 disabled=69 forbidden=0 missing=0 studioOnly=1 studioEngine=36이고 World_*가 UNLISTED로 나오면 이름이나 구조가 바뀐 것이니 PM에게 알린다.
- **S-04**(정보보안, minor) 서버의 state.sec.score는 지금 시각의 감쇠 반영 값이라 15분 중 최대를 읽는 길이 없다. 끝에서 한 번 읽으면 최대가 아닌 값으로 통과를 선언하게 된다. → Stop 직전과 약 60초마다 score를 읽어 적고, state.sec.signals(점수가 반영된 횟수)에 가중치를 곱한 합이 10 이하이면 최대 ≤ 10이 참이다(감쇠 무시 상한). 합이 10을 넘으면 [SEC] 줄의 점수 칸 최댓값으로 판정하고 LOG_DROP과 [SEC][SUM]을 같이 본다. 서버에 최대값 기록을 새로 만들지 않는다.
- **S-05**(정보보안, minor) K9-01·K9-02에는 sec.score ≤ 10, WOULD_ACT 0, 되돌림 0, REMOTE_FLOOD·MOVE_INVALID·MOVE_FLING·MOVE_REVERT_IGNORED 0, UNREGISTERED_REMOTE·PROMPT_* 0, MAP_RAY_MISS 증가 0, MOVE_* 소프트 합 ≤ 4가 빠져 있다. → 검토 문서 6.1의 판정표(계획 G-16·G-17·A-T18을 합친 한 장)를 T18 프롬프트에 그대로 쓴다. 표에 없는 상한을 새로 짓지 않는다.
- **S-06**(정보보안, minor) freeze+jump 한도가 정체당 점수 합 ≤ 2(RT-40·RT-89)와 15분 합계 ≤ 4(G-16·RT-66)로 갈려 있다. 3.0초 정체에서 소프트 신호가 한 번 나오는 것을 허용하면 약 4번 × 2점이 합계를 넘을 수 있다. 정체 묶음도 V-40(0.3·1.0·2.0)과 G-16(0.5·1.0·2.0·3.0)이 다르다. → 판정은 합계 ≤ 4(G-16)로 하고 정체별 값은 원인 기록에 쓴다. 이 회차는 G-16 묶음을 쓰고 3.5초 이상은 쓰지 않는다. 3.0초 정체에서 소프트가 2건을 넘으면 정체 길이·걷기 속도·직전 MineStart·Sell 여부를 적어 PM이 판정한다. 정체가 풀린 뒤 2초 안에는 MineStart·Sell·ShopBuy를 누르지 않는다.
- **S-07**(정보보안, minor) '프롬프트를 띄운 뒤 MODE = dump로 ProximityPrompts 하위를 뽑는다'를 웨이브 3 코드만으로는 할 수 없다(ProximityPrompt가 없다). QA promptProbe로만 만들 수 있고 그 임시 파트 Workspace.PromptProbe는 compare에 UNLISTED로 나온다. → compare는 새 Play 직후와 첫 판매·안내·상인 이름표가 생긴 뒤 두 번 한다. ENGINE 기준값용 덤프는 적대 시험 Play에서 promptProbe create로 임시 프롬프트를 만들고 12스터드 안에서 띄운 뒤 MODE = dump로 뽑고 destroy한다. dump에 PromptProbe가 나오는 것은 정상이고 compare를 probe 전에 끝낸다.
- **XA-01**(교차 감사, major) 3장은 웨이브 3 이월(결정 문서 5장 59항목 + 작업·검수·완결성 점검의 t18Carry)만 합친 표다. 59항목은 모두 출처 칸에 있다. 그러나 계획 G 행의 기준 가운데 3장·4장 어디에도 없는 것이 있다. (1) G-16과 승인 기준 2: `sec.score` 최대 10 이하, `WOULD_ACT` 0, 되돌림 0, hard 신호(`REMOTE_FLOOD`, `MOVE_INVALID`, `MOVE_FLING`, `MOVE_REVERT_IGNORED`)와 `UNREGISTERED_REMOTE`·`PROMPT_*` 0건, `MOVE_*` 소프트 합 4 이하, 모사 회차 전의 'Server·Client HRP 표본 비교', freeze+jump 대체 회차. (2) G-17과 승인 기준 3의 `MAP_RAY_MISS`. (3) G-18의 Mock `saveRoundTrip` ok, `deadSessionProbe`, 자동 저장 60초·중복 저장 0(A-T03 승인 기준의 '(T18 확인)', T10 이월 C-60). (4) G-19a 렌더 부품 최악 2,300 이하. (5) G-14의 '손가락이 벗어나도 홀드 유지'와 '글자 12dp 이상'. (6) G-01의 '리모트 11개'와 부팅 줄 `mode=Mock … qa=present`. (7) A-T18의 '같은 [SEC] error 줄이 되풀이되면 멈춘다'와 '합계와 LOG_DROP으로 판단한다'(이 둘은 PM의 T18 초안 규칙에 이미 있다). 묶음과 검수가 3장만 점검표로 삼으면 이 기준이 판정에서 빠진다. → 기준 문서 3장의 판정표를 '계획 9.1 G 행 원문 + A-T18 승인 기준 4개'로 만들고, K 항목은 '보는 방법과 더 볼 것'으로 둔다. 빠진 것은 번호를 붙인 추가 항목(X1~X10. promptAdditions의 T18 문장)으로 넣어 검수의 '빠진 항목' 세기에 들어가게 한다.
- **XA-02**(교차 감사, major) 웨이브 1·2가 T18로 넘긴 것 가운데 3장에 없는 것이 있다. (1) C-60 자동 저장과 `deadSessionProbe`(XA-01의 (3)과 같다). (2) C-67·W2-35 '눈높이에서 나무 잎이 HP 바를 가리는지'(가장 가까운 잎은 중층 패치 M05 옆 `Pine_16` 3.08, M01 옆 `Tree_27` 4.39). (3) C-50 아이콘 13종 모양(Pin 180도, Chevron ±90도)과 테두리 두께의 화면 확인. (4) W2-39 보류한 보기 문제 다섯(간판 글자 크기, 수정 문 간판 대비, 횃불 불꽃, 첨탑 앞 원판, 돌 색)을 T18 화면으로 남기기. (5) C-37의 한계('존 길이 374가 목표 반경 1024보다 짧아 안 불러진 상태를 Studio에서 못 만든다')가 K5-08과 G-20 줄에 적혀 있지 않다. (6) K1-12의 '같은 표집기'는 정의가 커밋된 문서에 없다(웨이브 2b 결과 원본은 이 PC 임시 폴더에만 있다). T10 이월 13장·13.1의 항목(C-18, 키오스크 지붕, Play 규칙 둘)은 3장에 들어 있다. C-49의 iPad는 G-14(폰 가로 2종) 밖이다. → (2)~(6)을 T18 추가 항목으로 넣는다(promptAdditions의 X5~X8). (6)은 '정직한 이동 60초 동안 Server에서 0.1초마다 HRP 수평 속도를 재서 최대값과 40스터드/초를 넘는 표본 수를 적는다'로 다시 정의한다(웨이브 2b 검수가 쓴 기준과 같다). iPad는 T18M 뒤로 넘긴다고 한 줄 적는다.
- **XA-04**(교차 감사, major) (1) 초안은 한 번의 실행 안에서만 묶음 요약(`before`)과 보고(`reports`)를 넘긴다. README대로 CEO 묶음을 `parts`만 바꿔 따로 돌리면, CEO 묶음은 앞 실행의 결함과 넘긴 것을 모르고, 끝 검수는 앞 실행의 보고를 못 봐서 G-01~G-20 판정과 '빠진 항목' 세기를 할 수 없다. (2) 묶음이 보고 없이 끊기면 다음 묶음으로 넘어가는데, 묶음을 시작할 때 Edit의 ServerStorage 속성을 보는 문장이 없다. `QA_PERSIST`·`QA_FORCE_LIVE`·`QA_BOOT_DELAY`가 남으면 다음 묶음의 부팅이 조용히 바뀐다(Dev 스토어, QA 없음, 지연). → 인자 둘을 더한다: `prior`(앞 실행의 요약 배열. `before`의 시작 값)와 `priorFile`(앞 실행의 전체 보고 JSON 경로. 검수가 읽는다). 묶음마다 전체 보고를 `outDir`에 JSON으로도 남긴다(계정 번호 가림). 묶음 프롬프트 맨 앞에 '시작 확인: Edit 상태, ServerStorage 속성 0(남았으면 지우고 보고에 적는다), 스크립트 요약 값'을 넣는다.
- **XA-06**(교차 감사, minor) 브리지는 인자가 표가 아니면 빈 표로 바꾼다. 그래서 계획 표기 그대로 `Invoke('tutorialSwitch', 'Ladder14')`로 부르면 `Unavailable`이 아니라 `BadArgs`가 나온다. 이월 문서 K5-04와 4.1의 `{ ladderId = 'Ladder14' }`가 맞다. 계획 4.9 표의 다른 명령도 같은 줄임 표기다(이월 문서 5.2에 이미 적혀 있다). → 기준 문서의 QA 표 머리에 '모든 명령의 인자는 표 한 개다. 계획의 f(x) 표기는 줄임이다'를 적는다.
- **XA-07**(교차 감사, minor) 근거(출처)가 아예 없는 항목은 없다. 다만 방법이나 기대값이 없어 그대로는 '확인'으로 닫을 수 없는 항목이 있다: K1-12 앞 절(C-18. 만드는 방법 없음), K2-05의 2인 부분과 K9-12(1인 Play로는 불가), K2-10 둘째 회차(OneHitCount가 2인 계정), K4-08의 '응답이 없으면 3초 뒤 풀림'(지연 모사로는 응답이 사라지지 않는다), K5-12의 지급 실패, K1-09의 '첫 스폰 30초 지연', K9-08의 '프롬프트를 띄운 뒤'(무엇으로 띄우는지 없음). K2-15의 '속도 20/6·10/8'은 뜻이 적혀 있지 않다(SecurityConfig의 버킷이다: MineStart burst 20·초당 6, MineStop burst 10·초당 8). K7-13과 K9-11은 'T18은 보지 않는다' 행이고 K1-11은 운영 규칙이라 판정 대상은 99개가 아니라 96개다. → 기준 문서에 항목별 처리를 적는다: C-18은 Q-06, 2인은 Q-03, OneHitCount는 Q-18, 3초 제한·지급 실패·스폰 지연은 'Edit 근거를 인용하고 판정은 넘김', K9-08은 QA `promptProbe { action = 'create' }` → 덤프 → `{ action = 'destroy' }`. 검수의 '빠진 항목' 세기는 96개 + 추가 항목으로 한다.

### 3.7 T18M과 고치기 묶음에 넘기는 문장

- [개발(T18 절차), T18M] T18이 BLOCKED로 남긴 것(에뮬레이터 터치, 지연 3.5초 구매 시험, testLogDump의 닫힌 뒤 칸 nodeStats·session·sec)과 이월 문서 K7-13 목록을 T18M 점검표에 넣는다. 게시 직후 G-30에서 nodeStats·session·sec 칸이 DataStore 키에 있는지 본다.
- [개발(T18 절차), 고치기 묶음] T18 보고의 FAIL과 원인 불명 항목만 고친다. 정직한 15분의 hard 신호나 되돌림은 원인 분석(직전 행동·state.move·[SEC] d 값) 뒤에만 고치고, 고친 뒤에는 그 회차(정직한 15분이면 15분 전체)를 새 프로필로 처음부터 다시 돌린다.
- [개발(서버), 고치기 묶음] T18이 ToolService._makeTool의 tool.CanBeDropped = false(196줄)에서 오류 줄을 보고하면(Q-12, K4-04) 그 한 줄만 pcall로 감싼다. T13-V7(남의 Backpack으로 Tool 옮기기)이 서버에 복제되는 것으로 확인된 경우에만 ToolService.checkPlayer를 PM 결정대로 고친다(W3-75, 6장 Q-03). T18 결과가 없으면 둘 다 건드리지 않는다.
- [개발(클라이언트), 고치기 묶음] [T18 뒤 후보(기본은 하지 않는다)] ① C-OBS2: 가판 앞 PC·패드 안내가 필요하다고 PM이 정하면 ActionController `renderHints` 비터치 가지의 `elseif hint == 'intro' then ... end` 끝에 `elseif S.mode == 'Shop' then capText = if gamepad then 'Y' else T('key.shop'); labelText = T('hud.shop') end`(기존 문구 재사용, intro 뒤 순서). ② 패드 A가 상점 카드 선택에서 점프로도 가면: ModalManager가 모달이 열린 동안 `ButtonA`를 ContextActionService로 Sink하는 바인딩을 패드 B(`BACK_ACTION`)와 같은 방식으로 더한다(`onPadButton`은 UserInputService라 구매 입력은 그대로 온다). ③ K4-09가 '다음!' 카드 선택이 낫다고 보이면 VT17-3b(ShopController `applyOpen` 끝에서 강조 카드를 직접 선택). ④ K7-07이 인셋 어긋남을 찾으면 `HudController.worldToLayer`와 `GuideController.step`에서 `WorldToScreenPoint` 또는 `GuiService:GetGuiInset()`으로 보정한다.
- [개발(클라이언트), T18M] [실폰에서 눈으로 볼 것(4a가 더한 것)] 첫 스윙 전 `TouchHint`의 아래 가리키는 Pin이 1.06배로 3번 맥동한 뒤 멈추는지, 이펙트 줄이기에서는 정지인지. 이펙트 줄이기에서 상점·설정을 열 때 딤이 0.1초 페이드로 켜지는지. 첫 판매로 3단계를 끝낼 때 목표 소리가 한 번인지.
- [디자인, 고치기 묶음] [VDZ-1: K8-02에서 올라선 경우에만] departments/design/build/30_plaza.luau의 Gate 절에 투명 벽 하나를 더한다: P(gate, 'Barrier_Tower', V(7, 28.2, 7), rel(gateFr, 14, 15.7, 0), 'White', barrierOpts())(월드 중심 (14, 16.4, -26), y 2.3~30.5, 받침 7.0×7.0 자리). barrierOpts()는 151줄에 있어 Gate 절보다 뒤이니 앞으로 옮기거나 같은 표를 쓴다. 99_validate의 BarrierOnly 위치 규칙: 기대 개수 11 → 12(+ 9 → + 10)와 허용 자리에 Plaza.Gate, 레벨 디자인 2.3.2·2.8 BarrierOnly 행(509줄), 계획 3장 태그 표(287줄), 이월 4.2의 9번을 같이 고친다. 기대: Plaza 해시 e59fbfea/132 → 새 값/133(TempPhase1 5930bf4c/116 그대로), 99_validate 53/0/0/0, K8-02 재시도에서 세 곳 모두 올라서지 못함.
- [디자인, 고치기 묶음] [가판 앞 PC 키 안내와 P9] ActionController의 KeyHint는 Shop 모드에서 아무것도 안 보인다(441~459줄). T18 화면을 본 뒤 기본값대로 PC `[B] 상점`·패드 `[Y] 상점`을 KeyHint로 보이게 하고(문구 hud.shop), UI 스펙 5.3.2를 고친다. P9는 UIScaler.compute의 터치 배율에 상한 min(s × userScale, 안전 영역 폭 ÷ 680, 안전 영역 높이 ÷ 320)을 둔다(순수 함수 시험 포함).
- [디자인, T18M] [폰 확인 세 가지] ① 가판 앞 (9.5, 0.7, -38)에서 카메라를 한 바퀴 돌려 당겨지는지. ② 게이트 탑 받침 테두리 (10.7, 2.3, -26)에서 자동 점프(AutoJumpEnabled true)로 탑에 오르는지 한 번. ③ SpireBack 상자 화면 한 장(동쪽).
- [교차 감사, T18M] 게시본 부팅 요약의 기대값은 `fail=0`만 둔다. MaxPlayers 행이 게시본에서는 5로 읽혀 PASS가 되어 `pass=14 warn=1`로 나올 수 있다(Studio는 `pass=13 warn=2`). 부팅 줄 기대값은 `mode=Live env=Test round=0 enforce=revert qa=absent testlog=on ver=<PlaceVersion>`이다. `DEV_STORE_ALLOWED`는 true여도 된다(라이브는 읽지 않는다). Edit의 ServerStorage에 `QA_*` 속성이 없어야 한다.
- [교차 감사, T18M] 실폰 목록에 더한다(이월 문서 4.5): 이동 스틱과 목표 카드의 Chevron·ActionChip 히트 영역이 겹치는지, 설정 패널 스크롤 막대가 눈에 띄는지, 언어를 영어로 바꿔 1분 동안 문구가 잘리는지, 효과음이 나는지. CEO에게 미리 알린다: 숨은 상자 네 곳은 보이기만 하고 아직 열리지 않는다(결함이 아니다). PM은 TestLog에서 `MOVE_DEFERRED`·`MOVE_REACH`·되돌림 수를 읽어 Q19(보안 모드) 판단 자료로 적는다.
- [교차 감사, 고치기 묶음] 틀은 웨이브 2d다: 정보보안 검토(문서)와 디자인 고치기를 같이 → 개발 고치기(서버와 클라이언트는 파일이 겹치지 않으면 같이) → PM 검수 Play(T18에서 실패한 항목 다시 + 부팅 + 코어 루프 5분 + QA 없는 부팅 한 번) → 재고치기 1회. 통과하면 PM이 저장·커밋하고 T18M 게시 전 점검(G-28)으로 간다. 게이트 탑을 올랐으면 `BarrierOnly` 상자와 함께 계획 4.2의 `BarrierOnly` 자리, `99_validate`의 기대 개수 11 → 12, 레벨 디자인 2.3.2를 같이 고친다. 허용 목록의 `World_FloatText` 이름과 ENGINE 기준값은 T18 덤프로 정보보안팀이 확정한다.

### 3.8 사전 점검이 잰 값 (T18 참고)

- 범위: 이월 3장 99항목(K1 12·K2 19·K3 8·K4 10·K5 12·K6 4·K7 13·K8 9·K9 12) 모두 배정. 회차 13(R0 Edit 1번 + Play 14번: 회차1~11 각 1번, 회차12 D1·D2, 회차13 1번). 한 에이전트 약 610분(10시간) = 1부 407분(6.8시간) + 2부 203분(3.4시간). 3분할이면 R0~회차3 약 190분, 회차4~8 약 217분, 회차9~13 약 203분.
- 네트워크 모사: 지연 L초이면 서버가 보는 위치가 16.28 x L스터드 뒤처진다(L=0.25 -> 4.1, 0.3 -> 4.9). 판정 문턱은 교차 시각 차 증가 0.5 x L(0.125초, 약 2.0스터드). 시계는 DateTime.now() 벽시계.
- 거리(걷기 16.28/초): 상인 (0,-38)에서 입구 패치 중심까지 E05·E04 34.9, E08·E09 41.6, E01·E02 45.2, E03·E06 57.3, E11·E12 65.8스터드(2.1~4.0초). 중층 M02 (-22,-148) 112(6.9초), 심층 D02 (-28,-248) 212(13.0초, 가득 8.30이면 편도 약 25초). 상인 앞 판매 위치 (0,1,-47)은 피벗에서 3D 약 9, (0,1,-49.6)은 수평 11.6.
- 채광 시간: 곡괭이 1(피해 4, 간격 0.5초): 돌(HP 8) 2타 = 1.0초 + 재조준 0.2, 석탄(HP 28) 7타 3.5초, 구리(HP 80) 20타 10초. 곡괭이 2(피해 8, 0.48초): 돌 한 방 0.48초, 석탄 4타 1.9초, 구리 10타 4.8초. 패치는 노드 8개(중심 1 + 고리 7, 반지름 7)라 돌 10개 가방은 8개 + 15초 리스폰 노드 2개가 필요하고(돌 15초·석탄 30초·구리 60초, 자리 점유 연기 1초씩 최대 10초) 서는 점은 중심에서 3~4스터드 떨어진 틈이다.
- 구역 광석 비율: 입구 80개 돌 100%, 중층 48개 돌 60%·석탄 40%, 심층 64개 돌 40%·석탄 35%·구리 25%. 노드 렌더 부품: 돌 4·석탄 5·구리 7. 노드 렌더 합 약 860(780~1,010) + Zone1 정적 1,227 + 캐릭터·ClientFx 약 50 = G-19a 약 2,100~2,290(한도 2,300).
- 정직한 15분 어림: 한 바퀴 50~65초, 14~18바퀴, 트립 12~18, nodesBroken 130~200, MineStart handled 150~250, Sell 12~18. 첫 Play 기준선(21분): MineStart 51·MineStop 3·Sell 4·ShopBuy 2·nodesBroken 50·trips 4·신호 0.
- 로그 창: [SEC]는 (uid, sig)당 5초에 1줄(HANDLER_ERROR만 (sig,d)당 300초), [SEC][SUM]·[SMT][SUM]은 60초마다(키당 60초에 2줄 한도), Log 전역 버킷 초당 20줄(F5 줄 [SMT][Trip]·[SMT][Beat]는 5초 억제만 면제). TestLog 한도: beats 200·trips 100·reverts 50·counts 키 32.
- 저장: AUTO_SAVE 60초, requestSave는 플레이어당 15초에 1번으로 합침, 로드 제한 90초, deadSessionProbe 약 45~55초. 부활: RespawnTime 3초, 사망 지점 + 3 위, 끼임 반경 5·60초, 구조 지점 검색 반경 30, SKIP_TELEPORT 1.5초(이동 직후 판매·채굴이 거절될 수 있어 teleport 뒤 2초 대기).
- 입력 도구: user_keyboard_input의 wait는 한 칸 최대 10,000ms(칸을 이어 붙여 더 길게), 채굴 홀드는 [keyDown ButtonR2, wait 10000, wait 6000, keyUp] 한 호출. character_navigation speed_multiplier는 1.0 고정(0.1~10 가능하나 올리면 MOVE_SPEED 위험). user_mouse_input의 moveTo는 instance_path를 받는다.
- G-16 상한표(승인 기준 2·3 포함): hard 6종·UNREGISTERED_REMOTE·REMOTE_RATELIMITED 드롭·BUY_ORDER·TOOL_STRAY·PROMPT_* = 0, MINE_NONODE <= 5, MINE_FAR·SELL_RANGE·MOVE_REACH <= 2(SELL_RANGE 기대 0), MOVE_* 소프트 합 <= 4, MOVE_ZONE·MOVE_OUTSIDE 0, sec.score <= 10, WOULD_ACT 0, 되돌림 0, HANDLER_ERROR·GUARD_ERROR·ECON_INVARIANT·DATA_SANITIZED·MAP_RAY_MISS 증가 0, hook yielded 0.
- 서명 요약 시작 값(4a 전): count=98 digest=59519009 bytes=7691(4a 뒤에는 PM이 새 값을 줄 것). BootCheck 15행 pass 13·warn 2(HomePlots·MaxPlayers)·skip 0. 태그 Ground 14·Cache 4. Studio 스크립트 98개, 서비스 14개, 컨트롤러 17개.
- [디자인] SpireBack 후보 (x, z -318): 상자 10부품과 가까운 절벽 면 장식 6개의 분리축 간격 / 길 중심선 / 노드 / 소품 반경(상자 중심 3차원) = (0) -1.08(겹침) / 13.00 / 40.2 / 8.15, (-2.0) +0.89 / 13.15 / 39.1 / 8.43, (-2.5) +1.38 / 13.24 / 38.8 / 8.51, (-3.0) +1.87 / 13.34 / 38.5 / 8.60, (-3.5) +2.37 / 13.46 / 38.2 / 8.62, (-4.0) +2.86 / 13.60 / 38.0 / 8.43, (-4.5) +3.35(양쪽 면 균형) / 13.76 / 37.7 / 8.26, (-5.0) +3.05(왼쪽 F_13_3_1이 제한). 길은 길 끝점 (0, -305)까지.
- [디자인] 부품 전체 기준 소품·랜드마크와의 분리(15축): (-2.5) 6.65(Glint2~CrystalSpire/Shard5), (-3.5) 6.66, (-4.5) 6.53. 상자 밑면 모서리가 광장 판(반지름 15, 중심 (0, -304)) 밖으로 나가는 최대: (0) 0.29, (-2.5) 0.77, (-3.5) 1.06, (-4.5) 1.42. (-2.5)에서 상자 중심은 판 안쪽 0.78.
- [디자인] 절벽 면 장식: F_13_4_1 중심 (6.53, 7.0, -323) 13×11×8 yaw 10도 앞 왼쪽 모서리 (0.82, -317.93). F_13_3_1 중심 (-16.80, 7.0, -323) 13×11×8 yaw 9도 앞 오른쪽 모서리 (-9.75, -320.07). 두 면 사이 빈틈 x -9.75 ~ 0.82. 콜라이더 C_13_3·C_13_4 앞면 z -322(상자 뒷면 -319.2에서 2.8, 중심에서 4.0). F_13_x_2는 높이 30 이상이라 무관.
- [디자인] Rock1(-4.5, -314.5, 3.6×2.4×3.0, yaw 20): 상자와 간격 1.55 → 상자만 (-2.5)로 옮기면 0.22. 같이 옮기면(-7.0) 절벽 면 4.66, CrystalSpire/Rock3 2.48(옮기기 전 2.69). 옮기지 않은 바위는 (-3.0, -313.5)·(-3.5, -313.5)·(-3.0, -315.0)을 안에 둔다.
- [디자인] 게이트 탑(중심 (14, -26)): 받침 7.0 윗면 2.3 / Shaft1 5.4 윗면 10.3 / Shaft2 4.6 윗면 18.3 / Shaft3 3.8 윗면 26.3(Lantern부터 충돌 없음). 층 사이 8.0, 윗면 테두리 0.8·0.4·0.4. 꼭짓점에서 키오스크 벽 바깥 면(45도 면, 바깥 반지름 3.59)까지: 받침 9.85, Shaft1 10.98, Shaft2 11.54, Shaft3 12.11. Zone1 안 충돌 파트 가운데 키오스크 수평 40 안·윗면 1.0 위는 Booth 9 + Gate 6뿐이다.
- [디자인] 벽 윗면 13.2를 지날 때 발 높이(점프 8.8, 달리기 16.28, 중력 196.2): Shaft3 윗면 15.73(+2.53), Shaft2 10.64(-2.56), Shaft1 5.32, 받침 1.95. 걷기 16.00이면 Shaft3 14.57(+1.37). 공칭 7.2면 Shaft3 11.56(-1.64)이라 못 넘고 첫 칸(8.0)도 못 오른다.
- [디자인] StarterPlayer: CharacterJumpHeight 7.2, UseJumpPower false(JumpPower 50 표시), WalkSpeed 16.00(게임은 빈 가방 16.2772), AutoJumpEnabled true, CameraMode Classic, DevCameraOcclusionMode Zoom, 줌 0.5~128. Workspace.Gravity 196.2.
- [디자인] 가판 Stall: 피벗 (15.5, 0.7, -38), 경계 x 10.42~19.78, y 0.70~8.25, z -42.15~-33.85, 33부품 모두 CanCollide·CanQuery false. 기둥 4개 0.5×6.4×0.5(윗면 7.1, x 11.6·19.4, z -41.9·-34.1), 처마 6장 9.4×0.4×1.35(y 6.55~8.25, 서쪽(앞)이 8도 낮음), 앞 처마천 Valance 0.3×0.9×8.1(x 10.65, y 6.25~7.15), 뒷벽 x 19.3 윗면 6.3, 카운터 윗면 3.6. 타워 받침 북쪽 끝 z -29.5와 가판 남쪽 끝 -33.85 사이 4.35.
- [디자인] 카메라 레이 시험(가판 둘레 29곳 × 방향 144 × 피치 3 × 줌 2 = 4,176, 알려진 규칙): 맞은 것 300 = Shaft1 261 + Shaft2 39. 가판 부품이 가림으로 센다고 가정하면: (9.5, -38) 46/144(2 미만 8, 최소 1.70 Valance), (9.5, -35) 36, (9.5, -41) 36, (11.2, -38) 62, (14, -38) 144(모두 키퍼 CapBrim 0.0), (15.5, -38) 144(CapCrown 116, 최소 0.20), (18, -38) 104, (17, -35.5) 78.
- [디자인] 상자 서는 자리(앞 4.5칸): OakBack 중심 (-74, 1.15, -22) 앞 (0.94, 0.34) → (-69.8, -20.5). NorthEastLedge (78, 5.75, -100) 앞 (-0.97, 0.26) → (73.7, -98.8). MidWestShoulder (-58, 1.15, -186) 앞 (0.97, 0.26) → (-53.7, -184.8). SpireBack(4a 뒤) (-2.5, 1.31, -318) 앞 (0, 1) → (-2.5, -313.5). 프롬프트 자리 y: OakBack 3.80, NorthEastLedge 8.40, MidWestShoulder 3.80, SpireBack 3.96.
- [디자인] NorthEastLedge: Ledge (78, 2.7, -100) 10×4.6×8 윗면 5.0, Step1~4 중심 x 59·63·67·71(윗면 1.3·2.3·3.3·4.2, 3×3, 간격 1.0, Step4와 턱 서쪽 끝 0.5).
- [디자인] Studio 상태: Edit, placeId 95514498463321, 태그 BarrierOnly 11(Cliffs.Barriers 2 + Booth 9), Cache 4, Structure 22, Cliff 86, Ground 14, ShopStall 1, Merchant 1, OreSpawn 192, Portal 1(이월 4.2의 9번과 같다). 스트리밍 켜짐, MinRadius 64, Target 1024, MinimumRadiusPause. Gate·Booth Atomic, Merchant·Stall Persistent, Secrets·Steps는 Folder.
- [디자인] 맵 지문: BasePart 1,449, double 합 (-6641.59, 12177.31, -173080.35), Vector3 합 (-6641.59, 12177.32, -173080.31).
- [디자인] 설정 패널(Edit): Panel Size {0,420},{1,-16}, 최대 (420, 415), Header 44, Footer 28, Rows (1,0),(1,-72) 위치 y 44, 막대 8. 상점 패널 Size {0,640},{0,320}, Fit 1.
- [디자인] 레벨 디자인 지금 줄: 649·737·753·1193(HalfHeight 문장), 336(2.3.2 Shaft1), 509(2.8 BarrierOnly 행), 6.3 키트 표 1052~1064줄 부근. UI 스펙 지금 줄: 5.4 771~791, 5.5.2 833, 5.6.3 891, 5.10.1 1200~1205, 6.2 1297, 낡은 문장 6.4 1384·1387, 5.10.3 1213·1214, 5.6.1 884, 2.3 170~188, 3.7 441~455, 5.8.3 1089~1101, 8.7 1689~1710.

## 4. 정보보안 조건

정보보안팀이 사전 점검에서 붙인 조건이다(자세한 기록은 security `reviews/2026-11-21-wave4-prereview.md`). 4a-C03은 W4-07의 모양으로, 4a-C04는 W4-08로 읽는다. T18-C04의 '모사를 켜고 끄는 일은 CEO가 한다'는 W4-04·W4-17로 읽는다(PM이 한다. 에이전트는 PM이 프롬프트에 적어 준 경우에만 그 값을 쓴다).

- **4a-C01**(4a): 범위: 이월 문서 2장에서 처리가 '4a 고치기'인 19행(틈 2, V12-01·02·03, VT14-1, VT14-3, VT15-12·13·14, N1, N2, P10, VT17-1·3·4·5·6·7, VDZ-2)만 고친다. 새 기능·새 리모트·새 신호 이름·새 QA 명령·새 속성을 만들지 않고 계획 4장 계약, Names, RemoteDefs, SecurityConfig, Tables의 값은 바꾸지 않는다. 막히면 멈추고 PM에게 묻는다.
- **4a-C02**(4a): RT-57: 고친 파일마다 전체 규칙으로 돌려 FAIL 0을 확인한다(Studio 시험을 마친 v1.2, 아니면 v1.1 + 줄 검색). 4a가 끝나면 PM이 서버·클라이언트 뿌리를 한 번씩 더 돌린다. 기대 목록은 v1.1의 32줄 + v1.2의 4줄(BootCheck 2·TestLog 1·QA.Commands.Mining 1)이고 늘면 줄마다 사유를 적는다.
- **4a-C03**(4a): 틈 2: MiningService·NodeService의 isStudio()는 실제 RunService:IsStudio()가 기본이고 이음매는 false(또는 false를 돌려주는 함수)일 때만 false다. 통과 모양은 `if d ~= nil and d.isStudio == false then return false end` 다음 `return RunService:IsStudio()`이고 함수 이음매는 한 문장에 `(d.isStudio == false or (type(d.isStudio) == "function" and d.isStudio() == false))`로 쓴다. 지역 변수에 담거나 그대로 돌려주면 studioSeam FAIL이다. studioGate·_studioGate·다섯 qa 함수·SpawnKey 줄은 건드리지 않고 Edit의 비 Studio 사례는 그대로 통과하며 '_deps를 비워도 실제 값을 따른다' 사례를 더한다.
- **4a-C04**(4a): V12-01: Mining.forceHit는 args.userId가 nil이 아니면 유한한 정수이고 <= -100일 때만 통과시키고 아니면 badArgs()를 돌려준다(NaN·±inf·소수·문자열·양수·0·-99 이상 거절, 부작용 0, qaForceHit 호출 전에 검사). 같은 검사를 MiningService.qaForceHit 입구에도 두고 임계는 한 상수로 둔다. userId nil이면 대상 플레이어가 타격자인 동작, guard()·MAX_FORCE_HITS·times 정리·반환 모양은 그대로다.
- **4a-C05**(4a): V12-02: refill은 살아 있던 노드를 버렸는데 새 노드를 못 만든 경우에만 old.alive를 되돌린다. 이미 죽은 노드는 되살리지 않고 waiting·respawnAt·pendingRemoval·ID 번호·made 목록은 바꾸지 않으며 정상 리스폰 경로(tryRespawn·respawnStep)는 건드리지 않는다.
- **4a-C06**(4a): V12-03: 부팅 로그만 바꾼다(nodes=<만든 수> slots=<슬롯 수>). ready = true 시점·task.wait 배치·spawnBatch는 그대로이고 로그에 클라이언트 값이나 계정 이름을 넣지 않는다.
- **4a-C07**(4a): VT14-1: GuideTarget은 첫 쓰기는 항상, 좌표가 guideMoveEpsilon 이상 움직이면 쓰고, 종류만 바뀌고 좌표가 같으면 쓰지 않는다. GuideKind는 종류가 바뀔 때 그대로 쓴다. 좌표는 서버가 구한 값뿐이고 속성 이름은 Names.Attr다.
- **4a-C08**(4a): VT14-3: Log.testLog()의 script.Parent.TestLog 인덱싱만 pcall 안으로 넣는다. 실패를 false로 캐시하는 동작, Log.beat·Log.trip 출력 형식(uid·숫자·고정 이름만), scrubNames·cleanText·토큰 버킷·LOG_DROP은 바꾸지 않는다. TestLog가 있는 경로에서 [SMT][Beat]·[SMT][Trip] 줄이 고치기 전과 글자까지 같아야 한다. 웨이브 1 공유 파일이라 PM 승인 항목으로만 고친다(W3-79).
- **4a-C09**(4a): 클라이언트 공통(VT15-12~14, N1, N2, P10, VT17-1·3~7): 새 FireServer·InvokeServer·리모트·Bindable 만들기 0(clientRemoteCall FAIL 0, NetClient 3줄만 예외). 서버로 가는 호출의 종류·인자·횟수를 바꾸지 않는다(MineStart 2초·0.2초, ShopBuy Pickaxe·Bag과 현재 + 1만, SettingsSet 키별 범위 정수와 큐 간격·토큰·디바운스). PlayerGui 직속은 World_* 다섯과 기존 일곱 화면, Workspace 직속은 기존 폴더와 ClientFx뿐이고 새 인스턴스는 기존 이름 아래 데이터 클래스로만 만든다. 서버 전용 값·금지 토큰·8자리 이상 숫자·Random.new 0. 새 목록·표에는 크기 상한을 둔다.
- **4a-C10**(4a): 구매 잠금(VT17-4·5): ShopBuy는 누른 시점에 정한 (kind, tier) 그대로 한 번만 보내고 pending을 세우기 전에는 보내지 않으며 응답(또는 시간 초과) 전에는 풀지 않는다. 응답 뒤 pending = nil과 lastReplyAt 기록이 표시 갱신보다 먼저 끝난다. pcall로 감싸는 것은 refresh·playStamp·scrollTo뿐이고 _buyPlan 판정과 invoke 결과 처리는 그대로다. 오류가 나도 자동 재전송은 없고 탭을 바꿔도 보낸 (kind, tier)는 바뀌지 않는다.
- **4a-C11**(4a): 설정 전송(VT17-1): onAttribute는 queue:baseline(key, value)만 더하고 전송을 예약하지 않는다(서버가 쓴 값을 되돌려 보내는 고리 0). inRange 검사는 baseline 앞에 그대로 둔다. flush()의 표시 갱신 추가는 fire 호출 수를 바꾸지 않는다. 큐 간격·토큰·디바운스와 정수·범위 검사는 그대로다.
- **4a-C12**(4a): 연출(VT15-12·13·14): MineHit의 byUserId·NodeBroken은 표시 순서와 중복 억제에만 쓰고 채광 시작·중지·전송 판정에 쓰지 않는다. World_NodeHp 1개, World_FloatText 8개 그대로이고 노드마다 새로 만들지 않는다.
- **4a-C13**(4a): N1: Pulse UIScale은 E.touchPin 아래(Hud 화면 안)에 한 번만 만들고 이펙트 줄이기(LowFx)이면 움직이지 않는다.
- **4a-C14**(4a): QA 경계: QA 모듈의 guard()(Studio·Mock/Dev)와 서비스 qa* 함수 첫 줄의 Studio 문을 약하게 하지 않는다. 새 QA 명령은 0이다(W3-81: fillBag·setTier는 TutorialService.notify를 부르지 않는다).
- **4a-C15**(4a): VDZ-2(디자인): SpireBack을 옮겨도 키트에 Script·ProximityPrompt를 넣지 않고 부품은 모두 Anchored, 장식은 충돌·질의·접촉이 꺼진 채다(99_validate). 옮긴 자리는 PlayArea 안이고 Secrets 인스턴스 수 69는 그대로이며 해시·README·W3-50 좌표를 같이 고친다. Z5a의 서버 상자 좌표 표가 생기면 옮긴 x를 쓴다.
- **T18-C01**(T18): 판정표: 정직한 15분 2회는 검토 문서 6.1의 표(계획 G-16·G-17·A-T18 승인 기준 2·3 합친 것)로 판정한다. 표에 없는 상한을 새로 짓지 않는다. 증거로 각 회차의 state.sec(score·totals·signals·wouldAct)·state.remote·testLogDump 요약을 붙이되 신호 이름과 건수만, 임계값 없이 적는다.
- **T18-C02**(T18): 섞지 않기: 정직한 회차와 QA·적대 시험(grantCoins 잘못된 값, 먼 곳의 triggerSell, 구매 Order·BadArgs, 범위 밖 SettingsSet, unequip 이탈, promptProbe, setMode·setStrikes)은 서로 다른 Play에서 한다. 정직한 회차는 Enforce.MODE·setMode를 건드리지 않는다(부팅 줄 enforce=revert 그대로).
- **T18-C03**(T18): 점수 최대: Stop 직전과 약 60초마다 state.sec.score를 읽고, state.sec.signals × 가중치 합이 10 이하이면 최대 ≤ 10이 참이다. 넘으면 [SEC] 줄의 점수 칸 최댓값으로 판정하고 LOG_DROP과 [SEC][SUM]을 같이 본다.
- **T18-C04**(T18): freeze+jump: 검토 문서 6.2대로 한다. 에이전트는 Studio 설정을 바꾸지 않고 모사를 켜고 끄는 일은 PM을 거쳐 CEO가 한다. 모사가 서버가 보는 위치를 늦추는지 먼저 확인한다(걷는 동안 Server·Client HRP를 같은 시각에 표본으로 비교). 판정은 합계 ≤ 4이고 3.5초 이상 정체는 쓰지 않는다.
- **T18-C05**(T18): 허용 목록: v0.4로 비교하고 두 번 돌린다(새 Play 직후, 첫 판매·안내·이름표 뒤). unlisted=0 forbidden=0 missing=0이 아니면 줄을 그대로 보고하고 목록을 고치지 않는다(PM 승인 뒤 정보보안팀이 고친다). disabled 69(Secrets)는 FAIL로 세지 않는다. World_FloatText 8개의 이름을 덤프로 적는다.
- **T18-C06**(T18): RT-57: 4a 뒤 서버·클라이언트 뿌리 전체를 한 번 돌려 FAIL 0과 목록 줄마다 사유(기대 36줄)를 보고한다.
- **T18-C07**(T18): 최소 수정 범위: 통합 결함 수정은 Server/Security(RemoteGuard·MovementGuard·Enforcement·SecurityConfig·PromptGuard·SecLog·PlayArea·JoinLimit), Net/RemoteDefs, Tables, Data를 건드리지 않는다. 필요해 보이면 멈추고 PM에게 보안 재검토를 요청한다. 새 리모트·신호·QA 명령도 만들지 않는다.
- **T18-C08**(T18): 비밀 값: 보고·로그 발췌·노션에 state.move의 임계값 파생 칸(cap·hard·allowed·jitter)과 SecurityConfig 값을 옮기지 않는다. 필요하면 예산 대비 몇 %로만 적는다.
- **T18-C09**(T18): 계정 번호: uid=, [SMT][Trip]·[SMT][Beat] 줄, nodeStats의 키, forceHit의 recipientUid, testLogDump·readStored의 키는 <UID>로 가린 뒤 옮긴다. 가짜 기여자(-100 이하)는 계정 번호가 아니다.
- **T18-C10**(T18): Studio 창: 정직한 회차는 창에 포커스가 있는 상태(60fps)에서 한다. 포커스가 없으면 15fps로 그려 표본이 거칠어지므로 그 구간의 MOVE_*는 원인에 적는다. 최소화하면 화면 캡처가 하얗게 나오니 직접 띄우지 않고 PM에게 요청한다.
- **T18-C11**(T18): 기준선: 4a 뒤 T18이 첫 Play(11-15: 점수 0, 신호 0, 드롭 0, 오류 0)보다 나쁘면 4a에서 건드린 파일과 대조해 4a 변경 탓인지부터 본다.
- **T18-C12**(T18): 다인 사례: K9-12(남의 Backpack으로 Tool 옮기기)는 2인 Test가 없으면 BLOCKED로 적고 1인 Play에서 흉내 내지 않는다. T19 G-25와 T20 RT-60b·61b로 넘긴다.
- **T18-C13**(T18): QA 인자: 4a 뒤 forceHit의 userId는 -100 이하 정수만 쓴다(실제 계정 번호나 -99 이상이 BadArgs로 거절되는 것이 정상). 다인 보상 서버 단위 재현은 CEO 계정과 가짜 기여자를 섞고 끝나면 setRewardMode를 LastHit으로 원복한다.
- **T18-C14**(T18): Stop 출력과 반복 오류: Stop 출력은 다음 Play 전에 읽는다. 같은 [SEC] … error 줄이 되풀이되면 그 Play를 멈추고 원인을 보고한다(W1-76). ProximityPrompts 덤프는 적대 시험 Play에서 promptProbe로 만들고 compare는 그 전에 끝낸다.

정보보안팀이 낸 프롬프트 문장(고치기 묶음과 T18M):

- (고치기 묶음) T18 뒤 고치기도 4a와 같은 조건을 지킨다: Server/Security·Net/RemoteDefs·Tables·Data·SecurityConfig와 계약(계획 4장)을 바꾸지 않고 새 리모트·신호·QA 명령을 만들지 않는다. 클라이언트 고침은 서버로 가는 호출의 종류·인자·횟수를 바꾸지 않는다. 고친 파일마다 RT-57 전체 규칙 FAIL 0을 보고하고, 허용 목록에 새 이름이 필요한 고침은 줄을 직접 더하지 말고 PM에게 요청한다(정보보안팀이 PM 승인 뒤 더한다).
- (T18M) 실폰 10분은 검토 문서 6.1의 표를 TestLog로 읽는다. MOVE_DEFERRED·MOVE_REACH 건수와 정체가 잦은 구간의 원인을 적고(결정 문서 6.2), 신호 이름과 건수만 보고한다. 게시본의 Enforce.MODE는 revert(G-28)를 확인만 하고 바꾸지 않는다.

## 5. CEO에게 부탁할 것

사전 점검 에이전트가 모은 것이다. 네트워크 모사를 켜고 끄는 일은 W4-04로 PM이 한다(아래 문장의 그 부분은 그렇게 읽는다).

- [개발(T18 절차)] [T18 시작 전, PM 경유, 1부가 도는 약 6.8시간 동안] Studio 창을 최소화하지 말고 맨 앞(포커스)에 두고, 그동안 이 PC의 키보드·마우스를 Studio에 쓰지 않는다. 포커스가 없으면 15fps로 그려 서버 부하·박자·지연 값이 흔들리고, 최소화하면 screen_capture가 하얀 화면이다. 저녁에 긴 작업을 시작하기 전에 CEO에게 먼저 묻는다(메모리 규칙).
- [개발(T18 절차)] [회차9 앞, 기기마다 한 번씩(에이전트를 끊는 두 곳), 각 1~2분] Play 화면의 기기를 폰 가로 844x390으로 바꾸고, 다음 에이전트 앞에서 640x360으로 바꾼다. 도구로 기기 전환이 안 되는 것은 첫 시도로 확인한다(계획 A-T18). 이 회차 전체는 약 40분이지만 CEO 몫은 기기 전환 클릭뿐이다.
- [개발(T18 절차)] [회차10 앞, Play가 꺼진 상태, 약 2분] Studio 네트워크 모사 설정 Incoming Replication Lag를 0.25초로 켠다(계획에 지터 설정 이름이 없다). 에이전트가 끝나면 PM이 판정(N-3)을 CEO에게 전한다.
- [개발(T18 절차)] [회차11 앞, 판정이 2)·3)·4)일 때, 약 1분] 네트워크 모사를 끈다(freeze+jump 회차). 판정이 1)이면 켠 채 두고 회차11이 끝난 뒤 끈다.
- [개발(T18 절차)] [선택] 회차10 끝에 지연 3.5초 구매 시험 2분(D08). PM이 원할 때만. 창 포커스 잃기 시험(G-15)도 CEO가 정해진 시각에 Studio 밖 창을 한 번 클릭했다 돌아와 주면 할 수 있으나 기본값은 BLOCKED다.
- [개발(T18 절차)] [PM 몫, CEO 아님] 회차12 앞 DEV_STORE_ALLOWED = true(4a). CEO는 'Studio의 API 서비스 이용 활성화'가 켜져 있는지만 확인한다(HANDOFF상 켜짐).
- [개발(T18 절차)] [T18 전체 뒤] 저장은 PM이 한다. 도구가 NeedsUserAction을 돌려주면 CEO가 Ctrl+S를 누른다. 에이전트가 Studio를 쓰는 동안에는 설정 창을 열지 않는다.
- [디자인] 4a 디자인 검수(SpireBack 화면)와 T18 가판 카메라 측정 때 Studio 창을 최소화하지 말고 앞에 둔다(최소화면 screen_capture가 흰 화면이다. 에이전트는 창을 직접 띄우지 않는다).
- [디자인] T18 K7-01·K7-03·K7-11·K8-04에서 에뮬레이터 기기 전환이 도구로 안 되면 844×390과 640×360 화면으로 바꿔 달라고 요청한다(해당 묶음 직전, PM을 거쳐).
- [개발(클라이언트)] T18 정직한 15분 2회째(지연 회차) 시작 전: Studio 네트워크 지연 모사(Incoming Replication Lag 0.2~0.3초 + 지터)를 켜 달라는 요청. K2-05(VT15-12 고침)와 K4-08(VT17-4 고침)은 이 회차에서만 완전히 확인된다.
- [개발(클라이언트)] T18 터치 화면 회차(K7-01과 같이): Studio 기기 전환(844×390·640×360 등)이 도구로 안 되면 화면 전환을 요청. N1(Pin 맥동)과 K7-07(코인 비행 출발점, 배율 1.5)이 이 화면에서 보인다.
- [개발(클라이언트)] T18 화면을 찍는 회차(가판 앞 카메라, 이펙트 줄이기 모달 페이드): Studio 창을 띄워 두기(최소화하면 하얀 화면). 에이전트가 직접 띄우지 않는다.
- [개발(클라이언트)] (조건부) K4-09에서 입력 도구의 ButtonY가 입력 방식을 바꾸지 않으면, T18M 때 실제 패드로 Y·십자키·A·B를 한 번 눌러 보게 부탁.
- [정보보안] T18 2회차 시작 전(1회차 지연 없음이 끝난 뒤, PM 경유): Studio 네트워크 모사(Incoming Replication Lag 0.2~0.3초와 지터)를 켜 달라고 요청한다. 모사가 서버가 보는 캐릭터 위치를 늦추지 않으면 모사를 꺼 달라고 요청하고 그 회차는 freeze+jump로 바꾼다. 에이전트는 설정을 바꾸지 않는다.
- [정보보안] T18 정직한 15분 동안: Studio 창을 최소화하거나 포커스를 빼앗지 말아 달라(포커스가 없으면 15fps로 그려 이동 표본이 거칠어지고 화면 캡처가 하얗게 나온다).
- [정보보안] T19 G-25 날: '테스트 > 클라이언트 및 서버' 2~3명 Test를 켜 주면 RT-60b·61b(남의 Character·Backpack으로 Tool 옮기기)를 같이 본다. 못 켜면 그 사례만 BLOCKED로 적고 T21 수동 점검표로 넘긴다.
- [교차 감사] [오늘 11-21 저녁] 4a(Edit에서 작은 고치기 19건, 약 2시간, Play 없음)를 오늘 밤 돌려도 되는지 답해 주세요. 도는 동안에는 Studio에서 Play, 편집, 설정 창 열기를 하지 않습니다. 오늘 하면 내일 하루에 T18과 고치기까지 들어갈 가능성이 생깁니다.
- [교차 감사] [오늘~내일] 15분 테스트 날짜를 골라 주세요: 잠정 11-27(금)과 11-28(토) 가운데 PM 권고는 11-28(토)입니다. 평일 협조일도 되는지 알려 주세요: 11-23(월) 비공개 게시와 실폰 10분, 11-24(화) 2인 테스트 시작, 11-26(목) 테스트 게시와 두 기기 시험.
- [교차 감사] [11-22 T18 동안, 약 5~6시간] Studio 창을 최소화하지 말고 다른 창을 클릭하지 말아 주세요. 포커스가 바뀌면 채굴 홀드가 풀리고 화면이 15fps로 느려져 시험 값이 틀어집니다. PC를 써야 하면 PM에게 먼저 알려 묶음 사이에 쓰세요.
- [교차 감사] [11-22 CEO 묶음, 한 번에 이어서 약 1시간 반] (1) 폰 에뮬레이터를 844×390으로 켜기 → PM 신호 뒤 640×360으로 바꾸기 → 끄기 (2) Studio 설정의 네트워크에서 Incoming Replication Lag을 0.15로 → PM 신호 뒤 0.25로 → 끝나면 0으로 (3) (선택) 채굴 중에 다른 창을 한 번 클릭했다가 돌아오기. 한국어 Studio의 정확한 메뉴 이름은 확인하지 못했습니다. PM이 화면을 같이 보며 찾습니다.
- [교차 감사] [11-23 게시 전, 에이전트가 Studio를 쓰지 않을 때] 설정 세 가지를 눈으로 확인해 주세요: (1) 탐색기에서 ServerScriptService를 고르고 속성 창의 LoadStringEnabled가 꺼져 있는지 (2) 파일 > 체험 설정 > 보안에서 서드파티 텔레포트 허용이 꺼져 있는지 (3) 복사 허용이 꺼져 있는지(위치는 아직 못 찾았습니다. 크리에이터 허브의 플레이스 설정 쪽으로 보입니다). 본 날짜를 PM에게 알려 주시면 PM이 security 레포에 적습니다.
- [교차 감사] [11-23 T18M 1] PM이 게시 전 점검(G-28)과 저장을 끝냈다고 알리면 Studio에서 비공개로 게시해 주세요(공개 범위는 비공개 그대로). 게시가 끝나야 웨이브 5 편집을 시작합니다.
- [교차 감사] [11-23 T18M 2] PC로 게시본에 들어가 개발자 콘솔(F9)의 서버 로그에서 `[SMT][Boot]` 줄을 찾아 mode=Live, env=Test, round=0, enforce=revert, qa=absent, testlog=on인지 보고 ver 뒤의 숫자를 PM에게 알려 주세요.
- [교차 감사] [11-23 T18M 3] 실폰으로 10분(가능하면 저사양 안드로이드와 iPhone, 최소 1대): 채굴 버튼 홀드, 점프 버튼·채팅과 겹침, 이동 스틱과 목표 카드 단추 겹침, 한글 글꼴, 앱 실행부터 조작할 수 있을 때까지의 시간, 판매·상점 버튼, 곡괭이 크기와 손잡이 방향, 설정 패널 스크롤 막대, 영어로 바꿨을 때 문구, 효과음, 광장 시야의 fps. 숨은 상자 네 곳은 보이기만 하고 아직 열리지 않습니다(결함이 아닙니다).
- [교차 감사] [11-23 T18M 4] 나갔다가 다시 들어와 코인과 목표 단계가 이어지는지 봐 주세요. 그 뒤 PM이 TestLog 기록을 읽습니다.
- [교차 감사] [11-23 T18M 5] 크리에이터 허브 분석의 오류 보고서에 이 게시본의 오류가 보이는지 확인해 주세요. 마지막으로 게임에 들어가 있는 채로 크리에이터 허브에서 서버를 종료하고, 다시 들어가 코인과 단계가 남아 있는지 봐 주세요.
- [교차 감사] [계속] 테스터 5명 모집(이 게임을 처음 하는 계정, 폰 4명 이상, 동의 받기). 날짜가 6일 넘게 밀렸으니 이미 말해 둔 사람이 있으면 새 날짜를 알려 주세요.

## 6. 나중으로 넘기는 것

- [개발(서버)] 2주 차: VT11-1(BagService.valueOfCounts의 내림 오차: 합계 math.floor(base * mult + 1e-9), 줄 coins math.floor(n * ore.value * mult + 1e-9)), T13-V6(SellService.multiplier의 곱 상한: 훅 하나는 MULT_MAX 10을 넘으면 1로 보는데 곱이 넘을 때 1로 볼지 10으로 자를지 정한다). 1주 차는 배율 훅이 0개라 지금 코드를 봐도 같이 고칠 이유가 없다(W3-79 그대로).
- [개발(서버)] T18 결과를 본 뒤: Q-12(ToolService._makeTool 196줄 CanBeDropped 대입을 pcall로. 오류 줄이 보고될 때만), T13-V7(ToolService.checkPlayer. 복제 확인 때만). 둘은 promptAdditions '고치기 묶음'에 조건과 함께 적었다.
- [개발(서버)] 그대로 둔다(지금 코드를 봐도 4a에 같이 넣을 이유가 없다): V12-04(가짜 막타 + 가방에 안 들어가는 수령자는 타격 취소. 승인된 동작), 틈 4(QA fillBag·setTier가 notify를 안 부르는 것. 부르게 하면 fill_bag 보상 5코인이 저절로 들어와 K3의 코인 기대값이 섞인다), Q-10(TutorialService.Start의 경고만 남기는 처리).
- [개발(서버)] 다음에 Core.Log를 고칠 때: sessionMetrics() 쌍둥이(fixes의 VT14-3b, 문제 S5). Core.Analytics의 debugLog(script.Parent.Log 인덱싱)도 같은 모양이다(라이브 영향 없음).
- [개발(서버)] T19: 4a 뒤 서명 재측정과 RT-57 v1.2로 서버 스크립트 5개를 다시 돌린다(v1.2가 나온 뒤). K9-11의 Debug 거절은 Edit 사례를 계속 인용한다.
- [개발(서버)] 고치지 않기로 한 것: MiningService.qaForceHit 서비스 함수 안의 userId 검사. 그 함수는 QA 명령만 부르므로(qaCall 규칙) 명령 쪽 검사로 충분하고, 서비스 쪽에 넣으면 이음매로 임의 id를 쓰는 사본 점검이 깨질 수 있다.
- [개발(클라이언트)] VT17-3b: 패드 첫 선택을 '다음!' 카드로(K4-09 결과를 보고, T19 또는 2주 차).
- [개발(클라이언트)] C-OBS2: PC·패드 가판 앞 '[B]/[Y] 상점' 힌트. T18 기록 뒤 PM이 정한다. 안 하면 2주 차에 집 상점이 생길 때 같이 본다.
- [개발(클라이언트)] 관찰 1 카메라 가림의 맵 수정: T18 기록을 받아 웨이브 4 디자인 고치기. 코드·Studio 설정으로 푸는 안(DevCameraOcclusionMode, 줌 상한)은 T19 이후에 PM이 따로 정한다.
- [개발(클라이언트)] VT17-8(새 단계 Bump, 구매 대기 점 애니메이션)과 D1 (6) PC 호버 확대 1.04: 새 연출이라 승인 기준 밖이므로 2주 차.
- [개발(클라이언트)] UI 스펙 5.9 '모달 전환 = 페이드 0.1초'의 패널 페이드(CanvasGroup 필요): 2주 차. 4a는 딤 페이드만 한다.
- [개발(클라이언트)] 패드 A 점프 Sink: K4-09 결과에 따라 고치기 묶음, 아니면 T19.
- [개발(클라이언트)] F2 맞춤 창 가장자리에서 남는 두 번(왕복 0.25초 ± 지터에서 약 24%, 시뮬): 실폰 TestLog의 왕복 지연 분포를 본 뒤 T19에서 정한다(창을 넓히는 것은 Config·계획 변경).
- [개발(클라이언트)] N2와 별개의 인셋 보정(`worldToLayer`·`GuideController.step`): K7-07 결과에 따라 고치기 묶음.
- [개발(T18 절차)] T18M(실폰): K7-13 목록(점프 버튼·이동 스틱과 목표 카드 Chevron·ActionChip 히트 영역 겹침, 한글 폴백 폰트, 설정 패널 스크롤 막대, 로딩 시간, 영어 문구 길이, 효과음 실기), 에뮬레이터에서 터치 입력이 안 되어 BLOCKED로 남은 항목, testLogDump의 닫힌 뒤 칸(nodeStats·session·sec)을 G-30 DataStore 키에서, MOVE_DEFERRED·MOVE_REACH 숫자, '상자는 아직 열리지 않는다' 안내.
- [개발(T18 절차)] T19: G-25 2인 시험(K9-12 T13-V7 남의 Backpack으로 Tool 옮기기, K2-05 실제 2인), 모사 회차가 BLOCKED였으면 다시, 14단계 표 전환·카드, 허용 목록 disabled=0·World_* UNLISTED 0, 비대칭 Lv의 실제 WalkSpeed(Z3 뒤), G-29 중복 저장, G-22·G-23·G-26(30분), 지연 3.5초 구매 시험(선택), fillBag·setTier 뒤 questEvent 규칙을 T19 절차에도 적기(W3-81).
- [개발(T18 절차)] T20: C-18 핸들러 오류 로그 한도(Q-06 기본값, 필요하면 QA 명령 handlerProbe를 그때 더한다), RT-60·61 다인 사례, Debug 출처의 비 Studio 거절(라이브 게시본), V-106 고친 사례(남은 1.1kg·1.2kg).
- [개발(T18 절차)] 2주 차: valueOfCounts의 내림 오차(VT11-1)와 배율 훅 곱의 상한(T13-V6)을 배율 훅을 넣을 때 고친다. 목표 14단계 패키지를 넣을 때 Strings.Pkg_ObjectiveLadder가 같이 있어야 BootCheck ObjectiveText가 통과한다(W3-79).
- [개발(T18 절차)] T18M 앞 CEO 설정(G-28): ServerScriptService.LoadStringEnabled 끔, 서드파티 텔레포트 불허, 복사 허용 끔(HANDOFF의 Q13 남은 것).
- [디자인] [2주 차 맵 키트 손볼 때] 99_validate에 '상자·바위와 Cliffs.Faces 분리축 겹침 0' 행(15축)과 'Gate 타워 층 사이 ≤ 점프 실측이면 경고' 행 검토.
- [디자인] [T19] K8-01 점프 실측이 8.8이 아니면 JUMP_RISE 8.8을 쓰는 곳을 다시 계산한다: 99_validate 키오스크 행, 30_plaza 벽 높이 13.2, 레벨 디자인 2.3.2, Z5b 디딤돌 간격 ≤ 3.
- [디자인] [고치기 묶음 또는 T19] 가판 앞 카메라 맵 수정(questions)과 PC `[B] 상점` 키 안내, P9 배율 상한.
- [디자인] [T18M] 폰 자동 점프로 게이트 탑 오르기, 가판 앞 카메라, SpireBack 화면.
- [디자인] [Z5a 뒤 T19] 상자 프롬프트(상자 바닥 + 3.4)와 서는 자리 4.5칸에서의 거리 5.6(< promptDistance 8), 카메라. SpireBack 상자 뒷면(-319.2)이 PlaceZone Spire(중심 (0, 10, -304) 30×30, 남쪽 끝 z -319)의 끝에 걸리는 것이 Z4 판정에 영향 없는지.
- [디자인] [다음에 그 파일을 고칠 때] 40_landmarks.luau 102줄 낡은 주석('상자 SpireBack (0, -314) 반경 10을 비우려고'), Q-16 바꿔 끼우기 퍼뜨리기(동시에 읽는 작업이 있을 때만).
- [정보보안] T19: G-25 2인 Test 회차에 RT-60b·61b(남의 Backpack·Character로 Tool 옮기기) 한 번. 허용 목록 Package 구간 비교와 Z5a 뒤 disabled=0. 속성 이름이 Names.Attr 안인지 대조하는 단계를 스니펫에 더한다(사전 검토 5.3).
- [정보보안] T18 뒤: ProximityPrompts 하위 덤프로 허용 목록 [Engine] 주석의 ENGINE 기준값을 적는다(적대 시험 Play에서 promptProbe로). World_FloatText 풀 이름과 World_* 구조가 코드 읽기와 같은지 덤프로 확인한다.
- [정보보안] T20: Debug 출처의 비 Studio 거절을 라이브 게시본에서(K9-11). RT-60b·61b 정식 판정. V-106·V-108의 고친 사례(남은 1.0·1.1·1.2kg). 핸들러 오류 로그 한도(C-18, Q-06). 사전 레드팀 슬롯은 두지 않는다(W3-64).
- [정보보안] T20: RT-57 정적 점검(RT-04·45·47·57)을 v1.2 전체 규칙으로 다시 돌린다. 값 흐름 점검(공통-2 (d)(e): 리모트 인자가 require·Clone 대상이나 신호·로그 문자열에 쓰이는지)은 코드 리뷰로 본다.
- [정보보안] T18M: 실폰에서 MOVE_DEFERRED·MOVE_REACH 건수와 정체 원인, 게시본 Enforce.MODE 확인(변경 안 함).
- [정보보안] 2주 차: RT-57에 .Position =·AssemblyLinearVelocity =·ApplyImpulse로 캐릭터를 움직이는 길과 tablesPlayWrite의 호출형 쓰기(table.insert·rawset)·여러 줄 별칭 규칙 후보. BootCheck·TestLog의 isStudio() 이음매를 웨이브 1 정리 때 조인다. 배율 훅 곱의 상한(T13-V6)과 valueOfCounts 내림 오차(VT11-1)는 훅을 넣을 때.
- [교차 감사] T19: G-16의 네트워크 모사 회차(T18에서 BLOCKED면), 2인 항목(K2-05의 2인, K9-12를 G-25 2인 테스트에 한 줄로), 비대칭 Lv의 실제 WalkSpeed, 14단계 표 전환, 허용 목록 `disabled=0` 재확인, `_Dev`를 못 썼으면 K5-11·G-18·Q-18
- [교차 감사] T20: C-18 핸들러 오류 로그 한도의 실제 연결(실제 HANDLER_ERROR가 날 때), RT-60·61 다인 사례, `Debug` 출처의 비 Studio 거절
- [교차 감사] T18M 뒤: iPad 겹침(T10 이월 C-49), 실폰에서 본 문제의 담당 정하기
- [교차 감사] 디자인 문서 전용 작업(Studio를 쓰지 않는다. T18과 같은 시간이나 웨이브 5 때): Z5 부록을 레벨 디자인 본문 6.3으로 합치기, UI 스펙 낡은 문장 일곱 곳(6.4, 5.10.3, 5.6.1, 2.3, 3.7, 5.8.3, 8.7), 레벨 디자인 753줄
- [교차 감사] 2주 차: 일정이 밀리면 Z4, 그다음 Z2. `valueOfCounts` 내림 오차(VT11-1)와 배율 훅 곱의 상한(T13-V6), W2-39 보기 문제 다섯
- [교차 감사] PM이 계획에 웨이브 4 기록(14.8)을 쓸 때 고칠 문장: 7장 표 웨이브 4 행(1065줄), 부록 A-T18(2093줄), 작업 JSON T18 brief, 4.9 명령 표(인자는 표), 부록 A-Z5b(2161줄)와 14.7의 `SpireBack` 좌표, W3-73~W3-81 요약 행, 8.1 날짜
- [교차 감사] CEO에게 다시 물을 것: Q21(4주 차 공개 유지). 15분 테스트가 처음 계획(11-18)보다 9~10일 늦어져 출시 빌드 기간이 더 줄었다
- [교차 감사] 시간을 버는 안: 11-22에 T18이 도는 동안 웨이브 5 사전 점검(문서와 미러만 읽는다. Studio를 쓰지 않는다)을 같이 돌린다

## 7. 사전 점검의 질문과 PM 판정

| 누가 | 대상 | 질문 | 기본값 | PM 판정 |
|---|---|---|---|---|
| 개발(서버) | 4a | 시험 이음매 셋(NodeService._resolveStudio, MiningService._resolveStudio, NodeService._spawnAll)을 4a에서 더해도 되는가? 이름이 _로 시작하는 시험 전용이고 공개 함수의 이름·인자·반환, 리모트, 속성, 새 스크립트는 그대로다. 없으면 틈 2의 조이기와 V12-03의 로그 줄을 Edit에서 시험할 수 없다. | 더한다. 4a 프롬프트에 '_ 접두사 이음매 셋만 더하고 그 밖의 줄은 한 글자도 바꾸지 않는다'를 적는다. | 더한다(W4-06). |
| 개발(서버) | 4a | VT14-3(웨이브 1 공유 파일 Core.Log)의 PM 승인 범위는 testLog() 한 군데뿐인가, 바로 아래 같은 모양의 sessionMetrics()도 같이인가? | testLog() 한 군데만(W3-79 문장 그대로). sessionMetrics() 쌍둥이는 carryLater. | 기본값대로(W4-09). |
| 개발(서버) | 4a | 정보보안팀이 RT-57 v1.2에 넣을 'Studio 판정 이음매는 조이기 전용' 확인의 모양을 4a 전에 이 서버 코드와 맞출까? | 맞춘다. 규칙은 '이음매 값(_deps.isStudio)이 == false 비교와 함수 호출로만 쓰이고 return되지 않는다'를 보게 한다. 규칙이 4a 뒤에 나오면 고친 서버 스크립트 5개에 그때 돌린다. | 맞췄다. 모양은 W4-07이다. |
| 개발(서버) | T18 | ID 상한 시험(K2-13)을 어느 Play에 두는가? 이 시험은 nextId를 줄일 수 없고 세 번째 리스폰부터 새 노드가 안 생겨 뒤 시험이 어긋난다. | 적대 시험 Play(4.3: 정직한 15분과 섞지 않는다)의 맨 끝에 둔다. 끝나면 Stop한다. | 기본값대로. |
| 개발(클라이언트) | 4a | 12행을 모두 4a에 넣을까요? | 예, 모두 넣는다(W3-73 기본값. P10은 필수). 이유: 공개 계약·서버·속성·문구 키 변경 0, 새 인스턴스 1개(N1), 파일 8개, 약 170줄. 시간이 모자라면 먼저 뺄 것은 보기 차이뿐인 N1과 VT17-7이다. | 기본값대로. |
| 개발(클라이언트) | 4a | 시험용 이음매(이름이 `_`로 시작)를 더해도 되나요? | 예. ActionController `_E`·`_renderHints`, HudController `_fallbackOrigin`(순수 함수) 세 줄. 결정 문서 2.3의 13이 정한 시험 방식이고 2.4 표의 공개 함수는 그대로다. 안 되면 N1·N2는 T18 확인만으로 닫는다. | 예(W4-06). |
| 개발(클라이언트) | T18 | 관찰 1(가판 앞 카메라 가림)을 코드로 고칠까요? | 아니오. 코드로 고치려면 카메라 전체 설정(예: DevCameraOcclusionMode, 줌 상한)을 바꿔야 해서 존 전체에 영향이 있는 새 기능이다(T18 '새 기능 금지'에서 벗어난다). T18은 기록만 하고 맵 쪽은 디자인 고치기로 넘긴다. 코드·Studio 설정 안은 T19 이후. | 기본값대로. |
| 개발(클라이언트) | T18 | 관찰 2(PC 가판 앞에서 B를 알리는 안내)를 4a에 넣을까요? | 아니오. T18은 가판 앞에서 헷갈리는지만 적는다(K2-02 판단 자료). 필요하다고 정하면 고치기 묶음에서 fixes C-OBS2(KeyHint에 PC '[B] 상점'·패드 '[Y] 상점', 기존 문구 `key.shop`·`hud.shop` 재사용, 새 문구 0, 첫 스윙 힌트 intro 뒤 순서)를 넣는다. 새 표시라서 PM이 '통합 결함'으로 승인할 때만. 디자인 쪽 안: 가판 간판에 B 키캡 그림(월드 간판 문구 추가). | 기본값대로. |
| 개발(클라이언트) | 고치기 묶음 | 패드로 상점을 열 때 첫 선택을 '다음!' 카드로 할까요? | 이번에는 아니오(첫 보이는 카드). ShopController가 `applyOpen` 끝에서 패드 모드일 때 `GuiService.SelectedObject`를 강조 카드로 직접 정하면 새 공개 함수 없이 된다(fixes VT17-3b, later). T18 K4-09 결과를 보고 정한다. | 기본값대로. |
| 개발(클라이언트) | 4a | F2 맞춤 창 `Play.Feel.matchWindowMs`(250)를 늘릴까요? | 아니오. 시뮬에서 창을 0.35초로 늘려도 가장자리(왕복 0.35초 근처)만 옮겨 갈 뿐이고, Config·계획 4장 값 변경이 필요하다. | 기본값대로. |
| 개발(클라이언트) | T18 | K4-09에서 입력 도구의 `ButtonY`가 입력 방식을 Gamepad로 바꾸지 않으면 어떻게 하나요? | BLOCKED로 적고 T18M(CEO의 실제 패드) 또는 T19로 넘긴다. 도구로 되는지는 모른다(T18이 처음 시도한다). | 기본값대로. |
| 개발(T18 절차) | T18 | T18을 한 에이전트가 처음부터 끝까지(약 10시간) 돌릴까, 나눌까? 나눈다면 어디서 끊나? 에이전트는 CEO와 직접 말하지 못하므로 CEO 몫 앞에서도 끊어야 한다. | 1부 R0~회차8(CEO 없이 약 6.8시간)과 2부 회차9~13(약 3.4시간)으로 자른다. 1부가 길어 보이면 회차3(정직한 15분 1회차) 뒤에서 한 번 더(1a R0~회차3 약 3.2시간, 1b 회차4~8 약 3.6시간). 2부는 CEO 몫 앞마다 끊는다: 2a 회차9 844x390, 2b 회차9 640x360, 2c 회차10(CEO가 모사 켠 뒤), 2d 회차11(판정에 따라 CEO가 모사 끈 뒤. ①이면 켠 채), 2e 회차12·13(PM의 DEV 스위치 뒤). PM이 CEO에게 요청하고 확인한 뒤 다음 에이전트를 시작한다. 부 사이에는 Studio를 저장하지 않고 각 부는 R0의 서명·Edit 상태 점검을 먼저 한다. | 묶음으로 나눈다(W4-16, 3장의 묶음 표). |
| 개발(T18 절차) | 4a | DEV_STORE_ALLOWED를 언제 true로 바꾸나? | 4a에서(D01). Mock이 기본이라 부팅 요약은 불변이다. 못 바꾸면 회차12(G-18·K5-11·K2-10 둘째 회차·G-29·K9-06 Sessions)를 BLOCKED로 적고 T19로 넘긴다. | 기본값대로. |
| 개발(T18 절차) | T18 | Q-06 C-18 핸들러 오류 로그 한도를 어떻게 하나? | T20으로 이월한다. T18은 정직한 플레이에서 HANDLER_ERROR 0만 본다(D15: 사본 문제와 Remotes.on 중복 거절로 만들 방법이 없다). 꼭 T18에서 보려면 4a에서 PM 승인으로 QA 명령 handlerProbe(Studio 전용, 가짜 RemoteEvent에 RemoteGuard.bindEvent로 던지는 핸들러를 걸고 RemoteGuard._bound를 불러 [SEC] 줄과 totals를 보는 약 20줄)를 더한다. 이때 계획 4.9 표를 같이 고쳐야 한다. | 기본값대로. |
| 개발(T18 절차) | T18 | Q-07 화면 찍을 때 Loading을 잠깐 끄는 규칙을 그대로 두나? | 아니오. PlayerGui.Loading을 손으로 켜거나 끄지 않는다(이제 MiningInput·ModalManager가 Enabled를 읽어 채굴을 억제하므로 true로 되돌리면 억제가 안 풀린다). 스스로 닫힌 뒤에 찍고 로딩 화면 자체(K1-09)만 회차8에서 그대로 찍는다. | 기본값대로. |
| 개발(T18 절차) | T18 | Q-12 tool.CanBeDropped = false를 pcall로 안 감쌌는데 오류가 나나? | 관찰만 한다(회차4 K4-04). CanBeDropped는 Tool의 일반 쓰기 속성이고 ToolService가 복제본마다 늘 쓰며 첫 Play(약 21분)에 오류가 없었다. 출력에 그 줄의 오류가 있으면 고치기 묶음에서 pcall로 감싼다. | 기본값대로. |
| 개발(T18 절차) | T18 | Q-13 서버 거절 뒤 조용한 1초 동안 ActionController가 채굴 중처럼 보이는 표시를 하나? | 회차2(P2-2)에서 Client 0.1초 표본기(ActionButton의 Ring Visible·Face.Label 글자·아이콘)를 2~3초 기록하고 회차6에서 화면 2장을 찍어 값만 보고한다. 지역 상수 판단은 PM이 T18 뒤 정한다(W3-75). | 기본값대로. |
| 개발(T18 절차) | T18 | Q-18 OneHitCount가 2인 계정을 어떻게 만드나? | 회차12 D1에서 한 방을 정확히 2번 만들어(Stats.OneHits = 2) 저장하고 Stop → D2 접속에서 시험한다. Mock에서는 못 만든다(QA에 Stats 쓰기 명령이 없고 execute_luau는 다른 사본이다). Dev가 안 켜지면 BLOCKED로 두고 T19로 넘긴다. | 기본값대로. |
| 개발(T18 절차) | T18 | 네트워크 모사를 CEO가 못 켜 주면 2회차는? | freeze+jump로 T18에서 한다(에이전트 혼자 가능). 모사 회차는 BLOCKED로 적고 T19에서 다시 시도한다. 승인 기준 2의 '모사 회차가 BLOCKED면 T19' 문장은 모사 회차에만 걸린다고 읽는다. | PM이 켠다(W4-04, W4-17). 모사가 서버 위치를 늦추지 않으면 freeze+jump로 한다. |
| 개발(T18 절차) | T18 | 모사의 지터는? | 계획에 지터 설정 이름이 없다. 0.25초 한 값, 지터 없음으로 하고 한계를 보고에 적는다. 5분마다 0.2·0.3으로 바꾸는 안은 CEO 협조가 늘어 쓰지 않는다. | 기본값대로. |
| 개발(T18 절차) | T18 | G-04의 20초를 봇 지연과 어떻게 가르나? | D07대로: 장치 점검은 PASS/FAIL, 20초는 firstSwingS <= 20이면 PASS, 넘으면 봇 지연을 적어 PM이 본다. | 기본값대로. |
| 개발(T18 절차) | T18 | G-19a와 서버 프레임 기준은? | Zone1 / Nodes / 나머지로 나눠 합 <= 2,300(D02). dtP95는 창 포커스가 있을 때 25ms 이하로 판정하고 30ms를 넘으면 창 포커스를 의심한다(제안값). | 기본값대로. |
| 개발(T18 절차) | T18 | 회차13(QA 제거 부팅 8분)을 넣을까? | 넣는다. 웨이브 3이 QA 명령 모듈 4개와 서비스의 qa* 함수를 더했으니 T18M의 G-28 점검 전에 QA 없이 14개 서비스가 부팅하는지 보는 값싼 확인이다. | 기본값대로. |
| 개발(T18 절차) | T18 | 정직한 15분의 SELL_RANGE 기대값(Q-01)과 허용 목록 UNLISTED(Q-02)는? | SELL_RANGE는 0을 기대하고 1~2건이면 원인을 적어 PM이 판정한다. 허용 목록은 World_* 다섯 종 UNLISTED와 Secrets 아래 DISABLED 69개만 예상값이고 ClientFx 파트·Pop·toolanim·Tool 자손은 나오는 대로 적고 FAIL로 세지 않는다. | `SELL_RANGE`는 기본값대로. 허용 목록은 v0.4 기준(`unlisted=0`)이다(W4-19, 정보보안 T18-C05). |
| 개발(T18 절차) | T18 | K9-12와 실제 2인 시험은 어디서 하나? | T19의 G-25 2인 시험(CEO가 '클라이언트 및 서버'를 시작)에서 한다. T18은 BLOCKED로 적는다. K2-05는 회차5에서 가짜 기여자(forceHit userId -101)로 클라이언트 반응을 대신 본다. | 기본값대로. |
| 개발(T18 절차) | T18 | T18이 결함을 찾으면 그 자리에서 고치나? (계획 A-T18은 '통합 결함 최소 수정'을 허용한다) | 아니오. 이 워크플로는 4a → T18 → 고치기 묶음이라 T18은 Studio를 고치지 않는다. Play 중 바꾼 Source는 Stop하면 사라지고 정직한 15분이 무효가 된다. 결함은 원인·담당·계획으로 보고하고, 부팅이 안 돼 계속할 수 없을 때만 멈추고 PM에게 알린다. | 기본값대로. |
| 개발(T18 절차) | T18 | G-18 '중복 저장 0'은? | 판정하지 않는다(로그가 없다, D12). 자동 저장 60초만 본다. 중복 저장은 T19 G-29(종료 보존)로 넘긴다. | 기본값대로. |
| 디자인 | 4a | Q-04 SpireBack을 옮기는 때와 옮긴 뒤의 값은? | 4a(T18 앞)에서 옮긴다. 상자 (-2.5, -318), 가림 바위 Rock1 (-7.0, -314.5). 통과 값은 분리축 간격 1.38·길 13.24·노드 38.8·소품 8.51이다. 여유를 더 원하면 (-3.5, -318)(간격 2.37, 길 13.46, 노드 38.2, 소품 8.62, 광장 판 밖 모서리 1.06)로 바꿔도 모든 기준을 넘는다. | 기본값대로. |
| 디자인 | 4a | Q-08 Z5 부록을 레벨 디자인 본문에 합치는 쪽과 분량은? | 디자인팀이 4a 디자인 작업에서 한다(W3-78이 나중 결정). 요약 합치기: 본문 6.3 키트 표에 45_secrets 행 1, 상자 네 곳 표와 규칙 약 20줄, 2.8 태그 표에 Cache 행 1, 변경 기록 v0.2.6 행 1(합쳐 약 25줄). 부록 파일은 남겨 상자 모양·턱·디딤돌·거리의 원본으로 둔다(계획·작업 JSON·결정·이월·README·99_validate 주석 등 9곳이 파일 이름을 가리킨다). 전부 옮기면 +60줄이고 그 9곳을 고쳐야 한다. | 기본값대로. |
| 디자인 | 4a | 4a 디자인 작업(FD) rows를 늘리는가? | 늘린다: 'W3-78 합치기'(위)와 '낡은 UI 스펙 문장 7곳'. 7곳은 우선순위를 낮춰 4a 시간 안에 안 끝나면 T19 전으로 미룬다. | 늘리되 문서 일은 DOC 작업으로 뗀다(W4-12). |
| 디자인 | 4a | 99_validate에 '상자·바위와 절벽 면 장식 겹침 0' 행을 4a에서 더하는가? | 더하지 않는다(기대 PASS 53 유지, 서명 변경 최소). 4a 검수 에이전트가 분리축으로 직접 잰다. 2주 차에 맵 키트를 손볼 때 행으로 더한다(carryLater). | 기본값대로. |
| 디자인 | T18 | Q-05 상점 Fit 기대값의 기준은? | 캔버스 dp 기준이다(식과 근거는 DP-08). T18은 캔버스 dp와 Fit을 같이 읽어 식과 대조하고, 기기별 기대는 844×390 → 0.99062, 640×360 → 1, 680×320 → 0.95다. | 기본값대로. |
| 디자인 | T18 | Q-15 버튼 '크게' + 680×320에서 TouchHint가 상태 블록과 2dp 겹치는 것은? | 받아들인다. 일시 요소(첫 스윙 전 한 번 10초, 세션당 3번)이고 입력을 안 받는다(Active false). T18 K7-01이 설계 캔버스 5개와 640×360 '크게'에서 겹침 0을 확인하는 것으로 갈음한다. | 기본값대로. |
| 디자인 | 고치기 묶음 | Q-16 30_plaza의 '새 폴더를 다 만든 뒤 양보 없이 바꿔 끼우기'를 다른 키트에도 퍼뜨리는가? | 퍼뜨리지 않는다. 4a·고치기 묶음은 Edit만이고 그 폴더를 읽는 다른 에이전트가 없다. 다음에 그 키트를 고칠 때 같은 시간에 읽는 작업이 있으면 그 키트만 같은 방식으로(작은 수정) 바꾼다. | 기본값대로. |
| 디자인 | 고치기 묶음 | VDZ-1 게이트 탑 막기는 언제 하는가? (Q-17 S 정의 승인 포함) | W3-75대로 T18 결과 뒤 고치기 묶음에서 한다. K8-02에서 올라서면 7.0 × 28.2 × 7.0 BarrierOnly 상자 하나를 Gate 안에 더한다(fixes FD-VDZ-1). 못 오르면 S 정의를 승인하고 닫는다(Q-17). 4a에는 넣지 않는다(K8-02를 시험할 수 있어야 하고, 안 오르면 일이 없다). | 기본값대로. |
| 디자인 | 고치기 묶음 | 가판 앞 카메라 가림은 맵을 고치는가? | 지금은 안 고친다. T18이 원인을 가린 뒤 정한다. (가) 원인이 타워 Shaft1·2 → 그대로 둔다(벽에서 카메라가 당겨지는 것은 정상). (나) 원인이 가판 처마·앞 처마천 → 처마 6장(밑면 6.55~7.9)과 앞 처마천(y 6.25~7.15)을 없애거나 줄인다(30_plaza TempPhase1 재실행, TempPhase1 해시 5930bf4c/116이 바뀐다). (다) 키퍼 몸 안에 서서 생기는 것 → 가판 앞면에 BarrierOnly 1개(중심 (10.2, 5.7, -38), 0.4 × 10 × 8.4)를 더해 못 들어가게 한다. | 기본값대로. |
| 디자인 | 고치기 묶음 | P9 폰 'UI 크기 크게' 겹침(W3-75, 디자인팀과 정한다)은? | 터치에서 배율에 상한을 둔다: s = min(s × userScale, 안전 영역 폭 ÷ 680, 안전 영역 높이 ÷ 320)(UIScaler.compute 한 줄). 설계 최소 캔버스 680×320이 불변이라 겹침이 아예 안 생긴다. 844×390에서 '크게'는 약 1.04배로 줄어드는 대가가 있다. T18 K7-03 화면을 본 뒤 확정한다. | 기본값대로. |
| 정보보안 | T18 | Q-01: 정직한 15분의 SELL_RANGE 기대값이 ≤ 2인가 0인가(계획 G-16·결정 문서 5.9는 ≤ 2, T13 보고·완결성 점검은 0)? | 기대 0, 판정 상한 ≤ 2(원인 기록, 3 이상은 FAIL). 네트워크 모사나 freeze+jump 회차에서는 걷는 중이 아니라 상인 앞에 멈춘 뒤 판매를 누른다(서버가 보는 위치가 늦으면 정직한 판매도 사거리 밖으로 보일 수 있다). | 기본값대로. |
| 정보보안 | T18 | Q-02: 허용 목록 비교에서 ClientFx 파트·toolanim·Pop·Pickaxe 자손과 World_*의 기대값은? | ClientFx 파트·toolanim·Pop·Pickaxe 자손은 어느 판에서도 UNLISTED로 나올 수 없다(기존 줄이 덮음). World_*는 v0.3.2에서만 UNLISTED이고 v0.4에서는 0이다. T18 프롬프트는 v0.4 기준(unlisted=0 disabled=69 forbidden=0 missing=0 studioOnly=1 studioEngine=36)으로 쓴다. 비교는 새 Play 직후와 첫 판매·안내 뒤 두 번 한다. | 기본값대로. |
| 정보보안 | T18 | Q-03: 남의 Backpack으로 Tool을 옮기는 것(T13-V7, K9-12)을 누가 언제 보나? | T18(1인 Play)은 BLOCKED로 적는다. T19의 G-25 2인 Test(CEO가 어차피 켜는 날)에 RT-60b·61b를 한 번 붙이고 정식 판정은 T20. 복제가 확인되면 PM이 ToolService.checkPlayer(받은 쪽을 이탈로 봄)를 다시 정한다(W3-75). | 기본값대로. |
| 정보보안 | T20 | Q-06: 핸들러 오류 로그 한도(T10 C-18)를 T18에서 만드는 방법은? | T18에서 하지 않고 T20으로 넘긴다(Play의 execute_luau는 게임과 다른 사본을 require하고 새 QA 명령은 금지다). T20이 QA injectProfile(RT-101)로 핸들러가 던지게 만들 수 있으면 [SEC] 한 줄·HANDLER_ERROR 카운트를 보고, 못 만들면 T02의 Edit 순수 함수 사례로 갈음하고 BLOCKED 한 줄. | 기본값대로. |
| 정보보안 | 4a | Q-A: RT-57 v1.2를 Studio에서 언제 확정하나? | 4a 시작 전에 PM이 한 번 돌린다(5장+6장 코드 한 호출, 약 53KB. 길어서 실패하면 6장 사례 표를 반으로 나눠 두 번). 통과 전에는 4a 에이전트가 v1.1 + 줄 검색을 쓴다. | 4a 워크플로의 SCAN 에이전트가 확정한다(W4-13). |
| 정보보안 | 4a | Q-B: BootCheck·TestLog의 isStudio() 이음매(웨이브 1 공유 파일)를 4a에서 고치나? | 고치지 않고 목록으로 받는다. 2주 차 웨이브 1 정리 때 조인다. | 기본값대로. |
| 정보보안 | T18 | Q-C: sec.score 최대 ≤ 10을 어떻게 읽나? | Stop 직전과 약 60초마다 state.sec.score를 읽고, state.sec.signals × 가중치 합이 10 이하이면 통과, 넘으면 [SEC] 줄의 점수 칸 최댓값으로 판정한다. 서버에 최대값 기록을 새로 만들지 않는다. | 기본값대로. |
| 정보보안 | T18 | Q-D: freeze+jump 회차의 판정 기준을 정체당(≤ 2)과 합계(≤ 4) 중 무엇으로 하나? | 합계 ≤ 4(G-16·RT-66)로 판정하고 정체별 값은 원인 기록에 쓴다. 3.0초 정체에서 소프트가 2건을 넘으면 원인을 적어 PM이 판정한다. | 기본값대로. |
| 교차 감사 | Q-01 | 정직한 15분의 `SELL_RANGE` 기대값(결정 문서 5.9는 2 이하, T13과 완결성 점검은 0) | 기대값은 0, 합격선은 계획 G-16 그대로 2 이하로 둔다. 1~2건이면 그 줄의 거리(d=)와 회차(지연 유무)를 적어 PM이 판정하고, 지연 없는 회차에서 1건이라도 나오면 결함 후보(dev)로 올린다. 이유: 클라이언트는 상인 12스터드 안에서만 Sell을 보내고(ActionController 166줄) 서버 한도는 3D 15(SELL_SLACK 3)라 지연이 없으면 구조상 0이다. 지연 모사 회차에서는 0.3초에 약 4.9스터드를 걷기 때문에 멀어지며 누르면 1~2건이 날 수 있다. 신호 가중치가 3이라 2건이어도 점수 10 안이다. | 기본값대로. |
| 교차 감사 | Q-02 | 허용 목록 비교에서 `ClientFx` 파트·`toolanim`·`Pop`·`Pickaxe` 자손의 기대값 | T18은 정보보안팀이 이번 사전 점검에서 고친 판으로 비교한다(PM이 security 커밋과 판 번호를 프롬프트에 적는다). 그 판에 `World_*` 줄이 들어갔으면 기대값은 `unlisted=0`, `missing=0`, DISABLED는 `Secrets` 아래 69개뿐이다. 안 들어갔으면 UNLISTED는 `World_*` 다섯 종만 예상값이다. `ClientFx` 파트·`toolanim`·`Pop`·장착한 Pickaxe의 자손이 UNLISTED로 나오면 FAIL로 세지 않고 줄을 그대로 적어 정보보안팀에 넘긴다(T19 전에 확정). 이유: 이월 문서의 기대값은 '줄을 더하기 전' 기준인데 줄 추가가 T18 앞으로 당겨졌다. v0.3.2에는 `Workspace.ClientFx.**`는 있고 `Workspace.LocalPlayer.Pickaxe`는 Tool 한 줄뿐이라 장착 중의 자손이 어떻게 나올지는 덤프로만 알 수 있다. 내가 볼 때 허용 목록은 아직 v0.3.2였다. | 허용 목록 v0.4(security `bf61ef5`)로 비교한다. 기대는 `unlisted=0 disabled=69 forbidden=0 missing=0 studioOnly=1 studioEngine=36`. |
| 교차 감사 | Q-03 | 남의 Backpack으로 Tool을 옮기는 것(T13-V7, K9-12)을 누가 언제 보나 | T18에서는 보지 않는다(1인 Play). K9-12와 K2-05의 2인 부분은 '범위 밖'으로 적고, T19의 G-25(CEO가 시작하는 2인 테스트, 새 D6)에 한 줄로 넣는다. 거기서 에이전트가 관측하지 못하면 T20의 RT-60·61 다인 사례로 넘긴다. W3-75의 'T18 결과를 보고 정한다'는 이 항목에 한해 'T19·T20 결과'로 읽는다. 이유: 2인이 꼭 필요하고, T18에 2인 회차를 넣으면 CEO 협조가 한 번 더 는다. 며칠 늦어도 고칠 범위(`checkPlayer` 한 곳)는 같다. | 기본값대로. |
| 교차 감사 | Q-04 | `SpireBack`을 옮기는 때와 옮긴 뒤의 값(W3-76) | T18 전(4a의 FD)에 옮긴다. 값은 디자인 사전 점검이 낸 값을 PM이 기준 문서에 적고(기본 (−2.5, −318)), FD가 Studio에서 겹침 0·길 12 이상·노드 8 이상·반경 3 안 소품 0을 다시 계산한 뒤 옮긴다. 자료마다 다른 여유 숫자(1.6과 1.38)는 FD 검수의 실측값 하나로 README에 적는다. 이유: T18의 K8-05·K8-06과 T18M 게시본이 최종 자리를 보게 된다. 바뀌는 것은 Secrets 폴더 하나라 dev 고치기와 겹치지 않는다(PM 초안의 FD가 이미 이렇게 돼 있다). | 기본값대로. |
| 교차 감사 | Q-05 | 상점 Fit 기대값이 캔버스 dp 기준인지 기기 해상도 기준인지 | 캔버스 dp 기준이다. Fit = min(1, (W − 16) ÷ 640, (H − 16) ÷ 320)이고 W·H는 `Shop.Canvas.AbsoluteSize ÷ Scale.Scale`이다. T18은 고정 숫자 대신 '읽은 캔버스 dp를 이 식에 넣은 값'과 `Panel.Fit`의 Scale이 같은지(±0.001) 본다. 참고: 에뮬레이터 844×390에서 캔버스가 750×333이면 0.99062, 640×360에서 캔버스가 693×351이면 1이다. 이유: 코드(`ShopController._fit`, 332줄)가 캔버스 dp만 쓰고, 다섯 기대값이 모두 패널 640×320과 여백 16으로 맞아떨어진다. '640×360 → 0.975'는 캔버스가 640×360일 때의 값이라 그 기기에서는 나오지 않는다. | 기본값대로. |
| 교차 감사 | Q-06 | 핸들러 오류 로그 한도(T10 이월 C-18)를 T18에서 만드는 방법 | T18에서 만들지 않는다. C-18은 Edit 근거(T02 마무리 검수)로 닫고, '실제 HANDLER_ERROR가 한 번이라도 나면 그 사건으로 로그 한도(같은 오류 300초에 1줄, `d`는 이름과 해시, 합계는 매번)를 확인한다'를 T18·T19·T20 공통 규칙으로 둔다. 이유: C2S 다섯 이름에 모두 핸들러가 있어 임시 핸들러를 걸 자리가 없고(`Remotes.on`은 중복을 막는다), Play의 execute_luau가 require한 모듈은 다른 사본이며, 정직한 경로로 핸들러를 던지게 할 방법이 코드에 없다. 꼭 실측하려면 QA `promptProbe`에 `throw = true` 옵션 한 줄을 더해 PromptGuard 경로의 HANDLER_ERROR로 같은 한도를 볼 수 있지만, 웨이브 1 QA 파일을 고쳐 4a 범위가 넓어지므로 기본값은 '하지 않는다'다. | 기본값대로. |
| 교차 감사 | Q-07 | Play 화면을 찍을 때 '`PlayerGui.Loading`을 잠깐 끄고 찍는다' 규칙을 그대로 둘지 | 로딩이 스스로 닫힌 뒤(`PlayerGui.Loading.Enabled == false`를 읽고) 찍는다. 손으로 끄지 않는다. 로딩 화면 자체(K1-09)만 그대로 찍는다. HUD가 가려서 꺼야 하면 찍은 직후 되돌리고 그 사이에 입력·판정 시험을 하지 않는다. 이유: 웨이브 3부터 MiningInput과 ModalManager가 `Loading.Enabled`를 읽어서 손으로 끄면 채굴 억제와 actionMode가 같이 바뀐다. PM의 T18 초안 규칙에 이미 들어 있다. HANDOFF 162줄과 T10 이월 13.1, 결정 문서 5.7의 7은 이렇게 읽는다고 기준 문서에 적는다. | 기본값대로. |
| 교차 감사 | Q-08 | Z5 부록을 레벨 디자인 본문 6.3에 합치는 쪽(결정 문서 2.5는 PM, W3-78은 디자인팀) | 디자인팀이 한다(W3-78이 나중 결정이다). 다만 4a의 FD(Studio 작업)와 떼어, Studio를 쓰지 않는 문서 전용 작업으로 T18과 같은 시간에 돌린다(웨이브 2c의 DOC 방식). UI 스펙 낡은 문장 일곱 곳과 레벨 디자인 753줄도 이 작업에 넣는다. 이유: PM의 4a 초안 FD 행에는 이것들이 없어서 지금대로면 아무도 하지 않는다. `SpireBack`을 옮긴 뒤에 합쳐야 좌표와 해시를 한 번만 고친다. T18 통과와는 무관하다. | 디자인팀이 한다. 다만 T18과 같은 시간이 아니라 4a에서 DOC 작업으로 돌린다(W4-12). |
| 교차 감사 | Q-09 | `valueOfCounts`와 kg 계산이 소수 개수는 내림하고 NaN·음수·문자열은 0으로 보는 처리가 맞는지 | 지금대로 둔다. 웨이브 4 결정 기록에 '개수는 내림, NaN·음수·문자열은 0'을 계약 메모로 한 줄 적는다. 이유: 프로필은 Sanitizer가 정수만 남기고 QA `fillBag`도 정수만 넣는다. 2주 차에 배율 훅을 넣을 때(VT11-1) 같은 함수를 다시 본다. | 기본값대로. |
| 교차 감사 | Q-10 | `TutorialService.Start`가 `NodeService.onBroken`이 없으면 경고만 남기는 것, 같은 값으로 설정을 다시 보내도 `requestSave`를 부르는 것 | 지금대로 둔다. 이유: onBroken이 없어도 안내는 2초마다 다시 계산되고(TutorialService 31줄) 지급에는 영향이 없다. 같은 값 재전송의 `requestSave`는 플레이어당 15초에 한 번으로 합쳐지고(DataService 652줄), 정직한 클라이언트 큐는 같은 값을 보내지 않는다. | 기본값대로. |
| 교차 감사 | Q-11 | 한 방 풀 연출에서 평범한 숫자를 걷어 내고 '-숫자'와 '한 방!' 하나만 남긴 처리가 맞는지 | 지금 처리를 승인한다. 4a의 VT15-13 고침(늦게 온 MineHit 버리기, 숫자가 없으면 MaxHp 쓰기)을 넣은 뒤 T18 K2-10에서 '숫자 1개'를 기대값으로 본다. 다르면 고치기 묶음에서 고친다. 이유: NodeBroken은 RemoteEvent라 '안 오는' 경우는 실제로 없고, 순서가 뒤집히는 경우는 VT15-13이 막는다. | 기본값대로. |
| 교차 감사 | Q-12 | `tool.CanBeDropped = false`를 pcall로 감싸지 않아 오류가 나오는지 | 닫는다(pcall로 감싸지 않는다). T18 K4-04에서 Server의 `CanBeDropped == false`와 오류 0만 확인한다. 이유: 이 줄은 Tool을 만들 때마다 돈다(`ToolService._makeTool` 196줄). 11-15 첫 Play에서 접속과 구매로 Tool이 여러 번 만들어졌는데 서버 오류가 0이었다(비공식 관찰, 이월 문서 7.1). `Tool.CanBeDropped`는 게임 스크립트가 쓸 수 있는 보통 속성이다. | 기본값대로. |
| 교차 감사 | Q-13 | 서버 거절 뒤 조용한 1초 동안 `Pending`일 때 ActionController가 채굴 중처럼 보이는지 | T18 K2-14에서 보되 예상은 '문제없음, 그대로 둔다'다. 이유: 코드에서 ActionController는 Pending을 '가판 앞에서 Shop 모드로 바뀌지 않게' 하는 데만 쓴다(169줄). 채굴 중처럼 보이는 것은 T15의 Ring 맥동과 스윙 소리인데 조용한 1초 동안 둘 다 멈춘다(K2-18). T18은 그 1초 동안 버튼이 Mine 그대로인지와 어색한지만 적는다. | 기본값대로. |
| 교차 감사 | Q-14 | T16이 가정한 연출 값(판매 연출 창 1초, 입력 힌트 10초·세션당 3번, 말풍선 2초, 토스트 대기열 8개·5초)과 넣지 않은 'P1 상인 방향 힌트' | 지금 값으로 둔다. T18 화면에서 어색한 것만 결함(minor, dev)으로 적고, 고치기 묶음에서 그 컨트롤러 맨 위 지역 상수 한 줄만 바꾼다. 'P1 상인 방향 힌트'는 새 기능이라 넣지 않는다. | 기본값대로. |
| 교차 감사 | Q-15 | 버튼 크기 '크게'와 가장 작은 캔버스(680×320)에서 `TouchHint`가 상태 블록과 2dp 겹치는 것 | 받아들인다. 첫 스윙 전 10초만 보이는 요소이고 가장 작은 캔버스와 '크게'가 겹칠 때만 2dp다. | 기본값대로. |
| 교차 감사 | Q-16 | `30_plaza`의 '새 폴더를 다 만든 뒤 바꿔 끼우기' 방식을 다른 키트에도 퍼뜨릴지 | 퍼뜨리지 않는다. 다음에 그 키트를 고칠 때 정한다. 4a에서 다시 돌리는 키트는 `45_secrets` 하나이고, Secrets 폴더를 읽는 게임 코드는 Z5a 전이라 아직 없다. | 기본값대로. |
| 교차 감사 | Q-17 | `99_validate` 키오스크 행의 S를 '지면에서 점프 한 번에 닿는 면'으로 좁힌 해석이 맞는지 | T18의 K8-01·K8-02 결과로 닫는다. 탑 받침 테두리에서 `Shaft1` 테두리로 열 번 가운데 0번이면 지금 정의를 승인한다. 한 번이라도 오르면 고치기 묶음에 `BarrierOnly` 상자(`Tower_Base` 자리 7×7, y 2.3부터 30 이상)를 넣고 검수 Play에서 다시 뛴다. T18M 게시 전에 닫는다. 이유: 실측 점프가 8.8이면 층 사이 8.0보다 높아서 '못 오른다'고 미리 단정할 수 없다. | 기본값대로. |
| 교차 감사 | Q-18 | `OneHitCount`가 2인 계정을 만드는 법(K2-10 둘째 회차) | `_Dev` 회차(K5-11)에 합친다. 1차 Play(`QA_PERSIST`, 새 `_Dev` 프로필)에서 `setTier { kind = 'Pickaxe', tier = 2 }` 뒤 돌 한 방을 정확히 2번 하고 Stop한다. 2차 Play 접속 직후 속성 `OneHitCount`가 2인지 읽고 한 방을 5번 한다(풀 연출 1번, 그 뒤 짧은 팝). `_Dev`를 못 쓰면 BLOCKED로 적고 T19로 넘긴다. 이유: Mock은 Stop하면 프로필이 사라지고 `injectProfile`의 종류는 고정이라 `Stats.OneHits`를 넣을 수 없다. 클라이언트 카운터는 Start 때의 속성값에서 시작하므로(MiningFeedback 266·994줄) '접속 때 2'가 필요하다. | 기본값대로. |
| 교차 감사 | 웨이브 4 모양 | 4a → T18 → 고치기 묶음 → 검수 Play를 워크플로 몇 개, 에이전트 몇으로 돌리나 | 넷으로 돌린다. (1) 4a: PM 초안대로 FS·FA·FB·FD 넷을 같이, 작업마다 PM 검수 1~2회, 끝에 완결성 점검. 에이전트 9~13개, 1.5~2.5시간. 서버·클라이언트·디자인은 고치는 Studio 경로가 서로 달라 같이 돌 수 있다(웨이브 3에서 여덟이 같이 돌았다). 정보보안 문서는 이번 사전 점검에서 끝나므로 4a에는 정보보안 작업이 없다. (2) T18 본 실행: CEO가 필요 없는 묶음 여섯을 차례로. 에이전트 6개, 약 5시간 15분. (3) T18 CEO 묶음: 같은 스크립트를 `parts`만 바꿔 CEO가 설정을 바꿀 때마다 한 번씩(에뮬레이터 → 지연 0.15 → 지연 0.25와 정직한 15분 2회차). 마지막 실행에 PM 검수를 붙인다. 에이전트 4~5개, 약 1시간 반. (4) 고치기 묶음: 웨이브 2d 틀(정보보안 검토와 디자인 고치기를 같이 → 개발 고치기 → PM 검수 Play → 재고치기 1회). 에이전트 4~8개, 2~3시간. 웨이브 2b와 다른 점: T10은 에이전트 하나가 Play 8번을 약 80분에 했지만 T18은 항목이 세 배가 넘고 15분 플레이가 두 번이라 한 에이전트로는 길다. 계획의 '한 에이전트'는 '한 번에 한 에이전트만 Play'로 읽는다. 웨이브 3과 다른 점: 새 스크립트 0·계약 변경 0이 검수의 중심이고 틈 고치기 단계가 없다. | 기본값의 넷(W4-02). 4a의 작업은 다섯(DOC 추가)이고 SCAN 에이전트가 하나 더 있다. |
| 교차 감사 | 4a | 4a가 끝나면 T18 전에 저장·커밋하나 | 한다. 완결성 점검 통과 뒤 PM이 `save_place`와 dev·design·security 커밋을 하고, 새 요약 값을 T18 인자에 넣는다. 이유: T18은 5시간 넘게 Play를 되풀이한다. 그 사이 Studio가 멈추면 4a의 Studio 쪽 고침이 사라진다(미러는 남는다). CLAUDE.md의 '독립 검수를 통과한 뒤 저장'에도 맞는다. | 기본값대로. |
| 교차 감사 | T18 | T18 묶음이 결함을 고치나(A-T18은 '통합 결함 최소 수정', PM 초안은 '적기만') | 초안대로 적기만 한다(나머지 확인을 막는 것만 최소 수정). 이유: 웨이브 2b와 같은 방식이다. 묶음 에이전트가 고치면 그 뒤 묶음의 시작 요약 값이 바뀌어 대조가 흐려지고, 고침의 독립 검수가 빠진다. 계획 문장과 다른 점은 XA-05대로 결정으로 적는다. | 기본값대로. |
| 교차 감사 | T18 | G-02의 `Denied` 확인(Edit에서 QAOwners를 비우고 Play)을 T18에서 다시 하나 | 하지 않는다. T10(웨이브 2b)의 증거를 인용하고 QABootstrap과 QAOwners가 그때와 같은지(일치 여부만) 적는다. 이유: 브리지 문은 웨이브 1 파일 그대로이고, 계정 번호가 든 파일을 건드릴 일을 줄인다. | 기본값대로. |
| 교차 감사 | T18 | '정직한 15분' 한 회차가 유효하려면 얼마나 해야 하나 | 그 Play에서 값을 바꾸는 QA 명령 0(읽기 `state`·`ping`·`testLogDump`만), 15분 동안 깬 노드 30개 이상·판매 3회 이상·구매 1회 이상. 모자라면 20분까지 늘린다. 이유: 에이전트는 도구 호출 사이에 쉬는 시간이 길어 활동이 성기다. 11-15 비공식 Play는 21분에 노드 50·판매 4·구매 2였다. | 기본값대로. |
| 교차 감사 | T18 | CEO가 넣어 줄 네트워크 모사 값과 횟수(K2-05는 0.1과 0.15, K4-08과 G-16은 0.2~0.3과 지터) | 두 값만 쓴다: 0.15(K2-05)와 0.25(K4-08과 정직한 15분 2회차). 0.1 회차는 뺀다(지연 없는 회차와 0.15가 양쪽을 덮는다). Studio 설정에 지터 칸이 없으면 생략하고 '설정 없음'으로 적는다. 이유: 값마다 CEO가 설정을 바꾸고 PM이 워크플로를 한 번씩 다시 띄워야 한다. 왕복 지연이 설정값의 두 배인지와 Play 도중 바로 먹는지는 확인하지 못했다. 그래서 묶음마다 HRP 표본 비교로 먼저 잰다. | 값은 기본값대로(0.15와 0.25). 설정은 PM이 한다(W4-17). |
| 교차 감사 | T18 | CEO 설정이 필요한 G-14(에뮬레이터)와 G-16 2회차가 BLOCKED여도 T18을 통과로 보나 | 본다(승인 기준 1의 '또는 실패마다 원인·담당·계획'). 단 G-14는 T18M 실폰(G-14b)이, G-16 2회차는 T19가 이어받는다고 적혀 있어야 한다. T18M 게시를 막는 것은 부팅, 코어 루프, 저장, 정직한 플레이의 보안 신호 실패로만 둔다. | 기본값대로. |
| 교차 감사 | T18 | G-18의 '자동 저장 60초·중복 저장 0'을 Play에서 어떻게 보나 | `_Dev` 회차에서 `fillBag { fraction = 0.1 }`(저장 요청을 부르지 않는다) 뒤 `readStored`를 10초마다 읽어 저장된 가방이 바뀌는 시각을 두 주기 잰다(기대 간격 60 ± 10초). '중복 저장 0'은 T03의 Edit 근거를 인용하고, Play에서는 서버 출력에 DataStore 대기열·한도 경고가 0줄인 것으로 갈음한다. 이유: 저장 횟수를 내는 카운터나 로그가 코드에 없다(`state.profile`은 active·schemaVersion·mode뿐이다). | 기본값대로. |
| 교차 감사 | 일정 | 8.1의 4일 차 체크포인트('T18이 오늘 통과하지 못하면 Z4부터 2주 차로')를 새 모양에서 어떻게 읽나 | '11-22(일) 밤까지 검수 Play 통과'로 읽는다. 못 하면 Z4를 2주 차로 넘긴다. 11-23(월) 정오까지도 못 하면 Z2도 넘긴다. Z5·Z3·Z1은 자르지 않고(자르면 G-23이 모델상 실패한다) 15분 테스트 날짜를 CEO에게 묻는다. T18 안에서 먼저 덜어낼 것: 네트워크 모사 2회차(계획이 T19로 넘기는 것을 허용한다), K2-13 노드 ID 상한, 2인 항목, 보기 자료 캡처. 4a를 오늘 밤에 하면 11-22에 T18(약 7시간)·판정·고치기 묶음·검수 Play(2~3시간)가 들어갈 수 있고, 안 하면 고치기와 검수 Play는 11-23 오전으로 넘어간다고 본다. | 기본값대로. |
| 교차 감사 | 일정 | 15분 테스트 날짜: 잠정 11-27(금)인가 11-28(토)인가 | CEO에게 11-28(토)을 권한다. 이유: 평일 낮에 처음 하는 계정 5명(폰 4명 이상, 가능하면 10대)을 모으기 어렵다. 11-27을 비워 두면 T20F·T20R 한 바퀴를 받는 여유 하루가 생긴다(지금 표에는 여유가 없다). 11-27로 하면 '여유' 줄은 11-28~29가 된다. | CEO에게 11-28(토)을 권한다. 정하기 전까지 11-27로 적는다(W4-01). |

## 8. 사전 점검이 찾은 문제 (참고)

major는 모두 1장 결정과 2장·3장에 반영했다. minor 가운데 T18과 관계있는 것은 3장이 쓴다.

- **S1**(개발(서버), 4a, major) Edit와 Play는 늘 Studio라 RunService:IsStudio()가 true다. 지금 isStudio()는 엔진 값을 함수 안에 감춰 두어서 '실제 값 false에 이음매 true' 조합을 Edit에서 만들 수 없다. 그래서 틈 2 고침(이음매는 조이기 전용)은 초안의 검수 방법으로는 볼 수 없고, 고치기 전 코드도 Edit의 비 Studio 사례(이음매 false)는 통과해서 고쳤는지 구별되지 않는다. V12-03도 spawnAll이 지역 함수라 'nodes ready' 줄을 Edit에서 시험할 방법이 없다. → 시험 이음매를 셋 더한다: NodeService._resolveStudio·MiningService._resolveStudio((real, seam)를 받는 순수 판정. 결정 문서 2.6의 '값을 인자로 받는 순수 판정'과 같은 방식)과 NodeService._spawnAll. 검수는 진리표 9줄과 로그 줄로 본다(fixes의 틈 2·V12-03, promptAdditions 4a). 4a 프롬프트에 '_ 접두사 이음매 셋만 더하고 공개 계약은 그대로'를 적어 검수가 범위 밖 변경으로 세지 않게 한다. 정보보안팀의 RT-57 v1.2 '조이기 전용' 확인은 '이음매 값이 == false 비교와 함수 호출로만 쓰이고 return되지 않는다'를 보게 하면 이 모양이 통과한다.
- **D01**(개발(T18 절차), 4a, major) G-18 `_Dev` 왕복, K5-11, K2-10의 OneHitCount 2 둘째 회차(Q-18), G-29(Security.Sessions·점수 이월), K9-06의 SessionMetrics 확인은 Dev 모드가 있어야 하는데 스위치가 false다. decideMode는 Studio이고 QA_PERSIST가 true이고 DEV_STORE_ALLOWED가 true일 때만 Dev를 돌려준다. 정보보안 ProfileStore 검토(2026-11-10)는 이미 '사용 가능'이고 해제 조건은 PM이 T03 서명 대조표를 확인하는 것, CEO의 API 서비스 접근 켜짐(HANDOFF: 켜짐, 부팅 줄로 확인), PM이 true로 바꾸고 미러하는 것이다. 지금은 셋째가 안 되어 있다. → 4a에서 PM 승인으로 DEV_STORE_ALLOWED = true로 바꾸고 미러·Studio·서명을 맞춘다. Mock이 기본이라 QA_PERSIST가 없으면 decideMode(true,false,true)가 Mock이므로 부팅 줄 mode=Mock과 요약 fail=0 pass=13 skip=0 warn=2는 변하지 않는다. T18은 회차12에서만 Edit로 ServerStorage 속성 QA_PERSIST를 켜고 끝나면 지운다. 4a에서 못 바꾸면 회차12를 BLOCKED로 적고 T19로 넘긴다.
- **D02**(개발(T18 절차), T18, major) G-19a(렌더 부품 최악 ≤ 2,300)와 '서버 프레임 이상 없음'을 재는 항목이 3장 99항목에 없다(K1-04는 dtP95를 말하지만 기준이 없다). 승인 기준 1이 G-01~G-20 전부의 증거를 요구하므로 증거 없이 남는다. 어림: Zone1 정적 렌더 1,227(디자인 README) + 노드 렌더 부품(입구 80개 x 4, 중층·심층은 구역 비율로 돌 4·석탄 5·구리 7) 약 780~1,010 + 캐릭터·ClientFx 약 50 = 약 2,100~2,290이라 통과할 것으로 보이지만 최악(심층이 구리로 몰린 경우)은 한도에 붙는다. → 회차1(P1-3)에 단계를 더한다: 노드가 다 생긴 뒤 Server에서 Workspace 아래 Transparency < 1인 BasePart를 Zone1 / Workspace.Nodes / 나머지로 나눠 센다(os.clock 5초 상한 반복, 반환은 숫자만). 합 ≤ 2,300이 판정이고 회차3 끝(리스폰 뒤)에 한 번 더 센다. dtP95는 Studio 창에 포커스가 있을 때 25ms 이하(제안값)로 적는다.
- **D06**(개발(T18 절차), T18, major) 클라이언트가 자기 HRP를 로컬 Anchored로 고정하는 것이 서버에 위치 갱신 중단으로 보이는지는 계획 스스로 '불확실'이라 적었는데(레드팀 3장), 그 확인(RT-01 E7)은 T20 앞 하네스 점검에 있고 T18에는 없다. 안 보이면 2회차는 아무것도 시험하지 못한다. → 회차11 맨 앞에 확인 단계(FJ-1)를 넣는다. 서버 10Hz 기록기로 S=2.0 정체 동안 서버 HRP 이동이 1스터드 미만이고 풀린 뒤 한 표본 안에 도착하는지 본다. 안 보이면 2회차를 BLOCKED로 PM에게 보고하고 T19에서 모사 회차를 다시 한다.
- **DP-01**(디자인, T18, major) K8-03의 'HRP 최고는 약 10~11(Base 1.2 + 8.8 = 10.0, Tower_Base 2.3 + 8.8 = 11.1)'은 발이 오르는 높이다. 몸 중심(HRP)은 서 있을 때 발보다 약 2.25 높다(레벨 디자인 2.3.2: 뚜껑 윗면 8.15 + 점프 8.8 + 2.25 = HRP 최고 19.2에서 거꾸로 계산). T18이 HRP 최고를 그대로 10~11과 견주면 Base 가장자리(HRP 최고 약 12.3)가 기대를 넘어 거짓 FAIL이 된다. K8-01의 '발이 오르는 높이'(HRP 최고 − 서 있을 때 HRP)와도 말이 다르다. → T18에는 발 높이로 적게 한다. 발 = HRP.Y − h0(h0 = 그 자리에 서 있을 때 HRP.Y − 바닥 윗면, K8-01에서 한 번 잰다). 기대는 발 최고 ≤ 10.3(Base 1.2 + 8.8 + 오차 0.3), 벽 위 판정은 발 ≥ 13.1, 뚜껑 위는 발 ≈ 8.15다. 아래 procedure K8-01·K8-03과 promptAdditions(T18)를 그대로 쓴다.
- **DP-02**(디자인, 4a, major) 고치는 법이 상자만 x -2.5로 옮기라고 한다. 가림 바위 Rock1(-4.5, -314.5)을 그대로 두면 상자와의 간격이 1.55에서 0.22로 줄고, 상자 앞 왼쪽 자리 (-3.0, -313.5)·(-3.5, -313.5)가 바위 안에 든다(점이 바위 경계 상자 안인지 계산해 확인). 99_validate는 바위를 재지 않아 PASS로 지나간다. → Rock1도 같은 만큼 옮긴다(x -4.5 → -7.0, z -314.5·크기·기울기·색 그대로). 옮긴 뒤 바위는 절벽 면까지 4.66, 가장 가까운 랜드마크 CrystalSpire/Rock3까지 2.48(지금 2.69)이다. promptAdditions(4a)의 SpireBack 항목 ①~③.
- **S-01**(정보보안, 4a, major) 고치는 법이 '이음매는 false일 때만 false'라고만 적혀 있다. 자연스러운 모양(local v = d and d.isStudio 다음 if v == false)으로 고치면 새 규칙 studioSeam이 같은 줄을 다시 FAIL로 센다. 4a 에이전트가 규칙을 통과하는 모양을 모르면 되풀이한다. → 4a 프롬프트에 권장 모양을 그대로 넣는다(아래 promptAdditions 4a-1). 값만 받는 모양, 값 또는 함수를 받는 한 문장 모양, 그것을 두 줄로 나눈 모양은 시험으로 통과를 확인했고 지역 변수에 담는 모양은 FAIL이다.
- **S-02**(정보보안, T18, major) '허용 목록 비교에서 PlayerGui.World_* UNLISTED는 예상값'은 허용 목록 v0.3.2 기준이다. v0.4를 커밋한 뒤에는 0이 예상값이다. T18이 낡은 문장을 따르면 정상 결과를 어긋남으로 보고하거나 줄 추가를 다시 요청한다. 또 W3-77은 ClientFx 파트·toolanim·Pop을 목록에 넣으라 했지만 기존 줄(Workspace.ClientFx.**, Workspace.LocalPlayer.**, Backpack.Pickaxe.**)이 이미 덮어 줄을 더하지 않았다. → T18 프롬프트의 해당 문장을 promptAdditions T18-2로 바꾼다. 예상 SUMMARY는 unlisted=0 disabled=69 forbidden=0 missing=0 studioOnly=1 studioEngine=36이고 World_*가 UNLISTED로 나오면 이름이나 구조가 바뀐 것이니 PM에게 알린다.
- **S-03**(정보보안, 4a, major) v1.2는 Luau(Studio Edit)에서 한 번도 돌지 않았다. 새 코드는 일반 Lua 문법과 기존 패턴 문법만 쓰고 LuaJIT 실행으로 확인했지만 정식 확정은 Studio여야 한다. 4a 에이전트가 v1.2로 자체 점검하게 하려면 먼저 PM이 확정해야 한다. → 4a 시작 전에 PM이 5장 코드와 6장 코드를 execute_luau(Edit) 한 호출에 이어 붙여(약 53KB) '시험 241건 중 통과 241'을 확인한다. 안 되면 정보보안팀에 돌려 준다. 확정 전에는 4a 에이전트가 v1.1 전체 규칙에 줄 검색 다섯 종(isStudio, MoveTo·SetPrimaryPartCFrame·TranslateBy, .JumpHeight/.JumpPower/.UseJumpPower 대입, 클라이언트 FireServer·InvokeServer, Tables.Play 대입)을 쓴다.
- **XA-01**(교차 감사, T18, major) 3장은 웨이브 3 이월(결정 문서 5장 59항목 + 작업·검수·완결성 점검의 t18Carry)만 합친 표다. 59항목은 모두 출처 칸에 있다. 그러나 계획 G 행의 기준 가운데 3장·4장 어디에도 없는 것이 있다. (1) G-16과 승인 기준 2: `sec.score` 최대 10 이하, `WOULD_ACT` 0, 되돌림 0, hard 신호(`REMOTE_FLOOD`, `MOVE_INVALID`, `MOVE_FLING`, `MOVE_REVERT_IGNORED`)와 `UNREGISTERED_REMOTE`·`PROMPT_*` 0건, `MOVE_*` 소프트 합 4 이하, 모사 회차 전의 'Server·Client HRP 표본 비교', freeze+jump 대체 회차. (2) G-17과 승인 기준 3의 `MAP_RAY_MISS`. (3) G-18의 Mock `saveRoundTrip` ok, `deadSessionProbe`, 자동 저장 60초·중복 저장 0(A-T03 승인 기준의 '(T18 확인)', T10 이월 C-60). (4) G-19a 렌더 부품 최악 2,300 이하. (5) G-14의 '손가락이 벗어나도 홀드 유지'와 '글자 12dp 이상'. (6) G-01의 '리모트 11개'와 부팅 줄 `mode=Mock … qa=present`. (7) A-T18의 '같은 [SEC] error 줄이 되풀이되면 멈춘다'와 '합계와 LOG_DROP으로 판단한다'(이 둘은 PM의 T18 초안 규칙에 이미 있다). 묶음과 검수가 3장만 점검표로 삼으면 이 기준이 판정에서 빠진다. → 기준 문서 3장의 판정표를 '계획 9.1 G 행 원문 + A-T18 승인 기준 4개'로 만들고, K 항목은 '보는 방법과 더 볼 것'으로 둔다. 빠진 것은 번호를 붙인 추가 항목(X1~X10. promptAdditions의 T18 문장)으로 넣어 검수의 '빠진 항목' 세기에 들어가게 한다.
- **XA-02**(교차 감사, T18, major) 웨이브 1·2가 T18로 넘긴 것 가운데 3장에 없는 것이 있다. (1) C-60 자동 저장과 `deadSessionProbe`(XA-01의 (3)과 같다). (2) C-67·W2-35 '눈높이에서 나무 잎이 HP 바를 가리는지'(가장 가까운 잎은 중층 패치 M05 옆 `Pine_16` 3.08, M01 옆 `Tree_27` 4.39). (3) C-50 아이콘 13종 모양(Pin 180도, Chevron ±90도)과 테두리 두께의 화면 확인. (4) W2-39 보류한 보기 문제 다섯(간판 글자 크기, 수정 문 간판 대비, 횃불 불꽃, 첨탑 앞 원판, 돌 색)을 T18 화면으로 남기기. (5) C-37의 한계('존 길이 374가 목표 반경 1024보다 짧아 안 불러진 상태를 Studio에서 못 만든다')가 K5-08과 G-20 줄에 적혀 있지 않다. (6) K1-12의 '같은 표집기'는 정의가 커밋된 문서에 없다(웨이브 2b 결과 원본은 이 PC 임시 폴더에만 있다). T10 이월 13장·13.1의 항목(C-18, 키오스크 지붕, Play 규칙 둘)은 3장에 들어 있다. C-49의 iPad는 G-14(폰 가로 2종) 밖이다. → (2)~(6)을 T18 추가 항목으로 넣는다(promptAdditions의 X5~X8). (6)은 '정직한 이동 60초 동안 Server에서 0.1초마다 HRP 수평 속도를 재서 최대값과 40스터드/초를 넘는 표본 수를 적는다'로 다시 정의한다(웨이브 2b 검수가 쓴 기준과 같다). iPad는 T18M 뒤로 넘긴다고 한 줄 적는다.
- **XA-03**(교차 감사, 4a, major) `_Dev` 스토어는 Studio이고 속성 `QA_PERSIST`가 있고 `DEV_STORE_ALLOWED`가 true일 때만 열린다. 지금 값은 false라 K5-11(재접속 복원), G-18(`_Dev` 왕복과 `deadSessionProbe`), G-29, Q-18의 답이 모두 BLOCKED가 된다. 이월 문서 2장·4.4·5장에는 이 일이 없다. HANDOFF(11-21)는 'PM이 4a에서 true로 바꾼다'고 적었지만, 4a 초안 FS의 맡은 경로와 행에는 `Tables.Data`가 없다. 워크플로 밖에서 손으로 바꾸면 완결성 점검의 '달라진 스크립트 = 작업 보고의 합' 대조가 어긋난다. → FS에 한 줄짜리 행을 더한다(예: DEV-01. `owns`에 `ServerScriptService.Server.Tables.Data`, '이 한 칸만'). 기준 문서에 해제 근거를 적는다: 검토 조건 1의 서명 64,654 · 2,242 · 99ed40b8이 vendor 파일과 같다(11-21에 다시 쟀다), API 접근 켜짐은 PM이 부팅 출력으로 확인. 검수 사례: 속성이 없으면 여전히 Mock이다(`DataService._decideMode(true, false, true) == 'Mock'`), Edit의 ServerStorage 속성 0. T18M 게시 때는 true 그대로 둔다(라이브는 이 칸을 읽지 않는다. T19·T20도 `_Dev`를 쓴다).
- **XA-04**(교차 감사, T18, major) (1) 초안은 한 번의 실행 안에서만 묶음 요약(`before`)과 보고(`reports`)를 넘긴다. README대로 CEO 묶음을 `parts`만 바꿔 따로 돌리면, CEO 묶음은 앞 실행의 결함과 넘긴 것을 모르고, 끝 검수는 앞 실행의 보고를 못 봐서 G-01~G-20 판정과 '빠진 항목' 세기를 할 수 없다. (2) 묶음이 보고 없이 끊기면 다음 묶음으로 넘어가는데, 묶음을 시작할 때 Edit의 ServerStorage 속성을 보는 문장이 없다. `QA_PERSIST`·`QA_FORCE_LIVE`·`QA_BOOT_DELAY`가 남으면 다음 묶음의 부팅이 조용히 바뀐다(Dev 스토어, QA 없음, 지연). → 인자 둘을 더한다: `prior`(앞 실행의 요약 배열. `before`의 시작 값)와 `priorFile`(앞 실행의 전체 보고 JSON 경로. 검수가 읽는다). 묶음마다 전체 보고를 `outDir`에 JSON으로도 남긴다(계정 번호 가림). 묶음 프롬프트 맨 앞에 '시작 확인: Edit 상태, ServerStorage 속성 0(남았으면 지우고 보고에 적는다), 스크립트 요약 값'을 넣는다.

## 9. 4a 결과와 그 뒤의 PM 판정 (2026-11-21 18:50에 끝남. 4a 뒤에 더한 장)

이 장은 4a가 끝난 뒤에 PM이 썼다. 앞 장(1~8장)의 문장과 값이 이 장과 다르면 이 장이 이긴다.

### 9.1 결과

- 워크플로 `ops/workflows/smt-wave4a-fix.js`, run ID `wf_2744613b-c49`, 17:27~18:50, 에이전트 12개. 작업 다섯(FS·FA·FB·FD·DOC)이 모두 검수 1회에 통과했고, 정보보안 SCAN이 RT-57 스캐너 v1.2를 Studio에서 확정했고(자체 시험 241건 통과), 완결성 점검이 통과했다(blocker 0, major 0, minor 12).
- 바뀐 것: 스크립트 14개(서버 6: `QA.Commands.Mining`, `Core.Log`, `MiningService`, `NodeService`, `TutorialService`, `Tables.Data`. 클라이언트 8: `ActionController`, `HudController`, `MiningFeedback`, `ModalManager`, `NodeUi`, `ObjectiveController`, `SettingsController`, `ShopController`), 맵은 `Workspace.Zone1.Secrets`만(`SpireBack` 상자와 가림 바위 `Rock1`), 디자인 키트 파일 셋과 문서 셋, 정보보안 문서 하나. 새 스크립트 0, 계약 변경 0. 더한 이름은 W4-06의 시험 이음매 여섯뿐이고 새 인스턴스는 런타임의 `TouchHint.Pin.Pulse`(UIScale) 하나다(Edit의 StarterGui는 웨이브 3과 글자까지 같다).
- 값: 스크립트 요약 `count=98 digest=52dbdb73 bytes=7691`(4a 전 `digest=59519009`). snapshot 해시는 `Secrets`만 `8cb52adb/69` → `80169378/69`이고 나머지 열한 곳은 웨이브 3 값 그대로다. `99_validate` 기본 실행 RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0. RT-57 v1.2 전체 스캔은 FAIL 0, 목록 36(ServerScriptService)·0·0이다.
- `SpireBack` 실측: 상자 피벗 (-2.5, 1.31, -318), `SpireBack_Rocks.Rock1` (-7.0, 1.41, -314.5), 길 13.24, 노드 38.78, 소품·랜드마크 8.51, 절벽 면 장식과의 분리축 최소 1.38(겹침 0). W4-11의 통과 기준을 모두 넘는다. 화면 확인은 못 했다(Studio 창이 최소화돼 캡처가 하얗다). T18 K8-06에서 찍는다.
- 커밋: dev `c26526e`, design `52736f4`, security `695833e`. Studio 저장: 2026-11-21 18:54, PM이 `save_place`로 했고 버전은 169이다(저장 위치는 Team Create로 나왔다. 앞 저장 151에서 번호가 뛴 까닭은 확인하지 못했고 Team Create의 자동 저장으로 짐작한다).
- PM 독립 확인(18:52, 저장 전): Studio 요약 = 미러 요약, shared 키 0, `ServerStorage` 속성 0, 임시 인스턴스 0, `IncomingReplicationLag` 0, `ShowDevelopmentGui` false, `Secrets` 자손 68, 위 좌표. dev·design·security의 diff를 읽어 2장의 행과 W4-06 이음매 밖의 코드 변경이 없음을 봤다. 바뀐 파일 21개와 커밋 메시지에서 계정 이름·번호 대조 0건.

### 9.2 4a 뒤의 PM 판정

| 번호 | 판정 |
|---|---|
| W4-24 | **4a-C10 읽는 법.** `ShopController._requestBuy`는 2장 VT17-5 문장대로 `handleReply`도 pcall로 감쌌다. 4a-C10의 'pcall로 감싸는 것은 refresh·playStamp·scrollTo뿐'과 글자가 다르지만 받아들인다. 근거: `pending = nil`과 `lastReplyAt` 기록이 그 pcall보다 앞에 있고 ShopBuy 전송 줄은 바뀌지 않아 구매 잠금과 전송 횟수에 영향이 없다. 4a-C10은 '표시 갱신(refresh)과 응답 처리(handleReply), playStamp·scrollTo를 감싼다. `_buyPlan` 판정과 invoke 전송은 감싸지 않는다'로 읽는다. 정보보안팀은 T19 사전 검토에서 이 문장을 확인한다 |
| W4-25 | **4a-C09의 '크기 상한'.** `MiningFeedback`의 `brokenAt`(2초 지나면 지움)과 `matcher.early`(맞춤 창 0.25초가 지나면 지움)는 시간으로만 정리한다. 채우는 쪽이 서버 이벤트(NodeBroken)와 내 MineHit뿐이라 T18 동안은 이 시간 정리를 상한으로 받아들인다. 건수 상한(early 8, brokenAt 32)은 T18 뒤 고치기 묶음에 넣는다 |
| W4-26 | **디자인 문서의 작은 고침.** 검수가 짚은 문장 셋(VDOC-1~3: UI 스펙 6.4의 `Setting_Guide`를 읽는 쪽, 5.6.1의 입력 `E`·`X`, 변경 기록 행의 절 번호, 레벨 디자인 새 줄의 빼기 글자 17자)과 `build/README.md`의 설계 원본 버전(v0.2.6)은 PM이 커밋 전에 고쳤다(design `52736f4`에 들어 있다). 기준 문서 2.5 목록 밖의 낡은 문장 일곱 곳(VDOC-4. UI 스펙 6.2 트리의 `TouchHint.Pin` 아래 `Pulse` 포함)은 T19 전 문서 묶음에서 고친다 |
| W4-27 | **T18 뒤 고치기 묶음 후보(4a가 남긴 것).** ① `MiningFeedback.playBreak`의 nodeId nil·NaN 가드 한 줄(VFA-1) ② `SettingsController.onAttribute`의 baseline 조건(VFB-2: 메아리가 1초 넘게 늦으면 다시 누른 설정 하나가 버려진다) ③ `ShopController.onModalChanged`에서 상점을 열 때 `coinOverride = nil`(VFB-3) ④ W4-25의 건수 상한 ⑤ T18에서 보이면: 패드 A로 구매할 때 캐릭터가 점프하면 모달이 열린 동안 ButtonA를 Sink, 깨진 뒤 HP 바가 1.6초 남으면 `NodeUi`의 attach·refresh 순서 |
| W4-28 | **알려진 한계로 적는다.** VT15-12의 예측 맞춤은 늦은 MineHit 뒤에는 연출이 도착 때 나고, 스윙 간격이 0.45초 이하인 곡괭이에서는 손을 뗄 때까지 그렇게 이어질 수 있다. 빠른 곡괭이(4단계 이상)가 들어오기 전에 맞춤 창(`matchWindowMs`)과 함께 다시 정한다. `playBreak`는 실제로 깨진 노드에만 부른다(깨지지 않은 노드에 부르면 그 노드의 내 타격 연출이 1초 빠진다) |
| W4-29 | **스캔 운영.** 작업 에이전트의 자기 범위 스캔은 고친 스크립트만 돌린다. `ServerScriptService` 전체 뿌리 스캔은 정보보안 SCAN과 완결성 점검만 한다(전체 스캔은 `QAOwners`의 Source를 메모리에서 읽는다. 이번 출력에는 경로·줄 번호·규칙 이름뿐이었고 걸린 줄은 없었다) |
| W4-30 | **2장 밖 변경.** 머리 주석 네 곳(`MiningFeedback`, `NodeUi`, `ActionController`, `HudController`)과 FD·DOC가 보고한 문장 일관성 수정은 받아들이고 기록만 한다(동작하는 코드가 아니다) |
| W4-31 | **T18을 나눠 돌린다.** 먼저 묶음 A만 돌려 부팅과 '최소화된 창에서 입력 도구가 듣는지'를 본다. 그 결과로 B~F의 순서를 정한다(입력이 안 들으면 값으로만 보는 D·E를 앞에 두고 정직한 15분이 든 C·F는 CEO가 창을 띄운 뒤로 미룬다). 4a가 넘긴 확인(9.4)은 워크플로의 `prior`로 묶음마다 넘긴다 |

### 9.3 이렇게 읽는다 (앞 장과 다른 문서에 남은 4a 전 값)

- `SpireBack` 상자는 (-2.5, -318), 가림 바위 `Rock1`은 (-7.0, -314.5), `Secrets` 해시는 `80169378/69`다. 이월 문서(`2026-11-15-wave3-carry.md`) 0장·3.8, 계획 W3-50 행과 A-Z5b, 이 문서 2.3·2.4·3.4·3.8에 남은 (0, -318)과 `8cb52adb/69`는 4a 전 값이다.
- 스크립트 요약은 `count=98 digest=52dbdb73 bytes=7691`다. `digest=59519009`는 4a 전 값이다.
- `forceHit`의 `userId`는 -100 이하 정수만 받는다. 그 밖(양수, 0, -99, 소수, 실제 계정 번호)은 `BadArgs`가 정상이다. `userId`를 빼면 대상 플레이어가 친다. 이월 문서 4.1의 '다른 플레이어 id도 받는다'는 4a 전 동작이다.
- 부팅 줄은 `nodes ready nodes=<만든 수> slots=<슬롯 수>`다(기대 `nodes=192 slots=192`). 이월 문서 4.2의 3번은 4a 전 모양(`nodes=192` 하나)이다.
- `Core.Log`의 사본 시험: `TestLog`가 없는 폴더에서도 오류가 나지 않는다. 다만 `Log.summary`를 부르려면 `SessionMetrics` 스텁이 필요하다(VT14-3b. 4a에서 고치지 않았다). 이월 문서 4.4의 'TestLog 스텁' 문장은 이렇게 읽는다.
- 평소 Play의 저장 모드는 여전히 Mock이다. `DEV_STORE_ALLOWED = true`여도 Edit의 `ServerStorage`에 `QA_PERSIST`가 없으면 Dev 스토어를 쓰지 않는다. 묶음 D가 끝나면 그 속성을 지우고 속성 0개를 확인한다(남으면 다음 Play가 모두 Dev 스토어를 쓴다).
- 이 문서의 길 거리 '13.24'는 `99_validate` 행에는 13.2로 나온다. 절벽 면 장식 모서리 '0.82'는 실측 0.83(0.8267)이다.
- 2.3 VT17-5 확인 사례의 'Config 한 칸을 nil로'는 표가 얼어 있어 쓸 수 없다. 오류 주입은 '가짜 sfx가 `ui_deny`에서 던지게' 하는 방법을 쓴다.
- hq 문서가 적은 디자인 문서 줄 번호는 밀렸다(레벨 디자인 649·737·753·1193 → 650·738·754·1214, `BarrierOnly` 행 509 → 510). 줄 번호 대신 절 제목으로 찾는다.
- FB 작업이 편집 세션에 끊지 못한 `LogService.MessageOut` 연결 1개를 남겼다(Studio를 다시 열면 사라지고 저장에는 들어가지 않는다). Play를 시작하면 출력 창이 비워지므로 Play의 `[SMT][Shop]` 줄과 섞이지 않는다.

### 9.4 T18이 이어받는 확인 (완결성 점검이 모은 30건)

묶음마다 자기 항목 id에 해당하는 줄을 같이 본다. 워크플로가 이 목록을 `prior`로 묶음마다 넘긴다.

- K2-11 부팅 줄: Play 시작 뒤 Server 출력에서 '[SMT][Node][I] nodes ready nodes=192 slots=192'를 찾는다. 기대: nodes(만든 수)와 slots(슬롯 수)가 둘 다 192이고 Workspace.Nodes 자식 수와 OreNode 태그 수도 192. nodes가 작으면 'node build failed <키>' 오류 줄이 같이 있어야 한다.
- K2-13 노드 id 상한(그 Play의 맨 마지막): advanceNodeIds { n = 2147483647 }로 다음 id를 2147483646까지 올리고 리스폰으로 id를 다 쓴 뒤, 살아 있는 노드에 forceRespawn { id }. 기대: { ok = true, count = 0, ids = {} }, nodes { ids = { id } }로 본 그 노드가 dead = false·hp 그대로, MineStart해도 NodeGone·MINE_NONODE 없음, 'node id exhausted' 오류 줄은 전체 1줄. 죽은 노드에 부르면 count 0이고 죽은 채.
- K2-12 앞 forceHit의 userId: 살아 있는 노드에 forceHit { nodeId, times = 1, userId = x }. x가 77, 1, 0, -99, -100.5, 실제 계정 번호이면 { ok = false, code = 'BadArgs' }이고 nodes의 hp·가방·nodeStats 그대로. x가 -100, -101이면 ok = true(가짜 기여자). userId를 빼면 대상 플레이어가 친다. 다인 보상 재현은 -100 이하 가짜 기여자와 CEO 계정을 섞고 끝나면 setRewardMode를 LastHit으로 되돌린다(T18-C13).
- 틈 2: Play(Studio)에서 forceHit·forceRespawn·setNodeHp·advanceNodeIds·state가 4a 전처럼 열려 있는지 본다(K2-12·K2-13이 돌면 된다). 게시본에서 닫히는 것은 Play로 만들 수 없으니 T18M의 부팅 줄 qa=absent(G-28)와 T21 수동 점검으로 본다.
- VT14-1 (K5-08): 목표 단계가 상점·'없음'으로 넘어갈 때와 상인·노드 안내로 바뀔 때 화살표와 길 안내가 4a 전과 같게 보이는지. 기대: 보이는 동작은 같다(GuideKind만 바뀌고 같은 좌표의 GuideTarget은 다시 쓰지 않는다).
- VT14-3 (K3-06, K5-11): 출력의 '[SMT][Beat] uid=<UID> t=<초> kind= id='와 '[SMT][Trip] uid=<UID> t=<초> ...' 줄에서 t가 0이 아니고 키 순서·모양이 4a 전과 같은지, testLogDump의 beats·trips가 쌓이는지.
- DEV-01 (G-18, K5-11, K2-10 둘째 회차, G-29): 평소 Play의 부팅 줄은 mode=Mock 그대로. PM이 Edit에서 ServerStorage에 QA_PERSIST = true를 둔 Play에서만 mode=Dev가 나오고 _Dev 왕복·재접속 이어하기·deadSessionProbe를 본다. 그 회차가 끝나면 QA_PERSIST를 지우고 ServerStorage 속성 0개를 확인한 뒤 저장한다(남기면 다음 Play가 모두 Dev 스토어를 쓴다).
- K2-06 (VT15-13): 돌을 20번 깨며 깨짐 소리 뒤 1초 안에 같은 노드의 hit 소리가 또 나는지, 한 방 컷에서 평범한 '-N'이 따로 뜨는지 센다(SoundService.SmtSfx의 hit·break·break_one과 PlayerGui의 World_FloatText 8개를 읽기만). 기대: 깨진 뒤 1초 안 hit 0번, 한 방 컷 글자 1개('-N' + 한 방). MineHit이 NodeBroken보다 먼저·나중에 온 횟수도 적는다. 글자만('한 방!') 나오면 그때 노드 기록이 사라졌는지 적는다.
- K2-05 (VT15-12): 지연 0.15초 회차는 hit 소리 수와 서버 타격 수(state.mining.hitsTotal)의 차이가 1 이하이고 소리가 타격 순간에 나는지. 지연 0.25초 회차는 창 가장자리라 일부가 두 번 나거나 MineHit 도착 때(스윙 시작 뒤 0.4~0.5초) 날 수 있다. 횟수와 소리 시점, 소리가 한 번도 안 난 타격 수를 적는다. 곡괭이 2단계(간격 0.48초)로도 한 번 본다.
- K2-07 (VT15-14): 주변에 다른 광석이 없을 때 돌을 깨고 World_NodeHp.Enabled가 false가 되는 시각을 매 프레임 읽는다. 기대: 약 0.15~0.2초. 다음 광석이 있으면 바로 옮겨 붙고 계속 켜져 있다. 1.6초쯤 남으면 깨진 직후 setTarget 전에 refresh가 먼저 불린 순서(가방 속성 신호)인지 시각을 적는다.
- N1 (터치 에뮬레이터 회차, CEO가 기기 화면을 바꿔 줄 때): PlayerGui.Hud.Canvas.TouchHint.Pin 아래 Pulse(UIScale)가 정확히 1개인지, 첫 힌트 뒤 Pulse.Scale을 0.25초 간격으로 읽어 3초 동안 1.0~1.06, 그 뒤 1.0인지, 힌트가 다시 뜨면 새로 3초 맥동하는지, 판매 모드에서 맥동이 끊겨 다시 시작하지 않는지 본다. 이펙트 줄이기를 켠 Play에서는 1 고정. 허용 목록 비교는 Pulse가 생긴 뒤에도 unlisted=0이어야 한다. 에뮬레이터를 못 쓰면 BLOCKED로 적고 T18M 실폰이 이어받는다.
- K7-07 (N2): 상인을 등진 채 판매해 HudFx.Canvas.FlyLayer에 생기는 Fly 칩의 처음 Position을 읽는다. 기대: 레이어 가로 가운데·세로 60%를 UI 배율로 나눈 값(PC 1080p, 배율 1.5이면 (640, 432)). 배율이 1이 아닌 화면 크기 둘에서 본다. 광석 칩도 한 번. WorldToViewportPoint와 AbsolutePosition 차이(인셋)가 보이면 고치기 묶음에 올린다.
- 기준선 (T18-C11): 4a 뒤 첫 Play가 11-15 기준선(점수 0, 신호 0, 드롭 0, 오류 0)보다 나쁘면 4a가 건드린 14개 스크립트를 먼저 본다. 정직한 회차의 state.remote(MineStart·MineStop·SettingsSet·ShopBuy 건수 모양)가 4a 전과 같은지 본다.
- K4-09 (VT17-3, 패드): 패드 Y로 상점을 열고 십자키, Next 카드에서 A, B를 차례로 누른다. 기대: 첫 선택은 첫 카드(Card_1)이고 닫기 단추가 아니다. A로 구매가 되고 캐릭터가 점프하지 않는다(점프하면 고치기 묶음에서 모달이 열린 동안 ButtonA를 Sink). B로 닫으면 선택이 풀린다. 설정의 첫 선택은 Rows의 첫 줄(Row_LowFx). 스크롤 틀 자체(CardScroller, Rows)가 선택되는지와 '다음!' 카드에서 스크롤이 밀리는지도 적는다(VT17-3b 판단 자료).
- K4-09 둘째 가지 (Edit에서 Start 연결을 못 본 부분): 마우스로 상점을 연 뒤 패드 버튼을 누르면 첫 카드가 선택된다. 카드 하나를 골라 둔 채 마우스를 건드렸다가 패드로 돌아오면 고른 카드가 그대로다. 입력 도구가 입력 방식을 못 바꾸면 T18M 때 실제 패드로 확인한다.
- K4-08 (VT17-4·5, 지연 0.25초 회차): 곡괭이 2단계 구매를 누르고 바로 가방 탭으로 바꾼다(코인이 모자란 상태로도 한 번). 기대: 가방 2단계 단추 글자는 '구매', 보이는 구매 단추는 모두 잠긴 채, 응답 뒤 가방 카드에 스탬프·흔들기 없이 토스트와 소리만, 서버가 받은 ShopBuy는 (Pickaxe, 2) 한 번, 응답 뒤 0.5초가 지나면 다음 구매가 된다. 탭을 안 바꾸면 곡괭이 카드에 스탬프(코인 부족이면 흔들기).
- K4-10 (VT17-7): 설정에서 이펙트 줄이기를 켜고 상점·설정을 열고 닫는다(눈 또는 screen_capture). 기대: 뒤 어둡게가 약 0.1초에 서서히 어두워지고 패널은 떠오르지 않고 바로 제자리. 끄면 0.15초 페이드와 패널 18dp 떠오름. 딤 페이드만으로 충분한지 적는다.
- K5-05 (P10): 첫 판매로 목표 3단계를 끝낼 때 goal_done 소리가 한 번만(토스트가 뜰 때) 나는지 세고 시각을 적는다. 영수증 때문에 토스트가 0.6초 미뤄져도 두 번 들리지 않아야 한다.
- VT17-1: 설정에서 이펙트 줄이기·길 안내·화면 크기·언어를 한 번씩 바꾸고 닫은 뒤 서버 state.remote의 SettingsSet 처리 건수를 본다. 기대: 입력 1건당 1번, 접속 때와 패널을 열 때 0건, REMOTE_BADARGS·속도 제한 0.
- VT17-5·6: Play 동안 출력에 '[SMT][Shop] 구매 대기 표시 오류'·'응답 처리 오류'·'구매 뒤 표시 오류' 줄이 0줄인지(보이면 그 사건을 보고한다). 구매 뒤 상점을 닫았다 다시 열 때 머리 코인이 실제 코인과 같은지.
- K8-06 SpireBack 겹침: Studio 창을 앞에 둔 상태에서 동쪽 (7, 5, -311)에서 (-2.5, 2.5, -318)을 본다(카메라 잠금). 기대: 상자 어느 부분도 절벽 면 장식에 안 묻히고(가장 가까운 간격 1.38) 반짝이 (-2.5, 5.46, -318)·(-2.0, 6.26, -318)이 벽에 안 걸린다. 앞에서 볼 때는 (-2.5, 4, -311)을 쓴다((-2.5, 4, -306)은 수정 첨탑 안이다).
- K8-05 SpireBack까지 걸어가기: 길 끝에서 (-2.5, -313.5)까지 걸어간다. 기대: 닿는다, 카메라가 절벽에 안 낀다(절벽 콜라이더 앞면 z -322, 상자 중심에서 4.0). 서는 자리의 바닥은 슬랩 윗면 0.40이다. 상자 뒤쪽 모서리 둘이 슬랩보다 0.16 떠 있는데 눈에 띄면 적는다.
- K9-08 허용 목록 비교: Workspace.Zone1.Secrets 아래 DISABLED 개수 기대 69(폴더 1 + 자손 68: Part 51, Model 8, Attachment 4, Folder 5).
- T18 시작 값: 스크립트 요약 count=98 digest=52dbdb73 bytes=7691, Secrets 해시 80169378/69(나머지 열한 곳은 웨이브 3 값), 맵 지문 BasePart 1,449·합 (-6669.09, 12177.31, -173080.35), 태그 Ground 14·Cache 4·BarrierOnly 11·OreSpawn 192. 99_validate와 snapshot을 T18에서 다시 돌리려면 조각(lib/00_common, data/zone1_layout, 99_validate)을 다시 올려야 한다(지금 Studio에는 없다).
- K8-07: NorthEastLedge 디딤돌을 점프 없이 걸어서 오른다((54, 0.4, -100)에서 동쪽으로 Step1 → Step4 → 턱). 윗면 사슬은 0.40 → 1.30 → 2.30 → 3.30 → 4.20 → 5.00(한 칸 최대 1.00)이다. 기대: 걸어서 턱 윗면 5.0에 선다. 못 오르면 레벨 디자인 6.3의 '걸어서도 오른다' 문장을 고친다.
- K1-09와 설정 화면: Studio Play에서 로딩 화면 VersionLabel과 설정 Footer 글자를 Client에서 읽는다. 기대: '빌드 0 · 서버 studio'.
- K7-05·K2-07 월드 GUI 구조: Client에서 PlayerGui.World_NodeHp의 자식(Scale, Root > Pop·NameChip·HpTrack·HeavyChip)과 Adornee(Workspace.ClientFx.NodeHpAnchor), World_FloatText 8개(Scale, Root > Main·Sub), FloatAnchor 8개를 읽고 HP 바가 노드 윗면 위 1.4에 뜨는지 본다. 기대: UI 스펙 5.4 트리와 같다.
- 판매 연출과 토스트 구조: 판매 직후 PlayerGui.World_SellReceipt의 Size가 240x200이고 Root(CanvasGroup)·Pop·Card(폭 200, Position (0.5,0,1,-20))인지, 외곽선과 합계 팝이 잘리지 않는지. 토스트가 떠 있을 때 Toasts.Canvas.ToastStack 직계가 Frame Toast_<id>이고 그 안에 CanvasGroup Group(Position (-16,-8), Size (1,32,1,16))이 있는지.
- 빈 가방 판매 입력: 상인 12스터드 안에서 가방 0kg으로 E(패드 X)를 누른다. 기대: Sell 전송 0, 토스트 toast.nothing_to_sell과 흔들기(3초 쿨다운).
- Z5a(웨이브 5로 넘김): 서버가 읽는 SpireBack 위치는 GetPivot (-2.5, 1.31, -318), 프롬프트 자리는 (-2.5, 3.96, -318)이다. 좌표 표를 따로 만들면 x = -2.5를 쓴다(조건 4a-C15).

### 9.5 T18 묶음 A의 결과와 PM 판정 (2026-11-21 18:58~19:22)

- 결과: 묶음 A(Edit 사전 점검 R0와 회차1)가 끝났다(run ID `wf_adf4d8ae-57a`, Play 1번 약 11분). 부팅 정상(BootCheck `fail=0 pass=13 skip=0 warn=2`, 서비스 14개, `nodes ready nodes=192 slots=192`, 금지 줄·오류 0), RT-57 v1.2 전체 스캔 FAIL 0(목록 36·0·0), 렌더 부품 2,120(상한 2,300), 서버 dtP95 18ms. 항목 33개 가운데 확인 25, 일부 5, 넘김 2, 불일치 1(X8). 결함 3건은 모두 작은 것이고 PM 몫이다. 끝 상태는 Edit, 요약 값 같음, 속성·임시 인스턴스·shared 키 0(PM이 19:26에 직접 다시 봤다).
- **창이 최소화된 상태(렌더 약 15fps, Heartbeat 약 60Hz)에서도 입력 도구가 모두 듣는다**: `character_navigation`(걷기), `user_keyboard_input`의 `ButtonR2` 홀드(깨끗한 3초에 6타), `E`(판매), `B`(상점), `user_mouse_input`(UI 단추). `screen_capture`는 UI만 나오고 3D 장면은 하얗다.
- 잰 값(뒤 묶음의 기준): 걷기 속도 빈 가방 16.277, 5kg 12.288, 10kg 8.298. 판매 거리 14.71에서 OK, 17.01에서 TooFar. 지연 0 기준선: z = -80 통과의 서버·클라이언트 시각 차 668·182·183ms(중앙 183), `ShopBuy` 왕복 평균 53ms. 정직한 입력만 쓴 처음 4분은 신호 0, 드롭 0, 오류 0이다(T18-C11의 기준선과 같다).

| 번호 | 판정 |
|---|---|
| W4-32 | **목표 건너뛰기 시험의 순서(A-01).** 3.3 P1-4의 '처음에 grantCoins 60'대로 하면 첫 판매 직후 코인이 95가 돼 4·5·6단계가 한꺼번에 건너뛰어진다. 묶음 A가 쓴 순서를 받아들인다: 첫 판매 직후 35코인에서 건너뛰기 0 확인 → grantCoins 25(합 60, 4단계) → 20(합 80, 5·6단계) → 80(합 160, 7단계). K5-03의 판정(문턱 60·80·160, 보상 0, `goal.skip` 알림)은 통과로 받는다. 묶음 B의 K5-01과 T19도 이 순서를 쓴다(K5-01은 건너뛰기를 쓰지 않고 9단계 보상 합 100을 본다). 코드 결함이 아니다 |
| W4-33 | **판매 거절 연타의 드롭(A-02).** 상인 15스터드 밖에서 클라이언트가 `Sell`을 0.5초 간격으로 8번 보내면 서버가 6번을 거절 처리하고 2번을 속도 제한으로 버린다. W3-71('드롭이 나오면 그때 정한다')에 따라 정한다: **거절 응답(TooFar·Empty) 뒤 클라이언트 판매 입력을 1초 잠근다.** T18 뒤 고치기 묶음에서 클라이언트만 고치고 서버로 가는 호출의 종류와 횟수는 늘리지 않는다. 정직한 15분(회차3·11)의 기대값은 그대로 `Sell` 드롭 0이다 |
| W4-34 | **걷기 표본에서 서버가 본 속도(A-03, X8).** 정직한 걷기 59.1초의 서버 표본 542개 가운데 40을 넘은 것이 3개 나왔다(서버 신호는 0이고 같은 시각 클라이언트 쪽 위치는 매끄럽다). 창이 최소화돼 렌더가 15fps일 때 서버에 위치가 몰아서 도착한 것으로 읽고 막는 결함으로 치지 않는다. 포커스가 있는 창에서 같은 표본을 다시 잰다(묶음 G, 또는 포커스가 있는 정직한 회차). 그때도 나오고 서버 신호가 따라 나오면 서버 표집과 복제 쪽을 본다. 남은 묶음은 걷기 전에 1~2초 서 있다가 시작한다 |
| W4-35 | **묶음 A가 못 본 것.** G-03 앵커 순번과 K1-05의 '속성이 `DataLoaded`보다 먼저 나온다' 순서는 묶음 E의 부팅 지연 회차(회차8)가 이어받는다. K3-03의 실제 버튼 연타와 K3-04·K3-07·K3-01의 화면은 회차6(묶음 G), K3-01 재접속은 회차12(묶음 D), K9-04의 종료 줄(`ToolService` 루프 정지, Idle Shutdown)은 로그에 나오지 않아 '오류 없이 끝남'으로 받는다 |
| W4-36 | **남은 묶음의 순서.** B → D → E를 한 번에 돌리고, 이어서 C → F를 돌린다. 정직한 15분이 든 C·F를 뒤에 두어 CEO가 돌아와 창을 띄우면 포커스가 있는 상태로 돌 수 있게 한다(T18-C10). 창이 최소화된 채 돌면 3.0의 규칙대로 그 사실을 적고, 상한표를 통과하면 통과, 넘으면 '일부(15fps)'로 적는다 |
| W4-37 | **계정 이름이 화면에서 보고로 옮겨졌다.** 묶음 A가 캡처 오른쪽 위의 회색 상자(Roblox 플레이어 목록) 글자를 무엇인지 모른 채 보고와 증거 파일에 옮겨 적었고, PM의 가린 대조(길이와 crc32)가 찾았다. 레포 밖 임시 파일 셋에서 가렸고 레포·노션에는 들어가지 않았다. 묶음 지시문에 'CoreGui 글자(플레이어 목록, 이름표, 채팅)는 옮겨 적지 않는다, 캡처 전에 PlayerList와 Chat을 끈다'를 더했다. 묶음 보고 파일은 다음 실행에 넘기기 전에 PM이 가린 대조를 한다 |

### 9.6 T18 묶음 B·D·E의 결과와 PM 판정 (2026-11-21 19:29~20:55)

- 결과: 묶음 B(회차2), D(회차12), E(회차4·8·13)가 끝났다(run ID `wf_47375623-015`, Play 7번). 막는 결함은 없고 코드는 고치지 않았다. 세 묶음 모두 부팅은 묶음 A와 같고(BootCheck `fail=0 pass=13 skip=0 warn=2`, 서비스 14개, 노드 192개), 정직한 입력 구간의 보안 신호·드롭·오류는 0이다. 끝 상태는 PM이 20:57에 직접 확인했다: Edit, 스크립트 요약 `count=98 digest=52dbdb73 bytes=7691`, 서비스 속성 0, `shared` 0, 임시 인스턴스 0, `IncomingReplicationLag` 0. 보고 파일의 가린 대조는 0건이다.
- 묶음 B: 항목 13개 가운데 확인 9, 일부 4. G-05·G-06·G-09·G-11 통과, G-07 일부(화면은 묶음 G·H). 새 프로필에서 목표 9단계를 건너뛰기 없이 끝냈다(지급 10·5·10·10·15·10·20·20·0, 합 100). 3초 홀드에 6타, 리스폰 15·30·60초, 한 방 풀 연출은 처음 3번, 동시 구매 10개에서 OK 1번.
- 묶음 D: 항목 13개 가운데 확인 9, 일부 4. G-18·G-29 통과, G-13·G-24·G-09 일부. `QA_PERSIST`를 둔 Play는 `mode=Dev`로 부팅했다. Stop → Play 뒤 코인·곡괭이·가방·목표 단계·가방 속 광석·설정이 모두 복원됐다. `saveRoundTrip` OK, `deadSessionProbe`는 90초 안에 넘겨받았고 킥 0, 자동 저장은 60초 안에 닿았다. `_Dev` 스토어에 CEO 계정의 시험 프로필(템플릿과 세션 요약 1개)이 남아 있다.
- 묶음 E: 항목 15개 가운데 확인 10, 불일치 2, 일부 1, 못 봄 1, 넘김 1. G-12·G-03 통과, G-20·G-28 일부. 사망 8번 모두 사망 지점 부활(대기 약 3.4초), 죽이기·리스폰 25번을 섞어도 Tool은 늘 1개, 부팅 지연 12초에서 앵커 → 서비스 14개 → `DataLoaded` → 앵커 해제 순서와 '속성이 `DataLoaded`보다 먼저'를 확인했다. `QA_FORCE_LIVE`로 `qa=absent` 부팅 뒤 입력만으로 캐기 → 가득 → 판매 한 바퀴가 돌았다.
- **창이 보여도 포커스가 없으면 약 15fps다.** CEO가 20:37에 창을 띄운 뒤의 Play에서도 `RenderStepped`가 초당 16회였다. 60fps로 돌리려면 CEO가 Studio 제목 표시줄을 마지막으로 클릭해 두어야 한다.

| 번호 | 판정 |
|---|---|
| W4-38 | **기대 문장이 실제와 달랐던 것(B-01, D-01, D-03, E-03, E-04).** 코드 결함이 아니다. 아래로 읽고, 문서 정정은 T19 전 문서 묶음(W4-26의 VDOC-4와 같이)에서 한다. ① 정직한 입력에서는 서버의 `NotEquipped`·`TooHeavy`·`BagFull` 건수가 오르지 않는다(Tool이 빠지면 클라이언트가 먼저 `MineStop`을 보내고, 가방에 안 맞는 노드는 겨누지 않는다). 서버 쪽 사유는 Client에서 `MineStart`를 직접 보내는 시험으로 본다. ② 건너뛴 목표 단계의 id도 저장된 `Tutorial.Rewarded`에 들어가고 `RewardedCoins`에는 건너뛴 보상이 안 들어간다. ③ 점수 이월(G-29)은 저장소의 `Security.Score`가 0이 아닌지와 QA `persistScore` → `restoreScore`로 본다(Stop과 Play 사이가 길면 접속 때 감쇠로 0이 된다). T19 G-29도 같은 방법이다. ④ 일시정지는 `Player.GameplayPaused`로 읽는다. `PlayArea`는 상자(x −106~106, z −330~44)다. 로딩 화면이 닫히는 때는 '로딩 시작 뒤 최소 1초'이고 `DataLoaded` 뒤에는 약 0.6초다. 부활 대기는 3.4초(3~3.6)다. ⑤ Client가 Tool의 Parent를 바꾸거나 지워도 서버에 복제되지 않는다(기대: 서버 변화 0, `TOOL_STRAY` 0) |
| W4-39 | **채굴 버튼을 누른 채 죽었다 살아나면(B-02).** 부활 뒤 약 1.7초 동안 서버가 `MineStart`를 `OutOfRange`로 거절하다가 이어 캔다(신호 0). 기록만 하고 고치지 않는다. 원인(부활 직후의 위치 확인)은 정보보안팀이 T19 사전 검토에서 읽기로 확인한다. 묶음 B가 본 '조용한 1초'(서버 거절 뒤 링이 1초 꺼짐)는 서버 거절이 정직한 입력에서는 나오지 않으므로 받아들인다. `resetProfile` 뒤에는 속성이 옛 값이므로 서버 상태는 `state`로만 읽는다 |
| W4-40 | **설정의 UI 크기가 접속 중에 바로 안 바뀐다(D-02, major, dev).** 언어는 바로 바뀌는데 화면 배율(`Hud.Canvas.Scale` 등)은 다음 접속 때만 바뀐다. G-13의 'UI 크기는 바로'에 어긋난다. **고치기 묶음에 넣는다(클라이언트 쪽 공용 모듈 `ReplicatedStorage.Shared.UI.UIScaler`만, 서버로 가는 호출은 그대로).** PM의 짐작: `UIScaler`가 관리하는 UIScale 목록을 약한 키 표(`scales`)로만 들고 있어, 다른 곳에서 붙잡지 않는 UIScale은 가비지 컬렉션 뒤에 목록에서 빠지고 `refresh()`가 쓸 대상이 없어진다(접속 순간의 `bind`는 바로 쓰기 때문에 된다). 묶음 H가 접속 직후와 3분 뒤 두 시점에 다시 재서 이 짐작을 가른다. 고치는 방향: 약한 표에 기대지 않는다(`refresh()`마다 PlayerGui에서 관리 대상을 다시 찾거나, 강한 표에 두고 사라질 때 지운다). 고친 뒤 0.9 / 1.0 / 1.15배가 바로 따라오는지, 화면 크기가 바뀔 때도 따라오는지 Play에서 읽는다. 클라이언트의 다른 약한 키 표(`ActionController`·`HudController`·`SellReceipt`·`ToastController`의 `live`·`shakeToken`)도 같은 눈으로 본다 |
| W4-41 | **버전 글자가 '서버 000000'이다(E-01, minor, dev).** Studio Play의 Client `JobId`가 0으로만 된 GUID라 빈 문자열 검사를 못 지난다. 고치기 묶음에 넣는다: `LoadingController._versionParts`가 0으로만 된 `JobId`도 `studio`로 바꾼다(클라이언트만). 고친 뒤 로딩 화면과 설정 화면 둘 다 '빌드 0 · 서버 studio'인지 읽는다 |
| W4-42 | **NorthEastLedge 디딤돌은 걸어서 못 오른다(E-02, minor, design).** 한 칸 0.9 오름에 폭 3이라 걷기로는 막히고, 점프로는 오른다(지면에서 점프 한 번으로 턱 위에도 선다. 폰은 자동 점프가 켜져 있다). 상자는 1주 차에 열리지 않는다. 지금은 문서를 '점프로 오른다'로 고치고(K8-07 기대도 점프 기준), 걸어서 오르게 만드는 일(폭 6 이상이나 한 칸 0.7 이하)은 상자를 여는 Z5a 작업에 넣는다. 묶음 H는 K8-07을 점프 기준으로 본다 |
| W4-43 | **Tool 이탈 처리 경로(E-04, 질문 1).** Client로는 `TOOL_STRAY`와 재지급을 만들 수 없다(복제되지 않는다. 보안으로는 좋은 결과다). 서버에서 Tool을 직접 옮기는 시험은 T18에서 하지 않는다. 그 경로를 Play에서 볼 방법(QA 명령을 더할지, T19·T20 RT-60에서 한 번 허락할지)은 정보보안팀이 T19 사전 검토에서 정한다 |
| W4-44 | **깨지는 소리(CEO 의견, 11-21 20:49).** CEO: "돌이 부숴지는 소리가 총소리 같아 너무 크고 다른 사운드를 사용했으면 좋겠어". 원인: 임시 효과음 `break`·`break_one`이 폭발음 파일 `impact_explosion_03.mp3`를 쓴다(조건 T15-7이 임시 효과음을 Studio 설치본의 `rbxasset://sounds/` 11개로 묶어 둔 탓에 고를 것이 없었다). **고치기 묶음에 넣는다**: Roblox가 무료로 제공하는 효과음(크리에이터 스토어의 ProSoundEffects 계정) 가운데 CEO가 귀로 고른 것으로 바꾸고 소리 크기를 줄인다(시작 값: `break` 0.3 이하, `break_one` 0.45 이하. 확인 Play에서 CEO가 듣는다). 후보(에셋 id): 9119050441, 9119050772, 9119050286(셰일 깨짐), 9118588165, 9118587493(바위가 떨어져 깨짐). 조건 T15-7을 바꾸는 일이라 정보보안팀이 먼저 본다(에셋 소유 계정·종류·사용 권한, 불러오기 실패 때 조용히 넘어가는지, 미리 불러오기). `MiningFeedback`의 SFX 표와 UI 스펙 3.7을 같이 고친다(클라이언트만) |
| W4-45 | **남은 순서(CEO가 20:37에 돌아와 창을 띄웠고, 폰 묶음을 오늘 하기로 했다).** I1(844×390) → I2(640×360) → CEO가 에뮬레이터를 끈다 → G → H → C → F → 끝 검수(`verify: true`). 지연 설정을 쓰는 F를 맨 뒤에 둔다. 기기 전환은 CEO가 하고 PM이 Edit의 `CurrentCamera.ViewportSize`로 확인한 뒤 묶음을 시작한다. PC 묶음 앞에서 CEO가 Studio 제목 표시줄을 마지막으로 클릭해 두면 60fps로 돈다(안 되어 있으면 3.0의 규칙대로 15fps임을 적고 계속한다) |

### 9.7 폰 화면 켜기와 폰 묶음 IA의 결과, PM 판정 (2026-11-21 21:00~21:40)

- **폰 화면 켜는 법(CEO와 같이 확인).** Studio의 탭 줄에는 '테스트' 탭이 없다. 맨 위 메뉴 줄의 '테스트' 메뉴에서 'Device Simulator'를 누르면 3D 화면 위에 '전화 · 데스크탑 · 콘솔 · 헤드셋' 줄이 생긴다. 기기 이름을 눌러 목록을 열고 맨 아래 '디바이스 관리'에서 기기를 만든다. 끌 때는 '데스크탑' → '현재 디바이스'다.
- **기기 크기.** 시뮬레이터는 적어 넣은 크기에서 가로 1~2, 세로 21을 뺀 값을 게임에 준다. 세로가 긴 기기를 '회전'으로 돌린 방향은 Play를 켜면 풀린다(세로로 돌아간다). 그래서 처음부터 가로가 긴 사용자 정의 기기로 만들었다: `폰844` = W 845 × H 411(게임에는 843×390), `폰640` = W 641 × H 381. 플랫폼 iOS, 160 PPI. CEO의 Studio에 저장돼 있어 다음에는 고르기만 하면 된다.
- **이 기기의 화면 값(PM이 21:12 확인 Play에서 읽음).** `CurrentCamera.ViewportSize` 843×390, `TouchEnabled` true, 위 여백 58(`GuiService:GetGuiInset()`), 좌우·아래 여백 0, `Hud` ScreenGui 843×332. 문서의 캔버스 기대 750×333(위 36, 아래 21, 좌우 노치 47 가정)과 다르다. Edit에서도 `workspace.CurrentCamera.ViewportSize`가 같은 값을 주므로 PM은 Edit 값으로 기기 상태를 확인한다(843×390이면 켜진 것, 788×675 근처면 꺼진 것).
- **PM의 확인 Play에서 HUD 배율이 0.85로 굳어 있었다.** 관리 대상 UIScale 18개 가운데 8개(`Hud`·`HudFx`·`Loading`·`Settings`·`Toasts`의 Canvas, `World_GuidePin`, `World_MerchantTag`, `World_SellReceipt`)가 0.85, 10개(`Shop`의 Canvas, `World_NodeHp`, `World_FloatText` 8개)가 1.0이었다. 화면 높이 390의 터치 설계값은 모두 1.0이다. 그 Play는 CEO가 기기 크기를 고친 직후의 첫 Play였다.
- 묶음 IA(폰 843×390, 터치 동작만. run ID `wf_48050f5c-24c`, Play 2번): 항목 13개 가운데 확인 4, 일부 4, 넘김 5. G-14는 일부(동작 부분 통과). 부팅과 기준선은 앞 묶음과 같다(신호 0, 드롭 0, 오류 0). 끝 상태는 PM이 21:43에 확인했다(요약 같음, 속성 0, 지연 0, 기기는 켜진 채).
  - `user_mouse_input`이 시뮬레이터에서 진짜 터치로 들어온다(`TouchStarted`, 마지막 입력 Touch). 누르면 서버 채굴이 시작되고 떼면 `MineStop`이 1번 온다. 안 되는 것은 누른 채 걷기와 두 손가락 동작이다.
  - K7-06(터치): 손가락이 버튼 밖으로 나가도 홀드가 유지되고, 누른 채 모달을 열면 `MineStop` 정확히 1번으로 풀리며, 닫은 뒤 10초를 더 눌러도 저절로 다시 캐지 않는다.
  - K3-08: 가판 앞에서 금색 '상점'이 되고 탭이 상점을 연다. 상인과 겹치는 자리에서는 가방이 있으면 초록 '판매'(탭 한 번에 판매 1번), 비면 '상점'이다.
  - K7-02: 리스폰 뒤 점프 버튼이 같은 인스턴스이고 채굴 버튼이 그 위치를 따라간다. N1: Pin 맥동은 힌트마다 3번(약 3초)이다.
  - 배치 참고값(배율 1.0에서 읽음): 채굴 버튼 히트 128, 상시 요소 겹침 0, 상점 `Fit` 0.9875, 설정 패널 420×316(줄 창 239, 스크롤 있음).
  - **D-02 자료**: IA의 두 Play에서는 18개가 접속 1초 뒤부터 모두 1.0이었고 화면 크기도 바뀌지 않았다(PM의 0.85는 재현되지 않았다). 그런데 키보드 키를 눌러 입력 방식이 바뀌는 순간 `refresh()`가 18개 가운데 10개에만 닿았고, 닿지 않은 8개가 PM이 0.85로 읽은 8개와 같다.

| 번호 | 판정 |
|---|---|
| W4-46 | **오늘 폰 묶음은 터치 동작만 봤다(IA).** PM의 확인 Play에서 HUD 배율이 굳는 것을 보고 배치 측정을 뒤로 넘겼다. 폰 배치 측정(두 기기, UI 크기 크게, 버튼 크기 크게: K7-01, K7-03, K7-11, K8-04 작은 화면, K2-18과 G-14의 나머지)은 UIScaler를 고친 뒤의 확인 Play에서 한다. CEO가 `폰844` → `폰640` 순서로 골라 준다. K3-08의 '캐는 중이면 Mine 유지'와 G-14의 '누른 채 이동'은 도구로 못 보므로 T18M 실폰이 본다 |
| W4-47 | **D-02의 원인 자료(W4-40에 더한다).** `UIScaler.refresh()`가 관리 대상 18개 가운데 10개에만 닿는다. 닿는 10개는 다른 컨트롤러가 붙잡고 있는 것들이고(`Shop`의 Canvas, `World_NodeHp`, `World_FloatText`), 닿지 않는 8개는 아무도 붙잡지 않는 것들이다. 약한 키 표 짐작과 맞는다. PM이 읽은 0.85는 '접속 때 화면 높이가 작았다가(터치 하한 0.85) 390이 된 뒤 8개가 따라오지 못한 것'으로 읽는다(기기를 바꾼 직후의 첫 Play였다). 즉 이 결함은 설정의 UI 크기뿐 아니라 **접속 뒤 화면 크기나 입력 방식이 바뀌는 모든 경우**에 일부 화면이 옛 배율로 남는다. 폰에서 HUD가 15% 작게 나올 수 있으므로 고치기 묶음에서 반드시 고친다. 고친 뒤의 검수 방법(IA가 낸 것): 터치 상태에서 키보드 키를 한 번 눌러 18개가 모두 PC 규칙 값으로 바뀌는지, 터치로 돌아오면 18개가 모두 1.0으로 돌아오는지 본다 |
| W4-48 | **가판 앞에서도 '버튼을 꾹 누르면 캐요' 힌트가 뜬다(X-IA-01, minor, dev).** 버튼이 '상점'일 때는 탭하면 상점이 열리고 꾹 눌러도 캐지 않으니 말과 단추가 어긋난다. 고치기 묶음에 넣는다: 힌트는 버튼이 채굴(Mine)일 때만 보이고, 숨겨진 동안은 10초 창과 세션 3번 횟수를 쓰지 않는다(`ActionController`, 클라이언트만) |
| W4-49 | **폰 화면의 위 여백이 58이다.** 문서의 캔버스 기대(750×333, 693×351)는 위 여백 36을 가정했다. 실제 폰에서 위 58과 아래 안전 영역 21이 같이 빠지면 높이 390짜리 화면의 캔버스가 311이 돼 설계 최소(320)보다 작을 수 있다. 디자인팀이 고치기 묶음의 문서 작업에서 K7-01·K7-11·K8-04의 기대값을 실제 여백으로 다시 정하고, T18M 실폰 점검표에 '캔버스 크기와 위·아래 여백 읽기'를 넣는다. 시뮬레이터의 사용자 정의 기기에는 좌우 노치 여백이 없다(한계로 적는다) |
| W4-50 | **깨지는 소리는 후보 5번으로 한다(W4-44에 더한다).** CEO가 21:22에 들어 보고 골랐다: 크리에이터 스토어 에셋 9118587493 'Rock Drop On Concrete Drops Breaks 1 (SFX)'(ProSoundEffects, 1.2초). `break`와 `break_one` 둘 다 이 소리로 바꾸고 크기를 줄인다. CEO는 그 뒤 폰 묶음이 도는 중에 옛 소리가 다시 나서 놀랐다고 했다(T18이 도는 동안은 옛 소리 그대로다. 스피커를 꺼 두도록 안내했다). 확인 Play에서 CEO가 게임 안에서 듣고 높낮이·크기를 정한다 |

### 9.8 PC 묶음 G·H·C·F의 결과와 PM 판정 (2026-11-21 21:46~2026-11-22 01:10)

- 실행: run ID `wf_46d20bdb-005`, 순서 G → H → C → F, Play 10번. 네 묶음 모두 막는 결함 0, Source 변경 0(저장 필요 없음). 창은 보이지만 포커스가 없어 렌더는 내내 약 15fps였다(서버 Heartbeat은 59). 부팅은 앞 묶음과 같다(BootCheck fail 0, 서비스 14개, 노드 192). PM이 01:10에 끝 상태를 확인했다(Edit, 요약 `count=98 digest=52dbdb73 bytes=7691`, 속성 0, shared 0, 임시 0, **지연 0**, 화면 788×675, 터치 꺼짐). 보고·증거 파일과 작업 출력의 가린 대조는 0건이다.
- 묶음 G(화면·입력 1, 회차6, Play 2번, 22:39 끝): 항목 28개 가운데 확인 13, 일부 13, 불일치 2. G-04 통과(첫 스윙 5.2초), G-08 일부(패드 X는 안 봄), G-15 일부(창 포커스 잃기는 도구로 못 만든다).
  - 입력: UI 위 클릭은 채굴이 아니다. 모달(B)과 ESC 메뉴에서 `MineStop` 정확히 1번이고 닫은 뒤 저절로 다시 캐지 않는다. 상점·판매 모드에서 탭은 말풍선 0, 홀드는 1번. 채팅 입력 중 b·e는 반응이 없다.
  - 판매: 가득 찬 가방으로 E 10번에 서버 `Sell` 1번·영수증 1번·드롭 0. 빈 가방 E 10번은 전송 0, 토스트 1번(3초 쿨다운).
  - 채광 연출(15fps 조건): 서버 타격 7 = `MineHit` 7 = 타격음 7 = 스윙음 7. 깬 노드 25개 모두 `NodeBroken`이 마지막 `MineHit`보다 먼저 처리됐고, 깬 뒤 같은 노드의 퉁·숫자 한 번 더는 0이다(4a VT15-13 확인). 빈 HP 바는 0.151초에 꺼진다. 소리 14키가 모두 재생됐다.
  - 걷기 표본 다시 재기(W4-34): 서버 0.1초 표집으로 걷기 표본 438개, 높은 기준 초과 0, 서버 신호 0(같은 15fps). 묶음 A의 3개는 재현되지 않았다.
  - 화면 값: 이 PC의 위 여백도 58이다(`GuiService:GetGuiInset()`). 기본 UI 배율은 0.9375(화면 높이 675).
  - 도구 한계: `screen_capture`·`video_capture`가 월드 GUI(BillboardGui: HP 바, 떠오르는 글자, 안내 핀, 이름표, 영수증)를 그리지 않는다. 이 항목들은 속성 값으로만 판정했다.
  - 새 결함(모두 minor, dev, 클라이언트만): **G-01** PC 키 안내 글자가 줄임표로 잘린다('마우스 왼쪽 버튼을…', '판매…'. `ActionController.renderHints`가 이미 잘린 글자의 폭을 잰다). **G-02** 판매 코인 비행과 광석 칩의 출발점이 위 여백만큼 아래로 어긋난다(`HudController.worldToLayer`가 `WorldToViewportPoint` 값에서 여백을 빼지 않는다. 상인이 카메라 뒤일 때의 폴백 자리는 맞다). **G-03** 판매 뒤 가방 바가 0.5초가 아니라 0.15초에 비워지고, 가득 찰 때의 흰 번쩍이 보이지 않는다(`HudController.renderBag`. 같은 프레임에 속성이 여러 개 와서 뒤 호출이 앞 트윈을 덮는 것으로 짐작한다).
  - 판단 자료: 가득 안내 중 상인 12~14스터드 사이에서 핀·화살표·비콘이 모두 꺼진다(14 안에서 숨기는 규칙과 12 안에서 '여기서 팔아요' 핀이 켜지는 규칙 사이의 빈 구간).
- 묶음 H(화면·입력 2, 회차7과 3.4, Play 2번, 23:37 끝): 항목 21개 가운데 확인 11, 일부 8, 불일치 1, 못 봄 1. G-20 통과, G-27 통과(허용 목록 v0.4 비교 두 번 모두 unlisted 0·forbidden 0·missing 0), G-13 일부(UI 크기만 어긋남).
  - 목표 9단계를 건너뛰기 없이 실제 진행으로 끝냈다(지급 10·5·10·10·15·10·20·20·0). 상점 카드 6상태, 구매 4연타에 `ShopBuy` 1건, 목표 카드와 행동 칩, 설정 5줄, 영어 전환을 화면과 서버 값으로 확인했다.
  - 설정: 누르면 0.1초 안에 화면이 바뀌고 서버 속성은 약 1초 뒤 바뀐다. 입력 1건에 `SettingsSet` 1건, 같은 키 연타 4번은 1건, 열고 닫기만 하면 0건.
  - 맵: 제자리 점프 높이 7.31(연속 점프의 첫 번은 8.72), 키오스크 벽은 못 넘는다(발 최고 10.14, 벽 안 프레임 0), 비밀 상자 셋은 걸어서 닿는다, 노드 위에 서서 뛰어도 이동 신호 0. 가판 앞 카메라는 48방향 가운데 가판 부품 때문에 줄어든 것이 0이다(줄어든 것은 모두 게이트 탑 Shaft1 때문).
  - **D-02 원인 자료**: 접속 5.4초·70초·188초·728초 모두 18개 가운데 10개만 따라온다(첫 가비지 컬렉션이 3.4초에 있었다). 새로 만든 관리 대상은 만든 1.6초 뒤 변경에는 따라오고 30초 뒤 변경에는 따라오지 않았다. 묶음 G에서는 9개였다(`Shop` 캔버스도 빠졌다).
  - 새 결함: **H-05(major, design)** 게이트 탑 첫 칸(Shaft1 윗면, 발 높이 10.3)에 땅 모서리에서 앞으로 밀며 점프를 연타하면 2.3~2.4초 만에 올라서서 1.5초 넘게 선다(동쪽 탑 4곳 중 3곳. 서버 신호 0). 둘째 칸은 9초 안에 못 오르고, 첫 칸에서 키오스크까지는 닿지 않는다. **H-01(minor, dev)** 상점을 연 채 사면 상점 머리의 코인이 목표 보상만큼 모자라게 남는다(닫았다 열면 맞다. `ShopController.handleReply`의 코인 덮어쓰기가 이미 올라간 속성 값을 기준으로 만들어진다). **H-02(minor, design)** 잠긴 카드의 자물쇠가 카드 제목을 가린다. **H-03(minor, design)** 9단계 완료 배너의 제목 '다음 지역은 곧 열려요!'가 잘린다. **H-04(minor, design)** 문 가까이(13.5스터드)에서 HUD 위쪽 막대가 문 간판 한가운데를 가린다. **H-06·H-07(pm)** 문서 기대 문장: 제자리 점프 높이와 PC 설정 줄 수, 상점을 연 채 설정으로 가는 길이 없음(설정 단추가 딤 아래에 있다).
  - 못 본 것: 패드 선택(K4-09. 도구의 패드 키는 입력 방식을 Gamepad로 바꾸지 못한다).
- 묶음 C(정직한 15분 1회차와 회차5, Play 2번, 00:20 끝): 항목 22개 가운데 확인 16, 일부 6. G-10 통과, G-17 통과, G-16은 1회차 통과(2회차는 F).
  - 정직한 15분(지연 0, 새 Mock 프로필, 898초, 값을 바꾸는 QA 0, 깬 노드 100·판매 9·구매 3): 서버 신호·드롭·되돌림·오류 0. 목표 1~8단계가 차례대로 지급됐고 코인이 정확히 맞는다(판매 135 + 보상 100 - 구매 120 = 115. 광석 지급 100 = 깬 노드 100). 10분 뒤 설정을 바꿔도 목표 평가가 이어졌다. 걷기 7861표본에서 높은 기준 초과 0.
  - 다인 보상 서버 단위 재현(가짜 기여자): 잘못된 userId 10종은 모두 거절(노드·가방 그대로), LastHit·MostDamage 모두 노드당 지급 1회, 가짜 막타는 지급 없이 파괴만, 가방이 가득이면 타격 취소, 끝에 LastHit으로 되돌렸다. 남이 먼저 깎은 노드는 피하고, 남이 내 대상을 깨면 0.05초 만에 다음 노드로 넘어간다.
  - 노드 ID 상한(K2-13): 노드 셋을 부순 뒤 처음 두 리스폰이 가장 큰 id 둘을 받았고 그 id로 `MineStart`가 통과했다. 세 번째부터는 새 노드 없이 오류 로그 1줄이다.
  - 새 결함 **C-01(minor, pm 판단)**: 누르고 있어도 캐릭터 정면 반각 75도 밖의 노드는 고르지 않는다. 근처에 살아 있는 노드가 남아도 채굴이 멎는다(첫 홀드 12.5초 가운데 2.3초만 캤다). 설계대로다(W3-75).
- 묶음 F(회차10·11, Play 4번, 01:06 끝): 항목 12개 가운데 확인 6, 일부 3, 불일치 1, 넘김 2. G-17 통과, **G-16 실패(2회차)**.
  - 지연 설정은 0.15와 0.25만 넣었고 끝에 0으로 되돌려 읽었다. **이 설정은 서버가 보는 위치와 왕복 시간을 모두 그 값만큼 늦춘다**(서버-클라이언트 교차 시각 차 평균: 지연 0에서 180ms, 0.15에서 360ms, 0.25에서 451ms. 왕복 평균 53·353·549ms). 그래서 N-3의 1번 가지로 갔고 freeze+jump는 하지 않았다. 값은 Play가 꺼진 Edit에서 넣고 새로 켜면 첫 표본부터 먹는다.
  - K2-05(지연): 모든 서버 타격이 도착 때 소리를 한 번씩 냈다(소리 없는 타격 0, 한 타에 두 번 0). 다만 홀드 시작 스윙과 노드가 바뀐 직후 스윙의 예측 타격음이 서버 타격보다 0.2~0.37초 일찍 난다(홀드마다 1~2개).
  - K4-08(지연 0.25): 누른 카드에만 '구매 중…'이 뜨고, 탭을 바꾸면 다른 탭에는 대기 글자·스탬프·흔들기 없이 토스트와 소리만 난다. 대기 중 다른 탭의 단추가 잠기는지는 도구 속도 때문에 못 봤다.
  - 정직한 15분 2회차(지연 0.25, 910초, 깬 노드 133·판매 15·구매 3, QA 쓰기 0): 조치·되돌림·드롭·오류 0, 이동·판매 거리·채굴 거리 신호 0, 코인 정산 정확(148 + 80 - 120 = 108). 그러나 **MINE_NONODE가 83번 나와 상한 5를 넘었다.** 곡괭이 1단계 구간(0~133초)은 0이고, 한 방(2단계)이 된 뒤 홀드마다 5~6번이다. 지연 0.15에서도 2단계 3.5초 홀드에 5번이다.
  - **F-01(major, dev·정보보안 검토)**: 서버는 노드가 깨져도 다음 노드를 스스로 이어 주지 않는다(클라이언트가 `NodeBroken`을 받고 `MineStart`를 다시 보낸다). 왕복이 0.3초를 넘으면 그 사이에 보낸 이어 캐기·킵얼라이브 `MineStart`가 이미 깨진 자기 노드를 가리켜 서버가 `NodeGone`으로 거절하며 신호를 올린다. 처벌은 없지만 실제 지연이 있는 플레이어 모두에게 쌓이는 노이즈다. **F-02(minor, pm)**: K2-05 기대문('hit 소리 수와 서버 타격 수의 차이 1 이하')이 지연에서는 글자 그대로 맞지 않는다(깨는 일격에는 퉁 대신 깨짐음만 난다).

| 번호 | 판정 |
|---|---|
| W4-51 | **T18의 Play 묶음이 모두 끝났다(A·B·D·E·IA·G·H·C·F). 막는 결함 0, 게이트는 G-16 하나가 2회차에서 실패했다(F-01).** 다음 순서: 끝 검수(독립) → 고치기 묶음 4c(정보보안팀 사전 검토 포함) → 확인 Play(PC는 에이전트, 폰 화면·소리·월드 GUI는 CEO) → 지연 0.25 정직한 15분 다시 → 저장. 폰 실기 묶음(T18M)과 T19는 그 뒤다 |
| W4-52 | **G-01·G-02·G-03은 4c에서 고친다(dev, 클라이언트만).** G-01: 글자 폭을 잘리지 않은 자연 폭으로 잰다(최대 폭 320 유지). G-02: 화면 좌표로 바꿀 때 위 여백을 반영한다(폴백 자리는 그대로). `GuideController`의 가장자리 화살표가 같은 식인지 같이 보고, 같으면 같이 고친다. G-03: 판매 뒤 0.5초 비움과 가득 때 흰 번쩍(0.3초)이 다른 호출에 덮이지 않게 한다. **위 여백은 PC에서도 58이다**: W4-49를 PC로 넓힌다(문서의 36은 옛 값이다. 문서 묶음에서 PC 캔버스 기대도 고친다) |
| W4-53 | **캡처 도구가 월드 GUI를 그리지 않는 한계는 속성 값과 CEO 눈 확인으로 갈음한다.** 확인 Play에서 CEO가 볼 것: 노드 위 HP 바, 떠오르는 숫자, 상인 이름표, 안내 핀, 판매 영수증 카드가 보이는지, 곡괭이가 닿는 순간과 타격음이 맞는지(K2-16의 `IMPACT_DELAY`), 중층 나무 곁에서 월드 GUI가 잎에 가리지 않는지(X6) |
| W4-54 | **상인 앞 12~14스터드의 빈 구간을 4c에서 없앤다(dev, `GuideController`. 클라이언트만).** 목표가 상인이고 가방에 광석이 있으면 14 안에서도 핀을 숨기지 않는다(12 안에서는 지금처럼 문구만 '여기서 팔아요'로 바뀐다). 비콘과 가장자리 화살표는 지금처럼 14 안에서 숨긴다. UI 스펙의 같은 문장은 디자인팀이 문서 묶음에서 고친다 |
| W4-55 | **도구로 못 본 입력은 T18M으로 넘긴다.** 패드 X 판매(G-08), 패드로 상점 카드 고르기(K4-09)와 'A로 살 때 캐릭터가 뛰는지'(W4-27 ⑤), 시프트 락·1인칭(K9-05), 창 포커스 잃기(G-15: 코드 근거로 갈음하고 T18M에서 앱 전환으로 본다), 판매 기록의 pingMs(K3-06). 이펙트 줄이기에서의 배지 맥동·코인 알약 흔들기(K7-08)와 영어로 바꾼 뒤 숨어 있던 칩의 글자(K5-10)는 4c 확인 Play에서 본다 |
| W4-56 | **H-05(게이트 탑 첫 칸에 올라설 수 있다)는 4c에서 막는다(design).** 기준은 문서(VDZ-1)대로 '첫 칸도 못 오른다'다. 동쪽 탑의 기둥(Shaft1~Shaft3)을 덮는 투명 막이 상자(BarrierOnly, 문서가 미리 정한 FD-VDZ-1의 7.0 × 28.2 × 7.0)를 더한다. 서쪽 기둥(PillarW)도 같은 방법으로 시험해 올라설 수 있으면 같이 막는다. 규칙 값은 다른 투명 벽과 같다(BarrierOnly 하나만, CanCollide, CanQuery 끔: 카메라가 더 당겨지지 않는다). 맵 빌드 스크립트(`30_plaza`)와 검증 스크립트(`99_validate`의 BarrierOnly 위치 규칙과 기대 개수), 계획 3장 태그 표를 같이 고치고, 클라이언트 허용 목록에 새 부품이 걸리는지는 정보보안팀이 본다(걸리면 허용 목록을 올린다). 검수: 동쪽 탑과 서쪽 기둥의 땅 모서리 4곳씩에서 앞으로 밀며 점프 연타 9초, 발 최고가 받침 윗면 + 점프 높이 이하이고 받침보다 높은 곳에 선 프레임이 0 |
| W4-57 | **H-01(상점을 연 채 사면 머리 코인이 모자람)은 4c에서 W4-27 ③과 같이 고친다(dev, `ShopController`. 클라이언트만).** 응답으로 코인 덮어쓰기 값을 만들 때 코인 속성이 이미 구매 전 값과 달라졌으면 만들지 않고, 만든 뒤에도 속성이 바뀌면 바로 버린다. 검수: 상점을 연 채 사서 목표 보상이 같이 들어오는 경우 셋(가방 2단계, 곡괭이 2단계, 가방 3단계)에서 머리 코인 = 속성 = HUD |
| W4-58 | **H-02·H-03은 4c에서 고친다(design: StarterGui 템플릿, UI 스펙, UI 빌드 스크립트를 같이).** H-02: 잠긴 카드의 자물쇠를 제목 아래로 내린다. H-03: 배너 제목이 한 줄에 다 보이게 한다(글자 크기를 줄이거나 두 줄 허용. 영어 문구도 같은 눈으로 본다). **H-04(HUD가 문 간판을 가림)는 그대로 둔다**: 멀리서는 읽히고, 가까이에서는 이미 읽은 뒤다. Z5a에서 간판 높이를 볼 때 같이 본다 |
| W4-59 | **문서 기대 문장을 고친다(T19 전 문서 묶음, W4-38에 더한다).** H-06: 제자리 점프 높이 7.3, 연속 점프의 첫 번 최대 8.7, PC 설정은 5줄. H-07: 상점을 연 채 설정으로 가는 길은 없다(모달은 하나씩이고 바깥을 누르면 닫힌다. 의도로 받는다. '딤 아래 단추를 누르면 바로 바꿔 열기'는 나중 후보로만 적는다). C의 질문 1: P5-2는 노드 셋(큰 id 둘 + 소진 하나)으로 고치고 이번 결과를 통과로 받는다. F-02: K2-05 기대문을 '`MineHit`마다 도착 때 충격음(퉁 또는 깨짐) 1번, 한 타에 두 번 0, 소리 없는 타격 0, 타격과 무관한 예측음은 홀드당 2개 이하(왕복 0.35초 이상일 때)'로 고친다(W4-28의 알려진 한계와 이어진다) |
| W4-60 | **D-02의 원인은 가려졌다(약한 키 표에서 가비지 컬렉션 때 빠진다). 4c에서 `UIScaler`를 강한 참조로 고친다(W4-40·W4-47에 더한다).** 등록은 지금처럼 스캔과 `DescendantAdded`로 하고, 정리는 `refresh()` 때 PlayerGui 밖으로 나간 것을 지운다. 검수 기준: ① 접속 5초 뒤와 3분 뒤에 UI 크기를 바꾸면 18개가 모두 따라온다 ② 새로 만든 관리 대상이 30초 뒤 변경에도 따라온다 ③ 입력 방식과 화면 크기가 바뀔 때도 18개가 모두 따라온다 ④ 지운 GUI가 표에 남지 않는다. 다른 약한 표(`live`, `shakeToken`)는 같은 눈으로 보고, 연출이 도는 동안 다른 참조가 붙잡고 있으면 그대로 둔다 |
| W4-61 | **C-01(정면 반각 밖 노드는 누르고 있어도 안 캔다)은 지금은 설계대로 둔다.** 확인 Play와 T18M에서 CEO가 직접 눌러 보고 정한다. 선택지는 둘이다: 그대로 두기 / 정면에 노드가 없으면 사거리 안의 가장 가까운 노드로 넓히기. PM 권고는 넓히기다(폰에서 '누르고 있으면 캔다'가 끊기지 않아야 한다). 넓히기로 정하면 다음 고치기에서 `TargetSelector`만 고치고, 서버 검사가 거리뿐인지 정보보안팀이 먼저 확인한다 |
| W4-62 | **F-01(지연에서 정직한 한 방 채굴이 MINE_NONODE를 올린다)은 4c에서 고친다(dev 서버, 정보보안팀 사전 검토가 먼저다).** 방금 죽은 노드로 온 `MineStart`는 `NodeGone`으로 거절만 하고 신호와 점수를 올리지 않는다. 누가 깼는지는 따지지 않는다(남이 내 대상을 깬 경우도 같은 경합이다). 유예 시간과 세는 방법(점수 없는 집계 칸을 따로 둘지)은 정보보안팀이 정하고, 값은 security 레포에만 적는다. 클라이언트가 보내는 호출의 종류와 횟수는 바꾸지 않는다. G-16의 상한(5)도 그대로 둔다. 검수: ① 지연 0.25에서 한 방 곡괭이 홀드 15초 여러 번과 정직한 15분의 MINE_NONODE가 5 이하 ② 지연 0에서 0 ③ 유예가 지난 죽은 노드와 없는 노드 id로 보낸 `MineStart`는 전처럼 신호가 오른다(공격 재현 절차에 한 줄 더한다) |
| W4-63 | **G-16: 1회차(지연 0)는 통과, 2회차(지연 0.25)는 F-01 하나 때문에 실패다. 4c 뒤에 2회차를 다시 돌린다.** 지연 설정은 W4-04의 위임 그대로다(같은 설정 하나, 같은 목적: PM이나 PM이 시킨 확인 에이전트가 Edit에서 0.25를 넣고 끝에 0으로 되돌려 읽는다). 1회차를 60fps로 따로 다시 돌리지는 않는다(이동 신호 0, 서버 Heartbeat 59. 다시 돌리는 2회차 때 CEO가 포커스를 줄 수 있으면 60fps로 같이 보고, 실기기 fps는 T18M이 본다). freeze+jump는 하지 않는다(모사가 서버 위치를 늦춘다). 정체 모사가 필요한지는 T19 사전 검토에서 정보보안팀이 정한다 |
| W4-64 | **A-03(걷기 표본 초과 3개)을 닫는다.** 같은 15fps에서 G(438표본)와 C(7861표본) 모두 높은 기준 초과 0, 신호 0이다. 걷기 시작 직후 서버가 본 위치가 한 번 밀린 것이었다. 기준값은 그대로 둔다 |
| W4-65 | **받아 준 것.** 2인 분기(수령자 가방이 가득이면 막타 친 사람에게, 남 타격의 실제 확인)는 T19 G-25로 넘긴다. 정직한 15분의 건수가 어림보다 적어도 W4-21 조건을 채우면 유효하다(1회차 `MineStart` 108·판매 9·깬 노드 100, 2회차 232·15·133). K4-08의 '대기 중 다른 탭의 단추 잠금'은 확인 Play에서 포커스가 있으면 보고, 아니면 T18M이 본다 |
| W4-66 | **고치기 묶음(4c) 목록(이 줄이 가장 새 것이다).** dev 클라이언트: ① W4-27 ①(`MiningFeedback.playBreak` 가드) ② W4-27 ②(`SettingsController.onAttribute`) ③ W4-27 ③과 W4-57(`ShopController`의 코인 덮어쓰기) ④ W4-25(건수 상한) ⑤ W4-33(판매 거절 뒤 1초 잠금) ⑥ W4-40·W4-47·W4-60(`UIScaler`) ⑦ W4-41(버전 글자) ⑧ W4-44·W4-50(깨지는 소리. 못 불러오면 옛 폭발음이 아니라 타격음 파일로 대신한다) ⑨ W4-48(가판 앞 힌트) ⑩ W4-52(G-01·G-02·G-03) ⑪ W4-54(상인 앞 빈 구간). dev 서버: ⑫ W4-62(F-01). design: ⑬ W4-56(게이트 탑) ⑭ W4-58(자물쇠, 배너). 문서: W4-38, W4-42, W4-49, W4-52의 여백, W4-54의 문장, W4-59, VDOC-4. **넣지 않는 것**: E-02(디딤돌을 걸어서 오르기, Z5a), H-04(그대로 둠), C-01(CEO가 눌러 보고 정함), B-02(기록만, W4-39) |
| W4-67 | **밤사이 진행.** CEO가 01:00에 진행 상황을 물었고, PM은 01:05에 '고치기 묶음까지 밤사이 이어서 돌릴지'를 물으며 답이 없으면 11-21의 "오늘 계속 작업해"대로 이어 간다고 알렸다. 저장은 4c가 독립 검수를 통과한 뒤에 PM이 한다. 폰 화면 전환, 새 깨지는 소리 듣기, 월드 GUI 눈 확인(W4-53), C-01 눌러 보기는 CEO가 돌아온 뒤의 확인 Play에서 한다 |
| W4-68 | **CEO가 11-22 01:45쯤 작업 중단과 백업을 지시했다("작업 중단하고 내일 이어서 할 수 있게 백업해").** W4-67의 밤사이 진행은 여기서 끝난다. 끝 검수(run ID `wf_7e02be48-1a5`)와 4c 사전 검토(run ID `wf_fbf00a38-1b3`)는 PM이 멈췄고 둘 다 결과를 남기지 못했다. 다음 세션에서 둘을 처음부터 다시 돌린다. 써 둔 것: `ops/workflows/smt-wave4b-t18-smoke.js`의 `verifyExtra` 인자, `ops/workflows/smt-wave4c-preflight.js`(계획과 정보보안 구현 전 검토), `ops/workflows/smt-wave4c-fix.js`(고치기. 행 id C4-01~C4-18). Studio는 Edit이고 저장할 변경이 없다(요약 그대로, 지연 0). 저녁·밤에 Studio를 고치는 실행은 CEO의 답을 받고 시작한다 |

### 9.9 T18 끝 검수의 결과와 PM 판정 (2026-12-05 00:04~01:35)

- 다시 시작: CEO가 12-05 00:03에 "이어서 진행해"라고 했다(11-22에 멈춘 뒤 13일 만이다. 그 사이 네 레포는 바뀌지 않았다). 00:05에 새 지시를 냈다: 서브 에이전트는 Opus 5.5 최대 추론과 빠름 모드로, 최대한 많이 병렬로 쓴다(CLAUDE.md에 적었다). 00:2x에는 "걔도 동시에 작업 못해?"라고 했다(고치기 묶음도 같이 돌리라는 뜻으로 받았다. W4-67·W4-68의 '밤에는 답을 받고 시작'에 대한 답이다). 그래서 사전 검토가 끝나는 즉시 4c 구현을 시작한다(PM의 10장 검토는 구현과 같은 시간에 하고, 저장과 커밋은 구현이 검수를 통과하고 PM이 확인한 뒤에 한다).
- Studio(12-05 00:06): 스크립트 요약은 그대로다(`count=98 digest=52dbdb73 bytes=7691`). `game.PlaceVersion`이 173이고(11-21에 PM이 저장한 것은 169) `StarterGui.ShowDevelopmentGui`가 true다. 끝 검수의 Edit 온전성 확인이 내용 변화가 없음을 확인했다: Studio 요약 = dev 미러 요약, 99_validate PASS 53 / FAIL 0, snapshot 열두 곳·맵 지문·태그·UI 트리 323줄이 저장본·레포와 같다.
- 끝 검수 실행: `ops/workflows/smt-wave4b-t18-verify.js`(새 스크립트. 여러 에이전트로 나눠 본다), run ID `wf_3de261b6-3bb`, 에이전트 17(묶음 보고 대조 9, 항목·게이트 집계 1, 결함 목록 대조 1, PM 판정 반박 검토 3, Edit 온전성 확인 1, 확인 Play 1, 종합 판정 1), 00:11~01:26. **판정 pass: T18 시험은 제대로 됐다.** T18 묶음을 다시 돌릴 시험은 W4-63(4c 뒤의 2회차) 말고 없다. 결과 파일은 세션 임시 폴더의 `pm9/t18/T18-VERIFY-report.json`과 `pm9/t18/verify-<이름>.json`이다(커밋하지 않는다. 가린 대조 0건).
- 게이트 G-01~G-20: 통과 14(G-01~06, 09~12, 17~20), 일부 5(G-07·08·13·14·15), 실패 1(G-16: 1회차 통과, 2회차는 F-01로 실패). 승인 기준 넷 가운데 3·4는 충족이고 1·2는 '일부·실패마다 원인·담당·계획'으로 넘어가는 상태다.
- 확인 Play(12-05): 부팅은 앞 묶음과 글자까지 같다. 천 가방 15코인 → 코인 30·용량 13, 서버 dtP95 18ms. H-01을 다시 봤다(천 가방을 산 뒤 상점 머리 20인데 실제 30, 힌트 줄의 부족액도 틀리게 나온다). 6초 홀드가 돌 4개 뒤 멎었다(C-01).
- 끝 검수가 낸 문제는 47건이다(blocker 1, major 14, minor 32). blocker는 F-01 하나다: W4-23('정직한 플레이의 보안 신호 실패는 T18M 게시를 막는다')에 따른 것이고 이미 4c에 들어 있다. PM 판정에 대한 반박 가운데 major가 9건이다(W4-33, W4-39, W4-41, W4-44·W4-50, W4-46·W4-47, W4-49, W4-51, W4-62와 새로 찾은 위험 VT18-01). 원인이 묶음 보고와 다르게 확인된 결함: F-01, D-02, E-01, A-02, B-02, C-01의 근거, F-02.
- 아직 아무도 안 본 위험 셋: 지연에서 판매 모드 가장자리와 점프 판매(판매 거리 신호), 지연에서 부활 직후 이동 신호, 대상이 있는 홀드 중에 걷기가 막히는지(VT18-02). 셋째는 4c 보완 워크플로의 탐침 Play가 먼저 가른다.
- 4c 보완 워크플로(`ops/workflows/smt-wave4c-recon.js`, run ID `wf_bcd8ce26-f88`, 01:33 시작, 에이전트 8): 탐침 Play 1번, 새 행 C4-19의 계획·반박·보안 검토·통합, 끝 검수 대조 셋(행 보완, PM 판정 정정 초안, 확인 Play에 더할 것). 아래 표의 W4-69~W4-80은 PM이 끝 검수를 읽고 먼저 정한 것이고, W4-81~W4-104는 보완 워크플로의 초안을 PM의 답에 맞춰 고친 것, W4-105~W4-112는 12-05 오전에 PM이 4c 계획의 질문에 답한 것이다(표 아래 9.9.1 고쳐 읽기, 9.9.2 넘김, 9.9.3 문제 47건과 닫는 판정).

| 번호 | 판정 |
|---|---|
| W4-69 | **깨지는 소리 에셋과 스캐너.** 새 깨짐 소리의 에셋 id(10자리)는 RT-57 스캐너의 digits8 규칙에 걸린다. 숫자를 밑줄로 끊거나 계산해 스캐너를 피하지 않는다. 방식은 둘 가운데 정보보안 사전 검토가 정한 쪽으로 한다: (가) 숫자를 스크립트에 쓰지 않는다(SoundService 아래 Sound 인스턴스에 SoundId를 속성으로 두고 Sfx가 이름으로 찾는다) (나) 스캐너에 승인된 에셋 id만 빼는 좁은 예외와 시험 사례를 더한다. 정보보안 검토가 정하지 않았으면 (가)로 한다. 작업 에이전트는 스캐너와 허용 목록을 고치지 않는다. |
| W4-70 | **P9와 위 여백.** 터치 배율 상한(P9)은 이번 4c에 넣지 않는다. 폰 배치 측정 뒤에 정한다. 디자인팀은 캔버스 기대값을 위 여백 58 기준 두 벌(확인 Play의 사용자 정의 기기 / T18M 실폰)로 문서에 적는다(C4-18). 실폰에서 여백을 읽는 방법은 T18M 점검표에서 정한다(이번에 새 로그 줄을 넣지 않는다). |
| W4-71 | **TouchLayout.** UIScaler를 고치면 Hud.Canvas.Scale이 접속 중에 처음으로 바뀐다. UIScaler 행(C4-10)을 맡은 단위가 TouchLayout에 Scale 값 변경 연결 한 줄을 더한다(ShopController가 쓰는 방식. TouchLayout을 그 단위의 소유에 넣는다). 검수: UI 크기를 바꾼 직후와 화면 크기가 바뀐 직후 ActionButton 중심이 TouchLayout 식 값과 같고 SideMenu·TouchHint와 겹치지 않는다(K7-02). 9.7의 K7-02 '확인'은 '일부'로 고쳐 읽는다. 폰 배치 측정은 에이전트가 값으로 하고 CEO는 기기만 바꾼다. UIScaler의 정리는 refresh 때 PlayerGui 밖으로 나간 것을 지우는 것에 더해 그 UIScale이 없어질 때(Destroying)도 지운다. refresh마다 PlayerGui 전체를 다시 훑는 방식은 쓰지 않는다. |
| W4-72 | **판매 거절 뒤 잠금, W4-33 정정.** A-02의 드롭은 직접 전송 시험분이다. 잠금은 OK가 아닌 모든 SellResult(TooFar·Empty·Unreachable·Busy) 뒤 1초로 하고 잠금 칸은 ActionController 한 곳에 둔다(탭·E·X가 같이 쓴다). 서버로 가는 호출 수를 줄이는 고침이라 4장 조건의 예외다(정보보안 사전 검토가 승인하고 Sell 속도 제한과 맞는지 본다). 확인: Edit에서 판매 허용 순수 함수 사례, Play에서 거절을 만든 뒤 실제 E 입력 연타로 전송 간격 1초 이상·드롭 0. |
| W4-73 | **버전 글자, W4-41 정정.** 버전 글자는 LoadingController._versionParts(로딩 화면)와 SettingsController의 versionArgs(설정 꼬리) 두 곳이 따로 만든다. 둘 다 같은 규칙으로 고친다: JobId에 0이 아닌 16진 글자가 하나도 없으면(빈 문자열 포함) studio. 0이 이어진 GUID 글자를 코드와 시험 사례에 그대로 쓰지 않는다(digits8). SettingsController 쪽은 짝 행 C4-11b로 두고 SettingsController를 맡은 단위가 고친다. |
| W4-74 | **순서, W4-51 정정.** T18 진행을 막은 결함은 0이다. T18M 게시를 막는 것은 F-01 하나다(W4-23). 순서: 4c(정보보안 사전 검토) → 4c 독립 검수 → PM 저장 → 확인 Play(이 안에서 정보보안팀이 다시 돌릴 공격 재현 벡터와 소리 에셋 조건을 Client 데이터모델로 재현하고 모두 막혀야 통과) → 지연 0.25 정직한 15분 2회차 → 고친 것이 있으면 다시 검수·저장 → T18M. 정보보안 재현이 통과하기 전에는 T18M 게시를 하지 않는다. |
| W4-75 | **확인 Play에 더할 것.** 판매 모드 가장자리(걸어 들어오며 E, 점프 중 E, 턱 위. 지연 0과 0.25), 대상이 있는 홀드 중 걷기, 지연에서 부활 직후 세 가지(누른 채 사망, 곧바로 걷기, 상인 앞 E), 2회차의 H-2 변주 최소 횟수, 터치 '가득' 버튼 빨강, 효과음 끄기가 약 1초 안에 먹는지, F-01의 MineStart/깬 노드 비율과 15초당 깬 노드 수. 끝 검수가 찾은 '아무 묶음도 안 본 작은 부분'은 하나하나 넘길 곳(4c 확인 Play, T18M, T19, 코드 근거 인용)을 정한다. |
| W4-76 | **C-01, W4-61을 다시 정함.** **자동 조준을 넓힌다. 4c에 새 행 C4-19로 넣는다.** 끝 검수가 근거를 더했다(정직한 2회차가 목표 8단계를 못 끝냈다. 확인 Play에서 6초 홀드가 돌 4개 뒤 멎었다). TargetSelector.pick에서 마우스 광선·유지·원뿔 후보가 모두 비었고 캐릭터가 서 있을 때만 사거리 안 전체를 같은 점수식으로 고른다. CEO가 위임한 방식대로 PM 권고를 채택한 것이고, CEO가 확인 Play에서 눌러 보고 되돌릴 수 있다. C-01의 근거 문장은 묶음 C의 Play 2 측정과 F 2회차로 바꿔 읽는다. |
| W4-77 | **H-01을 major로 올림.** 상점 코인 덮어쓰기의 비교 기준은 구매를 보낼 때의 Coins 속성 원값이다. 영향은 머리 코인뿐 아니라 카드 상태·힌트 부족액·열 때 탭 고르기까지다. 검수: 보상이 같이 오는 구매 셋 뒤 상점을 연 채 탭을 바꿔 카드 상태와 힌트 부족액이 속성 기준과 같다. 보상 없는 구매, 0.5초 간격 연속 구매, 닫힌 사이 응답에서도 머리 코인 = 속성 = HUD. |
| W4-78 | **H-05 보완.** 막이 상자는 Plaza.Gate 안에 넣는다. 99_validate에 '설 수 있는 면에서 한 번 더 뛰어 닿는 면' 검사를 더하고 BarrierOnly 기대를 11에서 12로 고친다. 서쪽 기둥은 치수로 오를 곳이 없으면 그 결론을 적는다. '질의를 끄면 카메라가 더 당겨지지 않는다'는 값으로 검수한다(탑 근처 두 자리 12방향 카메라 거리가 고치기 전과 같다). 검수 기준은 '발 최고 ≤ 땅 높이 + 설계 점프 높이, 받침 높이 이상에 선 프레임 0'이다. |
| W4-79 | **F-01의 원인 문장과 조건 예외, W4-62 정정.** 원인은 킵얼라이브가 아니다. 노드가 깨질 때 오는 MineState Idle이 클라이언트가 그 사이 다음 노드로 보낸 MineStart 기록을 지워 같은 노드로 MineStart를 한 번 더 보내고, 한 방 곡괭이면 서버가 그 노드를 이미 깬 뒤라 거절과 신호가 난다. 이 행은 4장 고치기 묶음 조건과 T18-C07의 예외다(PM 승인, 정보보안팀 확인): SecurityConfig에 유예 키 한 칸을 더할 수 있고, 점수 없는 집계 칸을 두면 그 이름 하나만 허용한다. 값은 코드와 security 레포 검토 파일에만 둔다. 보안 기준서 신호 표의 MINE_NONODE 정의를 같이 고친다(정보보안팀). 클라이언트의 중복 전송을 없애는 고침은 T19 뒤 후보로 적는다. 검수에 MineStart/깬 노드 비율과 15초당 깬 노드 수를 더한다. |
| W4-80 | **B-02 설명, W4-39 정정.** B-02의 원인은 부활 텔레포트의 건너뛰기 구간이다(설계대로). 서버 거절 3번과 클라이언트가 거절된 노드를 잠깐 빼는 규칙이 겹쳐 약 1.7초 늦게 이어진다. 기록만 한다. |
| W4-81 | **소리 에셋 방식, W4-69 보탬.** (나)로 정한다(정보보안 사전 검토 SEC-D가 질문 Q-03의 ①로 권했고 W4-109가 고쳐서 받았다. 4c 통합 절 CA도 그 모양으로 짰다). 에셋 주소는 `MiningFeedback`의 지역 상수 한 줄에만 둔다(`break`·`break_one` 등록과 미리 불러오기가 같이 쓴다). 못 불러올 때 대신할 소리는 `Sfx.register`의 선택 칸 fallback으로 둔다(W4-105). RT-57 스캐너 v1.3(그 모듈의 정확한 글자만 빼는 좁은 예외와 자체 시험 사례)은 확인 Play 앞이 아니라 4c 구현과 같은 시간에 정보보안 단위가 Studio Edit에서 올린다(W4-109). 4c의 독립 검수와 완결성 점검은 스캐너 상태 파일을 읽어, v1.3이 확정됐으면 v1.3으로 FAIL 0을, 아니면 커밋본 v1.2로 '그 상수 한 줄만 FAIL 1'(조건 C4-A07의 알려진 `digits8`)을 통과로 읽는다. 4장의 '고친 파일 RT-57 FAIL 0'의 예외는 이 한 줄뿐이다. 확인 Play의 RT-57 판정은 v1.3으로 FAIL 0이다. W4-44·W4-50·W4-69를 이 에셋 하나에 대한 조건 T15-7 예외 승인 기록으로 읽는다(다른 에셋은 같은 절차로 다시 승인한다). 검수: 확인 Play에서 두 키 소리의 `IsLoaded`·`TimeLength`를 값으로 읽고 효과음 14키 재생(K7-10)을 다시 본다. 코드 주석(`Sfx` 머리, `MiningFeedback`의 T15-7 주석)은 C4-03에서 고치고, UI 스펙 3.7은 4c가 끝난 뒤 PM이 CA 결과를 보고 더한다(W4-108). |
| W4-82 | **판매 거절 뒤 잠금의 나머지, W4-72 보탬.** ① 판매가 성공해 가방이 0이 된 직후의 E 연타가 '팔 것이 없어요'와 거절음을 낸다(VT18-03. `ActionController.onInteract` 650~668줄은 가방이 0이면 잠금과 상관없이 바로 경고한다). C4-06에 같이 넣는다(W4-105): 같은 단위가 마지막 판매 전송(`S.lastSellAt`)부터 1초 안에는 빈 가방 경고를 내지 않는다(C4-06의 1초 지역 상수를 같이 쓴다. 새 Config 칸 0, 서버 호출 0). 확인: Edit 사례(판매 직후 1초 안의 빈 가방 E는 경고 0, 1초 뒤는 경고 1)와 Play(가득 판매 직후 E 연타에 토스트 0). ② 정보보안 사전 검토 조건 C4-S05의 'TooFar·Empty'는 W4-72·W4-105대로 'OK가 아닌 모든 SellResult'로 읽는다(보내기를 줄이기만 하는 방향이라 C4-S01·C4-S05의 뜻 안이다). 시험 이음매 `ActionController._onSellResult`는 허락됐다(W4-105). ③ A-02 보고의 위치 'MiningInput'은 틀렸다. 판매 입력은 `ActionController`(`_sellAllowed`·`_trySell`·`sendSell`)이고, 거절을 받는 곳은 `SellReceipt`·`HudController`다(4c 뒤에는 `ActionController`도 받는다). ④ QA 판매 명령의 거절도 같은 SellResult로 와서 클라이언트를 1초 잠근다. 확인 Play에서 QA 판매 거절 바로 뒤에 E·탭을 누르는 단계는 1초 넘게 기다린다. ⑤ 문서: UI 스펙 5.6.1의 두 잠금은 D 절(C4-18)에 들지 않았으니 4c가 끝난 뒤 PM이 CA 결과를 보고 더한다(W4-102). 웨이브 3 결정 2.3·2.4의 `Sell`·`SellResult` 줄, 조건 T16-1의 '잠금은 탭·E·X가 같이 쓴다', 계획 부록 A-T16, 이월 K3-04 절차(직접 FireServer → 입력 도구)는 T19 전 문서 묶음에서 고친다. |
| W4-83 | **부활 직후, W4-80 보탬(W4-39의 나머지).** ① W4-39의 '조용한 1초는 서버 거절이 정직한 입력에서는 나오지 않으므로 받아들인다'는 근거가 F-01과 어긋난다. 이렇게 읽는다: 조용한 시간은 `NotEquipped`·`Dead`·`Timeout` 같은 사유에만 걸리고 `OutOfRange`·`NodeGone`에는 걸리지 않아 정직한 입력에서는 드물다(받아들인다는 결론은 그대로). ② 원인은 코드로 읽혔다(부활 이동이 `MovementGuard.teleport`로 건너뛰기 구간을 걸고, 그동안 `verifyCore`가 점수 없이 거절해 `startMining` ④가 `OutOfRange`를 낸다). 그래서 정보보안팀의 T19 사전 검토는 원인 확인이 아니라 '건너뛰기 구간과 부활 직후 신호를 낼 수 있는 `verifyNow`의 처리'를 본다. 같은 구간 안의 판매가 신호 없이 `Unreachable`로 거절되는 것은 W4-110대로 받아들인다. ③ 남은 위험(지연이 있으면 부활·리셋 직후 서버 위치가 건너뛰기 구간보다 늦게 맞춰져 `MineStart`·`Sell`의 위치 확인이 정체를 쌓을 수 있다)은 Play로 확인하지 못한 가능성이다. W4-75의 지연 부활 시험 세 가지에서 `OutOfRange`·`Unreachable` 거절 수, `MOVE_*` 신호, 되돌림을 적는다. 신호나 되돌림이 나면 정보보안팀이 정하고, W4-23에 따라 그동안 T18M 게시를 하지 않는다. ④ `resetProfile`로 코인 0 상태를 만들어 시험해도 된다(묶음 D·E도 같다). 그 뒤 속성은 옛 값이고 `state.quest.ladder`는 다시 접속할 때까지 빈 값이다(진행은 Base9로 된다). 서버 상태는 `state`로 읽는다. |
| W4-84 | **F-01의 실제 망과 값의 자리, W4-79 보탬.** ① 이 순서는 Studio 지연 모사에서만 봤다. 실제 망(실폰, 먼 지역)에서도 같은지는 확인되지 않았다. T18M과 그 뒤 테스트용 게시본(T19·T20 실기기)에서 MineStart/깬 노드 비율과 `MINE_NONODE`·`stop_NodeGone`을 읽는다. 정보보안 사전 검토대로 테스트용 게시본은 TestLog 레코드(플레이어별 `counts`·`sec`)로 읽고, 그 기록이 없는 판이면 T18M 점검표에서 읽는 법을 정한다(새 로그 줄은 만들지 않는 것이 기본). 실폰에서 `MINE_NONODE`가 남으면 정보보안팀이 유예 값을 다시 정한다(값은 W4-109가 정한 자리에만 둔다). ② 유예 키는 `SecurityConfig.Mining.DEAD_NODE_GRACE` 한 칸과 validate 한 줄이다(W4-109 Q-01). 죽은 시각은 `NodeService.damageNode` 파괴 가지의 한 줄과 NodeRecord 칸 하나로 적는다(W4-109 Q-02). 길이는 두 경로(자기 한 방 뒤 같은 노드로 한 번 더 간 `MineStart`, 남이 내 대상을 깼을 때 왕복만큼 늦게 닿는 `MineStart`)를 덮게 정했다. 값은 SecurityConfig Source와 그 미러(dev 레포), security 레포 검토 파일에만 두고, 기준 문서·보고·노션·hq 계획에는 키 이름만 적는다(W4-109). 점수 없는 집계 칸은 새로 두지 않는다(정보보안 사전 검토 1.4: '지연 탓 거절'은 `stop_NodeGone`과 `MINE_NONODE`의 차로 읽는다). ③ 검수 ④의 MineStart/깬 노드 비율과 `stop_NodeGone`은 고치기 전 값(1.74, 83)과 나란히 적고, 서버만 고치므로 이 둘이 줄지 않는 것이 정상이다. 검수 ⑤의 15초당 깬 노드 수로, 늦게 온 Idle이 살아 있는 다음 노드를 1초 후보에서 빼는 공백(코드로 본 가능성)이 있는지 가린다. 클라이언트의 중복 `MineStart`는 4c에서 고치지 않고 다음 계약 개정 후보로 적는다(W4-109 Q-04). |
| W4-85 | **판매 가장자리와 홀드 중 걷기의 결과 처리, W4-75 보탬(VT18-01·VT18-02).** (가) 판매 모드 가장자리: 클라이언트는 자기 위치로 판매 모드를 켜고 서버는 서버가 본 위치로 거리를 재며, 지연 0.25에서 서버가 본 위치는 약 0.45초 늦다. 지연 0은 탐침에서 거절·신호 0이었고 턱 위는 '해당 없음'으로 닫았다(W4-110). 남은 것은 지연 0.25다: 걸어 들어오며 누른 E에 판매 거리 신호가 나면 T18M을 막는 문제로 보고(W4-112), 점프 중 E에서 `SELL_RANGE`가 G-16 상한표를 넘거나 되돌림이 나도 W4-23에 따라 T18M 전에 막는 문제로 본다. 둘 다 dev·정보보안팀이 정한다(판매 거리 여유 값은 security 레포에서만 다룬다). `TooFar` 거절만 나면(걸어 들어오며 E는 신호 0, 점프 중 E는 신호가 상한 안) W4-72의 잠금이 연타를 줄이는 것으로 받는다. 이 시험은 정직한 2회차의 H-2 판매 경계 3번과 따로, 다른 Play에서 한다. (나) 대상이 있는 홀드 중 걷기: 탐침이 갈랐다(W4-110). 키보드로는 걷고 MoveTo로 움직이는 이동만 끊기므로 VT18-02는 minor로 내리고 4c에 넣지 않는다. W4-46의 '누른 채 이동'(G-14)은 T18M에서 실폰으로 본다. 확인 Play에서는 홀드 중 이동을 키 입력으로 하고, 터치에서는 홀드를 유지한 채 키보드 W로 가판 10스터드 안에 들어가 Mine이 유지되는지(서버 채굴이 이어지고 `MineStop`이 늘지 않음)를 서버 값으로 본다(키를 누르면 채굴 버튼이 숨는다). |
| W4-86 | **폰 측정과 UIScaler 검수의 나머지, W4-71 보탬.** ① 폰 배치 측정의 단추는 `instance_path`로 누르고, 측정 중에는 키보드 키를 쓰지 않는다(누르면 입력 방식이 키보드로 바뀌어 채굴 버튼이 숨고 배율 규칙이 PC 식이 된다). 시뮬레이터의 `user_mouse_input`은 요소 중심보다 위로 들어가 높이가 작은 단추는 빗나갈 수 있다(묶음 IA 메모). ② 코인 비행 출발점의 배율(`UIScaler.current()`)이 HudFx 레이어 배율과 같은지 한 번 읽는다. ③ W4-60 ④('지운 GUI가 표에 남지 않는다')는 Play에서 읽을 수 없다(모듈의 지역 표이고 Play에서 require한 것은 다른 사본이다). Edit 사본 시험(가짜 `playerGui`로 `bind`)으로 본다. 이음매가 꼭 필요하면 PM이 하나만 허락하고 10장 newNames에 적는다. ④ D-02가 4c에서 빠지면 T18M 실폰 HUD가 틀어지므로 그때는 blocker로 올린다. ⑤ 터치 기기에서 키 하나만 눌러도 배율 규칙이 PC 식으로 바뀌는 것(VT18-05)은 4c에서 바꾸지 않는다. D-02를 고치면 키보드가 붙은 태블릿에서 키를 누를 때마다 HUD 전체가 줄었다 커지게 되지만, W4-60 ③의 기대를 그대로 두고, 디자인팀이 UI 스펙 2.3에서 배율 규칙을 마지막 입력이 아니라 `TouchEnabled`와 화면 크기로 정할지 T19 전에 판단 자료로 낸다. ⑥ W4-71의 'UIScale이 없어질 때(Destroying)도 지운다'는 PlayerGui의 `DescendantRemoving` 연결 하나로 한다(UIScale마다 연결을 만들지 않는다. W4-106). |
| W4-87 | **C-01의 나머지, W4-76 보탬.** ① '자리가 부족해요' 칩의 후보도 자동 조준과 같은 규칙을 받는다(C4-19 계획: 칩 후보도 같은 `bestAssist`를 쓴다). 시프트 락·1인칭(MouseBehavior가 LockCenter)일 때는 넓히지 않는다(W4-111). ② 확인 Play에서 CEO가 C-01을 눌러 볼 때 '걸어와서 바로 누르기'도 해 본다. 에이전트는 `state.remote`의 `MineStart` 수와 `MineState` 사유로 VT18-17(걷기 직후 첫 3초 홀드 4타)이 조준 때문인지 서버 위치 지연 때문인지 가른다. G-05 판정은 그대로다. ③ 서버 `startMining`·타격 루프에는 방향 검사가 없다(끝 검수와 C4-19 계획이 코드로 확인). 그래서 넓혀도 서버와 부딪히지 않고 정보보안 확인은 짧다. ④ CEO가 되돌리면 C-01은 minor로 내리고 C4-19를 되돌린다(C4-19 계획: `readEnv`의 standing 한 줄). 되돌리는 때(다시 검수·저장해 T18M 전에 하는지, T18M 뒤로 미루는지)는 PM이 정한다(C4-19 계획의 질문 5). 그때 '몸을 돌려 보세요' 같은 힌트는 새 문자열 키가 필요하니 따로 정한다. |
| W4-88 | **막이 상자의 나머지, W4-78 보탬.** ① W4-56의 괄호 '(CanQuery 끔: 카메라가 더 당겨지지 않는다)'의 이유는 확인되지 않았다. 끝 검수가 인용한 엔진 문서 설명으로는 CanQuery는 CanCollide가 꺼진 파트에서만 효과가 있고, 카메라가 안 당겨지는 것은 투명도 때문일 수 있다(Studio로 확인하지 못했다). 결과는 W4-78의 값 검수(탑 근처 두 자리 12방향 카메라 거리)로 본다. ② 같은 가정이 정보보안 조건(서버 지면 광선이 질의를 끈 상자를 못 본다는 C4-B05의 근거)과 보안 기준서 SB-MV-15에도 있다. 어느 쪽이든 '막이 상자 윗면과 서쪽 기둥 몸통 위에 정직한 길로 닿지 못한다'가 지켜져야 한다(W4-78의 검사). 정보보안팀이 T19 사전 검토에서 'CanCollide 투명 벽 윗면이 서버 지면 광선에 맞는지'를 Play로 한 번 보고, 맞으면 SB-MV-15 문장을 고친다. ③ 검수 기준: 동쪽 탑(상자가 받침을 덮는다)은 W4-108대로 W4-78의 '발 최고 ≤ 땅 높이 + 설계 점프 높이'로 판정하고 행 계획의 값('받침 윗면 + 점프 높이')도 같이 적는다. '받침 높이 이상에 선 프레임 0'은 두 곳 모두 '받침 윗면보다 높은 곳에 선 프레임 0'으로 읽는다(받침 위에 서는 것은 된다). 서쪽 기둥(상자 없음)은 받침 위에서 뛸 수 있으니 발 최고를 '받침 윗면 + 설계 점프 높이'와 견준다. 서쪽 기둥에서 받침 윗면보다 높은 곳에 서면 막이를 다음 고치기에 넣는다(W4-56). ④ BarrierOnly 태그가 빠지거나 둘이면 BootCheck의 CanQuery 행이 fail이 된다. C4-15 검수에 BootCheck 요약을 넣는다. 9.4 'T18 시작 값'·이월 4.2의 9번·K9-08의 BarrierOnly 기대는 W4-102대로 고친다. |
| W4-89 | **G-01·G-02·G-03, W4-52 정정.** G-01: 폭은 UIScale·잘림과 무관한 dp로 잰다. 방법은 CA 절의 ①+②다(W4-105 Q-CA5: ① `TextService:GetTextSize`로 잰 자연 폭 ② 잘림을 잠깐 끄고 읽은 `TextBounds` ÷ 화면 배율, 둘 가운데 큰 값). 기다리는 함수(`GetTextBoundsAsync`)는 쓰지 않는다(`renderHints`는 판매 모드에서 짧은 간격으로 불린다). 검수: UI 크기 작게·보통·크게와 이 PC의 기본 배율(0.9375)에서 한국어·영어 안내와 '판매 +10'에 '…'가 없다. 같은 폭 계산을 쓰는 키캡 폭과 `ToastController.fitChip`은 같은 눈으로 보기만 한다(`ToastController`는 4c 범위 밖이라 틀리면 다음 고치기). G-02: 'GuideController의 가장자리 화살표가 같은 식이면'은 '같은 식이다. 같이 고친다'로 읽는다. `HudController.worldToLayer`와 GuideController 화살표를 둘 다 `WorldToScreenPoint`로 바꾸고 레이어 `AbsolutePosition` 빼기는 그대로 둔다(`GetGuiInset`을 따로 빼는 방법과 섞지 않는다). 여백은 코드가 엔진 값으로 읽고 문서의 58은 예로만 적는다. 검수: 상인이 보일 때 첫 Fly 자리, 상인을 등졌을 때 폴백 그대로, 위·아래 가장자리 목표의 화살표 자리. 디자인 문서(UI 스펙 5.5.2 의사코드·규칙 11·10장 확인 목록 5번)는 C4-18에서 고친다. 폰 측정에서 겹치면 배율 식의 높이 기준(화면 전체 → 여백을 뺀 캔버스)을 P9와 같이 고치기 후보로 올린다(W4-70). G-03: 원인이 코드로 확인됐다(같은 프레임의 `BagKg`·`BagFull` 두 신호로 `renderBag`가 두 번 불려 0.5초 비움을 기본 트윈이 덮고, 흰 번쩍 중에 색을 바로 쓴다). 시험 이음매 `HudController._barPlan`(순수 판정 함수)을 허락한다(W4-106). 검수는 20Hz 이상 표본으로 하고 같은 모양인 `renderBadge`도 같은 눈으로 본다. |
| W4-90 | **가판 앞 힌트, W4-48 정정(X-IA-01).** 첫 안내는 그 입력으로 지금 캘 수 있을 때만 보인다: 터치 `TouchHint`는 Mine일 때만, PC·패드 `KeyHint`는 Mine·Shop일 때만 보이고 그 밖에는 창을 멈춘다(W4-105 Q-CA4 (라). PC는 가판 앞에서도 마우스로 캔다. 끝 검수의 'PC·패드 KeyHint는 지금대로'는 이렇게 고쳐 읽는다). 숨은 동안은 창을 멈추고 다시 보일 때 남은 시간만 이어 보이며 횟수를 늘리지 않는다. 모달·로딩(Hidden)도 같은 규칙이다. 그래서 이월 K2-02의 판단 자료('모달을 여닫을 때마다 3번 가운데 하나가 준다')는 '주지 않는다'로 답한다. Edit 사례: 가판 범위에 선 채 첫 창 시각을 넘긴 뒤 나오기, Shop ↔ Mine 왕복 다섯 번에 shows 3 이하, PC 입력 사례는 CA 절의 (라) 기대값(가득·판매 모드에서는 숨는다)을 쓴다. C4-04·C4-05·C4-06은 같은 파일이라 한 단위에서 합쳐 넣는다. 터치의 '첫 스윙에 숨는다'는 PC와 같은 플래그라 묶음 G의 G-04로 갈음한다. C-OBS2(PC 가판 앞 '[B] 상점' 안내)는 넣지 않는다(묶음 G: PC에서는 말과 동작이 어긋나지 않는다). UI 스펙 5.3.5의 '언제' 문장은 4c가 끝난 뒤 PM이 CA 결과를 보고 더하고(W4-108), 이월 K2-02의 기대 문장은 T19 전 문서 묶음에서 고친다. |
| W4-91 | **NorthEastLedge 디딤돌, W4-42 정정(E-02).** '묶음 H는 K8-07을 점프 기준으로 본다'는 틀렸다(H 보고에 K8-07이 없다). K8-07은 묶음 E 근거로 '확인(점프 기준)'으로 닫는다. Z5a에서 걸어 오르게 만들 때의 기준은 '모든 칸의 오름이 걸어서 오른 실측값 이하'다. 지금 근거는 한 칸 한 번의 실험뿐이니 폭 6에서 오름 1.0 칸도 다시 재고, 칸 사이 틈을 넣고, 체형 둘 이상·여러 방향으로 잰다. `99_validate`의 걷기 사슬 검사(한 칸 상한·폭 하한)도 Z5a에서 디딤돌과 같이 넣는다(지금 넣으면 지금 디딤돌이 FAIL이 된다). 문서: 레벨 디자인 6.3은 C4-18에서 고치고, z5 문서 점검 4번·기준 문서 3.4와 9.4의 K8-07 줄·이월 K8-07은 T19 전 문서 묶음에서 고친다(W4-108). 디딤돌을 바꾸면 Secrets 해시·자손 수·허용 목록 DISABLED 수·맵 지문이 같이 바뀐다(허용 목록은 정보보안팀). |
| W4-92 | **상점 자물쇠·배너·문 간판·넘김 단추, W4-58 정정.** H-04: 'Z5a에서 간판 높이를 볼 때 같이 본다'는 지운다(Z5a는 숨은 상자 작업이다). 폰 배치 측정(W4-46·W4-71)에서 RockGate 앞 간판이 HUD에 가리는 거리를 같이 잰다. 폰에서 문 앞 15스터드 밖에서도 가리면 간판 높이를 디자인 고치기로 올린다(간판을 낮추는 편이 HUD를 바꾸는 것보다 영향이 작다). H-03: W4-58대로 템플릿만 고친다(글자 크기 줄이기·두 줄 허용). 문구를 제목·부제로 나누는 안은 새 문자열 키가 생겨 쓰지 않는다. 가방 가득 배너 제목도 같이 작아지는 것은 받아들이고 CEO가 확인 Play에서 본다(W4-108). H-02: 자물쇠의 자리·크기는 C4-16 통합 절이 정한다. 확인 Play에서 잠긴 카드를 한국어·영어로 열어 겹침을 값으로 재고 흐림과의 대비를 본다. VP-02(구매 뒤 카드 줄이 넘어가면 왼쪽 넘김 단추가 첫 카드 글자 앞부분을 가림): UI 스펙의 '스크롤러 가장자리에 겹쳐 표시'대로라 4c에 넣지 않고 CEO 눈 확인 목록에 둔다(W4-108). 거슬리면 T19 전 고치기로 한다(카드 줄 좌우에 단추 폭만큼 여백, 또는 넘긴 뒤 스크롤 위치를 단추 폭만큼 안쪽). |
| W4-93 | **소리 세기와 점프 문장, W4-59 보탬.** F-02: 깨는 일격의 퉁+깨짐 한 쌍(같은 `MineHit`, 0.1초 안)은 1번으로 센다. 도착 순서에 따라 깨짐만 나거나 둘 다 난다(`MineHit`이 Unreliable이라 `NodeBroken`보다 먼저 오면 둘 다). 지연 0에서는 예측 퉁이 도착 전에 나고 `MineHit`과 맞춰지는 것이 정상이다. K2-05 기대문의 예측음 줄은 W4-111대로 읽는다. 4c ⑧로 깨짐 소리가 바뀌므로 확인 지시문에 4c 뒤의 소리 표(Sfx 키 → 파일·볼륨)를 준다. H-06: 실측 문장(제자리 7.3, 연속 첫 점프 최대 8.7)만 고치고 설계·검사 값(`99_validate`의 점프 높이와 벽 계산, W4-78의 '설계 점프 높이')은 그대로 둔다(두 실측은 15fps에서 잰 값이다). |
| W4-94 | **기대 문장 다섯, W4-38 정정과 W4-43.** ① '정직한 입력에서는 `NotEquipped`·`TooHeavy`·`BagFull` 건수가 오르지 않는다'는 지연 0에서만 맞다. 지연이 있으면 정직한 입력에서도 `BagFull`·`TooHeavy`가 날 수 있다(F 2회차: `stop_BagFull` 1). 이 건수는 보안 신호가 아니고 판정에 쓰지 않으며, 건수를 맞추려고 코드를 바꾸지 않는다. 서버 사유는 Client에서 `UnequipTools` 직후·석탄 id·가득 뒤 돌 id로 `MineStart`를 직접 보내 본다(셋 다 신호 0). ② 틀린 문장은 기준 문서 3.3 D-1의 '7단계 id 없음' 한 곳이다(이월 K5-11에는 그 말이 없다). ③ T19 G-29에 '0이 아닌 점수가 접속을 건너 이어지는' 사례를 더한다: Stop 직전 점수를 감쇠 뒤에도 남을 만큼 두고 곧바로 다시 접속해, 접속 직후 `state.sec.score`가 0보다 크고 기대값과 맞는지 본다(계산과 값은 security 레포에만). 판정 근거에는 `DataService`의 순서(restore 다음 'profile loaded')와 'enforcement restore failed' 0줄을 적는다. 문서·노션에는 저장 점수와 0이 되는 간격을 같이 적지 않는다(감쇠 값을 거꾸로 셀 수 있다). ④ `PlayArea` 상자의 좌표는 hq 문서·노션으로 더 옮기지 않는다(경계는 서버에만 둔다). 9.6 W4-38 ④에 남은 좌표 숫자는 T19 전 문서 묶음에서 '(좌표는 security 레포)'로 바꾼다(지금은 옛 문단을 고치지 않는다). 기대 문장에는 '상자'라는 모양과 Spawn 사례를 만드는 법(구조 지점이 없는 곳의 두 번째 사망, 구역 밖 teleport)만 적는다. 부활 대기는 재는 구간(`Humanoid.Died` → 새 캐릭터)과 같이 적는다(묶음 B의 3.66초는 킬 명령 → hp 100이라 구간이 다르다). ⑤ W4-38 ⑤와 W4-43은 이렇게 읽는다: 'Client가 Tool을 workspace로 옮기거나 Destroy해도 서버에 복제되지 않는다(서버 변화 0, `TOOL_STRAY` 0). 자기 Character와 Backpack 사이 이동은 복제된다(묶음 B). 남의 Backpack으로 옮기기는 K9-12(T19 G-25, T20 RT-60b·61b)에서 본다.' Tool 이탈 시험용 Studio 전용 QA 명령을 둘지는 정보보안팀이 T19 사전 검토에서 정한다(더하면 RT-57 목록 사유·이월 4.1 명령 표·RT-60 기대를 같이 고치고, 그 시험분 `TOOL_STRAY`는 따로 센다). 문서 정정은 T19 전 문서 묶음에서 한다. |
| W4-95 | **걷기 표본 A-03, W4-34·W4-64 정정.** A-03은 막는 결함이 아니다(서버 신호 0). 원인은 확정하지 못했다: 셋 모두 서버 신호 없는 몰아 도착이고, 하나는 걷기 시작 직후(QA 텔레포트 자리 근처에서 곧바로 걸음)이고 둘은 걷는 도중이며, A만 창이 최소화였다. W4-34의 '15fps 탓'과 W4-64의 '한 번 밀린 것이었다'는 원인이 아니라 관찰로 읽는다. 다시 잰 G·C는 W4-34대로 '1~2초 서 있다가' 걸어 A의 조건을 다시 만들지 않았다. W4-64의 C 7861표본은 세션 전체 표본이다. 기준값은 그대로 둔다. W4-75의 지연 부활 시험에서 텔레포트 직후 바로 걷기의 서버 표본을 같이 재고, T18M과 T20 RT-40·RT-89(정직한 정체 오탐 시험)에서도 본다. |
| W4-96 | **정직한 회차의 프레임과 2회차 지시문, W4-36·W4-63 보탬.** 정직한 두 회차는 T18-C10(포커스 있는 60fps)과 달리 약 15fps로 돌았고 PM은 이것을 통과로 받는다. 조건 주인인 정보보안팀이 정보보안 구현 전 검토에서 이 편차를 받는지 적고, 안 적었으면 확인 Play의 정보보안 재현(V5) 때 적는다. 멈췄다 몰려 도착하는 정체는 지연 모사(일정한 지연, 지터 없음)로 덮이지 않으므로 T20 RT-40·RT-89를 T21 전 필수로 둔다. 4c 뒤 2회차 지시문에 넣는다: ① 같은 세션에서 지연 0 기준선(다리 5번, 평균·중앙)과 왕복을 먼저 잰다 ② H-2 변주 최소 횟수를 세어 보고한다(누른 채 접근 3, 판매 경계 3, 이동 중 점프 5, 노드 소진 뒤 이동 2, 중층 1 이상·심층 1, 가득 찬 채 걷기 1 이상). 구매는 '4 이상'이 아니라 존 1에서 살 수 있는 셋 전부로 읽는다(돌 곡괭이·천 가방·가죽 가방. 그 위는 존 2다. W4-112). 판매 경계는 판매 모드 안쪽에 서서 누른다. 누른 채 접근은 키보드 W와 R2를 같이 쓴다(`character_navigation`은 대상을 잡는 순간 멎는다. W4-110) ③ '지터 없음' 한계를 적는다 ④ `MINE_NONODE`와 함께 `stop_NodeGone`·MineStart/깬 노드 비율을 적는다 ⑤ CEO가 포커스를 줄 수 있으면 60fps로 돈다(직전에 CEO에게 Studio 제목 표시줄 클릭을 부탁한다). |
| W4-97 | **T18M으로 넘긴 것 가운데 폰에서 못 하는 것, W4-55·W4-65 정정.** K9-05(시프트 락·1인칭)는 PC 마우스 잠금 경로라 폰에 없다. 확인 Play에서 CEO가 PC로 Shift 잠금과 휠 1인칭으로 몇 초 캐 본다. 패드 셋(패드 X 판매 G-08, 패드 카드 고르기 K4-09, A로 살 때 점프 W4-27 ⑤)은 CEO에게 패드가 있으면 확인 Play(Studio PC)에서, 없으면 T19 위험 목록에 '패드 미확인'으로 적는다(패드 X는 코드상 E와 같은 `onInteract` 경로다). K4-08 '대기 중 다른 탭 단추 잠금'은 실폰 왕복이 짧아 볼 수 없으니 T18M에서 빼고, Edit의 `ShopController._buyPlan` 순수 시험과 포커스 있는 지연 0.25 확인 Play로 갈음한다. 같은 Play에서 시각이 찍힌 대기 중 표본으로 다른 탭 카드의 글자('구매')·`Active`(false)·`Visible`과 스탬프 없음을 같이 본다. K4-08의 '응답이 없으면 3초 뒤 풀림'은 `NetClient.invoke`의 시간 초과(130~174줄, 시험 이음매 `timeout`)를 코드 근거로 인용한다. |
| W4-98 | **묶음이 넘겼는데 판정이 없던 아홉(VT18-09).** ① `testLogDump` 인자: 코드(`QA.Commands.Core.testLogDump` 137~145줄, `TestLog.dump` 858~874줄)는 인자가 없으면 모든 세션과 서버 기록을 준다. 묶음 B의 '인자 없이 부르면 sessions가 빈다'는 코드와 다르다. 확인 Play에서 인자 없음과 `{ userId }`를 한 번씩 불러 sessions 수만 비교하고(UserId는 출력하지 않는다), 그때까지 H-3 문장은 `{ userId }`로 부른다. ② P2-2 서는 점: '모든 노드 몸체에서 2스터드 이상'에 맞는 점이 없다. '몸체에서 1.2 이상'으로 읽고 묶음 B·D가 쓴 점을 쓴다. ③ `_Dev` 프로필: 그대로 둔다. `resetProfile` 뒤 Stop해도 세션 요약이 하나 붙으므로 0개로 비울 수 없다. 다음 Dev 회차(확인 Play의 `_Dev` 재접속, T19 G-29 등)의 기대는 '접속 전 Sessions 개수 + 1과 마지막 항목의 숫자 칸'으로 적는다(계정 번호는 옮기지 않는다). ④ K4-01 requestSave 합쳐짐과 X3 자동 저장: 코드 근거로 닫는다(`DataService.requestSave` 652~674줄은 플레이어당 최소 간격에 한 번으로 합치고, 393줄이 자동 저장 주기를 `Tables.Data` 값으로 넣는다). 두 주기 간격은 T19 G-26(30분)에서 같이 잰다. ⑤ K6-01의 why 값(outside·nodeath·rescuezone·rescueray·mode)과 G-12의 남은 점: Play로 만들 수 없다. `MovementService._decideRespawn`(371~414줄, 순수 함수)은 가짜 `zoneAt`·`candidates`·`groundOk`로 다섯 가지를 모두 만들 수 있으니, 확인 Play 앞 Edit 단계에서 사례를 한 번 돌려 근거로 남긴다(서버 사본은 Init 없이). ⑥ X10 프롬프트 덤프: 정보보안팀 몫이다. 확인 Play의 정보보안 재현 Play(V5)에서 `promptProbe`(create → dump → destroy)를 한 번 돌린다(W4-112). 3.3 P7-0의 '이번 T18에는 프롬프트 시험이 없다'는 T19 전 문서 묶음에서 정리한다. ⑦ K1-12 둘째 값(정직한 15분의 낮은 기준 초과 1개, 묶음 C): 서버 신호가 없으므로 '15fps 표집'으로 적는다. 정직한 회차의 걷기 표본은 서버 신호(`MOVE_*`) 0과 높은 기준 초과 0(X8, W4-64)으로 판정하고 낮은 기준 초과는 기록만 한다(W4-112). 포커스 회차에서 다시 센다. H-3과 X8의 기대 문장은 T19 전 문서 묶음에서 하나로 맞춘다. ⑧ K9-06의 퇴장·Stop 뒤 칸: 1인 칸은 T18M G-30, 다인 칸은 T20에서 본다(문서끼리 다르던 것을 둘 다 맞는 것으로 정한다). ⑨ P6 첫 스폰 30초 지연(K1-09): 코드 근거로 닫는다(`LoadingController._findGui` 77~94줄: Loading 화면을 정해진 시간 기다린 뒤 경고를 남기고 0.5초마다 다시 찾는다. 시험 이음매 `waitFn`). 로딩 순간의 HUD 글자는 묶음 G의 Play 시작 화면(코인 0·가방 0/10kg)으로 닫는다. |
| W4-99 | **판정이 없던 새 관찰.** VT18-04(목표를 끝내는 구매에서 HUD 코인 팝이 가격이 아니라 순변화로 뜬다): 값은 맞다. 4c에 넣지 않고 확인 Play에서 CEO가 보고 정한다(그대로 / 구매 응답의 가격으로 '−가격'을 띄우고 그 프레임의 순변화 팝은 건너뛰기, dev 클라이언트만). PM 권고는 그대로 두기다(W4-112). VT18-06(목표 알림이 몰리면 토스트 큐가 뒤쪽 알림을 버릴 수 있다): 4c에 넣지 않는다. 버리는 규칙(코드 주석은 '스펙에 없어 가정')을 받아들일지 PM·디자인팀이 정해 UI 스펙에 적는다(T19 전 문서 묶음). 실제 따라잡기 경로는 N-20이고 K5-05는 '일부'다. VT18-07(가판·상인 앞 카메라): 4c에 넣지 않는다. 가판 부품은 카메라를 당기는 원인이 아니고(묶음 H: 줄어든 방향은 모두 게이트 탑 Shaft1 때문), 질의가 꺼진 장식이 화면을 덮는 것과 가판 뒤쪽에서 가려지는 것은 당겨짐과 다른 현상으로 기록한다. 확인 Play에서 판매 자리를 묶음 H의 방법(12방향 카메라 거리와 맞은 부품)으로 재고 CEO가 판매하며 본다. 거슬리면 7장 (나)(처마·앞 처마천 줄이기)를 T19 전 디자인 고치기로 한다. T18M ①에 '캐릭터가 가판·키오스크에 가려 안 보이는 방향'을 더한다. 막이 상자는 Shaft1의 카메라 당김을 바꾸지 않는다. VT18-08(서버가 다음 노드를 이어 주지 않아 지연에서 한 방 곡괭이가 노드마다 왕복만큼 쉰다): 1주 차는 알려진 한계로 받는다(W4-28과 같은 줄에 적는다). F-01 검수 ⑤(15초당 깬 노드 수, 지연 0과 0.25)로 크기를 적고, 서버가 이어 주는 방식은 계약 변경이라 정보보안팀·PM이 T19 사전 검토에서 볼지 정한다. `ShowDevelopmentGui` true: W4-108대로 그대로 둔다(내용 변화 없음). 4c 디자인 단위와 검수의 UI 점검은 'StarterGui 속성' 행 FAIL 1을 예상값으로 적는다(다른 행이 더해지면 그만큼 PASS가 는다). 되돌릴지는 4c 뒤 PM이 정한다. W4-53의 CEO 눈 확인 목록에 더한다: 안내 핀 방향, 영수증 잘림, 넘김 단추 겹침(VP-02), 구매 코인 팝(VT18-04), 판매 자리·가판 카메라 가림, 토스트 둘째 줄과 상점 패널 윗선, 작아진 배너 제목(가방 가득 배너 포함, W4-108). |
| W4-100 | **T19 쪽에 더할 것.** G-11·K5-03 절차: W4-32 순서를 옮길 때 지급량은 고정값이 아니라 '문턱 − 지금 코인'으로 적는다(첫 판매 코인이 35가 아니면 고정값으로는 문턱을 못 맞춘다. A-01). 선택: 문턱 바로 아래에서 건너뛰기 0을 한 번씩 본다. 같은 절차에 W4-94 ②의 문장(건너뛴 단계 id도 `Rewarded`에 들어가고, `RewardedCoins`에는 안 들어가며 `TutorialRewardLeft`에 남는다)을 쓴다. G-29: W4-94 ③의 사례와 W4-98 ③의 Sessions 기대. G-25: 2인 분기(수령자 가방 가득, 남 타격)에 '같은 틱 두 사람 타격 → 지급 1회'를 더한다(묶음 C의 `forceHit times=2`는 QA 반복이 첫 파괴에서 멈춰 죽은 노드 방어를 시험하지 않았다. VT18-15). 또는 Edit 자체 점검에 '방금 죽은 노드에 `performHit` → `NodeGone`·지급 0' 사례를 둔다. P5-1 문장에는 이 한계와 'forceHit은 사례마다 hp가 가득인 새 노드를 쓴다'를 적는다. G-26: 자동 저장 두 주기 간격(X3). 다인 회차: G-19a 렌더 부품 여유를 다시 센다(지금 값은 1인 값이다. VT18-18). 정보보안팀 T19 사전 검토: B-02 경로(W4-83 ②), Tool 이탈 시험용 QA 명령(W4-94 ⑤), 정체 모사 필요 여부와 T20 RT-40·RT-89(W4-96), 서버의 Player 키 약한 표가 가비지 컬렉션으로 빠지지 않는지(무엇이 Player를 붙잡는지 코드로 한 줄 확인. 지금 고칠 근거는 없다. VT18-14), SB-MV-15(W4-88 ②), W4-24 문장, F-01 클라이언트 중복 `MineStart`를 없애는 고침(W4-79, 다음 계약 개정 후보 W4-109), 노드 사이 왕복 공백(W4-99). X10은 확인 Play V5에서 한다(W4-112). |
| W4-101 | **확인 Play 지시문의 운영 규칙(VT18-16).** 인스턴스 경로를 돌려줄 때 계정 이름을 가린다(`LocalPlayer.Name` → `<NAME>`, `GetFullName` 결과 포함). Play 안의 Server·Client 기록기는 `shared.__<작업 id>…`를 써도 된다(Stop하면 사라진다). Edit의 `shared`에는 `__RT57_<작업 id>`만 쓰고 끝에 지운다(기준 3.0과 묶음 지시문의 글자를 이렇게 맞춘다). 임시 인스턴스는 Play에서도 `ServerStorage.__SelfCheck_<작업 id>`에만 둔다(클라이언트 탐침 GUI가 꼭 필요하면 PM이 지시문에 이름과 지우는 법을 적는다). Play마다 부팅·Stop 출력 발췌와 관찰 장치 코드를 증거 파일로 남긴다(증거 규칙 E-1. 묶음 G Play 2와 F Play 1~3은 요약 글로만 남았다). 서버 `execute_luau`와 입력 도구 사이의 지연 때문에 1초보다 짧은 창은 Play로 잴 수 없으니 Edit 사례로 본다. `character_navigation`은 대상을 잡아 멎어도 Success를 돌려주니 도착은 위치 값으로 본다(탐침). |
| W4-102 | **문서 목록과 '넣지 않는 것', W4-66 보탬(VT18-11).** 디자인 문서 가운데 D 절(C4-15~C4-18의 문서 표)에 든 것: 레벨 디자인 6.3 디딤돌 문장(W4-91)과 BarrierOnly 행(W4-78), UI 스펙 2.1·4.3 캔버스 표(W4-70 두 벌), 5.5.2 의사코드·규칙 11·10장 확인 목록 5번(W4-89), H-03 배너가 걸린 토스트 절(C4-17), build/README '검증과 대조'의 지면 격자 문장(Slabs와 NorthEastLedge_Steps로 나뉜 것). D 절에 들지 않은 것: UI 스펙 3.7(W4-81)과 5.3.5(W4-90)는 4c가 끝난 뒤 PM이 CA 결과를 보고 더한다(W4-108). CA 절이 같은 묶음으로 낸 4.4 표의 '가판 앞' 행(W4-90)과 5.6.1 판매 잠금(W4-82)도 그때 같이 더한다. VDOC-4 일곱 곳(목록 원문은 찾지 못했다)과 레벨 디자인 부록(z5 문서 6장 2번·4번)의 두 줄은 T19 전 문서 묶음이다(W4-26·W4-108). `build/ui/99_validate`의 캔버스 목록·설계 최소·ToastStack 가정은 T18M 실폰을 본 뒤 정한다(W4-108). W4-66 문서 줄에 더한다: 정보보안 문서(벡터 표의 V-109·RT-109 줄, 보안 기준서의 `MINE_NONODE` 정의와 관련 절, 조건 T15-7 개정, RT-57 v1.3, 확인 Play의 정보보안 재현 기록), PM의 기준 문서 9.4 'T18 시작 값'과 확인 Play 시작 대조 값(막이 상자 뒤 BasePart 수·BarrierOnly 수·Plaza 해시, 4c 뒤 스크립트 요약), 9.4·K9-08의 BarrierOnly 기대, 이월 4.2의 9번. hq 문서 몫(W4-38·W4-59의 나머지, 9장 요약 문장, T18M 점검표 줄, `PlayArea` 좌표 정리(W4-94 ④), 웨이브 3 결정 2.3·2.4의 Sell 줄, 계획 부록 A-T16, 계획 9.1 G-07의 '석탄을 겨누면 TooHeavy', 이월 K2-02·K3-04, 3.3 P2-2·P5-1·P7-0, H-3)과 UI 스펙 5.3.4·이월 K2-19(W4-111)는 'T19 전 문서 묶음(PM)'으로 HANDOFF '다음 할 일'에 한 줄로 넣고 대상 목록을 단다. W4-66 '넣지 않는 것'에 더한다: C-OBS2(W4-90), 가판·상인 앞 카메라(W4-99), P9(W4-70), VT14-3b(`Log.sessionMetrics` 쌍둥이, 나중), 토스트 둘째 줄과 상점 패널 윗선(확인 Play에서 CEO가 본다), VP-02(W4-92), VT18-02의 `faceStep` 고침(W4-110), 클라이언트 중복 `MineStart`(W4-109), VT18-04·VT18-05·VT18-06·VT18-08(W4-99·W4-86). W4-66 목록의 4c에는 짝 행 C4-11b(W4-73)와 새 행 C4-19(W4-76)가 더해졌고, C4-06에 VT18-03이 들어갔다(W4-105). |
| W4-103 | **9.5~9.8의 틀린 문장을 이렇게 고쳐 읽는다.** 아래 9.9.1 표가 옛 문단보다 이긴다(옛 문단은 고치지 않는다). T19 집계와 노션 의사결정 로그에는 고친 판정 이름과 문장으로 옮긴다. 게이트 판정과 pass는 바뀌지 않는다. |
| W4-104 | **아무 묶음도 안 본 작은 부분과 넘긴 곳 바꾸기(W4-75의 마지막 문장을 채운다).** 끝 검수의 missingItems 22개와, carried 가운데 넘길 곳이 맞지 않던 것을 아래 9.9.2 표대로 넘긴다. 확인 Play 계획은 '4c 확인 Play'로 적힌 줄을 모두 넣는다(V1~V5는 W4-112의 묶음이다). 그러면 승인 기준 1의 '실패마다 원인·담당·계획' 조건이 찬다. |
| W4-105 | **CA 절의 질문.** Q-CA1은 ①이다(Sfx.register의 opts에 선택 칸 fallback 하나를 더한다. 웨이브 3 결정 2.5 'Sfx는 아무도 고치지 않는다'와 계획 4.4 시그니처의 예외로 PM이 승인한다. CA1 단위가 Sfx를 고친다). Q-CA2는 0.9다. Q-CA3은 (가)다(예외 없이 Edit은 정적 대조까지만, fallback 실패 길은 확인 Play에서). Q-CA4는 (라)다(터치는 Mine일 때만, PC·패드는 Mine·Shop일 때만 첫 안내를 보이고 그 밖에는 10초 창을 멈춘다. 끝 검수의 'PC·패드 KeyHint는 지금대로'는 이렇게 고쳐 읽는다). Q-CA5는 ①+②다. Q-CA6은 (나)다(ok가 true가 아닌 모든 SellResult 뒤 1초 잠금, W4-72와 같다)이고 시험 이음매 ActionController._onSellResult를 허락한다. Q-CA7은 ㉮다(넘치면 가장 오래된 것부터 지운다). Q-CA8은 받는다(아래 W4-109의 스캐너 줄). Q-CA9: 10장에는 요약과 '통합 절 파일의 시험 코드 n'을 가리키는 줄만 두고, 통합 절 파일 사본을 hq에 커밋한다. VT18-03(판매 직후 빈 가방 경고를 1초 쉬기)은 C4-06에 같이 넣는다(같은 파일·같은 상수, 서버 호출 0). |
| W4-106 | **CB 절의 질문.** CB-Q1은 받는다(HudController._barPlan: 순수 판정 함수 겸 시험 이음매). CB-Q2는 된다(PlayerGui의 DescendantRemoving 연결 하나로 정리한다. UIScale마다 연결을 만들지 않는다). CB-Q3은 `[1-9a-fA-F]`다(로딩 C4-11과 설정 꼬리 C4-11b가 글자까지 같은 식을 쓴다. CC 절의 `[^0%-]`는 이 식으로 고친다). |
| W4-107 | **CC 절의 질문.** C4-12의 단계 속성 조건은 (가)다(넣는다). W4-77을 지키기 위한 `_requestBuy` 두 줄(지역 변수 하나, 인자 하나) 변경을 받는다(통합 절의 '_requestBuy는 한 글자도 바꾸지 않는다'의 예외). C4-12 P3(구매 대기 중 닫기)은 지연 0.25 회차에 되는 만큼만 넣는다(막는 조건은 Edit 사례다). C4-13 표시 규칙은 (가)다. VFB-2를 Play로 다시 만들지는 (가)다(지연 0.6초는 넣지 않는다). C4-11b는 (A)다(SettingsController.versionArgs 한 줄을 같은 판정식으로. 시험 입력에 0이 이어진 GUID 글자와 10자리 숫자를 쓰지 않는다). |
| W4-108 | **D 절의 질문.** 배너 제목은 (A)다(템플릿만 고친다. 가방 가득 배너 제목도 같이 작아지는 것은 받아들이고 CEO가 확인 Play에서 본다). 실폰 캔버스와 토스트 겹침은 (A)다(4c는 문서만, 나머지는 T18M 실폰을 본 뒤. W4-70과 같다). D 절에 넣지 않은 문서는 (A)다(UI 스펙 3.7·5.3.5는 4c가 끝난 뒤 PM이 CA 결과를 보고 더하고, VDOC-4와 레벨 디자인 부록의 두 줄은 T19 전 문서 묶음). 99_validate의 '두 단 오르기' 검사(STEP_GAP 4, 두 단까지만 본다)를 받는다. 막이 상자의 확인 Play 기준은 W4-78('땅 높이 + 설계 점프 높이')로 판정하고 행 계획의 값('받침 윗면 + 점프 높이')도 같이 적는다. '받침 높이 이상에 선 프레임 0'은 '받침 윗면보다 높은 곳에 선 프레임 0'으로 읽는다(받침 위에 서는 것은 된다). 서쪽 기둥도 같은 기준이다. VP-02(넘김 단추가 첫 카드 글자를 가림)는 4c에 넣지 않고 CEO 눈 확인 목록에 둔다. StarterGui.ShowDevelopmentGui가 true인 것은 그대로 둔다(UI 점검의 FAIL 1은 예상값으로 적는다. 되돌릴지는 4c 뒤에 정한다). |
| W4-109 | **S 절과 정보보안 설계의 질문.** Q-01은 ①이다(C4-14만 예외: SecurityConfig.Mining에 키 하나와 validate 한 줄). Q-02는 ①이다(NodeService.damageNode의 파괴 가지에 죽은 시각을 적는 한 줄과 NodeRecord 칸 하나를 승인한다. W4-79의 'SecurityConfig 한 칸'에 더한다). 값의 자리: 기준 문서·보고·노션·hq 계획에는 키 이름만 적고, 값은 SecurityConfig Source와 그 미러(dev 레포), security 레포 검토 파일에만 둔다. Q-03은 ①을 고쳐서 받는다: 깨지는 소리의 에셋 주소는 MiningFeedback의 상수 한 줄에 두고(W4-69의 (나)), **RT-57 스캐너 v1.3(그 모듈의 정확한 글자만 빼는 예외와 자체 시험 사례)은 정보보안 단위가 4c와 같은 시간에 Studio Edit에서 올린다**(4a의 스캐너 확정과 같은 방식). 4c의 검수와 완결성 점검은 스캐너 상태 파일을 읽어 v1.3이 확정됐으면 v1.3으로 FAIL 0을, 아니면 v1.2로 '그 상수 한 줄만 FAIL 1'을 통과로 읽는다. 숫자를 끊거나 계산해 스캐너를 피하지 않는다. Q-04(클라이언트의 중복 MineStart)는 4c에서 고치지 않고 다음 계약 개정 후보로 적는다. Q-05는 넣는다(게시 전 점검표에 에셋 확인 한 줄. 정보보안팀이 4c 뒤에). Q-06은 ①이다(새 벡터 V-109는 4c 확인 Play의 적대 시험 Play에서 돌린다). S 절의 P6(남이 내 대상을 깬 경우, 지연 0.15 QA 회차)은 확인 Play에 넣는다. |
| W4-110 | **탐침 Play의 결과.** 대상이 있는 홀드 중에도 키보드로는 걷는다(끝 검수의 의심 VT18-02는 '입력 종류에 따라 다르다'로 갈렸다). MoveTo로 움직이는 이동(도구의 character_navigation, 탭 이동)만 MiningController.faceStep의 HRP CFrame 쓰기 때문에 끊긴다. **이 고침은 4c에 넣지 않는다**(minor로 내린다. 폰의 기본 이동은 스틱이다. T18M에서 실폰으로 '캐면서 걷기'를 보고, 2~3주 차 출시 빌드에서 고치거나 터치 이동 방식을 정한다). 확인 Play에서 홀드 중 이동은 키 입력(W·A·S·D)으로 한다. 지연 0에서 판매 모드 가장자리 입력은 거절·신호 0이다(걸어 들어오며 5번, 점프 중 3번 모두 OK). 서버 teleport(부활 등) 직후 건너뛰기 구간 안의 판매가 신호 없이 Unreachable로 거절되는 것과, 4c 뒤 그 거절에 1초 잠금이 붙는 것은 받아들인다. K3-05의 '높이 2.3 턱 위 판매'는 지금 맵에서 정직하게 할 수 없어 '해당 없음'으로 닫는다. |
| W4-111 | **새 행 C4-19의 질문.** 시프트 락·1인칭(MouseBehavior가 LockCenter)일 때는 넓히지 않는다(넣는다). 문서(UI 스펙 5.3.4, 이월 K2-19)는 T19 전 문서 묶음에서 고친다. K2-05 기대문의 '타격과 무관한 예측음은 홀드당 2개 이하'는 '노드 전환당 1개 이하(왕복 0.35초 이상일 때)'로 고쳐 읽는다. S 절의 문장은 'S 단위는 클라이언트 MiningController·TargetSelector를 고치지 않는다(TargetSelector는 C4-19가 고친다)'로 고친다. |
| W4-112 | **확인 Play.** 묶음 순서는 V1(PC 화면·입력) → V2(PC 맵·상점·설정·배율) → V5(정보보안 재현) → V4(폰 화면: CEO가 기기를 바꾼 뒤) → V3(지연 0.25)다. V4 앞과 V3 앞에서 멈춘다(V4는 CEO, V3은 PM이 지연을 넣고 끝에 0으로 되돌린다). 정보보안 재현(V5)이 통과하기 전에는 정직한 2회차와 T18M 게시를 하지 않는다. H-2의 '구매 4번 이상'은 '존 1에서 살 수 있는 셋 전부'로 고쳐 읽는다. 지연 0.25에서 걸어 들어오며 누른 E에 판매 거리 신호가 나면 T18M을 막는 문제로 본다(정직한 2회차와 다른 Play에서 본다). _Dev 재접속 Play와 X10 프롬프트 덤프는 확인 Play에 넣는다. 정직한 회차의 걷기 표본은 서버 신호 0과 높은 기준 초과 0으로 판정하고 낮은 기준 초과는 기록만 한다. 구매 코인 팝이 순변화로 뜨는 것(VT18-04)은 그대로 두고 CEO가 보고 정한다. |
| W4-113 | **12-05 진행 기록.** CEO가 12-05 02:11에 "꺼야하니까 작업 마무리해"라고 해서 PM이 02:12에 도는 워크플로 둘을 멈췄다. 4c 사전 검토(run ID `wf_ff6a2ba0-152`)는 마지막 두 단계(정보보안 구현 전 검토 둘·작업 사이 맞물림 검토·확인 Play 계획, 그다음 10장 초안)만, 4c 보완(run ID `wf_bcd8ce26-f88`)은 새 행 C4-19의 반박·보안 검토·통합만 남기고 멈췄다. 끝난 결과 파일은 남았다. CEO가 10:48에 "이어서해"라고 해서 다시 시작했다. 새 세션이라 멈춘 워크플로를 이어 돌리지 못해 끝난 에이전트의 결과를 기록에서 꺼내 쓰고(`journal-preflight.json`, `journal-recon.json`), 남은 단계는 `ops/workflows/smt-wave4c-finish.js`(run ID `wf_6bcbd902-425`, 10:56 시작, 에이전트 14)로 돌렸다. 스캐너 v1.3은 `ops/workflows/smt-wave4c-scan.js`가 4c와 같은 시간에 올린다(W4-109). 밤 세션은 두 시간쯤이라 끊겨도 결과 파일이 남는 단위로 나눈다. 15분 테스트 예정일(11-27·11-28)이 지나 새 날짜를 CEO에게 묻는다(아직 답이 없다). |

#### 9.9.1 고쳐 읽기

| 번호 | 자리 | 옛 문장 | 이렇게 읽는다 |
|---|---|---|---|
| R-01 | 9.5 결과(묶음 A) | '정직한 입력만 쓴 처음 4분은 신호 0, 드롭 0, 오류 0' | 그 4분에는 QA `fillBag`·`questEvent`·`saveRoundTrip`·`readStored`가 섞였다. '처음 4분(QA 시험 명령이 섞임)은 신호 0·드롭 0·오류 0'으로 읽는다. 결론은 그대로다 |
| R-02 | 9.5 W4-33 | '거절 응답(TooFar·Empty) 뒤 클라이언트 판매 입력을 1초 잠근다', '서버로 가는 호출의 종류와 횟수는 늘리지 않는다' | W4-72·W4-82·W4-105가 이긴다(OK가 아닌 모든 SellResult 뒤 1초 잠금, 호출 수를 줄이는 예외). A-02 보고의 위치 'MiningInput'은 `ActionController`·`SellReceipt`다 |
| R-03 | 9.5 W4-34, 9.8 W4-64 | '15fps일 때 서버에 위치가 몰아서 도착한 것', '걷기 시작 직후 서버가 본 위치가 한 번 밀린 것이었다', 'C(7861표본)' | W4-95: 원인은 확정하지 못했다. C의 7861은 세션 전체 표본이다 |
| R-04 | 9.6 결과(묶음 B) | '새 프로필에서 목표 9단계를 건너뛰기 없이 끝냈다' | 건너뛰기 0과 지급 합 100은 맞지만 QA `fillBag`·`questEvent`·`forceHit`·`grantCoins`를 섞은 진행이다. QA 없이 실제로 진행한 것은 묶음 C의 1~8단계뿐이고, 9단계 끝은 실제 플레이로 닿은 묶음이 없다(G-11 기준 밖) |
| R-05 | 9.6 결과(묶음 E) | '사망 8번 모두 사망 지점 부활(대기 약 3.4초)' | '사망 8번: 사망 지점 4·구조 지점 2·스폰 2(norescue·zone), 모두 `MovementService`의 판정대로 기대한 종류, 대기 약 3.4초(`Humanoid.Died` → 새 캐릭터)'로 읽는다 |
| R-06 | 9.6 W4-38 | ① '정직한 입력에서는 ... 건수가 오르지 않는다', ④ `PlayArea` 상자의 좌표와 '부활 대기는 3.4초(3~3.6)', ⑤ 'Client가 Tool의 Parent를 바꾸거나 지워도 서버에 복제되지 않는다' | W4-94가 이긴다(① 지연 0에서만, ④ 좌표는 더 옮기지 않고 재는 구간을 같이 적음, ⑤ 시험한 범위로 좁힘). ④의 좌표 숫자는 T19 전 문서 묶음에서 '(좌표는 security 레포)'로 바꾼다 |
| R-07 | 9.6 W4-39 | '부활 뒤 약 1.7초 동안 서버가 MineStart를 OutOfRange로 거절하다가', '원인(부활 직후의 위치 확인)은 정보보안팀이 T19 사전 검토에서 읽기로 확인한다', '조용한 1초는 서버 거절이 정직한 입력에서는 나오지 않으므로' | W4-80과 W4-83이 이긴다. 묶음 B 보고의 '거절 7번'은 '3번(이 구간 누계 7)'이다 |
| R-08 | 9.6 W4-41 | '`LoadingController._versionParts`가 0으로만 된 JobId도 studio로 바꾼다', 묶음 E 보고의 '두 라벨이 같은 값을 쓴다' | W4-73이 이긴다(두 곳, 짝 행 C4-11b. 판정식은 W4-106). 두 라벨은 문구 틀만 같이 쓴다 |
| R-09 | 9.6 W4-42 | '묶음 H는 K8-07을 점프 기준으로 본다' | W4-91: K8-07은 묶음 E 근거로 '확인(점프 기준)'이다 |
| R-10 | 9.6 W4-43 | 'Client로는 TOOL_STRAY와 재지급을 만들 수 없다' | workspace로 옮기기·Destroy를 시험한 범위에서만 맞다. 자기 Character와 Backpack 사이 이동은 복제된다(W4-94 ⑤) |
| R-11 | 9.6 W4-44, 9.7 W4-50 | 정보보안팀 확인 목록(소유 계정·종류·사용 권한·실패 때 조용히·미리 불러오기) | RT-57 `digits8` 처리가 더해진다(W4-69·W4-81·W4-109) |
| R-12 | 9.7 묶음 IA | K7-02 '확인', 집계 '확인 4, 일부 4, 넘김 5' | K7-02는 '일부'다(기기 전환 직후는 못 봤다. W4-71). IA 집계는 확인 3·일부 5·넘김 5다 |
| R-13 | 9.7 D-02 자료 | '18개가 접속 1초 뒤부터 모두 1.0' | 접속 1초 뒤부터 본 것은 Play 2뿐이다(Play 1의 첫 표본은 접속 약 26초 뒤). 결론(0.85가 재현되지 않음)은 그대로다 |
| R-14 | 9.7 W4-46 | '(폰 배치 측정은) CEO가 폰844 → 폰640 순서로 골라 준다', 뒤로 넘긴 목록 | CEO는 기기만 바꾸고 측정은 에이전트가 값으로 한다(W4-71·W4-86). 목록에 K7-02를 더한다 |
| R-15 | 9.7 W4-47 | 고친 뒤의 검수(18개 UIScale 값만) | W4-71의 TouchLayout 검수와 W4-86을 더한다 |
| R-16 | 9.7 W4-49, 7장 P9 | '기대값을 실제 여백으로 다시 정하고 T18M 실폰 점검표에 ... 넣는다', P9 'K7-03 화면을 본 뒤 확정' | W4-70이 이긴다. P9는 4c에 넣지 않고 폰 배치 측정 뒤에 정한다. 실폰 캔버스와 토스트 겹침은 T18M 실폰을 본 뒤 정한다(W4-108) |
| R-17 | 9.8 결과(묶음 G) | K7-06·K2-06 '확인'(집계 확인 13), G-07 판정 행 없음 | K7-06과 K2-06은 '일부'다(창 포커스 잃기 BLOCKED, 15fps 시간 값). 묶음 G 집계는 확인 11·일부 15·불일치 2다. G-07은 '일부'로 읽는다(PC 화면 확인, 흰 번쩍은 C4-08 뒤, 상인 12~14는 C4-09 뒤, 터치 '가득' 버튼은 N-02) |
| R-18 | 9.8 결과(묶음 H) | '목표 9단계를 건너뛰기 없이 실제 진행으로 끝냈다', '확인 11' | 'QA `grantCoins`와 `clearBag`를 섞은 진행(건너뛰기 0, 지급 합 100)'이다. K5-05는 '일부'라 확인 10·일부 9다 |
| R-19 | 9.8 결과(묶음 H) 가판 카메라 | '가판 앞 카메라는 48방향 가운데 가판 부품 때문에 줄어든 것이 0이다' | 맞다. '가판 부품은 카메라를 당기는 원인이 아니다'로 읽는다. 장식이 화면을 덮는 것은 다른 현상이다(W4-99) |
| R-20 | 9.8 결과(묶음 C) | '걷기 7861표본에서 높은 기준 초과 0', C-01(minor)의 '첫 홀드 12.5초 가운데 2.3초만 캤다' | 7861은 세션 전체 표본이다. 첫 홀드 예는 C-01의 근거가 아니다(키를 누른 채 서버 `MineStop`이 1 늘어 창 포커스 풀림 모양이고 원인 미확정). 근거는 Play 2 측정(남은 노드 정면 각도 88~161도)과 F 2회차(심층 구리 1개만, 8단계 못 끝냄)다. C-01은 major로 추적했고 W4-76으로 4c에 들어갔다 |
| R-21 | 9.8 결과(묶음 F) | 'MINE_NONODE ... 한 방이 된 뒤 홀드마다 5~6번', 집계 '넘김 2', VT17-5·6 '확인' | 홀드마다 2~6번이다. FJ-2는 Play 4가 한 G-16 2회차 결과(실패, F-01)이고 '넘김'은 FJ-1 하나다. VT17-5·6은 '일부'다(오류 줄 0만 봤다. 머리 코인은 H-01) |
| R-22 | 9.8 F-01 | '왕복이 0.3초를 넘으면 그 사이에 보낸 이어 캐기·킵얼라이브 MineStart가 이미 깨진 자기 노드를 가리켜', '실제 지연이 있는 플레이어 모두에게 쌓이는 노이즈', '(major, dev·정보보안 검토)' | 원인은 W4-79 문장이다. 실제 망에서 같은지는 확인되지 않았다(W4-84). W4-23에 따라 T18M 게시를 막는 blocker다 |
| R-23 | 9.8 F-02, 묶음 F의 K2-05 | '깨는 일격에는 퉁 대신 깨짐음만 난다', '한 타에 두 번 0' | 도착 순서에 따라 깨짐만 나거나 퉁과 깨짐이 함께 나고, 그 한 쌍은 1번으로 센다(W4-93) |
| R-24 | 9.8 K4-08(묶음 F) | '탭을 바꾸면 다른 탭에는 대기 글자·스탬프·흔들기 없이 토스트와 소리만 난다' | 대기 중 표본으로 확인된 것이 아니다(시각 없음). W4-97의 확인 Play에서 본다 |
| R-25 | 9.8 머리와 W4-51 | '네 묶음 모두 막는 결함 0', '막는 결함 0, 게이트는 G-16 하나가 2회차에서 실패했다', 다음 순서와 저장 시점, '폰 화면·소리·월드 GUI는 CEO' | W4-74가 이긴다. '막는 결함 0'은 T18 진행 기준의 말이다. 게이트는 실패 1(G-16)과 일부 5(G-07·G-08·G-13·G-14·G-15)다. '폰 화면은 CEO'는 '폰 기기 전환과 눈 확인은 CEO'로 읽는다. 확인 Play의 묶음과 순서는 W4-112다 |
| R-26 | 9.8 W4-52 | '글자 폭을 잘리지 않은 자연 폭으로 잰다', 'GuideController의 가장자리 화살표가 같은 식인지 같이 보고, 같으면 같이 고친다' | W4-89가 이긴다(폭 재는 법은 W4-105의 Q-CA5) |
| R-27 | 9.8 W4-56 | '(CanQuery 끔: 카메라가 더 당겨지지 않는다)', '발 최고가 받침 윗면 + 점프 높이 이하' | 이유는 확인되지 않았다. 검수 기준은 W4-78·W4-88·W4-108이다 |
| R-28 | 9.8 W4-57 | '코인 속성이 이미 구매 전 값과 달라졌으면' | '구매 전 값'은 구매를 보낼 때의 Coins 속성 원값이다(W4-77. `_requestBuy` 두 줄 예외는 W4-107) |
| R-29 | 9.8 W4-58 | 'Z5a에서 간판 높이를 볼 때 같이 본다' | W4-92: 폰 배치 측정에서 잰다 |
| R-30 | 9.8 W4-59 | F-02 기대문, H-06 실측 문장 | W4-93이 이긴다. K2-05 기대문의 예측음 줄은 W4-111이다 |
| R-31 | 9.8 W4-60 | 정리는 'refresh() 때 PlayerGui 밖으로 나간 것을 지운다', 검수 ④ | 정리는 UIScale이 없어질 때도 한다(W4-71). 방법은 PlayerGui의 `DescendantRemoving` 연결 하나다(W4-106). ④는 Edit 사본 시험이다(W4-86) |
| R-32 | 9.8 W4-61 | '지금은 설계대로 둔다' | W4-76(넓힌다, C4-19)·W4-87·W4-111이 이긴다 |
| R-33 | 9.8 W4-62 | 원인 문장, '값은 security 레포에만 적는다' | W4-79·W4-84·W4-109가 이긴다 |
| R-34 | 9.5 W4-36, 9.8 W4-63 | '상한표를 통과하면 통과', '정체 모사가 필요한지는 T19 사전 검토에서 정보보안팀이 정한다' | W4-96을 더한다(T18-C10 편차 기록, T20 RT-40·RT-89를 T21 전 필수, 2회차 지시문) |
| R-35 | 9.8 W4-65 | 'K4-08 ... 아니면 T18M이 본다', 2인 분기 목록 | W4-97(T18M에서 뺀다)과 W4-100(같은 틱 두 사람 타격 지급 1회를 T19 G-25에) |
| R-36 | 9.8 W4-55 | 패드 셋과 K9-05를 T18M으로 넘김 | W4-97이 이긴다 |
| R-37 | 9.8 W4-66 | 문서 목록과 '넣지 않는 것' | W4-102를 더한다. 4c 목록에 C4-11b(W4-73)와 C4-19(W4-76)가 더해졌고, C4-06에 VT18-03이 들어갔다(W4-105) |
| R-38 | 9.5~9.8 묶음 판정 이름 | A의 K3-05·K3-06, G의 K7-06·K2-06, C의 VT17-1, F의 VT17-5·6, D의 K5-11·K7-08, E의 K1-04 '확인' | 모두 '일부'다. E의 K4-04·K8-07은 9장 판정(W4-38 ⑤, W4-42)으로 '확인'이다. B의 K2-09·K2-14는 기대 문장과 다른 결과라 집계 때 '불일치(기대 문장)'로 따로 표시한다. 다시 센 수: A 확인 23·일부 7, C 확인 15·일부 7, D 확인 7·일부 6, G·H·IA는 R-17·R-18·R-12. E·F는 T19 집계 때 다시 센다 |

#### 9.9.2 넘김

| 번호 | 아무도 안 본 부분 | 넘길 곳 | 어떻게·기대 |
|---|---|---|---|
| N-01 | X10 프롬프트 덤프(K9-08. 문서끼리 다름) | 4c 확인 Play V5(정보보안 재현 Play) | `promptProbe` create → dump → destroy. `PlayerGui.ProximityPrompts` 아래가 ENGINE 기준값과 같다. 3.3 P7-0 문장은 T19 전 문서 묶음에서 정리한다(W4-98 ⑥·W4-112) |
| N-02 | 터치 '가득' 버튼 빨강(G-07·K3-01) | 4c 확인 Play V4(폰) | `fillBag` 뒤 ActionButton의 모드·글자·색을 값으로 읽고 한 장 찍는다. 기대: 빨강 '가득'과 상인 안내 |
| N-03 | 길 안내를 꺼도 가득 안내가 남는다(K3-01, P7·W3-74) | 4c 확인 Play V2(PC, C4-09 뒤) | 설정 Row_Guide 끄기 → `fillBag` → `World_GuidePin.Enabled`·비콘·화살표. 코드 근거: `GuideController._select` 109~111줄은 guideOn과 상관없이 bag_full 상인 안내를 고른다(통과 예상) |
| N-04 | 12 안에서 뛰며·턱 위에서 판매(K3-05) | 4c 확인 Play V3(지연 0 기준과 지연 0.25, 정직한 회차와 다른 Play). 턱 위는 닫음(W4-110) | 걸어 들어오며 E 10번, 점프 착지 중 E 10번. `TooFar`·`SELL_RANGE`·드롭 수를 적는다(W4-75·W4-85 (가)). 4c 전 탐침(지연 0)은 걸어 들어오며 5번·점프 중 3번 모두 OK, 신호 0이었다. 서버 teleport 직후 건너뛰기 구간 안의 E는 신호 없이 `Unreachable`이 나니 teleport 뒤 충분히 기다린 뒤 잰다. 지연 0.25에서 걸어 들어오며 누른 E에 판매 거리 신호가 나면 T18M을 막는다(W4-112). 턱 위는 지금 맵에서 정직하게 설 수 없어 '해당 없음'이다 |
| N-05 | H-2 변주 판매 경계 3·이동 중 점프 5(두 회차 모두 기록 없음) | 지연 0.25 정직한 15분 2회차 | 변주 최소 횟수를 세어 보고한다(W4-96 ②. 구매는 존 1의 셋 전부, W4-112) |
| N-06 | 응답 뒤 0.5초 안 새 `ShopBuy` 0(K4-07·K4-08) | 코드 근거 인용(Edit 순수 시험) | `ShopController._buyPlan`(353줄)이 `lastReplyAt`과 응답 뒤 간격 상수로 막는다. Edit 사례: 간격 안이면 보내지 않고, 지나면 보낸다. 포커스 있는 확인 Play V2가 되면 같이 본다(W4-97) |
| N-07 | 부팅 직후 노드 스폰 전 TutorialNode 마커 구간(K5-08) | 4c 확인 Play V2(QA_BOOT_DELAY 회차) 또는 코드 근거 인용 | Server 기록기를 부팅 첫 줄부터 켜 `GuideKind`·`GuideTarget`이 마커에서 노드로 바뀌는 순간을 적는다. 기록기가 늦으면 `TutorialService._pickGuide`(시험 이음매) 코드로 닫는다 |
| N-08 | 효과음 끄기가 약 1초 안에 먹는지(K5-09·G-13) | 4c 확인 Play V2(PC) | 토글을 누른 시각, `Setting_Sfx` 속성이 바뀐 시각, 그 사이와 뒤의 효과음 재생 수를 0.1초 표본으로 적는다. 기대: 속성이 돌아온 뒤 소리 0(약 1초) |
| N-09 | 재접속 뒤 설정 패널 줄의 선택 표시(K5-09) | 4c 확인 Play V2의 `_Dev` 재접속 Play(W4-112. UIScaler 검수와 같이) | Row_*의 `Opt_n.Face.BackgroundTransparency`(선택된 것이 0)를 읽는다(`SettingsController.renderRow` 376줄~) |
| N-10 | 모달 여닫기와 힌트 횟수(K2-02 판단 자료), 언어를 바꿔도 맥동 유지(N1) | 4c 확인 Play V4(폰, C4-04 뒤) | 모달·로딩으로 숨어도 shows가 늘지 않는다(W4-90). 언어를 바꿔도 Pin 맥동이 처음부터 다시 시작하지 않는다 |
| N-11 | '자리가 부족해요' 칩 조건(K2-09) | 4c 확인 Play V1(PC, C4-19 뒤) | 천 가방에 석탄을 채워 사거리 안에 석탄만 남긴 채 `HeavyChip.Visible` true, `OutOfRange`·`NodeGone` 뒤에는 false. C4-19의 후보 규칙과 같은지 본다(W4-87 ①) |
| N-12 | 영수증 Card 값과 4행 영수증(9.4·K3-07) | 4c 확인 Play V1(PC)과 CEO 눈 | 판매 뒤 2초 안에 Card 폭·Position을 읽고, 돌·석탄·구리를 섞어 팔아 4행과 합계 팝·외곽선 잘림을 본다. 잘림은 W4-53의 CEO 눈 목록에 더한다 |
| N-13 | 포커스 60fps 시간 값(K2-04·K2-06·K2-07, K1-04 dtP95) | 4c 확인 Play V1(CEO가 포커스를 줄 때) | 3.3초 홀드의 타격·소리 수, 빈 HP 바 꺼짐 시각, 마지막 일격 순서, 포커스 있는 서버 dtP95. 포커스를 못 받으면 15fps 값의 '일부'로 두고 실기 값은 T18M |
| N-14 | 회차8 로딩 화면 캡처(3.2 E-2) | 4c 확인 Play V2(QA_BOOT_DELAY 회차) | W4-73 확인과 같이 로딩 화면을 한국어·영어로 한 장씩 찍는다. 버전 글자 '빌드 0 · 서버 studio' |
| N-15 | why 값 outside·nodeath·rescuezone·rescueray·mode(K6-01, G-12의 남은 점) | 코드 근거(Edit 순수 함수 시험) | `MovementService._decideRespawn` 사례 다섯(W4-98 ⑤) |
| N-16 | 1초 표본은 죽은 동안·로딩 중에 없다(K3-06) | 4c 확인 Play V3(지연 부활 시험 Play) | `killPlayer` 앞뒤 `testLogDump`의 1초 표본 시각에 사망~새 캐릭터 구간 표본이 없다 |
| N-17 | 기기 전환 직후 재배치(K7-02) | 4c 확인 Play V4(폰) | CEO가 Play 중 폰844 → 폰640, 측정은 에이전트(W4-71·W4-86) |
| N-18 | E05 자리의 버튼 모드(K3-08) | 4c 확인 Play V4(폰) | 가판에서 E05 고리 노드 쪽 자리마다 멈춘 채와 캐는 중의 버튼 모드를 읽는다. 캐는 중 Mine 유지는 W4-85 (나) |
| N-19 | 자동 저장 두 주기 간격(X3·G-18)과 requestSave 합쳐짐(K4-01) | 코드 근거 인용과 T19 G-26 | W4-98 ④ |
| N-20 | 접속 때 몰린 목표 알림(K5-05) | 4c 확인 Play V2의 `_Dev` 재접속 Play(W4-112). 못 보면 T19 | 따라잡기 경로의 토스트·배너 수와 버려진 수를 센다. 버리는 규칙의 판단은 W4-99 |
| N-21 | 멀리서 상자로 다가가는 걷기(K8-08) | 판정으로 닫음 | 갈음 사유를 받는다: 존 길이가 스트리밍 목표 반경보다 짧아 Secrets 자손이 먼 곳에서도 이미 있다(G-20 X5와 같은 까닭). 실폰 스트리밍은 T18M에서 상자 근처를 한 번 걸어 본다(선택) |
| N-22 | 캡처 두 장(시간 초과)과 안내 핀 방향(X7) | 4c 확인 Play(CEO 눈) | W4-53 목록에 '핀이 아래를 가리키는지'를 더한다 |
| N-23 | 시프트 락·1인칭(K9-05) | T18M → 4c 확인 Play V1(CEO, PC) | W4-97. 그때는 자동 조준을 넓히지 않는다(W4-111) |
| N-24 | 패드 X 판매(G-08·K3-03), 패드 카드 고르기(K4-09), A로 살 때 점프(W4-27 ⑤) | T18M → 패드가 있으면 4c 확인 Play V1(PC), 없으면 T19 위험 목록 | W4-97 |
| N-25 | 대기 중 다른 탭 단추 잠금(K4-08)과 응답 없음 3초 풀림 | T18M에서 뺌 → Edit 순수 시험과 4c 확인 Play V3(지연 0.25, 포커스가 있으면) | W4-97. 3초는 `NetClient.invoke`의 시간 초과(130~174줄)를 코드 근거로 인용한다 |
| N-26 | 캐는 중 Mine 유지(K3-08)·누른 채 이동(G-14) | 탐침으로 갈랐다(W4-110) → 4c 확인 Play V1·V4(키 입력으로), 실폰은 T18M | 키보드로는 홀드 중에도 걷고 MoveTo 이동만 끊긴다. 홀드를 유지한 채 키보드 W로 가판 10스터드 안에 들어가 서버 채굴이 이어지고 `MineStop`이 늘지 않는지 본다(W4-85 (나)). 실폰 '캐면서 걷기'는 T18M |
| N-27 | 퇴장·Stop 뒤에만 채워지는 칸(K9-06) | 1인 칸은 T18M G-30, 다인 칸은 T20 | W4-98 ⑧ |
| N-28 | 첫 스폰 30초 지연(K1-09의 P6)과 지급 실패(K5-12) | 코드 근거 인용(실제로 적는다) | K1-09: `LoadingController._findGui` 77~94줄. K5-12: `TutorialService._cascade` 316~367줄(지급이 ok가 아니면 `Rewarded`·`RewardedCoins`를 되돌리고 그 단계에서 멈춘다. 시험 이음매) |
| N-29 | 이펙트 줄이기의 Pin 맥동 정지(N1)와 딤 페이드가 충분한지(K4-10) | T18M(기준 3.7)과 디자인팀 판단 | 딤 페이드 판단은 디자인팀이 4c 확인 Play 화면(포커스가 있으면)과 CEO 눈으로 정해 UI 스펙에 적는다. 실기 느낌은 T18M |
| N-30 | 새 깨짐 소리의 지연 0.25 소리 세기(K2-05, F 넘김 5·7) | 4c 확인 Play V3(지연 0.25 한 방 홀드) | F-01 검수 ①과 같은 Play에서 W4-93의 셈법으로 센다(예측음은 W4-111). 4c 뒤 소리 표를 지시문에 준다 |
| N-31 | 판매 자리 카메라(VT18-07, 묶음 C·G 관찰) | 4c 확인 Play V2(PC)와 CEO 눈 | 판매 자리 근처를 묶음 H 방법(12방향 카메라 거리와 맞은 부품)으로 잰다(W4-99) |
| N-32 | 토스트 둘째 줄이 상점 패널 윗선을 조금 덮음(묶음 H 관찰) | 4c 확인 Play(CEO 눈) | 거슬리면 T19 전 디자인 고치기로 한다(W4-102 '넣지 않는 것') |

#### 9.9.3 끝 검수의 문제 47건과 닫는 판정

| 문제 | 심각도·주인 | 닫는 판정 |
|---|---|---|
| F-01 | blocker·dev | W4-79·W4-84·W4-109(4c C4-14), 순서는 W4-74 |
| D-02 | major·dev | W4-71·W4-86·W4-106(4c C4-10) |
| H-05 | major·design | W4-78·W4-88·W4-108(4c C4-15) |
| H-01 | major·dev | W4-77·W4-107(4c C4-12) |
| C-01 | major·pm | W4-76·W4-87·W4-111(4c C4-19) |
| W4-41 | major·pm | W4-73·W4-106·W4-107(C4-11·C4-11b) |
| W4-44·W4-50 | major·정보보안 | W4-69·W4-81·W4-109(C4-03, 스캐너 v1.3) |
| W4-33 | major·pm | W4-72·W4-82·W4-105(C4-06) |
| W4-39 | major·pm | W4-80·W4-83, 시험은 W4-75 |
| W4-62 | major·pm | W4-79·W4-84·W4-109 |
| W4-51 | major·pm | W4-74·W4-112, R-25 |
| W4-49 | major·pm | W4-70·W4-108 |
| W4-46·W4-47 | major·pm | W4-71·W4-86 |
| VT18-01 | major·pm | W4-75·W4-85 (가)·W4-110·W4-112, N-04 |
| VT18-02 | major·dev | W4-110(minor로 내림, 4c에 넣지 않음)·W4-85 (나), N-26 |
| A-01 | minor·pm | W4-100 |
| A-03(W4-34·W4-64) | minor·pm | W4-95 |
| B-01(W4-38 ①) | minor·pm | W4-94 ① |
| D-01(W4-38 ②) | minor·pm | W4-94 ②·W4-100 |
| D-03(W4-38 ③) | minor·pm | W4-94 ③·W4-100 |
| E-02(W4-42) | minor·design | W4-91 |
| E-03(W4-38 ④) | minor·pm | W4-94 ④ |
| E-04(W4-38 ⑤·W4-43) | minor·pm | W4-94 ⑤·W4-100 |
| X-IA-01(W4-48) | minor·dev | W4-90·W4-105(C4-04) |
| G-01(W4-52) | minor·dev | W4-89·W4-105(C4-05) |
| G-02(W4-52) | minor·dev | W4-89(C4-07) |
| G-03 | minor·dev | W4-89·W4-106(C4-08) |
| H-02·H-03(W4-58) | minor·design | W4-92·W4-108(C4-16·C4-17) |
| H-04(W4-58) | minor·design | W4-92 |
| W4-59(H-06·H-07·F-02) | minor·pm | W4-93·W4-111 |
| VP-02 | minor·design | W4-92·W4-108 |
| VT18-03 | minor·dev | W4-82 ①·W4-105(C4-06) |
| VT18-04 | minor·pm | W4-99·W4-112 |
| VT18-05 | minor·design | W4-86 ⑤ |
| VT18-06 | minor·pm | W4-99, N-20 |
| VT18-07 | minor·design | W4-99, N-31 |
| VT18-08 | minor·정보보안 | W4-99·W4-100 |
| VT18-09 | minor·pm | W4-98·W4-112 |
| VT18-10 | minor·pm | W4-103(9.9.1) |
| VT18-11 | minor·pm | W4-102 |
| VT18-12(W4-36·W4-63) | minor·pm | W4-96 |
| VT18-13(W4-55·W4-65) | minor·pm | W4-97 |
| VT18-14(W4-60) | minor·pm | W4-86 ③·W4-100 |
| VT18-15(W4-65·P5-1) | minor·pm | W4-100 |
| VT18-16 | minor·pm | W4-101 |
| VT18-17 | minor·dev | W4-87 ② |
| VT18-18 | minor·pm | W4-100 |
