# 이어서 작업하기 (HANDOFF)

다른 PC나 새 Claude Code 세션에서 이 프로젝트를 이어갈 때 가장 먼저 읽는 문서다. 작업 단위가 끝날 때마다 '2. 지금 상태'를 갱신한다.

마지막 갱신: 2026-11-22 01:30 (**웨이브 4 진행 중.** 4a 고치기가 18:50에 끝나 PM이 확인·커밋·저장했다(dev `c26526e`, design `52736f4`, security `695833e`, Studio 버전 169, 스크립트 요약 `count=98 digest=52dbdb73 bytes=7691`). **T18의 Play 묶음이 모두 끝났다(A·B·D·E·IA·G·H·C·F. 막는 결함 0, 게이트 G-16이 지연 2회차에서 실패). 큰 결함은 셋이다: D-02(화면 배율이 화면 요소 18개 가운데 10개에만 닿는다), H-05(게이트 탑 첫 칸에 점프로 올라선다), F-01(지연이 있으면 정직한 한 방 채굴이 보안 신호를 올린다). PM 판정은 기준 문서 9.8(W4-51~W4-67)에 있다.** **지금 끝 검수(Studio Play 1번)와 4c 사전 검토(Studio 안 씀)가 같이 돌고 있다.** 다음은 기준 문서 10장 쓰기 → 고치기 묶음 4c → 확인 Play → 지연 2회차 다시 → 저장이다. CEO가 깨지는 소리를 바꾸라고 했고 후보 5번(에셋 9118587493)을 골랐다. CEO는 11-21에 '오늘 계속 작업해', '외출하고 오면 늦으면 10시인데 그때까지 알아서 작업해'라고 했고, 네트워크 지연 설정은 PM이 켰다 끄기로 맡겼다. 일정은 6일 밀렸고 15분 테스트는 잠정 11-27(금)이다(PM 권고 11-28(토), CEO 확인 전). 그 앞 기록: 11-16~11-20에는 작업이 없었고 11-21(토) 16:30에 다시 시작해 사전 점검(17:14 끝, blocker 0)과 PM 결정 W4-01~W4-23을 거쳤다)

## 1. 새 PC 준비 (처음 한 번)

1. 설치: Git, GitHub CLI(`gh`), Python 3.12 이상, Roblox Studio, Claude Code(데스크톱 앱 또는 CLI)
2. GitHub 로그인: `gh auth login` (CEO 계정 `AhnJung-min`, SimpleMinerTycoon 조직 관리자)
3. 본사 레포 받기: `gh repo clone SimpleMinerTycoon/hq SimpleMinerTycoon`
4. 부서 레포 받기와 커밋 작성자 설정: `cd SimpleMinerTycoon` 다음 `powershell -ExecutionPolicy Bypass -File setup.ps1`
   - `departments/dev`, `departments/design`, `departments/security`가 생긴다. 다시 실행하면 모든 레포를 최신으로 받는다.
5. Roblox Studio
   - Roblox 계정으로 로그인한다. 로그인이 풀리면 플레이스가 안 열린다.
   - 파일 > Roblox에서 열기 > '심플 마이너 타이쿤'을 연다. 새 플레이스(Place1)가 아니라 이 게임이어야 한다.
   - 창 오른쪽 아래 `MCP off`를 눌러 어시스턴트 설정 > MCP 서버 > 'Studio를 MCP 서버로 사용'을 켠다.
   - 체험 설정 > 보안의 'Studio의 API 서비스 이용 활성화'는 게임에 저장된 설정이라 이미 켜져 있다.
6. Claude Code에서 이 폴더를 연다. 레포의 `.mcp.json`에 있는 `Roblox_Studio` 서버를 쓸지 물으면 허용한다. Studio 도구가 안 보이면 Studio에 게임을 연 상태에서 새 세션을 연다.
   - 직접 등록하려면: `claude mcp add Roblox_Studio -s local -- cmd.exe /c "cd /d %LOCALAPPDATA%\Roblox && .\mcp.bat"`
7. Claude 메모리(선택): `docs/claude-memory/`는 이 PC에서 Claude가 쌓은 메모리의 사본이다. 새 PC의 Claude에게 "docs/claude-memory를 이 프로젝트 메모리로 복사해 줘"라고 하면 된다.
8. 노션: 'SimpleMinerTycoon 본사' 페이지는 CEO 노션 계정에 있다. Claude Code에 노션 커넥터를 연결해야 노션 작업을 할 수 있다.
9. 부서 이미지 원본(`부서 이미지/`)은 레포에 없다. 내용은 `docs/ORG.md`에 정리돼 있다.

## 2. 지금 상태

- 단계: 로드맵 1주 차 프로토타입(존 1, 채광·가방·판매, 데이터 저장)을 **구현 중이다. 웨이브 1(T01~T07)을 2026-11-10 13:30에 시작했다.** 1일 차 = 11-10. 11-11~11-13은 작업이 없어서 일정이 3일 밀렸다(결정 W1-91): 2일 차 = 11-14, **15분 테스트 목표 11-21(토)**. CEO가 11-14에 이 날짜로 확인했다. **그 뒤 11-16~11-20에도 작업이 없어서 다시 6일 밀렸다(11-21 PM 잠정, W4-01): 11-21(토) 저녁 = 웨이브 4 사전 점검과 PM 결정, D4 = 11-22(일) 웨이브 4, D5 = 11-23(월) T18M과 웨이브 5, D6 = 11-24(화) T19, D7 = 11-25(수) T20, D8 = 11-26(목), D9 = 11-27(금) 15분 테스트.** 테스트 날짜는 CEO 확인 전이다(토요일이 좋으면 11-28).
- CEO 결정: 09:55에 노션에서 Q2~Q12, Q15~Q19를 승인했고, 13:00에 남은 질문 네 묶음을 모두 '알아서 최적화로 진행해'로 PM에 맡겨 권고 기본값으로 정했다(Q1: F1~F5와 Z1~Z5는 1주 차, Z6~Z9는 2주 차). 사전 점검의 새 결정 PF-52(구조 지점 24개 추가)도 같은 방식이다. 남은 것은 나중 항목 L1~L4뿐이다. 기록: 계획 12장 승인 상태 표, 작업 JSON `approval`, `GAME_DESIGN.md` 변경 기록.
- 기획안: `docs/SimpleMinerTycoon_기획안.md` v0.3 (법무 검토 반영, 서버당 5명). `.docx`는 v0.1 그대로다.
- 완료
  - 회사 체계: 부서 8개 + PM(`docs/ORG.md`), GitHub 비공개 레포 4개, 노션 본사·작업 보드·의사결정 로그
  - 부서 킥오프 보고서 6개(법무, 재무, 마케팅, 소셜미디어, 영업·비즈니스, 정보보안): 노션 '부서' 페이지
  - **1주 차 구현 계획(바인딩)**: `docs/plans/phase1-plan.md`(안 A 기반, 작업 36개, 웨이브 10개)와 작업 목록 `docs/plans/phase1-tasks.json`. 독립 검토 34건과 보안 게이트 1 검토 16건을 반영했고, 보안 재검토에서 통과했다(2026-11-10). CEO 질문은 계획 12장 Q1~Q20. 검토 입력 기록은 `docs/plans/reviews/`
  - **최종 검수**(2026-11-10): `docs/plans/phase1-final-check.md`. 감사 6개(검토 반영 확인 2, 문서 간 일관성, 기획안 대비 차이, 웨이브 1 착수 준비 개발·디자인)와 노션 점검. 고친 것 FC-01~52는 계획 14.3에, CEO 결정표는 6절에 있다. 부서 문서 정리는 웨이브 1 작업(T01·T02·T03·T05·T06·T07)과 T08이 한다
  - CEO 승인 기록: 계획 12장 승인 상태 표, `docs/GAME_DESIGN.md` 변경 기록(항목별 한 줄, 서버 허용치 D-8 문구)
  - **웨이브 1 사전 점검**(2026-11-10): 읽기 전용 점검 5개(바뀐 부분 감사 2, 개발·디자인·보안 모의 실행) + PM 수정. blocker 0, 고친 것 PF-01~52(계획 14.4). 결과 원본 `docs/plans/reviews/2026-11-10-wave1-preflight-result.json`
  - **웨이브 1 직전 PM 준비**: Studio 실측 7개와 공유 폴더 골격 20개(`docs/plans/reviews/2026-11-10-wave1-probes.md`), `StarterGui.ShowDevelopmentGui = false`, CLAUDE.md에 Q29 단락. 큰 소스를 Studio에 정확히 넣는 도구 `ops/tools/luau_esc.py`(이스케이프 줄 표, 첫 시도에 crc32 일치)
  - 존 1 아이디어 패키지(Q1 답 대기): `docs/proposals/2026-11-09-zone1-ideas.md`(필수 F1~F5, 선택 Z1~Z9). 패키지의 최신판은 계획 6장·12장이다. 첫 15분 모델 `sim/first15.py`
  - 개발: `Config.luau`를 기획안 v0.3에 맞춤(서버 5명, '랜덤 상자', 그룹 가입 보상, 보상형 광고 출시 제외), 이동 검사 값은 서버 전용 `src/ServerScriptService/Server/Security/SecurityConfig.luau`로 분리. ProfileStore 공식 원본 반입(`departments/dev/vendor/ProfileStore`, 커밋 45c9847, 해시 확인). `architecture-A.md`·`B.md`는 계획으로 대체됐다
  - 디자인 설계: `departments/design/docs/zone1-level-design.md`, `ui-ux-spec.md`(계획에 맞춘 갱신은 작업 T05·T06이 한다)
  - 아트 레퍼런스: Studio `ServerStorage.ArtReference`(빌드 스크립트 `departments/design/build/reference/`)
  - 정보보안 v0.2: `departments/security/`의 보안 기준·위협 모델·레드팀 계획, 독립 검토와 계획 보안 검토 기록(`reviews/`)
  - 노션: 'CEO 승인 요청' 페이지(1주 차 구현 계획과 존 1 아이디어), 의사결정 로그 3건, 작업 보드 갱신
  - 서버 최대 인원 5명 설정(크리에이터 허브), Studio API 서비스 접근 허용
