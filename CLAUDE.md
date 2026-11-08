# SimpleMinerTycoon

Roblox 채굴(광산) 타이쿤 게임. 사용자가 기획을 하나씩 전달하면, 그에 맞춰 Roblox Studio에 직접 구현한다.

- 사용자와는 **한국어**로 대화한다. (Studio UI도 한국어)
- 전달받은 기획은 `docs/GAME_DESIGN.md`에 누적 정리하고, 기획이 바뀌면 함께 갱신한다.

## Studio 연결: Roblox Studio 내장 MCP 서버

- Claude Code에 `Roblox_Studio`라는 이름으로 등록되어 있다 (이 프로젝트 전용 local scope, `~/.claude.json`).
  - 명령: `cmd.exe /c "cd /d %LOCALAPPDATA%\Roblox && .\mcp.bat"` (Studio의 '빠른 연결'에 나오는 명령 그대로)
  - `mcp.bat`은 Studio가 만드는 래퍼로, 현재 버전의 `StudioMCP.exe`를 실행한다. Studio가 업데이트돼도 그대로 동작한다.
  - 상태 확인: `claude mcp get Roblox_Studio`
- Studio 쪽 조건:
  1. Studio에 로그인되어 있을 것. 로그인이 풀리면 플레이스가 안 열리고 어시스턴트도 보이지 않는다 (로그에 `User is not authenticated`).
  2. **플레이스가 열려 있을 것.** 시작 화면에서는 `list_roblox_studios`가 빈 목록(`{"studios":[]}`)을 돌려준다.
  3. MCP 서버가 켜져 있을 것. 창 오른쪽 아래 상태 표시줄의 `MCP off/on` 클릭 → 어시스턴트 설정 > MCP 서버 > "Studio를 MCP 서버로 사용".
- MCP 서버는 Claude Code 세션이 시작될 때만 로드된다. Studio 도구가 안 보이면 새 세션을 연다.

### 도구 사용 메모
- 모든 호출에 `studio_id`가 필요하다. 작업을 시작할 때 `list_roblox_studios`로 먼저 확인한다. 응답은 `{"studios":[{"id":"<uuid>","name":...}]}` 형태이고, `id` 값을 `studio_id`로 넘긴다 (저장 전 플레이스는 `name`이 null).
- 탐색: `search_game_tree`, `inspect_instance`, `script_search`, `script_grep`, `script_read`
- 스크립트 작성·수정: `multi_edit` (경로에 스크립트가 없으면 새로 만든다, `datamodel_type` 필요)
- 월드 구성·일괄 작업: `execute_luau` (인자: `code`, `datamodel_type` = Edit / Server / Client, `studio_id`). 플레이 중이 아니면 Edit만 쓸 수 있다 (`get_studio_state`로 확인).
- 테스트: `start_stop_play` → `get_console_output`, `screen_capture`, `character_navigation`, `user_keyboard_input` / `user_mouse_input`
- 상태: `get_studio_state`

## 작업 방식
- 스크립트는 Studio 안에 직접 작성한다 (현재 Rojo 등 로컬 소스 동기화는 쓰지 않는다).
- 구현한 뒤에는 플레이테스트로 동작과 Output 오류를 확인하고 결과를 보고한다.
- Studio 작업물은 사용자가 Studio에서 저장(Ctrl+S 또는 Roblox에 게시)해야 남는다. 큰 작업을 마치면 저장을 안내한다.
