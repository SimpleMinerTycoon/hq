# 이어서 작업하기 (HANDOFF)

다른 PC나 새 Claude Code 세션에서 이 프로젝트를 이어갈 때 가장 먼저 읽는 문서다. 작업 단위가 끝날 때마다 '2. 지금 상태'를 갱신한다.

마지막 갱신: 2026-11-14 11:10 (웨이브 1 마무리 2차 실행 중: 남은 지적 고치기·검수, 기록 마감, 완결성 점검, 웨이브 2 사전 점검)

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

- 단계: 로드맵 1주 차 프로토타입(존 1, 채광·가방·판매, 데이터 저장)을 **구현 중이다. 웨이브 1(T01~T07)을 2026-11-10 13:30에 시작했다.** 1일 차 = 11-10. 11-11~11-13은 작업이 없어서 일정이 3일 밀렸다(결정 W1-91): 2일 차 = 11-14, **15분 테스트 목표 11-21(토)**. CEO 확인이 필요하다(테스터 날짜).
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
  - 개발: `Config.luau`를 기획안 v0.3에 맞춤(서버 5명, '랜덤 상자', 그룹 가입 보상, 보상형 광고 출시 제외), 이동 검사 값은 서버 전용 `src/ServerScriptService/Server/Core/SecurityConfig.luau`로 분리. ProfileStore 공식 원본 반입(`departments/dev/vendor/ProfileStore`, 커밋 45c9847, 해시 확인). `architecture-A.md`·`B.md`는 계획으로 대체됐다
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
  - **웨이브 1 마무리 2차 `smt-wave1-close2`(run ID `wf_7bec4ff7-f07`, 11-14 11:05 시작)가 돌고 있다.** 기준 문서는 `docs/plans/reviews/2026-11-14-wave1-closeout-2.md`(결정 W1-70~W1-95: 남은 질문의 PM 답, 재검수 minor 10건 처리, 규칙 (9) 보강과 (10), 일정)다.
    1. 개발 minor 4건(W1-83~86)과 디자인 minor 1건(W1-89) 고치기 → PM 독립 검수(최대 2회).
    2. 기록 담당이 2차 결정을 계획·작업 JSON·GAME_DESIGN·probes 문서에 옮긴다. 계획 14.5 2차 문단 끝의 '검수:' 줄은 PM이 실행 뒤에 채운다.
    3. 완결성 점검(읽기 전용).
    4. 웨이브 2 사전 점검(읽기 전용): T08·T09(디자인), T10(개발. `docs/plans/reviews/2026-11-14-t10-carry.md`를 새로 만든다).
    - PM이 직접 고친 문서: dev `architecture-A.md` 211행과 `config-notes.md` 9.7(W1-82), security `rt57-patterns.md` 1장과 변경 이력(W1-90). 검수가 `git diff`로 보도록 실행이 끝날 때까지 커밋하지 않는다.
    - 이 실행이 끊기면: 네 레포의 `git status`로 바뀐 파일을 보고, Studio 스크립트 서명을 dev 미러와 대조한 뒤 남은 단계만 다시 돌린다. minor 원문은 PM 세션 임시 폴더의 `wave1_minors.md`에 있다(커밋하지 않음. 없으면 위 journal에서 다시 뽑는다).
- 노션 'CEO 승인 요청' 페이지는 계획과 맞췄다(웨이브 10개, 작업 36개, 보안 게이트 경과, 결정 체크리스트 Q1~Q29·L1~L4). 바로잡기 에이전트가 CEO가 직접 체크한 줄을 지웠는데, 노션 변경 기록으로 확인하고 PM이 되살렸다(최종 검수 문서 9절). 노션을 고치는 작업은 앞으로 '사람이 직접 고친 곳은 지우지 않는다'를 지시에 넣는다.

## 3. 다음 할 일

1. 웨이브 1 마무리 2차 결과 검수(`wf_7bec4ff7-f07`)
   - 검수 판정, 기록 담당이 고친 hq 문서, 완결성 점검의 빈틈, 웨이브 2 사전 점검 결과를 본다.
   - 계획 14.5 2차 문단 끝의 '검수:' 줄을 채운다.
   - 네 레포를 커밋·푸시하고 노션(작업 보드·의사결정 로그)을 갱신한다.
   - Studio 저장: 이번 실행에서 개발 스크립트 5개가 바뀐다. Studio MCP에 저장 도구 `save_place`가 생겼다(Ctrl+S와 같고 게시는 안 함). CEO가 PM이 이 도구로 저장하는 것을 승인했다(11-14, W1-94). PM이 독립 검수 통과 뒤, 다른 에이전트가 Studio를 쓰지 않을 때 저장한다. 계획 8장 (0)·3장 규칙 9·7장의 'CEO 저장' 문장은 기록 담당 실행이 끝난 뒤 PM이 고친다.
2. CEO 요청: Q13 설정. 화면 이름 그대로 단계별로 안내한다. 이 Studio에는 '게임 설정'이 없고 '파일 > 체험 설정'이 있다. 저장하면 `studio_id`가 바뀐다. 조명 항목은 이 Studio에 `LightingStyle`·`PrioritizeLightingQuality`가 보이므로 사전 점검 결과(W1-93)로 문구를 정한다. 이 값들은 스크립트로 읽을 수 없어 CEO가 화면에서 봐야 한다.
   - LoadStringEnabled 끔
   - 복사 허용 끔·서드파티 텔레포트 불허
   - 아바타 R15
   - Lighting Technology = ShadowMap
   - 'Studio의 API 서비스 이용' 켜짐