- **15:31 Studio 멈춤과 복구**(자세한 기록: `docs/plans/reviews/2026-11-10-wave1-closeout-decisions.md` 0장)
  - 원인: T04 수정 에이전트의 TestLog 시험이 끝나지 않는 반복에 빠졌다(가짜 시계·가짜 wait + 진짜 양보).
  - 증상: 화면이 하얗게 비고 모든 MCP 호출이 시간 초과됐다.
  - 복구: PM이 워크플로를 멈추고 CEO가 강제 종료 뒤 다시 열었다.
  - 다시 연 플레이스는 **15:29:32 저장본**이다. 스크립트 58개가 미러와 바이트 단위로 같았고, 골격 20개·맵·UI도 그대로였다.
  - 새 공통 규칙 (9): 반복마다 실제 시간 상한, 가짜 wait와 진짜 양보 섞지 않기, UTF-8 결과, 시간 초과 때 바로 멈추기.
  - 실측: `ShowDevelopmentGui`는 플레이스에 저장되지 않는다. PM이 Studio를 열 때마다 false로 쓴다. `ScriptContext:SetTimeout`은 MCP 실행 코드에 듣지 않는다.
- **Studio 지금 값(11-21 18:54 저장, 버전 169)**: 스크립트 98개 = dev 미러(`count=98 digest=52dbdb73 bytes=7691`. 4a 전 값은 `digest=59519009`. 대조 도구는 `ops/tools/sigs_digest.py`와 `sigs_digest_studio.luau`), 서비스 14개, 임시 인스턴스 0, `shared` 키 0, `ServerStorage` 속성 0, `IncomingReplicationLag` 0. 맵 snapshot 해시는 `Secrets`만 `80169378/69`로 바뀌었고(4a에서 `SpireBack` 상자를 (-2.5, -318)로 옮김) 나머지 열한 곳은 웨이브 3 값이다. 저장 결과의 위치가 Team Create로 나왔다(자동 저장이 될 수 있다고 보고, 작업이 도중에 끊긴 뒤 Studio를 다시 열면 요약 값과 `ServerStorage` 속성부터 본다). **11-21 16:32에 다시 확인했다(4a 전)**: 같은 요약 값, 맵 snapshot 해시 12곳이 design README의 웨이브 3 값과 같음, ProfileStore 사본 64,654 · 2,242 · `99ed40b8`. Studio를 다시 열어 `studio_id`가 바뀌었고 `ShowDevelopmentGui`는 PM이 false로 다시 썼다. 맵 위치 합(이월 문서 7.3)은 다시 열면 소수 둘째 자리가 달라진다(11-21: z 합 −173080.35). 정식 대조는 snapshot 해시다. 아래 줄은 웨이브 1 때의 기록이다.
- Studio: 아트 레퍼런스, 골격 20개, 웨이브 1 작업물(T01~T07 재검수 통과본)이 있다. CEO가 재검수가 끝난 뒤(17:11 이후) 저장했다. 17:35에 대조했을 때 스크립트 58개가 dev 미러와 바이트 단위로 같았고, `__`로 시작하는 임시 폴더는 없었고, `ShowDevelopmentGui`는 false였다.
- 워크플로
  - 2026-11-09에 중단했던 워크플로 3개의 남은 단계는 `smt-phase1-plan-finalize`(에이전트 16개)로 모두 끝냈다(2026-11-10 새벽).
  - 최종 검수 `smt-phase1-final-check`는 2026-11-10 11:17에 끝났다(01:58에 CEO 지시로 멈췄다가 09:56에 이어서 돌림, 에이전트 9개). 결과는 위 '최종 검수'.
  - 웨이브 1 사전 점검 `smt-wave1-preflight`는 13:00에 끝났다(에이전트 6개).
  - 웨이브 1 구현 `smt-wave1-build`(run ID `wf_b7fac7b2-9e4`)는 Studio 멈춤으로 15:4x에 PM이 멈췄다. 통과: T01·T02·T03·T05(1회차), T06(2회차). 불합격: T04·T07(1회차, 고치던 중).
  - **웨이브 1 마무리 `smt-wave1-finish`(run ID `wf_5a8484af-5ac`, 16:05 시작)는 CEO가 PC를 꺼야 해서 17:33에 PM이 멈췄다.** 기준 문서는 `docs/plans/reviews/2026-11-10-wave1-closeout-decisions.md`(결정 W1-01~W1-64)다.
    1. T04·T07 고치기와 검수: 둘 다 재검수를 통과했다.
    2. T01·T02·T03·T05·T06에 PM 결정과 minor 반영, 재검수: 모두 이번 재검수 한 번에 통과했다.
       - 통과 판정에 붙은 minor 10건(T01 2, T02 3, T04 3, T05 1, T07 1)은 PM이 아직 보지 않았다.
    3. 계약 동결 기록(`record:freeze`): 도중에 멈췄다. 그때까지 고친 hq 문서(계획 +229줄, 작업 JSON(문법 확인함), `GAME_DESIGN.md`, probes 문서)를 '중단 스냅샷'으로 커밋했다. 11-14에 확인하니 기록 담당은 문서 수정을 모두 끝내고 자체 검증을 하던 중이었다(계획 14.5까지 완성, 보고만 못 냄).
    4. 완결성 점검: 돌지 않았다.
    - 결과 원본은 이 PC의 Claude 세션 폴더에 있다: `~/.claude/projects/C--Users-dkswj-j1dfctx-Desktop-SimpleMinerTycoon/cf993e27-f72d-4a60-9045-d8c348e96f9b/subagents/workflows/wf_5a8484af-5ac/journal.jsonl`. 보안 세부가 있어 커밋하지 않는다.
  - **웨이브 1 마무리 2차 `smt-wave1-close2`(run ID `wf_7bec4ff7-f07`)가 11-14 12:15에 끝났다. 웨이브 1은 닫혔다.** 기준 문서는 `docs/plans/reviews/2026-11-14-wave1-closeout-2.md`(W1-70~W1-95)다.
    1. 개발 minor 4건(W1-83~86: `RemoteGuard`, `PlayArea`, `MovementGuard`, `SecLog`, `Core.Log`)과 디자인 minor 1건(W1-89: `99_validate` 격자 마감 하나)을 고쳤고 PM 독립 검수 1회차에 통과했다(blocker·major 0).
    2. 기록 담당이 2차 결정을 계획·작업 JSON·GAME_DESIGN·probes 문서에 옮겼다. 완결성 점검도 통과했다(7장 '끝나는 조건' 네 가지 충족).
    3. Studio 스크립트 58개 = dev 미러(PM이 다시 대조). **PM이 `save_place`로 저장했다(11-14 11:52, 버전 67).** 저장해도 `studio_id`는 그대로였다(다시 열면 바뀐다).
    4. 커밋: dev `250d6fd`, design `e4631d9`, security `a73a471`(웨이브 2 프롬프트에 적는 '웨이브 시작 커밋'이다, W1-92).
  - **PM 3차 결정과 웨이브 2 사전 결정**: `docs/plans/reviews/2026-11-14-wave2-decisions.md`(W1-96~W1-103, W2-01~W2-26), 계획 14.6. 계획과 작업 JSON에 반영했다(부록 A-T08·T09·T10·T18, 8장 (0)·(5)·(6)·(9)(d), 4.6, 4.8, 13장).
    - 웨이브 2 사전 점검(읽기 전용)이 찾은 것: 곡괭이 `Handle`은 Block이어야 한다(W2-01), 문 간판 문구 키 2개가 없다(W2-02, 개발이 더한다), 병렬 스크린샷은 카메라 잠금 `shared.__CamLock`(W2-03), 광석 최저점 기준 완화(W2-04), 조명 방식은 지금 설정이 ShadowMap에 해당(W2-11, CEO 할 일 없음).
    - T10 Play 순서·기대 출력·이월 61항목: `docs/plans/reviews/2026-11-14-t10-carry.md`.
    - 예전 메모리 파일에 Roblox 계정 이름이 두 군데 적혀 있어 지웠다(메모리와 `docs/claude-memory/` 사본). 지난 커밋 기록에는 남아 있다(비공개 레포).
  - **웨이브 2a `smt-wave2a-build`(run ID `wf_67d359dd-f0d`)가 11-14 13:51에 끝났다.** T08·T09·문자열 2키 모두 PM 독립 검수 1회차에 통과했고(blocker·major 0) 완결성 점검도 통과했다.
    1. Studio: `ServerStorage.Assets.Ores`(광석 템플릿 9개), `ReplicatedStorage.Assets.Pickaxes`(Tool 2개), `Workspace.Zone1.Landmarks`(5모델 66부품)·`Props`(10종 182개 572부품), 조명 26개 값. `99_validate` 기본 실행 `RESULT PASS 47 / FAIL 0 / WARN 0 / SKIP 0`, 정적 렌더 합계 1,176.
    2. PM이 스크립트 58개 = dev 미러를 다시 대조했고, **`save_place`로 저장했다(14:02, 버전 91).** 그때 Edit 카메라 `CameraType`을 `Fixed`로 되돌리려 했지만 도구가 다시 `Scriptable`로 되돌려서 그 값으로 저장됐다(W2-43).
    3. 커밋: design `2546d79`, dev `54fdcfa`, security `a73a471`(그대로). 이 셋이 웨이브 2c 프롬프트의 '웨이브 시작 커밋'이다.
    4. 남은 minor 16건은 PM 4차 결정 W2-27~W2-39로 정했다(`docs/plans/reviews/2026-11-14-wave2-decisions.md` 6장, 계획 14.6). 눈에 보이는 것: 구리 맥 색을 주황으로(W2-30), 곡괭이 손잡이 감김을 사각 블록으로(W2-29), 나무 잎·문 앞 나무·절벽 소나무 자리 규칙(W2-35).
    5. PM 검수 화면 7장: `departments/design/docs/screenshots/2026-11-14-wave2a/`. 결과 원본은 이 PC의 세션 폴더 `…/subagents/workflows/wf_67d359dd-f0d/journal.jsonl`(커밋하지 않는다).
  - **웨이브 2c `smt-wave2c-design-fix`(run ID `wf_02c82689-948`)가 11-14 15:31에 끝났다.** 고치기 회차 없이 PM 독립 검수 1회에 통과했다(blocker·major 0, minor 8).
    1. Studio에서 바뀐 것: 구리 맥·끝 색(주황), 광장 `IconCopper` 색, 곡괭이 감김 7부품(사각 Block), 소품 자리(나무·소나무가 광석 자리와 문 앞에서 떨어짐, 절벽 소나무 3그루 높이). 개체 182, 부품 572, 정적 렌더 합계 1,176은 그대로다. `99_validate` 기본 실행 `RESULT PASS 47 / FAIL 0 / WARN 0 / SKIP 0`.
    2. 새 해시(snapshot/인스턴스): Plaza `c2e7e118/123`, Ores `689b2e23/67`, Pickaxes `53b632ba/53`, Props `e5205f0a/765`. 나머지(Ground, Cliffs, OreSpawns, TempPhase1, ZoneData.Zone1, Landmarks, 조명)는 웨이브 2a 값 그대로다(design `build/README.md`).
    3. PM이 스크립트 58개 = dev 미러, 임시 인스턴스 0, `shared` 키 0을 확인하고 **`save_place`로 저장했다(15:38, 버전 104).**
    4. 커밋: design `2eeb4bd`(키트 3개, README, 레벨 디자인 본문 v0.2.3, T09 부록, 검수 화면 6장 `docs/screenshots/2026-11-14-wave2c/`). dev `54fdcfa`, security `a73a471`은 그대로다.
    5. 남은 minor는 PM 5차 결정 W2-40~W2-45로 정했다(결정 문서 7장, 계획 14.6): 문 앞 반경 18 유지(기둥 가림은 T10이 캐릭터 카메라로 본 뒤 정함), 절벽 소나무 높이 기준, 나무 여유, Edit 카메라는 도구로 되돌릴 수 없음, 글 minor 고침, 구리 끝 큐브 색.
  - **웨이브 2b `smt-wave2b-t10-smoke`(run ID `wf_8bf9aaf3-a1f`)가 11-14 17:01에 끝났다.** T10 플레이테스트(Play 8번) → PM 독립 검수(확인 Play 1번). 판정은 불합격이고 이유는 승인 기준 1 하나다.
    1. 되는 것: 부팅, Mock 프로필 로드, 리모트 11개, 서비스 2개, 충돌 그룹, QA 브리지(허용·`Denied`·자기 제거), 보안 라이브러리 연결, 맵 걷기, 곡괭이 두 개. 정직한 이동 128초에 `MOVE_*` 0. Stop 오류 0. 아바타 R15. Play 카메라는 캐릭터를 따라간다.
    2. 결함(결정 문서 8.2): major 3 = D1 BootCheck `Streaming` 행이 Play에서 FAIL(게임 스크립트는 `StreamingEnabled`만 읽을 수 있다), D2 PromptGuard가 정직한 홀드를 거절(실제 이벤트 순서가 HoldBegan → HoldEnded → Triggered), D4 설정 패널 줄 잘림. minor 7 = 구리 끝 큐브 색, 키오스크 점프 진입, 허용 목록 `[Engine]`, 로그 모드 중복 집계, 간판 뒷면, 문서 기대값, T10 시험의 작은 빈틈.
    3. PM 6차 결정 W2-46~W2-55(결정 문서 8.3, 계획 14.6)로 처리 방법을 정하고 계획 4.4 PromptGuard 계약·2장 스트리밍 줄·G-20·3장 `BarrierOnly` 위치, 이월 문서 13장을 고쳤다.
    4. Studio는 바뀌지 않았다(PM 확인: Edit, 속성 0, 임시 인스턴스 0, 스크립트 58개 = dev 미러). 저장하지 않았다. 레포 커밋은 hq뿐이다.
    5. 결과 원본과 T10 출력은 이 PC의 세션 임시 폴더(`…/scratchpad/wave2b_result.json`, `…/scratchpad/t10/`)에 있다. 보안 세부라 커밋하지 않는다.
    6. 새 도구: `ops/tools/sigs_digest.py`와 `ops/tools/sigs_digest_studio.luau`(Studio 스크립트 전체와 dev 미러를 요약 한 줄로 대조). 웨이브 2b 때 값은 `count=58 digest=3acb9f19 bytes=4236`, 웨이브 2d 뒤 값은 `count=58 digest=8dc7e232 bytes=4237`.
  - **웨이브 2d `smt-wave2d-t10-fix`(run ID `wf_aa7cf63f-ba2`)가 11-14 19:19에 끝났다. 웨이브 2는 닫혔다.** 정보보안 검토 + 디자인 고치기 → 개발 고치기 → PM 독립 검수 Play(2번). 검수 1회차에 통과했다(blocker·major 0, minor 7).
    1. 고친 것: BootCheck `Streaming` 행(W2-46), PromptGuard 홀드 기록(W2-47), MovementGuard 로그 모드 집계(W2-48), 설정 패널 6줄(W2-49), 구리 끝 큐브 색(W2-50), 키오스크 투명 벽 9개(W2-51), 허용 목록 `[Engine]`(W2-52).
    2. 검수 Play: 부팅 요약 `fail=0 pass=12 skip=1 warn=2`·`bootCheckOk=true`, 실제 E 키 1.4초 홀드 통과, 로그·되돌림 모드의 순간이동 횟수가 같음, 키오스크 안 진입 0, 허용 목록 비교 목록 밖 0. `99_validate` 기본 실행 `RESULT PASS 49 / FAIL 0 / WARN 0 / SKIP 0`. 새 해시 Plaza `2a9c9570/132`, Ores `f3a8a705/67`(나머지는 그대로).
    3. PM이 끝 상태(Edit, 임시 인스턴스 0, `shared` 키 0, 스크립트 58개 = dev 미러)와 세 레포의 변경, 바뀐 파일에 계정 이름·번호가 없는 것(길이·crc32 대조 0건)을 확인하고 **`save_place`로 저장했다(19:21, 버전 122).**
    4. 커밋: dev `d3f2263`, design `365def1`, security `d68f68c`. 이 셋이 웨이브 3 프롬프트의 '웨이브 시작 커밋'이다.
    5. 남은 minor 7건은 PM 7차 결정 W2-56~W2-62로 정했다(결정 문서 9장, 계획 14.6). 웨이브 3 작업에 넣는 것: 키오스크 지붕 위도 막기(W2-56), 설정 패널 줄 창 여유 2dp(W2-60), 허용 목록 `ProximityPrompts` 줄과 ENGINE 기준값(W2-61), 레드팀 RT-56 판정 문구(W2-57).
    6. 결과 원본은 이 PC의 세션 임시 폴더(`…/scratchpad/wave2d_result.json`)에 있다. 보안 세부라 커밋하지 않는다. 검수 화면 가운데 CEO에게 보여 준 것은 design `docs/screenshots/2026-11-14-wave2d/`에 있다.
  - **웨이브 3 `smt-wave3-build`(run ID `wf_03a6d3a6-033`)가 11-15 12:07~15:29에 돌았다(에이전트 23개).** 사전 점검(10:19~11:01, 문제 98건) → PM 결정 W3-01~W3-72 → 여덟 작업 구현 + 작업별 PM 독립 검수 → 완결성 점검.
    1. 결과: 여덟 작업 모두 통과. T13·T15·T16은 1회차 major 4건(밖으로 나간 곡괭이를 지우지 않음, 노드가 바뀔 때 타격 예측이 어긋남, 월드 GUI가 UI 배율을 안 따라감, 리스폰 때 월드 GUI 셋이 지워짐)을 고친 뒤 2회차에 통과했다. 완결성 점검은 blocker·major 틈 0, minor 5라 틈 고치기는 돌지 않았다.
    2. 만든 것: 스크립트 40개(약 19,200줄). 서버 서비스 12개(Economy·Stats·Bag·Movement·Zone·Node·Mining·Sell·Shop·Tool·Tutorial·Settings), QA 명령 4개, 클라이언트 컨트롤러 17개, 문구 모듈 5개, UI 모듈 2개(`UIScaler`·`TouchLayout`). 디자인: 키오스크 벽 13.2, 설정 패널 420 × 415, 숨은 상자 4곳(`Workspace.Zone1.Secrets`)과 턱·디딤돌.
    3. PM이 끝 상태를 다시 확인했다: Studio = 미러(98개), 임시 인스턴스 0, `shared` 키 0, 서비스 속성 0, `Workspace.Nodes`·`ClientFx` 없음, 태그 `Ground` 14, 바뀐 파일 52개에 계정 이름·번호 0건. **`save_place`로 저장했다(15:32, 버전 151).**
    4. 커밋: dev `7b75fee`, design `f523aac`, security `398ef6a`(사전 검토, 구현 전). 이 셋이 웨이브 4 프롬프트의 '웨이브 시작 커밋'이다.
    5. 기준 문서 둘: 구현 전 결정은 `docs/plans/reviews/2026-11-15-wave3-decisions.md`(계획 14.7에 표), 구현 뒤 남은 minor·T18 확인 목록·PM 결정 W3-73~W3-81은 `docs/plans/reviews/2026-11-15-wave3-carry.md`. 결정 문서 7장의 44줄은 계획과 작업 JSON에 반영했다(계획 129곳, JSON 20곳).
    6. **모두 Edit에서만 확인했다.** 실제 부팅(기대 `fail=0 pass=13 skip=0 warn=2`), 서비스 Start, 리모트 왕복, 연출은 아직 한 번도 Play로 돌리지 않았다. 결과 원본은 이 PC의 세션 임시 폴더(`…/scratchpad/wave3_result.json`)에 있고 커밋하지 않는다.
