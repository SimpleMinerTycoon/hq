# 이어서 작업하기 (HANDOFF)

다른 PC나 새 Claude Code 세션에서 이 프로젝트를 이어갈 때 가장 먼저 읽는 문서다. 작업 단위가 끝날 때마다 '2. 지금 상태'를 갱신한다.

마지막 갱신: 2026-11-10 11:30 (최종 검수 완료, 판정 '조건부 착수 가능'. CEO가 계획 질문 16개를 승인했고 남은 결정을 기다린다)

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

- 단계: 로드맵 1주 차 프로토타입(존 1, 채광·가방·판매, 데이터 저장)의 **설계와 최종 검수를 마쳤다(판정 '조건부 착수 가능').** CEO가 2026-11-10 09:55에 노션 승인 페이지에서 계획 12장 질문 16개(Q2~Q12, Q15~Q19)를 권고대로 승인했다. 남은 결정(4장)을 받으면 웨이브 1을 시작한다. Studio에는 아직 게임 코드가 없다.
- 기획안: `docs/SimpleMinerTycoon_기획안.md` v0.3 (법무 검토 반영, 서버당 5명). `.docx`는 v0.1 그대로다.
- 완료
  - 회사 체계: 부서 8개 + PM(`docs/ORG.md`), GitHub 비공개 레포 4개, 노션 본사·작업 보드·의사결정 로그
  - 부서 킥오프 보고서 6개(법무, 재무, 마케팅, 소셜미디어, 영업·비즈니스, 정보보안): 노션 '부서' 페이지
  - **1주 차 구현 계획(바인딩)**: `docs/plans/phase1-plan.md`(안 A 기반, 작업 36개, 웨이브 10개)와 작업 목록 `docs/plans/phase1-tasks.json`. 독립 검토 34건과 보안 게이트 1 검토 16건을 반영했고, 보안 재검토에서 통과했다(2026-11-10). CEO 질문은 계획 12장 Q1~Q20. 검토 입력 기록은 `docs/plans/reviews/`
  - **최종 검수**(2026-11-10): `docs/plans/phase1-final-check.md`. 감사 6개(검토 반영 확인 2, 문서 간 일관성, 기획안 대비 차이, 웨이브 1 착수 준비 개발·디자인)와 노션 점검. 고친 것 FC-01~52는 계획 14.3에, CEO 결정표는 6절에 있다. 부서 문서 정리는 웨이브 1 작업(T01·T02·T03·T05·T06·T07)과 T08이 한다
  - CEO 승인 기록: 계획 12장 승인 상태 표, `docs/GAME_DESIGN.md` 변경 기록(항목별 한 줄, 서버 허용치 D-8 문구)
  - 존 1 아이디어 패키지(Q1 답 대기): `docs/proposals/2026-11-09-zone1-ideas.md`(필수 F1~F5, 선택 Z1~Z9). 패키지의 최신판은 계획 6장·12장이다. 첫 15분 모델 `sim/first15.py`
  - 개발: `Config.luau`를 기획안 v0.3에 맞춤(서버 5명, '랜덤 상자', 그룹 가입 보상, 보상형 광고 출시 제외), 이동 검사 값은 서버 전용 `src/ServerScriptService/Server/Core/SecurityConfig.luau`로 분리. ProfileStore 공식 원본 반입(`departments/dev/vendor/ProfileStore`, 커밋 45c9847, 해시 확인). `architecture-A.md`·`B.md`는 계획으로 대체됐다
  - 디자인 설계: `departments/design/docs/zone1-level-design.md`, `ui-ux-spec.md`(계획에 맞춘 갱신은 작업 T05·T06이 한다)
  - 아트 레퍼런스: Studio `ServerStorage.ArtReference`(빌드 스크립트 `departments/design/build/reference/`)
  - 정보보안 v0.2: `departments/security/`의 보안 기준·위협 모델·레드팀 계획, 독립 검토와 계획 보안 검토 기록(`reviews/`)
  - 노션: 'CEO 승인 요청' 페이지(1주 차 구현 계획과 존 1 아이디어), 의사결정 로그 3건, 작업 보드 갱신
  - 서버 최대 인원 5명 설정(크리에이터 허브), Studio API 서비스 접근 허용
- Studio: 마지막 저장 이후 바뀐 것이 없다(아트 레퍼런스만 있다).
- 워크플로
  - 2026-11-09에 중단했던 워크플로 3개의 남은 단계는 `smt-phase1-plan-finalize`(에이전트 16개)로 모두 끝냈다(2026-11-10 새벽).
  - 최종 검수 `smt-phase1-final-check`는 2026-11-10 11:17에 끝났다(01:58에 CEO 지시로 멈췄다가 09:56에 이어서 돌림, 에이전트 9개). 결과는 위 '최종 검수'.
