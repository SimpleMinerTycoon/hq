# SimpleMinerTycoon

Roblox 채굴(광산) 타이쿤 게임. CEO(사용자)가 쓴 기획안을 바탕으로 회사처럼 부서를 나눠 Roblox Studio에 직접 구현한다.

- 사용자와는 **한국어**로 대화한다. (Studio UI도 한국어)
- 기획 원본은 `docs/SimpleMinerTycoon_기획안.md`다(CEO가 계속 갱신한다). 숫자는 모두 여기서 가져오고, 기획안이 바뀌면 Config도 같이 고친다.
- 회사가 내린 세부 결정과 변경 기록은 `docs/GAME_DESIGN.md`에 쌓는다.
- 새 PC나 새 세션에서 시작하면 먼저 `docs/HANDOFF.md`를 읽는다(새 PC 준비, 지금 상태, 다음 할 일, 열린 결정).

## 회사 운영 방식

SimpleMinerTycoon은 하나의 회사처럼 움직인다. 사용자(안정민)가 CEO이고, Claude는 PM(총괄)으로서 부서 에이전트에게 일을 나눠 지시하고 결과를 통합·검수한다. 부서와 부서별 역할, 6개 핵심 스킬은 `docs/ORG.md`에 정리돼 있다(부서 1~7: 개발, 디자인, 마케팅, 소셜미디어, 재무, 영업·비즈니스, 법무. 원본 캡처는 로컬 `부서 이미지/`에만 있고 레포에는 없다). 부서 8 정보보안팀은 CEO 지시로 2026-11-09에 신설했고, 자세한 원칙은 `departments/security/README.md`에 있다.

| 역할 | 맡는 일 | 모델 |
|---|---|---|
| PM·총괄 | 계획, 작업 분배, 추가 지시, 통합, 최종 검수 | Opus 5.5, 최대 추론 |
| 개발팀 | Studio 코드, 데이터 저장, 결제, 테스트 | Sonnet 5.5, 최대 추론 |
| 디자인팀 | 맵·에셋 키트 제작, UI | Sonnet 5.5, 최대 추론 (문서·검토만 할 때는 보통 추론) |
| 정보보안팀 | 치트·해킹·역공학(REA) 방어, 보안 검토, 모의 해킹 | Sonnet 5.5, 최대 추론 (체크리스트 갱신 같은 가벼운 일은 보통 추론) |
| 마케팅·소셜미디어·재무·영업/비즈니스·법무 | 문서, 점검, 계획 | Sonnet 5.5, 보통 추론 |

- **2026-12-05 CEO 지시(위 표의 모델 칸보다 우선한다): 서브 에이전트(부서 에이전트와 검수 에이전트 모두)는 Opus 5.5, 최대 추론으로 돌리고 빠름 모드를 쓴다. 서브 에이전트를 최대한 많이 병렬로 쓴다.** Studio는 하나라서 Play는 여전히 한 번에 한 에이전트만 한다.
- **2026-12-05 14:40 CEO 지시(바로 위 지시에 더한다): 세밀한 작업이 필요한 부분은 Fable 5.2로 한다.** PM이 읽은 범위(CEO가 다르게 말하면 그 말을 따른다): Studio의 스크립트·UI·맵을 고치는 일, 독립 검수와 완결성 점검, 정보보안 검토와 모의 해킹, 확인 Play(재고 판정하는 일), PM의 판정과 통합은 Fable 5.2, 최대 추론으로 한다. 양이 많고 단순한 일(문서 초안, 요약, 색인, 노션 정리)은 Opus 5.5, 최대 추론 그대로 둔다. 워크플로에서는 에이전트의 `model`을 `'fable'`로 넘긴다. 이미 돌고 있는 워크플로는 멈추지 않고, 다음에 띄우는 것부터 따른다.
- 로드맵은 기획안의 5단계와 게이트를 따른다: 1주 차 프로토타입(존 1, 채광·가방·판매, 데이터 저장) → 15분 테스트 → 2~3주 차 출시 빌드 → 출시 점검 → 4주 차 공개 출시 → 주간 업데이트 → 8주 차 v1.0.
- GitHub 회사 조직은 https://github.com/SimpleMinerTycoon 이다. 부서별 레포는 **반드시 비공개**로 만든다.
  - `hq`: 이 폴더(기획안, 시뮬레이션, 로드맵, CLAUDE.md, `setup.ps1`, `.mcp.json`, 워크플로 스크립트 `ops/workflows/`, Claude 메모리 사본 `docs/claude-memory/`). `부서 이미지/`(외부 게시물 캡처)와 `departments/`는 커밋하지 않는다. 새 PC에서는 hq를 받은 뒤 `setup.ps1`이 부서 레포를 `departments/` 아래에 받는다.
  - `dev`: `departments/dev` (Studio 스크립트 미러, Config, 기술 문서)
  - `design`: `departments/design` (맵·에셋 빌드 스크립트, UI 스펙, 레퍼런스)
  - `security`: `departments/security` (위협 모델, 보안 기준, 검토 기록, 공격 재현 절차(벡터 표)와 레드팀 기록. 취약점 정보라 세부 내용은 공개된 곳에 옮기지 않는다)
  - 다른 부서 레포는 파일 산출물이 생길 때 만든다.