- 노션 'CEO 승인 요청' 페이지는 계획과 맞췄다(웨이브 10개, 작업 36개, 보안 게이트 경과, 결정 체크리스트 Q1~Q29·L1~L4). 바로잡기 에이전트가 CEO가 직접 체크한 줄을 지웠는데, 노션 변경 기록으로 확인하고 PM이 되살렸다(최종 검수 문서 9절). 노션을 고치는 작업은 앞으로 '사람이 직접 고친 곳은 지우지 않는다'를 지시에 넣는다.

## 3. 다음 할 일

1. 웨이브 4(T18 코어 통합 스모크 + 네트워크 시뮬레이션. 8.1 표 D4 = 11-16 → 잠정 11-22)를 준비하고 돌린다. 순서: 사전 점검(읽기 전용) → PM 결정 → 4a 알려진 minor 고치기(Edit) → T18 스모크 Play → 고치기 묶음 → 검수 Play → 커밋·저장.
   - **11-22 01:30 지금 상태(이 줄이 가장 새 것이다).** ① **끝 검수 실행 중**: run ID `wf_7e02be48-1a5`, 작업 id `w0m9epico`, 01:20 시작. PM급 에이전트 하나가 묶음 보고 9개와 PM 판정을 대조하고 Studio에서 확인 Play를 1번 한다(`ops/workflows/smt-wave4b-t18-smoke.js`에 `parts: []`, `verify: true`, 새 인자 `verifyExtra`). 보고는 세션 임시 폴더 `pm9/t18/T18-VERIFY-report.json`에도 남는다. ② **4c 사전 검토 실행 중**: run ID `wf_fbf00a38-1b3`, 작업 id `wvp48hp8c`, 01:26 시작, Studio를 쓰지 않는다(`ops/workflows/smt-wave4c-preflight.js`). 개발 클라이언트 3(CA 채광·입력, CB HUD·안내·배율, CC 상점·설정)과 디자인 1(D)이 고칠 계획을 세우고, 정보보안 설계(SEC-D: F-01 규칙, 소리 에셋 조건, 허용 목록)가 같이 돈 뒤, 정보보안 구현 전 검토(SEC-R)가 전체를 본다. 결과는 세션 임시 폴더 `pm9/c4/plan-<id>.json`과 `pm9/c4/wave4c-prereview.md`에 남는다(검토 파일은 PM이 security 레포 `reviews/2026-11-22-wave4c-prereview.md`로 옮긴다. 보안 값은 그 파일에만 있다). ③ **4c 고치기 워크플로를 써 두었다**: `ops/workflows/smt-wave4c-fix.js`(4a 것을 본으로 만들었고 가짜 에이전트로 흐름을 미리 돌려 봤다). 작업은 CA·CB·CC·S·D 다섯이고 행 id는 C4-01~C4-18이다(CA: C4-01~06, CB: C4-07~11, CC: C4-12~13, S: C4-14 = F-01, D: C4-15~18). 행의 뜻은 `smt-wave4c-preflight.js`의 작업 표에 한 줄씩 있다. 인자 모양: `root`, `date`, `commits`, `digest`, `decisionsFile`, `outDir`, `t18Dir`, `planDir`, `secReviewFile`, `notes`(작업별 PM 메모), `rows`(덮어쓰기). ④ 둘이 끝나면 PM이 할 일: 끝 검수의 problems·pmTodo와 사전 검토의 계획·조건을 읽는다 → **기준 문서 10장 '4c에서 고칠 것'을 쓴다**(공통 절, 작업별 절: 행마다 자리·바꿀 내용·Edit 확인 사례·확인 Play로 넘길 것, '4c 정보보안 조건' 절, 99_validate 기대 줄과 태그 기대값) → 검토 파일을 security 레포로 옮기고 커밋 → 4c 실행 → PM 확인, dev·design·security·hq 커밋, 저장 → 확인 Play(4b 워크플로에 새 묶음 V1 화면·입력·맵, V2 지연(`lag: true`, 0.25에서 한 방 홀드와 정직한 15분). 묶음의 scope 글에 '기준 문서 10장의 확인 Play 절'을 적는다) → 결과 판정. ⑤ CEO에게 남은 부탁은 아래 11-22 01:16 줄의 ⑤와 같다.
   - **11-22 01:16 상태(앞 줄보다 옛것).** ① 묶음 F가 01:06에 끝났다(Play 4번). 지연 설정은 0으로 되돌려져 있다: PM이 01:10에 Edit에서 지연 0, 요약 `count=98 digest=52dbdb73 bytes=7691`, 속성 0, shared 0, 임시 0, 화면 788×675, 터치 꺼짐을 확인했다. 보고·증거 파일과 작업 출력의 가린 대조는 0건이다. 지연 시험 결과: 이 설정은 서버가 보는 위치와 왕복 시간을 모두 늦춘다(freeze+jump는 필요 없었다). 정직한 15분 2회차(지연 0.25)는 조치·되돌림·드롭·오류 0이지만 **MINE_NONODE가 83번 나와 G-16 상한(5)을 넘었다(F-01)**: 한 방 곡괭이에서 이미 깨진 자기 노드로 늦게 도착한 `MineStart`를 서버가 신호로 센다(처벌은 없다. 지연 0의 1회차는 0). ② **PM 판정 W4-51~W4-67을 기준 문서 9.8에 적었다(hq `55abaad`).** ③ 고치기 묶음(4c) 목록은 W4-66이다. dev 클라이언트 11건(UIScaler, 깨지는 소리, 키 안내 잘림, 코인 비행 출발점, 가방 바, 상점 머리 코인, 가판 앞 힌트, 상인 앞 빈 구간, 버전 글자, 판매 거절 뒤 잠금, 4a가 남긴 가드와 건수 상한), dev 서버 1건(F-01. 정보보안팀 사전 검토가 먼저다), design 2건(게이트 탑 막기, 상점 자물쇠와 배너 글자), 문서 정정. 넣지 않는 것: 디딤돌을 걸어서 오르기(Z5a), HUD가 문 간판을 가림(그대로 둠), C-01(CEO가 눌러 보고 정함, W4-61). ④ 다음 할 일: 끝 검수 실행(`ops/workflows/smt-wave4b-t18-smoke.js`에 `parts: []`, `verify: true`, `priorFiles`에 묶음 보고 9개) → 4c 워크플로 쓰기(`ops/workflows/smt-wave4a-fix.js`를 본으로) → 4c 실행 → 확인 Play → 지연 0.25 정직한 15분 다시(W4-63. 지연 설정은 W4-04의 위임대로 PM 쪽이 넣고 0으로 되돌린다) → dev·design·security·hq 커밋과 저장. ⑤ CEO에게 01:05에 '고치기 묶음까지 밤사이 이어서 돌릴지'를 물었고, 답이 없으면 11-21의 "오늘 계속 작업해"대로 이어 간다고 알렸다(W4-67). CEO에게 남은 부탁: 15분 테스트 날짜(11-27 금 / 11-28 토), 확인 Play에서 폰 화면 전환(`폰844` → `폰640`)·새 깨지는 소리 듣기·월드 GUI 눈 확인(W4-53)·C-01 눌러 보기(W4-61), 60fps가 필요할 때 Studio 제목 표시줄 클릭.
   - **11-22 01:05 상태(앞 줄보다 옛것).** ① PC 묶음 G(11-21 22:39 끝)·H(23:37 끝)·C(11-22 00:20 끝)가 끝났다. 셋 다 막는 결함 0이고 Source를 고치지 않았다. 창은 보이지만 포커스가 없어 렌더 15fps였다(서버 Heartbeat은 59). 보고 파일은 세션 임시 폴더의 `pm9/t18/T18-<묶음>-report.json`이다(보안 내용이 있어 커밋하지 않는다. 가린 대조 0건). **PM 판정은 아직 적지 않았다(F가 끝난 뒤 기준 문서 9.8, W4-51부터).** ② G(화면·입력 1): 게이트 G-04 통과, G-08·G-15 일부. 항목 28개(확인 13, 일부 13, 불일치 2). 새 결함은 minor 셋(dev)이다: G-01 PC 키 안내 글자가 줄임표로 잘린다(`ActionController.renderHints`의 폭 계산), G-02 판매 코인 비행의 출발점이 화면 위 여백(58)만큼 아래로 어긋난다(`HudController.worldToLayer`), G-03 판매 뒤 가방 바가 0.5초가 아니라 0.15초에 비워지고 가득 찰 때 흰 번쩍이 안 보인다(`HudController.renderBag`). 걷기 표본 다시 재기(W4-34)는 표본 438개에 높은 기준 초과 0이다(묶음 A의 3개는 재현되지 않았다). 도구 한계: 화면·영상 캡처가 월드 GUI(BillboardGui: HP 바, 떠오르는 글자, 안내 핀, 영수증)를 그리지 않아 속성 값으로만 판정했다(CEO 눈 확인이 필요하다). ③ H(화면·입력 2): 게이트 G-20·G-27 통과, G-13 일부(UI 크기 때문). 항목 21개(확인 11, 일부 8, 불일치 1, 못 봄 1). 목표 9단계를 건너뛰기 없이 실제 진행으로 끝냈다. 새 결함: **H-05(major, design) 게이트 탑 첫 칸(Shaft1 윗면)에 땅에서 점프 연타로 올라설 수 있다**(둘째 칸은 못 오르고 키오스크 벽도 못 넘는다), H-01(minor, dev) 상점을 연 채 사면 상점 머리의 코인이 목표 보상만큼 모자라게 보인다(`ShopController.handleReply`의 코인 덮어쓰기. 닫았다 열면 맞다), H-02 잠긴 카드의 자물쇠가 카드 제목을 가린다, H-03 9단계 완료 배너의 제목이 잘린다, H-04 문 가까이에서 HUD 위쪽 막대가 문 간판을 가린다(셋 다 minor, design), H-06·H-07(문서 기대 문장, pm: 제자리 점프 높이와 설정 줄 수, 상점을 연 채 설정으로 가는 길이 없음). **D-02 원인 자료**: 접속 5초·188초·728초 모두 18개 가운데 10개만 따라온다. 새로 만든 관리 대상은 1.6초 뒤 변경에는 따라오고 30초 뒤 변경에는 따라오지 않는다(약한 키 표와 가비지 컬렉션 짐작과 맞다). ④ C(정직한 15분 1회차): 게이트 G-10·G-17 통과, G-16 일부(2회차가 F 몫). 항목 22개(확인 16, 일부 6). 898초 동안 서버 신호·드롭·되돌림·오류가 0이고 코인이 정확히 맞는다(판매 135 + 보상 100 - 구매 120 = 115, 목표 1~8단계 차례대로 지급). 다인 보상의 서버 단위 재현과 노드 ID 상한도 확인했다. 새 결함 C-01(minor, pm 판단): 누르고 있어도 캐릭터 정면에서 벗어난 노드는 고르지 않아 근처에 노드가 남아도 채굴이 멎는다(설계대로다. 안내를 넣을지 몸을 돌려 줄지 PM이 정한다). ⑤ F: 지연 시험 Play 3번이 00:47에 끝났다(지연 0.15와 0.25. 타격마다 소리가 났고 조치·되돌림 0. 지연 0.15의 Play에서 정직한 입력에도 약한 신호가 몇 건 나왔다: 보고가 오면 판정한다. 기록은 `pm9/t18/T18F-lagplays.txt`). 01:02에 Studio가 Play 중이었다(정직한 15분 2회차로 본다). 끝나면 아래 21:47 줄의 ③ 순서대로 한다(지연 0 확인이 먼저다). ⑥ 끊겼을 때: Studio가 Play면 멈추고 `IncomingReplicationLag`를 읽어 0이 아니면 0으로 되돌린다(CEO가 PM에게 맡긴 설정 하나). 세션 임시 폴더가 지워졌으면 G·H·C의 보고 파일이 없으니 이 줄의 결함 목록으로 고치기 묶음을 만들고, 값이 더 필요한 항목만 다시 잰다.
   - **11-21 21:47 상태(앞 줄보다 옛것).** ① 폰 묶음 IA가 21:40에 끝났다(터치 동작 확인, 작은 결함 X-IA-01. 결과와 PM 판정 W4-46~W4-50은 기준 문서 9.7, hq `b4a2839`). CEO가 시뮬레이터를 끄고 기기 줄도 닫았다(PM이 Edit에서 화면 788×675, 터치 꺼짐을 확인했다. 기기 줄만 남아 있으면 788×635가 된다). ② **PC 묶음 G·H·C·F를 21:46에 시작했다**(run ID `wf_46d20bdb-005`, 작업 id `wx1k7zbzq`, 끝 검수 없음. 인자는 세션 임시 폴더의 `pm9/args_t18_GHCF.json`). 순서는 G(화면 1, X8 다시 재기) → H(화면 2, D-02 자료) → C(정직한 15분 1회차) → F(지연 0.15·0.25, 정직한 15분 2회차)다. ③ 끝나면 PM이 할 일: 보고 파일과 작업 출력의 가린 대조 → Studio 끝 상태 확인(Edit, 요약 `count=98 digest=52dbdb73 bytes=7691`, `ServerStorage` 속성 0, **`IncomingReplicationLag` 0**. 0이 아니면 PM이 0으로 되돌린다. 도구는 `pm9/endcheck.luau`) → 판정을 기준 문서 9.8로 적기 → 끝 검수 실행(`verify: true`, `priorFiles`에 묶음 보고 A·B·D·E·IA·G·H·C·F) → 고치기 묶음 워크플로(4c) 쓰기. ④ 고치기 묶음에 들어갈 것(지금까지): W4-27의 ①②③(4a 완결성 점검의 작은 틈), W4-25(개수 상한), W4-33(판매 거절 뒤 1초 잠금), **W4-40·W4-47(UIScaler)**, W4-41(버전 글자), W4-44·W4-50(깨지는 소리: 에셋 9118587493, 정보보안 확인 먼저), W4-48(가판 앞 힌트), 문서 정정(W4-38, W4-42, W4-49, VDOC-4). 고친 뒤 확인 Play에는 폰 화면(`폰844`, `폰640`)이 들어간다(CEO가 골라 준다). ⑤ CEO에게 남은 부탁: 15분 테스트 날짜(11-27 금 / 11-28 토), 고친 뒤 폰 화면 전환, 확인 Play에서 새 깨지는 소리 듣기. Studio 창에 포커스를 둔 채 자리를 떴으므로 화면을 깨울 때는 마우스를 쓰라고 안내했다.
   - **11-21 21:20 상태(앞 줄보다 옛것).** ① T18 묶음 A·B·D·E가 끝났다(막는 결함 0. 결과와 PM 판정 W4-32~W4-45는 기준 문서 9.5·9.6, hq `2263996`). 큰 결함은 D-02 하나다: 설정의 UI 크기가 접속 중에 안 바뀐다(W4-40. PM의 짐작은 `UIScaler`가 관리 목록을 약한 키 표로만 들고 있는 것). ② CEO가 20:37에 돌아와 Studio 창을 띄웠다. 창이 보여도 포커스가 없으면 약 15fps다(60fps로 돌리려면 CEO가 Studio 제목 표시줄을 마지막으로 클릭해 둔다). CEO 의견(20:49): 깨지는 소리가 총소리 같고 너무 크다 → 고치기 묶음에서 바꾼다(W4-44. **CEO가 21:22에 후보 5번을 골랐다**: 크리에이터 스토어 에셋 9118587493 'Rock Drop On Concrete Drops Breaks 1 (SFX)', ProSoundEffects, 1.2초. 소리 크기도 줄인다). ③ 폰 화면: Studio 맨 위 메뉴 줄의 '테스트' 메뉴 'Device Simulator'로 켠다(탭 줄에는 '테스트' 탭이 없다). 3D 화면 위 줄에서 '전화'와 기기 이름을 눌러 고르고, 목록 맨 아래 '디바이스 관리'에서 기기를 만든다. CEO가 사용자 정의 기기 `폰844`(W 845 × H 411)와 `폰640`(W 641 × H 381)을 만들어 두었다(플랫폼 iOS, 160 PPI. 시뮬레이터가 적어 넣은 크기에서 가로 2, 세로 21을 빼고 게임에 준다. 세로가 긴 기기를 '회전'으로 돌린 방향은 Play에서 유지되지 않아 처음부터 가로가 긴 기기로 만들었다). `폰844`의 Play에서 PM이 읽은 값: 화면 843×390, 터치 켜짐, 위 여백 58, **HUD 배율이 설계값 1.0이 아니라 0.85로 굳어 있다**(관리 대상 UIScale 가운데 일부만 1.0. D-02와 같은 원인으로 본다). 그래서 오늘은 폰 묶음을 터치 동작만 보는 IA로 줄여 21:15에 시작했다(run ID `wf_48050f5c-24c`, 약 25분). 폰 배치 측정(두 기기)은 UIScaler를 고친 뒤에 다시 한다. ④ IA가 끝나면: 보고 파일의 가린 대조 → CEO에게 시뮬레이터를 꺼 달라고 한다(3D 화면 위 줄의 '데스크탑' → '현재 디바이스') → PM이 Edit의 `workspace.CurrentCamera.ViewportSize`가 PC 값(788×675 근처)이고 `UserInputService.TouchEnabled`가 false인지 확인 → CEO가 Studio 제목 표시줄을 마지막으로 클릭 → G·H·C·F를 한 번에 돌린다(인자는 세션 임시 폴더의 `pm9/make_t18_args.py`에 묶음 `G,H,C,F`, 열셋째 인자에 `pm9/ov_pc.json`. F만 지연 설정을 쓰고 끝에 0으로 되돌린다) → 끝나면 `IncomingReplicationLag` 0 확인 → 끝 검수(`verify: true`) → 고치기 묶음(W4-27, W4-33, W4-40, W4-41, W4-44와 T18이 더 찾는 것) → 확인 Play(폰 화면 포함) → 커밋·저장. ⑤ 끊겼을 때 먼저 볼 것: Studio가 Edit인지, `ServerStorage` 속성 0, 지연 0, 스크립트 요약 `count=98 digest=52dbdb73 bytes=7691`, 그리고 **기기 시뮬레이터가 켜져 있는지**(Edit의 화면 크기가 843×390이면 켜진 것이다. PC 묶음을 그 상태로 돌리지 않는다).
   - **11-21 18:59~19:29 상태(앞 줄보다 옛것).** ① **4a 고치기는 18:50에 끝났다**(run ID `wf_2744613b-c49`, 에이전트 12개, 작업 다섯 FS·FA·FB·FD·DOC 모두 통과, 정보보안 SCAN이 RT-57 v1.2를 Studio에서 확정, 완결성 점검 blocker 0·major 0·minor 12). PM이 Studio와 미러를 대조하고(요약 `count=98 digest=52dbdb73 bytes=7691`, 남은 임시물 0) diff를 읽은 뒤 dev `c26526e`·design `52736f4`·security `695833e`를 커밋·푸시했고 18:54에 `save_place`로 저장했다(버전 169). 4a 결과, 그 뒤의 PM 판정 W4-24~W4-31, 앞 문서에 남은 4a 전 값을 읽는 법, T18이 이어받는 확인 30건은 기준 문서 `docs/plans/reviews/2026-11-21-wave4-decisions.md` 9장에 있다(hq `b49bcde`). 결과 원본은 세션 임시 폴더 `…/tasks/wyyiy0of3.output`이다(커밋하지 않는다). ② **T18**(`ops/workflows/smt-wave4b-t18-smoke.js`): **묶음 A는 19:22에 끝났다**(run ID `wf_adf4d8ae-57a`, Play 1번. 부팅 정상, 항목 33개 가운데 확인 25·일부 5·넘김 2·불일치 1, 결함은 작은 것 3건이고 PM 판정 W4-32~W4-37로 정했다 = 기준 문서 9.5. 창이 최소화돼도 입력 도구가 모두 듣는다). **묶음 B·D·E를 19:29에 시작했다**(run ID `wf_47375623-015`, 끝 검수 없음). 끝나면 PM이 보고 파일에 계정 이름·번호가 없는지 가린 대조를 한 뒤 C·F(정직한 15분 두 번, 지연)를 돌린다(W4-36). 인자는 세션 임시 폴더의 `pm9/make_t18_args.py`로 만든다(열두째 인자에 앞 묶음 보고 파일을 주면 공통 지시 `common`의 '먼저 읽을 것'에 들어간다). 묶음 보고는 `…/scratchpad/pm9/t18/T18-<묶음>-report.json`에 남는다. **주의(W4-37)**: 화면 캡처의 오른쪽 위 회색 상자는 Roblox 플레이어 목록이라 계정 이름이 보인다. 묶음 A가 그 글자를 보고에 옮겨 적어 PM이 가렸다(레포 밖 임시 파일뿐이고 레포·노션에는 들어가지 않았다). 묶음 보고 파일은 `pm7/leak_blind.py`로 대조하고 걸리면 `pm9/leak_ctx.py --fix`로 가린다. ③ **T18이 도중에 끊겼으면**: Studio가 Play 중이면 멈추고, Edit의 `ServerStorage` 속성(`QA_PERSIST`·`QA_BOOT_DELAY`·`QA_FORCE_LIVE`)이 0개인지, `IncomingReplicationLag`이 0인지, 스크립트 요약이 위 값과 같은지 본다. T18은 Source를 고치지 않는 것이 기본이라 요약 값이 다르면 그 묶음 보고의 `sourceChanges`와 `git -C departments/dev status`를 본다. 끝난 묶음은 보고 파일이 남으니 남은 묶음만 다시 돌린다. ④ 남은 순서: T18 B·D·E → C·F → (CEO가 Studio 창을 띄운 뒤) G·H·I → `verify: true`로 끝 검수 → 고치기 묶음(4a가 남긴 후보는 기준 문서 W4-27) → 확인 Play → 커밋·저장. ⑤ CEO에게 부탁하고 물을 것: Studio 창 띄우기(제목 표시줄을 눌러 맨 앞에, 최소화하지 않기), 폰 에뮬레이터 기기 전환(묶음 I), 15분 테스트 날짜(잠정 11-27 금, PM 권고 11-28 토).
   - (11-21 17:32 기록) ① 사전 점검은 17:14에 끝났다(run ID `wf_745ca228-f88`, 에이전트 6개, blocker 0·major 13·minor 48. 결과 원본은 세션 임시 폴더 `…/scratchpad/pm9/wave4_preflight.json`, 커밋하지 않는다). 정보보안팀이 그때 고친 문서는 security `bf61ef5`다(RT-57 v1.2 초안, 허용 목록 v0.4, 레드팀 계획 v0.3.4, 검토 기록, 미러 스캔 도구). ② 기준 문서는 `docs/plans/reviews/2026-11-21-wave4-decisions.md`다(1장 PM 결정 W4-01~W4-23, 2장 4a에서 고칠 것, 3장 T18 절차와 묶음 표 A~I, 4장 정보보안 조건, 7장 질문 판정). 세션 임시 폴더의 `pm9/build_w4doc.py`·`build_w4_s3.py`로 만들었다. ③ **4a 고치기**(`ops/workflows/smt-wave4a-fix.js`, run ID `wf_2744613b-c49`, 17:27 시작): 작업 다섯 FS(서버 7행, `DEV_STORE_ALLOWED = true` 포함)·FA·FB(클라이언트 12행)·FD(`SpireBack` 상자와 바위 옮기기)·DOC(디자인 문서), 정보보안 SCAN(RT-57 v1.2를 Studio에서 확정). 끝나면 PM이 끝 상태를 확인하고 dev·design·security를 커밋한 뒤 `save_place`를 한다. **이 워크플로가 도중에 끊겼으면**: Studio는 저장 전이라 다시 열면 버전 151이고, dev·design 레포의 작업 사본에 고치던 변경이 남는다. `git status`와 스크립트 요약(시작 값 `count=98 digest=59519009 bytes=7691`)으로 Studio와 미러가 어디까지 같은지 본 뒤 워크플로를 `resumeFromRunId`로 잇거나 처음부터 다시 돌린다. ④ **T18**(`ops/workflows/smt-wave4b-t18-smoke.js`): 묶음 A~F(값으로 확인하는 것: 부팅·서버 기능·정직한 15분 1회차·`_Dev` 재접속·사망·부팅 지연·네트워크 모사)는 CEO 없이 돈다. G·H(PC 화면)와 I(폰 에뮬레이터)는 Studio 창이 보여야 한다. **11-21 17:30에 Studio 창이 최소화돼 있어 `screen_capture`가 하얗게 나왔다**(PM은 창을 직접 띄우지 않는다. CEO가 돌아오면 창을 띄워 달라고 한다). 인자는 세션 임시 폴더의 `pm9/make_t18_args.py`로 만든다(묶음 표와 지시문이 들어 있다). 묶음 보고는 `…/scratchpad/pm9/t18/T18-<묶음>-report.json`에 남는다. ⑤ 네트워크 지연 설정 `IncomingReplicationLag`은 CEO가 PM에게 맡겼다(11-21 '네가 알아서 하고'). 묶음 F만 쓰고 끝나면 0이어야 한다. PM이 세션을 닫기 전에 0인지 읽는다.
   - (11-21 16:34 기록) **사전 점검을 처음부터 다시 돌렸다**(run ID `wf_745ca228-f88`. 스크립트에 밀린 일정 인자 `schedule`을 더했다, hq `3757a22`). 그동안 PM이 4a 고치기 워크플로 `ops/workflows/smt-wave4a-fix.js`(작업 넷: FS 서버, FA 클라이언트 채광·HUD, FB 클라이언트 상점·목표·설정, FD 디자인)와 T18 워크플로 `ops/workflows/smt-wave4b-t18-smoke.js`(묶음을 차례로 Play → PM 검수)의 초안을 썼다(모의 실행 통과. 기준 문서 `docs/plans/reviews/2026-11-21-wave4-decisions.md`는 사전 점검 결과로 쓴다). `Tables.Data.DEV_STORE_ALLOWED`는 아직 false다(T18의 `_Dev` 왕복 전에 PM이 4a에서 true로 바꾼다. ProfileStore 검토 판정은 '사용 가능'이고 조건 1의 서명을 11-21에 다시 확인했다).
   - (11-15 기록) **사전 점검은 시작했다가 멈췄다.** 11-15 16:38에 `ops/workflows/smt-wave4-preflight.js`(읽기 전용, 에이전트 6개, run ID `wf_14929973-98b`)를 시작했는데, CEO가 16:49에 '다음에 이어서하자'라고 해서 PM이 바로 멈췄다. 끝난 에이전트는 0개라 결과가 없고, 네 레포와 Studio에 남은 변경도 없다(security 레포도 깨끗하다). **다음에는 이 스크립트를 처음부터 다시 돌린다**(모의 실행 통과본. 인자: `{root, date, commits: {hq: 시작할 때의 커밋, dev: '7b75fee', design: 'f523aac', security: '398ef6a'}, digest: 'count=98 digest=59519009 bytes=7691'}`). 끝나면 PM이 결정(W4-xx)을 내리고 4a·T18 워크플로를 쓴다. Studio를 고치는 4a와 Play를 하는 T18은 저녁에 시작하기 전에 CEO에게 먼저 묻는다. T18은 CEO가 네트워크 모사 설정을 켜고 꺼 줘야 하는 회차가 있다.
   - 읽을 것: `docs/plans/reviews/2026-11-15-wave3-carry.md`(1장 W3-73~W3-81, 2장 남은 minor와 처리, 3장 T18 점검표, 4장 프롬프트에 넣을 것, 5장 문서 정정 목록).
   - 웨이브 시작 커밋: dev `7b75fee`, design `f523aac`, security `398ef6a`, hq는 웨이브 4를 시작할 때의 커밋. 시작 요약 값은 `count=98 digest=59519009 bytes=7691`. 4a 뒤의 커밋은 dev `c26526e`, design `52736f4`, security `695833e`이고 요약 값은 `count=98 digest=52dbdb73 bytes=7691`이다.
   - 정보보안팀이 웨이브 4 전에 할 일: RT-57 스캐너 v1.2(W3-62), 허용 목록 갱신(W3-63·W3-77), 레드팀 사례 정정(W3-77).
   - 디자인팀이 웨이브 4에서 할 일: `SpireBack` 상자를 절벽 장식에서 떼기(W3-76), UI 스펙·부록 문서 갱신(W3-78).
   - **트레일러(11-15, CEO 요청)**: 모의 플레이 트레일러를 두 번 만들었다. 완성본은 `media/trailers/SimpleMinerTycoon_trailer_2026-11-15_v2.mp4`(63초, 1280×720, 60fps, 약 16MB)이고 첫 판은 같은 폴더의 `…_v1_draft.mp4`다(`media/`는 git에 올리지 않아 이 PC에만 있다). v2는 CEO가 Studio 창을 최대화하고 제목 줄을 눌러 포커스를 준 상태에서 16:13~16:26에 다시 찍었다(게임 화면 1428×793, 포커스가 있으면 60fps). 구성: 맵 둘러보기 → 채굴 → 가방 가득 → 판매 → 가방 구매 → 곡괭이 구매 → 한 방 채굴 → 마무리. 방법과 도구는 `ops/tools/trailer/README.md`. ffmpeg 9.0.1을 설치했다(CEO 승인, winget `Gyan.FFmpeg.Essentials`). 남은 한계: 플레이 장면은 화면 받기가 초당 약 38장이라 완전한 60장은 아니다(다음에는 ffmpeg `ddagrab`을 써 본다). 소리는 없다. 캐릭터는 CEO 아바타로 나오고 계정 이름은 나오지 않는다.
   - **첫 Play에서 본 것(트레일러를 찍으며 본 비공식 관찰. T18이 정식으로 다시 확인한다)**: 웨이브 3 코드가 첫 Play에서 돌았다. 부팅 요약 `fail=0 pass=13 skip=0 warn=2`·`bootCheckOk=true`·서비스 14개·노드 192개. 약 21분 동안 서버 오류 0, 경고는 BootCheck의 2개뿐, 보안 점수 0·신호 0, 리모트 드롭 0(MineStart 51, MineStop 3, Sell 4, ShopBuy 2). 채굴(돌 2타, 2단계 곡괭이는 한 방), 가방 가득 알림, 판매(E), 상점(B)에서 가방 2단계·곡괭이 2단계 구매, 목표 1~6단계 연쇄 달성(보상 60코인)이 모두 됐다. 빈 걷기 속도 16.277. Play를 멈춘 뒤 Edit 요약은 그대로였다(`count=98 digest=59519009 bytes=7691`).
     - T18이 볼 것으로 넘긴다: ① 가판 앞에 서면 기본 카메라가 가판 구조물에 가려 캐릭터 머리 안쪽까지 당겨진다(보기 나쁨. 가판 앞 카메라 가림을 디자인팀과 본다) ② PC에서 가판 앞 `E`는 아무 일도 하지 않는다(설계대로 `E`는 판매만, 상점은 `B`. 가판 앞 안내가 필요한지 본다) ③ QA `setTier`의 kind는 `Pickaxe`·`Bag`(첫 글자 대문자)이고 소문자는 `BadArgs`다 ④ `character_navigation`이 광석 무리 사이에서 'Path Blocked'를 한 번 냈다(중간 지점을 거치면 된다) ⑤ Mock 모드에서 HUD에 '저장 안 됨' 표시가 뜬다(의도한 표시인지 본다).
