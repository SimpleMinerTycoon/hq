# 이어서 작업하기 (HANDOFF)

다른 PC나 새 Claude Code 세션에서 이 프로젝트를 이어갈 때 가장 먼저 읽는 문서다. 작업 단위가 끝날 때마다 '2. 지금 상태'를 갱신한다.

마지막 갱신: 2026-11-10 01:58 (CEO 지시로 작업 중단. 설계 마무리 완료, 최종 검수 워크플로는 중단, CEO 결정은 다음 작업일에)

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

- 단계: 로드맵 1주 차 프로토타입(존 1, 채광·가방·판매, 데이터 저장)의 **설계를 마쳤고, 구현 계획의 CEO 승인을 기다린다.** Studio에는 아직 게임 코드가 없다.
- 기획안: `docs/SimpleMinerTycoon_기획안.md` v0.3 (법무 검토 반영, 서버당 5명). `.docx`는 v0.1 그대로다.
- 완료
  - 회사 체계: 부서 8개 + PM(`docs/ORG.md`), GitHub 비공개 레포 4개, 노션 본사·작업 보드·의사결정 로그
  - 부서 킥오프 보고서 6개(법무, 재무, 마케팅, 소셜미디어, 영업·비즈니스, 정보보안): 노션 '부서' 페이지
  - **1주 차 구현 계획(바인딩)**: `docs/plans/phase1-plan.md`(안 A 기반, 작업 36개, 웨이브 10개)와 작업 목록 `docs/plans/phase1-tasks.json`. 독립 검토 34건과 보안 게이트 1 검토 16건을 반영했고, 보안 재검토에서 통과했다(2026-11-10). CEO 질문은 계획 12장 Q1~Q20. 검토 입력 기록은 `docs/plans/reviews/`
  - 존 1 아이디어 패키지(CEO 승인 대기): `docs/proposals/2026-11-09-zone1-ideas.md`(필수 F1~F5, 선택 Z1~Z9). 패키지의 최신판은 계획 6장·12장이다. 첫 15분 모델 `sim/first15.py`
  - 개발: `Config.luau`를 기획안 v0.3에 맞춤(서버 5명, '랜덤 상자', 그룹 가입 보상, 보상형 광고 출시 제외), 이동 검사 값은 서버 전용 `src/ServerScriptService/Server/Core/SecurityConfig.luau`로 분리. ProfileStore 공식 원본 반입(`departments/dev/vendor/ProfileStore`, 커밋 45c9847, 해시 확인). `architecture-A.md`·`B.md`는 계획으로 대체됐다
  - 디자인 설계: `departments/design/docs/zone1-level-design.md`, `ui-ux-spec.md`(계획에 맞춘 갱신은 작업 T05·T06이 한다)
  - 아트 레퍼런스: Studio `ServerStorage.ArtReference`(빌드 스크립트 `departments/design/build/reference/`)
  - 정보보안 v0.2: `departments/security/`의 보안 기준·위협 모델·레드팀 계획, 독립 검토와 계획 보안 검토 기록(`reviews/`)
  - 노션: 'CEO 승인 요청' 페이지(1주 차 구현 계획과 존 1 아이디어), 의사결정 로그 3건, 작업 보드 갱신
  - 서버 최대 인원 5명 설정(크리에이터 허브), Studio API 서비스 접근 허용
