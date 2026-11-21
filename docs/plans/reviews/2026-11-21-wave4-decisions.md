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

4a가 도는 동안 PM이 쓴다(묶음 표, QA 표 정정, 판정표, 묶음별 순서). 이 줄이 남아 있으면 T18을 시작하지 않는다.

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