2. CEO 요청(11-14 밤에 알렸다. 에이전트가 Studio를 쓰는 동안에는 설정 창을 열지 않는다): Q13 설정 가운데 남은 것. 이 Studio에는 '게임 설정'이 없고 '파일 > 체험 설정'이 있다.
   - 탐색기에서 `ServerScriptService`를 고르고 속성 창의 `LoadStringEnabled`가 꺼져 있는지(도구로는 읽히지 않는다)
   - '파일 > 체험 설정 > 보안'에서 서드파티 텔레포트 허용이 꺼져 있는지
   - 복사 허용이 꺼져 있는지: Studio의 보안 탭에는 없다(Roblox 문서의 보안 탭 항목은 API 서비스, 서드파티 판매, 서드파티 텔레포트다). 크리에이터 허브의 플레이스 권한 쪽에 있는 것으로 보이는데 공식 문서로 위치를 확인하지 못했다. 첫 비공개 게시(T18M, 11-17) 전 점검표(G-28) 때 같이 확인한다.
   - PM이 읽어서 확인한 것(CEO가 볼 필요 없음): `HttpService.HttpEnabled = false`, 'Studio의 API 서비스 이용 활성화' 켜짐(Play 부팅 출력의 ProfileStore 줄), 아바타 R15, 조명(`LightingStyle = Soft`, `PrioritizeLightingQuality = true`, W2-11)
   - 보기 결정(구리 맥·끝 색, 곡괭이 손잡이 감김, 키오스크 벽, 설정 패널)은 사진과 함께 알렸다. CEO가 뒤집으면 팔레트 한 줄·표 몇 줄만 바꾸면 된다.