3. 웨이브 2(T08 광석·곡괭이, T09 소품·조명 → T10 기초 스모크 플레이테스트). 웨이브마다 '사전 점검 → 구현 → 검수 → 커밋 → CEO 저장'으로 돈다. 새 규칙 (9)를 프롬프트에 넣는다. 작업 하나가 검수를 통과할 때마다 CEO에게 저장을 부탁한다.
4. 기획안 v0.4(Q12 승인, Q1 결정됨): 제안서 14장을 계획 값으로 고쳐 넣는다. 웨이브 1이 끝난 뒤(작업 에이전트가 기획안을 읽는 중에는 바꾸지 않는다) PM이 만들고 CEO에게 보여 준다.
5. 1주 차 구현 워크플로: 웨이브 1 기초(T01~T07) → 2 에셋·스모크 → 3 게임 시스템·클라이언트 → 4 코어 통합 + CEO 실폰 점검 → 5 존 1 패키지 → 6 최종 통합 → 7 레드팀(보안 게이트 2) → (8·9 수정·재시험) → 10 15분 테스트(목표 11-21, 3일 밀림). 웨이브마다 CEO가 Studio를 저장(Ctrl+S)하고 PM이 4개 레포를 커밋한다.
6. 15분 테스트 준비: 테스터 5명(이 게임을 처음 하는 계정, 폰 4명 이상), 비공개 게시본 접근 방법 사전 점검.

## 4. 열린 결정 (CEO)

계획 12장의 Q1~Q29와 PF-52는 모두 정해졌다(2026-11-10, 결과는 `GAME_DESIGN.md` 변경 기록). 남은 것은 나중 항목뿐이다.

- L1 집 부지 수(권고 5칸, 2주 차 집 작업 전), L2 곡괭이 상자 3단계 확정 칸 전설 24.5%(기획안 v0.4 때 같이), L3 공개 날짜·정식 이름·SNS 계정(출시 점검 전), L4 밴 문의 창구와 제한 유저의 랜덤 상자 결제 처리(결제 설계 전)
- CEO가 할 일: 테스터 5명 모집(지금~7일 차, 이 게임을 처음 하는 계정, 폰 4명 이상, 동의 받기), 웨이브마다 저장, 5·8일 차 비공개 게시와 실폰 점검, 6일 차 2~3명 테스트, 8일 차 두 기기 시험, 9일 차(11-21) 15분 테스트 진행(날짜는 8.1 표에서 3일씩 밀림)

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
  - 자동 복구 파일은 이 PC에 남지 않았다. 그래서 작업 하나가 끝날 때마다 저장을 부탁한다.
- `StarterGui.ShowDevelopmentGui`는 플레이스에 저장되지 않는다. Studio를 다시 열면 PM이 false로 다시 쓴다.
- Edit 데이터모델의 `Players`에는 편집 중인 CEO 계정이 1명 있다. 출력 창의 '… joined live editing session' 줄은 CEO 본인이다(11-14 확인). Edit에서 플레이어를 킥하거나 다시 스폰시키는 코드를 돌리지 않는다(계획 8장 공통 (10)).
- PM 세션 모델은 11-14부터 Fable 5.2다(CEO가 바꿈). 검수·기록·완결성 점검처럼 PM을 대신하는 에이전트는 세션 모델을 따르고, 부서 에이전트는 CLAUDE.md 표 그대로다(W1-95).
- CEO가 '작업 마무리지어'·'작업 중단해'라고 하면 PC를 끈다는 뜻이다. 워크플로를 바로 멈추고 스냅샷 커밋·푸시를 한다.
- 작업 단위가 끝나면 hq, dev, design, security를 모두 커밋·푸시한다.
- 구현 계획(`docs/plans/phase1-plan.md`)은 약 270KB다. 한 번에 읽지 말고 장 제목(`## `, `### `)을 먼저 찾아 필요한 장만 나눠 읽는다. 작업별 상세 브리프는 부록 A에 있고 작업 JSON과 다르면 부록 A가 이긴다.

## 6. 링크

- GitHub: https://github.com/SimpleMinerTycoon (hq, dev, design, security — 모두 비공개)
- 노션 본사: https://app.notion.com/p/412c7ff542c48196b119ead7c4e48f85
  - 작업 보드: https://app.notion.com/p/6f27ec11b8924c198ef40c58c9d5f9ad
  - 의사결정 로그: https://app.notion.com/p/412c7ff542c481a69a73edb87216a01d
  - CEO 승인 요청(1주 차 구현 계획과 존 1 아이디어): https://app.notion.com/p/413c7ff542c481179301d4ed00441530
  - 정보보안팀 킥오프 보고서: https://app.notion.com/p/413c7ff542c481729125cc71685b9e8c
- Roblox: 플레이스 '심플 마이너 타이쿤'(체험 이름 SimpleMinerTycoon), PlaceId 95514498463321, UniverseId 10775352099, 비공개
- 크리에이터 허브: https://create.roblox.com/dashboard/creations/experiences/10775352099/overview