- 보안 게이트: 단계마다 구현 전에 정보보안팀이 계획을 보안 기준으로 검토하고, 구현 후에는 플레이테스트의 Client 데이터모델에서 공격 재현 절차(벡터 표)를 실행해 서버가 모두 막는지 확인한다. 통과해야 다음 단계로 간다.
- 노션: 외부로 내보내는 데이터(부서 보고서, 작업 보드, 의사결정 로그, 회의록)는 노션 'SimpleMinerTycoon 본사' 페이지 아래에 둔다.
- 커밋은 각 레포에 설정된 로컬 git 사용자(CEO GitHub 계정, noreply 이메일)로 하고, 메시지 끝에 Claude 공동 작성 줄을 붙인다.

## Studio 연결: Roblox Studio 내장 MCP 서버

- Claude Code에 `Roblox_Studio`라는 이름으로 등록되어 있다 (이 프로젝트 전용 local scope, `~/.claude.json`).
  - 명령: `cmd.exe /c "cd /d %LOCALAPPDATA%\Roblox && .\mcp.bat"` (Studio의 '빠른 연결'에 나오는 명령 그대로)
  - `mcp.bat`은 Studio가 만드는 래퍼로, 현재 버전의 `StudioMCP.exe`를 실행한다. Studio가 업데이트돼도 그대로 동작한다.
  - 상태 확인: `claude mcp get Roblox_Studio`
  - 새 PC용으로 같은 서버 정의가 레포의 `.mcp.json`(프로젝트 범위)에도 있다. Claude Code가 처음 열 때 사용 허용을 묻는다.
- Studio 쪽 조건:
  1. Studio에 로그인되어 있을 것. 로그인이 풀리면 플레이스가 안 열리고 어시스턴트도 보이지 않는다 (로그에 `User is not authenticated`).
  2. **플레이스가 열려 있을 것.** 시작 화면에서는 `list_roblox_studios`가 빈 목록(`{"studios":[]}`)을 돌려준다.
  3. MCP 서버가 켜져 있을 것. 창 오른쪽 아래 상태 표시줄의 `MCP off/on` 클릭 → 어시스턴트 설정 > MCP 서버 > "Studio를 MCP 서버로 사용".
- MCP 서버는 Claude Code 세션이 시작될 때만 로드된다. Studio 도구가 안 보이면 새 세션을 연다.

