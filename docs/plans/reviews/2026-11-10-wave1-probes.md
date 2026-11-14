# 웨이브 1 직전 PM 실측과 준비 (2026-11-10)

계획 7장 '웨이브 1 직전 PM 준비' ②·⑥을 한 기록이다. Studio는 '심플 마이너 타이쿤'(placeId 95514498463321), Edit 모드. 실측은 `ServerStorage.__Probe_PM` 한 곳에서 하고 지웠다.

## 실측 결과

| # | 확인 | 결과 | 작업에 주는 뜻 |
|---|---|---|---|
| ① | `Source` 대입 | ProfileStore 첫 조각(1~174줄)을 이스케이프 줄 표로 한 번에 보냄(코드 약 9.2KB). 다시 읽은 값: 길이 8200, crc32 `536e3263`, 줄바꿈 174. 로컬과 같다 | T01·T03 조각 넣기 가능 |
| ①b | 다음 호출에서 `..=` 이어 붙이기 | 길이 8214, 앞 8200바이트 crc32 그대로 | 조각을 여러 호출로 이어 붙여도 된다 |
| ② | 모듈 캐시 | `Source`를 고친 뒤 같은 모듈을 다시 `require`하면 옛 값, `Clone()`한 사본은 새 값 | 8장 (5)의 `Clone()` 규칙은 필수 |
| ③ | 크기 | 코드 약 9.2KB 보내기 성공, 반환 문자열 30,000자를 그대로 받음 | 조각 12KB 안팎 가능(실패하면 줄인다). 덤프는 30KB까지 한 번에 |
| ④ | `StudioService:GetUserId()` | 성공(숫자, 0보다 큼. 값은 적지 않음). Edit의 `Players.LocalPlayer`는 있음 | T04 `QAOwners`를 `GetUserId()`로 채울 수 있다 |
| ⑤ | Workspace 스트리밍 4개 | 읽기와 같은 값 쓰기 모두 됨. 지금 값: StreamingEnabled true, IntegrityMode PauseOutsideLoadedArea, MinRadius 64, TargetRadius 1024 | T05가 직접 MinimumRadiusPause로 바꾼다([CEO 요청] 필요 없음) |
| ⑥ | StarterGui | `ShowDevelopmentGui`(true)·`ScreenOrientation`(Sensor) 같은 값 쓰기 됨 | T06 첫 단계 가능. PM이 웨이브 1 시작 전에 `ShowDevelopmentGui = false`를 먼저 써 두었다(T05 스크린샷이 기다리지 않게) |
| ⑦ | `StarterGui.ShowDevelopmentGui` 저장 여부(15:31 Studio 멈춤 뒤 강제 종료하고 다시 열어 확인) | 플레이스에 저장되지 않는다. 다시 열면 `true`로 돌아온다 | PM이 Studio를 열 때마다 `false`로 다시 쓴다(전체 화면 Loading 판이 다른 작업의 화면을 가리지 않게. 계획 14.5) |
| ⑧ | `ScriptContext:SetTimeout(2)`(같은 사고 뒤 확인) | 호출은 되지만 MCP `execute_luau`로 실행한 코드에는 듣지 않는다(6초짜리 반복이 끝까지 돌았다). 값은 60으로 되돌려 두었다 | 멈춘 반복을 끊는 엔진 안전망이 없다. 계획 8장 공통 (9)(a)~(c)로 막는다 |
| ⑨ | Edit의 `Players`와 스크립트로 읽을 수 없는 설정(2026-11-14 PM 확인, 웨이브 1 마무리 2차) | Edit의 `Players`에 편집 중인 계정 1명이 있다. `Lighting.Technology`·`StarterPlayer.GameSettingsAvatar`·`ServerScriptService.LoadStringEnabled`는 스크립트로 읽을 수 없다. `Lighting.LightingStyle`·`PrioritizeLightingQuality`는 읽힌다(지금 값 `Soft`, `true`) | Edit에서 실제 플레이어를 건드리지 않는다(계획 8장 공통 (10)). 읽을 수 없는 설정은 CEO가 Studio 화면에서 확인한다(Q13). 조명 안내 문구는 웨이브 2 사전 점검(디자인)이 정한다(계획 14.5 W1-93) |
| 참고 | `Lighting.Technology` | 읽기 불가(RobloxScript 권한) | CEO가 속성 창에서 ShadowMap으로 바꾼다(Q13) |
| 참고 | `ServerScriptService.LoadStringEnabled` | 스크립트에서 보이지 않음 | CEO가 속성 창에서 꺼져 있는지 본다(Q13) |
| 참고 | `HttpService.HttpEnabled` | false | 보안 기준과 맞음 |
| 참고 | `Players.MaxPlayers` | 60(Studio 값) | BootCheck는 경고만(계획 1장). 진실 원본은 Open Cloud `serverSize` 5 |

이스케이프 줄 표: 원본 줄마다 `"..."` 문자열로 쓰고 `\`·`"`·탭·제어 문자와 줄 끝 공백만 이스케이프한 Luau 표(`local L = { ... }`)를 `table.concat(L, "\n") .. "\n"`로 잇는다. 한글 같은 UTF-8 글자는 그대로 둔다. 탭과 줄 끝 공백이 눈에 보이는 글자가 되어 옮겨 적을 때 빠지지 않는다. 생성 도구 견본은 hq `ops/tools/luau_esc.py`(사용: `python -I ops/tools/luau_esc.py <파일> <첫 줄> <끝 줄>`)이고, T01·T03이 만드는 조각 출력기(`config_chunk.py`, `luau_chunk.py`)에 같은 방식을 써도 된다.

## 공유 폴더 골격 (3장 규칙 7)

`execute_luau` 한 번(양보 없음)으로 20개를 만들었다. 모두 Folder다.

- `ServerScriptService.Server`와 자식 `Core`, `Security`, `Net`, `Data`, `Vendor`, `Tables`, `Services`
- `ServerScriptService.QA`와 자식 `Commands`
- `ReplicatedStorage.Shared`와 자식 `UI`, `ReplicatedStorage.Assets`와 자식 `Pickaxes`
- `ServerStorage.Assets`, `ServerStorage.ZoneData`
- `StarterPlayer.StarterPlayerScripts.Client`와 자식 `Core`, `Controllers`
- `Workspace.Zone1`(폴더만. 속성 `Zone = 1`과 태그 `MapRoot`는 T05가 붙인다)

만든 뒤 상태: ServerStorage는 ArtReference·Assets·ZoneData, Workspace는 Baseplate·Camera·SpawnLocation·Terrain·Zone1, ReplicatedStorage는 Assets·Shared, ServerScriptService는 QA·Server, StarterPlayerScripts는 Client, StarterGui는 비어 있다.

## 웨이브 1 시작 커밋

- hq: 이 문서를 넣은 커밋(웨이브 1 워크플로 인자에 적음)
- dev `d2e4155`, design `d45ae0e`, security `b81577c` (8장 공통 (8): 다른 부서 문서는 이 커밋 본으로 읽는다)