3. 기획안 v0.4(Q12 승인, Q1 결정됨): 제안서 14장을 계획 값으로 고쳐 넣는다. 웨이브 1이 끝난 뒤(작업 에이전트가 기획안을 읽는 중에는 바꾸지 않는다) PM이 만들고 CEO에게 보여 준다.
4. 1주 차 구현 워크플로: 웨이브 1 기초(T01~T07) → 2 에셋·스모크 → 3 게임 시스템·클라이언트 → 4 코어 통합 + CEO 실폰 점검 → 5 존 1 패키지 → 6 최종 통합 → 7 레드팀(보안 게이트 2) → (8·9 수정·재시험) → 10 15분 테스트(목표 11-21, 3일 밀림). 웨이브마다 PM이 검수 뒤 Studio를 저장하고(`save_place`, W1-94) 4개 레포를 커밋한다.
5. 15분 테스트 준비: 테스터 5명(이 게임을 처음 하는 계정, 폰 4명 이상), 비공개 게시본 접근 방법 사전 점검.

## 4. 열린 결정 (CEO)

계획 12장의 Q1~Q29와 PF-52는 모두 정해졌다(2026-11-10, 결과는 `GAME_DESIGN.md` 변경 기록). 남은 것은 나중 항목뿐이다.

- L1 집 부지 수(권고 5칸, 2주 차 집 작업 전), L2 곡괭이 상자 3단계 확정 칸 전설 24.5%(기획안 v0.4 때 같이), L3 공개 날짜·정식 이름·SNS 계정(출시 점검 전), L4 밴 문의 창구와 제한 유저의 랜덤 상자 결제 처리(결제 설계 전)
- CEO가 할 일: 테스터 5명 모집(지금~7일 차, 이 게임을 처음 하는 계정, 폰 4명 이상, 동의 받기), 5·8일 차 비공개 게시와 실폰 점검, 6일 차 2~3명 테스트, 8일 차 두 기기 시험, 9일 차(11-21) 15분 테스트 진행(날짜는 8.1 표에서 3일씩 밀림)