### 도구 사용 메모
- 모든 호출에 `studio_id`가 필요하다. 작업을 시작할 때 `list_roblox_studios`로 먼저 확인한다. 응답은 `{"studios":[{"id":"<uuid>","name":...}]}` 형태이고, `id` 값을 `studio_id`로 넘긴다. `id`는 Studio를 다시 열거나 저장하면 바뀌므로 오래된 값을 재사용하지 않는다. `name`은 Studio가 기억하는 이름이라 늦게 바뀔 수 있다. 실제 게임 이름은 `open_cloud_invoke`로 `GET /cloud/v2/universes/10775352099`를 조회한다.
- 탐색: `search_game_tree`, `inspect_instance`, `script_search`, `script_grep`, `script_read`
- 스크립트 작성·수정: `multi_edit` (경로에 스크립트가 없으면 새로 만든다, `datamodel_type` 필요)
- 월드 구성·일괄 작업: `execute_luau` (인자: `code`, `datamodel_type` = Edit / Server / Client, `studio_id`). 플레이 중이 아니면 Edit만 쓸 수 있다 (`get_studio_state`로 확인).
- 테스트: `start_stop_play` → `get_console_output`, `screen_capture`, `character_navigation`, `user_keyboard_input` / `user_mouse_input`
- 상태: `get_studio_state`
- 저장: `save_place` (Ctrl+S와 같다. 게시는 하지 않는다. 저장하면 `studio_id`가 바뀐다. 누가 언제 쓰는지는 아래 '작업 방식')
- Studio 창이 최소화돼 있으면 `screen_capture`가 하얀 화면(뷰 큐브만 보임)을 돌려준다. 사용자에게 창을 띄워 달라고 한다. 창을 직접 띄우지 않는다(포커스를 뺏으면 사용자의 키 입력이 Studio로 들어갈 수 있다).

## 작업 방식
- 스크립트는 Studio 안에 직접 작성한다 (현재 Rojo 등 로컬 소스 동기화는 쓰지 않는다).
- Studio 스크립트를 만들거나 고치면 `departments/dev/src/`에 Studio 계층과 같은 경로로 미러하고 커밋한다.
- Studio는 하나뿐이다. 여러 에이전트가 동시에 일할 때는 각자 맡은 폴더·스크립트만 고치고, 플레이테스트(`start_stop_play`)는 한 번에 한 에이전트만 한다.
- 아트 레퍼런스(블록 조립 곡괭이, 스타일 샘플)는 Studio `ServerStorage.ArtReference`에 있다. Workspace에는 실제 게임 오브젝트만 둔다.
- 구현한 뒤에는 플레이테스트로 동작과 Output 오류를 확인하고 결과를 보고한다.
- Studio 작업물은 저장해야 남는다. 저장은 PM이 `save_place`로 한다(CEO 승인, 2026-11-14). 작업 하나나 웨이브가 독립 검수를 통과한 뒤에 저장하고, 고칠 때마다 저장하지 않는다(저장마다 플레이스 버전이 생긴다). 다른 에이전트가 Studio를 쓰는 동안에는 저장하지 않는다(`studio_id`가 바뀐다). 작업 에이전트는 저장하지 않는다. 도구가 `NeedsUserAction`을 돌려주면 CEO에게 Ctrl+S를 부탁한다. Roblox에 게시하는 일은 CEO만 한다.
- 백업: 작업 단위가 끝날 때마다 모든 레포(hq, dev, design, security)를 커밋·푸시하고, `docs/HANDOFF.md`의 '지금 상태'와 `docs/claude-memory/`(메모리가 바뀌었으면)를 갱신한다. 다른 PC에서 git만 받아 이어갈 수 있어야 한다.
- 구현 워크플로의 작업 에이전트는 커밋·푸시·HANDOFF 갱신과 (플레이테스트 작업이 아니면) Play를 하지 않고, 새 스크립트는 계획 3장 규칙 1로 만든다. 이 규칙과 계획 8장 공통 (0)이 위의 일반 규칙(고칠 때마다 커밋, 구현 뒤 플레이테스트, `multi_edit`로 새 스크립트 만들기, 작업 단위마다 백업)보다 우선한다. 커밋·푸시와 HANDOFF 갱신은 PM이 웨이브마다 한다(CEO 승인 Q29, 2026-11-10).