- 노션 'CEO 승인 요청' 페이지는 계획과 맞췄다(웨이브 10개, 작업 36개, 보안 게이트 경과, 결정 체크리스트 Q1~Q29·L1~L4). 바로잡기 에이전트가 CEO가 직접 체크한 줄을 지웠는데, 노션 변경 기록으로 확인하고 PM이 되살렸다(최종 검수 문서 9절). 노션을 고치는 작업은 앞으로 '사람이 직접 고친 곳은 지우지 않는다'를 지시에 넣는다.

## 3. 다음 할 일

1. 남은 CEO 결정을 받는다(4장). 빌드 시작 전에 필요한 것은 Q13·Q14·Q27·Q29다.
2. 웨이브 1 사전 점검: 최종 검수가 고친 내용(계획 약 66KB 증가)이 새 모순을 만들지 않았는지, 웨이브 1 브리프(T01~T07)를 그대로 실행할 수 있는지 확인하고 확인된 문제만 고친다.
3. CEO 답을 계획 12장 승인 상태 표, `phase1-tasks.json`의 `approval.status`, `GAME_DESIGN.md` 변경 기록, 노션 체크리스트에 반영한다. 웨이브 1 직전 PM 준비(계획 7장: 공유 폴더 골격, 작업 프롬프트에 8장 공통 (0)과 T05 스위치, Q29가 '예'면 CLAUDE.md 단락)를 한다. 계획 13장의 PM 후속 정리(CLAUDE.md '모의 해킹 스크립트' 문구 등)도 이때 한다. Q1 답 뒤에는 기획안 v0.4(Q12 승인됨)를 만든다.
3. 1주 차 구현 워크플로: 웨이브 1 기초(T01~T07) → 2 에셋·스모크 → 3 게임 시스템·클라이언트 → 4 코어 통합 + CEO 실폰 점검 → 5 존 1 패키지 → 6 최종 통합 → 7 레드팀(보안 게이트 2) → (8·9 수정·재시험) → 10 15분 테스트(목표 11-18). 웨이브마다 CEO가 Studio를 저장(Ctrl+S)하고 PM이 4개 레포를 커밋한다.
4. 15분 테스트 준비: 테스터 5명(이 게임을 처음 하는 계정, 폰 4명 이상), 비공개 게시본 접근 방법 사전 점검.

## 4. 열린 결정 (CEO)

기준은 계획 12장이고, 항목마다 PM 권고 기본값이 있다. 승인된 것: Q2~Q12, Q15~Q19(2026-11-10).

- 빌드 시작 전: Q13 Studio 설정 확인·4일 차 네트워크 모사·6일 차 다인 테스트, Q14 웨이브마다 저장·게시 2번·실폰 점검 2번·두 기기 시험·빌드 중 Studio 손대지 않기, Q27 1주 차 기본 동작(몸 통과, 곡괭이 늘 손에, 죽어도 가방 유지, 설정 7개, 가방 카드 평면 아이콘), Q29 CLAUDE.md에 구현 규칙 한 단락
- 웨이브 3 전(빌드 2일 차까지): Q1 존 1 패키지(권고 F1~F5 + Z1~Z5, Z6~Z9는 2주 차), Q24 광석 종류를 다시 생길 때 구역 비율로 새로 정하기, Q26 '숨은 상자' 화면 이름을 '숨은 보물'로, Q28 월드 간판은 1주 차에 한국어만
- 15분 테스트 전: Q20 날짜(승인일 + 8일)·테스터 5명·동의 항목, Q21 4주 차 공개 목표 유지, Q22 이 프로토타입으로 15분 게이트 판정, Q23 '이탈' 판정표
- 나중: Q25 중앙 광장과 포탈 2 위치(2주 차 광장 설계 전), L1 집 부지 수(권고 5칸), L2 곡괭이 상자 전설 24.5%, L3 공개 날짜·정식 이름·SNS 계정, L4 밴 문의 창구와 제한 유저의 랜덤 상자 결제 처리

## 5. 주의

- Studio 작업은 사용자가 Ctrl+S로 저장해야 남는다. PC를 옮기기 전에 반드시 저장한다. 저장 없이 닫혀서 샘플이 사라진 적이 있다(2026-11-09).
- 모든 Studio 스크립트는 `departments/dev/src/`에, 맵·에셋 빌드 스크립트는 `departments/design/build/`에 같이 남긴다. Studio 내용이 날아가도 레포로 다시 만들 수 있게 한다.
- `studio_id`는 Studio를 다시 열면 바뀐다. 작업 전에 `list_roblox_studios`로 다시 받고, 이름에 `placeId: 95514498463321`이 있는 것만 쓴다.
- Studio 창이 최소화되면 `screen_capture`가 하얀 화면을 돌려준다.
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