## 5. 주의

- Studio 작업은 저장해야 남는다. 11-14부터 PM이 `save_place` 도구로 저장한다(CEO 승인. 게시는 CEO만). PC를 옮기기 전에 반드시 저장한다. 저장 없이 닫혀서 샘플이 사라진 적이 있다(2026-11-09).
- 모든 Studio 스크립트는 `departments/dev/src/`에, 맵·에셋 빌드 스크립트는 `departments/design/build/`에 같이 남긴다. Studio 내용이 날아가도 레포로 다시 만들 수 있게 한다.
- `studio_id`는 Studio를 다시 열면 바뀐다. 작업 전에 `list_roblox_studios`로 다시 받고, 이름에 `placeId: 95514498463321`이 있는 것만 쓴다.
- Studio 창이 최소화되면 `screen_capture`가 하얀 화면을 돌려준다.
- Studio 안쪽(리본·탐색기·속성·뷰포트)이 하얗게 비고 MCP 호출이 모두 시간 초과되면, 에이전트 코드가 끝나지 않는 반복에 빠진 것이다.
  1. 워크플로를 먼저 멈춘다.
  2. 에이전트 기록에서 마지막 `execute_luau`를 찾는다.
  3. CEO에게 작업 관리자로 강제 종료하고 다시 열어 달라고 한다(창의 X로 닫으면 저장 확인에서 같이 멈출 수 있다).
  4. 다시 연 뒤 스크립트 서명을 미러와 대조한다.
  - 자동 복구 파일은 이 PC에 남지 않았다. 그래서 작업 하나가 검수를 통과할 때마다 PM이 저장한다.
