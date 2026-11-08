# 이어서 작업하기 (HANDOFF)

다른 PC나 새 Claude Code 세션에서 이 프로젝트를 이어갈 때 가장 먼저 읽는 문서다. 작업 단위가 끝날 때마다 '2. 지금 상태'를 갱신한다.

마지막 갱신: 2026-11-09 (1주 차 설계 진행 중)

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

- 단계: 로드맵 1주 차 프로토타입(존 1, 채광·가방·판매, 데이터 저장)의 **설계 단계**. Studio에는 아직 게임 코드가 없다.
- 기획안: `docs/SimpleMinerTycoon_기획안.md` v0.3 (법무 검토 반영, 서버당 5명). `.docx`는 v0.1 그대로다.
- 완료
  - 회사 체계: 부서 8개 + PM(`docs/ORG.md`), GitHub 비공개 레포 4개, 노션 본사·작업 보드·의사결정 로그
  - 부서 킥오프 보고서 5개(법무, 재무, 마케팅, 소셜미디어, 영업·비즈니스): 노션 '부서' 페이지
  - 개발 설계: `departments/dev/docs/architecture-A.md`(보안 우선), `architecture-B.md`(단순·빠름), `config-notes.md`, `src/ReplicatedStorage/Shared/Config.luau`(기획안 숫자 전체)
  - 디자인 설계: `departments/design/docs/zone1-level-design.md`, `ui-ux-spec.md`
  - 아트 레퍼런스: Studio `ServerStorage.ArtReference`(빌드 스크립트 `departments/design/build/reference/`)
  - 서버 최대 인원 5명 설정(크리에이터 허브), Studio API 서비스 접근 허용
- 진행 중 (이 문서를 갱신할 때 결과를 반영한다)
  - PM 통합 계획: `docs/plans/phase1-plan.md`
  - 정보보안팀 위협 모델·보안 기준·모의 해킹 계획: `departments/security/`
  - 존 1 아이디어 패키지: `docs/proposals/2026-11-09-zone1-ideas.md`

## 3. 다음 할 일

1. PM 계획에 보안 기준, 서버 5명, 존 1 아이디어(CEO가 고른 것)를 반영해 계획을 고친다.
2. 1주 차 구현 워크플로: 기초(Config, Remotes, ProfileStore) → 게임 시스템·맵·UI 병렬 → 통합 플레이테스트.
3. 보안 게이트: 모의 해킹 스크립트를 Client 데이터모델에서 돌려 모두 막히는지 확인한다.
4. 15분 테스트 준비.

## 4. 열린 결정 (CEO)

- 존 1 아이디어 중 1주 차에 넣을 것
- 집 부지 수(2주 차 전까지)
- 설계팀 질문: 모바일 채굴 큰 버튼 확정, 상점을 어디서나 열지, 시작 근력·스피드 0 또는 1, 광석 보상은 마지막 타격자 또는 기여도, StreamingEnabled 사용 여부
- 부서 보고서의 요청: 공개 날짜, 게임 정식 이름, SNS 계정 개설 여부

## 5. 주의

- Studio 작업은 사용자가 Ctrl+S로 저장해야 남는다. PC를 옮기기 전에 반드시 저장한다. 저장 없이 닫혀서 샘플이 사라진 적이 있다(2026-11-09).
- 모든 Studio 스크립트는 `departments/dev/src/`에, 맵·에셋 빌드 스크립트는 `departments/design/build/`에 같이 남긴다. Studio 내용이 날아가도 레포로 다시 만들 수 있게 한다.
- `studio_id`는 Studio를 다시 열면 바뀐다. 작업 전에 `list_roblox_studios`로 다시 받고, 이름에 `placeId: 95514498463321`이 있는 것만 쓴다.
- Studio 창이 최소화되면 `screen_capture`가 하얀 화면을 돌려준다.
- 작업 단위가 끝나면 hq, dev, design, security를 모두 커밋·푸시한다.

## 6. 링크

- GitHub: https://github.com/SimpleMinerTycoon (hq, dev, design, security — 모두 비공개)
- 노션 본사: https://app.notion.com/p/412c7ff542c48196b119ead7c4e48f85
  - 작업 보드: https://app.notion.com/p/6f27ec11b8924c198ef40c58c9d5f9ad
  - 의사결정 로그: https://app.notion.com/p/412c7ff542c481a69a73edb87216a01d
- Roblox: 플레이스 '심플 마이너 타이쿤'(체험 이름 SimpleMinerTycoon), PlaceId 95514498463321, UniverseId 10775352099, 비공개
- 크리에이터 허브: https://create.roblox.com/dashboard/creations/experiences/10775352099/overview
