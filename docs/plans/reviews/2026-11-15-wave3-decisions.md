# 웨이브 3 결정 문서: 사전 점검 결과와 PM 결정 (2026-11-15, PM)

1주 차 웨이브 3(서버 T11~T14, 클라이언트 T15~T17, 디자인 묶음 DZ = 넘긴 고치기 + Z5b)을 구현하기 전에 정한 것을 모은 문서다. 구현 에이전트 여덟과 PM 검수 에이전트가 이 문서를 **기준 문서**로 읽는다.

| 항목 | 내용 |
|---|---|
| 근거 | 사전 점검 워크플로 `smt-wave3-preflight`(run ID `wf_47f0788d-8ec`), 2026-11-15 10:19~11:01, 에이전트 5개(서버 개발, 클라이언트 개발, 디자인, 정보보안, 교차 감사). 읽기 전용 점검이라 Studio와 코드는 바뀌지 않았다(정보보안팀만 자기 레포 문서 4건을 고쳤다) |
| 우선순위 | 이 문서 > 계획(`docs/plans/phase1-plan.md`)과 부록 A > 부서 문서. 이 문서 안에서는 1장 PM 결정 > 나머지 |
| 조건과 제안이 다를 때 | 정보보안팀 사전 검토의 조건 63개는 개발 작업이 지킬 조건이다(W3-60). 1장과 다른 조건은 1장으로 읽는다(3장 작업 절의 (나)에 적었다). 사전 점검 보고끼리 다르고 1장에 답이 없는 곳은 정보보안 조건 쪽을 따랐다. 그래도 PM이 골라야 했던 것은 8장에 모았다. **PM이 12:05에 모두 판정했고(1장 끝의 W3-65~W3-72), 본문은 판정대로 적혀 있다.** 본문의 '(8장 n번)'은 근거를 찾는 표시일 뿐이고 남은 판정은 없다 |
| 읽는 법 | 구현 에이전트: 1장에서 자기 작업과 관계있는 결정, 2장(서버는 2.1·2.2·2.4·2.5·2.6, 클라이언트는 2.1·2.3·2.4·2.5·2.6, 디자인은 2.1·2.5), 3장의 자기 절 전부, 4장. PM 검수: 같은 범위에 4장 전체. T18 준비: 5장 |
| 같이 보는 문서 | 정보보안팀 사전 검토 `departments/security/reviews/2026-11-15-wave3-prereview.md`(조건 원문은 거기에 있다. 이 문서는 id로만 가리킨다), 웨이브 2 결정 문서 `2026-11-14-wave2-decisions.md`의 8.5·9.3·9.4, T10 이월 문서 13장, 구현 워크플로 `ops/workflows/smt-wave3-build.js`(운영 규칙은 그 스크립트의 RULES가 원본이고, 여기서는 되풀이하지 않는다) |

**구현 뒤(2026-11-15 15:29)**: 여덟 작업이 검수를 통과했다. 구현으로 드러난 이 문서의 낡은 문장, 남은 minor, T18 확인 목록, 구현 뒤 PM 결정 W3-73~W3-81은 `docs/plans/reviews/2026-11-15-wave3-carry.md`에 있다(이 문서는 구현 전 기준 문서로 그대로 둔다).

id 읽는 법: `W3-nn`은 PM 결정이다. `SV-`(서버 보고), `CL-`(클라이언트 보고), `XA-`(교차 감사)와 디자인 보고의 `A-`·`B-`·`C-`·`D-`·`E-`·`G-`, 정보보안 보고의 `XT-`·`MN-`·`EC-`·`SH-`·`TU-`·`SC-`·`AL-`·`CL-`은 사전 점검의 문제 id다. 클라이언트 보고와 정보보안 보고가 `CL-01`~`CL-04`를 같이 쓰므로 헷갈릴 곳에는 '클라'·'보안'을 앞에 붙였다. 디자인 보고의 `G-01`은 계획 9장의 게이트 `G-01`과 다른 것이다(디자인 쪽은 '디자인 G-01'로 적는다). `T11-1` 같은 번호와 `공통-1`은 정보보안팀 조건 id다. 전체 대응은 부록에 있다.

## 0. 사전 점검 결과 (요약)

문제는 모두 98건이다: **blocker 4, major 39, minor 55**. 다섯 보고 모두 '준비됨'이고, 아래 결정을 프롬프트에 넣으면 시작해도 된다고 봤다. 웨이브를 둘로 나눌 필요는 없다고 봤다(W3-01).

| 보고 | 문제(b / M / m) | 요약 |
|---|---|---|
| 서버 개발(T11~T14) | 0 / 8 / 12 | 이름·태그·템플릿·구조 지점 44개·서비스 Order·골든 값(이동 속도 16.28 / 12.29 / 8.30, 돌 2타·한 방, 3초 6타)은 코드·Studio·계산과 모두 맞았다. 문제는 계약이 비어 병렬 구현이 서로 어긋날 곳이다: 14단계 표 전환 시험, 목표 알림 모양, 로딩 중 해금 판정, 훅 안 양보, 통계를 지우는 시점, 부활 지면 광선, Tool 이탈 오탐, QA `state` 칸의 주인. 예상 규모는 약 5,800줄(T11 1,650 · T12 2,150 · T13 1,020 · T14 1,000) |
| 클라이언트 개발(T15~T17) | 4 / 11 / 8 | ScreenGui 7개와 브리프가 부르는 요소(`Tap` 하나만 없음), Config, Names, Strings 엔진은 모두 있다. blocker 4건은 병렬로 돌리기 전에 맞춰야 할 약속이다(아래 표). 브리프가 주인을 안 적은 요소도 정했다(사이드 메뉴, 입력 힌트, 목표 카드의 접기·칩, 채굴 버튼 크기). 예상 규모는 약 7,400줄(T15 2,000 · T16 3,100 · T17 2,300)이고 T16이 가장 크고 위험하다 |
| 디자인(DZ) | 0 / 3 / 7 | 상자 네 자리 가운데 `SpireBack` (0, −314)만 브리프 기준(길 12, 소품 반경 3)을 스스로 못 넘는다. (0, −318)로 옮기면 통과한다. 키오스크 벽은 가까운 탑 받침까지 보면 13.2가 맞고, 이때 `99_validate`의 '뚜껑 윗면 = 벽 윗면' 검사를 같이 바꿔야 한다. 허용 목록의 `Secrets` 줄이 패키지 구간에만 있어 Z5a 전에는 비교에서 DISABLED로 나온다 |
| 정보보안(구현 전 검토) | 0 / 5 / 15 | 일곱 작업 모두 조건부 승인, 반려 0. 새 C2S 리모트는 없고 검증기·속도 제한은 이미 코드에 있다. 큰 것 다섯: QA `state` 책임, 퇴장 훅과 `TestLog.capture`의 순서, `MostDamage` 수령자의 가방, 설정 키별 범위를 못 잡는 호출 표, 허용 목록에 없는 `World_*` 5종. 조건 63개와 T18 이월 14항목을 냈다 |
| 교차 감사(PM) | 0 / 12 / 13 | 작업 JSON과 부록 A는 여덟 작업 모두 경로·의존·승인 기준이 같았다. 리모트 11개와 속성 이름도 문서 사이에 어긋남이 없다. 문제는 '작업 사이에서 누가 맡는지 적혀 있지 않은 것' 12건이고 Edit 자체 점검으로는 안 보인다. 웨이브가 끝나면 스크립트 98개, 서비스 14개, 부팅 요약 `pass=13 skip=0 warn=2`가 기대값이다 |

**blocker 4건과 푼 결정** (모두 클라이언트 보고)

| id | 무엇이 막혔나 | 푼 결정 | 이 문서의 자리 |
|---|---|---|---|
| 클라 CL-01 | 문구 키 119개를 다섯 모듈에 나눈 표가 없다. 겹치면 BootCheck `Strings` 행이 FAIL, 비면 화면에 ⟨키⟩ | W3-30 | 2.3의 3 |
| 클라 CL-02 | `UIScaler`·`TouchLayout`의 함수 이름이 계획에 없는데 세 작업이 쓴다 | W3-32 | 2.3의 7 |
| 클라 CL-03 | `Notify('goal', …)`의 key와 params 모양이 없다 | W3-10 | 2.4 (3), T14·T16·T17 절 |
| 클라 CL-04 | 컨트롤러끼리의 require·양보 규칙과 Order가 없다(순환 require는 Play에서만 보인다) | W3-31 | 2.3의 1·2 |

**사전 점검이 보지 못한 것.** 다섯 보고 모두 Play를 하지 않았다. 그래서 실제 부활 흐름, Tool 장착·이탈, 틱 루프, 컨트롤러 17개의 실제 로딩과 순환 require, 점프 버튼 위치, 실제 겹침, 스크롤 막대 모습은 문서와 계산으로만 봤다. 이것들은 5장(T18)으로 넘겼다. 그 밖에 확인하지 못한 채 적은 것: `DebugBridge`(BindableFunction)가 숫자 키 표를 어떻게 바꾸는지(그래서 문자열 키만 쓰게 했다), `rbxasset://sounds/` 파일 목록이 모바일·라이브 서버에서도 같은지(이 PC 설치본의 11개만 봤다), 기본 Animate가 `toolanim`을 읽어 슬래시를 재생하는지, `CharacterUseJumpPower` 값(플러그인에서 읽히지 않아 점프 실측 8.8을 그대로 썼다).

## 1. PM 결정 (W3-01~W3-72)

사전 점검 다섯 보고(서버 개발, 클라이언트 개발, 디자인, 정보보안, 교차 감사)가 낸 제안 가운데 서로 다르거나 PM이 골라야 하는 것을 정한 목록이다. 여기 없는 제안(질문의 권고 기본값, promptAdditions, 문제의 proposal, 정보보안 조건)은 권고대로 채택한다. 이 목록과 제안이 다르면 이 목록이 이긴다.

### 공통·운영

- W3-01 웨이브 3은 한 워크플로로 돌린다(둘로 나누지 않는다). 디자인 묶음(DZ)은 넘긴 고치기 셋을 맨 먼저 한다. `Workspace.Zone1.Plaza`(상인 포함), `Workspace.Zone1.TempPhase1`, `StarterGui.Settings`는 웨이브 초반에 한 번씩 지워졌다 다시 만들어진다. 다른 작업은 이 셋을 읽다가 없으면 잠깐 뒤 다시 읽고, 인스턴스 참조를 쥐고 있지 않고, 그 아래에 아무것도 넣지 않는다. 작업마다 PM 독립 검수(고치기 1회까지)를 하고, 끝에 완결성 점검 → 작업 사이 틈 고치기 1회 → 완결성 재점검을 한다.
- W3-02 브리프에 이름이 있는 스크립트만 만든다. 새 스크립트는 40개다: T11 5(서비스 4 + QA 1), T12 4, T13 4, T14 3, T15 7(컨트롤러 6 + Strings.Mining), T16 10(컨트롤러 7 + UIScaler + TouchLayout + Strings.Hud), T17 7(컨트롤러 4 + Strings 3). 도우미는 그 모듈 안 지역 함수로 둔다. 웨이브가 끝나면 스크립트 98개, 서비스 14개이고 부팅 요약 기대값은 `fail=0 pass=13 skip=0 warn=2`다(ObjectiveText 행이 SKIP에서 PASS로).
- W3-03 스크립트는 로컬 미러 파일을 먼저 쓰고 그 파일을 Studio에 올린다(서명이 같아야 한다). 웨이브 1·2의 공유 파일은 고치지 않는다(감사 ALL 3의 목록 그대로). 꼭 필요하면 고치지 말고 questionsForPM에 적는다.
- W3-04 Signal은 서비스·컨트롤러마다 같은 모양의 지역 구현으로 만든다(`:Connect(fn)`이 `:Disconnect()`를 가진 표를 돌려준다. 핸들러마다 task.spawn. `Client.Core.UIState`의 newSignal이 본보기). BindableEvent로 만들지 않는다. 새 공유 Signal 모듈을 만들지 않는다.
- W3-05 서버 넷은 `Core.Clock.now()`만 쓴다(os.clock·tick·os.time 금지. Edit 점검은 가짜 시계 주입).
- W3-06 프로필에 남길 값은 사건이 난 자리에서 바로 쓴다. `OnPlayerLeaving`·`OnShutdown`에서 프로필을 쓰지 않는다. 훅(Init·Start·On*) 안에서 양보하지 않는다(오래 걸리는 일은 task.spawn).
- W3-07 `BootCheck`는 웨이브 3에서 고치지 않는다(ServiceSet 행을 더하지 않는다).
- W3-08 웨이브 3에서는 계획 3장 규칙 7의 'T10 이월'·'(T10 확인)'을 'T18 이월'·'(T18 확인)'으로 읽는다.

### 서버 계약

- W3-10 목표 달성 알림: `Notify('goal', 'toast.step_done', { n = 지급한 코인(0 가능), id = 단계 id, i = 끝낸 단계 번호, total = 단계 수 })`. 정상 완료(앞질러 만족한 단계의 연쇄 완료 포함)에만 보낸다. 건너뛰기는 `Notify('info', 'goal.skip')`만 보낸다. 표 전환으로 생기는 조용한 연쇄(catchup)는 아무것도 보내지 않는다. `toast.step_done`·`toast.reward` 문구는 `Strings.Hud`(T16)가 정의한다. 토스트 중복 제거는 goal 종류에서 key와 `params.id`를 함께 구분값으로 쓴다(단계가 다르면 합치지 않는다, T16). 보상 칩은 `n > 0`일 때만 켠다. T17 ObjectiveController는 이 goal 알림을 받아 카드 축하를 한다(속성 변화만으로는 축하하지 않는다). `toast.soon_zone`은 서버가 보내지 않고, T17이 '전체 완료로 바뀌는 순간'에 `ToastController.show('banner', 'toast.soon_zone')`로 띄운다. (서버 보고 SV-02의 `{ n = pay }`만 있는 모양과 클라이언트 보고 CL-03의 `obj.<id>` 키 모양은 쓰지 않는다.)
- W3-11 QA `tutorialSwitch`: `Config.Package.ObjectiveLadder`가 있을 때만 `Ladder14`로 바꾸고, 없으면 `{ ok = false, code = 'Unavailable' }`를 돌려준다. QA 안에 시험용 14단계 표를 넣지 않는다(서버 보고 SV-01의 QA 시험 표와 `qaUseTable`은 쓰지 않는다. 저장 뒤 새니타이저가 모르는 단계 id를 지워 `DATA_SANITIZED`가 난다). T14는 표 전환 3사례를 Edit 순수 함수(점검 코드 안의 가짜 14단계 표)로 보인다. T18은 9단계 사례와 `Unavailable` 확인까지만 하고, 14단계 전환의 Play 확인은 Z1 뒤 T19·T20(RT-104)에서 한다.
- W3-12 QA `state` 분담(값은 속성이 아니라 프로필과 서비스 상태에서 읽는다. 같은 칸을 두 모듈이 쓰지 않는다): Economy(T11) = `coins`, `bag = { kg, capacity, items }`, `pickaxeTier`, `bagTier`, `zoneMax`. Mining(T12) = `mining = { active, nodeId, nextHitIn, hitsTotal }`, `nodes`(`args.ids`로 요청한 것만, 최대 20개, 키는 `tostring(id)`, 값 `{ hp, maxHp, dead, respawnIn, position }`), `nodeStats`, `cfg = { swing, damage, mineRange }`. Shop(T13) = `cfg = { sellRange, prices }`. Tutorial(T14) = `quest = { stepIndex, claimed, rewardedCoins, ladder }`. (서버 보고 SV-08의 분담 가운데 pickaxeTier·bagTier를 Shop이, zoneMax를 Mining이 내는 부분은 쓰지 않는다.)
- W3-13 `BagService.valueOfCounts(counts, multiplier): (total, lines)`를 계약에 더한다(lines = `{ { ore, count, coins } }`, ore = 광석 id). 값은 Σ(개수 × 가치) × 배율을 내림한 정수다. `valueOf(player)`는 현재 가방과 배율(`SellService.multiplier(player)`가 있으면 그 값, 없거나 오류면 1)을 이 함수에 넣은 결과다. SellService는 `takeAll()` 결과를 이 함수에 넣어 합계와 줄을 만든다.
- W3-14 ZoneService: 해금 판정(`PlayArea.setUnlockResolver`에 넣는 함수)은 오류를 던지지 않고, 프로필이 없어도 zone ≤ 1이면 true, 2 이상은 프로필의 `Zones.MaxUnlocked ≥ zone`일 때만 true다. `getPortalPosition(zone)`의 zone은 포탈이 가는 존(포탈 모델의 속성 Zone. 포탈 2는 2), `getMerchantPosition(zone)`은 상인이 있는 존(1), `getMarker(zone, key)`는 `ServerStorage.ZoneData.Zone<zone>.Markers`의 key다. T14는 portal 안내에 `getPortalPosition(Zones.MaxUnlocked + 1)`을 쓰고 nil이면 none과 `Vector3.zero`다.
- W3-15 NodeService 통계: 계정별 기록은 uid 키 표로 서버가 살아 있는 동안 두고 퇴장에서 지우지 않는다(최대 200개, 넘으면 가장 오래된 것부터 버림). `stats(uid)`·`stats(player)`·`stats()` 세 모양을 받고 기록 없는 uid는 nil이다. 필드 정의는 서버 보고의 T12 promptAdditions대로 고정한다. `SessionMetrics.max(…, 'mineStreakMax', 초)`는 세션이 끝나는 모든 길(중지·사망·퇴장·종료)에서 release 전에 낸다. `MiningService.stopMining`은 세션이 없거나 프로필이 nil이어도 오류 없이 양보 없이 끝난다. (정보보안 보고의 '퇴장 30초 뒤 지우기·최근 32명 고리' 대신 이 방식을 쓴다.)
- W3-16 부활: 지면 광선은 구조 지점 후보에만 건다. 사망 지점 부활은 `PlayArea.zoneAt(목적지) == PlayArea.zoneAt(사망 지점)`만 본다(nil이면 스폰). 스폰 폴백은 검증도 텔레포트도 하지 않는다. 광선 상수(위 3·아래 6)와 부활 높이(+3)는 서비스 안 지역 상수다. 부활 텔레포트에 `pending = true`를 쓰지 않는다. **부활 대기 시간**: G-12의 '3초'를 맞추려고 `MovementService.Start`가 `Players.RespawnTime = 3`을 `pcall`로 한 번 쓴다(지역 상수 `RESPAWN_SECONDS = 3`, 주석에 G-12. 감사 보고의 'T11은 건드리지 않는다' 대신 이 방식을 쓴다. 코드가 값을 가지면 플레이스를 레포로 다시 만들 수 있다). T18이 실측 초를 적는다.
- W3-17 ToolService: 이탈 = 곡괭이가 Backpack·Character 밖에 있거나 2개 이상일 때만이다. 짧은 주기와 MineStart 때 세어 판정하고, 자기 삭제(다시 만들기)·사망·리스폰·퇴장 중에는 끈다. 처리는 남는 것 삭제 + 재지급 + `Enforcement.signal(player, 'TOOL_STRAY', …)`. 단계는 프로필 `Gear.PickaxeTier`만 읽는다(Tool 속성을 판정에 읽지 않는다). 곡괭이를 다시 쥐여 주는 것은 ToolService만 한다. MiningService는 시작과 매 타격에 `isPickaxeEquipped`만 본다. 템플릿이 없는 단계는 있는 가장 높은 단계 템플릿으로 대신하고 로그를 남긴다.
- W3-18 다인 보상: 파괴일 때 수령자에게 `addOre`를 먼저 부르고 true일 때만 HP를 깎고 죽음을 쓴다. `MostDamage`의 수령자(서버에 있고 프로필이 활성인 최대 기여자, 동률은 막타) 가방에 안 들어가면 막타 친 사람에게 준다. 가짜 기여자(음수 id)는 수령자가 될 수 없다. `OreGained`와 Stats는 실제로 받은 사람 몫이다.
- W3-19 기록 이름: 비트는 `Log.beat(player, kind, id)`에서 kind·id = (`goal`|`skip`|`catchup`, 단계 id), (`buy`, `pickaxe.<단계>`|`bag.<단계>`). (서버 보고의 `step`, `Pickaxe2` 꼴은 쓰지 않는다.) `TestLog.count(player, 'stop_' .. MineState 사유, 1)`. `Log.trip(player, { secs, band, idle, kg, coins, pingMs, pick, bag, lv })`의 키는 정확히 이 아홉 개이고 band는 `Entrance`·`Mid`·`Deep` 문자열, 나머지는 숫자다. trip secs = 이번 판매 − 직전 판매(첫 판매는 첫 OnCharacterReady부터), sellGap은 둘째 판매부터, idle = 직전 ok 표본보다 수평 0.5스터드 미만 움직인 ok 표본의 간격 합. 가방이 가득 찬 시각은 새 API 없이 SellService가 `MovementService.onSample` 표본에서 `BagService.isFull(player)`이 처음 true가 된 `Clock.now()`를 기억한다.
- W3-20 작은 이름: `TutorialService.notify(player, event)`의 event는 `mine`(T12, 광석을 얻은 타격 뒤)·`sell`·`buy`(T13)·`coins`(QA)이고, T14는 값으로 판정하지 않고 프로필 경로를 다시 본다. `MineState`가 Mining일 때 reason은 빈 문자열이다. `MiningService.getSession(player)`은 `{ nodeId, startedAt, nextHitAt, lastHitAt }`(세션 없으면 nil)이고 누적 타격 수는 QA `state.mining.hitsTotal`로만 낸다.
- W3-21 EconomyService: `add`가 `maxCoins`를 넘기면 `maxCoins`로 자르고 `Log.warn`만 남긴다(`ECON_INVARIANT`는 입력이 잘못됐거나 쓰기 직후 값이 깨졌을 때만). `LifetimeCoins`는 `Debug`가 아닌 add 성공 때만 올린다. `resets`는 `Humanoid.Died`마다 센다. `StatsService.addXp`의 호출당 상한은 모듈 안 상수 `MAX_XP_PER_CALL = 100`(넘으면 호출을 무시).
- W3-22 판매 거리는 3D다(HRP 중심 ~ 상인 `GetPivot()`), 한도는 12 + `SELL_SLACK`.

### 클라이언트 계약

- W3-30 문구 키 119개는 접두사로 나눈다: `Strings.Mining`(T15) = `mine.*`·`key.*`·`rarity.*` 17키. `Strings.Hud`(T16) = `common.*`·`hud.*`·`bag.*`·`toast.*`·`error.*`·`guide.*`·`zone.enter`·`sell.*` 48키. `Strings.Shop`(T17) = `shop.*` 23키. `Strings.Objective`(T17) = `obj.*` 15키 + `obj.side.cache`·`obj.side.cache.done`. `Strings.Settings`(T17) = `settings.*` 16키. Core에 있는 키(`loading.*`·`kick.*`·`goal.skip`·`world.*`)는 다시 정의하지 않는다. 남의 접두사 키는 정의하지 않고 쓰기만 한다. ko·en 둘 다 넣는다. `settings.button_size`의 한국어는 '채굴 버튼 크기'. 보조 줄 문구는 ko '숨은 보물 {n}/4 · {hint}', '숨은 보물을 모두 찾았어요! ({n}/4)', en 'Hidden treasure {n}/4 · {hint}', 'All hidden treasures found! ({n}/4)'. 클라이언트의 모든 `Strings.get`은 셋째 인자로 `UIState.get('locale')`을 넘긴다(월드 간판만 ko 고정).
- W3-31 컨트롤러 규칙: ① 모듈 맨 위에는 require(자기 작업 밖의 컨트롤러 제외)·상수·표 선언만 둔다. `Players.LocalPlayer`·PlayerGui 접근, `WaitForChild`, `task.wait`, 이벤트 연결은 Init·Start 안에서만 한다. ② 남의 컨트롤러와 `UIScaler`·`TouchLayout`은 맨 위에서 require하지 않는다. 쓰는 함수 안에서 늦게 찾는다(`_deps.peers[이름]`이 있으면 그것, 없으면 Controllers 폴더의 `FindFirstChild(이름)`을 `pcall(require)`. 없으면 nil이고 그 기능만 건너뛴다. `WaitForChild` 금지). ③ Init은 양보하지 않는다: 자기 상태·표 준비, `Sfx.register`, `NetClient.on` 연결만 하고 남의 컨트롤러를 부르지 않는다. `NetClient.on`은 Init에서, 또는 Start에서 양보하기 전에 연결한다. 핸들러는 UI 참조가 아직 없으면 마지막 값을 기억했다가 Start 끝에서 한 번 그린다. ④ Start에서 UI 참조를 잡고, 속성은 첫 값을 직접 읽은 뒤 변경 신호를 연결하고, 남의 컨트롤러를 부른다. Start는 곧 돌아와야 한다(상시 루프는 task.spawn). ⑤ `Name`은 모듈 이름과 같다. ⑥ 이름이 겹치는 요소는 소유 경로를 직계 `FindFirstChild`로만 따라간다(재귀 검색 금지). ⑦ StarterGui 트리는 읽기 전용이다(요소가 모자라면 만들지 말고 보고). **Order 표**: LoadingController 1(Early), SettingsController 5, FxStepper 10, ToastController 12, ModalManager 14, DebrisPool 20, MiningInput 30, TargetSelector 32, MiningController 34, MiningFeedback 36, NodeUi 38, HudController 50, GuideController 52, ActionController 54, SellReceipt 56, ShopController 60, ObjectiveController 62. (클라이언트 보고의 Order 표 10~90은 쓰지 않는다.)
- W3-32 UIScaler·TouchLayout: 작업 사이 호출 계약을 만들지 않는다. `UIScaler`(T16)가 PlayerGui 아래 이름이 `Scale`인 UIScale을 스스로 찾아(나중에 생기는 것 포함) 값을 쓴다. 부모가 `Canvas`이면 `Canvas.Size`도 같이 맞춘다. T16은 구현 때 PlayerGui 아래 `Scale`이라는 UIScale이 Canvas 직계와 월드 GUI의 것뿐인지 확인하고, 다른 것이 있으면 그 둘만 관리한다. BillboardGui를 만드는 쪽(T15, T16)은 그 안에 이름이 `Scale`인 UIScale을 두기만 하고 값을 쓰지 않는다. T17은 상점 `Panel.Fit`만 쓰고, 캔버스 dp는 자기 `Shop.Canvas`의 AbsoluteSize ÷ `Scale.Scale`로 계산한다(`Canvas.AbsoluteSize`가 바뀔 때 다시). 설정 패널의 `Fit`·`SizeLimit`은 건드리지 않는다. T16 안쪽 함수 이름은 클라이언트 보고 제안을 쓴다: `UIScaler.compute(viewportY, inputMode, userScale)`(순수), `UIScaler.bind(source)`(HudController.Start가 UIState를 넘긴다. UIScaler는 클라이언트 전용 모듈을 require하지 않는다), `UIScaler.current()`, `TouchLayout.compute(...)`(순수), `TouchLayout.apply(hud)`. (클라이언트 보고의 `register`·`unregister`·`canvasSize`를 T15·T17이 부르는 방식은 쓰지 않는다.) 채굴 버튼 크기(ButtonScale)는 `TouchLayout`이 `Setting_ButtonScale`을 읽어 적용한다(k = 1.0/1.2, 겹침 0 점검 포함). 안 되면 행을 숨기지 말고 보고한다.
- W3-33 UIState의 `lowFx`·`guideOn`·`userScale`·`locale`은 SettingsController(T17)만 쓴다(Init에서 `Setting_*` 속성으로 맞추고, 사용자가 바꾸면 바로, 서버 속성이 바뀌면 다시. locale은 `Strings.resolveLang(로케일, Setting_Language)`). 다른 컨트롤러는 이 네 값을 `UIState.get`·`changed`로만 읽고 `Setting_*` 속성을 직접 읽지 않는다. UIState 파일을 고치거나 새 필드를 만들지 않는다. 효과음과 채굴 버튼 크기는 서버 속성이 돌아온 뒤(약 1초) 반영되는 것을 받아들인다(G-13은 그렇게 읽는다).
- W3-34 StringKey 라벨 채우기: T16 = `Workspace.Zone1`의 간판(ko 고정)과 `Loading`, `Hud`의 StatusBlock·MockBadge·SideMenu·ActionButton·DepthChip·TouchHint·KeyHint, `HudFx`, `Toasts`(템플릿 복제본 포함). T17 = `Hud.Canvas.ObjectiveCard`, `Shop`, `Settings`(템플릿 복제본 포함). 남의 트리의 라벨에 쓰지 않는다. 자리표시가 있는 키는 가진 쪽이 인자와 함께 채운다. `UIState.changed('locale')`에서 자기 라벨을 다시 채운다.
- W3-35 사이드 메뉴: `Hud.Canvas.SideMenu`(두 버튼, 배지, PC·패드 배치)는 T16 HudController 소유다. 상점 버튼 → `ShopController.open()`, 설정 버튼 → `ModalManager.open('Settings')`. `SettingsController.open`은 만들지도 부르지도 않는다. 키보드 B(모달이 있으면 닫고 없으면 `ShopController.open()`), 패드 Y(상점 열기), 패드 B·딤 탭·패널 X(닫기)는 T17 ModalManager만 잡는다. T16은 B·Y를 잡지 않는다. T17의 UI 스펙 인용 범위는 5.7~5.9다(5.6 판매 영수증과 5.10.2 목표 배너는 T16).
- W3-36 입력 힌트: `TouchHint`·`KeyHint`·'광석에 가까이 가세요' 말풍선은 T16 ActionController 소유다(클라이언트 보고 CL-07 제안대로). 첫 스윙 신호는 `MiningController.stateChanged`가 처음 `Mining`이 되는 때다.
- W3-37 ActionButton: T15가 만지는 것은 직계 자식 `Ring` 하나뿐이다(대상 있음 + 누르는 동안 켜기·맥동, 스윙마다 Ring만 1.0→1.12→1.0 펄스). 새 인스턴스를 ActionButton 아래에 만들지 않는다(감사 보고의 `SwingScale` UIScale은 쓰지 않는다). `Base`·`Face`·`Icon`·`Label`·`AmountTag`·`HitArea`와 ActionButton 자신의 크기·위치·색·보임은 T16만 쓴다. `HitArea` 입력은 ActionController만 받는다.
- W3-38 로딩: '로딩 중' 판정은 `PlayerGui.Loading.Enabled == true`다. LoadingController는 닫을 때 반드시 `Enabled = false`로 끝낸다. 닫힘 조건은 DataLoaded + 캐릭터의 HumanoidRootPart + 최소 1초다. 닫는 과정이 오류여도 `Enabled = false`를 보장하고, DataLoaded 뒤 5초가 지나면 강제로 닫는다.
- W3-39 ActionController: 클라이언트 보고 CL-12 제안대로(입력의 모드는 누른 순간에 고정, Shop은 채광 중이 아닐 때만, Sell 전송 조건, 거리 갱신은 FxStepper 등록 5~10Hz). 상인 앞에서 가방이 비었으면 Sell을 보내지 않고 로컬 토스트와 흔들기만 한다.
- W3-40 목표 카드와 상점: ObjectiveController는 클라이언트 보고 CL-08 제안대로(Row3는 check.path로 정하고 가격 칩 요소는 만들지 않는다). ShopController는 CL-15 제안대로(Soon 카드는 IconKit 아이콘, 옵션 없는 `open()`은 현재 목표 단계의 guide 탭 우선, 현재 단계 = max(속성, 마지막 성공 응답), 구매 버튼이 없는 카드는 아무것도 보내지 않는다). 상점 미리보기는 Tool을 복제하지 않고 빈 Model에 Tool의 자식만 Clone해 넣는다.
- W3-41 월드 GUI: `World_NodeHp`·`World_FloatText`·`World_MerchantTag`·`World_SellReceipt`·`World_GuidePin`의 이름과 위치(PlayerGui 직속)는 UI 스펙대로 쓰고 바꾸지 않는다. 대상 링(`World_TargetRing`, P1)은 이번에 넣지 않는다.
- W3-42 효과음 등록(모두 Init에서, 임시음은 `rbxasset://sounds/`만): T15 = `swing`·`hit`·`break`·`break_one`·`bag_add`. T16 = `sell_cha`·`bag_full`·`ui_click`·`ui_open`·`ui_close`·`ui_deny`·`ui_tick`·`goal_done`. T17 = `ui_buy`. 남의 키는 재생만 한다.
- W3-43 버전 글자: `settings.version` 틀 하나를 로딩 화면과 설정 꼬리가 같이 쓴다. ver = `tostring(game.PlaceVersion)`, id = `game.JobId` 앞 6자(비면 'studio').
- W3-44 클라이언트 Edit 점검: 컨트롤러가 `_deps`(net, playerGui, player, peers, fxRoot, sfx, now 등)를 받게 짜고, 점검은 `ServerStorage.__SelfCheck_<ID>` 사본 폴더에서 형제까지 복제해 require한다. 실제 `Sfx.play`, `Workspace.ClientFx` 만들기, `Players.LocalPlayer` 접근을 Edit에서 하지 않는다(가짜 플레이어 표와 StarterGui 사본을 쓴다).
- W3-45 정직한 호출 표: 검증기는 `RemoteDefs.build(Names)`의 설명자에서 `RemoteGuard.V`로 만든다(숫자 손복사 금지). SettingsSet은 키별 범위(`Config.Play.Settings`)까지 본다. 리모트별 최대 전송률을 서버 버킷에 넣어 드롭 0을 보인다. `FireServer`·`InvokeServer` 직접 호출은 NetClient 밖에 0줄이다. T17 승인 기준 2에 '값은 그 키의 min~max 정수만, 같은 키 1초 디바운스, 모든 키 합쳐 0.2초 이상 간격'을 더한다.
- W3-46 T16은 한 에이전트로 한다(순서: UIScaler·TouchLayout·LoadingController·FxStepper → HudController·ActionController → ToastController·SellReceipt → GuideController). Config에 없는 화면 연출 상수는 그 컨트롤러 맨 위 지역 상수로 두고 UI 스펙 절 번호를 주석으로 적는다.

### 디자인

- W3-50 SpireBack 상자 자리를 (0, −318)로 옮긴다(상자 바닥 y 0.56). 상자 id는 그대로다.
- W3-51 키오스크 투명 벽 윗면을 13.2로 올린다(식: 가까운 설 수 있는 가장 높은 면 2.3 + 점프 실측 8.8 + 2 = 13.1 이상). 뚜껑은 그대로(윗면 8.15). `99_validate`의 뚜껑·벽 검사와 `kiosk_leak_check`(YTOP 15.0), 레벨 디자인 본문 2.3.2(직접 고친다, v0.2.5)는 디자인 보고 D-01·D-02 제안대로.
- W3-52 설정 패널: `SLACK = 2`를 더해 최대 높이 415. 따라 바뀌는 숫자(429 → 431, 56 → 58, 469 → 471, 덤프·UI 스펙·README·UI 점검 기대값)는 디자인 보고 E-01 제안대로.
- W3-53 Z5b 세부는 디자인 보고 제안대로: 거리 기준(A-02), 바위 턱과 디딤돌(A-03), Lid 피벗·Glint·PromptAttachment·스트리밍(B-01), `assertNoExternalAssets`의 Attachment 허용(B-02), 가림 바위 폴더. 키오스크 설명은 본문에, 상자 설명은 부록 파일 `zone1-level-design-z5.md`에 쓴다.
- W3-54 허용 목록의 `Secrets` 줄은 그대로 둔다. Z5a(웨이브 5) 전에는 비교에서 `Workspace.Zone1.Secrets` 아래가 DISABLED로 나오는 것이 예상값이다(T18은 FAIL로 세지 않고 개수를 적는다. T19에서 disabled=0을 다시 본다). 상자는 Z5a 전까지 보이기만 하고 열리지 않는다.

### 정보보안

- W3-60 정보보안팀 사전 검토(`departments/security/reviews/2026-11-15-wave3-prereview.md`)의 조건 63개는 개발 작업이 지킬 조건이다. 위 PM 결정과 다른 조건은 PM 결정으로 읽는다(예: 통계를 지우는 시점 W3-15).
- W3-61 로그 모드의 강제 되돌림과 `followUntil`(W2-57 넘김): 코드를 고치지 않는다. 다시 여는 조건은 사전 검토에 적힌 두 가지다.
- W3-62 RT-57 스캐너 v1.2(규칙 4개 추가)는 웨이브 4 시작 전에 정보보안팀이 만든다. 웨이브 3에서는 사전 검토 '공통' 조건의 줄 검색을 자체 점검으로 한다.
- W3-63 허용 목록에 더할 줄(PlayerGui 직속 `World_*` 5종, `[Forbidden]`의 서버 서비스 이름, `SpawnKey` 속성 예외)은 웨이브 3 PM 검수 뒤 T19 대조 전에 정보보안팀이 한 번에 더한다.
- W3-64 T18 뒤 T20 전의 사전 레드팀 슬롯은 두지 않는다.

### 8장 판정 (2026-11-15 12:05, PM)

종합 단계에서 사전 점검 보고끼리 달라 PM에게 올라온 것(8장)을 이렇게 정했다. 본문은 이 결정대로 적혀 있다.

- W3-65 판매 TX의 순서(W3-13의 '`takeAll()` 결과를 넣는다'를 이렇게 읽는다): 한 블록, 양보 없음. `peek` → `valueOfCounts`로 합계와 줄을 먼저 계산 → `EconomyService.add` → `ok`일 때만 `takeAll`과 `Stats.SalesCount += 1` → `takeAll` 결과를 `valueOfCounts`에 넣은 값이 `SellResult`에 싣는 값이다. 미리 계산한 값과 다르면 `Log.error`만 남긴다(더 주거나 되돌리지 않는다). `add`가 실패하면 가방은 그대로 두고 `SellResult(false, 'Busy', 0, {})`를 보낸다.
- W3-66 `MINE_NONODE`는 보안 기준서 정의대로 낸다(없는 ID와 죽은 노드). 서버 보고의 '이미 발급된 id는 신호 없음'은 쓰지 않는다. T18 G-16에서 5를 넘으면 그때 다시 정한다.
- W3-67 `SettingsSet` 전송 큐(W3-45에 더한다): 같은 키 1초 디바운스 + 모든 키 합쳐 0.2초 이상 간격 + 버킷 대기. 큐가 서버 버킷(burst 5, 초당 1)을 같은 식으로 세되 로컬 용량은 4로 잡고, 보낼 몫이 1 미만이면 찰 때까지 기다렸다 보낸다.
- W3-68 로딩 중 채굴 억제: **`MiningInput`이 `PlayerGui.Loading.Enabled`를 직접 읽는다**(W3-38의 판정을 그대로 쓴다). 켜져 있는 동안 `isHeld()`는 false다. **`LoadingController`는 남의 컨트롤러를 부르지 않는다.** `setSuppressed`에 밖에서 거는 이유는 `'Modal'`(T17 ModalManager) 하나다. 감사 제안('`LoadingController`가 `MiningInput.setSuppressed('Loading', true)`를 건다')은 쓰지 않는다: Early 컨트롤러가 남의 작업 모듈을 부팅 초기에 require하게 되고, 닫는 길이 오류일 때 억제가 남을 수 있다. 화면과 억제가 같은 값을 보면 어긋날 수 없다.
- W3-69 클라이언트의 노드 거리는 서버와 같은 식이다(노드 모델의 `GetBoundingBox()`를 한 번 계산해 캐시). 광석 템플릿은 `ModelStreamingMode = Atomic`이라 모델이 통째로 온다. 템플릿 속성 `Width`·`HalfHeight`는 거리에 쓰지 않는다.
- W3-70 ToolService의 점검(W3-17의 '짧은 주기와 MineStart 때'를 이렇게 읽는다): 세기·이탈 처리·다시 장착은 ToolService의 주기 루프가 한다(주기는 ToolService 안 지역 상수, 1초). `isPickaxeEquipped`는 읽기 전용이다. MiningService는 MineStart와 매 타격에 그것만 보고, 장착이 아니면 `NotEquipped`로 거절한다(`ensurePickaxeEquipped`를 부르지 않는다).
- W3-71 `Sell` 연타: 속도 제한(3 / 1)과 잠금(0.5초)은 그대로 둔다. 판매가 계속 거절되는 동안의 연타에서 6번째가 드롭될 수 있는 것은 남는 위험으로 받아들이고 T18에서 드롭 수를 적는다. 드롭이 나오면 그때 '거절 응답 뒤 잠금 1초'를 정한다.
- W3-72 상인 위치가 nil일 때(상인 표가 빈 맵 결함): `Sell`은 `TooFar`로 닫되 **`SELL_RANGE` 신호를 내지 않고** `Log.error`를 서버당 한 번 남긴다(맵 결함으로 정직한 플레이어가 점수를 받지 않게 한다. 조건 T13-1을 이 경우만 이렇게 읽는다). 위치가 있는데 멀면 조건대로 신호를 낸다.
- 8.2의 8~14(확인만 한 것)는 적힌 대로 읽는다. 9의 상인 표만 W3-72로 바꿨다.

## 2. 공통

여러 작업에 걸친 약속은 이 장에 한 번만 적는다. 3장의 작업 절은 '2.x 참고'로 가리킨다.

### 2.1 모든 작업

1. **진행(W3-01).** 웨이브 3은 한 워크플로로 돈다. 작업마다 PM 독립 검수(고치기 1회까지)를 받고, 끝에 완결성 점검 → 작업 사이 틈 고치기 1회 → 완결성 재점검을 한다. 모두 Edit에서만 일한다. 실제 플레이 확인은 웨이브 4의 T18이 한다.
2. **브리프에 이름이 있는 스크립트만 만든다(W3-02).** 새 스크립트는 아래 40개다. 도우미는 그 모듈 안의 지역 함수로 둔다. 자식 모듈을 포함해 새 ModuleScript를 만들지 않는다. 꼭 필요하면 만들지 말고 `questionsForPM`에 적는다.

   | 작업 | 새 스크립트 | 수 |
   |---|---|---|
   | T11 | `Server.Services.EconomyService`·`BagService`·`MovementService`·`StatsService`, `QA.Commands.Economy` | 5 |
   | T12 | `Server.Services.ZoneService`·`NodeService`·`MiningService`, `QA.Commands.Mining` | 4 |
   | T13 | `Server.Services.SellService`·`ShopService`·`ToolService`, `QA.Commands.Shop` | 4 |
   | T14 | `Server.Services.TutorialService`·`SettingsService`, `QA.Commands.Tutorial` | 3 |
   | T15 | `Client.Controllers.MiningInput`·`TargetSelector`·`MiningController`·`MiningFeedback`·`NodeUi`·`DebrisPool`, `Shared.Strings.Mining` | 7 |
   | T16 | `Client.Controllers.HudController`·`ActionController`·`GuideController`·`ToastController`·`SellReceipt`·`LoadingController`·`FxStepper`, `Shared.UI.UIScaler`·`TouchLayout`, `Shared.Strings.Hud` | 10 |
   | T17 | `Client.Controllers.ModalManager`·`ShopController`·`ObjectiveController`·`SettingsController`, `Shared.Strings.Shop`·`Objective`·`Settings` | 7 |
   | DZ | Studio 스크립트 0(레포의 빌드 스크립트 `45_secrets.luau`는 Studio 스크립트가 아니다) | 0 |

   웨이브가 끝나면 Studio 스크립트는 58 + 40 = **98개**, 서비스는 **14개**, 클라이언트로 복제되는 새 모듈은 24개(컨트롤러 17 + Strings 5 + UI 2. 허용 목록 `[Common]`의 이름과 1:1)다. 부팅 요약 기대값은 `fail=0 pass=13 skip=0 warn=2`다(`ObjectiveText` 행이 SKIP에서 PASS로 바뀐다. 새 행은 없다).
3. **미러를 먼저 쓴다(W3-03).** 스크립트는 로컬 미러 파일을 먼저 쓰고 그 파일을 Studio에 올린다(작은 스크립트도 같다). 서명(길이·줄바꿈 수·crc32)이 같아야 한다. 웨이브가 끝날 때까지 PM이 Studio를 저장할 수 없어서, Studio가 멈추면 미러만 남는다. 고칠 때도 미러 먼저다.
4. **웨이브 1·2의 공유 파일은 고치지 않는다(W3-03, W3-07).** `Shared.Names`, `Shared.Config`와 `PlayData`, `Server.Tables.Play`의 소스, `Core.ConfigCheck`, `Net.RemoteDefs`·`Remotes`, `Core.BootCheck`(ServiceSet 행도 더하지 않는다), `Server.Main`, `PlayerService`, `DataService`, `Server.Security` 폴더, `QABootstrap`·`Commands.Core`, `Client.Main`, `Client.Core`의 네 모듈(`UIState` 포함), `Shared.UI.Theme`·`IconKit`, `Shared.Strings` 엔진과 `Core`·`Items`, StarterGui 트리, `Server.Data.Sanitizer`. 새 이름·새 상수·새 `UIState` 필드·새 Theme 토큰이 필요하면 만들지 말고 `questionsForPM`에 적는다. dev 레포에서는 `src/` 미러 파일만 만들고 README·`config-notes` 같은 문서는 고치지 않는다(필요한 내용은 보고에 적는다). 누가 무엇을 고치는지는 2.5.
5. **잠깐 사라지는 세 곳(W3-01).** `Workspace.Zone1.Plaza`(상인 `Merchant` 포함), `Workspace.Zone1.TempPhase1`(가판·포탈 2 포함), `StarterGui.Settings`는 디자인 묶음(DZ)이 웨이브 초반에 한 번씩 지웠다가 다시 만든다. 다른 작업은 이 셋을 읽다가 없으면 잠깐 뒤(15초쯤) 다시 읽는다. 인스턴스 참조를 쥐고 있지 않는다(점검 한 번 안에서 읽고 버린다). 그 아래에 아무것도 넣지 않는다.
6. **Signal은 지역 구현(W3-04).** 서비스·컨트롤러마다 같은 모양으로 직접 만든다: `:Connect(fn)`이 `:Disconnect()`를 가진 표를 돌려주고, 발화는 핸들러 목록의 사본을 돌며 핸들러마다 `task.spawn(fn, ...)`으로 부른다(한 핸들러의 오류가 다른 핸들러를 막지 않는다). 본보기는 `Client.Core.UIState`의 `newSignal`이다. BindableEvent로 만들지 않는다(표 인자를 복사해서 `NodeRecord`가 다른 표가 된다). 새 공유 Signal 모듈을 만들지 않는다. Signal 필드는 모듈을 불러올 때 만들어 두어 `Start` 전에도 `Connect`할 수 있게 한다. 남의 Signal에는 `Start`에서 연결한다. 핸들러는 양보하지 않는다.
7. **`Name`과 `Order`.** `Name` 필드는 모듈 이름과 같게 쓴다(다른 작업과 `PlayerService`가 그 이름으로 찾는다). `Order`는 서비스는 2.2의 1, 컨트롤러는 2.3의 2 그대로다.
8. **'(T18 확인)'으로 읽는다(W3-08).** 계획 3장 규칙 7의 'T10 이월'·'(T10 확인)'은 이번 웨이브에서 'T18 이월'·'(T18 확인)'이다. Edit에서 볼 수 없는 승인 기준은 억지로 흉내 내지 말고 보고의 `t18Carry`에 '무엇을, 어떻게, 기대값'으로 적는다(작업 절의 (마)가 최소 목록이다).
9. **없는 상수는 지역 상수로.** Config·`Tables.Play`·Theme에 없는 값은 그 모듈 맨 위 지역 상수로 두고 근거(계획 절, UI 스펙 절, 결정 id)를 주석으로 적는다. `PlayData`·`ConfigCheck`·`Tables.Play`는 고치지 않는다.
10. **남의 모듈이 아직 없을 때.** 그 자리에 대신 만들지 않고 기다리지도 않는다. 자체 점검은 2.4의 계약대로 만든 가짜를 내 사본 폴더 안에서만 주입한다(2.6).
11. **다를 때.** 브리프·계약과 이 문서가 다르면 이 문서를 따른다. 이 문서에 없는 것은 브리프와 계획 4장을 따른다. 어디에도 없으면 지어내지 말고 `questionsForPM`에 적는다. 2.4의 표와 다르게 해야만 하면 구현하지 말고 적는다.
12. **보고에 꼭 넣을 것.** 내놓은 공개 함수·속성·리모트 처리의 이름과 모양(`interfaces`), RT-57 스캐너의 `[목록]` 줄마다 사유, 점검 때 만든 가짜·사본·태그·`shared` 키를 지웠고 '남은 것 없음'을 다시 찾아 확인한 결과, 클라이언트 작업은 호출 표(`callTable`)와 효과음 키마다 고른 임시음 파일.

### 2.2 서버 작업 공통 (T11~T14)

1. **Order와 자동 발견.** `Server.Services` 폴더의 ModuleScript는 모두 서비스로 등록되고 `Service.Order` 오름차순으로 `Init` → `Start` → `OnPlayerReady`·`OnCharacterReady`를, 내림차순으로 `OnCharacterRemoving`·`OnPlayerLeaving`·`OnShutdown`을 돈다.

   | Order | 서비스 | 작업 | Order | 서비스 | 작업 |
   |---|---|---|---|---|---|
   | 5 | `PlayerService` | T04(있음) | 55 | `SettingsService` | T14 |
   | 10 | `DataService` | T03(있음) | 60 | `ToolService` | T13 |
   | 30 | `EconomyService` | T11 | 65 | `NodeService` | T12 |
   | 35 | `StatsService` | T11 | 70 | `MiningService` | T12 |
   | 40 | `BagService` | T11 | 75 | `SellService` | T13 |
   | 45 | `ZoneService` | T12 | 80 | `ShopService` | T13 |
   | 50 | `MovementService` | T11 | 90 | `TutorialService` | T14 |

   `Server.Services`에는 서비스 모듈만 둔다. 순수 함수는 서비스 모듈 안의 `_`로 시작하는 필드나 지역 함수로 둔다. 모듈 하나가 require 오류로 빠져도 BootCheck `Services` 행은 통과하므로(개수를 정해 두지 않았다) 14개 이름은 T18이 `ping`으로 센다.
2. **남의 서비스는 `Init(S)`로 받은 `S`로만 부른다.** 최상위에서 다른 서비스 모듈을 require하지 않는다. `S.BagService`처럼 쓰는 순간에 꺼낸다. 루프에 꼭 필요한 서비스가 없으면 `Start`에서 `error`로 알린다(BootCheck `Services` 행에 드러난다). 없어도 되는 것(`TutorialService.notify`, `SellService.multiplier`, `MovementService.onSample`)은 없으면 건너뛴다. 그 밖의 호출 자리(훅·핸들러·틱)는 서비스가 없어도 오류를 내지 않고 닫힌 쪽으로 끝낸다.
3. **서비스가 아닌 모듈.** `Server.Core`·`Server.Security`·`Server.Net`·`Shared`의 모듈은 웨이브 1 것이라 바로 require해도 된다(`PlayerService`가 `Core.Services`·`Core.Log`를 그렇게 읽는다). 다만 Edit 점검에서 가짜로 바꿔야 하는 것(`Clock`, `Log`의 기록, `Net.Remotes`의 `fire`·`fireNear`, `MovementGuard`, `Enforcement`, `PlayArea`, `SessionMetrics`, `TestLog`, `PlayerService.getParts`, `Tables.Play`)은 `_deps` 이음매로 읽는다. 본보기는 `PlayerService`의 `dep(key, loader)`(이음매에 있으면 그것, 없으면 진짜)와 `late(folder, name)`(pcall이 든 늦은 require)이다. 사본 폴더(`ServerStorage.__SelfCheck_<ID>`)에서 require해도 오류가 나지 않아야 한다(8장 8번).
4. **훅은 양보하지 않는다(W3-06, 공통-4).** `Init`·`Start`·`On*` 훅과 리모트 핸들러, TX 블록, Heartbeat 루프 본문에 `task.wait`, `WaitForChild`, `:Wait(`, `*Async`, 쓰기를 미루는 `task.delay`, `InvokeClient`, `BindableFunction:Invoke`를 쓰지 않는다. 오래 걸리는 일은 `task.spawn`으로 띄우고 준비 플래그를 둔다(`hook yielded` 줄은 G-17 실패다). Edit 자체 점검에 '훅 함수 본문에 `task.wait`·`WaitForChild`·`:Wait(` 없음' 정적 확인을 넣는다.
5. **프로필과 속성.**
   - 프로필에는 `OnPlayerReady`의 `data` 인자나 `S.DataService.getData(player)`로 접근한다. `getData`가 nil이면(종료 중 포함) 아무것도 바꾸지 않고 오류·신호 없이 끝낸다(공통-5).
   - **프로필에 남길 값은 사건이 난 자리에서 바로 쓴다(W3-06).** `OnPlayerLeaving`·`OnShutdown`에서 프로필을 쓰지 않는다. 서버 종료 경로(`PlayerService.shutdownPlayer`)는 `MiningService.stopMining(p, 'Shutdown')` → `DataService.release`만 하고 `OnPlayerLeaving`을 부르지 않으며, `OnShutdown` 때는 `getData`가 nil이다.
   - 플레이어 속성은 값이 바뀔 때만 `SetAttribute`한다(서비스가 마지막으로 쓴 값을 자기 표에 두고 비교한다). 서버 코드는 Player·Character·Humanoid·Tool·PlayerGui의 속성을 **읽지 않는다**(판정에 쓰든 안 쓰든 RT-57 `getAttribute`가 FAIL로 센다. 공통-6). `OreSpawn`·`Merchant`·마커의 속성을 읽는 변수는 `spawn`·`slot`처럼 이름을 달리한다.
   - 내 서비스의 속성은 `OnPlayerReady`에서 첫 값을 모두 발행한다(`DataLoaded`가 true가 되기 전. `OnCharacterReady`에서 처음 쓰지 않는다). 속성 이름은 `Names.Attr` 상수로만 쓰고, `QA_`·`SEC_` 접두와 `Names.Attr` 밖의 이름을 플레이어·노드·Tool에 만들지 않는다.
   - 한 값(프로필 경로·속성)은 한 서비스만 쓴다(계획 4.3·4.5의 쓰기 소유).
6. **시계(W3-05).** 서버 넷은 `Core.Clock.now()`만 쓴다(`MovementService.onSample`의 `t`, `SellService` 쿨다운 포함). `os.clock`·`tick`·`os.time`을 쓰지 않는다(QA `advanceTime`은 이 시계만 앞당긴다). Edit 점검은 가짜 시계를 주입한다.
7. **리모트 핸들러.** `Start`에서 `Net.Remotes.on(이름, fn)`으로만 붙인다(`OnServerEvent` 직접 연결 금지). 이름마다 한 번이고 두 번 등록하면 오류다: `MineStart`·`MineStop` = T12, `ShopBuy`·`Sell` = T13, `SettingsSet` = T14. 리모트 인자(`nodeId`·`kind`·`key`)는 서버 표를 찾는 키로만 쓴다(`FindFirstChild`·`workspace[…]`·`require`·`Clone`의 대상으로 쓰지 않는다. 공통-2 (d)).
8. **TX 표시.** 검사 → 쓰기 블록은 `-- ===== TX BEGIN (yield 금지) =====`와 `-- ===== TX END =====` 줄로 짝 맞춰 표시한다. 그 안에서 부르는 다른 모듈 함수도 양보하지 않는 것만이다. 리모트 발사, Signal 발화, `SetAttribute`, `requestSave`, `Log`, `TestLog`, `TutorialService.notify`는 TX END 뒤에 한다(공통-4). 저장은 `DataService.requestSave(player, 이유)`만 쓴다.
9. **신호와 로그(공통-3).** 새 신호 이름을 만들지 않는다. 쓸 수 있는 것: `MINE_NONODE`, `MINE_FAR`, `SELL_RANGE`, `BUY_INVALID`, `BUY_ORDER`, `TOOL_STRAY`, `REMOTE_BADARGS`(`SettingsService`만), `ECON_INVARIANT`, `GUARD_ERROR`(루프 오류). `Enforcement.signal`의 `d`와 `Log`·`TestLog`의 문자열은 서버가 정한 이름과 서버가 계산한 숫자만 쓴다. 클라이언트가 보낸 값은 정수 인자도 싣지 않는다(공통-2 (e)). 로그에는 uid만 쓰고 `player.Name`·`DisplayName`을 넣지 않는다.
10. **`Tables.Play`.** 값은 복사해 두지 말고 쓸 때마다 읽는다. QA 밖에서 칸에 대입하지 않는다(런타임에 칸을 바꾸는 것은 T12의 QA `setRewardMode` 하나뿐이다. 공통-2 (c)).
11. **QA 명령 모듈.**
    - `QA.Commands.<Domain>` 모듈이 돌려주는 표에는 계획 4.9의 명령 함수와 `state`만 둔다. 그 밖의 함수 키는 `QABootstrap`이 명령으로 등록한다. 도우미는 `local`이나 `_` 접두사로 둔다.
    - 명령 이름은 4.9 표 그대로다(16개: Economy `grantCoins`·`fillBag`·`clearBag`·`setCapacity`, Mining `nodeStats`·`nodes`·`forceRespawn`·`setNodeHp`·`advanceNodeIds`·`forceHit`·`setRewardMode`, Shop `setTier`·`triggerSell`, Tutorial `tutorialSet`·`questEvent`·`tutorialSwitch`). 지금 있는 20개(`ping`, `killPlayer`, `unequip`, `respawn`, `advanceTime`, `teleport`, `testLogDump`, `setStrikes`, `setMode`, `persistScore`, `restoreScore`, `joinProbe`, `promptProbe`, `saveRoundTrip`, `readStored`, `resetProfile`, `endSession`, `injectProfile`, `dualSessionProbe`, `deadSessionProbe`)와 겹치지 않는다.
    - 프로필·코인·가방·노드·목표를 바꾸는 명령은 `Commands/Data.luau`의 `guard()`처럼 Studio이고 `DataService.getMode()`가 `Mock` 또는 `Dev`일 때만 하고, 아니면 `{ ok = false, code = 'Denied' }`를 돌려준다. 서비스 쪽에 두는 `qa`로 시작하는 함수는 첫 줄에서 `RunService:IsStudio()`가 거짓이면 아무것도 하지 않는다(`qa[A-Z]` 호출은 `QA/` 안에서만).
    - 명령 모듈 맨 위에서 서비스를 require하지 않는다. `Commands/Core.luau`의 `late()`처럼 함수 안에서 늦게 읽는다.
    - `DebugBridge`를 건너는 표는 문자열 키 딕셔너리나 1부터 이어지는 배열만 쓴다(숫자 키 딕셔너리는 그대로 오지 않는다고 본다. 예: `nodes[tostring(id)]`). 값은 숫자·문자열·불리언·Vector3만.
    - **`state(player, args)` 분담(W3-12).** 값은 속성이 아니라 프로필과 서비스 상태에서 읽는다. 같은 칸을 두 모듈이 쓰지 않는다(브리지가 깊게 합친다. `cfg` 표는 Mining과 Shop이 서로 다른 칸만 낸다).

      | 모듈 | 내는 칸 |
      |---|---|
      | Economy(T11) | `coins`, `bag = { kg, capacity, items }`, `pickaxeTier`, `bagTier`, `zoneMax` |
      | Mining(T12) | `mining = { active, nodeId, nextHitIn, hitsTotal }`, `nodes`(`args.ids`로 요청한 것만, 최대 20개, 키는 `tostring(id)`, 값 `{ hp, maxHp, dead, respawnIn, position }`), `nodeStats`, `cfg = { swing, damage, mineRange }` |
      | Shop(T13) | `cfg = { sellRange, prices }` |
      | Tutorial(T14) | `quest = { stepIndex, claimed, rewardedCoins, ladder }`(프로필 `Tutorial`의 `StepIndex`·`Rewarded`·`RewardedCoins`·`Ladder`) |
12. **RT-57 스캐너(공통-1, 공통-2, W3-62).** 끝 자체 점검에 `departments/security/requirements/rt57-patterns.md` v1.1을 전체 규칙으로(`minOnly` 없이) 자기 경로에 돌린다(키 `shared.__RT57_<작업 ID>`, 뿌리는 사전 검토 6.2). FAIL 0, `[목록]` 줄마다 사유(특히 `getAttribute`·`qaName`·`mockStore`), 예외 경로로 뺀 건수를 보고한다. 스캐너에 규칙이 없는 줄은 줄 단위 `string.find`(주석 `--` 뒤는 뗀다)로 찾아 0건을 보고한다: 서버 코드의 `:MoveTo(`·`SetPrimaryPartCFrame`·`TranslateBy`·`.JumpHeight =`·`.JumpPower =`·`.UseJumpPower =`, QA 밖의 `Tables.Play` 대입, 위 7의 리모트 인자 사용, 위 9의 문자열.
13. **Edit 자체 점검 방식.** 2.6을 따른다. 핵심: `Start`를 부르지 않는다. `Init(가짜 S)`와 `_deps`로 주입한다. 루프는 돌리지 않고 한 틱 판정을 순수 함수로 뺀다. 진짜 `Net.Remotes.fire`(Edit에는 정의가 없어 오류), 진짜 `MovementGuard`·`Enforcement`를 가짜 플레이어에 부르지 않는다.
14. **참고: Studio에서 읽은 값(2026-11-15, Edit).** 태그 `OreSpawn` 192(입구 80·중층 48·심층 64, Variant 1 = 65·2 = 63·3 = 64, `Grade` 속성 없음, `Zone` 1), `Merchant` 1, `ShopStall` 1, `Portal` 1, `ZoneArrival` 1, `MapRoot` 1, `Ground` 9, `Cliff` 86, `Structure` 22, `BarrierOnly` 11, `OreNode` 0, `Cache` 0. `ServerStorage.ZoneData.Zone1` = Bands 3·Markers 4·Places 1·PlayArea 1·Sockets 4·Rescue 44. `Workspace.Nodes` 없음. `Server.Services` = `DataService`·`PlayerService`. `QA.Commands` = `Core`·`Data`·`Security`. `Players.RespawnTime` 3, `Players.MaxPlayers` 60(BootCheck 경고 1개 그대로), `StreamingEnabled` true. 작업이 끝날 때 `OreNode` 태그와 `Workspace.Nodes`는 여전히 0이어야 한다.

### 2.3 클라이언트 작업 공통 (T15~T17)

1. **컨트롤러 규칙(W3-31).** `Client.Main`은 이렇게 돈다: `Controllers` 폴더의 모듈을 한꺼번에 `pcall(require)` → `Early = true`인 컨트롤러(`LoadingController`뿐)를 바로 `Init` → `Start` → 리모트 복제와 `DataLoaded`를 기다림 → 나머지를 Order 순으로 모두 `Init`한 뒤 `Start`를 컨트롤러마다 `task.spawn`으로 띄움 → 모든 `Start`가 끝나거나 5초가 지나면 `NetClient.startDispatch()`로 쌓아 둔 `Notify`·`SellResult`·`MineState`를 순서대로 넘김(그 전에 온 `MineHit`·`NodeBroken`·`OreGained`는 버린다). 그래서 맨 위에서 양보하면 로딩 화면도 못 뜨고, 순환 require면 그 컨트롤러가 오류 줄만 남기고 조용히 빠진다. Edit 점검은 이것을 못 잡는다.
   1. 모듈 맨 위에는 require(자기 작업 밖의 컨트롤러 제외)·상수·표 선언만 둔다. `Players.LocalPlayer`·PlayerGui 접근, `WaitForChild`, `task.wait`, 이벤트 연결은 `Init`·`Start` 안에서만 한다.
   2. 남의 컨트롤러와 `UIScaler`·`TouchLayout`은 맨 위에서 require하지 않는다. 쓰는 함수 안에서 늦게 찾는다: `_deps.peers[이름]`이 있으면 그것, 없으면 `Controllers` 폴더의 `FindFirstChild(이름)`을 `pcall(require)`. 없으면 nil이고 그 기능만 건너뛴다. `WaitForChild` 금지.
   3. `Init`은 양보하지 않는다: 자기 상태·표 준비, `Sfx.register`, `NetClient.on` 연결만 하고 남의 컨트롤러를 부르지 않는다. `NetClient.on`은 `Init`에서, 또는 `Start`에서 양보하기 전에 연결한다. 핸들러는 UI 참조가 아직 없으면 마지막 값을 기억했다가 `Start` 끝에서 한 번 그린다.
   4. `Start`에서 UI 참조를 잡고, 속성은 첫 값을 직접 읽은 뒤 변경 신호를 연결하고, 남의 컨트롤러를 부른다. `Start`는 곧 돌아와야 한다(상시 루프는 `task.spawn`).
   5. `Name`은 모듈 이름과 같다.
   6. 이름이 겹치는 요소는 소유 경로를 직계 `FindFirstChild`로만 따라간다(재귀 검색 금지). StarterGui 안의 겹침: `HitArea` 5, `Ring` 9(`ActionButton.Ring` 1 + 아이콘 안 8), `Badge` 2, `Header` 3, `Footer` 2, `Canvas` 6, `Scale` 6, `Fit` 2, `Panel` 2, `VersionLabel` 2, `Pin` 2, `Face` 58, `Label` 27, `Icon` 18, `Title` 13, `Text` 5, `Amount` 4. `Tap`이라는 요소는 없다(모션 토큰 이름이다).
   7. StarterGui 트리는 읽기 전용이다(요소가 모자라면 만들지 말고 보고). 요소 이름은 `departments/design/build/ui/ui_tree_dump.txt`를 따른다. 판(Plate)의 내용은 `Face` 안에 있다(예: `CoinPill.Face.Amount`). `Templates` 아래 템플릿의 뿌리는 `Visible = false`라 복제한 뒤 켠다.
2. **Order 표(W3-31).** 클라이언트 보고의 10~90 표는 쓰지 않는다.

   | Order | 컨트롤러 | 작업 | Order | 컨트롤러 | 작업 |
   |---|---|---|---|---|---|
   | 1 (Early) | `LoadingController` | T16 | 36 | `MiningFeedback` | T15 |
   | 5 | `SettingsController` | T17 | 38 | `NodeUi` | T15 |
   | 10 | `FxStepper` | T16 | 50 | `HudController` | T16 |
   | 12 | `ToastController` | T16 | 52 | `GuideController` | T16 |
   | 14 | `ModalManager` | T17 | 54 | `ActionController` | T16 |
   | 20 | `DebrisPool` | T15 | 56 | `SellReceipt` | T16 |
   | 30 | `MiningInput` | T15 | 60 | `ShopController` | T17 |
   | 32 | `TargetSelector` | T15 | 62 | `ObjectiveController` | T17 |
   | 34 | `MiningController` | T15 | | | |
3. **문구 키 분배(W3-30).** UI 스펙 8장의 128키 가운데 `Strings.Core`에 없는 119키를 접두사로 나눈다. 여기에 보조 줄 2키를 더해 121키다.

   | 모듈 | 작업 | 접두사 | 키 수 |
   |---|---|---|---|
   | `Strings.Mining` | T15 | `mine.*`, `key.*`, `rarity.*` | 17 |
   | `Strings.Hud` | T16 | `common.*`, `hud.*`, `bag.*`, `toast.*`, `error.*`, `guide.*`, `zone.enter`, `sell.*` | 48 |
   | `Strings.Shop` | T17 | `shop.*` | 23 |
   | `Strings.Objective` | T17 | `obj.*` | 15 + `obj.side.cache`·`obj.side.cache.done` |
   | `Strings.Settings` | T17 | `settings.*` | 16 |

   - 각 작업은 자기 접두사 키만 자기 모듈에 정의한다(ko·en 둘 다. `Strings.has`는 둘 다 있어야 true다). 키 목록은 3장의 작업 절에 있다. 문구는 UI 스펙 8장 표 그대로 쓴다.
   - 남의 접두사 키는 정의하지 않고 `Strings.get`으로 쓰기만 한다(같은 키를 두 모듈이 정의하면 BootCheck `Strings` 행이 FAIL이다). 남의 키를 쓰는 줄은 보고에 'T18 확인'으로 적는다. 예: `mine.hint.*`·`mine.no_target`·`mine.bag_full`·`key.*`는 T16이 화면에 쓰지만 정의는 T15, `toast.not_enough_coins`·`toast.buy_ok`·`toast.buy_fail`·`toast.busy`·`toast.soon_zone`·`guide.toggle`은 T17이 쓰지만 정의는 T16이다.
   - `Strings.Core`에 있는 키(`loading.*`, `kick.*`, `goal.skip`, `world.*`)는 다시 정의하지 않는다. UI 스펙 8.7 표에 설정 키와 같이 적혀 있어도 옮기지 않는다.
   - 스펙에 없는 새 키는 자기 접두사 안에서만 만들고 보고에 목록을 적는다.
   - 자리표시 값은 `Shared.Format`이 만든 문자열을 넣는다(번역문에 숫자 서식을 쓰지 않는다).
   - 모듈은 `{ ko = {…}, en = {…} }` 모양이고 키가 다 찬 뒤에 부모 `Shared.Strings`에 마지막으로 붙인다(반쯤 찬 모듈을 붙이지 않는다).
   - **클라이언트의 모든 `Strings.get`은 셋째 인자로 `UIState.get('locale')`을 넘긴다**(월드 간판만 `'ko'` 고정). 인자를 빼면 엔진이 속성 `Setting_Language`를 읽어서 언어 전환이 늦는다.
   - 금지 토큰(대문자 단어 `ALLOW`·`OWNER`·`KICK` 등, 계획 4.6 목록)과 8자리 이상 이어진 숫자를 문구·코드에 쓰지 않는다(RT-57 `digits8`. 노드 ID 상한이 필요하면 `2_147_483_647`처럼 밑줄로 쓴다).
4. **`StringKey` 라벨 채우기(W3-34).** StarterGui 트리의 정적 글자는 비어 있고 속성 `StringKey`만 달려 있다(41종, 라벨 44개). 그 화면을 가진 쪽이 자기 라벨만 채운다.
   - T16: `Workspace.Zone1`의 간판(ko 고정)과 `Loading`, `Hud`의 `StatusBlock`·`MockBadge`·`SideMenu`·`ActionButton`·`DepthChip`·`TouchHint`·`KeyHint`, `HudFx`, `Toasts`(템플릿 복제본 포함).
   - T17: `Hud.Canvas.ObjectiveCard`, `Shop`, `Settings`(템플릿 복제본 포함).
   - 남의 트리의 라벨에 쓰지 않는다. PlayerGui 전체를 훑는 범용 채우기를 만들지 않는다. 자리표시가 있는 키(`obj.header`, `shop.tier`, `bag.slow`, `settings.version` 등)는 가진 쪽이 인자와 함께 채운다.
   - `UIState.changed('locale')`에서 자기 라벨을 다시 채운다.
5. **`UIState`(W3-33).**

   | 필드 | 쓰는 쪽(하나뿐) | 읽는 쪽 |
   |---|---|---|
   | `inputMode` | `Client.Core.Platform`(있음) | 모두 |
   | `actionMode` | `ActionController`(T16) | 다른 컨트롤러는 읽기만 |
   | `modal`(nil·`'Shop'`·`'Settings'`) | `ModalManager`(T17) | T16(ActionController, HudController), `SettingsController` |
   | `lowFx`, `guideOn`, `userScale`, `locale` | `SettingsController`(T17) | T15, T16, T17 |

   - `SettingsController`는 `Init`에서 `Setting_*` 속성으로 네 값을 맞추고(서버가 `DataLoaded` 전에 속성을 발행하므로 `Init` 때 값이 있다. 없으면 `Config.Play.Settings` 기본값), 사용자가 바꾸면 바로, 서버 속성이 바뀌면 다시 맞춘다. `locale` = `Strings.resolveLang(LocalizationService.RobloxLocaleId, Setting_Language 값)`이다(`UIState`의 처음 값은 저장된 언어를 보지 않으므로 믿지 않는다).
   - 다른 컨트롤러는 이 네 값을 `UIState.get`으로 읽고 `UIState.changed(필드):Connect`로 따른다(핸들러는 (새 값, 옛 값)을 받는다). `Setting_*` 속성을 직접 읽지 않는다. 예외는 둘뿐이다: `Client.Core.Sfx`(`Setting_Sfx`, 이미 있는 코드)와 `TouchLayout`(`Setting_ButtonScale`, 아래 7).
   - **클라이언트는 플레이어 속성을 로컬로 쓰지 않는다**(계획 4.3 '서버만 쓴다'. 8장 11번). 그래서 효과음과 채굴 버튼 크기는 서버 속성이 돌아온 뒤(약 1초) 반영된다. 이것은 받아들인다(G-13은 그렇게 읽는다).
   - `UIState` 파일을 고치거나 새 필드를 만들지 않는다(모르는 필드는 경고가 난다).
6. **효과음(W3-42).** 등록은 모두 컨트롤러 `Init`에서 한다(모든 `Init`이 모든 `Start`보다 먼저 돈다). 같은 키를 두 번 등록하면 false + Studio 경고, 등록 안 한 키를 재생하면 조용히 무음이다.

   | 작업 | 등록하는 키 |
   |---|---|
   | T15 | `swing`, `hit`, `break`, `break_one`, `bag_add` |
   | T16 | `sell_cha`, `bag_full`, `ui_click`, `ui_open`, `ui_close`, `ui_deny`, `ui_tick`, `goal_done` |
   | T17 | `ui_buy` |

   남의 키는 등록하지 않고 `Sfx.play`만 한다. 임시음은 `rbxasset://sounds/` 경로만 쓴다(`rbxassetid://` 숫자 ID는 `digits8`에 걸린다. 조건 T15-7). 이 PC의 Studio 설치본에 실제로 있는 파일은 11개뿐이다: `action_falling.ogg`, `action_footsteps_plastic.mp3`, `action_get_up.mp3`, `action_jump.mp3`, `action_jump_land.mp3`, `action_swim.mp3`, `impact_explosion_03.mp3`, `impact_water.mp3`, `oof.ogg`, `ouch.ogg`, `volume_slider.ogg`. 이 가운데서만 고르고(지어낸 파일 이름은 소리가 안 난다) 키마다 어느 파일을 썼는지 보고에 적는다.
7. **`UIScaler`·`TouchLayout`(W3-32).** 작업 사이 호출 계약을 만들지 않는다(클라이언트 보고의 `register`·`unregister`·`canvasSize`를 T15·T17이 부르는 방식은 쓰지 않는다).
   - `UIScaler`(T16)가 PlayerGui 아래 이름이 `Scale`인 UIScale을 스스로 찾아(나중에 생기는 것 포함) 값을 쓴다. 부모가 `Canvas`이면 `Canvas.Size`도 같이 맞춘다. T16은 구현 때 PlayerGui 아래 `Scale`이라는 UIScale이 `Canvas` 직계와 월드 GUI의 것뿐인지 확인하고, 다른 것이 있으면 그 둘만 관리한다.
   - BillboardGui를 만드는 쪽(T15, T16)은 그 안에 이름이 `Scale`인 UIScale을 두기만 하고 값을 쓰지 않는다. 모든 `Canvas`의 `Size`와 `Scale`은 `UIScaler`만 쓴다.
   - T17은 상점 `Panel.Fit`만 쓴다. 캔버스 dp는 자기 `Shop.Canvas`의 `AbsoluteSize ÷ Scale.Scale`로 계산하고 `Canvas.AbsoluteSize`가 바뀔 때 다시 계산한다. 설정 패널의 `Fit`·`SizeLimit`은 건드리지 않는다.
   - T16 안쪽 함수 이름: `UIScaler.compute(viewportY, inputMode, userScale)`(순수 함수. 터치는 `clamp(Y/390, 0.85, 1.5)`, 그 밖은 `clamp(Y/720, 0.75, 1.75)`, 여기에 `userScale`을 곱한다. 반올림하지 않는다), `UIScaler.bind(source)`(`HudController.Start`가 `UIState`를 넘긴다. `UIScaler`는 클라이언트 전용 모듈을 require하지 않는다), `UIScaler.current()`, `TouchLayout.compute(...)`(순수 함수), `TouchLayout.apply(hud)`. 이 이름은 T16 안에서만 쓴다.
   - 채굴 버튼 크기는 `TouchLayout`이 `Setting_ButtonScale`을 읽어 적용한다(k = 1.0 / 1.2, 겹침 0 점검 포함). 안 되면 설정 행을 숨기지 말고 보고한다.
8. **입력 소유.** 같은 입력을 두 작업이 잡지 않는다.

   | 입력 | 소유 |
   |---|---|
   | 마우스 왼쪽(UI 위 클릭 제외), 패드 R2 | `MiningInput`(T15) |
   | 터치 `ActionButton.HitArea`, 키보드 E, 패드 X | `ActionController`(T16) |
   | 사이드 메뉴의 상점·설정 버튼 | `HudController`(T16) |
   | 키보드 B, 패드 Y, 패드 B, 딤 탭, 패널의 X 버튼 | `ModalManager`와 그 패널(T17) |

   키보드·패드 핸들러는 `gameProcessedEvent`가 true면 무시한다(채팅에 b·e를 칠 때 상점이 열리거나 판매가 나가지 않게).
9. **화면 요소 소유.** 같은 인스턴스의 같은 속성을 두 작업이 쓰지 않는다.
   - **`Hud.Canvas.ActionButton`(W3-37).** T15가 만지는 것은 직계 자식 `Ring` 하나뿐이다(대상 있음 + 누르는 동안 켜기·맥동, 스윙마다 `Ring`만 1.0 → 1.12 → 1.0 펄스). T15는 `ActionButton` 아래에 새 인스턴스를 만들지 않는다(감사 보고의 `SwingScale`은 쓰지 않는다). `Base`·`Face`·`Icon`·`Label`·`AmountTag`·`HitArea`와 `ActionButton` 자신의 크기·위치·색·보임은 T16만 쓴다. `HitArea` 입력은 `ActionController`만 받는다.
   - **`Hud.Canvas.SideMenu`(W3-35).** 두 버튼, 배지, PC·패드 배치 모두 T16 `HudController` 소유다. 상점 버튼 → `ShopController.open()`, 설정 버튼 → `ModalManager.open('Settings')`. `SettingsController.open`은 만들지도 부르지도 않는다(UI 스펙 6.4의 그 이름은 계획 4.4에 없다). T17은 `SideMenu`를 건드리지 않는다.
   - **`TouchHint`·`KeyHint`·'광석에 가까이 가세요' 말풍선(W3-36).** T16 `ActionController` 소유다. 첫 스윙 신호는 `MiningController.stateChanged`가 처음 `Mining`이 되는 때다(T15에 새 이름을 요구하지 않는다).
   - **`Hud.Canvas.ObjectiveCard`.** T17 `ObjectiveController` 소유다. T16은 쓰지 않는다.
   - T17의 UI 스펙 인용 범위는 5.7~5.9다. 5.6(판매 영수증)과 5.10.2(목표 배너)는 T16이다.
10. **월드 GUI와 로컬 파트(W3-41, 조건 T15-5·T16-3·T16-4).**
    - PlayerGui 바로 아래에는 UI 스펙 6.3의 다섯 이름의 BillboardGui만 만든다. 이름과 위치(PlayerGui 직속)를 바꾸지 않는다(정보보안팀이 이 이름으로 허용 목록 줄을 더한다, W3-63): `World_NodeHp`·`World_FloatText`(풀 8) = T15, `World_MerchantTag`·`World_SellReceipt`·`World_GuidePin` = T16. 대상 링 `World_TargetRing`(P1)은 이번에 만들지 않는다.
    - 파트로 만드는 연출(디브리, 안내 비콘 등)은 `Workspace.ClientFx` 안에만 둔다. 이 폴더는 런타임에 먼저 쓰는 쪽이 만든다. T15·T16이 같은 두 줄을 쓴다: 양보 없이 `workspace:FindFirstChild('ClientFx')`가 없으면 `Instance.new('Folder')`, `Name = 'ClientFx'`, `Parent = workspace`. 지우지 않는다. Edit 점검에서는 만들지 않는다.
    - 클라이언트가 만드는 모든 파트는 만들 때(부모 지정 전에) `Anchored = true`, `CanCollide = false`, `CanTouch = false`, `CanQuery = false`, `Massless = true`다. 풀에서 꺼내 다시 쓸 때도 같다. 난수는 `math.random`이다(`Random.new` 0건).
    - 트리에 템플릿이 없는 런타임 '판'(이름 칩, 상인 이름표, 영수증, 안내 핀, 기본 토스트)은 각 모듈 안의 비공개 `plate(parent, name, faceColorName)`가 같은 레시피로 만든다: `Base` = Frame(`BackgroundColor3 = Theme.Colors[face .. 'Deep']`, UICorner `Theme.Shape.PlateCorner`, UIStroke Ink 두께 `Theme.Shape.PlateStroke`), `Face` = `Base`의 자식 Frame(Size `(1, 0, 1, -Theme.Shape.Lip)`, `Theme.Colors[face]`, 같은 모서리), 필요하면 `Gloss`(White, Transparency 0.8, 높이 40%). 색·치수는 Theme 값만 쓴다(새 공용 모듈은 만들 수 없다).
    - DataModel에 Tool 클래스 인스턴스를 만들지 않는다(허용 목록의 정밀 클래스라 UNLISTED가 된다. 상점 미리보기는 T17 절).
11. **'로딩 중' 판정(W3-38).** `PlayerGui.Loading.Enabled == true`가 로딩 중이다. `LoadingController`는 닫을 때 반드시 `Enabled = false`로 끝낸다. `UIState`에 필드를 더하지 않는다. 채굴 입력은 `MiningInput`이 이 값을 직접 읽어 억제한다(W3-68, T15 절의 6). `LoadingController`는 남의 컨트롤러를 부르지 않는다.
12. **정직한 호출 표(W3-45, 조건 T15-6).** 세 작업과 검수가 같은 방법을 쓴다(사전 검토 7장).
    - UI 상태(곡괭이 없음, 대상 없음, 모달 열림, 사망, 로딩, 판매 모드)마다 보내는 리모트와 인자를 표로 적는다. 가짜 `net`이 모은 (이름, 인자)를 서버 검증기에 통과시켜 거절 0을 보인다.
    - 검증기는 `RemoteDefs.build(Names).byName[이름].args`(설명자)에서 `RemoteGuard.V`로 만든다. 숫자를 손으로 베끼지 않는다. `Net.Remotes`의 `buildValidators`는 지역 함수라 부를 수 없으니 점검 코드가 같은 규칙을 쓴다: `{ 'int', min, max }` → `V.int(min, max)`, `{ 'oneOf', 목록 }` → `V.oneOf(그 목록의 집합)`, `{ 'settingKey' }` → `V.oneOf(Config.Play.Settings.keys의 키 집합)`. 인자 수가 정의보다 많으면 거절로 센다(`RemoteGuard.prepare`와 같다).
    - `SettingsSet`은 키별 범위(`Config.Play.Settings.keys[key]`의 min~max)까지 본다. 서버 검증기는 `int(0, 9)`뿐이라 `LowFx = 5`도 통과하지만 서비스가 `REMOTE_BADARGS`(hard 3점)로 거절한다.
    - 리모트별 가장 빠른 정직한 전송을 서버 버킷에 넣어 드롭 0을 보인다. 버킷은 burst에서 시작해 초당 값만큼 차고, 한 번 보낼 때 1을 쓴다(1 미만이면 드롭). 가정한 입력을 보고에 적는다.

      | 리모트 | 서버 버킷(burst / 초당) | 정직한 가장 빠른 전송 |
      |---|---|---|
      | `MineStart` | 20 / 6 | 5.5/초: 재조준 0.2초 간격 5 + 킵얼라이브 0.5(조건 T15-2) |
      | `MineStop` | 10 / 8 | 홀드를 놓을 때마다 1번 |
      | `Sell` | 3 / 1 | 0.5초 잠금. 성공하면 가방이 비어 판매 모드가 풀린다. 시뮬 입력은 0.5초 간격 3번으로 한다(8장 7번) |
      | `ShopBuy` | 5 / 2 | 응답을 기다리는 동안 0(왕복당 1번) |
      | `SettingsSet` | 5 / 1 | 같은 키 1초 디바운스 + 전체 간격 0.2초 이상 + 버킷 대기(T17 절, 8장 3번) |
      | 전역 | 40 / 30 | 위의 합 |
    - `FireServer`·`InvokeServer` 직접 호출은 `NetClient` 밖에 0줄이다. `Instance.new`로 RemoteEvent·RemoteFunction·UnreliableRemoteEvent·BindableEvent·BindableFunction을 만드는 줄도 0줄이다(공통-2 (b)). 줄 검색 결과를 호출 표와 같이 보고한다.
    - 서버 전용 모듈(`Server.Net.RemoteDefs`, `Server.Security.RemoteGuard`)을 Edit 점검이 읽는 것은 규칙 위반이 아니다(복제되는 클라이언트 코드가 아니다). `RemoteGuard`는 `.V`만 쓰고 `init`·`bindEvent`·`_bound`는 부르지 않는다(전역 훅과 신호 상태가 생겨 병렬 점검이 섞인다).
    - 실제 서버 신호(`REMOTE_BADARGS` 0, 드롭 0)는 T18 G-16이 본다.
13. **Edit 자체 점검 방식(W3-44).** 2.6을 따른다. 핵심: 컨트롤러의 `Init`·`Start`를 부르지 않는다(입력 연결·CoreGui 끄기·RenderStepped가 CEO의 편집 세션에 남는다). 판정은 인자만 받는 순수 함수와 상태기계로 빼서 `_`로 시작하는 이음매로 시험한다.
14. **표시만 한다.** 서버 상태(속성, 리모트 페이로드)는 읽어서 그리기만 한다. 클라이언트가 판정한 값을 서버로 보내지 않는다. 안티치트·무결성 신호·텔레메트리 코드는 0이다. 가격·단계·보상은 `Config`·`Config.getObjectives()`와 속성에서만 읽는다(서버 전용 `Tables.*` 값은 모른다).
15. **그 밖.** 런타임에 엔진 속성을 읽는 코드는 `pcall`로 감싼다(Edit 점검은 플러그인 권한이라 게임 스크립트가 못 읽는 속성을 못 잡는다). 새 애니메이션 에셋·마켓플레이스 에셋을 쓰지 않는다. Config에 없는 화면 연출 상수(말풍선 0.4초, 힌트 20초·3번, 배지 맥동 3번, 영수증 시간표 등)는 그 컨트롤러 맨 위 지역 상수로 두고 UI 스펙 절 번호를 주석으로 적는다(W3-46).
16. **RT-57(공통-1, 공통-2).** 끝 자체 점검에 스캐너 v1.1을 전체 규칙으로 자기 경로에 돌리고(뿌리는 사전 검토 6.2) FAIL 0과 `[목록]` 사유를 보고한다. 위 12의 직접 호출 줄 검색을 같이 한다.

### 2.4 인터페이스 표

다섯 보고의 인터페이스 목록을 하나로 합쳤다. 사전 점검에서 비어 있거나(missing) 느슨하거나(loose) 서로 달랐던(conflict) 것은 여기 적힌 모양으로 **확정**한다. 완결성 점검과 틈 고치기는 이 표를 기준으로 한다(상대 작업의 코드가 아니라 표에 맞춘다). 표에 없는 함수의 이름·인자는 계획 4.3·4.4 그대로다.

#### (1) 서버 서비스의 공개 함수

| 이름과 모양 | 내놓는 작업 | 쓰는 작업 | 비고 |
|---|---|---|---|
| `EconomyService.getCoins(player): number`, `canAfford(player, amount): boolean` | T11 | T13, T14, QA | 잔액은 프로필 `Coins`에서 읽는다(속성이 아니다) |
| `EconomyService.add(player, amount, source, meta?)`, `spend(player, amount, sink, meta?)` → `{ ok, code, balance? }` | T11 | T13(판매의 add, 구매의 spend), T14(목표 보상의 add), QA `grantCoins`, 뒤에 Z5a | `source` = `Sell`·`Tutorial`·`Explore`·`Debug`, `sink` = `Shop`·`Debug`. code = `OK`, `NoCoins`(spend), `BadArgs`, `NotLoaded`(프로필 없음), `Denied`(`Debug`인데 Studio가 아님). `Denied`는 `Names.Code`에 없으니 서버 안 문자열로만 쓴다(클라이언트로 보내지 않는다). 합이 `maxCoins`를 넘으면 자르고 `OK`다(W3-21). **부르는 쪽은 `ok = false`를 처리한다**(T13-2, T14-1) |
| `BagService.getCapacityKg(player)`, `getKg(player)`, `getFreeKg(player)`, `canFit(player, kg): boolean`, `isFull(player): boolean` | T11 | T12, T13, QA | `canFit`과 `addOre`는 같은 판정·같은 `Config.Play.Bag.epsilon` |
| `BagService.addOre(player, oreId, count): boolean` | T11 | T12, QA `fillBag` | 전부 또는 아무것도. false면 아무것도 바꾸지 않는다 |
| `BagService.takeAll(player)`, `peek(player)` → `{ [oreId] = count }` | T11 | T13 | `peek`은 사본. `takeAll`은 `Bag.Ore`를 비우고 속성을 갱신하고 `MovementService.refresh`를 부른다 |
| `BagService.valueOfCounts(counts, multiplier): (total, lines)` | T11 | T13 | **새 계약(W3-13).** `total` = Σ(개수 × 가치) × 배율을 내림한 정수. `lines` = `{ { ore, count, coins } }`(`ore` = 광석 id, `coins` = 개수 × 가치 × 배율을 내림한 값. 표시용이고 줄 합과 `total`이 다르면 `total`이 맞다) |
| `BagService.valueOf(player): number` | T11 | 속성 `BagValue`, T13 | 현재 가방과 배율(`S.SellService.multiplier(player)`가 있으면 그 값, 없거나 오류면 1)을 `valueOfCounts`에 넣은 `total` |
| `BagService.registerCapacityBonus(name, fn)`, `refresh(player)` | T11 | QA `setCapacity`, T13(구매·`setTier` 뒤 `refresh`), 패키지 | `fn(player)`는 **비율**을 돌려준다(0.25 = +25%, `effectiveBagCapacity`의 extraBonus와 같은 단위). 1주 차 등록 0(QA 제외) |
| `MovementService.refresh(player)`, `expectedWalkSpeed(player): number` | T11 | BagService·StatsService(T11), T13(구매 뒤) | 자기 `OnPlayerReady` 전이나 캐릭터가 없을 때 불려도 오류 없이 기대 속도만 저장한다(Order 35·40이 50보다 먼저 돈다). 값은 항상 유한 |
| `MovementService.teleport(player, cf)` | T11 | QA `Commands.Core`의 `teleport`·`respawn`(있음), T11 부활, 뒤에 Z2 | `MovementGuard.teleport(player, cf)` 한 줄 위임. 인자 둘(`pending` 없음) |
| `MovementService.onSample: Signal(player, position, t, ok)`, `lastSample(player): (Vector3?, number?, boolean?)` | T11 | T13(트립 band·idle, 가방이 가득 찬 시각), 뒤에 Z2·Z3·Z4 | 1초마다, 준비되고 살아 있는 플레이어만. `t` = `Clock.now()`, `ok` = `MovementGuard.verifyNow(player, true)`. `ok = false` 표본도 그대로 내보내고 **쓰는 쪽이 무시한다** |
| `StatsService.getStrLevel(player)`, `getSpdLevel(player)`, `getDamageMultiplier(player): number` | T11 | T12(데미지), T13(트립 `lv`) | 배율 = 1 + 0.01 × 근력 Lv(Lv 1에서 1.01). 유한하고 1 이상 |
| `StatsService.addXp(player, stat, amount, source)`, `onLevelChanged: Signal(player, stat, level)` | T11 | 뒤에 Z3 | `stat`은 `Str`·`Spd`뿐. 호출당 상한 `MAX_XP_PER_CALL = 100`(넘으면 호출을 무시, W3-21) |
| `ZoneService.isUnlocked(player, zone): boolean` | T12 | `PlayArea` 해금 판정(주입), T13 | 오류를 던지지 않는다. 프로필이 없어도 `zone ≤ 1`이면 true, 2 이상은 프로필 `Zones.MaxUnlocked ≥ zone`일 때만 true(W3-14) |
| `ZoneService.getMerchantPosition(zone): Vector3?` | T12 | T13(판매 거리), T14(안내) | `zone` = 상인이 있는 존(1). 부팅 때 `Merchant` 태그 모델의 `GetPivot()`을 값으로 복사해 둔 표에서 읽는다. 표가 비면 nil이고 판매는 `TooFar`다. Studio 값 (0, 3.25, −38) |
| `ZoneService.getMarker(zone, key): Vector3?` | T12 | T13(`ZoneEntrance`), T14(폴백 좌표), QA `teleport`(`getMarker(1, key)`로 이미 부른다) | `ServerStorage.ZoneData.Zone<zone>.Markers`에서 태그 `GuideMarker`이고 속성 `Key`가 같은 파트의 위치. 마커에는 `Zone` 속성이 없다. 키와 값: `ZoneEntrance` (0, 0.9, −38), `TutorialNode` (31, 0.52, −54), `GuideMid` (0, 0.52, −159), `GuideDeep` (0, 0.52, −264) |
| `ZoneService.getPortalPosition(zone): Vector3?` | T12 | T14(포탈 안내) | `zone` = **포탈이 가는 존**(포탈 모델의 속성 `Zone`. 포탈 2는 2). Studio 값 (−52, 0.9, −4). T14는 `getPortalPosition(Zones.MaxUnlocked + 1)`로 부른다(W3-14) |
| `NodeService.getNode(nodeId): NodeRecord?`, `distanceTo(node, position): number` | T12 | MiningService(T12), QA | 서버의 정수 키 표 조회. `NodeRecord.cframe` = 노드 경계 상자의 중심, `halfSize` = 크기의 절반(스폰 때 `Model:GetBoundingBox()`로 한 번 계산해 캐시). `distanceTo` = `cframe:PointToObjectSpace(position)`에서 `halfSize` 안쪽 성분을 뺀 길이 |
| `NodeService.damageNode(nodeId, amount, source)` → `{ applied, hpBefore, hpAfter, broke, oneShot }?` | T12 | MiningService, QA `forceHit` | `source = { userId }` |
| `NodeService.findNearest(position, filter): NodeRecord?` | T12 | T14(안내) | `filter = { zone?, band?, oreId?, aliveOnly? }`. 목표 단계의 `guide.ore`는 T14가 `filter.oreId`로 옮겨 넣는다. 위치는 `NodeRecord.cframe.Position`. 스폰이 덜 끝났으면 있는 것만 본다 |
| `NodeService.onBroken: Signal(node, byUserId, oneShot)` | T12 | T14(안내 갱신), 뒤에 Z4 | TX END 뒤에 발화한다. 핸들러는 양보하지 않는다 |
| `NodeService.stats(uid)`, `stats(player)`, `stats()` | T12 | `Core.TestLog.capture`(있음), QA `nodeStats` | 세 모양을 모두 받는다. 계정 하나의 값 = `{ breaks, lastHitRatio, damageShare, lowHpHits, nodeWait = { n, median, p90 } }`(숫자만). 기록 없는 uid는 nil. 퇴장 뒤에도 남는다(W3-15) |
| `MiningService.startMining(player, nodeId)`, `stopMining(player, reason)` | T12 | `Net.Remotes`(MineStart·MineStop), `PlayerService.shutdownPlayer`(`stopMining(p, 'Shutdown')`, 있음) | `stopMining`은 세션이 없거나 프로필이 nil이어도 오류 없이 양보 없이 끝난다. 서비스 이름이 정확히 `MiningService`여야 `S.MiningService`로 찾는다 |
| `MiningService.getSession(player)` → `{ nodeId, startedAt, nextHitAt, lastHitAt }?` | T12 | QA `state.mining` | 세션이 없으면 nil. 시각은 `Clock.now()` 기준. 누적 타격 수는 세션에 넣지 않고 QA `state.mining.hitsTotal`로만 낸다(W3-20) |
| `MiningService.computeDamage(player): number`, `registerDamageModifier(name, fn)`, `registerDropModifier(name, fn)`, `onOreGained: Signal(player, oreId, count, node)` | T12 | 패키지·2주 차 | 데미지 `fn(player, damage) → damage`, 드롭 `fn(player, count, node) → count`. 1주 차 등록 0. `onOreGained`는 TX END 뒤에 발화한다 |
| `SellService.sell(player)` | T13 | `Net.Remotes`(Sell), QA `triggerSell` | 결과는 항상 `SellResult`로 보낸다 |
| `SellService.multiplier(player): number`, `registerMultiplier(name, order, fn)` | T13 | T11(`BagService.valueOf`), 2주 차 | `fn(player, ctx)`, `ctx = { counts, base }`(미리보기에서는 `{}`). 1주 차 등록 0이라 1. 훅 결과가 유한하지 않거나 음수이거나 10을 넘으면 1로 본다 |
| `ShopService.buy(player, kind, tier)` → `{ ok, code, tier?, coins? }` | T13 | `Net.Remotes`(ShopBuy) | 성공이면 `tier` = 새 단계, `coins` = 남은 코인. code = `OK`, `Owned`, `Order`, `Locked`, `NoCoins`, `Busy`, `BadArgs`뿐 |
| `ToolService.rebuildPickaxe(player): Tool?`, `isPickaxeEquipped(player): boolean`, `ensurePickaxeEquipped(player): boolean` | T13 | T12(`isPickaxeEquipped`만), ShopService·QA `setTier`(`rebuildPickaxe`) | `isPickaxeEquipped`는 읽기 전용이다. **MiningService는 시작과 매 타격에 이것만 본다.** 다시 쥐여 주는 것은 ToolService만 한다(W3-17). `ensurePickaxeEquipped`는 추적 중인 같은 Tool을 다시 장착할 뿐 새로 만들지 않는다 |
| `TutorialService.notify(player, event)` | T14 | T12(`'mine'`), T13(`'sell'`, `'buy'`), QA(`'coins'`) | event는 이 넷뿐이다(W3-20). `'mine'`은 광석을 얻은 타격 뒤. T14는 값으로 판정하지 않고 어떤 값이 와도 프로필 경로를 다시 본다 |
| `TutorialService.getObjectives(): { Step }`, `currentStep(player): Step?` | T14 | 패키지, QA | 계획 4.4 그대로 |
| `SettingsService.set(player, key, value)` | T14 | `Net.Remotes`(SettingsSet) | 부른 경로와 무관하게 키·범위를 다시 검사한다. 위반은 쓰지 않고 `REMOTE_BADARGS`. 클램프 없음 |

#### (2) 플레이어 속성 (서버만 쓴다. 이름·타입은 계획 4.3 그대로)

모든 속성은 그 서비스의 `OnPlayerReady`에서 첫 값을 발행한다(`DataLoaded`가 true가 되기 전). 새 프로필의 첫 값: `Coins` 0, `BagKg` 0, `BagCapacity` 10, `BagValue` 0, `BagFull` false, `PickaxeTier` 1, `BagTier` 1, `MaxZone` 1, `StrLv`·`SpdLv` 1, `OneHitCount` 0, `TutorialStep` 1, `TutorialRewardLeft` 100, `GuideTarget`은 `Vector3.zero`로 시작, `Setting_*`은 프로필 값.

| 속성 | 쓰는 서비스(작업) | 읽는 클라이언트 작업 | 비고 |
|---|---|---|---|
| `Coins` | EconomyService(T11) | T16, T17 | |
| `BagKg`, `BagCapacity`, `BagFull` | BagService(T11) | T15, T16, T17 | T15의 무게 비교는 `Weight ≤ BagCapacity − BagKg + Config.Play.Bag.epsilon` |
| `BagValue` | BagService(T11) | T16(판매 금액 표시) | = `BagService.valueOf(player)` |
| `StrLv`, `SpdLv` | StatsService(T11) | T16(느려짐 칩) | |
| `MaxZone` | ZoneService(T12) | T16(배지), T17(잠긴 카드) | 서버 판정은 프로필 `Zones.MaxUnlocked`으로 한다 |
| `OneHitCount` | MiningService(T12) | T15 | `Stats.OneHits`의 거울. `NodeBroken`과의 순서는 정하지 않는다. T15는 첫 값만 읽고 그 뒤는 로컬로 센다(T15 절) |
| `PickaxeTier`, `BagTier` | **ShopService만**(T13) | T15(스윙 간격), T16(배지), T17 | ToolService와 MiningService는 프로필 `Gear.*`를 읽는다 |
| `TutorialStep`, `TutorialProgress`, `TutorialRewardLeft` | TutorialService(T14) | T17, T16(입력 힌트) | 모든 단계를 마치면 `TutorialStep` = 단계 수 + 1 |
| `GuideKind`, `GuideTarget` | TutorialService(T14) | T16(GuideController) | `shop`·`none`이면 `Vector3.zero`. 값이 바뀔 때만, `GuideTarget`은 3스터드 이상 달라질 때만 쓴다 |
| `Setting_<Key>` 7개 | SettingsService(T14) | T17(SettingsController), `Client.Core.Sfx`, `TouchLayout`(`ButtonScale`만) | 다른 컨트롤러는 `UIState`로 읽는다(2.3의 5) |

#### (3) 리모트 (이름·검증기·속도 제한은 계획 4.1 그대로. 새 리모트는 없다)

| 리모트와 인자 | 처리·보내는 작업 | 상대 작업 | 확정한 것 |
|---|---|---|---|
| C2S `MineStart(nodeId)` | T12 | T15 | 정수 1~2147483647. 같은 노드면 킵얼라이브(멱등), 다른 노드면 세션 교체. 결과는 `MineState` |
| C2S `MineStop()` | T12 | T15 | 인자 없음(하나라도 보내면 `BadArgs`). T12가 `function(player) stopMining(player, 'Released') end`로 감싸 등록한다 |
| C2S `ShopBuy(kind, tier)` → `{ ok, code, tier?, coins? }` | T13 | T17 | `kind`는 정확히 `Pickaxe` 또는 `Bag`(대문자 시작. 상점 탭 id는 소문자 `pickaxe`·`bag`이라 T17이 바꿔 보낸다), `tier`는 1~64 정수. 응답이 없으면 `NetClient`가 3초 뒤 `ServerError`를 돌려준다 |
| C2S `Sell()` | T13 | T16 | 인자 없음. 결과는 `SellResult` |
| C2S `SettingsSet(key, value)` | T14 | T17 | `key`는 `Names.Setting` 7개, `value`는 그 키의 min~max 정수(검증기는 0~9만 본다) |
| S2C `MineState(state, nodeId, reason)` | T12 | T15 | `Mining`: `nodeId` = 그 노드, `reason` = 빈 문자열. 세션이 새로 시작되거나 노드가 바뀔 때만 보낸다(같은 노드 킵얼라이브에는 보내지 않는다). `Idle`: `nodeId` = 0(계획 4.1), `reason` = `Names.Reason`의 값 하나. `Released`·`Leaving`은 보내지 않는다. 같은 상태를 되풀이해 보내지 않는다 |
| S2C `MineHit(nodeId, damage, hpAfter, byUserId)` | T12 | T15 | UnreliableRemoteEvent. 노드 반경 `Config.Play.Mining.hitBroadcastRadius`(120) 안. 유실돼도 된다(HP 바의 원본은 노드 속성) |
| S2C `NodeBroken(nodeId, oreId, grade, oneShot, byUserId, position)` | T12 | T15 | 반경 120. `position` = 노드 경계 상자 중심, `byUserId` = 막타 친 사람. 보내는 곳은 MiningService 하나 |
| S2C `OreGained(oreId, count, bagKg, bagCapacity)` | T12 | T15('+1.0kg' 팝업), T16(광석 칩 비행) | 실제로 광석을 받은 본인에게만(W3-18). 두 작업이 따로 구독해도 된다 |
| S2C `SellResult(ok, code, total, lines)` | T13 | T16(SellReceipt, HudController) | 거절에도 항상 보낸다. code = `OK`, `Empty`, `TooFar`, `Busy`, `Unreachable`. `lines[i] = { ore, count, coins }`. 줄 정렬(가치 높은 순)은 클라이언트가 한다 |
| S2C `Notify('goal', 'toast.step_done', { n, id, i, total })` | T14 | T16(ToastController), T17(ObjectiveController) | **W3-10.** `n` = 지급한 코인(0 가능), `id` = 단계 id, `i` = 끝낸 단계 번호, `total` = 단계 수. 정상 완료(앞질러 만족한 단계의 연쇄 완료 포함)에만 보낸다 |
| S2C `Notify('info', 'goal.skip')` | T14 | T16 | 건너뛰기에는 이것만 보낸다. 표 전환으로 생기는 조용한 연쇄(catchup)에는 아무것도 보내지 않는다. `toast.soon_zone`은 서버가 보내지 않는다(T17이 띄운다) |

웨이브 3에서 `Notify`를 보내는 서비스는 TutorialService뿐이다. params와 `SellResult.lines`는 서버가 정한 문자열 키와 숫자뿐이다(T13-6).

#### (4) 컨트롤러의 공개 함수

| 이름과 모양 | 내놓는 작업 | 쓰는 작업 | 비고 |
|---|---|---|---|
| `MiningInput.isHeld(): boolean`, `changed: Signal(held)` | T15 | T16(ActionController) | |
| `MiningInput.setHeld(on, 'Touch')` | T15 | T16(ActionController만) | 터치 홀드를 넘기는 유일한 길 |
| `MiningInput.setSuppressed(reason, on)` | T15 | T17 ModalManager(`'Modal'`) | 이유가 하나라도 켜져 있으면 놓는다. `Init` 전에 불려도 값만 기억한다. 로딩 중 억제는 이 함수로 하지 않는다: `MiningInput`이 `PlayerGui.Loading.Enabled`를 직접 읽는다(W3-68) |
| `MiningController.state()`, `stateChanged: Signal(state)`, `currentNode(): number?` | T15 | T16(ActionController: 말풍선, 첫 스윙, Shop 모드 조건) | 상태 문자열은 `Idle`·`HoldNoTarget`·`Pending`·`Mining` 넷 |
| `TargetSelector.pick(ctx): number?`, `MiningFeedback.onSwing(nodeId)`·`playHit(...)`·`playBreak(...)`·`setBreakPitch(source, fn?)`, `DebrisPool.burst(position, count, color?)`, `NodeUi.isTooHeavy(nodeId): boolean` | T15 | T15 안, 뒤에 패키지 Z2·Z7·Z9 | 1주 차에 T16·T17은 부르지 않는다 |
| `ToastController.show(kind, key, params?)` | T16 | T15(`'info', 'mine.one_hit'`), T17(상점 결과, `'banner', 'toast.soon_zone'`) | `Notify`와 같은 큐. 그리는 규칙은 T16 절 |
| `ToastController.registerRenderer(kind, fn?)` | T16 | 패키지 Z2~Z5 | `fn(key, params) → GuiObject?`. nil을 돌려주면 기본 토스트. 1주 차 호출 0 |
| `HudController.setActionChip(source, text?, colorToken?, priority)` | T16 | 패키지 Z7 | 구현만 하고 1주 차 호출 0. `colorToken`은 `Theme.Colors` 키 |
| `GuideController.setOverride(source, kind?, target?, priority)` | T16 | 패키지 | 숫자가 클수록 먼저. `kind`가 nil이면 해제. 1주 차 호출 0 |
| `FxStepper.add(name, fn(dt))`, `remove(name)` | T16 | T16 안(거리 갱신), 패키지 | 30Hz 공용 루프. T15는 쓰지 않는다 |
| `ShopController.open(opts?)` | T17 | T16(HudController의 상점 버튼, ActionController의 가판 앞 탭), T17 안 | `opts = { tab?, highlight? }`, `tab`은 `'pickaxe'`·`'bag'`. 옵션이 없으면 현재 목표 단계의 guide 탭을 먼저 쓴다(W3-40) |
| `ModalManager.open(name)`, `close()` | T17 | T16(HudController의 설정 버튼: `open('Settings')`), T17 안 | `name`은 `'Shop'`·`'Settings'`(`UIState.modal` 값과 같다) |
| `ObjectiveController.registerSideResolver(id, fn?)`, `refreshSide()` | T17 | 뒤에 Z5a | 계획 4.4 그대로. 1주 차는 리졸버 점검 사례만 |
| `SettingsController` | T17 | — | 작업 사이에 쓰는 공개 함수가 없다. `open`을 만들지 않는다 |
| `UIScaler.compute`·`bind`·`current`, `TouchLayout.compute`·`apply` | T16 | T16 안 | T15·T17은 부르지 않는다(2.3의 7) |

`UIState` 필드와 쓰는 쪽은 2.3의 5에 있다.

#### (5) 기록과 QA (서버)

| 이름과 모양 | 부르는 작업 | 비고 |
|---|---|---|
| `Log.beat(player, kind, id)` | T14: `('goal', 단계 id)`, `('skip', 단계 id)`, `('catchup', 단계 id)`. T13: `('buy', 'pickaxe.<단계>')`, `('buy', 'bag.<단계>')` | **W3-19.** 서버 보고의 `step`, `Pickaxe2` 꼴은 쓰지 않는다. `TestLog.beat`를 따로 부르지 않는다(Log가 부른다. 둘 다 부르면 두 번 쌓인다) |
| `Log.trip(player, { secs, band, idle, kg, coins, pingMs, pick, bag, lv })` | T13 | 키는 정확히 이 아홉 개다(TestLog는 다른 키를 경고 없이 버린다). `band`는 `Entrance`·`Mid`·`Deep` 문자열, 나머지는 숫자. `TestLog.trip`을 따로 부르지 않는다 |
| `TestLog.count(player, 'stop_' .. 사유, 1)` | T12 | 사유는 `MineState`의 Idle 사유(키 상한 32 안) |
| `TestLog.event(player, 'firstSwing', { secs })` | T12 | 스폰에서 첫 스윙까지 초(G-04) |
| `TestLog.event(player, 'fullToSell', { secs })` | T13 | 가방이 가득 찬 시각부터 판매까지. 가득 찬 시각은 새 API 없이 SellService가 `onSample` 표본에서 `BagService.isFull`이 처음 true가 된 `Clock.now()`를 기억한다(W3-19) |
| `SessionMetrics.add(player, 'resets', 1)` | T11 | `Humanoid.Died`마다(캐릭터당 1회) |
| `SessionMetrics.add(player, 'nodesBroken', 1)`, `max(player, 'mineStreakMax', 초)` | T12 | `mineStreakMax`는 세션이 끝나는 모든 길(중지·사망·퇴장·종료)에서 `release` 전에 낸다(W3-15) |
| `SessionMetrics.add(player, 'trips', 1)`, `sample(player, 'trip', 초)`, `sample(player, 'sellGap', 초)` | T13 | `sellGap`은 둘째 판매부터 |
| QA `state(player, args)` 조각 | T11~T14 | 분담은 2.2의 11(W3-12) |

#### (6) 인스턴스와 화면

| 무엇 | 만드는 작업 | 쓰는 작업 | 비고 |
|---|---|---|---|
| `Workspace.Nodes`의 노드 Model(태그 `OreNode`, 속성 `NodeId`·`OreId`·`Grade`·`Zone`·`Band`·`Hp`·`MaxHp`·`Weight`·`Broken`) | T12(런타임에만) | T15 | 속성은 이 아홉 개뿐(+ Studio에서만 `SpawnKey`). `Hp`는 소수일 수 있다(예: 3.96). Edit에서는 만들지 않는다 |
| Tool `Pickaxe`(Backpack 또는 캐릭터 아래 1개) | T13(런타임) | T15(스윙의 `toolanim`, 장착 여부 보기) | 복제한 Tool의 이름을 `Pickaxe`로 바꾼다(허용 목록의 이름) |
| `Workspace.ClientFx`(Folder) | T15·T16(런타임, 먼저 쓰는 쪽) | T15, T16 | 2.3의 10 |
| PlayerGui 직속 `World_NodeHp`, `World_FloatText` | T15 | — | BillboardGui. 안에 이름이 `Scale`인 UIScale |
| PlayerGui 직속 `World_MerchantTag`, `World_SellReceipt`, `World_GuidePin` | T16 | — | 같다 |
| `Hud.Canvas.ActionButton`, `SideMenu`, `TouchHint`, `KeyHint`, `ObjectiveCard` | T06(있음) | 소유는 2.3의 9 | |
| `Workspace.Zone1.Secrets.<CacheId>`(상자 키트) | DZ | Z5a(웨이브 5) | 웨이브 3 안에서는 쓰는 작업이 없다. Z5a 전까지 보이기만 하고 열리지 않는다(W3-54) |
| `Workspace.Zone1.Plaza.Kiosk`의 `Barrier_Wall1`~`8`, `Barrier_Lid` | DZ(고치기) | — | 벽 윗면만 8.15 → 13.2. 판매 링·상인 자리·판매 거리 12는 그대로다. T13은 벽·뚜껑·지붕 모양에 기대지 않는다 |
| `StarterGui.Settings.Canvas.Panel.SizeLimit`의 최대 높이 | DZ(고치기) | T17(트리만 읽는다) | 413 → 415. T17은 치수를 코드에 쓰지 않는다 |

### 2.5 공유 파일과 소유

| 경로 | 고치는 쪽 | 비고 |
|---|---|---|
| `docs/plans/phase1-plan.md`, `phase1-tasks.json`, 이 문서, HANDOFF | PM만 | 계약 변경은 PM 승인 사항이다. 작업 에이전트는 고치지 않는다. PM이 고칠 곳은 7장 |
| `Shared.Names`, `Shared.Config`·`PlayData`, `Core.ConfigCheck`, `Server.Data.Sanitizer` | 아무도 고치지 않는다 | 동결. 새 이름·상수가 필요하면 `questionsForPM` |
| `Server.Tables.Play`(소스) | 아무도 고치지 않는다 | 값은 쓸 때마다 읽는다. 런타임에 칸을 바꾸는 것은 T12 QA `setRewardMode`뿐. `addXp` 상한은 여기 두지 않고 StatsService 안 상수로 둔다 |
| `Core.BootCheck`, `Server.Main`, `Services.PlayerService`·`DataService`, `Server.Security` 폴더, `Net.RemoteDefs`·`Remotes` | 아무도 고치지 않는다 | 훅은 서비스 틀로만 받는다. 핸들러는 `Remotes.on`으로만 붙인다. `PlayerService.shutdownPlayer`는 이미 `S.MiningService.stopMining`을 부른다 |
| `QA.QABootstrap`, `QA.Commands.Core`·`Data`·`Security` | 아무도 고치지 않는다 | 각 서버 작업은 `Commands.<Domain>` 하나만 더한다 |
| `Server.Core.Signal`(새 파일) | 만들지 않는다 | W3-04 |
| `Client.Main`, `Client.Core`의 `NetClient`·`UIState`·`Sfx`·`Platform` | 아무도 고치지 않는다 | `UIState`에 새 필드를 만들지 않는다. 로딩 판정은 `Loading.Enabled`로 한다 |
| `Shared.Strings`(엔진)와 `Core`·`Items` | 아무도 고치지 않는다 | 자식 다섯(`Mining`·`Hud`·`Shop`·`Objective`·`Settings`)은 2.3의 3대로 각자 만든다. 겹친 키 0의 마지막 확인은 완결성 점검이 한다(작업 중의 사본 점검은 남의 모듈이 덜 끝나 있을 수 있다) |
| `Shared.UI.Theme`·`IconKit`, StarterGui 트리 | 개발 작업은 읽기만 | 트리를 다시 만드는 것은 DZ의 `StarterGui.Settings`뿐 |
| `Shared.UI.UIScaler`·`TouchLayout` | T16만 | T15·T17은 부르지 않는다 |
| `Workspace.Nodes`(런타임) | T12의 NodeService만 | Edit에서는 만들지 않는다(저장본에 남으면 안 된다) |
| `Workspace.ClientFx`(런타임) | T15·T16 | Edit에서는 만들지 않는다 |
| `Workspace.Zone1.Plaza`·`TempPhase1`, `StarterGui.Settings` | DZ만(초반에 한 번 다시 만든다) | 2.1의 5 |
| design `build/99_validate.luau`, `build/README.md`, `build/30_plaza.luau`, `build/tools/kiosk_leak_check.luau`, `build/ui/50_settings.luau`, `build/ui/99_validate.luau`, `build/ui/ui_tree_dump.txt`, `build/ui/README.md`, `docs/ui-ux-spec.md`(5.9와 2.3 규칙 5), `docs/zone1-level-design.md`(2.3.2) | DZ 한 에이전트만 | `99_validate.luau`는 키오스크 기대값과 상자 검사를 같은 에이전트가 순서대로 고친다(서명은 마지막에 한 번). `build/README.md`는 마지막에 한 번 갱신한다. 클라이언트 작업은 덤프와 UI 스펙을 웨이브 시작 커밋 본으로 읽는다 |
| design `docs/zone1-level-design-z5.md`(부록 파일, 새 파일), `build/45_secrets.luau`(새 파일) | DZ | 상자 설명은 부록 파일에만 쓴다. PM이 웨이브 끝에 본문 6.3으로 합친다 |
| dev 레포의 문서(README, `docs/`) | 아무도 고치지 않는다 | `src/` 미러만 만든다 |
| security `requirements/client-allowlist.txt` | 웨이브 3 작업은 고치지 않는다 | 정보보안팀이 PM 검수 뒤 T19 대조 전에 한 번에 더한다(W3-63). `Secrets` 줄은 그대로 둔다(W3-54). 이미 있는 줄: `Workspace.Nodes.**`, `Workspace.ClientFx.**`, 캐릭터·Backpack의 `Pickaxe`, 새 모듈 24개 |
| security `requirements/rt57-patterns.md` | 웨이브 3 작업은 고치지 않는다 | v1.1 그대로 쓴다. v1.2는 웨이브 4 시작 전에 정보보안팀이 만든다(W3-62) |

### 2.6 스텁과 Edit 자체 점검 방식

**서버(T11~T14).**

- `ServerStorage.__SelfCheck_<ID>`에 내 서비스의 사본을 두고 그 사본을 require한다(그 모듈이 `script.Parent`로 찾는 형제도 같은 구조로 먼저 넣는다). `Init(가짜 S)`만 부르고 **`Start`는 부르지 않는다**(`Remotes.on`과 Heartbeat 연결이 편집 세션에 남는다).
- 가짜 `S`에는 2.4의 계약 함수만 넣는다(호출을 기록하는 표 몇 줄). 서비스가 아닌 모듈은 `_deps`로 가짜를 넣는다: 시계(가짜 `Clock`), `Remotes`(호출 이름·인자 기록기), `MovementGuard`·`Enforcement`·`SessionMetrics`·`TestLog`·`Log`(기록기), `PlayerService.getParts`.
- 가짜 플레이어는 `UserId`, `SetAttribute`(기록), `Character` 칸을 가진 표다. Edit의 실제 플레이어(편집 중인 CEO 계정)를 쓰지 않는다.
- 핸들러와 틱 함수는 직접 부른다. Heartbeat·`while` 루프는 돌리지 않고 한 틱 판정을 순수 함수로 뺀다.
- `IsStudio()` 가드는 값을 인자로 받는 순수 판정 함수로 나눠 비 Studio를 모사한다(`Debug` 거절, `SpawnKey`).
- 점검용 인스턴스·태그는 사본 폴더 아래에서 같은 호출 안에 만들고 지운다. Studio 안의 값(태그 개수, 템플릿)을 읽는 점검은 읽기 전용이다.

| 작업 | 필요한 남의 것 | 넣는 방법 |
|---|---|---|
| T11 | `SellService.multiplier`(T13), `DataService`(`getData`·`getMode`·`requestSave`), `MovementGuard`(`setWalkSpeed`·`teleport`·`verifyNow`·`lastGoodPosition`), `Enforcement.signal`, `SessionMetrics`, `Clock`, `PlayArea.zoneAt`, `MapRoots.get`, 구조 지점과 지면 광선 | 가짜 `S`에 `SellService = { multiplier = function() return 1 end }`(또는 넣지 않고 배율 1), `DataService`는 `ProfileTemplate.get()` 사본을 돌려주는 가짜. `_deps`에 기록기와 가짜 시계, `zoneAt`, 구조 지점 좌표 목록, 지면 판정 함수. 끼임 규칙은 숫자만 받는 순수 함수로 시험한다 |
| T12 | `BagService`(`canFit`·`isFull`·`addOre`·`getKg`·`getCapacityKg`), `StatsService`(`getStrLevel`·`getDamageMultiplier`), `ToolService.isPickaxeEquipped`, `TutorialService.notify`, `DataService.getData`, `MovementGuard.verifyNow`, `Remotes`(`fire`·`fireNear`), `Enforcement.signal`, `TestLog`·`SessionMetrics`, 서버에 있는 플레이어 목록 | 가짜 서비스 표. `BagService` 스텁은 반환값을 바꿀 수 있게 만들고 기본값은 닫힌 쪽(false)이다: `addOre = false`(HP와 세션이 그대로), `canFit = false`, `MostDamage` 수령자 가방 가득 → 막타 친 사람 사례를 돌린다. `isPickaxeEquipped`는 false(`NotEquipped` 거절)와 true 두 경우. 배율 스텁은 1과 NaN을 돌려 `computeDamage`가 유한하지 않은 값을 거르는지 본다. `verifyNow`는 true·false를 고르는 주입 함수. '지금 서버에 있는 사람'은 `_deps.isPresent(userId)`. 노드는 읽기 전용 `OreSpawn` 몇 개와 템플릿 사본을 `__SelfCheck_T12` 아래에 만들고 같은 호출 안에서 태그를 달았다 떼고 지운다(`Workspace.Nodes`를 만들지 않는다) |
| T13 | `BagService`(`takeAll`·`peek`·`valueOfCounts`·`valueOf`·`refresh`·`isFull`), `EconomyService`(`add`·`spend`·`getCoins`·`canAfford`), `MovementService`(`onSample`·`lastSample`·`refresh`), `StatsService`, `ZoneService`(`getMerchantPosition`·`getMarker`·`isUnlocked`), `TutorialService.notify`, `DataService`, `MovementGuard.verifyNow`, `Remotes`, `Enforcement.signal`, `Log`(`beat`·`trip`), `SessionMetrics`, `TestLog.event`, `Clock`, 곡괭이 템플릿 | 가짜 서비스 표와 직접 만든 가짜 Signal(`onSample`). `BagService` 스텁에는 `valueOfCounts`를 같은 식으로 넣는다. `EconomyService.add` 스텁은 `ok = true`와 `ok = false`를 둘 다 돌려 '실패하면 가방 그대로'를 본다. `getMerchantPosition` 스텁은 nil일 때 `TooFar`(닫힘). 표본에 `ok = false`를 섞어 band·idle이 무시하는지 본다. `Log._sink`로 줄을 모으고 TestLog 사본의 `trip`에 넣어 아홉 키가 남는지 본다. Tool은 템플릿 복제 결과(이름 `Pickaxe`, 부품 13개)까지만 Edit에서 보고, 진짜 플레이어에게 `Humanoid:EquipTool`을 부르지 않는다 |
| T14 | `EconomyService.add`, `ZoneService`(`getMerchantPosition`·`getPortalPosition`·`getMarker`), `NodeService`(`findNearest`·`onBroken`), `DataService.requestSave`, `Remotes.fire`(Notify 기록), `Log.beat`, `Enforcement.signal`, `Clock` | 가짜 서비스 표(`findNearest`는 주어진 위치 목록에서 가장 가까운 것을 고르는 스텁, `onBroken`은 직접 발화하는 Signal). 가짜 프로필(`ProfileTemplate.get()` 사본)과 9단계(`Config.Play.Objectives`), **점검 코드 안에만 두는 가짜 14단계 표**로 목표 평가·표 전환·건너뛰기·안내 선택을 순수 함수로 돌린다. `add` 스텁이 `ok = false`일 때 `Rewarded`·`RewardedCoins`가 원래 값으로 돌아오는지 본다. 설정은 가짜 `Enforcement` 기록기로 '저장 0 + 신호 1'을 센다 |

**클라이언트(T15~T17).**

- LocalScript는 Edit에서 돌지 않는다. 컨트롤러 모듈의 순수 함수와 상태기계를 직접 부른다(예: `_step(dt)`와 가짜 시계). **`Init`·`Start`를 부르지 않는다.**
- 컨트롤러는 이음매 `Module._deps = { net, playerGui, player, peers, fxRoot, sfx, now }`(필요한 것만)를 받게 짠다.
- 점검은 `ServerStorage.__SelfCheck_<ID>` 아래에 `Names`, `Config`(자식 포함), `Strings`(`Core`·`Items`·내 문구 모듈 포함), `UIState`, `Platform`, `Sfx`, `NetClient`, `Theme`, `IconKit`, `Format`, 내 모듈을 같은 구조로 Clone해 그 사본을 require한다. 원본을 그대로 require하면 `UIState` 값, `Strings._forceLang`, `Sfx` 등록이 같은 시각에 도는 다른 두 작업의 점검과 섞인다.
- 하지 않는 것: ① 실제 `Sfx.play`(SoundService에 `SmtSfx` 폴더와 Sound가 생겨 저장본에 남는다. 가짜 `{ register, play }`를 넣는다) ② `Workspace.ClientFx` 만들기(`_deps.fxRoot`로 사본 폴더 아래 폴더를 넣는다) ③ `Players.LocalPlayer`·Player 인스턴스 사용(`{ GetAttribute, SetAttribute, GetAttributeChangedSignal, Character }` 가짜 표를 쓴다) ④ 실제 PlayerGui 사용(StarterGui의 ScreenGui를 사본 폴더로 Clone해 `playerGui`로 넣는다. DZ가 다시 만드는 `Settings`는 한 점검 안에서 한 번만 읽어 Clone한다).
- 남의 컨트롤러가 아직 없으면 `peers`에 기록용 스텁을 넣고, 실제 연결은 보고에 'T18 확인'으로 적는다.
- 끝에는 사본 폴더를 지우고 Workspace·SoundService·StarterGui의 직계 자식이 시작 때와 같다고 확인해 적는다.

| 작업 | 필요한 남의 것 | 넣는 방법 |
|---|---|---|
| T15 | `ToastController.show`(T16), `NetClient`·`Sfx`·`UIState`, `ActionButton.Ring`·`HudFx.ScreenFlash`, 플레이어·캐릭터·Tool, `setHeld`를 부르는 쪽(T16) | `peers.ToastController = { show = 기록 }`. `net = { fire = 기록, invoke = 기록, on = 핸들러 저장 }`, `sfx = { register = true 반환, play = 기록 }`. StarterGui의 `Hud`·`HudFx` 사본을 `playerGui`로. 플레이어·Humanoid·Pickaxe Tool은 가짜 표. `setHeld`는 가짜 호출자가 부른다. 방향 돌리기는 `stepYaw` 순수 함수로, 조준은 가짜 노드 표로 시험한다. `UIScaler`는 부르지 않으므로 스텁이 필요 없다 |
| T16 | `MiningInput`(`setHeld`·`isHeld`·`changed`), `MiningController`(`state`·`stateChanged`)(T15), `ShopController.open`·`ModalManager.open`·`UIState.modal` 쓰기(T17), 점프 버튼, 해상도, 서버 속성 | `peers.MiningInput = { setHeld = 기록, isHeld = 변수, changed = Lua 시그널 }`, `peers.MiningController = { state = 변수, stateChanged = Lua 시그널 }`, `peers.ShopController = { open = 기록 }`, `peers.ModalManager = { open = 기록 }`. `UIState` 사본의 `modal`은 점검 코드가 직접 set한다. `TouchLayout.compute`는 `jump`에 `{ pos, size }` 또는 nil, 버튼 배율 1.0·1.2를 넣어 순수 함수로 시험한다(실제 점프 버튼 추적은 T18). `UIScaler.compute`는 뷰포트 숫자를 인자로 받는다. 서버 속성은 가짜 플레이어 표로 흉내 낸다 |
| T17 | `MiningInput.setSuppressed`(T15), `ToastController.show`(T16), `NetClient.invoke`·`fire`, 곡괭이 Tool 템플릿, `BootCheck.objectiveRow`, 14단계 표 | `peers.MiningInput = { setSuppressed = 기록(이유, 켬·끔) }`로 모달 열림과 오류 중 닫힘 때 해제가 불리는지 본다. `peers.ToastController = { show = 기록 }`. 가짜 `invoke`가 nil·표 아님·시간 초과를 돌려 `ServerError` 처리를 본다. 상점 Fit은 캔버스 dp 750×333·693×351·680×320 세 입력의 순수 함수로. `Pickaxe_01`·`02`는 실제 Tool을 읽어 Model 복제 함수만 시험한다(결과 Model 안에 Tool 클래스 0). 3단계는 Tool이 없는 Soon 폴백 사례. `BootCheck.objectiveRow(Config, Strings 사본, Strings 사본 컨테이너)`를 직접 불러 pass를 보인다. 14단계는 점검 코드 안의 가짜 표로 한다 |
| DZ | 없음 | 스텁이 필요 없다. 조각을 `ServerStorage.__Stage_DZ`에 올려 돌리고 검수가 다시 돌릴 수 있게 남긴다 |

## 3. 작업별

절마다 (가) 더하거나 고치는 지시, (나) 정보보안 조건, (다) Edit 자체 점검에 더할 사례, (라) 위험한 곳과 검수가 볼 것, (마) T18로 넘길 확인 순서다. 브리프(부록 A)와 승인 기준이 일의 정의이고, 여기 적힌 것이 그것을 고치거나 더한다.

### T11 경제·가방·이동·스탯 서비스

- 만드는 것: `EconomyService`(30), `StatsService`(35), `BagService`(40), `MovementService`(50), `QA.Commands.Economy`.
- 내놓는 것: 2.4 (1)의 Economy·Bag·Movement·Stats 줄, 속성 `Coins`·`BagKg`·`BagCapacity`·`BagValue`·`BagFull`·`StrLv`·`SpdLv`, QA `state`의 `coins`·`bag`·`pickaxeTier`·`bagTier`·`zoneMax`.
- 쓰는 것: `S.SellService.multiplier`(T13, 없으면 1), `S.TutorialService.notify`(T14, QA `grantCoins`에서만, 없으면 건너뜀). 그 밖은 웨이브 1·2의 것이다(`DataService`, `MovementGuard`, `PlayArea`, `MapRoots`, `Clock`, `SessionMetrics`, `Enforcement`).
- 프로필 쓰기 소유: `Coins`·`LifetimeCoins`·`Zones.TeaserPeak` = EconomyService, `Bag.Ore`·`Stats.BagFulls` = BagService, `StatXp` = StatsService, `Stats.Deaths` = MovementService.

**(가) 더하거나 고치는 지시**

1. **Config 읽는 법.** `Config.ById.Ore[id]`의 `hp`·`weight`·`value`에는 등급 배율이 이미 들어 있다(석탄 `hp` 28 = 8 × 3.5, `weight` 1.2, `value` 3. 구리 80·1.5·8). `OreGrades`의 배율을 다시 곱하지 않는다. `Config.Formulas.walkSpeed`의 인자 순서는 (스피드 Lv, 근력 Lv, 적재 kg, 용량 kg)이다. 데미지 배율은 `Formulas.strDamageMultiplier(Lv)` = 1 + 0.01 × Lv다.
2. **EconomyService.**
   - 반환 code는 2.4 (1) 그대로다: `OK`, `NoCoins`, `BadArgs`, `NotLoaded`, `Denied`.
   - `add`(`spend`도 같다): `amount`가 유한한 양의 정수가 아니거나 `source`(`spend`는 `sink`)가 4.4의 문자열이 아니면 아무것도 바꾸지 않고 `{ ok = false, code = 'BadArgs' }`와 `ECON_INVARIANT` 1건. `spend`는 잔액이 모자라면 `NoCoins`다(신호 없음).
   - `add`의 상한: 합이 `Tables.Play.Economy.maxCoins`를 넘으면 `maxCoins`로 자르고 `code = 'OK'`, `Log.warn`만 남긴다(`ECON_INVARIANT`가 아니다, W3-21). 쓰기 직후 값이 유한한 정수이고 0~`maxCoins`가 아니면 쓰기 전 값으로 되돌리고 `ECON_INVARIANT`를 낸다.
   - `add`의 같은 TX에서 `Zones.TeaserPeak = max(TeaserPeak, Coins)`를 쓴다. `LifetimeCoins`는 `source`가 `Debug`가 아닌 `add`가 성공했을 때만, 실제로 더한 양만큼 같은 TX에서 올린다(W3-21). `spend`는 `LifetimeCoins`·`TeaserPeak`를 건드리지 않는다.
   - `Debug` 출처·싱크: 서비스 첫머리에서 `RunService:IsStudio()`가 거짓이면 아무것도 바꾸지 않고 `{ ok = false, code = 'Denied' }`(`ECON_INVARIANT` 없음). 판정은 값을 인자로 받는 순수 함수(예: `_studioGate(isStudio)`)로 나눠 비 Studio를 모사한다. `Denied`는 서버 안 문자열로만 쓴다(`Names` 수정 없음). 글자 `grantCoins`는 `QA/` 밖에 쓰지 않는다.
   - 잔액은 `profile.Data.Coins`에서 읽는다. 속성 `Coins`는 값이 바뀔 때만 쓴다. 검사 → 쓰기는 TX 블록 하나다.
3. **BagService.**
   - `Bag.Ore`(개수)만 저장한다. kg·가치는 저장하지 않는다. kg는 `Bag.Ore` 개수 × `ore.weight`를 매번 새로 더해 소수 둘째 자리(`Config.Play.Bag.kgDecimals`)로 반올림한다. 용량은 `Config.Formulas.effectiveBagCapacity(Config.Bags[BagTier].capacityKg, 보너스 합, false)`를 소수 첫째 자리로 한다.
   - 비교에는 `Config.Play.Bag.epsilon`(1e-6)을 둔다: `canFit(kg)` = 남은 용량 ≥ kg − epsilon, `BagFull` = 남은 용량 < (존 1에서 가장 가벼운 광석의 무게. Config에서 읽는다. 지금 값 1.0) − epsilon. `canFit`과 `addOre`는 같은 함수로 판정한다.
   - 예: 천 가방 13kg에 석탄 10개(12.0kg)면 `BagFull`이 아니다. 석탄(1.2)은 못 담고(`TooHeavy`) 돌(1.0)은 담긴다. 돌 10개 = 10.0kg = 10코인이고 용량 10이면 `BagFull`이다.
   - `Stats.BagFulls`는 `BagFull`이 거짓 → 참으로 바뀔 때 같은 계산 함수 안에서 +1 한다. **접속 때의 첫 계산은 기준값만 정하고 올리지 않는다**(로그인마다 늘지 않게).
   - 용량 정리: `registerCapacityBonus` 훅 결과가 유한하지 않거나 음수면 0으로 본다(훅 오류는 `pcall` + `Log.error`). 훅을 합친 최종 용량은 `max(1, 유한한 수)`로 정리한다(NaN·inf·음수·0 → 1 이상). `kg > capacity`여도 광석을 지우지 않고 가득으로 보며 판매는 된다. `valueOf`·`getKg`·`BagValue`에 NaN이 나오지 않는다.
   - `addOre`는 전부 또는 아무것도(TX 표시). `takeAll`은 `Bag.Ore`를 비우고 속성을 갱신하고 `MovementService.refresh`를 부른다. 속성 `BagKg`·`BagCapacity`·`BagValue`·`BagFull`은 바뀔 때만 쓴다.
   - 가방이 가득 찬 시각을 알리는 새 API를 만들지 않는다(T13이 1초 표본에서 `isFull`을 읽는다, W3-19).
4. **`valueOfCounts`(W3-13).** `BagService.valueOfCounts(counts, multiplier): (total, lines)`를 만든다. 모양은 2.4 (1)이다. `valueOf(player)`는 이 함수에 지금 가방과 배율을 넣은 `total`이고 속성 `BagValue`의 값이다. 배율은 `S.SellService`가 있으면 `S.SellService.multiplier(player)`, 없거나 오류면 1이다. 판매 합계와 줄도 T13이 이 함수로 만든다(식을 두 곳에 쓰지 않는다).
5. **MovementService: 걷기 속도.** `refresh(player)`는 `expected = Config.Formulas.walkSpeed(...)`를 구해 값이 바뀔 때만 `MovementGuard.setWalkSpeed`를 부른다. 입력은 프로필(`Bag.Ore`, `Gear.BagTier`, `StatXp`)과 Config 공식뿐이다. 캐릭터가 아직 없으면 기대 속도만 저장하고 `OnCharacterReady`에서 적용한다(`OnCharacterReady`마다 한 번 부른다). `refresh`는 자기 `OnPlayerReady` 전에 불려도 오류 없이 끝난다. `.WalkSpeed =`, `PivotTo`, `.CFrame =`, `:MoveTo(`, `SetPrimaryPartCFrame`, `.JumpHeight =`, `.JumpPower =`는 쓰지 않는다.
6. **MovementService: 1초 표본.** `Start`는 양보하지 않고 `task.spawn` 루프를 띄운다. 루프는 `task.wait(1)`마다 준비되고 살아 있는 플레이어를 돌며 (player, HRP 위치, `Clock.now()`, `MovementGuard.verifyNow(player, true)`)를 `onSample`로 내보내고 `lastSample`에 저장한다. HRP는 서버가 읽은 값(`PlayerService.getParts`)이다. 죽었거나 HRP가 없으면 표본을 만들지 않는다. 플레이어마다 `pcall`이라 한 사람의 오류가 다른 사람의 표본을 막지 않는다. 종료 중이면 멈춘다. 이 루프는 신호를 만들지 않는다. 한 표본의 계산은 순수 함수로 뺀다.
7. **MovementService: 사망 지점 부활(W3-16).**
   - `OnCharacterReady`에서 `humanoid.Died`를 연결한다(캐릭터마다 1회만 처리). 그 순간에 `MovementGuard.lastGoodPosition(player)`와 `Clock.now()`를 읽어 보관하고(다음 캐릭터 생성이 MovementGuard의 기준점을 지운다), `Stats.Deaths += 1`, `SessionMetrics.add(player, 'resets', 1)`을 한다. `Died`와 `CharacterRemoving`에서 두 번 세지 않는다.
   - 다음 `OnCharacterReady`에서 `Tables.Play.Respawn.mode == 'DeathPoint'`이고 사망 기록이 있으면 목적지 = 사망 지점 + (0, 3, 0)이다. **`PlayArea.zoneAt(목적지) == PlayArea.zoneAt(사망 지점)`만 본다**(다르거나 nil이면 스폰). 맞으면 `MovementService.teleport`로 옮긴다. **지면 광선은 걸지 않는다**: 사망 지점은 HRP 높이(지면 + 3.1)라 같은 광선이 지면 0.1 위에서 끝나 늘 실패한다.
   - **스폰 폴백은 검증도 텔레포트도 하지 않는다.** 엔진이 SpawnLocation에 이미 놓았다(SpawnLocation 위의 광선은 첫 맞음이 `ZoneArrival` 태그라 늘 실패한다).
   - 부활 텔레포트에 `pending = true`를 쓰지 않는다.
   - 직전 사망 지점·시각은 플레이어별로 두고 퇴장 때 지운다(메모리 값이다. 프로필에 쓰지 않는다).
8. **MovementService: 끼임 규칙.** 직전 사망 지점에서 수평 `stuckRadius`(5) 안이고 `stuckWindowSeconds`(60) 안의 두 번째 사망이면, `ServerStorage.ZoneData.Zone<n>.Rescue`를 부팅 때 읽어 둔 서버 표 가운데 사망 지점에서 수평 `stuckSearchRadius`(30) 안 가장 가까운 하나만 후보로 본다. 후보는 셋을 모두 통과해야 쓴다: ① `PlayArea.zoneAt(후보 + (0, 3, 0))`이 사망 지점의 존과 같다 ② 지면 광선: 후보 위 3스터드에서 아래로 6스터드, `RaycastParams`의 대상은 `Core.MapRoots.get()`뿐, 처음 맞은 파트에 태그 `Names.Tag.Ground` ③ `MovementService.teleport`로 옮긴다(후보 + (0, 3, 0)). 후보가 없거나 하나라도 어긋나면 아무것도 하지 않는다(= 스폰). 지면 판정에 `FloorMaterial`·Humanoid 상태를 쓰지 않는다. 광선 상수(위 3, 아래 6)와 부활 높이(+3)는 서비스 안 지역 상수로 둔다(주석에 계획 3장 규칙 5). 판정은 순수 함수(입력: 사망 기록, 지금, 후보와 검증 결과)로 뺀다. 참고: Studio의 구조 지점 44개는 모두 광선을 통과하고 PlayArea 안이다(읽기 전용으로 확인할 수 있다).
9. **부활 대기 시간(W3-16).** `MovementService.Start`가 `Players.RespawnTime = 3`을 `pcall`로 한 번 쓴다(지역 상수 `RESPAWN_SECONDS = 3`, 주석에 G-12). 감사 보고의 'T11은 건드리지 않는다'는 쓰지 않는다. 실측 초는 T18이 적는다.
10. **StatsService(W3-21).** `addXp(player, stat, amount, source)`: 모듈 안 상수 `MAX_XP_PER_CALL = 100`(주석: 2주 차 기구 XP에서 다시 정한다). `amount`가 상한을 넘거나 음수·NaN이거나 `stat`이 `Str`·`Spd`가 아니면 **호출을 무시하고 로그 1줄**을 남긴다(자르지 않는다). 레벨은 `Config.Formulas.levelFromTotalXp(StatXp)`로 구한다(XP 0 = Lv 1. 참고: Lv 2 = 20XP, Lv 3 = 42.4XP). 레벨이 바뀌면 속성 `StrLv`·`SpdLv`를 쓰고 `onLevelChanged`를 발화하고 `MovementService.refresh`를 부른다(셋 다 TX END 뒤). `getDamageMultiplier`는 유한하고 1 이상이다.
11. **QA `Commands.Economy`.** 명령 4개와 `state`.
    - `grantCoins(amount)`: `EconomyService.add(…, 'Debug')`로만 넣는다. 넣은 뒤 `S.TutorialService`가 있으면 `notify(player, 'coins')`를 부른다(8장 10번).
    - `fillBag(oreId?, fraction?)`: `oreId`는 Config 광석 id일 때만, `fraction`은 0~1일 때만 받는다. `clearBag`.
    - `setCapacity(kg)`: `BagService.registerCapacityBonus('QA', fn)`으로만 용량을 바꾼다(BagService 내부 표를 QA에서 직접 쓰지 않는다). `fn`은 비율을 돌려준다. QA는 받은 값(0·음수·NaN·inf 포함)을 거르지 않고 그대로 이 경로에 넣어 위 3의 용량 정리를 거치게 한다(RT-100. 8장 12번).
    - 넷 다 `DataService.getMode()`가 `Mock`·`Dev`일 때만 동작하고 아니면 `{ ok = false, code = 'Denied' }`다.
    - `state(player)` = `coins`, `bag = { kg, capacity, items }`, `pickaxeTier`, `bagTier`, `zoneMax`. 프로필(`DataService.getData`)에서 읽는다(속성이 아니다. W3-12).
12. **속성 발행 순서.** Order 30·35·40이 50보다 먼저 돈다. BagService·StatsService의 `OnPlayerReady`가 `MovementService.refresh`를 부를 때 MovementService는 아직 그 플레이어를 모를 수 있다(위 5대로 오류 없이 기대 속도만 저장).

**(나) 정보보안 조건**: 공통-1~6, T11-1~T11-12. 아래는 PM 결정으로 읽는다.

| 조건 | 이렇게 읽는다 |
|---|---|
| T11-1 | `LifetimeCoins`는 `Debug`가 아닌 `add`가 성공했을 때만 올린다(W3-21). 나머지는 같다 |
| T11-8 | '하나라도 어긋나면 `PlayArea.spawnPoint()`'는 '아무것도 하지 않는다'로 읽는다(스폰 폴백은 검증도 텔레포트도 없다). 지면 광선은 구조 지점 후보에만 건다(W3-16) |
| T11-10 | '호출당 상한(서버 표)으로 자른다'는 '모듈 상수 `MAX_XP_PER_CALL = 100`, 넘으면 호출을 무시'로 읽는다(W3-21) |
| T11-12 | `state` 분담은 W3-12와 같다 |

**(다) Edit 자체 점검에 더할 사례**

- 이동 속도 골든 값(Lv 1/1, 용량 10): 빈 16.2772(16.28), 5kg 12.2877(12.29), 가득 8.2982(8.30), ±5%. 시작값은 Lv가 둘 다 1이라 인자 순서를 바꿔도 통과하니 (스피드 5, 근력 1) 같은 비대칭 사례를 넣는다.
- 돌 10개 = 10.0kg = `BagValue` 10, 13kg + 석탄 10개의 경계(가득 아님, 석탄 못 담음, 돌 담김), 접속 첫 계산에서 `BagFulls`가 늘지 않음.
- 코인: `BadArgs`(소수·음수·NaN·∞·0·모르는 source), `maxCoins`에서 자르고 `ECON_INVARIANT` 0건, `TeaserPeak` 단조 증가, `LifetimeCoins`(Sell은 오르고 Debug는 안 오름, spend는 그대로), 비 Studio 모사에서 `Denied`.
- `valueOfCounts`: 배율 1과 1이 아닌 값(예: 1.5)에서 `total`이 내림 정수, 줄 모양 `{ ore, count, coins }`, 빈 표는 0과 빈 줄. `SellService`가 없을 때·오류일 때 배율 1.
- 용량 정리: 훅이 NaN·inf·음수를 돌려줄 때 0으로 보고 용량이 1 이상·유한, 훅 오류가 격리됨.
- 끼임 규칙 5사례: 첫 사망 → 사망 지점 / 60초 안 같은 자리 → 구조 지점 / 60초 뒤 → 사망 지점 / 목적지가 PlayArea 밖(존이 다르거나 nil) → 스폰 / 절벽 위이거나 광선 실패 → 스폰. 시계는 주입한다.
- `refresh`가 캐릭터 없이 불려도 오류 없음, `addXp` 상한 초과·음수·모르는 stat 무시, `state` 조각의 칸 이름.
- 훅 함수 본문에 `task.wait`·`WaitForChild`·`:Wait(` 없음(정적 확인).

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① 부활·끼임 규칙(직전 사망 기록, 후보 검증, MovementGuard 기준점과의 맞물림) ② 서비스 사이 속성 발행 순서와 `refresh` 연쇄 ③ Economy·Bag의 TX 경계와 `Debug` 가드.
- 검수: TX 표시와 양보 없음, 속성은 바뀔 때만, `.WalkSpeed =`·`PivotTo`·`.CFrame =` 0건, `Debug` 거절(비 Studio 모사), `BagValue` = `valueOf`, 골든 값 셋과 비대칭 사례, 끼임 5사례, `valueOfCounts`, `state` 조각, 프로필 경로 쓰기 소유, 훅 안 양보 0, `Players.RespawnTime` 쓰기가 `pcall` 안 한 줄뿐인지.

**(마) T18로 넘길 확인**

- 접속 때 속성이 `DataLoaded` 전에 모두 나온다(`Coins` 0, `BagKg` 0, `BagCapacity` 10, `BagFull` false, `StrLv`·`SpdLv` 1).
- G-10: 실제 WalkSpeed가 빈 16.28·절반 12.29·가득 8.30(±5%)이고 판매 직후 원래 속도로 돌아온다. QA로 `StatXp`를 바꾼 비대칭 Lv에서도 맞다.
- G-07: 10번째 돌에서 `BagFull`과 `Stats.BagFulls` 1(접속 때는 늘지 않는다).
- G-12: `killPlayer` 두 번(길 근처 1번, 구역 경계·절벽 근처 1번). 첫 사망은 사망 직전 `lastGood`에서 5스터드 안 부활, 60초 안 같은 자리 두 번째는 반경 30 안 구조 지점(상인 근처가 아님), 후보 없음·검증 실패는 스폰. `advanceTime(61)`로 60초 뒤 사례. 부활 뒤 가방 유지, `MOVE_*` 0, 부활 대기 초 실측(기대 3).
- 부활 뒤 스트리밍 일시정지가 `SKIP_TELEPORT` 1.5초를 넘기면 그때의 `MOVE_*` 후보를 적고 `pending = true`가 필요한지 PM과 정한다(G-20).
- `onSample`의 `verifyNow`가 올리는 `MOVE_DEFERRED` 숫자를 적는다(`MOVE_REACH` ≤ 2. 보안 XT-04, 받아들인 위험).
- `Debug` 출처의 비 Studio 거절은 Studio에서 못 만든다: Edit 사례를 인용하고 T20에서 라이브 게시본으로 다시 본다.

### T12 존·노드·채광 서버

- 만드는 것: `ZoneService`(45), `NodeService`(65), `MiningService`(70), `QA.Commands.Mining`. 런타임에 `Workspace.Nodes`.
- 내놓는 것: 2.4 (1)의 Zone·Node·Mining 줄, 속성 `MaxZone`·`OneHitCount`, 리모트 `MineStart`·`MineStop` 처리와 `MineState`·`MineHit`·`NodeBroken`·`OreGained` 보내기, QA `state`의 `mining`·`nodes`·`nodeStats`·`cfg.swing`·`cfg.damage`·`cfg.mineRange`.
- 쓰는 것: `S.BagService`(`canFit`·`isFull`·`addOre`), `S.StatsService.getStrLevel`, `S.ToolService.isPickaxeEquipped`, `S.TutorialService.notify(player, 'mine')`(없으면 건너뜀), `S.DataService`, `MovementGuard.verifyNow`, `PlayArea.setUnlockResolver`, `Net.Remotes`.
- 프로필 쓰기 소유: `Zones.MaxUnlocked`(ZoneService), `Stats.TotalOres`·`OreCounts`·`NodesBroken`·`OneHits`·`Swings`(MiningService).

**(가) 더하거나 고치는 지시**

1. **ZoneService: 해금 판정(W3-14).** `Start`에서 `PlayArea.setUnlockResolver(fn)`을 넣는다. `fn`은 오류를 던지지 않고, 프로필이 없어도 `zone ≤ 1`이면 true, 2 이상은 프로필 `Zones.MaxUnlocked ≥ zone`일 때만 true다. `getData`가 nil(종료 중 포함)이어도 같다. 이유: MovementGuard가 0.25초마다 이 판정을 부르고 거짓이면 4표본 뒤 `MOVE_ZONE`과 되돌림이라, 로딩이 5초를 넘는 접속에서 점수가 쌓인다. 속성 `MaxZone`은 쓰기만 하고 판정에 읽지 않는다.
2. **ZoneService: 위치 표.** `Start`(양보 없음)에서 한 번 읽어 값(Vector3)으로 복사해 두고 그 뒤 모델을 다시 읽지 않는다. 상인: 태그 `Merchant` 모델의 `GetPivot().Position`을 그 모델의 속성 `Zone`별로. 표가 비면 `getMerchantPosition`은 nil이다. 포탈: 태그 `Portal` 모델의 같은 방식(키는 그 모델의 속성 `Zone`. 포탈 2는 2). 마커: `ServerStorage.ZoneData.Zone<zone>.Markers`에서 태그 `ServerNames.Tag.GuideMarker`이고 속성 `ServerNames.Attr.Key`가 같은 파트의 `Position`. 인자의 뜻과 Studio 값은 2.4 (1)이다.
3. **NodeService.Start는 양보하지 않는다.** `Workspace.Nodes`를 만들고(이미 있으면 자식을 모두 지운다) 192개 스폰은 `task.spawn` 루프에서 `Tables.Play.Nodes.spawnBatch`(20)개마다 `task.wait()`로 나눈다. 준비 플래그를 두고, 그 전의 `findNearest`·`getNode`는 있는 것만 본다.
4. **스폰.** 태그 `OreSpawn` 파트마다 `Config.DepthBands[Band].gradeSharesBp`(만분율, 합 10000)로 등급을 굴린다(스폰에 `Grade` 속성이 있으면 강제). 등급 번호 = `Config.OreGrades[].index`, 광석 = `Config.Zones[Zone].oreIds[등급 번호]`(존 1: Stone·Coal·Copper), 모델 = `ServerStorage.Assets.Ores['Ore_' .. 광석 .. '_V' .. Variant]:Clone()`, `PivotTo(스폰.CFrame)`(스폰 Y 0.52 = 흙 원판 윗면, 피벗 = 템플릿 바닥 중심). 속성 9개는 `Names.Attr`로 쓴다: `NodeId`, `OreId`, `Grade`, `Zone`, `Band`, `Hp` = `MaxHp` = `Config.ById.Ore[OreId].hp`(배율을 다시 곱하지 않는다), `Weight` = `ore.weight`, `Broken = false`. 태그 `Names.Tag.OreNode`. 모든 파트 `Anchored = true`, `SetNetworkOwner` 0건. 서버 전용 값(`respawnAt`, `contributions`, `deferredBy`, 슬롯 키, 기여 비율)을 속성·이름·StringValue로 복제하지 않는다. 난수는 `Random.new()`(시드 없음) 또는 `math.random`이고 노드 ID·슬롯 키·시각으로 시드하지 않는다. `PivotTo`·`.CFrame =`는 노드 모델에만 쓴다(이 파일만 스캐너 허용처다).
5. **`SpawnKey`.** `RunService:IsStudio()`일 때만 쓴다. 속성 이름은 NodeService 안 지역 상수다(`Names`에 넣지 않는다). 판정은 값을 인자로 받는 순수 함수로 나눠 비 Studio를 모사한다.
6. **거리 계산.** `NodeRecord.cframe`(경계 상자 중심)과 `halfSize`는 스폰 때 `Model:GetBoundingBox()`로 한 번 계산해 캐시한다. 템플릿 속성 `Width`·`HalfHeight`는 실제 상자보다 작아 판정에 쓰지 않는다(돌 V1: 속성 2.8 × 2.1, 상자 3.62 × 2.40 × 3.31). `distanceTo`는 2.4 (1)의 식이다. 플레이어 쪽 기준점은 서버가 읽은 `HumanoidRootPart.Position`이다(캐릭터의 `GetBoundingBox`·`Head`·`PrimaryPart`를 쓰지 않는다). 타격마다 `GetBoundingBox`를 부르지 않는다.
7. **ID.** `NodeId`는 1부터 늘기만 하고 재사용하지 않는다. 다음 값이 2147483647을 넘게 되면 새 노드를 만들지 않고 `Log.error`를 한 번 남긴다.
8. **파괴 뒤와 리스폰.** 깨지면 `Broken = true`로 `brokenLinger`(0.35초) 남긴 뒤 지운다. `respawnAt` = 깨진 시각(`Clock.now()`) + `Config.OreGrades[등급].respawnSeconds`(15 / 30 / 60. 깨진 순간부터 센다. 0.35초는 그 안에 들어 있다). 새 노드는 등급을 다시 굴리고 새 `NodeId`를 받는다. 자리 점유 연기: 스폰에서 수평 `respawnBlockRadius`(3) 안에 플레이어 HRP가 있으면 `respawnRetry`(1초)씩 미루되 슬롯당 총 `respawnMaxDefer`(10초)까지, 직전에 미룬 플레이어(`deferredBy`)와 같은 사람은 연속으로 못 미룬다. 리스폰은 단일 루프(`respawnTick`)이고 노드마다 스레드를 만들지 않는다.
9. **통계(W3-15).** 계정별 기록은 uid 키 표로 서버가 살아 있는 동안 두고 **퇴장에서 지우지 않는다**(`TestLog.capture`가 퇴장 훅 뒤 `release` 안에서 읽는다). 최대 200개, 넘으면 가장 오래된 것부터 버린다. `stats(uid)`·`stats(player)`·`stats()`(전체 표) 세 모양을 받고 기록 없는 uid는 nil이다. 필드 정의(모두 숫자):
   - `breaks` = 막타로 깬 노드 수.
   - `lastHitRatio` = `breaks` ÷ (그 계정이 한 번이라도 피해를 준 노드 수).
   - `damageShare` = 피해를 준 노드마다 (그 계정 피해 ÷ 그 노드 `maxHp`)의 평균.
   - `lowHpHits` = 남이 이미 깎은 노드에 처음 친 타격 가운데 그 노드의 남은 HP ≤ 한 방 데미지인 횟수.
   - `nodeWait` = 입구(`Band == 'Entrance'`) 노드를 깬 뒤 다음 `MineStart` 수락까지 초(가방이 가득이 아닐 때만)의 `{ n, median, p90 }`.
10. **`MineStart` 처리 순서(조건 T12-1).** RemoteGuard 다음에 이 순서로만 본다. 모든 단계가 양보 없이 끝나고 프로필 쓰기는 없다.

    | 순서 | 검사 | 어긋나면 |
    |---|---|---|
    | ① | 생존·HRP(`PlayerService.getParts`) | `Dead` |
    | ② | 서버의 정수 키 표에서 노드 조회(`Workspace.Nodes`를 이름·`FindFirstChild`·`workspace[…]`로 찾지 않는다) | `NodeGone` + `MINE_NONODE` |
    | ③ | 노드 생존, 존 해금(프로필 `Zones.MaxUnlocked`) | 죽은 노드는 `NodeGone` + `MINE_NONODE`, 미해금 존은 `Error` + `MINE_NONODE` |
    | ④ | `MovementGuard.verifyNow(player, false)` | `OutOfRange`(추가 신호 없음. `MOVE_REACH`는 `verifyNow`가 낸다) |
    | ⑤ | `S.ToolService.isPickaxeEquipped(player)`(W3-17. `ensurePickaxeEquipped`를 부르지 않는다) | `NotEquipped` |
    | ⑥ | HRP~노드 경계 상자 거리 ≤ `Config.Mining.rangeStuds`(10) + `SecurityConfig.Mining.RANGE_SLACK` | `OutOfRange` + `MINE_FAR` |
    | ⑦ | 같은 노드면 킵얼라이브(멱등), 다르면 세션 교체. `nextHitAt = max(nextHitAt, now + firstSwingDelay)`(앞당기지 못한다) | — |

    신호는 `MINE_NONODE`·`MINE_FAR`뿐이고 `d`에 노드 ID를 싣지 않는다. `MINE_NONODE`는 보안 기준서 정의(없는 ID·죽은 노드, 정직한 경합으로도 생긴다)대로 낸다. 서버 보고의 '이미 발급된 id는 신호 없음'은 쓰지 않는다(W3-66). MineStart에서는 가방을 보지 않는다(조건 T12-1의 순서에 없다. 첫 타격의 재검사가 `BagFull`·`TooHeavy`를 낸다).
11. **`MineState` 보내기.** 모양은 2.4 (3)이다. `MineState('Mining', nodeId, '')`는 세션이 새로 시작되거나 노드가 바뀔 때만 보낸다. 세션이 시작되지 못했거나 끝나면 클라이언트가 `Pending`에 멈추지 않도록 `MineState('Idle', 0, 사유)`를 본인에게 한 번 보낸다. 채광 중이던 노드가 깨져 끝날 때는 `NodeBroken`, 시작할 때 이미 없거나 죽은 노드는 `NodeGone`이다. `Released`·`Leaving`은 보내지 않는다. Idle 사유를 보낼 때마다 `TestLog.count(player, 'stop_' .. 사유, 1)`(W3-19).
12. **타격 루프(조건 T12-3).** 단일 Heartbeat, 플레이어당 세션 1개, 틱당 최대 1타격. `nextHitAt`은 `Clock.now()` 기준이고 nil이면 치지 않는다(`or 0` 금지). `OnPlayerReady`에서 `now + joinHitDelay`. 타격 뒤 `nextHitAt = max(nextHitAt + 간격, now − 간격 × (maxCatchup − 1))`, 간격 = `Config.Pickaxes[PickaxeTier].swingInterval`(단계는 프로필 `Gear.PickaxeTier`). 노드가 바뀌어도 위상은 유지한다. 킵얼라이브는 마지막 `MineStart`(같은 노드 포함) 수신 뒤 `keepaliveTimeout`(5초)을 잰다. 루프는 플레이어마다 `pcall`: 오류는 그 플레이어의 세션만 끝내고 `Enforcement.signal(player, 'GUARD_ERROR', 'mining')` 1건을 센다. 한 틱 판정은 순수 함수로 뺀다.
13. **매 타격 재검사 순서(조건 T12-4).** 생존·HRP(`Dead`) → 프로필(nil이면 종료) → 킵얼라이브(`Timeout`) → 노드 생존 → 거리(`OutOfRange`) → `verifyNow(player, true)`(`OutOfRange`) → `S.ToolService.isPickaxeEquipped`(`NotEquipped`) → `S.BagService.canFit(노드 무게)`. 가방에 안 들어가면 `isFull`이면 `BagFull`, 아니면 `TooHeavy`다. 어느 단계에서 끝나도 노드 HP는 그대로다. 노드 무게는 서버 레코드에서 읽는다(노드 속성 `Weight`를 읽지 않는다). 매 타격 재검사에서 끝날 때는 신호를 내지 않는다(보안 기준서 5.3의 본보기대로다: 걸어서 멀어지는 정직한 이탈일 수 있으므로 점수 없이 끝낸다. 신호는 MineStart 처리에서만 낸다).
14. **데미지.** `Config.Formulas.swingDamage(PickaxeTier, S.StatsService.getStrLevel(player))`(인자 순서: 단계, 근력 Lv). 결과가 유한하지 않으면 치지 않는다. 참고: 곡괭이 1 = 4 × 1.01 = 4.04, 곡괭이 2 = 8.08. 돌(HP 8)은 2타 / 한 방, 석탄(28)은 7타 / 4타, 구리(80)는 20타 / 10타. 3초 홀드는 0.15·0.65·1.15·1.65·2.15·2.65초 = 6타.
15. **파괴·보상 TX(조건 T12-5·T12-6, W3-18).** 한 블록, 노드당 1회.
    - 그 타격이 파괴가 되는지 먼저 계산한다. 파괴라면 수령자에게 `BagService.addOre`를 **먼저** 부르고 true일 때만 HP를 깎고 죽음(`alive = false`)을 쓴다. false면 아무것도 바꾸지 않고 타격 전체를 취소한다(`BagFull`·`TooHeavy`로 종료).
    - 수령자: `Tables.Play.Mining.rewardMode`를 쓸 때마다 읽는다. `LastHit` = 막타 친 사람. `MostDamage` = `node.contributions` 가운데 지금 서버에 있고 프로필이 활성인 최대 기여자(동률은 막타 친 사람). 그 사람 가방에 안 들어가면 막타 친 사람에게 준다(막타 친 사람은 타격 전에 `canFit`을 통과했다). 가짜 기여자(음수 id)는 수령자가 될 수 없다. 받을 사람이 없으면(QA `forceHit`의 막타가 가짜 기여자인 경우) 지급 없이 파괴만 한다.
    - `OreGained`와 Stats(`TotalOres`, `OreCounts[oreId]`, `NodesBroken`)는 실제로 받은 사람 몫이다. `Stats.NodesBroken`을 올리는 같은 플레이어에게 `SessionMetrics.add(player, 'nodesBroken', 1)`을 부른다. 한 방(`hpBefore == maxHp`이고 한 번에 깸)이면 `Stats.OneHits` +1이다(한 방에서는 막타 친 사람이 곧 받는 사람이다).
    - TX 안에는 Stats, `SessionMetrics.add`, `contributions`만 둔다. TX END 뒤: `MineHit`·`NodeBroken`(`Net.Remotes.fireNear`, 반경 `Config.Play.Mining.hitBroadcastRadius`), `OreGained`, `MineState`, 속성 `OneHitCount`, `onBroken`·`onOreGained` 발화, `S.TutorialService.notify(player, 'mine')`(광석을 얻은 타격 뒤. W3-20), `TestLog.count`, 로그.
16. **세션 수명.** `OnCharacterReady`에서 `Humanoid.Died`를 연결해 즉시 `stopMining(player, 'Dead')`도 한다. 연속 채광 최장은 `SessionMetrics.max(player, 'mineStreakMax', 초)`로, 세션이 끝나는 모든 길(중지·사망·퇴장·종료)에서 `release` 전에 낸다(W3-15). 첫 스윙은 `TestLog.event(player, 'firstSwing', { secs })`. `stopMining`은 세션이 없거나 프로필이 nil이어도 오류 없이 양보 없이 끝난다(종료 경로가 부른다). 상태·횟수 판정은 프로필이 아니라 서버 표만 본다.
17. **QA `Commands.Mining`.** 명령 7개와 `state`.
    - `nodeStats`, `nodes(ids)`(요청한 ID만, 최대 20개), `forceRespawn(nodeId 또는 'all')`, `setNodeHp(id, hp)`.
    - `advanceNodeIds(n)`: 0 이상의 정수만 받고 다음 ID를 n만큼 올리되 2147483646 이하로 자른다.
    - `forceHit(nodeId, times, userId?)`: 실제 타격과 같은 파괴·보상 함수(위 15)를 부른다(따로 구현하지 않는다). `userId`가 −100 이하 음수이면 자리에 없는 가짜 기여자다.
    - `setRewardMode(mode)`: 첫 줄에서 `IsStudio()`를 보고, 값은 `LastHit`·`MostDamage`뿐이며, 바꾸는 것은 `Tables.Play.Mining.rewardMode` 한 칸이다.
    - 데이터를 바꾸는 명령은 `Mock`·`Dev`만.
    - `state(player, args)` = `mining = { active, nodeId, nextHitIn, hitsTotal }`, `nodes`(2.2의 11 모양), `nodeStats`, `cfg = { swing, damage, mineRange }`(W3-12. `zoneMax`는 Economy가 낸다).
18. **Edit에 남기지 않는다.** Edit 점검에서 `Workspace.Nodes` 폴더와 `OreNode` 태그 노드를 남기지 않는다. 점검용 노드는 `ServerStorage.__SelfCheck_T12` 아래에서만 만들고, `OreNode` 태그를 붙인 것은 한 번의 호출 안에서 만들고 지운다(저장본에 남으면 다음 Play의 첫 부팅이 어긋나고 다른 작업의 태그 집계에 섞인다).

**(나) 정보보안 조건**: 공통-1~6, T12-1~T12-13. 아래는 PM 결정으로 읽는다.

| 조건 | 이렇게 읽는다 |
|---|---|
| T12-1 | ⑤의 `ensurePickaxeEquipped`는 `isPickaxeEquipped`로 읽는다. 다시 쥐여 주는 것은 ToolService만 한다(W3-17). 장착이 풀린 정직한 플레이어는 ToolService의 주기 점검이 다시 장착시킨다(T13 절) |
| T12-2 | Idle의 `nodeId` 0은 계획 4.1과 같다. `Mining`일 때 `reason`은 빈 문자열이다(W3-20) |
| T12-10 | '지우는 시점은 capture 뒤(30초 뒤 또는 최근 32명 고리)'는 '퇴장에서 지우지 않고 uid 표 200개까지 둔다'로 읽는다(W3-15) |
| T12-11 | 위치 함수의 `zone` 인자 뜻은 W3-14를 더해 읽는다 |
| T12-13 | `nodes`의 키는 `tostring(id)`, 최대 20개다(W3-12) |

**(다) Edit 자체 점검에 더할 사례**

- 타격 일정 순수 함수: 3초 6타, 곡괭이 2(0.48초)도 6타, `maxCatchup` 2, `nextHitAt`이 nil이면 0타, MineStart가 `nextHitAt`을 앞당기지 못함.
- 곡괭이 1 돌 2타, 곡괭이 2 한 방(`oneShot`), 배율 스텁이 NaN일 때 타격 없음.
- ID 증가·재사용 없음·상한(넘으면 만들지 않고 오류 1줄), `advanceNodeIds` 자르기.
- 등급 굴림 1만 회 ±2%p(입구 100 / 0 / 0, 중층 60 / 40 / 0, 심층 40 / 35 / 25), `Grade` 속성 강제.
- 다인 보상: A가 70% 깎고 B가 막타 → `LastHit` B 1회, `MostDamage` A 1회 / A가 나갔으면 B / 동률이면 막타 / **수령자 가방 가득이면 막타 친 사람** / 가짜 기여자는 수령자 아님.
- `addOre = false`이면 HP와 세션이 그대로(`TooHeavy` 때 HP 불변), 파괴·보상 노드당 1회.
- 리스폰 15 / 30 / 60초와 새 ID, 연기 상한 10초와 같은 사람 연속 금지.
- `stats` 필드와 세 모양, 퇴장 모사 뒤에도 `stats(uid)`가 값을 준다, 201번째에서 가장 오래된 것이 빠진다.
- 해금 판정: 프로필 없음 → 존 1 true·존 2 false, 오류를 던지는 가짜 DataService → 존 1 true.
- 위치 표: `getPortalPosition(2)`는 값, `(1)`은 nil, 상인 표가 비면 nil.
- `SpawnKey`는 비 Studio 모사에서 안 붙음. 사본 노드의 Anchored·속성 9개·태그.
- `MineState`: `Mining`은 시작·교체 때만, Idle의 `nodeId` 0과 사유별 `stop_*` 집계.
- `stopMining`이 세션 없음·프로필 nil에서 오류 없음. 훅 본문 정적 확인. `Workspace.Nodes`·`OreNode` 잔여물 0.

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① 틱 루프(위상·catchup·킵얼라이브·매 타격 재검사·파괴 TX)와 세션 수명(Dead·Leaving·Shutdown) ② 스폰·리스폰·연기·ID와 `stats` 정의(퇴장 뒤 보존) ③ 남의 서비스(Bag·Stats·Tool·Tutorial) 호출 경계와 가짜 주입.
- 검수: 타격 일정·등급 굴림·다인 보상 순수 함수를 다른 입력으로 다시, 파괴·보상 노드당 1회(두 정책), `TooHeavy` 때 HP 불변, ID 상한과 증가, `SpawnKey`는 Studio만, `PivotTo`·`.CFrame =`은 NodeService뿐, 사본 노드의 Anchored·Atomic·속성 9개, `stats(uid)` 모양과 퇴장 뒤 보존, 해금 판정, MineStart 순서와 신호, `isPickaxeEquipped`만 부르는지, 훅 안 양보 0, 잔여물 0.

**(마) T18로 넘길 확인**

- G-05: 3초 홀드 `mining.hitsTotal` = 6 ± 1(노드가 바뀌어도 위상 유지), 돌 2타.
- G-06: 리스폰 돌 15·석탄 30·구리 60초 ± 1(깨진 순간부터)과 새 `NodeId`, `nodes[id].respawnIn`.
- G-07: 13kg 가방 + 석탄 10개에서 석탄을 겨누면 `TooHeavy`, 돌은 계속 캐진다.
- G-16: 정직한 15분에 `MINE_NONODE` ≤ 5, `MINE_FAR` ≤ 2, `GUARD_ERROR` 0. 느린 로딩(`QA_BOOT_DELAY` 8초)에서도 `MOVE_ZONE` 0.
- 노드 속성은 아홉 개(Studio에서만 `SpawnKey` 더해 열 개), 노드 파트 Anchored 100%.
- 다인 보상 서버 단위 재현: `forceHit`(가짜 기여자 −100 이하)와 CEO 계정을 섞고 `setRewardMode`로 두 정책, 수령자 가방 가득 사례 포함. 같은 틱 이중 타격에도 보상 1회. 끝나면 `LastHit`으로 원복.
- 퇴장·Stop 뒤 `testLogDump`의 `nodeStats`·`nodeWait`·`mineStreakMax`가 비지 않는다. `counts`에 `stop_<사유>`가 있다.
- 종료(Stop) 경로: `shutdownPlayer` → `stopMining('Shutdown')` 오류 0. 서버 Heartbeat dtP95 이상 없음(노드 192개).
- 스폰이 덜 끝난 부팅 직후에도 오류 0, `hook yielded` 0.

### T13 판매·상점·곡괭이 Tool 서버

- 만드는 것: `ToolService`(60), `SellService`(75), `ShopService`(80), `QA.Commands.Shop`.
- 내놓는 것: 2.4 (1)의 Sell·Shop·Tool 줄, 속성 `PickaxeTier`·`BagTier`(ShopService만 쓴다), 리모트 `Sell`·`ShopBuy` 처리와 `SellResult` 보내기, Tool `Pickaxe`, F5 줄(`Log.trip`, 구매 `Log.beat`), QA `state`의 `cfg.sellRange`·`cfg.prices`.
- 쓰는 것: `S.BagService`(`peek`·`takeAll`·`valueOfCounts`·`isFull`·`refresh`), `S.EconomyService`(`add`·`spend`·`getCoins`·`canAfford`), `S.MovementService`(`onSample`, `refresh`), `S.StatsService`(`getStrLevel`·`getSpdLevel`), `S.ZoneService`(`getMerchantPosition`·`getMarker`), `S.TutorialService.notify`(`'sell'`·`'buy'`, 없으면 건너뜀), `DataService`, `MovementGuard.verifyNow`, `PlayArea.zoneAt`, `Enforcement`, `Log`, `SessionMetrics`, `TestLog`, `Clock`.
- 프로필 쓰기 소유: `Gear.PickaxeTier`·`Gear.BagTier`(ShopService), `Stats.SalesCount`(SellService).

**(가) 더하거나 고치는 지시**

1. **판매 순서(조건 T13-1, W3-22).** 결과는 거절일 때도 항상 `SellResult`로 보낸다(프로필이 nil인 ②만 예외다).

   | 순서 | 검사 | 어긋나면 |
   |---|---|---|
   | ① | 쿨다운(`Clock.now()`, `Tables.Play.Sell.cooldownSeconds` 0.4초)과 재진입 가드. 맨 앞에서 본다. 오류가 나도 가드가 남지 않게 `pcall` 뒤에 푼다 | `Busy`(신호 없음) |
   | ② | 프로필 | nil이면 아무것도 바꾸지 않고 끝낸다 |
   | ③ | `MovementGuard.verifyNow(player, false)` | `Unreachable`(추가 신호 없음) |
   | ④ | 상인 거리. 위치는 `S.ZoneService.getMerchantPosition(zone)`으로 읽는다(`zone` = `PlayArea.zoneAt(HRP 위치)`, nil이면 1). **3D 거리**(HRP 중심~상인 `GetPivot()` 위치)가 `Config.Play.Sell.rangeStuds`(12) + `SecurityConfig.Sell.SELL_SLACK` 이하여야 한다 | `TooFar` + `Enforcement.signal(player, 'SELL_RANGE', …)`. 위치가 nil(상인 표가 빈 맵 결함)이면 `TooFar`로 닫되(허용으로 새지 않는다) **`SELL_RANGE` 신호는 내지 않고** `Log.error`를 서버당 한 번 남긴다(W3-72) |
   | ⑤ | 빈 가방(합계 0) | `Empty`(로그·신호 없음) |
   | ⑥ | 판매 TX(아래 2) | |
2. **판매 TX(W3-65).** 한 블록, 양보 없음. W3-13과 조건 T13-2를 둘 다 지키는 순서로 한다.
   - `counts = S.BagService.peek(player)`, 배율 = `SellService.multiplier(player)`. `total, lines = S.BagService.valueOfCounts(counts, 배율)`로 **먼저** 계산한다(식을 다시 쓰지 않는다). 그래서 판매 직전 `BagValue` = 판매 합계다.
   - `S.EconomyService.add(player, total, 'Sell')`가 `ok`일 때만 `S.BagService.takeAll(player)`와 `Stats.SalesCount += 1`을 한다. `add`가 실패하면 가방은 그대로 두고 `Log.error` 1줄을 남기고 `SellResult(false, 'Busy', 0, {})`를 보낸다.
   - `takeAll`이 돌려준 표를 `valueOfCounts`에 넣은 값이 `SellResult`에 싣는 `total`·`lines`다. 미리 계산한 값과 같은지 확인한다(다르면 `Log.error`).
   - TX END 뒤: `SellResult(true, 'OK', total, lines)` → `S.TutorialService.notify(player, 'sell')` → `SessionMetrics` → `TestLog.event` → `Log.trip`.
   - `multiplier(player)`는 1주 차에 1이다(등록 0). 훅 결과가 유한하지 않거나 음수이거나 10을 넘으면 1로 본다.
3. **트립 계측(W3-19).** `Log.trip(player, { secs, band, idle, kg, coins, pingMs, pick, bag, lv })`. 키는 정확히 이 아홉 개다.
   - `secs` = 이번 판매 − 직전 판매(첫 판매는 첫 `OnCharacterReady`부터). `Clock.now()`로 잰다.
   - `band` = 트립 중 `ok` 표본의 `ZoneEntrance` 마커(`S.ZoneService.getMarker(1, 'ZoneEntrance')`) 수평 거리 최댓값이 `Config.Play.Ui.depthMidFrom`(85) 미만이면 `Entrance`, `depthDeepFrom`(173) 미만이면 `Mid`, 그 이상이면 `Deep`.
   - `idle` = 직전 `ok` 표본보다 수평 0.5스터드 미만 움직인 `ok` 표본의 간격 합(타격 여부는 보지 않는다). 0.5는 SellService 안 지역 상수다.
   - `kg` = 판 광석 kg, `coins` = 번 코인, `pingMs` = `pcall`로 감싼 `player:GetNetworkPing()` × 1000, `pick`·`bag` = 프로필 `Gear` 단계, `lv` = 근력 Lv + 스피드 Lv.
   - 표본은 `Start`에서 `S.MovementService.onSample`에 연결해 받는다. `ok`가 아닌 표본은 무시한다.
   - `SessionMetrics.add(player, 'trips', 1)`, `sample(player, 'trip', secs)`, 둘째 판매부터 `sample(player, 'sellGap', secs)`.
   - 가방 가득 → 판매 초: 같은 표본 핸들러에서 `S.BagService.isFull(player)`이 처음 true가 된 `Clock.now()`를 기억했다가, 판매 성공 때 `TestLog.event(player, 'fullToSell', { secs })`를 부르고 지운다(새 API 없음. `onOreGained`에 연결하는 방식은 쓰지 않는다).
   - F5 줄은 `Log.trip`·`Log.beat`만 부른다(`TestLog.trip`·`beat`를 따로 부르지 않는다. 계획 4.10 판매 줄과 작업 JSON의 '`Log.trip`·`TestLog.trip`'은 둘 다 부르라는 뜻이 아니다). 판매마다의 `[SMT][Trip]`만 기록된 예외이고, 그 밖의 정상 행동(타격마다, 구매 거절마다)은 로그하지 않는다.
4. **구매 순서(조건 T13-3).** 핸들러 전체가 양보하지 않는다.
   - 재진입 가드(`Busy`) → `kind`를 고정 표(`Pickaxe` → `Config.Pickaxes`, `Bag` → `Config.Bags`)로만 찾는다(`Config[kind]` 같은 동적 인덱스 금지) → `tier > #목록`이면 `BadArgs` + `BUY_INVALID` → `tier ≤ 현재`면 `Owned`(신호 없음) → `tier ≠ 현재 + 1`이면 `Order` + `BUY_ORDER` → 그 단계의 `unlockZone > Zones.MaxUnlocked` 또는 `> Config.getMaxZone()`이면 `Locked` → 코인이 모자라면 `NoCoins` → TX(`S.EconomyService.spend(price, 'Shop')`가 `ok`일 때만 `Gear.PickaxeTier` 또는 `Gear.BagTier` = `tier`).
   - 현재 단계는 프로필 `Gear.*`에서 읽는다(속성이 아니다).
   - TX 뒤 순서: Tool 교체(곡괭이면 `S.ToolService.rebuildPickaxe`) → `S.BagService.refresh` → `S.MovementService.refresh` → 속성 `PickaxeTier`·`BagTier` → `S.TutorialService.notify(player, 'buy')` → `DataService.requestSave(player, 'Shop')` → `Log.beat(player, 'buy', 'pickaxe.<단계>' 또는 'bag.<단계>')`(W3-19).
   - 반환은 `{ ok, code, tier?, coins? }`의 코드와 숫자뿐이다(오류 문구·서버 경로·가격표 없음). 성공이면 `tier` = 새 단계, `coins` = 남은 코인.
   - 결정표 8사례는 순수 함수로 뺀다(Config 표 조회만. 클라이언트 값으로 경로를 만들지 않는다). 지금 가능한 구매는 곡괭이 2, 가방 2·3이다(나머지는 `unlockZone`이 2 이상이라 `Locked`).
5. **속성.** `PickaxeTier`·`BagTier`는 ShopService만 쓰고 `OnPlayerReady`에서 프로필 값으로 첫 값을 발행한다.
6. **ToolService: 지급(조건 T13-4).**
   - 템플릿은 `ReplicatedStorage.Assets.Pickaxes['Pickaxe_' .. string.format('%02d', tier)]`이고 지금 `Pickaxe_01`·`Pickaxe_02`뿐이다. 템플릿이 없는 단계(QA `setTier` 3 이상)는 있는 가장 높은 단계 템플릿으로 대신하고 `Log.error`를 한 번 남긴다(nil 오류 금지).
   - 복제한 Tool의 이름을 `Pickaxe`로 바꾼다. 단계는 프로필 `Gear.PickaxeTier`만 읽는다(`tool:GetAttribute` 읽기 0줄. 스캐너가 FAIL로 센다).
   - 서버가 플레이어별로 그 Tool 참조 하나를 들고 있다. 새로 줄 때마다 먼저 Backpack·Character·StarterGear의 `Pickaxe` Tool을 모두 지우고 하나만 남긴다.
   - `OnCharacterReady`에서 `rebuildPickaxe`: 새로 복제해 Backpack에 넣은 뒤 `humanoid:EquipTool`로 자동 장착한다. Backpack이 아직 없으면(`FindFirstChildOfClass('Backpack')`이 nil) 훅 안에서 기다리지 말고 `task.spawn`으로 실제 시간 5초 상한 재시도한다.
   - 복제본의 부품 물리(`CanCollide`·`CanTouch`·`CanQuery` false, `Massless` true)와 스크립트·리모트 0을 자체 점검한다. `Tool.Activated`·`Equipped`·`Unequipped`로 판정·보상을 하지 않는다.
   - `isPickaxeEquipped(player)`는 읽기 전용이다(추적 중인 Tool의 부모가 그 플레이어의 캐릭터인지). `ensurePickaxeEquipped(player)`는 추적 중인 같은 인스턴스를 `Humanoid:EquipTool`로 다시 장착하고 장착 여부를 돌려준다. 새 Tool을 만들지 않는다.
7. **ToolService: 이탈과 다시 쥐여 주기(W3-17).**
   - 이탈 = 곡괭이가 Backpack·Character 밖에 있거나(파괴 포함) 2개 이상일 때만이다. 플레이어가 살아 있을 때만 본다. 자기 삭제(`rebuildPickaxe`)·사망·리스폰(Backpack 재생성)·퇴장·종료 중에는 판정을 끈다(Tool의 부모 변경 감시로 만들면 이 경우들이 모두 이탈로 보인다).
   - 처리: 남는 것 삭제 + 재지급(한 번만. 루프 금지) + `Enforcement.signal(player, 'TOOL_STRAY', 짧은 숫자 문자열)`. 정직한 플레이에서 `TOOL_STRAY`는 0이다(T18이 `killPlayer`를 두 번 쓴다).
   - 곡괭이를 다시 쥐여 주는 것은 ToolService만 한다. MiningService는 시작과 매 타격에 `isPickaxeEquipped`만 본다(`ensurePickaxeEquipped`를 부르지 않는다).
   - 그래서 ToolService는 스스로 짧은 주기로 점검한다(`Start`에서 `task.spawn`으로 띄운 루프. 훅은 양보하지 않는다): 플레이어마다 곡괭이를 세어 이탈을 판정하고, 장착이 풀려 있으면 `ensurePickaxeEquipped`로 다시 장착한다. 주기는 ToolService 안 지역 상수다(1초). 한 번의 판정은 순수 함수로 뺀다(W3-70).
8. **QA `Commands.Shop`.** 명령 2개와 `state`.
   - `setTier(kind, tier)`: `kind`가 고정 표에 있고 `tier`가 1~목록 길이일 때만. `Gear` 단계를 쓰고 `ToolService.rebuildPickaxe`·`BagService.refresh`·속성 갱신까지 한다(속성은 ShopService 안의 함수로 쓴다. 쓰는 주체는 하나다).
   - `triggerSell(times)`: `SellService.sell`과 같은 입구를 `times`번 부른다(쿨다운·재진입 가드를 우회하지 않는다). `times ≤ 20`.
   - 둘 다 `Mock`·`Dev`만.
   - `state(player)` = `cfg = { sellRange, prices }`(`sellRange`는 공개 값 12). `pickaxeTier`·`bagTier`는 Economy가 낸다(W3-12). `prices`의 모양은 T13이 정해 보고의 `interfaces`에 적는다(문자열 키와 배열만. 8장 14번).
9. **키오스크에 기대지 않는다.** 벽·뚜껑·지붕 모양과 높이를 코드에 쓰지 않는다(DZ가 이번 웨이브에 벽을 올린다). 판매 링·상인 자리·판매 거리 12는 그대로다.
10. **승인 기준 4의 Tool 항목**(1개·자동 장착·이탈 재지급)은 Edit에서 볼 수 없다. '(T18 확인)'으로 넘기고 Edit에서는 템플릿 복제 결과(이름 `Pickaxe`, 부품 13개, 물리 플래그)와 이탈 판정 순수 함수만 본다.

**(나) 정보보안 조건**: 공통-1~6, T13-1~T13-8. 아래는 PM 결정으로 읽는다.

| 조건 | 이렇게 읽는다 |
|---|---|
| T13-2 | 합계와 줄은 `BagService.valueOfCounts`로 만든다(W3-13). 순서는 위 2다(8장 1번) |
| T13-4 | `ensurePickaxeEquipped`를 부르는 것은 ToolService 자신뿐이다. MiningService는 부르지 않는다(W3-17) |
| T13-5 | 이탈의 정의는 W3-17이다('2개 이상'도 이탈이다. 추적 Tool의 부모 변경만이 아니라 세어서 판정한다). '재지급은 한 번만'과 '정직한 플레이에서 0'은 같다 |
| T13-7 | `Log.trip`의 필드는 `secs`를 포함한 아홉 키다. 비트 이름은 W3-19다 |
| T13-8 | `state`는 `cfg = { sellRange, prices }`만 낸다(W3-12) |

**(다) Edit 자체 점검에 더할 사례**

- 구매 결정표 8사례(코드 `OK`·`Owned`·`Order`·`Locked`·`NoCoins`·`Busy`·`BadArgs`가 모두 나오게 고른다. 천 가방 15, 돌 곡괭이 25, 곡괭이 3단계 `Locked`를 넣는다).
- 판매: 합계·줄 = 직전 `valueOf`(돌 10개 = 10코인), `add`가 `ok = false`면 가방 그대로, 쿨다운(가짜 시계)에서 0.05초 연타 지급 1회와 `Busy`, 상인 위치 nil → `TooFar`, 3D 거리 경계(한도 이하는 통과, 넘으면 `TooFar` + `SELL_RANGE`), 빈 가방 `Empty`.
- 트립: band 경계(85 미만·173 미만·그 이상), idle(0.5스터드 미만만 합산), `ok`가 아닌 표본 무시, `secs` 시작점, `sellGap`은 둘째부터, `fullToSell` 기억과 지움.
- `Log.trip`을 TestLog 사본의 `trip`에 넣어 아홉 키가 모두 남는다. `Log._sink`로 잡은 줄에 uid와 숫자만 있다. 구매 비트의 id가 `pickaxe.2`·`bag.3` 꼴이다.
- Tool: 템플릿 복제 결과, 없는 단계의 대체와 오류 1줄, 이탈 판정 순수 함수(밖·2개 → 이탈, 사망·교체·리스폰 중 → 아님).
- 배율 훅이 NaN·음수·10 초과일 때 1. `state` 조각.
- 훅 본문 정적 확인, `tool:GetAttribute` 0건.

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① ToolService의 이탈·재지급·자동 장착(Edit에서 못 본다) ② 트립 계측과 F5 줄, 판매 TX 한 블록 ③ 구매 결정표 순서와 TX 뒤 Tool 교체.
- 검수: 구매 결정표 8사례, 판매 합계 = 직전 `valueOf`, 쿨다운(가짜 시계), 0.05초 연타 지급 1회, `PickaxeTier` 속성 쓰기 주체 1개, `tool:GetAttribute` 0건, 트립 아홉 키가 TestLog 사본에 남는지, `[SMT][Trip]` 줄에 uid·숫자만 있는지, `ok`가 아닌 표본 무시, `Config[kind]` 동적 인덱스 0, 반환값에 코드·숫자만, 훅 안 양보 0.

**(마) T18로 넘길 확인**

- G-08: 상인 12(+3) 안에서 판매, 0.05초 연타에도 지급 1회(`Busy` 응답이 영수증을 어지럽히지 않는지), 판매 직전 `BagValue` = 판매 합계, `[SMT][Trip]` 한 줄과 `testLogDump`의 trips(아홉 키), `SessionMetrics`의 trips·sellGap, `[SMT][SUM]`의 sells가 0이 아님.
- G-09: 구매 8사례(천 가방 15 → 용량 13, 돌 곡괭이 25 → 돌 한 방, 곡괭이 3단계 `Locked`, `NoCoins`), 구매 뒤 Tool 1개·자동 장착, `BUY_ORDER`·`BUY_INVALID` 0, `requestSave` 한 번.
- Tool: 접속 때 자동 장착, 사망·리스폰 뒤에도 1개, `killPlayer` 두 번 뒤 `TOOL_STRAY` 0, QA `unequip` 뒤 다시 장착되어 채굴이 이어짐, Tool을 지우거나 밖으로 옮기면 1개로 재지급 + `TOOL_STRAY` 1.
- `ShopBuy` 동시 호출(`task.spawn` 10개) 뒤 Tool이 정확히 1개, 코인 차감 1회분.
- G-24: 판매마다 `[SMT][Trip]`, 구매마다 `[SMT][Beat]`, 같은 내용이 `TestLog.dump`에 있고 uid만 있다.
- QA `setTier` 3 이상을 쓰면 템플릿 대체 `Log.error` 1줄이 나온다(예상값).

### T14 목표·안내·설정 서버

- 만드는 것: `SettingsService`(55), `TutorialService`(90), `QA.Commands.Tutorial`.
- 내놓는 것: 2.4 (1)의 Tutorial·Settings 줄, 속성 `TutorialStep`·`TutorialProgress`·`TutorialRewardLeft`·`GuideKind`·`GuideTarget`과 `Setting_<Key>` 7개, 리모트 `SettingsSet` 처리와 `Notify` 보내기(웨이브 3에서 `Notify`를 보내는 곳은 여기뿐이다), 목표 비트, QA `state`의 `quest`.
- 쓰는 것: `S.EconomyService.add`, `S.NodeService`(`findNearest`·`onBroken`), `S.ZoneService`(`getMerchantPosition`·`getPortalPosition`·`getMarker`), `DataService`, `Net.Remotes.fire`, `Log.beat`, `Enforcement`, `Clock`, `Config.getObjectives()`·`getObjectivesId()`.
- 프로필 쓰기 소유: `Tutorial.*`(TutorialService), `Settings.*`(SettingsService).

**(가) 더하거나 고치는 지시**

1. **판정 입력(조건 T14-2).** 판정은 프로필 경로(`check.path ≥ atLeast`)만 본다. 경로 해석기는 `.`으로 쪼개 표를 인덱싱하는 것뿐이고(`loadstring`·`_G`·`getfenv` 없음) 없는 키는 0으로 본다. 속성·Humanoid·Tool·클라이언트 값을 판정에 읽지 않는다. `notify(player, event)`의 event 값(`mine`·`sell`·`buy`·`coins`, W3-20)으로 판정하지 않고, 어떤 값이 와도 프로필 경로를 다시 본다.
2. **연쇄.** 완료·건너뛰기 연쇄는 한 번의 동기 호출 안에서 `StepIndex`가 단계 수 + 1이 되거나 미완료 단계를 만날 때까지 돈다(상한 단계 수 + 2). 단계마다 경로를 다시 읽는다(앞 단계 보상으로 `TeaserPeak`가 올라 다음 단계의 skip이 맞을 수 있다). 평가 함수에는 플레이어별 재진입 가드를 둔다.
3. **완료 TX(조건 T14-1).** 단계마다 TX다: `Rewarded[id] = true` → `pay = min(reward, Config.Tutorial.rewardCoins − RewardedCoins)` → `RewardedCoins += pay` → `pay > 0`이면 `S.EconomyService.add(pay, 'Tutorial')`. `add`가 `ok = false`이면 같은 블록에서 `Rewarded[id]`와 `RewardedCoins`를 원래 값으로 되돌리고 다음 평가에서 다시 시도한다. `Rewarded[id]`가 이미 true인 단계는 지급 0으로 넘긴다(id별 1회). `RewardedCoins`는 0~100 정수다.
4. **건너뛰기.** 미완료 단계의 `skip` 조건(`Zones.TeaserPeak ≥ atLeast`)이 맞으면 보상 없이 `Rewarded[id] = true`를 쓰고 다음 단계로 넘긴다.
5. **접속과 표 전환.** 접속 때 `Tutorial.Ladder`가 빈 문자열(새 프로필)이면 전환이 아니라 첫 기록이다: 비트 없이 `Ladder`만 쓴다. `Ladder`가 활성 표 id(`Config.getObjectivesId()`)와 다르면 `StepIndex`를 새 표에서 `Rewarded`에 없는 첫 단계로 다시 잡고 `Completed`를 다시 계산하고 `Ladder`를 갱신한다. 표 전환은 접속 때와 활성 표 id가 바뀔 때만 하고 두 경우가 같은 코드 경로다. 이어지는 연쇄는 조용히 처리한다.
6. **알림과 비트(W3-10, W3-19).** 모두 TX END 뒤에 한다.

   | 경우 | `Notify` | `Log.beat` |
   |---|---|---|
   | 정상 완료(앞질러 만족한 단계의 연쇄 완료 포함) | `Notify('goal', 'toast.step_done', { n = pay, id = 단계 id, i = 끝낸 단계 번호, total = 단계 수 })`. `n`은 0일 수 있다 | `('goal', 단계 id)` |
   | 건너뛰기 | `Notify('info', 'goal.skip')`만 | `('skip', 단계 id)` |
   | 표 전환 뒤의 조용한 연쇄 | 보내지 않는다(완료든 건너뛰기든) | 완료는 `('catchup', 단계 id)`, 건너뛰기는 `('skip', 단계 id)` |

   - 서버 보고의 `{ n = pay }`만 있는 모양, 클라이언트 보고의 `obj.<id>` 키 모양, 비트 이름 `step`은 쓰지 않는다.
   - `toast.soon_zone`은 서버가 보내지 않는다(T17이 띄운다). `toast.step_done`·`toast.reward` 문구는 `Strings.Hud`(T16)가 정의한다. T14는 문구를 정의하지 않는다.
   - 완료·건너뛰기·전환 뒤 `DataService.requestSave(player, 'Tutorial')`.
7. **속성 5개.** `TutorialStep` = `StepIndex`, `TutorialProgress` = 현재 단계 경로의 값, `TutorialRewardLeft` = 100 − `RewardedCoins`, `GuideKind`, `GuideTarget`. `OnPlayerReady`에서 첫 값을 발행하고(`GuideTarget`의 첫 값은 `Vector3.zero`) 바뀔 때만 쓴다. 이 서비스가 쓰는 속성은 이 다섯뿐이다.
8. **안내(F4, 조건 T14-5, W3-14).** `GuideKind`·`GuideTarget`은 서버가 HRP·노드 표·ZoneService 표로 계산한다. 설정 `Guide`나 클라이언트 값에 기대지 않는다.
   - 갱신은 `Tables.Play.Tutorial.guideRefreshSeconds`(2)마다와 `S.NodeService.onBroken`(그 플레이어의 대상이 깨졌을 때)이다. 2초 루프는 `task.spawn`으로 띄운다. 한 번의 선택은 순수 함수로 뺀다.
   - 기준은 서버가 읽은 그 플레이어의 HRP 위치다(없으면 건너뜀).
   - `guide.kind == 'node'`: `S.NodeService.findNearest(HRP 위치, { zone = 1, band = guide.band, oreId = guide.ore, aliveOnly = true })`의 `cframe.Position`(`guide.ore`를 `filter.oreId`로 옮긴다). 없으면 `GuideKind`는 `node` 그대로 두고 `GuideTarget`만 `S.ZoneService.getMarker(1, guide.fallbackKey)`로 쓴다.
   - `merchant` → `S.ZoneService.getMerchantPosition(1)`. `portal` → `S.ZoneService.getPortalPosition(Zones.MaxUnlocked + 1)`이고 nil이면 `none`과 `Vector3.zero`다. `shop`·`none` → `Vector3.zero`. `point` 종류는 1주 차에 쓰지 않는다.
   - 모든 단계를 마치면 마지막 단계의 `after.kind`로 안내한다(없으면 `none`. 9단계의 `save_portal`은 `portal`이다).
   - `GuideTarget`은 지난번 쓴 값과 `guideMoveEpsilon`(3)스터드 이상 다를 때만 쓴다.
9. **SettingsService(조건 T14-4).** `set(player, key, value)`는 부른 경로(리모트·QA)와 무관하게 `Config.Play.Settings.keys`에서 키를 먼저 찾고(없으면 `REMOTE_BADARGS`), 값이 그 키의 `[min, max]` 정수가 아니면 **쓰지 않고** `Enforcement.signal(player, 'REMOTE_BADARGS', 'SettingsSet')`을 낸다. `d`는 고정 이름이다(key·value를 싣지 않는다. 서버 보고의 `'SettingsSet ' .. key`는 쓰지 않는다). 클램프하지 않는다. 통과하면 `data.Settings[key]`와 속성을 같이 쓰고 `DataService.requestSave(player, 'Settings')`. 속성 이름은 `Names.Attr.SettingPrefix .. 키`이고, 스키마를 순회해 찾은 키(서버 상수)만 이어 붙인다(클라이언트가 보낸 문자열을 이어 붙이지 않는다). `OnPlayerReady`에서 프로필 값으로 7개 속성을 모두 발행한다. 설정 값을 경제·이동·채광 판정에 읽지 않는다.
10. **QA `Commands.Tutorial`(W3-11, 조건 T14-6).** 명령 3개와 `state`. 모두 `Mock`·`Dev`만.
    - `tutorialSet(stepIndex)`: `StepIndex`(와 `Completed`)만 옮긴다. `Rewarded`·`RewardedCoins`는 건드리지 않는다(RT-104 (a)가 '같은 보상 두 번'을 보려면 필요하다).
    - `questEvent()`: `TutorialService.notify(player, 'coins')`만 부른다.
    - `tutorialSwitch(ladderId)`: `Base9`와 `Ladder14`만 받는다. `Base9` = `Config.Play.Objectives`. `Ladder14`는 **`Config.Package.ObjectiveLadder`가 있을 때만** 그 표로 바꾸고, 없으면 `{ ok = false, code = 'Unavailable' }`를 돌려준다. 바꾼 뒤 접속 때와 같은 전환 코드를 바로 돈다.
    - **QA나 서비스 안에 시험용 14단계 표를 넣지 않는다**(서버 보고의 QA 시험 표와 `qaUseTable`은 쓰지 않는다. 저장 뒤 새니타이저가 모르는 단계 id를 지워 `DATA_SANITIZED`가 난다). 활성 표를 바꾸는 서비스 쪽 함수의 이름은 T14가 정한다(`qa`로 시작하고 첫 줄에 `IsStudio()` 가드. 단계 표를 인자로 받지 않는다).
    - `state(player)` = `quest = { stepIndex, claimed, rewardedCoins, ladder }`. 프로필에서 읽는다.
11. **표 전환 3사례는 Edit 순수 함수로 보인다(W3-11).** 평가 함수가 (프로필, 단계 표, 표 id)를 인자로 받게 짜고, 점검 코드 안에만 가짜 14단계 표를 둔다. 가짜 표는 제안서 6.4의 id 14개(`first_ore`, `fill_bag`, `first_sell`, `buy_bag2`, `buy_pick2`, `one_hit`, `coal_3`, `buy_bag3`, `copper_3`, `save_100`, `save_200`, `save_300`, `save_350`, `save_400`)와 보상 5·5·5·5·10·5·15·15·20·5·5·5·0·0(합 100)으로 만든다. 가짜 프로필은 `ProfileTemplate.get()`에서 만든다.

**(나) 정보보안 조건**: 공통-1~6, T14-1~T14-7. 아래는 PM 결정으로 읽는다.

| 조건 | 이렇게 읽는다 |
|---|---|
| T14-2 | event 값은 `mine`·`sell`·`buy`·`coins` 넷이다(W3-20) |
| T14-3 | 정상 완료 알림의 모양은 W3-10, 비트 이름은 `goal`·`skip`·`catchup`이다(W3-19) |
| T14-6 | W3-11과 같다. `Ladder14`의 '표 모듈'은 `Config.Package.ObjectiveLadder`다 |
| T14-7 | W3-12와 같다 |

**(다) Edit 자체 점검에 더할 사례**

- 목표 평가: 가짜 프로필로 연쇄 완료, 보상 1회, 같은 id를 두 번 완료해도 지급 0, 누계 100 상한(9단계 보상 합 10 + 5 + 10 + 10 + 15 + 10 + 20 + 20 + 0 = 100).
- 표 전환 3사례: 9 → 14(이미 받은 단계 id는 그대로, 새 단계부터 이어서, 누계 ≤ 100) / 14 → 9 / 9단계를 다 끝낸 뒤 14(새 단계 보상 0, `TutorialRewardLeft` 0). 새 프로필(`Ladder` 빈 문자열)은 비트 0.
- 건너뛰기 2사례: 가죽 가방을 안 사고 `TeaserPeak` 160 → 다음 단계 / 9단계 표에서 첫 판매 직후 35코인(10 + 10 + 5 + 10)이면 천 가방 단계(문턱 60)가 건너뛰어지지 않는다. 문턱은 60·80·80·160이다.
- `add` 스텁이 `ok = false`일 때 `Rewarded`·`RewardedCoins`가 원래 값.
- 알림: 경우별로 보냄·안 보냄, goal 페이로드의 네 칸(`n`·`id`·`i`·`total`), 비트 이름.
- 안내 순수 함수: 최근접, 폴백 마커, 상인, 포탈(`getPortalPosition(2)`), 포탈 nil → `none`, 상점, 없음, 모두 마침(`after`), 3스터드 미만 변화는 쓰지 않음.
- 설정: 범위 밖 값 → 저장 0 + 신호 1, 모르는 키, 정상 값 → 프로필과 속성.
- `tutorialSwitch('Ladder14')`가 패키지 없이 `Unavailable`. `tutorialSet`이 `Rewarded`를 건드리지 않음.
- 훅 본문 정적 확인. `Clock.now()`만 쓰는지.

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① 연쇄 완료·건너뛰기·표 전환의 순서와 `Rewarded`·`RewardedCoins`·`StepIndex` 불변식 ② 안내 계산(폴백, 갱신 스팸 방지, 2초 루프와 `onBroken`) ③ 실제 전환과 Edit 사례가 같은 코드 경로인지.
- 검수: 누계 100 상한과 반복 완료 불가, 9단계·14단계 모두 데이터만으로 동작(코드에 단계 id 0), 표 전환 3사례, 건너뛰기 2사례, 안내 순수 함수, 설정 범위 사례, 서버 시계만, 비트 이름, goal 페이로드, QA 안에 14단계 표가 없는지, 훅 안 양보 0.

**(마) T18로 넘길 확인**

- G-11: 9단계 순서 진행, 누계 `RewardedCoins` 100, 앞질러 산 단계 즉시 완료, 건너뛰기(60·80·80·160)와 첫 판매 직후 35코인에서 건너뛰기 0, 목표 달성 토스트가 ⟨키⟩로 보이지 않고 보상 칩이 맞는지. **`tutorialSwitch('Ladder14')`는 `Unavailable`까지만 확인한다.** 14단계 전환의 Play 확인은 Z1 뒤 T19·T20(RT-104 b)이다.
- 다 끝낸 뒤 포탈 안내(`GuideKind = portal`, 포탈 2 좌표).
- G-20: 멀리 있어 클라이언트에 스트리밍되지 않은 노드가 목표일 때도 `GuideTarget`이 서버 좌표를 가리킨다. 노드가 아직 없는 부팅 직후에는 마커 폴백.
- G-13: 범위 밖 `SettingsSet`을 Client에서 직접 보내면 `REMOTE_BADARGS`만 오르고 값은 안 바뀐다(정직한 UI로는 0). `Setting_*` 7개가 접속 때 모두 발행되고 재접속 뒤 유지된다.
- G-18·G-29: 구매·설정·목표 완료 뒤 `requestSave`가 합쳐지고, `_Dev`에서 Stop → Play 뒤 목표(`StepIndex`, `Rewarded`, `RewardedCoins`, `Ladder`)가 복원된다.
- G-24: 목표 완료·건너뛰기마다 `[SMT][Beat]`.

### T15 클라이언트 채광 입력·조준·연출

- 만드는 것: `DebrisPool`(20), `MiningInput`(30), `TargetSelector`(32), `MiningController`(34), `MiningFeedback`(36), `NodeUi`(38), `Strings.Mining`. 예상 약 2,000줄.
- 내놓는 것: 2.4 (4)의 MiningInput·MiningController·TargetSelector·MiningFeedback·DebrisPool·NodeUi 줄, PlayerGui 직속 `World_NodeHp`·`World_FloatText`, `ActionButton.Ring` 연출, 효과음 5키, 문구 17키.
- 쓰는 것: `NetClient`(`fire('MineStart', nodeId)`, `fire('MineStop')`, `on`으로 `MineState`·`MineHit`·`NodeBroken`·`OreGained`), 속성 `BagKg`·`BagCapacity`·`BagFull`·`PickaxeTier`·`OneHitCount`, 노드 모델의 속성, `UIState`의 `lowFx`·`locale`, `ToastController.show`(T16, 늦게 찾고 없으면 건너뜀). T16이 `MiningInput.setHeld`·`setSuppressed`를, T17이 `setSuppressed`를 부른다.

**(가) 더하거나 고치는 지시**

1. **서버로 가는 것(조건 T15-1).** `NetClient.fire('MineStart', nodeId)`와 `NetClient.fire('MineStop')`뿐이다. 전송 큐는 없다(최신 의도 하나).
2. **`MineStart`를 보내는 조건.** 대상이 있고 전송 직전에 그 노드가 살아 있을 때만 보낸다: `node.Parent ~= nil`, `NodeId` 속성이 1 이상의 정수, `Broken ~= true`, `Hp > 0`. nil·0·소수·문자열을 보내지 않는다. 대상 없음, 곡괭이 없음(캐릭터에 `Pickaxe` Tool이 없음), 가방 가득(`BagFull` 속성 true), 모달, 로딩, 사망 중에는 보내지 않는다. 스트리밍으로 사라진 노드의 ID는 보내지 않는다.
3. **전송 간격(조건 T15-2).** 같은 노드의 재전송(킵얼라이브)은 `keepaliveInterval`(2초) 간격이다. 다른 노드로 바꾸는 전송은 `retargetDelay`(0.2초) 이상 간격이다. `minResend`(0.15초)는 어떤 두 `MineStart` 사이에도 지킬 하한일 뿐이고 지속 전송에 쓰지 않는다(서버 지속 한도 6/초는 0.1667초 간격이라 0.15초 간격은 초당 6.67번으로 넘친다). 정직한 최대 전송률 5.5/초를 호출 표에 적는다.
4. **`MineStop`.** 인자 없이, 한 번씩만 보낸다: 홀드가 풀릴 때(손을 뗌, `setHeld(false)`, 억제가 켜짐), 창 포커스를 잃을 때, `GuiService.MenuOpened`, 사망, `BagFull`이 될 때. 서버에 세션이 없으면(보낸 `MineStart`가 없거나 이미 Idle) 보내지 않는다. `ActionButton`이 숨겨지는 경우는 모달이면 `setSuppressed('Modal', …)`, 로딩이면 아래 6의 로딩 판정, 그 밖에는 `setHeld(false)`로 들어온다(T15는 `ActionButton`의 보임을 읽지 않는다).
5. **`MineState` 사유 처리.** `BagFull` → `BagFull` 속성이 false가 될 때까지 `MineStart`를 억제한다. `TooHeavy` → 그 노드를 후보에서 빼고 다른 노드로 간다. `NodeBroken`·`NodeGone` → 홀드를 유지한 채 0.2초 안에 다시 조준한다. 그 밖의 사유는 세션이 끝난 것으로 보고 상태를 되돌린다(다시 보낼 때는 위 2·3을 지킨다). `Idle`일 때 `nodeId`는 0으로 온다. 상태 문자열은 `Idle`·`HoldNoTarget`·`Pending`·`Mining` 넷이고 `stateChanged`로 알린다.
6. **MiningInput.** `HitArea`를 직접 받지 않는다(소스에 `HitArea` 글자가 0번 나와야 한다). 터치 홀드는 `ActionController`가 `setHeld(true/false, 'Touch')`로 넘긴다. PC 좌클릭(UI 위 클릭 제외)과 패드 R2는 직접 받고 `gameProcessedEvent`가 true면 무시한다. `setSuppressed(reason, on)`: 이유가 하나라도 켜져 있으면 놓는다(`isHeld()`가 false). 밖에서 거는 이유 이름은 `'Modal'`(T17 ModalManager) 하나다. **로딩 중 억제는 MiningInput이 스스로 한다(W3-68)**: `Start`에서 PlayerGui 직계 `FindFirstChild('Loading')`을 잡아 `Enabled`의 첫 값을 읽고 `GetPropertyChangedSignal('Enabled')`를 연결한다. `Enabled == true`인 동안은 이유 하나가 켜진 것과 똑같이 다룬다(`isHeld()`가 false이고, 값이 바뀌어 `isHeld()`가 달라지면 `changed`를 낸다). `Loading`이 없으면 억제하지 않는다(`WaitForChild` 금지). Edit 점검에서는 `_deps.loadingGui`가 있으면 그것을 쓴다(점검은 사본 폴더에 만든 ScreenGui를 넣고 `Enabled`를 바꿔 본다). `setSuppressed`와 `setHeld`는 `Init` 전에 불려도 값만 기억한다(방어용이다. 지금 `Init` 전에 부르는 곳은 없다).
7. **TargetSelector(8Hz).** 후보: `Broken = false`, `Hp > 0`, 거리 ≤ `Config.Mining.rangeStuds`(10), `Weight ≤ BagCapacity − BagKg + Config.Play.Bag.epsilon`(F1). 점수는 거리 + 각도, 히스테리시스 2, 관용 3, 반각 75°, 남이 3초 안에 깎은 노드는 +6이다(값은 `Config.Play.Mining`에서 읽는다). 순수 사례 6개: 후보 없음 → nil / 무게가 남은 용량보다 크면 제외 / 사거리 10 밖 제외 / 현재 대상이 사거리 + 2 안이면 유지 / 남이 3초 안에 깎은 노드는 +6으로 순위가 바뀜 / `Broken`이거나 `Hp ≤ 0`이면 제외(반각 75°와 관용 3은 사례 안에 넣는다).
8. **거리.** HRP와 노드 경계 상자 사이의 최단 거리다. 상자는 노드를 처음 볼 때 `Model:GetBoundingBox()`로 한 번 계산해 캐시한다(서버와 같은 식이다, W3-69. 광석 템플릿은 `ModelStreamingMode = Atomic`이라 모델이 통째로 온다. 템플릿 속성 `Width`·`HalfHeight`는 실제 상자보다 작아 거리에 쓰지 않는다).
9. **자기 HRP 방향(조건 T15-4).** 대상이 있는 동안만 한다. 위치는 그대로 두고(`CFrame.new(현재 위치) * 새 회전`) yaw만 초당 `Config.Play.Mining.faceTurnDegPerSec`(720°) 이하로 돌린다. `stepYaw(현재, 목표, dt)` 순수 함수로 뺀다. `Humanoid.AutoRotate`를 끄고 모든 끝 경로(Stop, 사망, 모달, Unequip, 캐릭터 교체, 오류)에서 되돌린다(`pcall`로 감싼 복원 한 곳 + `CharacterAdded` 때 `AutoRotate = true` 보장). `AssemblyAngularVelocity`·`AssemblyLinearVelocity`·`Anchored`·`PlatformStand`·`WalkSpeed`를 건드리지 않는다.
10. **F2 예측 타격.** 스윙 프레임에 소리·칩·흔들림을 먼저 내고 `MineHit`과 ±250ms(`Config.Play.Feel.matchWindowMs`)로 맞춘다. `MineHit`이 유실돼도 중복·누락이 없어야 한다. 마지막 일격의 히트스톱은 100ms 이하이고 캐릭터 물리를 멈추지 않는다(소리·화면·애니메이션 속도만).
11. **F3 한 방 풀 연출은 로컬로 센다.** 속성 `OneHitCount`와 `NodeBroken`의 도착 순서에 기대지 않는다. `Start` 때 속성값을 `seen`으로 읽는다. 내 한 방(`NodeBroken`의 `oneShot`이 true이고 `byUserId`가 나)을 받으면 `seen < Config.Play.Fx.oneHitFullCount`(3)일 때 풀 연출(`HudFx.ScreenFlash` 포함)을 하고 아니면 짧은 팝을 한 뒤 `seen += 1`. 속성이 바뀌면 `seen = math.max(seen, 속성)`.
12. **`ActionButton`은 `Ring`만(W3-37).** `Hud.Canvas.ActionButton:FindFirstChild('Ring')`으로 직계만 찾는다(`Ring`은 아이콘 안에도 있다). 대상이 있고 누르는 동안 `Ring`을 켜고 맥동(`Theme.Motion.Pulse`)시키고, 스윙마다 `Ring`만 1.0 → 1.12 → 1.0 펄스를 준다(시간·이징은 `Theme.Motion.Tap` 값). 브리프의 '`Tap` 펄스'의 Tap은 요소가 아니라 모션 토큰이다. `ActionButton` 아래에 새 인스턴스를 만들지 않는다. 다른 자식과 `ActionButton` 자신은 읽지도 쓰지도 않는다.
13. **스윙 애니메이션.** 장착한 Tool(캐릭터의 `Pickaxe`, `Handle` 있음)에 StringValue를 새로 만들어 `Name = 'toolanim'`, `Value = 'Slash'`로 넣는다(기본 Animate가 읽고 스스로 치운다. 참조를 쥐고 있지 않는다). 새 애니메이션 에셋은 만들지 않는다.
14. **연출 방식.** TweenService와 `task.delay`로 한다. 상시 Heartbeat·RenderStepped 연결을 두지 않는다(UI 스펙 6.5-4). 예외는 TargetSelector의 8Hz와, 대상이 있는 동안만 연결하는 HRP 방향 돌리기 하나다. `FxStepper`(T16)에 기대지 않는다. 이펙트 줄이기는 `UIState.get('lowFx')`와 `changed('lowFx')`로 읽는다(`Setting_LowFx` 속성을 직접 읽지 않는다).
15. **토스트.** '가방 가득' 토스트와 버튼 흔들기는 T16 `ActionController`가 낸다(`MiningInput.changed`를 보고). T15는 토스트를 직접 그리지 않는다. `mine.one_hit` 첫 1번 토스트만 `ToastController.show('info', 'mine.one_hit')`로 부른다.
16. **월드 GUI.** `NodeUi`의 `World_NodeHp`(HP 바·이름·'자리 부족' 칩)와 `MiningFeedback`의 `World_FloatText`(풀 8, '+1.0kg')는 PlayerGui 직속 BillboardGui를 코드로 만든다(트리에 템플릿이 없다. 구조는 UI 스펙 5.4, 판은 2.3의 10 레시피). 풀 8개의 이름은 모두 `World_FloatText`다(번호를 붙이지 않는다. 8장 14번). 안에 이름이 `Scale`인 UIScale을 두고 값은 쓰지 않는다(`UIScaler`를 부르지 않는다). 대상 링 `World_TargetRing`은 이번에 만들지 않는다.
17. **로컬 파트.** `DebrisPool`(24)과 연출 파트는 `Workspace.ClientFx` 안에만 두고 2.3의 10 물리 규칙을 지킨다. `DebrisPool.burst`는 이펙트 줄이기면 절반이다.
18. **효과음(W3-42).** `Init`에서 `swing`, `hit`, `break`, `break_one`, `bag_add`를 등록한다.
19. **`Strings.Mining` 17키(ko·en).** `mine.hint.touch`, `mine.hint.mouse`, `mine.hint.gamepad`, `mine.no_target`, `mine.bag_full`, `mine.one_hit`, `mine.too_heavy`, `key.mouse_left`, `key.interact`, `key.shop`, `rarity.common`, `rarity.uncommon`, `rarity.rare`, `rarity.epic`, `rarity.legendary`, `rarity.mythic`, `rarity.secret`. 문구는 UI 스펙 8.3 표 그대로다. `mine.hint.*`·`mine.no_target`·`mine.bag_full`·`key.*`는 T16이 화면에 쓰지만 정의는 T15 몫이다.

**(나) 정보보안 조건**: 공통-1, 공통-2 (b), T15-1~T15-7. PM 결정으로 바뀐 조건은 없다. T15-6의 방법은 2.3의 12다. T15-1의 '로딩 때 놓는다'는 위 6의 로딩 판정으로 지킨다(MiningInput이 `PlayerGui.Loading.Enabled`를 직접 읽는다, W3-68).

**(다) Edit 자체 점검에 더할 사례**

- TargetSelector 순수 사례 6개.
- 호출 표: 상태 6종(곡괭이 없음, 대상 없음, 모달, 사망, 로딩, 판매 모드)마다 보내는 리모트와 인자. 검증기 거절 0, `MineStart` 5.5/초를 버킷 20/6에 넣어 드롭 0, 직접 호출 줄 0.
- 상태기계: 최신 의도 하나, 킵얼라이브 2초, 재조준 0.2초, `MineStop`은 인자 없이 한 번, 사라진 노드는 안 보냄, `BagFull` 억제, `TooHeavy` 제외, `NodeBroken` 뒤 재조준.
- `stepYaw`: 720°/초 상한, ±180° 넘어가는 방향.
- F3: 속성이 2에서 시작하면 풀 연출 1번, 속성과 이벤트의 순서를 바꿔도 정확히 3번까지.
- `setSuppressed`·`setHeld`를 `Init` 전에 불렀을 때 기억, 모달 억제와 로딩 판정(`_deps.loadingGui`의 `Enabled`)이 겹쳤다가 하나만 풀릴 때(아직 억제)와 둘 다 풀릴 때, `Loading`이 없을 때(억제 없음).
- 소스 검색: `HitArea` 0건, `Random.new` 0건, `Ring`을 직계 경로로만 찾는지. 로컬 파트 물리 플래그. `Strings.Mining` 17키 ko·en.
- 점검이 `Sfx.play`·`Workspace.ClientFx`를 쓰지 않았고 사본 폴더를 지웠다.

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① MiningController 상태기계와 호출 규칙 ② HRP 방향 돌리기와 `AutoRotate` 복원(못 돌리면 걷다가 몸이 안 돌아간다) ③ F2 예측 타격과 F3 3회 규칙(`MineHit`이 유실돼도 중복·누락 없이).
- 검수: 호출 표가 상태 6종을 모두 갖고 검증기 거절 0인지, 전송 간격, `HitArea`·`Random.new` 0건, `Ring` 직계 경로, `ActionButton`의 다른 자식을 안 쓰는지, 로컬 파트 물리, TargetSelector 6사례, 문구 17키, 쓰는 UI 경로가 덤프와 Studio에 있는지.

**(마) T18로 넘길 확인**

- G-04: 스폰에서 20초 안 첫 스윙, `TestLog`의 `firstSwing`.
- G-05·G-06: 3초 홀드 타격 6 ± 1, 누른 채 다음 노드로 0.2초 재조준, 킵얼라이브 2초, 누를 때 대상이 없으면 `MineStart` 0.
- G-07(F1): 13kg 가방 + 석탄 12kg에서 석탄을 겨누면 `TooHeavy`, '가방 가득' 토스트 0회, 돌로 이어짐, `NodeUi`의 '자리 부족' 칩.
- G-09(F3): 한 방 풀 연출이 정확히 처음 3번, 4번째부터 짧은 팝.
- G-15: UI 위 클릭은 채굴이 아님, 패드 R2, 포커스 잃음·모달·`GuiService.MenuOpened`에서 `MineStop` 1번, 로딩 중 R2 무반응.
- G-16: HRP 방향 돌리기와 히트스톱 중 `MOVE_*`·`MOVE_FLING` 0, `AutoRotate`가 모든 끝 경로에서 복원된다.
- 곡괭이 스윙 동작(`toolanim`)과 손 위치(W2-54). BillboardGui의 Adornee를 노드 Model에 직접 두었을 때의 위치(필요하면 PrimaryPart나 Attachment로 바꾼다).

### T16 클라이언트 HUD·맥락 버튼·안내·토스트·로딩

- 만드는 것: `LoadingController`(1, Early), `FxStepper`(10), `ToastController`(12), `HudController`(50), `GuideController`(52), `ActionController`(54), `SellReceipt`(56), `Shared.UI.UIScaler`·`TouchLayout`, `Strings.Hud`. 예상 약 3,100줄로 가장 크다.
- 내놓는 것: 2.4 (4)의 ToastController·HudController·GuideController·FxStepper 줄, `UIState.actionMode`, PlayerGui 직속 `World_MerchantTag`·`World_SellReceipt`·`World_GuidePin`, 효과음 8키, 문구 48키.
- 쓰는 것: `NetClient`(`fire('Sell')`, `on`으로 `SellResult`·`Notify`·`OreGained`), 속성(코인·가방·단계·목표·안내·`DataLoaded`), `MiningInput`(`setHeld`·`isHeld`·`changed`)과 `MiningController`(`state`·`stateChanged`)(T15), `ShopController.open`·`ModalManager.open`·`UIState.modal`(T17).

**(가) 더하거나 고치는 지시**

1. **한 에이전트, 정한 순서(W3-46).** ① `UIScaler`·`TouchLayout`·`LoadingController`·`FxStepper` → ② `HudController`·`ActionController` → ③ `ToastController`·`SellReceipt` → ④ `GuideController`.
2. **ActionController: 모드.** `UIState.actionMode`는 `Names.ActionMode` 값만 쓴다. 우선순위는 `Hidden` > `Sell` > `Shop` > `Full` > `Mine`이다. 판정은 순수 함수로 뺀다.
   - `Hidden` = `UIState.modal ~= nil` 또는 `PlayerGui.Loading.Enabled == true`(`GetPropertyChangedSignal('Enabled')`을 구독한다).
   - `Sell` = HRP와 `Merchant` 모델 `GetPivot()` 위치의 거리 ≤ `Config.Play.Sell.rangeStuds`(12)이고 `BagKg > 0`.
   - `Shop` = `ShopStall` 모델 `GetPivot()`과의 거리 ≤ `Config.Play.Ui.shopStallRange`(10)이고 **`MiningController.state()`가 `Pending`·`Mining`이 아닐 때만**(이미 캐고 있으면 `Mine`을 유지한다. 가판 20스터드 안에 광석 자리가 3개 있다: E05_1 15.3, E05_2·E05_7 18.7).
   - 판매 링과 상점 링이 겹치는 곳(상인–가판 15.71스터드)은 `Sell`이 이긴다.
   - `Full` = `BagFull`. 나머지는 `Mine`. 상인 앞이어도 가방이 비었으면 `Mine`이다.
3. **ActionController: 입력의 뜻(W3-39).** `HitArea` 입력은 이 컨트롤러만 받는다. 모드는 **누른 순간에 고정**한다.
   - `Mine`에서 눌렀으면 `MiningInput.setHeld(true, 'Touch')`로 놓을 때까지 유지한다. 홀드 중에 모드가 `Sell`·`Shop`·`Full`·`Hidden`으로 바뀌면 `setHeld(false)`만 한다(손을 뗄 때 새 모드의 동작을 하지 않는다).
   - `Sell`·`Shop`·`Full`에서 누른 입력은 `setHeld`를 부르지 않고, 뗄 때(탭) 그 모드의 동작을 한다.
   - 손가락이 `HitArea` 밖으로 나가도 같은 InputObject가 끝나거나 취소될 때까지 유지한다(`UserInputService.InputEnded`로 같은 객체인지 본다).
4. **ActionController: 판매와 상점.**
   - `NetClient.fire('Sell')`(인자 없음)은 모드가 `Sell`이고, 살아 있고(`Humanoid.Health > 0`), `DataLoaded`이고, 로딩이 닫혔고, 0.5초 잠금(`Config.Play.Ui.sellLockSeconds`)이 풀렸을 때만 보낸다. 탭·키보드 E·패드 X가 잠금 하나를 같이 쓴다. E·X는 `gameProcessedEvent`가 true면 무시한다.
   - **상인 앞에서 가방이 비었으면(`BagKg`가 0) E·X·탭에서 `Sell`을 보내지 않는다.** 로컬로 흔들기와 `toast.nothing_to_sell` 토스트만 낸다(쿨다운 3초). 터치에서는 이때 모드가 `Mine`이라 탭은 채굴 입력이다(토스트와 흔들기는 E·X에서 낸다). `Empty` 코드는 경합 때만 나온다. 서버 속도 제한과 잠금 값은 그대로 둔다.
   - 판매 성공 표시는 `SellResult.ok`로만 한다. `SellResult`·`Notify` 값을 서버에 되묻거나 다시 보내지 않는다.
   - `Shop` 탭 → `ShopController.open()`(늦게 찾는다).
5. **ActionController: `Full` 모드.** 터치 탭, PC 클릭, 패드 R2 모두 흔들기 + `ToastController.show('info', 'mine.bag_full')`를 쿨다운 3초로 낸다(PC·패드는 `MiningInput.changed(true)`를 보고).
6. **ActionController: 거리 갱신.** `FxStepper.add`로 등록한 5~10Hz(또는 자체 누적기)로 한다. 컨트롤러마다 Heartbeat를 따로 잇지 않는다.
7. **ActionController: 버튼 그리기.** `ActionButton`은 `inputMode == 'Touch'`일 때만 보인다(트리 초기값은 보임). 색: `Mine` Orange, `Full` Red, `Sell` Green, `Shop` Gold(`Base`는 그 색의 Deep). `Face` 색·`Icon`·`Label`·`AmountTag`·흔들기를 그린다. `Ring`은 T15 것이라 쓰지 않는다.
8. **입력 힌트와 말풍선(W3-36).** `TouchHint`·`KeyHint`·말풍선은 ActionController 소유다.
   - 말풍선: 전용 요소가 없어 `TouchHint`의 글자를 `mine.no_target`으로 바꿔 쓴다. `MiningController.state()`가 `HoldNoTarget`으로 0.4초 이어질 때, 누를 때마다 1번, 입력 힌트보다 우선한다.
   - 입력 힌트: `TutorialStep ≤ 1`이고 아직 스윙이 0번이면 보인다. 20초 동안 스윙이 없으면 다시 보인다(세션당 3번). 첫 스윙에 숨긴다. 첫 스윙 = `MiningController.stateChanged`가 처음 `Mining`이 되는 때.
   - PC·패드는 `KeyHint`를 쓴다(`KeyCap`은 글자 폭에 맞춰 늘리고 `KeyHint` 최대 폭은 320. 키는 `mine.hint.mouse`, `key.mouse_left`, `key.interact`, `sell.action_amount`).
   - `TouchHint`의 위치는 `ActionButton` 히트 위 16dp다(`TouchLayout.compute`가 함께 돌려준다).
9. **HudController: 사이드 메뉴(W3-35).** `Hud.Canvas.SideMenu`(`SettingsButton`·`ShopButton`·`Badge`)와 그 배치는 HudController 소유다.
   - PC·패드 배치: 앵커 (1, 0.5), 위치 (1, −12, 0.5, 0). 터치는 `TouchLayout` 값.
   - 클릭: 상점 버튼 → `ShopController.open()`(옵션 없이), 설정 버튼 → `ModalManager.open('Settings')`. `SettingsController.open`은 없는 함수다. **키보드 B와 패드 Y는 잡지 않는다**(T17 ModalManager가 잡는다).
   - 배지는 HudController 안의 한 함수에서만 쓴다. 켜짐 조건: 곡괭이 또는 가방의 다음 단계(현재 + 1)의 `unlockZone ≤ MaxZone` 속성이고 `Coins ≥ 가격`이며 아직 알린 키(`kind .. tier`)가 아닐 때. `UIState.modal == 'Shop'`이 되면 켜진 키를 알린 것으로 치고 끈다. `GuideKind` 속성이 `shop`이면 GuideController가 같은 함수로 강제로 켠다. 맥동은 동시에 2개 이하, 3번 뒤 멈추고, 이펙트 줄이기면 정적이다.
10. **HudController: 그 밖.** 코인 카운트업(코인·광석 비행 `HudFx.FlyLayer` 포함), 가방 바(60%·90%·가득), 느려짐 칩(5% 이상), 깊이 칩(`Merchant` 모델 거리, 85 / 173), Mock 배지(`Hud.Canvas.MockBadge`), `setActionChip`(구현만), 상인 이름표 `World_MerchantTag`(Adornee = 상인). 가방 가득 배너는 `BagFull`이 false → true가 될 때 `ToastController.show('banner', 'toast.bag_full')`로 낸다. CoreGui 백팩·체력바 끄기는 HudController만 하고 `pcall`로 감싸 몇 번 재시도한다. 값은 속성을 읽어 표시만 한다.
11. **`StringKey` 라벨과 간판(W3-34, W3-43).**
    - T16이 채우는 범위는 2.3의 4다. `Hud.Canvas.ObjectiveCard`, `Shop`, `Settings`의 라벨에는 쓰지 않는다.
    - 월드 간판(13종, 라벨 17개. 모두 SurfaceGui 안 TextLabel): `Workspace.Zone1` 아래를 한 번 훑어 채우고 `DescendantAdded`로 늦게 오는 것을 채운다(스트리밍으로 다시 올 때마다 다시 채운다). 언어는 `'ko'` 고정이다. `world.portal2.progress`는 `Strings.get(키, { coins = Config.Zones[2].portalCostCoins, level = Config.Zones[2].requiredTotalLevel }, 'ko')`.
    - 버전 글자(`Loading`의 `VersionLabel`): `Strings.get('settings.version', { ver = tostring(game.PlaceVersion), id = game.JobId 앞 6자(비면 'studio') }, 로케일)`. 설정 꼬리(T17)와 같은 틀이다. 키 정의는 T17이다.
12. **`UIScaler`·`TouchLayout`(W3-32).** 방식은 2.3의 7이다. 언제 `Scale`을 찾기 시작할지는 T16 안의 일이다(LoadingController도 T16이므로 로딩 화면의 배율부터 맞출 수 있다).
    - 레이아웃 점검: `TouchLayout.compute`를 캔버스 750×333(s 1.00), 693×351(s 0.923), 870×340, 683×469(s 1.5, 큰 점프 버튼), 680×320으로 부르고, 상시 요소(`StatusBlock`, `MockBadge`, `ObjectiveCard` 펼침 136, `SideMenu`, `ActionButton` 히트 128, `DepthChip`)의 사각형(트리의 실제 Size·AnchorPoint·Position + compute 결과)이 서로 겹치지 않는지 사각형 교차로 본다. `TouchHint`와 토스트 스택은 뺀다(UI 스펙 4.3이 3~6dp를 받아들였다).
    - 기대값: 750×333에서 `ActionButton` 중심 (591, 255), 히트 x 527~655·y 191~319, `SideMenu` x 682~738·y 95~227(점프 버튼 x 655~725·y 243~313). 693×351에서 중심 (526.1, 271.3), 히트 x 462.1~590.1·y 207.3~335.3, `SideMenu` x 625~681·y 105.5~237.5, `DepthChip` x 246.5~446.5.
    - 버튼 크기: `Setting_ButtonScale` 0 / 1 → k = 1.0 / 1.2. 시각 104 × k, 히트 128 × k, 중심 x = 점프 버튼 왼쪽 − 12 − 52 × k, 아래 = 점프 버튼 아래 − 6. 속성이 바뀌면 다시 배치한다. k = 1.2에서도 점검한다(오프셋을 그대로 두면 히트 153.6이 점프 버튼과 12.8dp 겹친다).
    - 점프 버튼은 엔진의 터치 GUI 안에 있다. `PlayerGui:FindFirstChild('JumpButton', true)`로 찾고 `DescendantAdded`·`AbsolutePosition` 변화로 따라간다(우리 트리가 아니라서 재귀 검색을 쓴다). 못 찾으면 대체 상수를 쓴다(작은 화면 70 / 95 / 90, 큰 화면 120 / 170 / 210. 큰 화면 판정은 min(뷰포트 X, Y) ≥ 500).
13. **LoadingController(W3-38).** `Early = true`. `NetClient.fire`·`invoke`를 쓰지 않는다(서버로 아무것도 보내지 않는다).
    - 닫힘 조건 = `DataLoaded` 속성 true + 캐릭터에 `HumanoidRootPart` + 시작 뒤 최소 1초(`loadingMinSeconds`). 'HUD 준비'는 조건으로 쓰지 않는다. 0.4초 페이드 뒤 `Loading.Enabled = false`로 끝낸다.
    - 안전망: 닫는 과정이 오류여도 `pcall` 밖에서 `Enabled = false`를 보장한다. `DataLoaded` 뒤 5초가 지나면 강제로 닫는다.
    - 10초(`loadingSlowSeconds`)가 넘으면 `Loading.Canvas.Backdrop.SlowLabel`(`loading.slow`)을 켠다. 팁은 `loading.tip.1`~`4`를 3초마다 돌린다.
    - **남의 컨트롤러를 부르지 않는다(W3-68).** 로딩 중 채굴 입력(패드 R2는 가림막이 막지 못한다)은 `MiningInput`이 `PlayerGui.Loading.Enabled`를 직접 읽어 억제한다. 그래서 `Enabled = false`로 끝내는 것이 곧 억제를 푸는 것이다(위 안전망이 이것을 보장한다). 페이드하는 0.4초 동안은 아직 `Enabled == true`라 채굴이 억제된다.
14. **ToastController(W3-10).** `Notify`와 `show`는 같은 큐다: 동시 3개, 같은 key는 1.5초 안에 합친다, 우선순위는 error > banner > goal > success > warn > info. 큐는 순수 로직으로 뺀다.
    - **goal 종류의 중복 구분값은 key와 `params.id`를 함께 쓴다**(단계가 다르면 합치지 않는다. 앞질러 만족한 단계의 연쇄 축하가 사라지지 않게).
    - `goal`: 템플릿 `Toasts.Templates.ToastGoal`. 제목은 `toast.step_done`. 보상 칩은 `params.n > 0`일 때만 켜고 글자는 `toast.reward`에 `n`을 넣는다. `goal_done`을 재생한다. 받는 모양은 `Notify('goal', 'toast.step_done', { n, id, i, total })`다.
    - `banner`: 템플릿 `ToastBanner`. 제목 `Strings.get(key .. '.title')`, 부제는 `key .. '.sub'`가 `Strings.has`면 그것. `.title` 키가 없으면 key 하나를 제목에 쓴다(예: `toast.soon_zone`).
    - 그 밖: `ToastSmall`(아이콘은 종류별). `Notify('info', 'goal.skip')`은 이것으로 그린다.
    - `registerRenderer(kind, fn)`이 있으면 그것이 먼저다(`fn(key, params)`가 nil을 돌려주면 기본 토스트).
    - 목표 달성 토스트가 같은 순간의 판매 영수증과 겹치면 0.6초 미룬다.
15. **SellReceipt.** `World_SellReceipt`(약 2초). 줄은 가치 높은 순으로 클라이언트가 정렬한다. 성공은 `sell_cha`. 실패: `TooFar` → `toast.merchant_far`, `Empty` → `toast.nothing_to_sell`, 나머지 → `error.generic`. 실패는 모두 `ui_deny` + 버튼 흔들기(흔들기는 ActionController가 한다).
16. **GuideController.** `GuideKind`·`GuideTarget` → 화살표, 핀(`World_GuidePin`), 비콘(`Workspace.ClientFx` 안의 파트). 14스터드(`guideNearHide`) 안에서는 숨긴다. **`UIState.guideOn`이 false면 끈다**(`Setting_Guide` 속성을 직접 읽지 않는다). `GuideKind`가 `shop`이면 위 9의 배지 함수로 상점 버튼을 강조한다. 가방이 가득이면 상인 쪽 안내는 이 컨트롤러 안에서 `BagFull` 속성으로 처리한다. `setOverride`는 구현만 한다(숫자가 클수록 먼저, `kind`가 nil이면 해제).
17. **FxStepper.** 30Hz 공용 루프(`add`·`remove`). `Workspace.ClientFx`를 2.3의 10대로 만든다.
18. **효과음(W3-42).** `Init`에서 `sell_cha`, `bag_full`, `ui_click`, `ui_open`, `ui_close`, `ui_deny`, `ui_tick`, `goal_done`을 등록한다(T17이 `ui_open`·`ui_close`·`ui_click`·`ui_deny`를 재생만 한다).
19. **`Strings.Hud` 48키(ko·en).** `common.close`·`ok`·`on`·`off`·`soon`·`loading`(6), `hud.coins`·`bag`·`shop`·`settings`·`mine`·`sell`·`full`·`mock`·`depth.entrance`·`depth.mid`·`depth.deep`(11), `bag.kg`·`full_label`·`slow`(3), `toast.bag_full.title`·`bag_full.sub`·`not_enough_coins`·`nothing_to_sell`·`merchant_far`·`buy_ok`·`buy_fail`·`busy`·`step_done`·`reward`·`soon_zone`(11), `error.generic`(1), `guide.merchant`·`first_rock`·`deep`·`portal`·`sell_here`·`dist`·`toggle`(7), `zone.enter`(1), `sell.merchant_name`·`action`·`action_amount`·`key_hint`·`empty`·`done`·`row`·`more`(8). 문구는 UI 스펙 8.2·8.4·8.5 그대로다. `toast.not_enough_coins`·`buy_ok`·`buy_fail`·`busy`·`soon_zone`과 `guide.toggle`은 T17이 화면에 쓰지만 정의는 T16 몫이다.

**(나) 정보보안 조건**: 공통-1, 공통-2 (b), T16-1~T16-5. PM 결정으로 바뀐 조건은 없다. T16-1에는 위 4의 '빈 가방이면 보내지 않는다'(W3-39)가 더해진다. T16-3은 W3-41과 같다.

**(다) Edit 자체 점검에 더할 사례**

- `UIScaler.compute`: 844×390 터치 1.00, 640×360 터치 0.923, 788×675 PC 0.9375(`UiScale` 0 / 1 / 2에서 0.84 / 0.94 / 1.08).
- actionMode 순수 함수: 상인 앞 빈 가방 → `Mine`, 가판 앞 → `Shop`, 모달 → `Hidden`, 로딩 → `Hidden`, 상인·가판 겹침 → `Sell`, 채광 중 가판 근처 → `Mine`, 가득 → `Full`.
- 입력의 뜻: 홀드 중 모드가 바뀌면 `setHeld(false)`만 불리고 `Sell` 전송 0. `Sell`·`Shop`·`Full`에서 누르면 `setHeld` 호출 0.
- 호출 표: `Sell`은 인자 없음, 사망·로딩·모달·빈 가방에서 0건, 0.5초 잠금. 검증기 거절 0, 버킷 3/1에서 0.5초 간격 3번 드롭 0, 직접 호출 줄 0.
- 토스트 큐: 동시 3, 1.5초 합침, 우선순위, goal은 `id`가 다르면 합치지 않음, `n = 0`이면 보상 칩 숨김, `.title` 없는 배너.
- 레이아웃: 위 12의 다섯 캔버스와 k = 1.2에서 겹침 0, 기대값과 대조.
- 로딩: 닫힘 조건, 오류가 나도 `Enabled = false`, 5초 강제 닫힘, MiningInput이 없어도 닫힘.
- 배지 조건, 입력 힌트(20초·3번), 간판 17라벨이 ko로 채워지는지, `Strings.Hud` 48키 ko·en, 로컬 파트 물리.
- 소스에서 `Hud.Canvas.ObjectiveCard`를 쓰지 않는지, B·Y 키를 잡지 않는지.

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① ActionController(모드 우선순위, 탭과 홀드의 뜻, 판매 가드, `HitArea` 단일 소유) ② `TouchLayout`·`UIScaler`(겹침 0, 점프 버튼 찾기, 버튼 크기, 소수 배율)와 Hud 소유 경계(`SideMenu`·배지·`TouchHint`·`KeyHint`) ③ LoadingController(닫힘 보장. 한 번 틀리면 모든 플레이어가 로딩 화면에 갇힌다)와 토스트 규칙(큐·배너·goal).
- 검수: 캔버스 겹침 표를 기대값과 대조(844×390과 640×360의 사각형을 덤프 치수와 배율 식·대체 상수로 다시 계산), 호출 표(`Sell` 인자 없음, 사망·로딩 때 0), T16이 `ObjectiveCard`를 쓰지 않는지, 로컬 파트 물리, 문구 48키, 간판 13키·17라벨 채우기와 `DescendantAdded`, `loading.brand`, CoreGui `pcall` 재시도, Early 컨트롤러가 `NetClient.fire`를 안 쓰는지, `Start`가 곧 돌아오는지, `World_*` 이름 셋이 스펙 그대로인지.

**(마) T18로 넘길 확인**

- G-03 로딩: 1초 이상, 0.4초 페이드, 닫힌 뒤 ActionController가 `Hidden`에서 풀림, 핫바·체력바 없음. 10초 지연 문구는 `QA_BOOT_DELAY`를 길게 준 회차에서 본다.
- G-04: 입력 힌트(`TouchHint`·`KeyHint`)가 첫 스윙 전에 보이고 첫 스윙에 숨는다. 20초 무스윙이면 다시(세션당 3번).
- G-08 판매: 상인 12스터드 안 + `BagKg > 0`일 때만 Sell 모드, 탭·E·X, 영수증 약 2초. 홀드하며 상인 쪽으로 걸어가 모드가 바뀌어도 손을 뗄 때 판매가 나가지 않는다. 빈 가방으로 E 10번에 `REMOTE_RATELIMITED` 0.
- 가판 근처(E05 패치): 터치 버튼이 `Shop`으로 바뀌어 채굴이 막히지 않는지, 캐는 중이면 `Mine` 유지인지. 상인–가판 겹침 구간에서 `Sell`이 우선인지.
- G-07: 가득 배너, 버튼 빨강, 상인 안내.
- G-14 모바일(에뮬레이터 844×390, 640×360): 히트 128, 상시 요소 겹침 0(Edit 값과 대조), 버튼 크기 1.2에서 점프 버튼과 겹침 0, 점프 버튼 추적과 리스폰 뒤 재배치.
- G-15: 판매·상점 모드의 탭에서 '광석에 가까이 가세요' 0. 채팅 입력 중 e에 반응 없음.
- G-20: 멀리 있는 목표에서 안내가 `GuideTarget`을 가리킨다. 간판이 스트리밍으로 다시 올 때마다 한국어로 채워진다.
- 사이드 메뉴의 상점·설정 버튼, 배지. 목표 달성 토스트의 보상 칩. 화면에 ⟨키⟩와 빈칸 0.
- 효과음 14키가 모두 등록됐고(중복 등록 경고 0) 임시음이 실제로 난다. `Setting_Sfx = 0`이면 무음.
- HUD 위쪽 막대가 가까운 문 간판을 가리는지(웨이브 2 결정 8.5의 7).

### T17 클라이언트 상점·목표·설정 UI

- 만드는 것: `SettingsController`(5), `ModalManager`(14), `ShopController`(60), `ObjectiveController`(62), `Strings.Shop`·`Objective`·`Settings`. 예상 약 2,300줄.
- 내놓는 것: 2.4 (4)의 ShopController·ModalManager·ObjectiveController 줄, `UIState`의 `modal`과 `lowFx`·`guideOn`·`userScale`·`locale`, 효과음 `ui_buy`, 문구 56키(보조 줄 2키 포함).
- 쓰는 것: `NetClient`(`invoke('ShopBuy', kind, tier)`, `fire('SettingsSet', key, value)`, `on`으로 `Notify`), 속성(`Coins`, `PickaxeTier`, `BagTier`, `MaxZone`, `BagKg`·`BagCapacity`, `TutorialStep`·`TutorialProgress`·`TutorialRewardLeft`, `Setting_*`), `MiningInput.setSuppressed`(T15), `ToastController.show`(T16), T16이 등록한 효과음(`ui_open`·`ui_close`·`ui_click`·`ui_deny`)과 문구(`toast.*`, `guide.toggle`).
- UI 스펙 인용 범위는 5.7~5.9다(브리프의 5.6은 판매 영수증이라 T16 몫이다).

**(가) 더하거나 고치는 지시**

1. **ModalManager(W3-35, 조건 T17-3).**
   - `open(name)`의 `name`은 `'Shop'`·`'Settings'`다. 한 번에 하나: 다른 모달이 열려 있으면 먼저 닫고 연다. 열 때 `ModalDim.Enabled = true`, 해당 ScreenGui 켜기, `UIState.set('modal', name)`, `MiningInput.setSuppressed('Modal', true)`(늦게 찾는다). 닫을 때 반대로 한다. **닫을 때는 오류·`Destroying`을 포함해 반드시 `setSuppressed('Modal', false)`를 부른다.**
   - 닫기: 패널의 X(`CloseButton.HitArea`), 딤 탭, 키보드 B, 패드 B. 키보드 B는 모달이 있으면 닫고 없으면 `ShopController.open()`을 부른다. 패드 Y는 상점 열기다. 이 키들은 ModalManager만 잡는다(T16은 B·Y를 잡지 않는다). `gameProcessedEvent`가 true면 무시한다.
   - 패드: `GuiService.AutoSelectGuiEnabled`는 ModalManager만 다룬다. 카드·탭은 Selectable이고 선택 테두리는 카드 둘레 8dp 안에 둔다(넘으면 스크롤러에서 잘린다).
   - `actionMode`는 쓰지 않는다(ActionController가 `UIState.modal`을 보고 `Hidden`으로 정한다). `Hud.Canvas.SideMenu`를 건드리지 않는다.
2. **ShopController: 카드와 탭.** 탭 id는 소문자 `pickaxe`·`bag`이고 리모트의 `kind`는 대문자로 시작하는 `Pickaxe`·`Bag`이다(바꿔 보낸다). `Tab_Pickaxe`(LayoutOrder 1)·`Tab_Bag`(2)가 이미 있으니 복제하지 않고 그것을 쓴다. 카드는 `Config.Pickaxes`·`Config.Bags`로 그린다(카드 6상태). Next 카드는 키우지 않고 Pulse는 `NextRibbon` 하나에만 건다. 가격·상태는 표시만 하고 판정은 서버 코드를 따른다.
3. **ShopController: `open(opts)`의 기본 탭(W3-40).** 옵션이 없으면 현재 목표 단계의 guide(`kind = 'shop'`)의 `tab`·`tier`를 먼저 쓴다(`TutorialStep`과 `Config.getObjectives()`로 찾는다). 없을 때만 UI 스펙 5.7.1 순서(살 수 있는 다음 단계가 있는 탭 → 마지막에 본 탭 → 곡괭이)를 쓴다. 예: 목표 4단계(천 가방)에서 코인이 35면 가방 탭이 먼저 열린다.
4. **ShopController: 미리보기(W3-40).** Tool을 그대로 복제하지 않는다(허용 목록의 정밀 클래스라 UNLISTED가 된다). 빈 Model을 만들고 `ReplicatedStorage.Assets.Pickaxes.Pickaxe_0N`의 자식(`Handle`·부품·WeldConstraint)만 Clone해 ViewportFrame에 넣는다. `Pickaxe_03` 이후 Tool은 없으니 Soon 카드는 `IconSlot`에 `IconKit.build('Pickaxe', 48)`을 쓴다. 가방 카드는 `IconKit` 평면 아이콘이다. 동시 ViewportFrame은 4개 이하.
5. **ShopController: 구매(조건 T17-2, W3-40).**
   - `NetClient.invoke('ShopBuy', 'Pickaxe' 또는 'Bag', 현재 + 1)`만 보낸다. **현재 단계 = max(속성 `PickaxeTier`·`BagTier`, 마지막 성공 응답의 `tier`)**다(속성이 응답보다 늦게 올 수 있다). 응답이 오기 전에 미리 올려 잡지 않는다.
   - 응답을 기다리는 동안 모든 구매 버튼을 잠근다(바쁨 표시). `NetClient.invoke`의 3초 제한에 걸리면 `toast.buy_fail`로 풀고 속성값으로 다시 계산한다.
   - 시간 초과·`ServerError`·`RateLimited`에도 자동으로 다시 보내지 않는다(사용자가 다시 눌러야 한다). 응답이 nil이거나 표가 아니거나 `code`가 문자열이 아니면 `ServerError`로 본다. 성공 표시는 응답 `ok`로만 한다.
   - 성공하면 `ui_buy`를 재생하고 남은 코인을 응답의 `coins`로 바로 보여 준다. 실패는 코드별 문구를 쓴다(`NoCoins`는 부족액).
   - `Equipped`·`Owned`·`Soon`·`Locked`·`Maxed` 카드에는 구매 버튼이 없다(아무것도 보내지 않는다).
6. **ShopController: Fit(W3-32).** `Fit = min(1, (캔버스 폭 − 16) / 640, (캔버스 높이 − 16) / 320)`. 캔버스 dp는 `Shop.Canvas.AbsoluteSize ÷ Shop.Canvas.Scale.Scale`로 계산하고 `Canvas.AbsoluteSize`가 바뀔 때 다시 계산한다. `UIScaler`를 부르지 않는다. `Scale` 값은 읽기만 한다.
7. **ObjectiveController: 데이터로만 그린다.** `Config.getObjectives()`·`getObjectivesId()`만 읽고 단계 id를 코드에 쓰지 않는다(9단계와 14단계가 모두 데이터만으로 동작해야 한다).
   - 단계 문구 = `Strings.get(text.key, { goal = Format.coins(check.atLeast) }, 로케일)`. `text.altWhenOff` 패키지가 켜져 있지 않으면 `text.altKey`를 쓴다.
   - 배지 = `obj.header`에 `{ i = 현재 번호, n = 단계 수 }`. 보상 칩 = `min(step.reward, TutorialRewardLeft 속성)`, 0이면 칩을 숨긴다.
8. **ObjectiveController: Row3 규칙(W3-40).** UI 스펙 5.8.3의 '진행 표시' 열은 단계 데이터에 없으므로 `check.path`로 정한다. 가격 칩 요소는 만들지 않는다.

   | `check.path` | Row3 |
   |---|---|
   | `Stats.TotalOres`, `Stats.OreCounts.*`, `Zones.TeaserPeak` | 진행 막대 = `min(TutorialProgress, 목표) / 목표`, 숫자 '현재/목표' |
   | `Stats.BagFulls` | 진행 막대 = `BagKg / BagCapacity`, 숫자 `Format.kg(현재)`/`Format.kg(용량)` |
   | `Gear.BagTier`, `Gear.PickaxeTier`(구매 단계) | 진행 막대 = `min(Coins / 가격, 1)`, 숫자 `Format.coins(Coins)`/`Format.coins(가격)`. 가격 = `Config.Bags` 또는 `Config.Pickaxes`의 `[atLeast].priceCoins` |
   | 그 밖(`Stats.SalesCount`, `Stats.OneHits`) | 진행 막대를 숨기고 `NextPreview`('다음: 다음 단계 문구'). 마지막 단계면 숨긴다 |
9. **ObjectiveController: 첫 값과 종료 카드.** 첫 값은 `TutorialStep`·`TutorialProgress`·`TutorialRewardLeft` 속성을 직접 읽고 신호를 잇는다. `TutorialStep` = 단계 수 + 1이면 종료 카드다(문구 `obj.done_all`, 보조 칩 `obj.save_portal.sub`, 5초 뒤 접힘).
10. **ObjectiveController: 높이와 접힘.** 트리 초기 상태는 `SideLine`이 숨어 있는데 크기 136·Footer y 100이다. `Start`에서 카드 속성 `HeightExpandedNoSide`(120)·`FooterYNoSide`(84)로 맞춘다. `SideLine`이 켜지면 `HeightExpanded`·`FooterY`를 쓴다. 값은 코드에 쓰지 말고 카드 속성에서 읽는다. 접힘(`HeightCollapsed` 36): `Header` 줄에 'i/n + 현재 문구 한 줄'을 보인다(문구 라벨을 `Header` 줄로 옮기고 글자 14). 접힘 상태는 세션 동안 기억하고, 새 단계가 시작되면 3초 동안 자동으로 펼친다.
11. **ObjectiveController: `ActionChip`.** 현재 단계의 `guide.kind`가 `shop`이면 라벨 `obj.open_shop`, 누르면 `ShopController.open({ tab = guide.tab, highlight = guide.tier })`. `none`이면 칩을 숨긴다. 그 밖에는 라벨 `guide.toggle`, 누르면 길 안내 설정(`Guide`)을 켜고 끈다. 이 전송은 SettingsController의 같은 디바운스 경로로 보낸다(같은 키를 보내는 곳은 하나다).
12. **ObjectiveController: 축하(W3-10).** `Notify('goal', 'toast.step_done', { n, id, i, total })`를 받았을 때만 카드 축하(흰 띠, 체크 팝)를 한다. **속성 변화만으로는 축하하지 않는다**(조용한 연쇄·접속 직후와 구분하려는 것이다. 속성이 바뀌면 조용히 다시 그린다). 토스트는 T16이 낸다. 건너뛰기는 T16의 작은 토스트뿐이다. **전체 완료로 바뀌는 순간**에 `ToastController.show('banner', 'toast.soon_zone')`를 한 번 부른다(접속 때 이미 완료 상태였으면 부르지 않는다. 서버는 이 토스트를 보내지 않는다).
13. **ObjectiveController: 보조 줄.** `side.requires` 패키지가 `Config.isPackageEnabled`일 때만 그린다. 리졸버(`registerSideResolver`)가 있으면 그것이 돌려준 키·매개변수, 없으면 `side.key`, 키가 nil이면 `SideLine`을 숨긴다. `refreshSide()`와 `TutorialStep`·`TutorialProgress` 변화 때 다시 그린다. 1주 차에는 패키지가 꺼져 있어 보조 줄이 나오지 않는다(사례는 가짜 리졸버로 본다).
14. **SettingsController: `UIState` 네 값(W3-33).** 2.3의 5대로 이 컨트롤러만 쓴다. 대응: `lowFx` = (`LowFx` == 1), `guideOn` = (`Guide` == 1), `userScale` = `UiScale` 0 / 1 / 2 → 0.9 / 1.0 / 1.15, `locale` = `Strings.resolveLang(로케일, Language 값)`. `Init`에서 속성으로 맞추는 일은 전송을 일으키지 않는다. `UIState.modal`이 `'Settings'`가 될 때 행을 다시 그린다.
15. **SettingsController: 행.** `Rows.Row_<Names.Setting 키>` 7개와 1:1이다. 토글(`LowFx`·`Sfx`·`Guide`·`Music`)은 `Config.Play.Settings.keys[키].max == 1`, 분할(`Language` 3칸, `UiScale` 3칸, `ButtonScale` 2칸)은 `Opt_<값>` 버튼이다. 행은 사용자가 누른 값을 바로 보여 주고, 서버 속성이 바뀌면 그 값으로 다시 맞춘다.
16. **SettingsController: 전송(W3-45, 조건 T17-1).**
    - `SettingsSet(키, 정수)`의 값은 그 키의 min~max 정수만이다.
    - 같은 키는 1초 디바운스(`Config.Play.Ui.settingsDebounceSeconds`). 모든 키를 합쳐 보내는 간격은 0.2초 이상이다. 대기 값은 키별 최신 하나만 두고 하나씩 내보낸다.
    - 큐는 서버 버킷(burst 5, 초당 1)을 같은 식으로 세어, 보낼 몫이 1 미만이면 찰 때까지 기다렸다 보낸다(여유를 두어 로컬 용량은 4로 잡는다). 0.2초 간격만으로는 여러 키를 계속 만질 때 드롭이 난다(W3-67).
    - 마지막으로 보낸(또는 처음 받은) 값과 같으면 보내지 않는다. 패널을 열 때와 접속 때는 보내지 않는다.
    - 디바운스와 큐는 가짜 시계를 받는 순수 로직으로 뺀다.
17. **SettingsController: 즉시 반영의 범위(W3-33).** 이펙트 줄이기·언어·UI 크기·길 안내는 `UIState`로 바로 반영한다. **플레이어 속성을 로컬로 쓰지 않는다**(클라이언트 보고의 `LocalPlayer:SetAttribute`는 쓰지 않는다). 효과음과 채굴 버튼 크기는 서버 속성이 돌아온 뒤(약 1초) 반영된다.
18. **SettingsController: 숨김과 치수(웨이브 2 결정 W2-60).** `Row_ButtonScale`은 `UIState.inputMode == 'Touch'`일 때만 보인다(`inputMode` 변화를 구독한다. 숨기면 줄 창 아래에 한 줄만큼 빈칸이 남는 것은 받아들인다. DZ 고치기 뒤 58dp). `Row_Music`은 계속 `Visible = false`다. 패널 높이·`SizeLimit`·`Fit`은 건드리지 않고 치수 숫자(413, 415)를 코드에 쓰지 않는다. 치수 점검은 '줄 창 높이 ≥ 내용 높이'로 한다.
19. **`StarterGui.Settings`는 웨이브 초반에 한 번 다시 만들어진다(W3-01).** DZ가 최대 높이를 413에서 415로 올린다. Edit에서 읽다가 없으면 15초쯤 뒤 다시 읽는다. 한 점검 안에서 한 번만 읽어 Clone한다.
20. **버전 글자(W3-43).** 설정 꼬리의 `VersionLabel` = `Strings.get('settings.version', { ver = tostring(game.PlaceVersion), id = game.JobId 앞 6자(비면 'studio') }, 로케일)`. 로딩 화면(T16)과 같은 틀이다.
21. **`StringKey` 라벨(W3-34).** `Hud.Canvas.ObjectiveCard`, `Shop`, `Settings`(템플릿 복제본 포함)의 라벨을 T17이 채우고 `UIState.changed('locale')`에서 다시 채운다.
22. **효과음(W3-42).** `Init`에서 `ui_buy`만 등록한다. `ui_open`·`ui_close`·`ui_click`·`ui_deny`는 T16이 등록한 것을 재생만 한다.
23. **`Strings` 세 모듈(ko·en).**
    - `Strings.Shop` 23키: `shop.title`, `shop.tab.pickaxe`, `shop.tab.bag`, `shop.tier`, `shop.stat.damage`, `shop.stat.interval`, `shop.stat.dps`, `shop.stat.capacity`, `shop.stat.carry`, `shop.state.equipped`, `shop.state.owned`, `shop.state.next`, `shop.state.locked_order`, `shop.state.locked_zone`, `shop.state.soon`, `shop.state.maxed`, `shop.buy`, `shop.need_more`, `shop.one_hit`, `shop.hits`, `shop.hint.affordable`, `shop.pending`, `shop.bought`.
    - `Strings.Objective` 17키: 단계 9개 `obj.first_ore`, `obj.fill_bag`, `obj.first_sell`, `obj.buy_bag2`, `obj.buy_pick2`, `obj.one_hit`, `obj.buy_bag3`, `obj.deep_copper`, `obj.save_portal`(BootCheck `ObjectiveText` 행이 이 9개를 본다), 그리고 `obj.header`, `obj.next`, `obj.progress`, `obj.done_all`, `obj.open_shop`, `obj.save_portal.sub`, 보조 줄 틀 `obj.side.cache`, `obj.side.cache.done`.
    - 보조 줄 문구(W3-30): ko '숨은 보물 {n}/4 · {hint}', '숨은 보물을 모두 찾았어요! ({n}/4)', en 'Hidden treasure {n}/4 · {hint}', 'All hidden treasures found! ({n}/4)'.
    - `Strings.Settings` 16키: `settings.title`, `settings.lowfx`, `settings.lowfx.desc`, `settings.sfx`, `settings.music`, `settings.ui_scale`, `settings.opt.small`, `settings.opt.normal`, `settings.opt.large`, `settings.button_size`, `settings.language`, `settings.language.auto`, `settings.language.ko`, `settings.language.en`, `settings.guide`, `settings.version`. `settings.button_size`의 한국어는 '채굴 버튼 크기'만 쓴다(영어 'Mine button size'. 스펙 표의 괄호 설명은 문구가 아니다).
    - `Strings.Objective`는 9단계 키가 다 찬 뒤에 부모에 붙인다(반쯤 찬 채 붙으면 BootCheck `ObjectiveText` 행이 FAIL이다).

**(나) 정보보안 조건**: 공통-1, 공통-2 (b), T17-1~T17-5. 아래는 PM 결정으로 읽는다.

| 조건 | 이렇게 읽는다 |
|---|---|
| T17-1 | W3-45와 같다(0.2초 이상). 위 16의 버킷 대기는 그 위에 더한 것이다(8장 3번) |
| T17-2 | '속성이 보여 주는 현재 단계 + 1'은 'max(속성, 마지막 성공 응답의 `tier`) + 1'로 읽는다(W3-40). 응답 전에 미리 올려 잡는 것은 여전히 금지다 |
| T17-5 | 등록하는 효과음은 `ui_buy` 하나다(W3-42) |

**(다) Edit 자체 점검에 더할 사례**

- 상점 카드 상태 순수 함수(6상태), 기본 탭(목표 4단계·코인 35 → 가방 탭), 현재 단계 = max(속성, 응답).
- 구매 흐름: 대기 중 잠금, 3초 제한, 가짜 `invoke`가 nil·표 아님을 돌릴 때 `ServerError`, 자동 재전송 0, 구매 버튼이 없는 카드에서 전송 0.
- 미리보기: `Pickaxe_01`·`02`를 Model로 복제한 결과에 Tool 클래스 0, 3단계는 Soon 폴백.
- Fit: 캔버스 750×333, 693×351, 680×320.
- 목표 표시 순수 함수: Row3의 네 갈래, 보상 칩 `min(보상, 남은 지급액)`과 0일 때 숨김, 대체 문구(가짜 단계 + 패키지 켜짐·꺼짐 → key·altKey), 14단계 가짜 표로도 동작.
- 리졸버 5사례: 등록 → 키·매개변수 / 미등록 → `side.key` / nil → 숨김 / 패키지 꺼짐 → 없음 / 값이 바뀐 뒤 `refreshSide()` → 갱신.
- 종료 카드와 `toast.soon_zone` 1번(접속 때 이미 완료면 0번). goal 알림이 올 때만 축하.
- 높이: `SideLine` 없음 120 / 84, 있음 136 / 100(속성에서 읽는지).
- 설정: 디바운스·간격·버킷 순수 로직(여섯 키를 계속 바꿔도 버킷 5/1에서 드롭 0, 같은 값은 안 보냄, 열 때 0건), 키별 범위, `UIState` 네 값의 대응, `Row_ButtonScale` 숨김.
- 모달: 열 때 `setSuppressed('Modal', true)`, 닫을 때와 오류 중 닫힘에서 false.
- 호출 표(`ShopBuy`의 kind·tier, `SettingsSet`의 key·value 범위)와 검증기 거절 0, 직접 호출 줄 0.
- 문구 56키 ko·en, Core 키 미정의, `BootCheck.objectiveRow(Config, Strings 사본, Strings 사본 컨테이너)` pass.
- 소스에서 `Hud.Canvas.SideMenu`를 쓰지 않는지, 패널 치수를 쓰지 않는지, `SetAttribute`가 없는지.

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① ShopController의 카드 6상태와 구매 흐름(3초, 대기, 현재 + 1, Soon 폴백, Model 미리보기)과 Fit ② ObjectiveController의 데이터 구동(9·14단계, altKey, 리졸버와 `refreshSide`, 높이와 Footer 전환, 조용한 갱신, Row3 규칙) ③ SettingsController(`UIState` 쓰기 주체, 디바운스와 전송 큐, 행 7개 대응, 버튼 크기 행 숨김).
- 검수: 호출 표와 검증기 거절 0, `Strings.Objective` 9키 → `objectiveRow` pass, 점검과 소스에서 Tool 클래스 인스턴스가 DataModel에 안 생기는지, 상점 선택 테두리 8dp, 패널 치수를 코드에 안 쓴 것, `SideMenu`를 안 쓴 것, 문구 56키와 Core 키 미정의, 플레이어 속성을 쓰지 않는 것, B·Y 키 처리가 ModalManager 한 곳인지.

**(마) T18로 넘길 확인**

- G-09 상점: 카드 6상태, 곡괭이 3단계 Soon(아이콘 폴백), 구매 3초 제한과 대기 표시, `NoCoins` 부족액 문구, 구매 직후 속성이 늦어도 같은 단계를 다시 보내지 않는다, 배지, 가판 앞 맥락 버튼.
- G-11 목표: 9단계 카드(Row3 규칙, 높이 120 / Footer 84), `ActionChip`(상점 열기 / 길 안내 토글), 목표 달성 때 카드 축하, 종료 카드와 `toast.soon_zone` 1번. 14단계 전환에서의 카드 확인은 T19다.
- G-13 설정: 이펙트 줄이기·언어·UI 크기·길 안내는 바로 반영(언어는 `StringKey` 라벨이 모두 다시 채워진다), 효과음·버튼 크기는 약 1초 안에 반영, 재접속 뒤 유지, 같은 키 연타와 서로 다른 키를 빠르게 눌러도 `REMOTE_RATELIMITED` 드롭 0, PC에서 5줄(버튼 크기 숨김)·음악 줄 숨김, 패널 최대 높이 415.
- G-14: 상점 Fit(844×390, 640×360). 상점 Halo·`NextRibbon`이 8dp 안.
- G-15: 모달이 열리면 `MineStop`, B·Y·패드 B, 딤 탭, 채팅 입력 중 b에 반응 없음.
- G-27: 상점 미리보기에 Tool 클래스가 없다.
- 설정 패널이 788×675에서 스크롤 없이 6줄, `UiScale` 0 / 1 / 2(s 0.84 / 0.94 / 1.08)에서도 스크롤 막대 없음.

### DZ 디자인 묶음: 넘긴 고치기 + Z5b 숨은 상자 키트

- 한 에이전트가 한다. 맡은 Studio 경로: `Workspace.Zone1.Plaza`(`30_plaza` 다시 실행), `StarterGui.Settings`(`50_settings` 다시 실행), `Workspace.Zone1.Secrets`(새 폴더, `45_secrets`).
- 만드는·고치는 레포 파일은 2.5의 design 줄 그대로다.
- 내놓는 것: 키오스크 벽 높이, 설정 패널 최대 높이 415, 상자 키트(Z5a가 웨이브 5에 쓴다). 웨이브 3 안에서 이 결과에 기대는 작업은 없다(T13은 키오스크 모양에, T17은 패널 치수에 기대지 않는다).

**(가) 더하거나 고치는 지시**

1. **순서(W3-01).** ① 넘긴 고치기 셋을 맨 먼저 한다(되도록 시작 20분 안. 다른 작업이 광장과 설정 패널을 읽는다) → ② `45_secrets` → ③ `99_validate` 최종 한 번. `Workspace.Zone1.Plaza`·`TempPhase1`·`SpawnLocation`과 `StarterGui.Settings`를 지웠다 만드는 일은 한 번의 호출로 짧게 한다. 이 세 곳 아래에 다른 작업이 넣은 인스턴스가 없어야 한다(있으면 보고한다). 워크플로에는 중간 보고가 없으니 고치기를 끝낸 시각을 끝 보고의 `numbers`에 적는다(8장 13번).
2. **고치기 1: README 표기(V2d-5).** design `build/README.md` '웨이브 2d' 표 넷째 줄(142줄)의 첫 칸 'D7 곡괭이 축 설명(W2-54)'을 'W2-54 곡괭이 축 설명'으로 고친다(D7은 간판 뒷면이다).
3. **고치기 2: 키오스크 벽(W3-51).**
   - 식: 벽 윗면 ≥ 가까운 설 수 있는 가장 높은 면 + 점프 실측 8.8 + 2. `Base`(윗면 1.2)만 보면 12.0, `Gate/Tower_Base`(중심 (14, −26), 윗면 2.3)까지 보면 13.1이다. **13.2로 한다.**
   - `30_plaza.luau`: `local WALL_BOTTOM, WALL_TOP = 3.55, 13.2`로 하고 뚜껑 윗면은 `LID_TOP = 8.15`로 따로 상수를 둔다. 벽은 크기 0.9 × 9.65 × 2.7, 중심 상대 y = (3.55 + 13.2) / 2 − 0.7 = 7.675(월드 8.375). 뚜껑은 `D(booth, 'Barrier_Lid', 7.0, 0.3, rel(bFr, 0, LID_TOP - 0.15 - 0.7, 0), ...)`로 지금과 같은 자리다(윗면 8.15). 규칙 값(태그 `BarrierOnly` 하나만, `CanCollide = true`, `CanQuery = false`, 투명 1)과 개수 9(`Barrier_Wall1`~`8`, `Barrier_Lid`)는 그대로다. 134줄 근처의 '(지붕 위에 서는 것은 막지 않는다)' 주석을 지운다.
   - `99_validate.luau`의 키오스크 행: '뚜껑 윗면 = 벽 윗면' 검사를 '뚜껑 윗면 = 8.15(= `Roof1` 윗면)이고 ≤ 벽 윗면 − 4'로 바꾼다. 같은 행에 '벽 윗면 ≥ 가까운 충돌 면(반경 16 안, `Base`·카운터·`Barrier` 제외)의 최고 윗면 + 8.8 + 2'를 계산해 넣는다(행을 따로 늘리지 않는다. PASS 개수는 그대로).
   - `tools/kiosk_leak_check.luau`: `YTOP`을 12.5에서 15.0으로 올려 한 번 다시 돌린다. 기대: 실제 모양 안으로 들어간 칸 0이 두 줄, 뚜껑을 뺀 대조와 벽을 뺀 대조는 계속 샌다.
   - `30_plaza`는 두 번 돌려 해시가 같은지 본다. Plaza 해시만 바뀌고(인스턴스 132 그대로) `TempPhase1` `5930bf4c/116`, SpawnLocation, 다른 폴더의 해시는 그대로여야 한다.
   - 레벨 디자인 본문 `docs/zone1-level-design.md` 2.3.2(329~336줄)를 **직접 고친다**(v0.2.5): 벽 y 3.55~13.2, 뚜껑은 8.15 그대로, 점프 실측 8.8, '지붕 위에 서지 못한다(W2-56)', 변경 기록 한 줄. 키오스크는 T05 키트라 본문에 쓴다. 워크플로 프롬프트의 '레벨 디자인 본문은 직접 고치지 않는다'는 상자 설명에만 해당한다.
4. **고치기 3: 설정 패널(W3-52).**
   - `ui/50_settings.luau`: `local SLACK = 2`를 더해 `PANEL_MAX_H = HEAD_H + ROWS_H + FOOT_H + Sh.Lip + SLACK`(= 415). 머리 주석의 413(2곳)을 415로, '캔버스 높이 429 이상'을 431로 고치고, 줄 창 설명에 '여유 2dp(Rows 창 338 = 내용 336 + 2)'를 더한다. 꼬리 칸 위치 `(0, 0, 1, -28)`는 그대로다(줄 창만 2dp 길어진다).
   - `ui/99_validate.luau`: 4b 블록의 `maxH`에 `SLACK`(2)을 더하고, 205줄 `if H < 429 and not scroll`을 `H < maxH + 16`으로 바꾼다(글자로 박힌 429를 없앤다). 행 제목의 '413까지'를 '415까지'로 고치고 'H675에서 줄 창 ≥ 내용 + 2' 확인을 더한다.
   - `ui/ui_tree_dump.txt`: 287줄 `max=420x413` → `max=420x415`. `90_dump`로 다시 뽑아 이 줄만 바뀌는지 본다(다른 줄이 바뀌면 보고한다).
   - `ui/README.md` 41·47·55·59·61줄과 `docs/ui-ux-spec.md` 1149·1152·1154·1168·1330·1332줄: 413 → 415, 줄 창 336 → 338(788×675 행은 '420 × 415 · 줄 창 338 · 내용 336'), 6줄이 다 보이는 최소 캔버스 429 → 431, 5줄 빈칸 56 → 58, 7줄 패널 469 → 471. UI 스펙 2.3 규칙 5의 설정 패널 예외 문장에 '여유 2dp'를 더한다. H390·H360의 패널 374·344는 그대로다.
   - `50_settings`를 다시 돌린 뒤 UI `99_validate`는 `PASS 24 / FAIL 0`이어야 한다(행이 늘면 새 개수를 적는다).
5. **Z5b: 키트 파일.** 새 `build/45_secrets.luau`는 `lib/00_common.luau` + `data/zone1_layout.luau` + 이 파일을 이어 붙여 돌린다. 자기 폴더 `Workspace.Zone1.Secrets`만 지우고 다시 만든다(`Workspace.Zone1`은 공유 폴더라 지우거나 다시 만들지 않는다). 다른 키트와 독립이고 `30_plaza`와 어느 쪽을 먼저 돌려도 된다. 다시 돌려도 같은 결과여야 한다.
6. **Z5b: 상자 네 자리(W3-50).** 좌표는 (x, z)다. 모두 PlayArea 안이다.

   | `CacheId` | 자리 | 상자 바닥 y | Studio 실측 |
   |---|---|---|---|
   | `OakBack` | (−74, −22) | 지면 0.40 | 노드 24.4, 길 79.1, 소품 0(머리 위 `GreatOak/Leaf2`는 3차원으로 멀다) |
   | `NorthEastLedge` | (78, −100) | 턱 윗면 5.0 | 노드 40.5, 길 78.0, 소품 0. 동쪽 절벽 앞면(x = 88)까지 10, 북쪽 절벽 앞면(z 약 −109)까지 9 |
   | `MidWestShoulder` | (−58, −186) | 지면 0.40 | 노드 23.5, 길 56.5, 소품 0. 남쪽 절벽 콜라이더까지 8.6 |
   | `SpireBack` | **(0, −318)** | **0.56** | 길 13.0, 노드 40.2, `CrystalSpire/Shard5`까지 약 6, 남쪽 절벽 콜라이더 앞면(z −322)까지 4.0 |

   `SpireBack`은 브리프의 (0, −314)에서 옮긴 것이다(길 9.0, `Shard5` 약 2.0이라 기준을 못 넘는다). 상자 id와 Sanitizer의 `CACHE_IDS`는 그대로다. (0, −318)은 첨탑 앞 광장 `SpirePlaza`의 바깥 판(윗면 0.56, 장식, 충돌 없음) 위라서 바닥 y를 0.56으로 한다(걷는 슬랩은 0.40).
7. **Z5b: 거리 기준(W3-53, 디자인 A-02).** '반경 3 안에 소품·랜드마크 0'은 상자 `Chest` 중심(과 디딤돌 중심)에서 파트의 회전한 경계 상자까지의 **3차원** 거리로 잰다(원기둥은 회전을 반영한 월드 경계 상자로 근사한다). 제외는 `SpirePlaza`의 `Outer`·`Inner`뿐이다. 노드 거리(8 이상)와 길 중심선 거리(12 이상, 중심선은 `LAYOUT.Road`)는 수평(XZ)으로 잰다.
8. **Z5b: 바위 턱과 디딤돌(디자인 A-03).** `Secrets.NorthEastLedge_Steps` 폴더 안에 둔다.
   - `Ledge`: Block 10 × 4.6 × 8, 중심 (78, 2.7, −100), 윗면 월드 y 5.0.
   - `Step1`~`Step4`: 3 × 3, 윗면 높이 약 1.3·2.3·3.3·4.2, 수평 간격 1.0, 턱의 서쪽(길 쪽)으로 z = −100 선을 따라 x 71·67·63·59.
   - 모두 `Anchored`, `CanCollide = true`, `CanQuery = true`, 태그 `Ground`(`Structure`가 아니다. 지면 광선과 사망 지점 부활이 `Ground`를 요구한다).
   - 높이 차(지면 0.4 → `Step1` → … → `Step4` → 턱 5.0)는 모두 3 이하여야 한다. `Props/Tree_08`(트렁크 (62.4, −89.2))에서 10 이상 떨어진다. 턱은 점프 한 번에도 오를 수 있다(디딤돌은 편의로 둔다. 의도로 받아들인다).
9. **Z5b: 상자 구조(디자인 B-01. 계획 4.7과 A-Z5a에 맞춘 세부).**
   - 각 `<CacheId>` Model: 태그 `Cache`, 속성 `CacheId`(문자열, 이름과 같다), `PrimaryPart = Chest`, `ModelStreamingMode = Atomic`. `Chest.PivotOffset`은 기본으로 두어 `Cache:GetPivot().Position` = `Chest` 중심이다.
   - `Chest`(Part): 자식 `PromptAttachment` 1개. 월드 위치 = `Lid` 경계 상자 중심 + (0, 1.5, 0)(허용 0.05).
   - `Lid`(Model): `WorldPivot` = 뒤쪽 경첩 선의 중앙, 방향은 `Chest`와 같게(피벗 X축 = 경첩 축. X축으로 −105도 돌리면 앞쪽이 열린다).
   - `Glint1` = `Lid` 경계 상자 중심 + (0, 3.0, 0), `Glint2` = + (0.5, 3.8, 0). 둘 다 Neon 0.6 정육면체.
   - `Deco1`~: 연속 번호.
   - 가림 바위: `Secrets` 바로 아래의 Folder `<CacheId>_Rocks`. 상자 4개 모두에 두고 상자마다 1~2개(합 약 6부품).
   - `Chest`·`Lid`·`Glint`·`Deco`·바위는 모두 장식이다: `Anchored`, 충돌·질의·접촉 끔, 태그 없음, `CastShadow = false`, 투명 0. 충돌과 `Ground` 태그는 턱·디딤돌만 쓴다.
   - `ProximityPrompt`·스크립트·Sound·Highlight·Decal을 넣지 않는다(프롬프트는 Z5a가 서버에서 만든다).
   - 합계 약 50부품(허용 45~55). 상자의 구체 모양(부품 치수와 배치)은 구현이 정하고 실제 개수를 보고한다.
10. **Z5b: `99_validate`에 더할 검사.** `Secrets` 폴더가 없으면 전부 SKIP이다.
    - ① 상자 4개의 이름, 태그 `Cache`, 속성 `CacheId` = 이름, `PrimaryPart` 이름 `Chest`, `Lid` Model 1개, `Glint1`·`Glint2`(Neon, 크기 0.6), `Deco` 번호 연속, `PromptAttachment` 4개(각 `Chest` 아래, 위치 허용 0.05), `Lid` 피벗이 뒤쪽 경첩.
    - ② `ProximityPrompt`·스크립트·Sound 0, Attachment는 `PromptAttachment` 4개뿐. 264줄을 `assertNoExternalAssets(zone1, { allow = { 'Attachment' } })`로 고친다(`lib/00_common.luau`는 고치지 않는다).
    - ③ 노드(예비 포함 208) 수평 거리 ≥ 8, 길 중심선 ≥ 12, 위 7의 3차원 반경 3 검사.
    - ④ `NorthEastLedge`: 턱 윗면 5.0, 디딤돌 4개(이름이 `Step`으로 시작하는 파트 수), 윗면 높이 차 ≤ 3, 태그 `Ground`와 `CanQuery`.
    - 기존 '계약'과 '정적 렌더' 행은 `Secrets`를 자동으로 포함한다. `ARGS = { snap = true }` 목록에 `Secrets` 해시를 더하고 두 번 돌려 같은 값인지 본다.
    - 기대: 기본 실행 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`(49 + 새 행 4. 키오스크 벽 계산은 기존 행에 합친다). 다르면 행 목록을 보고한다.
    - 끝에 구조 지점 검사(지면 광선의 첫 맞음이 `Ground`)가 PASS인지 다시 본다(가림 바위나 턱이 구조 지점을 덮으면 끼임 규칙이 스폰으로 빠진다). `Workspace.Zone1`은 MapRoot라 BootCheck의 CanQuery 계약에도 들어간다: 충돌하는 파트는 `CanQuery = true`와 태그가 있어야 한다.
11. **Z5b: 문서.** 상자 설명은 부록 파일 `docs/zone1-level-design-z5.md`에만 쓴다(네 자리와 이유, 위 7~9의 세부, 서버가 위치를 `GetPivot()`으로 읽는다는 것). PM이 웨이브 끝에 본문 6.3으로 합친다. `build/README.md`는 마지막에 한 번, '웨이브 2d' 표 아래에 '웨이브 3' 절을 더한다(고치기 결과와 해시, `45_secrets` 키트 행과 결과).
12. **허용 목록은 고치지 않는다(W3-54).** `Secrets` 줄은 `[Package:HiddenCaches]` 구간에 이미 있다. Z5a(웨이브 5) 전에는 비교에서 `Workspace.Zone1.Secrets` 아래가 DISABLED로 나오는 것이 예상값이다. 상자는 Z5a 전까지 보이기만 하고 열리지 않는다.
13. **읽기만 하는 값.** 스트리밍은 지금 `StreamingEnabled = true`, `MinimumRadiusPause`, 최소 64, 목표 1024다. 바꾸지 않는다. `Gravity` 196.2, `CharacterJumpHeight` 7.2, `CharacterJumpPower` 50, 점프 실측(발이 오르는 높이) 8.8.

**(나) 정보보안 조건**: 없다. 사전 검토 8.3은 참고다(새 서버 입구 없음, 프롬프트·스크립트 0, 부품은 모두 Anchored, 디딤돌·턱은 `CanQuery = true`와 태그, 장식은 충돌·질의 끔). 사전 검토 8.3에 적힌 `SpireBack` 좌표 (0, −314)는 W3-50으로 읽는다.

**(다) 자체 점검에 더할 것**

- 고치기: `30_plaza` 두 번 실행 해시 동일, 벽 9개의 값과 치수(윗면 13.2, 뚜껑 8.15), `kiosk_leak_check` 결과, `50_settings` 뒤 패널 420 × 415·줄 창 338·내용 336(788×675), UI `99_validate` 결과 줄.
- 바뀌지 않아야 하는 해시: Ground `c22f239e/75`, Cliffs `4e487b88/303`, OreSpawns `4a19fafd/239`, TempPhase1 `5930bf4c/116`, ZoneData.Zone1 `31868844/63`, Landmarks `7175eb90/78`, Props `e5205f0a/765`, Ores `f3a8a705/67`, Pickaxes `53b632ba/53`. 바뀌는 것은 Plaza(`2a9c9570/132` → 새 해시, 인스턴스 132)와 새 `Secrets`뿐이다.
- 상자: 위 10의 검사 전부. 기대 개수는 상자 4, `Glint` 8(Neon 약 21 → 29, 한도 120), `PromptAttachment` 4, 디딤돌 4, 턱 1, 바위 폴더 4. 정적 렌더 합계는 1,176에서 약 1,226(1,216~1,236. 목표 1,300 이하, 한도 1,800).
- `BootCheck.canQueryViolations(MapRoots.get(), 'BarrierOnly')` 0.
- 레포 파일 서명은 마지막에 한 번 적는다(`99_validate.luau`는 두 번 고친다).

**(라) 위험한 곳과 검수가 볼 것**

- 위험: ① `99_validate` 한 파일에 키오스크 기대값과 상자 검사가 같이 들어간다(순서대로 고친다) ② Plaza·Settings를 다시 만드는 동안 다른 작업이 읽는다(짧게, 맨 먼저) ③ `SpireBack`이 절벽 콜라이더와 4.0이라 카메라가 낄 수 있다 ④ 허용 목록 DISABLED를 결함으로 오해하는 것.
- 검수: `99_validate` 기본 실행과 UI 점검을 다시 돌린 마지막 줄, 바뀐 폴더와 안 바뀐 폴더의 해시, 키트를 다시 돌려도 해시가 같은지, 벽 윗면이 식을 만족하는지와 벽 위·지붕 위에 설 길이 남았는지(계산), 설정 패널 치수(788×675, 844×390, 640×360과 소수 배율 몇 개), 상자 4개의 이름·위치·자식·태그·속성, 프롬프트·스크립트 0, 노드 8·길 12·소품 겹침 0, 디딤돌 높이 차, 부품 수와 정적 렌더 합계, 화면(키오스크와 상자 네 곳).

**(마) T18로 넘길 확인**

- 키오스크: `Base` 가장자리 8방향과 모서리 8곳에서 연속 점프를 열 번씩 해도 벽 위와 지붕 위에 서지 못한다. 판매 링에서 판매가 그대로 된다. 카메라가 벽에 막히지 않는다. 선택: Gate 탑 받침(윗면 2.3)에서 키오스크 쪽으로 뛰어도 닿지 않는다.
- 설정 패널: Play 화면 788×675에서 패널 415, 줄 창 338, 6줄에 스크롤 막대 없음. 작은 화면과 소수 배율(0.85·1.05·1.1·1.333)에서 막대 자리가 잡히지 않는지. 실폰 모습은 T18M.
- 상자: `OakBack`·`MidWestShoulder`·`SpireBack`(새 좌표)까지 길에서 걸어가 닿는지, 카메라가 절벽에 끼지 않는지, `SpireBack` 상자가 바깥 판(0.56)과 슬랩(0.40)에 떠 있거나 묻히지 않았는지. 상자는 보이지만 반응이 없다(예상).
- `NorthEastLedge`: 디딤돌로 걸어 오르기와 점프 한 번으로 오르기, 오르내릴 때 `MOVE_*` 0, 턱 위에서 죽은 뒤 사망 지점 부활이 스폰으로 빠지지 않는다.
- Z5b 뒤 BootCheck의 CanQuery·RayGrid 행 PASS.
- 허용 목록 비교: `Workspace.Zone1.Secrets` 아래 DISABLED 개수가 키트 인스턴스 수와 같다(FAIL로 세지 않고 개수를 적는다).

## 4. 검수와 완결성 점검

### 4.1 판정 규칙

- 검수는 보고를 믿지 않고 미러 파일과 Studio에서 직접 본다. 3장 작업 절의 (가) 지시를 번호별로, (나)의 조건을 id별로 확인하고, (다)의 사례는 검수가 고른 다른 입력으로 다시 돌린다(보고에 없는 사례를 다섯 개 이상 더한다).
- **Play로만 판정할 수 있는 승인 기준은 통과로 치되 근거에 'T18 확인'이라고 적고 `t18Carry`에 무엇을 어떻게 볼지 적는다.** Edit에서 판정할 수 있는데 안 된 것은 실패다. 웨이브 3 승인 기준에는 '(T18 확인)' 표시가 없지만 아래 표의 항목은 그렇게 읽는다.

  | 작업 | 승인 기준 | Edit에서 판정하는 근거 | T18로 넘기는 것 |
  |---|---|---|---|
  | T11 | 3 | 골든 값 셋, 끼임 규칙 5사례(순수 함수), `teleport` 한 줄 위임, 표본 계산 순수 함수 | 실제 사망 지점 부활 흐름, 실제 WalkSpeed |
  | T12 | 2, 4 | 타격 일정 순수 함수, 리스폰 시각과 연기 규칙 | 실제 틱당 1타격(3초 6타), 리스폰 15·30·60초 |
  | T13 | 1, 4 | 쿨다운·재진입(가짜 시계), 템플릿 복제 결과, 이탈 판정 순수 함수 | 0.05초 연타에 지급 1회, Tool 1개·자동 장착·이탈 재지급 |
  | T14 | (모두 Edit) | 목표 평가, 표 전환 3, 건너뛰기 2, 안내 선택, 설정 범위 | 실제 9단계 진행 |
  | T15 | 2 | TargetSelector 사례, F3 카운트 로직, `stepYaw` | F2 예측, 스윙 동작, 대상 바라보기 |
  | T16 | 2, 3 | actionMode 순수 함수, 레이아웃 겹침 계산, 로딩 닫힘 로직 | 속성 변화에 반응, 백팩·체력바 숨김, 실제 겹침 |
  | T17 | 4 | `setSuppressed` 호출(스텁), Fit 순수 함수, 3초 제한 로직 | 모달 때 채굴 억제, 모바일 Fit |
  | DZ | (모두 Edit) | `99_validate`, 해시, 계산 | 실제 점프, 걸어가기 |
- 같은 웨이브의 다른 작업이 덜 끝나서 생긴 차이는 이 작업의 실패로 치지 않는다. 남의 작업의 잘못을 봤으면 owner를 그 작업으로 해서 적는다.

### 4.2 작업별 PM 검수가 Edit에서 보는 것

**공통.** 스크립트별 서명(Studio = 미러), RT-57 스캔 FAIL 0과 2.2의 12·2.3의 12의 줄 검색 0건, 내놓는 함수의 이름·인자를 2.4와 계획 4.4에 대조, 이 작업이 부르는 남의 함수가 2.4에 있는 이름·모양인지(호출 표), 순수 함수 다시 돌리기. 규칙 위반: 2.1의 표에 없는 스크립트, 웨이브 1·2 공유 파일 수정, 남의 경로 변경, 최상위에서 남의 서비스·컨트롤러 require, 남의 자리에 만든 스텁, 임시 인스턴스·`shared` 키 잔여, 커밋·저장·Play, Edit에서 실제 플레이어를 건드림.

| 작업 | 볼 것(자세한 목록은 3장 그 절의 (라)) |
|---|---|
| T11 | 이동 속도 골든 값 셋과 비대칭 Lv, 가방·코인 불변식(`maxCoins`에서 자르기, `Debug` 거절), 끼임 규칙 5사례, `valueOfCounts`, 프로필 경로 쓰기 소유, `state` 조각 |
| T12 | 타격 일정·등급 굴림·다인 보상 순수 함수, 사본 노드의 Anchored·Atomic·속성 9개, `stats(uid)` 모양과 퇴장 뒤에도 남는지, 해금 판정, MineStart 순서, `isPickaxeEquipped`만 부르는지 |
| T13 | 구매 결정표 8사례, 판매 합계 = 직전 `valueOf`, 쿨다운(가짜 시계), 트립 아홉 키가 TestLog 사본에 남는지, `Log._sink`로 잡은 줄에 uid와 숫자만 있는지, 이탈 판정 |
| T14 | 목표 평가, 표 전환 3, 건너뛰기 2, 안내 선택, 설정 범위, goal 페이로드와 비트 이름, QA에 14단계 표가 없는지 |
| T15~T17 | 호출 표를 같은 방법(2.3의 12)으로 다시 만들어 거절 0, 문구 키 소유와 ko·en, 쓰는 UI 경로가 덤프와 Studio에 있는지, 로컬 파트를 만드는 코드의 물리 플래그, 소유 경계(2.3의 8·9) |
| T16 | '정적 겹침 0'은 덤프 치수와 `UIScaler` 배율 식·`TouchLayout` 대체 상수로 844×390과 640×360의 사각형을 계산해 본다 |
| DZ | `99_validate` 기본 실행과 UI 점검의 마지막 줄, 해시, 부품 수, `BootCheck.canQueryViolations(MapRoots.get(), 'BarrierOnly')` 0, 화면 |

실행 동작(사망 부활, 실제 타격 수, 리스폰 초, 연타, Tool 장착, 연출, 속성에 반응, 모달 억제, Fit, 백팩 숨김)은 통과로 치고 T18 확인으로 넘긴다.

### 4.3 완결성 점검의 기계 대조

워크플로의 완결성 점검 항목(미러 = Studio, 작업 사이 계약, require 그래프, 부팅 점검, Strings, 맵·UI, 남은 것, 레포)에 아래를 더한다. 2.4가 대조의 기준이다.

1. **스크립트.** Studio 스크립트 수 98, 새 경로 40개가 2.1의 표와 1:1.
2. **서버 호출.** 미러에서 `S.<서비스>.<함수>` 호출을 모아 그 서비스 파일에 같은 이름의 정의가 있는지 본다. 클라이언트는 늦게 찾은 컨트롤러의 `.<함수>` 호출을 같은 방법으로 본다.
3. **문구.** 새 모듈 다섯과 `Core`·`Items` 사이에 겹친 키 0, 접두사 소유 위반 0, 121키의 ko·en, 코드의 `Strings.get('글자')` 키와 트리 `StringKey` 41종이 모두 정의됨, Config 목표 단계 id와 `obj.<id>` 키가 1:1. `BootCheck.objectiveRow(Config, Strings, ReplicatedStorage.Shared.Strings)`를 사본으로 돌려 pass.
4. **효과음.** `Sfx.play`의 키가 모두 어딘가의 `Sfx.register`에 있고 같은 키의 등록은 한 곳이다(14키, 2.3의 6).
5. **QA.** 네 모듈의 명령 이름이 계획 4.9와 같고, `state`가 분담 칸(2.2의 11)을 내며, 돌려주는 표에 다른 함수 키가 없다.
6. **기록 이름.** `Log.trip` 호출의 필드 키가 아홉 개와 같다. `Log.beat`의 kind가 `goal`·`skip`·`catchup`·`buy`뿐이다. `TestLog.trip`·`beat` 직접 호출 0.
7. **이름과 순서.** `Name`이 모듈 이름과 같고 `Order`가 표(2.2의 1, 2.3의 2)와 같다. 최상위 require에 순환이 없고, 남의 서비스·컨트롤러를 최상위에서 require하는 곳이 없다.
8. **리모트.** `Remotes.on` 등록이 이름마다 한 곳이다(`MineStart`·`MineStop` = T12, `ShopBuy`·`Sell` = T13, `SettingsSet` = T14). 클라이언트의 `NetClient.fire`·`invoke`가 이 다섯 이름뿐이고 직접 호출 줄이 0이다.
9. **페이로드.** 서버가 보내는 `Notify('goal', 'toast.step_done', { n, id, i, total })`의 네 칸과 T16·T17이 읽는 칸, `MineState`의 Idle `nodeId` 0과 Mining `reason` 빈 문자열, `SellResult.lines`의 `{ ore, count, coins }`, `ShopBuy`의 kind 대소문자.
10. **`UIState`와 속성.** `UIState.set`을 부르는 모듈이 필드별로 2.3의 5 표와 같다. `Setting_` 속성을 직접 읽는 곳이 SettingsController와 `TouchLayout`뿐이다. 클라이언트 코드에 플레이어 `SetAttribute`가 없다. 서버에서 한 속성을 쓰는 서비스가 하나다.
11. **입력과 요소.** B·Y 키 처리가 ModalManager 한 곳이다. T15 소스에 `HitArea` 0건. `SideMenu`는 T16만, `ObjectiveCard`는 T17만 쓴다. PlayerGui 직속으로 만드는 이름이 `World_*` 다섯뿐이다. Tool을 복제해 DataModel에 넣는 클라이언트 코드 0. `LoadingController` 소스에 `MiningInput` 글자 0건이고 `MiningInput`이 `Loading`의 `Enabled`를 읽는다(W3-68).
12. **RT-57.** 서버 뿌리(`ServerScriptService`)와 클라이언트 뿌리(`ReplicatedStorage`·`StarterPlayer`·`StarterGui`·`Workspace`)를 전체 규칙으로 한 번씩 더 돌린다(FAIL 0, `[목록]` 줄마다 사유).
13. **남은 것.** 임시 인스턴스, `shared` 키, `Workspace.Nodes`, `Workspace.ClientFx`, `OreNode` 태그, `SoundService.SmtSfx`가 모두 0. `Plaza`·`TempPhase1`·`StarterGui.Settings` 아래에 남의 인스턴스 0.
14. **맵·UI.** `99_validate` 기본 실행의 마지막 줄(기대 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`), UI 점검(기대 PASS 24), 바뀌지 않아야 하는 폴더의 해시(DZ 절 (다)).

이 점검이 찾은 작업 사이 틈은 owner별로 한 번 고치고(2.4와 1장에 맞춘다) 완결성 점검을 한 번 더 돈다(W3-01).

## 5. T18(웨이브 4)로 넘기는 것

다섯 보고의 이월 항목을 합치고 중복을 없앴다. 작업 보고와 검수의 `t18Carry`가 여기에 더해진다. T18 프롬프트에 꼭 넣을 것: **14단계 표 전환은 보지 않는다(W3-11)**, **허용 목록 비교에서 `Secrets` 아래 DISABLED와 `PlayerGui.World_*` UNLISTED는 예상값이다(W3-54, W3-63)**, 상자는 아직 열리지 않는다, 목표 상태는 서버 `state.quest`로 본다.

### 5.1 부팅과 접속

1. 서비스 14개가 Init·Start된다. QA `ping`의 services 목록이 14개 이름인지 센다: `PlayerService`, `DataService`, `EconomyService`, `StatsService`, `BagService`, `ZoneService`, `MovementService`, `SettingsService`, `ToolService`, `NodeService`, `MiningService`, `SellService`, `ShopService`, `TutorialService`(BootCheck `Services` 행은 개수를 세지 않는다).
2. BootCheck 요약 `fail=0 pass=13 skip=0 warn=2`(`ObjectiveText`가 SKIP에서 PASS로), `boot step failed` 0, `hook yielded` 0, `Remotes.on` 중복 오류 0.
3. `[SMT][Client]` 줄에 '컨트롤러를 불러오지 못했다'·'Init 오류'·'Start 오류' 0(순환 require와 맨 위 양보는 여기서 처음 잡힌다). 컨트롤러 17개가 모두 시작되고 `Start`가 5초 안에 돌아온다.
4. `Strings` 행의 겹친 키 0. 트리 `StringKey` 41종과 `world.*` 13종이 모두 글자로 보인다(⟨키⟩와 빈칸 0).
5. 접속 때 모든 속성이 `DataLoaded` 전에 나온다: `Coins` 0, `BagKg` 0, `BagCapacity` 10, `BagFull` false, `PickaxeTier` 1, `BagTier` 1, `MaxZone` 1, `StrLv`·`SpdLv` 1, `GuideKind`·`GuideTarget`, `Setting_*` 7개.
6. QA `state`: `coins`·`bag`·`mining.hitsTotal`·`nodes`(문자열 키)·`quest`·`cfg`가 실제 값이고 명령 이름 충돌 경고 0(G-02).
7. G-03 로딩: 1초 이상, 0.4초 페이드, 닫힌 뒤 HUD 정상, 곡괭이 자동 장착, 핫바·체력바 없음. 10초 지연 문구는 `QA_BOOT_DELAY`를 길게 준 회차에서. 느린 로딩(8초)에서도 `MOVE_ZONE` 0.
8. Stop 출력은 다음 Play 전에 읽는다. 계정 번호는 보고 전에 가린다. Studio Play의 부팅 줄은 `ver=0`이다. 엔진 `ContentId` 줄이 다시 나오면 테스트 계정 아바타 에셋을 본다.
9. 웨이브 2에서 넘어온 것: 핸들러 오류 로그 한도(C-18), 수평 102스터드/초 표본(W2-53).

### 5.2 채광

1. G-04: 스폰에서 20초 안 첫 스윙, 입력 힌트, 가장 가까운 입구 돌 핀, `TestLog`의 `firstSwing`.
2. G-05: 곡괭이 1 돌 2타, 3초 홀드 `mining.hitsTotal` = 6 ± 1(노드가 바뀌어도 위상 유지), `OreGained`, 가방 +1.0kg.
3. G-06: 누른 채 다음 노드로 0.2초 재조준, 킵얼라이브 2초, 누를 때 대상이 없으면 `MineStart` 0. 리스폰 돌 15·석탄 30·구리 60초 ± 1(깨진 순간부터)과 새 `NodeId`, `nodes[id].respawnIn`.
4. G-07(F1): 13kg 가방 + 석탄 10개(QA `fillBag`)에서 석탄을 겨누면 `TooHeavy`, '가방 가득' 토스트 0회, 돌은 계속 캐진다, '자리 부족' 칩.
5. G-09(F3): 한 방 풀 연출이 정확히 처음 3번, 4번째부터 짧은 팝(속성과 이벤트의 순서와 무관).
6. 노드 속성은 아홉 개(Studio에서만 `SpawnKey` 더해 열 개), 노드 파트 Anchored 100%. 스폰이 덜 끝난 부팅 직후에도 오류 0. 서버 Heartbeat dtP95 이상 없음.
7. 다인 보상 서버 단위 재현(G-25 앞당김): `forceHit`(가짜 기여자 −100 이하)와 CEO 계정을 섞고 `setRewardMode`로 `LastHit`·`MostDamage`, 노드당 1회 지급, 자리에 없는 기여자, 수령자 가방 가득이면 막타 친 사람. 같은 틱 이중 타격에도 보상 1회. 끝나면 `LastHit`으로 원복.
8. 곡괭이 스윙 동작(`toolanim`)과 손 위치(W2-54). `World_NodeHp`의 위치(Adornee를 Model에 두었을 때).

### 5.3 가방·판매·이동 속도

1. G-07: 10번째 돌에서 `BagFull`, 가득 배너, 버튼 빨강, 상인 안내, `Stats.BagFulls` 1(접속 때는 늘지 않는다).
2. G-08: 상인 12(+3)스터드 안 + `BagKg > 0`에서만 판매 모드, 탭·E·X, 코인 = Σ(개수 × 가치), 판매 직전 `BagValue` = 판매 합계, 영수증 약 2초, 0.05초 연타에도 지급 1회.
3. 홀드하며 상인 쪽으로 걸어가 모드가 바뀌어도 손을 뗄 때 판매가 나가지 않는다. 빈 가방으로 E 10번에 `REMOTE_RATELIMITED` 0. 판매가 계속 거절되는 동안의 연타에서 드롭 수를 적는다(8장 7번).
4. 가판 근처(E05 패치: E05_1 15.3, E05_2·E05_7 18.7스터드): 터치 버튼이 `Shop`으로 바뀌어 채굴이 막히지 않는지, 캐는 중이면 `Mine` 유지인지. 상인–가판 겹침 구간(15.71스터드)에서 `Sell` 우선.
5. G-24: 판매마다 `[SMT][Trip]` 한 줄과 `testLogDump`의 trips(아홉 키), `SessionMetrics`의 trips·sellGap, `[SMT][SUM]`의 sells·nodes가 0이 아님. 줄에 uid만 있다.
6. G-10: 실제 WalkSpeed 빈 16.28·절반 12.29·가득 8.30(±5%), 판매 직후 원래 속도, 비대칭 Lv에서도 맞다.

### 5.4 상점

1. G-09: 천 가방 15 → 용량 13, 돌 곡괭이 25 → 돌 한 방(`oneShot`), 곡괭이 3단계 `Locked`, `NoCoins`, 결정표 코드, `BUY_ORDER`·`BUY_INVALID` 0, `requestSave` 한 번, `[SMT][Beat] buy`.
2. Tool: 구매 뒤 1개·자동 장착, 사망·리스폰 뒤에도 1개, `killPlayer` 두 번 뒤 `TOOL_STRAY` 0, QA `unequip` 뒤 다시 장착, Tool을 지우거나 옮기면 1개로 재지급. `ShopBuy` 동시 호출(`task.spawn` 10개) 뒤 Tool 1개와 코인 차감 1회분.
3. 상점 UI: 카드 6상태, 곡괭이 3단계 Soon(아이콘 폴백), 3초 제한과 대기 표시, 부족액 문구, 구매 직후 속성이 늦어도 같은 단계를 다시 보내지 않는다, 사이드 메뉴 배지, 가판 앞 맥락 버튼.
4. QA `setTier` 3 이상에서 템플릿 대체 `Log.error` 1줄(예상값).

### 5.5 목표와 설정

1. G-11: 9단계 순서 진행, 누계 `RewardedCoins` 100, 앞질러 산 단계 즉시 완료, 건너뛰기(60·80·80·160)와 첫 판매 직후 35코인에서 건너뛰기 0, 목표 달성 토스트의 보상 칩, 카드 축하, 다 끝낸 뒤 포탈 안내와 `toast.soon_zone` 1번.
2. `tutorialSwitch('Ladder14')`는 `Unavailable`까지만 본다. 14단계 전환의 Play 확인은 T19·T20이다(6장).
3. 목표 카드: Row3 규칙, 높이 120 / Footer 84, `ActionChip`(상점 열기 / 길 안내 토글), 종료 카드.
4. G-13: 이펙트 줄이기·언어·UI 크기·길 안내는 바로 반영(언어는 라벨이 모두 다시 채워진다), 효과음·버튼 크기는 약 1초 안, 재접속 뒤 유지. 같은 키 연타와 서로 다른 키를 빠르게 눌러도 드롭 0. Client에서 범위 밖 `SettingsSet`을 직접 보내면 `REMOTE_BADARGS`만 오르고 값은 안 바뀐다(정직한 UI로는 0). PC에서 5줄(버튼 크기 숨김)과 음악 줄 숨김.
5. G-18·G-29: 구매·설정·목표 완료 뒤 `requestSave` 합치기, `_Dev`에서 Stop → Play 뒤 코인·단계·가방·목표 복원, `Security.Sessions` 기록.

### 5.6 사망과 부활

1. G-12: `killPlayer` 두 번(길 근처 1번, 구역 경계·절벽 근처 1번). 첫 사망은 사망 직전 `lastGood`에서 5스터드 안 부활, 60초 안 같은 자리 두 번째는 반경 30 안 구조 지점(상인 근처가 아님), 후보 없음·검증 실패는 스폰. `advanceTime(61)`로 60초 뒤 사례. QA `respawn`은 `LoadCharacter`라 `Died`가 없으니 쓰지 않는다.
2. 부활 뒤 가방 유지, Tool 1개, `TOOL_STRAY` 0, `MOVE_*` 0. 부활 대기 초 실측(기대 3).
3. 부활 뒤 스트리밍 일시정지가 3초 이하인지(G-20). `SKIP_TELEPORT` 1.5초를 넘기고 `MOVE_*` 후보가 나오면 적고 `pending = true`가 필요한지 PM과 정한다.
4. 채광 중 사망 → 세션 `Dead`.

### 5.7 클라이언트 UI와 입력

1. G-14(에뮬레이터 844×390, 640×360): 채굴 버튼 히트 128, 상시 요소 겹침 0(Edit 값 750×333·693×351과 대조), 버튼 크기 1.2에서 점프 버튼과 겹침 0, 점프 버튼 추적과 리스폰 뒤 재배치, 상점 Fit.
2. G-15: UI 위 클릭은 채굴이 아님, 패드 R2, 포커스 잃음·모달·`GuiService.MenuOpened`에서 `MineStop` 1번, 판매·상점 모드의 탭에서 '광석에 가까이 가세요' 0, 로딩 중 R2 무반응.
3. 사이드 메뉴의 상점·설정 버튼, B·Y·패드 B, 딤 탭, 채팅 입력 중 b·e에 반응 없음.
4. G-20: 멀리 있어 스트리밍되지 않은 노드가 목표일 때도 안내가 `GuideTarget`(서버 좌표)을 가리킨다. 노드가 아직 없는 부팅 직후에는 마커 폴백.
5. 월드 간판 13종 17라벨이 한국어다. 스트리밍으로 다시 올 때마다 채워진다. HUD 위쪽 막대가 가까운 문 간판을 가리는지(웨이브 2 결정 8.5의 7).
6. 효과음 14키가 모두 등록됐고(중복 등록 경고 0) 임시음이 실제로 난다. `Setting_Sfx = 0`이면 무음.
7. 화면 점검(카메라 잠금. Play에서는 `PlayerGui.Loading`을 잠깐 끄고 찍는다): 상점 Halo·`NextRibbon` 8dp 안, 설정 패널 788×675에서 스크롤 없음, `UiScale` 0 / 1 / 2에서도 스크롤 막대 없음, 키 칩 폭.
8. G-17: 클라이언트 Output에 속성 읽기 오류·nil 접근 0.
9. T18M(실폰)으로 넘기는 것: 점프 버튼·이동 스틱과 목표 카드의 Chevron·`ActionChip` 히트 영역 겹침, 한글 폴백 폰트, 작은 화면에서 설정 패널 스크롤 막대가 눈에 띄는지, 로딩 시간, 영어 문구 길이.

### 5.8 맵·상자·키오스크

1. 키오스크: `Base` 가장자리 8방향과 모서리 8곳에서 연속 점프를 열 번씩 해도 벽 위와 지붕 위에 서지 못한다(W2-56). 판매 링에서 판매가 그대로 된다. 카메라가 벽에 막히지 않는다. 선택: Gate 탑 받침(윗면 2.3)에서 뛰어도 닿지 않는다.
2. 설정 패널: 788×675에서 패널 415, 줄 창 338, 6줄에 스크롤 막대 없음. 작은 화면과 소수 배율(0.85·1.05·1.1·1.333)에서 막대 자리.
3. 상자: `OakBack`·`MidWestShoulder`·`SpireBack`까지 걸어가 닿는지, 카메라가 절벽에 끼지 않는지(`SpireBack`은 절벽과 4.0), 상자가 떠 있거나 묻히지 않았는지. 상자는 보이지만 반응이 없다(예상).
4. `NorthEastLedge`: 디딤돌로 걸어 오르기, 점프 한 번으로 오르기, 오르내릴 때 `MOVE_*` 0, 턱 위에서 죽은 뒤 사망 지점 부활이 스폰으로 빠지지 않는다. 광석 노드 위에 올라서도 `MOVE_*` 0.
5. Z5b 뒤 BootCheck의 CanQuery·RayGrid 행 PASS.

### 5.9 보안·기록·허용 목록

1. G-16(정직한 15분 2회): `REMOTE_BADARGS`·`BUY_INVALID`·`BUY_ORDER`·`TOOL_STRAY`·`REMOTE_RATELIMITED` 드롭 0, `MINE_NONODE` ≤ 5, `MINE_FAR`·`SELL_RANGE`·`MOVE_REACH` ≤ 2(원인 기록), `MOVE_ZONE`·`MOVE_OUTSIDE` 0. `MOVE_DEFERRED` 숫자도 적는다(`onSample`의 `verifyNow`가 올릴 수 있다). `MINE_NONODE`가 5를 넘으면 원인(죽은 노드로 간 정직한 경합인지)을 적는다(8장 2번).
2. G-17: `HANDLER_ERROR`·`GUARD_ERROR`·`ECON_INVARIANT`·`DATA_SANITIZED` 증가 0, `hook yielded` 0. 종료(Stop) 경로 `shutdownPlayer` → `stopMining('Shutdown')` 오류 0.
3. 자기 HRP 방향 돌리기와 히트스톱 중 `MOVE_*`·`MOVE_FLING` 0, 이동이 끊기지 않는다, `AutoRotate`가 모든 끝 경로에서 복원된다.
4. `TestLog`: 퇴장·Stop 뒤 `testLogDump`의 `nodeStats`(breaks·lastHitRatio·damageShare·lowHpHits)와 `nodeWait`, `mineStreakMax`가 비지 않는다. `counts`에 `stop_<사유>`, `SessionMetrics`(trips, resets, nodesBroken, mineStreakMax, tripMean, sellGapCv).
5. 플레이어·Tool의 속성 이름이 모두 `Names.Attr` 안이다(`QA_`·`SEC_` 접두 없음).
6. 복제 목록 비교 한 번(새 Play 직후, 프롬프트 시험 전): 예상 UNLISTED는 `PlayerGui.World_*`뿐, 예상 DISABLED는 `Workspace.Zone1.Secrets` 아래뿐이고 개수는 키트 인스턴스 수와 같다. `missing=0`. 상점 미리보기에 Tool 클래스 없음. `SoundService.SmtSfx` 아래 Sound는 통과. `World_FloatText` 풀 8개의 이름을 덤프로 적는다. 프롬프트를 띄운 뒤 `MODE = dump`로 `PlayerGui.ProximityPrompts` 하위와 ENGINE 줄 수를 뽑아 보고에 싣는다.
7. RT-57 스캐너 전체 한 번(서버·클라이언트 뿌리): FAIL 0, `[목록]` 사유, 줄 검색 0건.
8. TX와 양보: 파괴·보상, 판매, 구매, 목표 완료 블록 사이의 실제 동시성은 15분 플레이에서 본다.
9. `Debug` 출처의 비 Studio 거절은 Studio에서 못 만든다(Edit 사례 인용, T20에서 라이브 게시본으로).

## 6. 다른 때로 넘기는 것

### 6.1 정보보안팀이 웨이브 3 뒤에 할 일

| 무엇 | 언제 | 근거 |
|---|---|---|
| RT-57 스캐너 v1.2: 규칙 4개(`moveApis`, `jumpAssign`, `clientRemoteCall`, `tablesPlayWrite`)를 자체 시험 사례와 함께 만든다(PM 승인) | 웨이브 4 시작 전 | W3-62, 보안 SC-01. 그때까지는 2.2의 12·2.3의 12의 줄 검색으로 대신한다 |
| 허용 목록에 줄을 한 번에 더한다: PlayerGui 직속 `World_NodeHp`·`World_FloatText`·`World_MerchantTag`·`World_SellReceipt`·`World_GuidePin`(BillboardGui `?`와 `.**` `*`), `[Forbidden]`의 서버 서비스 이름, `SpawnKey` 속성 예외(Studio는 `STUDIO_ONLY`). `World_FloatText` 풀 8개의 이름은 T18 덤프로 확정한다 | 웨이브 3 PM 검수 뒤, T19 대조 전 | W3-63, 보안 AL-01, 클라 CL-13 |
| T18의 `ProximityPrompts` 하위 덤프로 `[Engine]` 주석의 ENGINE 기준값을 적는다 | T18 뒤 | V2d-3, 사전 검토 8.2의 7 |
| 플레이어·노드·Tool의 속성 이름이 `Names.Attr` 안인지 대조하는 단계를 스니펫에 더한다 | T19 준비 | 사전 검토 5.3 |
| 로그 모드의 강제 되돌림과 `followUntil`: 코드를 고치지 않는다. 다시 여는 조건은 (a) 로그 모드를 비공개 5인 테스트 밖에서 쓰려 할 때 (b) `MovementGuard`를 다른 이유로 열 때(그때 `s.followUntil = 0` 한 줄을 같이 고친다). 레드팀 계획 5.5의 9 한계에 한 문장을 다음에 그 절을 고칠 때 더한다 | 조건이 생길 때 | W3-61, 사전 검토 9장 |
| 사전 검토 8.3에 적힌 `SpireBack` 좌표 (0, −314)를 (0, −318)로 고친다 | 다음에 그 파일을 고칠 때 | W3-50 |
| T18 뒤 T20 전의 사전 레드팀 슬롯은 두지 않는다. 5장 항목으로 대신하고 T20에서 한 번에 돌린다 | — | W3-64 |

정보보안팀이 사전 점검 중에 이미 고친 문서(4건): 사전 검토 파일(새 파일), 레드팀 계획 v0.3.3(RT-56과 5.5의 9는 후보 수 판정, RT-02에 비교 시점), 웨이브 2d 검토 기록 2.7, 허용 목록 v0.3.2(`PlayerGui.ProximityPrompts` 2줄과 ENGINE 기준값 주석).

### 6.2 T19·T20·T18M으로 넘기는 것

- **14단계 표 전환의 Play 확인**: Z1(웨이브 5) 뒤 T19와 T20의 RT-104 (b)에서 한다(W3-11). 그때 목표 카드가 9 ↔ 14 전환에서 데이터만으로 동작하는지도 본다.
- **Z1 프롬프트(웨이브 5)에 넣을 것**: `Strings.Pkg_ObjectiveLadder`는 `Strings.Objective`에 있는 키를 다시 정의하지 않는다. 두 표에 같이 있는 id 7개(`first_ore`·`fill_bag`·`first_sell`·`buy_bag2`·`buy_pick2`·`one_hit`·`buy_bag3`)의 `obj.<id>`를 다시 넣으면 BootCheck `Strings` 행이 FAIL이다(새 단계 7개와 `.coins` 키만 넣는다). 클라 CL-23.
- **허용 목록**: Z5a가 들어온 뒤 T19에서 `disabled=0`을 다시 본다(W3-54). `World_*` 줄이 들어간 뒤 UNLISTED 0을 본다.
- **Z5a(웨이브 5)**: 상자 프롬프트, `ModelStreamingMode = Atomic`과 `Lid`의 로컬 `PivotTo`가 맞물리는지.
- **T20**: `Debug` 출처의 비 Studio 거절을 라이브 게시본에서, 사전 검토 8.1의 레드팀 케이스(리모트 5종, 채광·Tool, 판매·상점·목표·경제, 사망 지점 부활).
- **T18M(실폰)**: 5.7의 9, 정체가 잦은 모바일에서 `MOVE_DEFERRED`·`MOVE_REACH` 숫자(보안 XT-04), 설정 패널 스크롤 막대, 상자가 보이기만 하는 것에 대한 안내('상자는 아직 열리지 않는다').
- **G-16의 네트워크 모사 회차**가 BLOCKED면 T19에서 다시 한다(계획 그대로).

### 6.3 2주 차 이후

- 대상 링 `World_TargetRing`(P1). 이번 웨이브에 넣지 않는다(W3-41).
- `addXp` 호출당 상한을 중앙 표(`Tables.Play`의 새 칸과 ConfigCheck 범위)로 올릴지는 2주 차 기구 XP를 정할 때 본다(지금은 모듈 상수, W3-21).
- 수정자 훅과 배율 훅의 모양(2.4 (1))은 1주 차 등록이 0이라 지금은 이름만 정해 둔다. 패키지가 처음 쓸 때 계약으로 동결한다.
- `MovementGuard`에 부작용 없는 조회를 더하는 일: T18·T18M에서 `MOVE_REACH`가 문제가 되면 그때 따로 승인한다(보안 XT-04).
- BootCheck `ServiceSet` 행(서비스 14개 이름 대조): 웨이브 3에서는 더하지 않는다(W3-07). 필요하면 T18이 통합 수정으로 더한다.
- 부활 텔레포트의 `pending = true`와 `arrived` 규칙: T18 결과를 보고 정한다(W3-16).

### 6.4 채택하지 않은 제안과 이유

| 제안(어느 보고) | 대신 쓰는 것 | 이유 |
|---|---|---|
| QA 안의 시험용 14단계 표와 `qaUseTable`(서버 SV-01) | W3-11 | 저장 뒤 새니타이저가 모르는 단계 id를 지워 `DATA_SANITIZED`가 난다 |
| 목표 알림 `{ n = pay }`만(서버 SV-02), `obj.<id>` 키와 `{ reward }`(클라 CL-03) | W3-10 | 토스트 중복 구분과 카드 축하에 `id`가 필요하고 제목 키는 하나로 둔다 |
| `state`의 `pickaxeTier`·`bagTier`를 Shop이, `zoneMax`를 Mining이 내는 분담(서버 SV-08) | W3-12 | 정보보안 조건의 분담에 맞춘다 |
| 비트 이름 `step`, `Pickaxe2`·`Bag3`(서버 SV-13) | W3-19 | `goal`, `pickaxe.<단계>`·`bag.<단계>`로 정했다 |
| `notify`의 event `ore`·`qa`(서버) | W3-20 | `mine`·`sell`·`buy`·`coins` |
| 판매 거리 수평, 가방 가득 시각을 `onOreGained`로(서버) | W3-22, W3-19 | 3D 거리, 1초 표본 |
| `MineState('Idle', id, …)`(서버) | 2.4 (3) | 계획 4.1은 Idle이면 0이다 |
| `ensurePickaxeEquipped`가 없으면 다시 만든다, MineStart에서 `ensure` 호출(서버, 조건 T12-1) | W3-17, 조건 T13-4 | 다시 쥐여 주는 것은 ToolService만, 새 Tool을 만들지 않는다 |
| '이미 발급된 id는 `MINE_NONODE` 없음'(서버 SV-15) | 8장 2번 | 보안 기준서의 신호 정의를 따른다(W3-66) |
| 통계를 퇴장 30초 뒤 지우기·최근 32명 고리(보안 XT-02, 조건 T12-10) | W3-15 | uid 표 200개를 서버 수명 동안 둔다 |
| 스폰 폴백에 `PlayArea.spawnPoint()` 텔레포트(조건 T11-8), `addXp` 상한 자르기(조건 T11-10) | W3-16, W3-21 | |
| `ShopBuy`의 현재 단계를 속성만으로(조건 T17-2) | W3-40 | 속성이 응답보다 늦게 올 수 있다 |
| 컨트롤러 Order 10~90 표(클라) | W3-31 | |
| `UIScaler.register`·`unregister`·`canvasSize`를 T15·T17이 부르는 방식(클라 CL-02) | W3-32 | 작업 사이 호출 계약을 만들지 않는다 |
| 효과음 분배(클라 CL-17) | W3-42 | |
| 설정 전송 간격 0.3초(클라 CL-20) | W3-45, 8장 3번 | 0.2초 이상 + 버킷 대기 |
| 설정을 `LocalPlayer:SetAttribute`로 로컬 반영(클라) | W3-33 | 속성은 서버만 쓴다 |
| `LoadingController`가 `MiningInput.setSuppressed('Loading', true)`를 건다(감사), 억제 이유 `'modal'`(클라) | W3-68, 8장 4번 | `MiningInput`이 `PlayerGui.Loading.Enabled`를 직접 읽는다(Early 컨트롤러가 남의 작업 모듈을 부르지 않게 한다). 밖에서 거는 이유 이름은 `'Modal'` |
| `ActionButton` 아래 `SwingScale` UIScale(감사 XA-17) | W3-37 | `Ring`만 쓴다 |
| 'T11은 `Players.RespawnTime`을 건드리지 않는다'(감사 XA-20) | W3-16 | 코드가 값을 가지면 플레이스를 레포로 다시 만들 수 있다 |
| 클라이언트 거리에 템플릿 속성 `Width`·`HalfHeight` 사용(감사) | 8장 5번 | 서버와 같은 식 |
| 허용 목록의 `Secrets` 줄을 임시로 `[Common]`에 옮기기(디자인 C-01의 (나)) | W3-54 | 미출시 노출 방지가 약해진다 |
| `SpireBack` 대안 (9, −314), 키오스크 벽 12.0(디자인) | W3-50, W3-51 | |
| BootCheck `ServiceSet` 행(서버 SV-20), 공유 `Server.Core.Signal`(서버), 웨이브를 둘로 나누기(감사), 사전 레드팀 슬롯(보안) | W3-07, W3-04, W3-01, W3-64 | |

## 7. PM이 계획에 반영할 문장

계획(`docs/plans/phase1-plan.md`)과 작업 JSON(`phase1-tasks.json`)에서 고칠 곳이다. 이 문서는 고치지 않았다. 작업 JSON은 같은 작업의 `brief`를 같이 맞춘다.

| # | 어디(찾을 문구) | 무엇으로 | 근거 |
|---|---|---|---|
| 1 | 9.1 G-11('QA `tutorialSwitch`로 표 전환 3사례'), A-T18 브리프('G-11의 표 전환은 QA `tutorialSwitch`로') | T18은 9단계 사례와 `tutorialSwitch`의 `Unavailable` 확인까지. 14단계 전환의 Play 확인은 Z1 뒤 T19·T20(RT-104 b) | W3-11 |
| 2 | A-T14('`tutorialSwitch(ladderId)`: Studio에서 활성 표 id를 덮어써 전환 시험'), 4.9 명령 표의 `tutorialSwitch` | `Ladder14`는 `Config.Package.ObjectiveLadder`가 있을 때만, 없으면 `Unavailable`. QA 안에 시험 표를 두지 않는다. 표 전환 3사례는 Edit 순수 함수(점검 코드 안의 가짜 표) | W3-11 |
| 3 | A-Z5b('`SpireBack`(0, −314)') | (0, −318), 상자 바닥 y 0.56. 거리 기준(3차원 반경 3, 노드·길은 수평), 턱 `Ledge`와 `Step1`~`4`의 이름·치수·태그 `Ground`, 가림 바위 폴더의 위치 | W3-50, W3-53 |
| 4 | 4.4 `BagService` 줄과 `EconomyService` 주석('광석 가치 합 … `BagService.valueOf` 한 곳') | `BagService.valueOfCounts(counts, multiplier): (total, lines)`를 더하고, `valueOf`는 그 함수에 현재 가방과 배율을 넣은 값(내림 정수)이라고 적는다. 한 곳은 `valueOfCounts`다 | W3-13 |
| 5 | 4.4 `ZoneService` 두 줄 | `getPortalPosition(zone)`의 zone = 포탈이 가는 존, `getMerchantPosition(zone)` = 상인이 있는 존, `getMarker`는 `ZoneData.Zone<zone>.Markers`의 Key. 해금 판정은 프로필이 없어도 존 1은 true. 상인 위치는 부팅 때 복사한 표, 비면 nil | W3-14, 조건 T12-11 |
| 6 | 4.1 `Notify` 행, 4.4 `TutorialService` 주석, A-T14('`Notify('goal')`'), A-T16(ToastController), A-T17('goal 축하') | goal 알림의 모양 `Notify('goal', 'toast.step_done', { n, id, i, total })`, 보내는 경우와 안 보내는 경우, `toast.soon_zone`은 T17이 띄운다, 토스트 중복 구분값 | W3-10 |
| 7 | 4.4 `MiningService.getSession(player): Session?` | `{ nodeId, startedAt, nextHitAt, lastHitAt }?`. 누적 타격 수는 `state.mining.hitsTotal` | W3-20 |
| 8 | 4.1 `MineState` 행, 4.4 `TutorialService.notify` 줄 | `Mining`일 때 `reason`은 빈 문자열. event 값은 `mine`·`sell`·`buy`·`coins` | W3-20 |
| 9 | 4.9 `state` 스키마 문단, A-T11~A-T14의 'QA Commands … N개' 문장, 5장 SB-QA-04 행 | 모듈별 `state` 분담(2.2의 11). `nodes`의 키는 `tostring(id)`, 최대 20개. 값은 프로필과 서비스 상태에서 읽는다 | W3-12 |
| 10 | 9.1 G-12('3초 뒤 사망 지점 … 부활'), A-T11 브리프, 4.10 '사망 지점 부활' 문단, 4.4 `MovementService` 주석('목적지 검증 …') | `MovementService.Start`가 `Players.RespawnTime = 3`을 쓴다. 지면 광선은 구조 지점 후보에만, 사망 지점 부활은 존 일치만, 스폰 폴백은 검증·텔레포트 없음, `pending = true` 안 씀 | W3-16 |
| 11 | 9.1 G-27 | Z5a(웨이브 5) 전에는 `Workspace.Zone1.Secrets` 아래 DISABLED가 예상값이다. T18은 FAIL로 세지 않고 개수를 적고 T19에서 `disabled=0`을 다시 본다. `PlayerGui.World_*` 줄은 정보보안팀이 T19 전에 더한다 | W3-54, W3-63 |
| 12 | A-T17 승인 기준 2('SettingsSet은 키·정수만, 같은 키 1초 디바운스') | '값은 그 키의 min~max 정수만, 같은 키 1초 디바운스, 모든 키 합쳐 0.2초 이상 간격'을 더한다와 버킷 대기(W3-67) | W3-45 |
| 13 | 4.4 '클라이언트 [T15~T17]' 틀 설명 | 컨트롤러 규칙 일곱 가지와 Order 표(2.3의 1·2) | W3-31 |
| 14 | 4.4 `Client.Core.Sfx` 주석('T15 swing·hit·break·break_one, T16 sell_cha·bag_full, T17 ui_buy'), 4.7 사운드 행 | T15 5키(+`bag_add`), T16 8키, T17 1키(2.3의 6). 등록은 `Init`에서 | W3-42 |
| 15 | 4.4 `ActionButton` 소유표 둘째 행('`Ring` 맥동(누르는 동안), 스윙마다 `Tap` 펄스'), A-T15('`Ring` 맥동·`Tap` 펄스') | 'T15는 `Ring`만: 켜기·맥동과 스윙마다 `Ring` 펄스(`Tap`은 모션 토큰)'. 첫 행에 `TouchHint`·`KeyHint`를 T16 것으로 더한다 | W3-37, W3-36 |
| 16 | 4.4 `UIState` 주석 줄 | 필드별 쓰는 쪽(2.3의 5). `lowFx`·`guideOn`·`userScale`·`locale`은 SettingsController만. 클라이언트는 플레이어 속성을 쓰지 않는다 | W3-33 |
| 17 | 4.4 클라이언트 블록(`UIScaler`·`TouchLayout`에 함수 줄이 없다) | `UIScaler`가 `Scale`을 스스로 찾는 방식과 T16 안쪽 함수 이름 | W3-32 |
| 18 | 4.8 Strings, A-T15·A-T16·A-T17의 문구 문장 | 접두사 분배표(2.3의 3), 보조 줄 문구, `settings.button_size` 문구, 모든 `Strings.get`에 로케일 인자 | W3-30 |
| 19 | A-T16 '② StringKey 라벨 채우기' | 채우는 범위(2.3의 4): T16과 T17의 몫. A-T17에도 자기 몫을 적는다 | W3-34 |
| 20 | A-T16의 `HudController`·`ActionController` 문장, A-T17 | 사이드 메뉴(두 버튼·배지)는 HudController, B·Y·패드 B는 ModalManager, 설정 버튼은 `ModalManager.open('Settings')`. `TouchHint`·`KeyHint`·말풍선은 ActionController | W3-35, W3-36 |
| 21 | A-T16 `LoadingController`('최소 1초, DataLoaded까지'), 4.4 `actionMode` 문장('`Hidden` 모달·로딩') | 로딩 판정 = `PlayerGui.Loading.Enabled`, 닫힘 조건(DataLoaded + HRP + 1초), 안전망(5초 강제 닫힘) | W3-38 |
| 22 | A-T16 `ActionController` 문장 | 입력의 모드는 누른 순간에 고정, Shop은 채광 중이 아닐 때만, Sell 전송 조건, 빈 가방이면 보내지 않음, 거리 갱신 주기 | W3-39 |
| 23 | A-T17 브리프 첫머리('UI 스펙 §5.6~§5.9'), '미리보기는 … ViewportFrame에 복제', '즉시 로컬 반영', '`Sfx.register('ui_buy')`' | §5.7~§5.9. 미리보기는 빈 Model에 Tool의 자식만 복제. 즉시 반영은 `UIState`로. 목표 카드 Row3 규칙과 상점 기본 탭. 패널 높이는 바꾸지 않고 터치가 아니면 `Row_ButtonScale`을 숨긴다(W2-60) | W3-35, W3-40, W3-33, 감사 XA-23 |
| 24 | A-T15 'Studio 경로' 줄 | `Workspace.ClientFx (런타임, 클라이언트)`를 더한다(3장 표는 T15·T16 공동) | 감사 XA-23 |
| 25 | 4.3 `OneHitCount` 행('F3 풀 연출 3회 판정은 이 값 하나로 한다'), 6.2 F3 행, A-T15('`OneHitCount` 속성 < 3이면 풀 연출') | 클라이언트는 `Start` 때의 속성값에서 시작해 로컬로 센다. 속성과 `NodeBroken`의 순서는 정하지 않는다 | 감사 XA-12, 클라 CL-22 |
| 26 | 4.1 'MineStart는 … 재전송 간격 ≥ 0.15초' 문장, A-T15 | 같은 노드 재전송은 2초, 다른 노드는 0.2초 이상. 0.15초는 하한일 뿐(정직한 최대 5.5/초) | 조건 T15-2 |
| 27 | 3장 규칙 7('T10 이월', '(T10 확인)') | 웨이브 3은 'T18 이월'·'(T18 확인)'이라고 덧붙인다 | W3-08 |
| 28 | 4.10 '판매' 줄('`[SMT][Trip]` 로그와 `TestLog.trip`', '`takeAll` + `EconomyService.add`'), 작업 JSON T13 요약, A-T13 | `Log.trip`만 부른다. 거리는 3D. TX 순서(8장 1번의 결론). `Stats.SalesCount`는 TX 안. 트립 아홉 키와 정의, `fullToSell` 재는 법 | W3-19, W3-22, 감사 XA-23 |
| 29 | 8장 작업 표의 T13·Z5b 제목 | 부록 A·작업 JSON의 제목과 같게 | 감사 XA-23 |
| 30 | A-T18M·A-T21 '경로' 줄의 '게시·저장은 CEO' | 저장은 PM(`save_place`), 게시는 CEO | 감사 XA-23, W1-99 |
| 31 | 4.4 `NodeService.onBroken … ; .stats(): table` 줄과 주석 | `stats(uid)`·`stats(player)`·`stats()` 세 모양, 필드 정의, 퇴장에서 지우지 않고 uid 표 200개. `cframe`·`halfSize`는 스폰 때 `GetBoundingBox`로 캐시 | W3-15, 서버 SV-14 |
| 32 | 4.4 `MiningService` 보상 정책 주석, 4.10 '채광 루프' 줄 | 파괴이면 수령자에게 `addOre`를 먼저, true일 때만 HP와 죽음. `MostDamage` 수령자 가방이 가득이면 막타 친 사람. 가짜 기여자는 수령자가 아니다. 루프는 플레이어마다 `pcall`과 `GUARD_ERROR` | W3-18, 조건 T12-3 |
| 33 | 4.4 `ToolService` 줄, 4.10 '채광 루프'의 '장착' | 이탈의 정의, 다시 쥐여 주는 것은 ToolService만, MiningService는 `isPickaxeEquipped`만 | W3-17 |
| 34 | 4.4 `Core.Log.beat`·`trip` 주석, 끝의 'SessionMetrics·TestLog 호출 규칙' | 비트 이름(`goal`·`skip`·`catchup`, `buy`의 id 꼴), 트립 아홉 키, `TestLog.count`의 `stop_<사유>` | W3-19 |
| 35 | 4.4 `EconomyService` 주석('위반 시 되돌리고 ECON_INVARIANT'), A-T11, 4.4 `StatsService.addXp` 주석('호출당 상한') | 넘치면 `maxCoins`로 자르고 `Log.warn`. `LifetimeCoins`는 `Debug`가 아닌 add 성공 때. 반환 코드 목록. `MAX_XP_PER_CALL = 100`, 넘으면 무시 | W3-21 |
| 36 | 4.4 `Core.Clock.now()` 주석('채광·노드·튜토리얼·Enforcement·JoinLimit이 쓴다') | 서버 넷 모두(`MovementService`의 표본 시각, `SellService` 쿨다운 포함) | W3-05 |
| 37 | 4.4 첫 문단('`Signal`은 … BindableEvent 기반이든 직접 만들든 구현 자유') | 지역 구현으로 고정, BindableEvent 금지 | W3-04 |
| 38 | 4.4 서비스 틀 설명 | 속성 첫 값은 `OnPlayerReady`에서. 프로필 값은 사건이 난 자리에서 쓰고 `OnPlayerLeaving`·`OnShutdown`에서 쓰지 않는다(종료 경로는 `OnPlayerLeaving`을 부르지 않는다) | W3-06 |
| 39 | 4.4 `BagService.registerCapacityBonus`, `MiningService.registerDamageModifier`·`registerDropModifier`, `SellService.registerMultiplier`, `MovementService.onSample` | 훅 `fn`의 모양과 단위, `ctx`, 표본의 `t`와 발화 조건(2.4 (1)) | 서버 SV-12 |
| 40 | 4.2 `BarrierOnly` 행, 4.7 `Secrets` 행 | 벽 윗면 13.2(뚜껑 8.15). `Lid` 피벗 방향, `Glint`·`PromptAttachment` 기준, `Atomic`, `<CacheId>_Rocks` 위치 | W3-51, W3-53 |
| 41 | 9.1 G-01, G-13 | T18 기대 요약 `fail=0 pass=13 skip=0 warn=2`와 서비스 14개 이름을 `ping`으로 센다. G-13의 '즉시 반영'에서 효과음·버튼 크기는 약 1초 | W3-02, W3-33 |
| 42 | A-T13 승인 기준 4의 Tool 항목 등 Edit에서 못 보는 승인 기준(4.1의 표) | '(T18 확인)'을 붙인다 | 서버 SV-18, 감사 XA-24 |
| 43 | A-Z1(웨이브 5) | `Strings.Objective`에 있는 키를 다시 정의하지 않는다 | 클라 CL-23 |
| 44 | 4.4 끝이나 14장에 새 절 | 웨이브 3 결정(W3-01~W3-72)과 이 문서 경로를 적는다 | — |

**계획 밖 문서(참고).** 사전 점검이 낡았다고 한 부서 문서의 문장이다. 디자인 문서는 PM이 디자인팀과 맞춘다.

- UI 스펙 6.4: `HudController`가 `SettingsController.open`을 부른다는 문장(→ `ModalManager.open('Settings')`), `GuideController`가 `Setting_Guide`를 읽는다는 문장(→ `UIState.guideOn`).
- UI 스펙 5.10.3: 로딩 닫힘 조건의 'HUD 준비'(→ 쓰지 않는다). 5.6.1: 'E·X로 요청해 Empty가 오면'(→ 빈 가방이면 로컬 처리). 2.3: `UIScaler` 의사코드가 `UIState`를 직접 읽는 부분(→ `bind`로 받는다). 3.7: 효과음 14키의 담당. 5.8.3: '진행 표시' 열과 가격 칩(→ `check.path` 규칙). 8.7: Core 키가 설정 표에 섞여 있는 것, `settings.button_size` 칸의 괄호 설명.
- 구현 워크플로 초안 `ops/workflows/smt-wave3-build.js`: DZ 할 일 문장의 '레벨 디자인 본문은 직접 고치지 않고 부록 파일에 쓴다'는 상자 설명에만 맞다(키오스크 2.3.2는 본문을 직접 고친다, W3-51).
- dev `config-notes.md`: `Tables.Play`에 `addXp` 상한 칸이 없다는 것(지금은 모듈 상수).

## 8. 종합 단계에서 PM에게 올린 것과 판정 (모두 판정했다)

### 8.1 판정한 것 (2026-11-15 12:05. 결정은 1장 끝의 W3-65~W3-72)

1. **판매 TX의 순서.** W3-13은 'SellService는 `takeAll()` 결과를 `valueOfCounts`에 넣어 합계와 줄을 만든다'이고, 정보보안 조건 T13-2는 '`peek`으로 합계를 먼저 계산하고 `add`가 `ok`일 때만 `takeAll`'이다(감사 XA-13도 '`takeAll` 전에 읽은 값'). `takeAll`을 먼저 하면 `add`가 실패할 때 광석이 사라진다. **권고(본문 T13 (가) 2)**: 둘 다 지킨다. `peek` → `valueOfCounts` → `add` → `ok`면 `takeAll` → 그 결과를 `valueOfCounts`에 넣은 값을 `SellResult`에 싣고 미리 계산한 값과 같은지 확인한다. `add`가 실패하면 가방은 그대로 두고 `SellResult(false, 'Busy', 0, {})`를 보낸다(실패 때의 코드는 어느 보고에도 없어서 새 코드를 만들지 않고 `Busy`로 했다). **→ PM 판정: 권고 승인(W3-65).**
2. **`MINE_NONODE`를 내는 범위.** 서버 SV-15는 '발급된 적 없는 id만 신호, 이미 발급됐는데 없거나 죽은 노드는 신호 없이 `NodeGone`'(G-16의 `MINE_NONODE` ≤ 5를 지키려는 것)이고, 정보보안 사전 검토 2장 표는 '없음·죽음·미해금'에, 보안 기준서의 신호 표는 '없는 ID·죽은 노드(정직한 경합으로도 생긴다)'에 낸다고 적었다(가중치 0.2). **권고(본문 T12 (가) 10)**: 사전 검토와 기준서대로 낸다(신호의 뜻을 바꾸는 일은 정보보안팀 몫이다). T18 G-16에서 5를 넘으면 그때 SV-15 방식으로 바꿀지 정한다. 미해금 존의 사유는 서버 보고대로 `Error`로 적었다. **→ PM 판정: 권고 승인(W3-66).**
3. **`SettingsSet` 전송 큐.** W3-45의 '0.2초 이상 간격'만으로는 '버킷 5/1에서 드롭 0'을 못 지킨다: 서로 다른 키를 0.2초 간격으로 보내면 6번째까지 통과하고 7번째가 드롭된다(정보보안 보고의 계산). 보이는 줄(PC 5줄, 터치 6줄)을 번갈아 계속 바꿔도 7번째 전송부터 드롭된다. 클라이언트 보고의 0.3초도 7번째가 드롭된다. **권고(본문 T17 (가) 16)**: 0.2초 간격과 키별 1초 디바운스는 그대로 두고, 큐가 서버 버킷(burst 5, 초당 1)을 같은 식으로 세어 모자라면 기다렸다 보낸다(로컬 용량 4). 승인하면 A-T17 승인 기준 2에 같이 적는다. **→ PM 판정: 권고 승인(W3-67). A-T17 승인 기준 2에 같이 적는다.**
4. **로딩 중 채굴 억제.** 감사는 '`LoadingController`가 `MiningInput.setSuppressed('Loading', true)`를 걸고 닫을 때 푼다(패드 R2는 가림막이 못 막는다), `setSuppressed`는 `Init` 전에 불려도 기억한다'이고, 클라이언트 보고는 '`LoadingController`는 다른 컨트롤러를 부르지 않는다'이다. 억제 이유 이름도 다르다(감사 `'Modal'`·`'Loading'`, 클라이언트 `'modal'`). **권고(본문 T15 (가) 6, T16 (가) 13)**: 감사 쪽. 호출은 늦게 찾아 `pcall`로 하고 MiningInput이 없어도 로딩은 닫힌다. 이름은 `'Modal'`·`'Loading'`. **→ PM 판정(W3-68): 권고를 쓰지 않는다.** `MiningInput`이 `PlayerGui.Loading.Enabled`를 직접 읽고(W3-38의 판정), `LoadingController`는 남의 컨트롤러를 부르지 않는다. 밖에서 거는 이유 이름은 `'Modal'` 하나다. 본문(2.3의 11, 2.4, 2.6, T15 (가) 4·6, T16 (가) 13, 6.4)을 이 판정대로 고쳤다.
5. **클라이언트의 노드 거리 계산.** 서버 보고는 '클라이언트도 `GetBoundingBox`로 잰다', 감사는 '템플릿 속성 `Width`·`HalfHeight`를 쓴다'이다. 속성은 실제 상자보다 작아서(돌 V1: 2.8 × 2.1 대 3.62 × 2.40 × 3.31) 속성을 쓰면 클라이언트가 서버보다 반 스터드쯤 짧게 닿는다(위험한 방향은 아니다). **권고(본문 T15 (가) 8)**: 서버와 같은 식(`GetBoundingBox`를 노드마다 한 번 계산해 캐시). **→ PM 판정: 권고 승인(W3-69). 광석 템플릿이 Atomic이라 모델이 통째로 온다.**
6. **ToolService의 점검 주기와 'MineStart 때'.** W3-17은 '짧은 주기와 MineStart 때 세어 판정'과 'MiningService는 `isPickaxeEquipped`만 본다'를 같이 적었다. MiningService가 `ensurePickaxeEquipped`를 부르지 않으면 ToolService는 MineStart를 직접 알 수 없다. **권고(본문 T13 (가) 7)**: 세기·이탈 처리·다시 장착은 ToolService의 주기 루프가 한다(주기는 지역 상수, 1초 권고). `isPickaxeEquipped`는 읽기 전용으로 두고, MineStart에서 장착이 아니면 `NotEquipped`로 거절한다(다음 주기에 다시 장착되면 클라이언트의 다음 `MineStart`가 통과한다). **→ PM 판정: 권고 승인(W3-70). 주기는 1초.**
7. **`Sell` 연타와 버킷.** 잠금 0.5초(초당 2번)와 서버 버킷 3/1이라, 판매가 계속 거절되는 동안(예: `Unreachable`) 0.5초마다 누르면 6번째가 드롭된다. 빈 가방 연타는 W3-39로 막았고, 성공하면 가방이 비어 더 못 보낸다. 감사의 기본값은 '속도 제한과 잠금 값은 그대로 둔다'였다. **권고**: 값을 바꾸지 않고 남는 위험으로 받아들인다. Edit의 버킷 시뮬 입력은 '0.5초 간격 3번'으로 하고(2.3의 12), T18에서 거절이 이어질 때의 드롭 수를 적는다. 드롭이 나오면 그때 '거절 응답 뒤 잠금 1초'를 정한다. **→ PM 판정: 권고 승인(W3-71).**

### 8.2 이렇게 읽었다 (PM이 확인했다. 9의 상인 표만 W3-72로 바꿨다)

8. **서비스가 아닌 모듈을 읽는 방식.** 서버 보고는 '`_deps` 이음매와 늦은 require로만', 감사는 '코어·보안 모듈은 바로 require해도 된다'였다. 2.2의 3에는 '바로 require해도 되지만, Edit 점검에서 가짜로 바꿀 것은 `_deps`로, 사본 폴더에서 require해도 오류가 없게'로 적었다(`PlayerService`가 지금 그렇게 한다).
9. **정보보안 조건을 따라 서버 보고와 다르게 적은 것.** `REMOTE_BADARGS`의 `d`는 고정 이름 `'SettingsSet'`(서버 보고는 키를 붙였다). `triggerSell`은 `times ≤ 20`(서버 보고는 5). 템플릿이 없는 단계는 `Log.error` 한 번(서버 보고는 오류가 아닌 로그). `Stats.SalesCount`는 판매 TX 안(브리프와 서버 보고는 블록 밖). `MineState`의 Idle `nodeId`는 0. MineStart에서는 가방을 보지 않는다(조건 T12-1의 순서에 없다. 첫 타격 재검사가 낸다). 덧붙여 조건에 글자로는 없지만 이렇게 적었다: 매 타격 재검사에서 끝날 때는 신호를 내지 않는다(보안 기준서 5.3의 본보기가 '정직한 이탈일 수 있으므로 점수 없이 종료'다). QA `forceHit`의 막타가 가짜 기여자이고 받을 사람이 없으면 지급 없이 파괴만 한다. 그리고 하나는 조건 그대로 두고 알리기만 한다: 상인 표가 비어 `TooFar`일 때도 조건 T13-1 문장대로면 `SELL_RANGE`(3점)가 난다. 이것은 맵 결함인데 정직한 플레이어가 점수를 받는 길이다. 이 경우만 신호를 빼려면 정보보안팀과 정한다(본문은 조건대로다). `MineState` 사유는 채광 중이던 노드가 깨져 끝나면 `NodeBroken`, 시작할 때 이미 없거나 죽은 노드면 `NodeGone`으로 나눴다(클라이언트 처리는 둘 다 재조준이다). **→ PM 판정(W3-72): 상인 표가 빈 경우는 신호를 내지 않고 `Log.error`를 서버당 한 번 남긴다(본문 T13 (가) 1의 ④를 고쳤다). 나머지는 적힌 대로다.**
10. **`'coins'` 알림을 보내는 QA 명령.** W3-20은 '`coins`(QA)'라고만 했다. T14의 `questEvent()`가 `notify(player, 'coins')`를 부르고, T11의 `grantCoins`도 지급 뒤 서비스가 있으면 같은 것을 부르게 적었다(건너뛰기 시험에서 코인을 준 뒤 바로 재평가되게).
11. **클라이언트는 플레이어 속성을 로컬로 쓰지 않는다.** W3-33에 이 문장은 없지만 '효과음과 버튼 크기는 서버 속성이 돌아온 뒤 반영'이 그 뜻이라고 읽었다(감사 Q9의 기본값). 클라이언트 보고의 `LocalPlayer:SetAttribute`는 쓰지 않는다.
12. **QA `setCapacity(kg)`.** 훅은 비율을 돌려주므로 QA가 kg을 비율로 바꿔 넣는다(바꾸는 식은 T11이 정한다). 훅의 음수는 0으로 보는 규칙 때문에 기본 용량보다 작은 용량은 만들 수 없다. 그래서 지금 규칙으로 RT-100이 볼 수 있는 것은 '0·음수·NaN을 넣어도 용량이 1 이상이고 유한하다'까지다. '용량 0 상태'를 실제로 만들어야 하면 정보보안팀이 방법을 정한다.
13. **DZ의 운영 세 가지.** ① 워크플로 초안의 '레벨 디자인 본문은 직접 고치지 않는다'는 상자 설명에만 해당하고 키오스크 2.3.2는 본문을 고친다(W3-51) ② 디자인 보고의 '고치기 셋을 끝내고 보고한 뒤 Z5b 시작'은 워크플로에 중간 보고가 없어 '맨 먼저, 되도록 20분 안, 끝낸 시각을 보고에 적는다'로 적었다 ③ UI 트리 덤프는 `90_dump`로 다시 뽑아 287줄만 바뀌는지 확인하게 했다(감사의 '다시 뽑는다'와 디자인의 '한 줄만 고친다'를 합쳤다).
14. **모양을 작업에 맡긴 칸.** `state.quest.claimed`는 프로필 `Tutorial.Rewarded`를 옮긴 것으로 읽었다. `state.cfg.prices`의 모양은 T13이 정해 보고에 적는다. `World_FloatText` 풀 8개의 이름은 모두 `World_FloatText`로 적었다(W3-41의 '이름을 바꾸지 않는다').

## 부록: 문제 id 대응표

사전 점검의 문제 98건이 이 문서의 어디에 반영됐는지다. '(가) 3'은 3장 그 작업 절의 (가) 지시 3번이다. 채택하지 않은 제안은 6.4에 이유와 함께 있다.

### 서버 개발 보고 (20건)

| id | 크기 | 작업 | 반영한 곳 |
|---|---|---|---|
| 서버 SV-01 | major | T14 | W3-11, T14 (가) 10·11, 6.4(QA 시험 표는 쓰지 않는다), 7장 1·2 |
| 서버 SV-02 | major | T14 | W3-10, 2.4 (3), T14 (가) 6, T16 (가) 14, 7장 6 |
| 서버 SV-03 | major | T12 | W3-14, T12 (가) 1, 2.4 (1) |
| 서버 SV-04 | major | T12 | W3-06, 2.2의 4, T12 (가) 3, T13 (가) 6 |
| 서버 SV-05 | major | T12 | W3-15, T12 (가) 9, 2.4 (1) |
| 서버 SV-06 | major | T11 | W3-16, T11 (가) 7·8 |
| 서버 SV-07 | major | T13 | W3-17, T13 (가) 6·7 |
| 서버 SV-08 | major | T11 | W3-12, 2.2의 11 |
| 서버 SV-09 | minor | T11 | W3-13, 2.4 (1), T11 (가) 4, T13 (가) 2 |
| 서버 SV-10 | minor | T11 | W3-04, 2.1의 6, 2.2의 1·11 |
| 서버 SV-11 | minor | T11 | W3-05, 2.2의 6, 7장 36 |
| 서버 SV-12 | minor | T11 | W3-20, 2.4 (1), 7장 39 |
| 서버 SV-13 | minor | T13 | W3-19, 2.4 (5), T13 (가) 3 |
| 서버 SV-14 | minor | T12 | T12 (가) 6, 2.4 (1), 7장 31 |
| 서버 SV-15 | minor | T12 | T12 (가) 10·11, 8장 2번, 6.4 |
| 서버 SV-16 | minor | T12 | W3-18, T12 (가) 15 |
| 서버 SV-17 | minor | T11 | W3-21, T11 (가) 10, 6.3 |
| 서버 SV-18 | minor | T13 | T13 (가) 10, T12 (가) 3·18, 7장 42 |
| 서버 SV-19 | minor | T11 | W3-21, T11 (가) 1·2·3과 (다), T12 (가) 5 |
| 서버 SV-20 | minor | PM | W3-07, 2.2의 1, 5.1의 1, 6.3 |

### 클라이언트 개발 보고 (23건)

| id | 크기 | 작업 | 반영한 곳 |
|---|---|---|---|
| 클라 CL-01 | blocker | T15·T16·T17 | W3-30, 2.3의 3, T15 (가) 19, T16 (가) 19, T17 (가) 23 |
| 클라 CL-02 | blocker | T15·T16·T17 | W3-32, 2.3의 7, T16 (가) 12, 6.4 |
| 클라 CL-03 | blocker | T14·T16·T17 | W3-10, 2.4 (3), T14 (가) 6, T16 (가) 14, T17 (가) 12, 6.4 |
| 클라 CL-04 | blocker | T15·T16·T17 | W3-31, 2.3의 1·2 |
| 클라 CL-05 | major | T15·T16 | W3-37, 2.3의 9, T15 (가) 12 |
| 클라 CL-06 | major | T16·T17 | W3-35, 2.3의 9, T16 (가) 9, T17 (가) 1 |
| 클라 CL-07 | major | T16·T15 | W3-36, 2.3의 9, T16 (가) 8 |
| 클라 CL-08 | major | T17 | W3-40, T17 (가) 7~12 |
| 클라 CL-09 | major | T16·T17 | W3-32, 2.3의 7, T16 (가) 12 |
| 클라 CL-10 | major | T17·T16·T15 | W3-33, W3-34, 2.3의 4·5, T17 (가) 14 |
| 클라 CL-11 | major | T16 | W3-38, 2.3의 11, T16 (가) 2·13 |
| 클라 CL-12 | major | T16 | W3-39, T16 (가) 2~6 |
| 클라 CL-13 | major | T15·T16·T17 | W3-63, W3-40, W3-41, 2.3의 10, T17 (가) 4, 6.1 |
| 클라 CL-14 | major | T15·T16·T17 | W3-44, 2.3의 13, 2.6 |
| 클라 CL-15 | major | T17 | W3-40, T17 (가) 3·4·5 |
| 클라 CL-16 | minor | T15·T16·T17 | W3-45, 2.3의 12 |
| 클라 CL-17 | minor | T15·T16·T17 | W3-42, 2.3의 6, 6.4 |
| 클라 CL-18 | minor | T15·T16 | 2.3의 10 |
| 클라 CL-19 | minor | T15·T16 | 2.3의 10 |
| 클라 CL-20 | minor | T17 | W3-45, T17 (가) 16, 8장 3번 |
| 클라 CL-21 | minor | T17 | T17 (가) 18·19, 2.6 |
| 클라 CL-22 | minor | T15 | T15 (가) 11, 7장 25 |
| 클라 CL-23 | minor | T17 | T17 (가) 23, 6.2, 7장 43 |

### 디자인 보고 (10건)

| id | 크기 | 작업 | 반영한 곳 |
|---|---|---|---|
| 디자인 A-01 | major | DZ | W3-50, DZ (가) 6, 7장 3 |
| 디자인 A-02 | minor | DZ | W3-53, DZ (가) 7 |
| 디자인 A-03 | minor | DZ | W3-53, DZ (가) 8 |
| 디자인 B-01 | minor | DZ | W3-53, DZ (가) 9·11, 7장 40 |
| 디자인 B-02 | minor | DZ | W3-53, DZ (가) 10 |
| 디자인 C-01 | major | DZ | W3-54, DZ (가) 12, 5.9의 6, 7장 11 |
| 디자인 D-01 | major | DZ | W3-51, DZ (가) 3 |
| 디자인 D-02 | minor | DZ | W3-51, DZ (가) 3 |
| 디자인 E-01 | minor | DZ | W3-52, DZ (가) 4 |
| 디자인 G-01 | minor | DZ | W3-01, 2.1의 5, DZ (가) 1 |

### 정보보안 보고 (20건)

| id | 크기 | 작업 | 반영한 곳 |
|---|---|---|---|
| 보안 XT-01 | major | T11~T14 | W3-12, 2.2의 11, T11 (가) 11, T12 (가) 17, T13 (가) 8, T14 (가) 10 |
| 보안 XT-02 | major | T12 | W3-15, T12 (가) 9·16 |
| 보안 MN-01 | major | T12 | W3-18, T12 (가) 15 |
| 보안 CL-01 | major | T15~T17 | W3-45, 2.3의 12, T17 (가) 16, 8장 3번 |
| 보안 AL-01 | major | 정보보안팀 | W3-63, W3-41, 2.3의 10, 6.1 |
| 보안 SC-01 | minor | 정보보안팀 | W3-62, 2.2의 12, 6.1 |
| 보안 EC-01 | minor | T11 | W3-21, T11 (가) 2 |
| 보안 EC-02 | minor | T11 | T11 (가) 3·11, 8장 12번 |
| 보안 MN-02 | minor | T12 | T12 (가) 12 |
| 보안 MN-03 | minor | T12 | T12 (가) 7·17 |
| 보안 MN-04 | minor | T12·T13 | W3-22, T12 (가) 2, T13 (가) 1 |
| 보안 SH-01 | minor | T13 | W3-17, T13 (가) 6·7 |
| 보안 TU-01 | minor | T14 | T14 (가) 9 |
| 보안 TU-02 | minor | T14 | W3-11, T14 (가) 10 |
| 보안 CL-02 | minor | T15 | T15 (가) 3, 2.3의 12 |
| 보안 CL-03 | minor | T15 | T15 (가) 9·10, 5.9의 3 |
| 보안 CL-04 | minor | T15~T17 | 2.3의 6 |
| 보안 XT-03 | minor | T13·T14 | T13 (가) 2, T14 (가) 3, 8장 1번 |
| 보안 XT-04 | minor | T11 | T11 (마), 5.9의 1, 6.2, 6.3 |
| 보안 XT-05 | minor | PM | W3-11, T14 (마), 6.2, 7장 1 |

### 교차 감사 보고 (25건)

| id | 크기 | 작업 | 반영한 곳 |
|---|---|---|---|
| 감사 XA-01 | major | T15·T16·T17 | W3-30, 2.3의 3 |
| 감사 XA-02 | major | T16·T17 | W3-34, 2.3의 4 |
| 감사 XA-03 | major | T16·T17 | W3-35, 2.3의 8·9, T16 (가) 9, T17 (가) 1 |
| 감사 XA-04 | major | T11~T14 | W3-12, 2.2의 11 |
| 감사 XA-05 | major | T14·T16·T17 | W3-10, 2.4 (3) |
| 감사 XA-06 | major | T15·T16·T17 | W3-31, 2.3의 1·2 |
| 감사 XA-07 | major | 전부 | W3-02, 2.1의 2, 4.3의 1 |
| 감사 XA-08 | major | T14 | W3-11, T14 (가) 10·11 |
| 감사 XA-09 | major | T13 | W3-19, T13 (가) 3, 2.4 (5) |
| 감사 XA-10 | major | T12 | W3-15, W3-06, 2.2의 5, T12 (가) 9 |
| 감사 XA-11 | major | T15·T16·T17 | W3-33, 2.3의 5, T17 (가) 14·17 |
| 감사 XA-12 | minor | T12·T15 | T15 (가) 11, 2.4 (2), 7장 25 |
| 감사 XA-13 | minor | T11·T13 | W3-13, 2.4 (1), T13 (가) 2, 8장 1번 |
| 감사 XA-14 | major | T12·T14 | W3-14, 2.4 (1), T12 (가) 2, T14 (가) 8 |
| 감사 XA-15 | minor | T12·T13·T14 | W3-20, W3-17, W3-19, 2.4 (1)·(3)·(5) |
| 감사 XA-16 | minor | T15·T16·T17 | W3-42, 2.3의 6 |
| 감사 XA-17 | minor | T15·T16·T17 | W3-32, W3-37, 2.3의 7·9, 6.4 |
| 감사 XA-18 | minor | DZ·T17 | W3-01, 2.1의 5, 2.5, T17 (가) 19, DZ (가) 1 |
| 감사 XA-19 | minor | DZ | W3-54, DZ (가) 12, 6.2 |
| 감사 XA-20 | minor | T11 | W3-16, T11 (가) 9, 6.4 |
| 감사 XA-21 | minor | T16 | W3-39, T16 (가) 4, 8장 7번 |
| 감사 XA-22 | minor | T11~T14 | 2.2의 11 |
| 감사 XA-23 | minor | 전부 | W3-08, 2.1의 8, T13 (가) 3, T17 (가) 18, 7장 23·24·27~30 |
| 감사 XA-24 | minor | 전부 | 4.1, 7장 42 |
| 감사 XA-25 | minor | 전부 | W3-03, W3-01, 2.1의 1·3, 4.3 |