- `StarterGui.ShowDevelopmentGui`는 플레이스에 저장되지 않는다. Studio를 다시 열면 PM이 false로 다시 쓴다.
- Edit 데이터모델의 `Players`에는 편집 중인 CEO 계정이 1명 있다. 출력 창의 '… joined live editing session' 줄은 CEO 본인이다(11-14 확인). Edit에서 플레이어를 킥하거나 다시 스폰시키는 코드를 돌리지 않는다(계획 8장 공통 (10)).
- PM 세션 모델은 11-14부터 Fable 5.2다(CEO가 바꿈). 검수·기록·완결성 점검처럼 PM을 대신하는 에이전트는 세션 모델을 따르고, 부서 에이전트는 CLAUDE.md 표 그대로다(W1-95).
- CEO가 '작업 마무리지어'·'작업 중단해'라고 하면 PC를 끈다는 뜻이다. 워크플로를 바로 멈추고 스냅샷 커밋·푸시를 한다.
- 작업 단위가 끝나면 hq, dev, design, security를 모두 커밋·푸시한다.
- 구현 계획(`docs/plans/phase1-plan.md`)은 약 470KB다. 한 번에 읽지 말고 장 제목(`## `, `### `)을 먼저 찾아 필요한 장만 나눠 읽는다. 작업별 상세 브리프는 부록 A에 있고 작업 JSON과 다르면 부록 A가 이긴다.
- 병렬 웨이브의 스크린샷은 카메라 잠금 `shared.__CamLock`으로 차례를 지킨다(계획 8장 (5), W2-03). 웨이브가 끝나면 `shared` 키가 남지 않았는지 본다.
- `screen_capture`는 한 번에 하나씩 부른다(둘을 같이 보내면 하나가 Request timeout이 난다). 이 도구는 Edit 카메라의 `CameraType`을 `Scriptable`로 남긴다. `execute_luau`로 `Fixed`로 바꿔도 호출이 끝나면 도구가 호출 전 값으로 되돌리므로 그대로 둔다(W2-43. Play에서 카메라가 캐릭터를 따라가는지는 T10이 본다). 캡처 그림은 세션 폴더 `tool-results/`에 jpg로 남는다(CEO에게 보여 줄 것은 design `docs/screenshots/`로 복사한다).
- 큰 파일을 Studio 임시 모듈에 올릴 때는 `ops/tools/luau_chunks.py`로 조각 코드를 만든다(서명이 기대와 다르면 쓰지 않는다, W2-36). 줄 범위만 필요하면 `ops/tools/luau_esc.py`.
- 스크립트 서명을 뽑을 때 `QAOwners` 줄은 길이·crc32를 출력하지 않는다(일치 여부만. 짧은 파일은 crc32로 값을 거꾸로 찾을 수 있다, 계획 8장 (3)). 계정 이름·번호가 문서에 섞였는지는 값을 출력하지 않고 길이·crc32로만 대조한다.
- 저장 전 '서비스 속성 0' 확인에서 `Lighting`의 엔진 표식 2개(`RBX_OriginalTechnologyOnFileLoad`, `RBX_LightingTechnologyUnifiedMigration`)는 세지 않는다(엔진이 단다, W2-62). 계정 이름·번호 대조는 Edit의 `Players`에서 길이와 crc32만 읽어(값은 출력하지 않는다) 바뀐 파일의 모든 위치와 맞춰 본다.
- Play 중 `screen_capture`는 로딩 화면만 찍힌다. 클라이언트에서 `PlayerGui.Loading`을 잠깐 끄고(HUD가 가리면 `Hud`도) 찍은 뒤 되돌린다(결정 문서 9.4).

## 6. 링크

- GitHub: https://github.com/SimpleMinerTycoon (hq, dev, design, security — 모두 비공개)
- 노션 본사: https://app.notion.com/p/412c7ff542c48196b119ead7c4e48f85
  - 작업 보드: https://app.notion.com/p/6f27ec11b8924c198ef40c58c9d5f9ad
  - 의사결정 로그: https://app.notion.com/p/412c7ff542c481a69a73edb87216a01d
  - CEO 승인 요청(1주 차 구현 계획과 존 1 아이디어): https://app.notion.com/p/413c7ff542c481179301d4ed00441530
  - 정보보안팀 킥오프 보고서: https://app.notion.com/p/413c7ff542c481729125cc71685b9e8c
- Roblox: 플레이스 '심플 마이너 타이쿤'(체험 이름 SimpleMinerTycoon), PlaceId 95514498463321, UniverseId 10775352099, 비공개
- 크리에이터 허브: https://create.roblox.com/dashboard/creations/experiences/10775352099/overview