- Studio: 마지막 저장 이후 바뀐 것이 없다(아트 레퍼런스만 있다).
- 워크플로
  - 2026-11-09에 중단했던 워크플로 3개의 남은 단계는 `smt-phase1-plan-finalize`(에이전트 16개)로 모두 끝냈다(2026-11-10 새벽).
  - **최종 검수 `smt-phase1-final-check`는 2026-11-10 01:58에 CEO 지시로 중단했다.** 순서는 감사 7개(검토 반영 확인 2, 문서 간 일관성, 기획안 대비 차이, 웨이브 1 착수 준비 개발·디자인, 노션 점검) → PM 종합(확인된 문제만 고치고 `docs/plans/phase1-final-check.md`와 CEO 결정표 작성) → 노션 바로잡기인데, 노션 점검 하나만 끝났다. 끝난 결과는 `docs/plans/reviews/2026-11-10-final-check-partial.json`에 있다. 계획 문서는 이 워크플로에서 바뀌지 않았다.
  - 다시 돌리는 법: 같은 Claude Code 세션이면 같은 스크립트를 run ID `wf_64af6d8e-08e`로 이어서 돌린다(끝난 노션 점검은 캐시로 넘어간다). 새 세션이나 다른 PC면 `ops/workflows/smt-phase1-final-check-*.js`의 맨 위 `ROOT`를 그 PC 폴더로, 입력 파일 경로(`F.inputs`)를 `docs/plans/reviews/2026-11-10-finalize-review-inputs.json`으로 바꿔 처음부터 돌린다(약 1시간).
- 노션 'CEO 승인 요청' 페이지에 계획과 다른 곳이 있다(노션 점검 결과, 아직 고치지 않음): 웨이브를 8개로 적음(계획은 10개), 작업 수 36개가 없음, Q8(광석 보상)을 '예'로 묶고 Q5·Q8~Q11 설명이 빠짐, Z6(시작 펫)을 미루면 기획안의 '0분: 튜토리얼 펫'과 달라진다는 단서가 빠짐, 보안 판정 경과(조건부 통과 → 재검토 통과, 사소한 지적 3건)가 빠짐. CEO 결정 전에 바로잡는다. 그때까지 결정의 기준은 계획 12장이다.

## 3. 다음 할 일

1. 최종 검수를 마저 돌리고(2장 '다시 돌리는 법', 약 1시간) 노션 'CEO 승인 요청' 페이지를 바로잡은 뒤, CEO 결정을 받는다(계획 12장 Q1~Q20, 항목마다 PM 권고 기본값이 있다).
2. CEO 답을 계획 12장 승인 상태 표와 `phase1-tasks.json`의 `approval.status`에 반영하고, 결정 기록(`GAME_DESIGN.md`, 계획 13장 문구), 기획안 v0.4(Q12 승인 시), 계획 13장의 PM 후속 정리(CLAUDE.md 문구 등)를 마친다.
3. 1주 차 구현 워크플로: 웨이브 1 기초(T01~T07) → 2 에셋·스모크 → 3 게임 시스템·클라이언트 → 4 코어 통합 + CEO 실폰 점검 → 5 존 1 패키지 → 6 최종 통합 → 7 레드팀(보안 게이트 2) → (8·9 수정·재시험) → 10 15분 테스트(목표 11-18). 웨이브마다 CEO가 Studio를 저장(Ctrl+S)하고 PM이 4개 레포를 커밋한다.
4. 15분 테스트 준비: 테스터 5명(이 게임을 처음 하는 계정, 폰 4명 이상), 비공개 게시본 접근 방법 사전 점검.

## 4. 열린 결정 (CEO)

- 계획 12장 Q1~Q20(항목마다 PM 권고 기본값이 있다): 존 1 패키지 항목별 1주 차·2주 차, 광석 보상(마지막 타격자 또는 기여도), 리셋 정책, 시작 근력·스피드와 모바일 채굴 버튼·상점 위치·StreamingEnabled(이전 '설계팀 질문'은 Q2·Q8·Q16~Q18로 옮김), 15분 테스트 보안 모드 규칙, 테스트 날짜·테스터, CEO가 Studio에서 직접 할 설정 확인
- 나중: 집 부지 수(2주 차 집 작업 전), 곡괭이 상자 3단계 확정 칸 전설 확률(Config 24.5%, 기획안 24.4%), 공개 날짜, 게임 정식 이름, SNS 계정 개설 여부, 밴 문의 창구와 제한 유저의 랜덤 상자 결제 처리(결제를 넣기 전)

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
