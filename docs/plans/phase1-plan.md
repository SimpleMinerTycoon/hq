# 1주 차 프로토타입 구현 계획 (바인딩)

| 항목 | 내용 |
|---|---|
| 작성 | PM(총괄), 2026-11-09. 검토 반영 개정 2026-11-10 |
| 상태 | 바인딩 계획. 독립 검토(blocker 1, major 16, minor 17)와 정보보안팀 게이트 1 검토(조건부 통과, major 3, minor 13)를 모두 반영했다(14장). 존 1 패키지(6장)는 CEO 승인 전이며, 승인된 항목만 작업을 실행한다(12장 승인 상태 표, 작업 JSON의 `approval`) |
| 숫자의 원본 | `docs/SimpleMinerTycoon_기획안.md` v0.3. 숫자는 `Config`에서 읽는다. 이 문서는 구조·이름·순서를 정한다 |
| 입력(모두 읽음, 누락 파일 없음) | 개발 안 A·B, `Config.luau`(v0.3 동기화본)·`SecurityConfig.luau`·`config-notes.md` 8절, 레벨 디자인, UI/UX 스펙, 정보보안 위협 모델 v0.2·보안 기준 v0.2·레드팀 계획 v0.2·독립 검토·Config 검토·계획 보안 검토(`reviews/2026-11-09-phase1-plan-review.md`), 존 1 아이디어 패키지(PM 권고안), `vendor/ProfileStore/SOURCE.md`와 원본 소스(세션 인수·종료 처리 확인), `sim/first15.py`(2026-11-10 개정, 14장) |
| 범위 | 존 1 '초원 채석장': 홀드 채광(클라이언트는 시작·중지만), 공유 노드 HP·리스폰, kg 가방·무게 감속·서버 소유 WalkSpeed, 입구 상인 판매, 곡괭이 1~2·가방 1~3, 목표(튜토리얼) 시스템, ProfileStore 저장, 서버당 5명, 그리고 '15분 테스트'의 실행·판정(T21)과 라이브 테스트 기록(`TestLog`) |
| 범위 밖 | 집, 훈련 기구, 펫 시스템, 캠프, 포탈 2~8, 환생, 랜덤 상자, 패스·결제, 분석 전송, 리더보드. 저장 칸·등록 훅·기능 스위치만 지금 만든다 |
| 규칙 | 모든 이름(경로·리모트·태그·속성·함수)은 이 문서 그대로 쓴다. 바꾸려면 PM이 이 문서를 먼저 고친다. 작업은 맡은 Studio 경로만 고치고, 스크립트는 `departments/dev/src/`, 맵·에셋 빌드 스크립트는 `departments/design/build/`, 레드팀 기록은 `departments/security/redteam/`, 15분 테스트 결과는 `docs/tests/`에 두며 커밋하지 않는다(PM이 커밋) |
| 작업 목록 | `docs/plans/phase1-tasks.json` (이 문서 8장과 같은 내용. 조건부 작업은 `approval`·`runIf` 필드로 표시) |

## 0. 한 장 요약

**결론.** 안 A(보안·견고성 우선)를 뼈대로 쓰고, 안 B에서 단순화 4가지와 정보보안 기준서의 패턴(RemoteGuard, 거리 예산 MovementGuard, Enforcement, JoinLimit)을 합친다. 서버가 모든 판정을 하고 클라이언트는 의도(노드 ID, 구매 항목, 판매 요청, 설정 값)만 보낸다. 서버 메모리의 `profile.Data`가 유일한 원본이다.

| # | 결정 | 이유 |
|---|---|---|
| 1 | 서버 코드는 모두 `ServerScriptService.Server` 아래(서비스 레지스트리 자동 발견, `Init/Start/On*` 훅). 보안 모듈은 `Server.Security` 폴더 하나 | 병렬 작업에서 공유 목록 파일이 없다. 서버 전용 경계가 한 폴더로 보인다 |
| 2 | 리모트 11개(C2S 5, S2C 6). 정의는 서버 전용 `Server.Net.RemoteDefs` 한 곳, 연결은 `RemoteGuard`로만. 속도 제한 숫자는 서버 전용 `SecurityConfig.Rate` | SB-RM-01~05, 기준서 §2.5 확정 7건 |
| 3 | 판매는 `Sell` 리모트(인자 없음)로 받는다. 상인 `ProximityPrompt`는 쓰지 않는다 | UI의 맥락 버튼(채굴↔판매)·E·X와 바로 맞고, 입구가 하나다 |
| 4 | 상태 복제는 플레이어 속성 + 이벤트. 스냅샷 RPC(`StateRequest`/`StateDelta`)는 만들지 않는다 | 1주 차 UI가 쓰는 값은 모두 스칼라다(안 B). 리모트 표면이 줄어든다 |
| 5 | 채광: 서버 Heartbeat 단일 루프, 한 틱 1타격·위상 유지·`MAX_CATCHUP` 2, 접속 시 `nextHitAt` 초기화, 킵얼라이브 2초/5초, `MineStart` burst 20 | SB-AC-02·06, SB-RM-04 |
| 6 | 이동: 기준서 §4.5 거리 예산(누수 버킷)을 그대로 구현. `FloorMaterial`·Humanoid 상태 사용 0건. 기본 제재 모드 `revert` | SB-MV-02~17, SB-EF-03, CR-22 |
| 7 | 리셋 정책 D-2: **사망 지점 부활**을 기본값으로 구현(CEO 확인 요청). 같은 자리에서 60초 안에 두 번째로 죽으면 가장 가까운 길 위로 꺼내 준다(끼임 규칙). `Server.Tables.Play.Respawn.mode`로 끈다 | 보안 권고 (가), RT-85를 BLOCKED로 두지 않는다. 정직한 플레이어의 탈출 수단을 남긴다 |
| 8 | 저장: 공식 ProfileStore(커밋 `45c9847`), 키 `Player_<UserId>`, 자동 저장 60초, 로드 제한 90초(세션 인수 약 45초보다 길게). Studio 기본 Mock, Studio이면서 `QA_PERSIST`일 때만 `_Dev`(T07 판정 전에는 Mock만), 라이브는 `SMT_Profiles_Test_R<회차>`이고 Mock 폴백 없음 | SB-DT-01~13, 안 A D6, PR-03 |
| 9 | Config는 영역별 자식 모듈로 나눈 집계 모듈로 Studio에 넣는다(공개 API는 지금과 같다). 검사 함수는 서버 전용 `ConfigCheck`로 옮기고, 클라이언트가 읽지 않는 판정 상수는 서버 전용 `Server.Tables.Play`로 옮긴다 | SB-SV-05(W1 구조), 결정 D-5, PR-06 |
| 10 | 구역 볼륨·마커·2단계 소켓은 `ServerStorage.ZoneData`에, 보행 면은 `CanQuery = true`, 투명 벽은 `BarrierOnly`, 맵 루트는 태그 `MapRoot` | SB-SV-09, SB-MV-15 |
| 11 | 존 1 패키지(F1~F5 필수, Z1~Z9 선택)는 항목마다 따로 지울 수 있는 모듈(서비스·컨트롤러·`Config.Package.<Id>`·`Strings.Pkg_<Id>`)로 만든다. 항목 사이 의존(목표 문구↔쇠사슬, 보조 줄↔숨은 상자)은 데이터의 대체 문구 키와 컨트롤러 리졸버로 끊는다 | CEO가 어느 항목을 빼도 다른 파일을 고치지 않는다 |
| 12 | 광석 노드 192개(입구 80, 중층 48, 심층 64). E07·E10은 태그 없는 예비 | 5명 기준 남는 비율 a ≥ 40% |
| 13 | 라이브 15분 테스트의 판정 자료는 서버가 플레이어별 요약(uid·숫자·서버가 정한 키만)을 퇴장할 때 DataStore `SMT_TestLog`에 쓰고, PM이 테스트 뒤 읽는다(`Core.TestLog`). 콘솔 로그는 보조 | 라이브 콘솔은 그 서버에 들어간 편집 권한 계정만 보고 휘발된다. 서버 정원이 5명이라 관찰자는 들어갈 수 없다 |
| 14 | 15분 테스트는 작업 T21(PM·CEO)로 실행·판정한다. 레드팀에서 치명·높음 FAIL이 나오면 T20F(수정) → T20R(재시험) 루프를 돈다 | 게이트를 작업으로 만든다 |

**웨이브.** 1 기초(병렬 7) → 2 에셋·스모크(디자인 2 + 스모크 플레이테스트) → 3 게임 시스템·클라이언트(병렬 8~10) → 4 코어 통합 플레이테스트 + CEO 실폰 점검 1차 → 5 존 1 패키지(병렬, 승인 항목만) → 6 최종 통합·15분 리허설 → 7 레드팀(보안 게이트 2) → 8·9 (FAIL일 때만) 수정·재시험 → 10 15분 테스트 실행·판정. 한 웨이브 안에서는 Edit 작업을 먼저 병렬로 끝내고, 플레이테스트 작업은 그 뒤에 한 번에 한 에이전트만 한다. 날짜는 8.1절.

---

## 1. 최종 아키텍처

### 1.1 안 A·B에서 가져온 것

| 영역 | 채택 | 출처 | 이유 |
|---|---|---|---|
| 서버 구조 | 서비스 레지스트리(폴더 자동 발견, `Order`, `Init/Start`, 플레이어 수명주기 훅) | A §2.5 | 병렬 구현에 공유 목록이 없다. 패키지 서비스를 지우기만 하면 빠진다 |
| 리모트 계층 | 정의 표 한 곳 + `RemoteGuard`(기준서 §2.3 패턴) | A D1 + 기준서 | 검증 누락이 생길 수 없다 |
| 채광 | 서버 루프·전역 스윙 시계·세션 1개·사유 문자열·경계 상자 거리 | A §5 | 기준서 SB-AC-02의 '한 틱 1타격'으로 수정 |
| 노드 | 증가 ID(재사용 없음, 상한 2^31−1), HP는 노드 속성, 파괴 기록은 리스폰까지 보관 | A §6.4 | 등급은 **리스폰마다 구역 비율로 다시 굴린다**(레벨 디자인·B. 수급 계산의 전제) |
| 데이터 | `profile.Data` 단일 원본, Mock 기본, 마이그레이션·새니타이저, 2단계 필드 자리 | A §3 + 기준서 §6 | 저장 칸을 지금 만들어 이후 이전이 없다 |
| 캐릭터 | `CharacterAutoLoads = true` 유지, 프로필 로드 전 HRP 앵커, 로드 후 훅 | A D14 | `false`이면 `StarterGui`가 캐릭터 생성 때까지 PlayerGui로 오지 않아 로딩 화면이 늦게 뜬다 |
| 상태 복제 | 플레이어 속성 + 이벤트, 스냅샷 RPC 없음 | B §3.7 | 1주 차 UI는 스칼라만 쓴다 |
| 판매 | 리모트 하나(`Sell`) | UI 스펙 §7.3 | 맥락 버튼과 일치(기준서 §2.5 '둘 중 하나로 확정') |
| 클라이언트 | `StarterPlayerScripts.Client`(Main + Core + Controllers 자동 발견). `StarterGui`에는 스크립트를 두지 않는다 | A §2.1 변형 | 디자인 빌드가 GUI 트리를 다시 만들어도 코드가 지워지지 않는다(소유 분리) |
| 디버그 | `ServerStorage.DebugBridge`(BindableFunction, Studio 전용) + 명령 모듈 자동 발견. 허용은 대상 플레이어 기준(`UserId ≤ 0` 또는 서버 전용 `QAOwners`에 든 CEO UserId 1개) | A §12.5 + 기준서 §7 | 리모트 0개, 이중 잠금. Play(1인)의 플레이어는 CEO 실제 계정이라 `QAOwners`가 비면 모든 명령이 거절된다 |
| 판매·용량 훅 | `SellService.registerMultiplier`, `BagService.registerCapacityBonus`, `MiningService.registerDamageModifier/registerDropModifier`, `StatsService.addXp` | A D11 | 펫·집·패스·환생이 본문을 고치지 않고 붙는다 |

### 1.2 채택하지 않는 것 (기준서 §0.5 대응, 한 줄씩)

| 초안 | 내용 | 처리 |
|---|---|---|
| A §7.2 | `Humanoid.FloorMaterial` 공중 판정, `AIRBORNE_RATIO`, `MAX_AIR_SECONDS`, 3초 누적 창 | **삭제.** 기준서 §4.5 거리 예산과 서버 광선으로 대체. 서버 코드의 `FloorMaterial`·`GetState`·`HumanoidStateType`·`PlatformStand` 판정 사용 0건 |
| A D9 | 리모트별 레이트를 공개 정의 모듈에 둠 | **채택 안 함.** 레이트 숫자는 `SecurityConfig.Rate`(서버 전용) |
| A T15 / 기준서 SB-RM-08 | S2C 리모트 허니팟 | **연결하지 않는다(A T15).** RT-11은 N/A로 기록. 허니팟(SB-RM-11)은 W2 검토 |
| A | `ReportClientError`, `Telemetry`, `StateRequest`, `StateDelta`, 예약 리모트 8개(`GachaBuy` 포함) | **만들지 않는다.** 15분 테스트 빌드에서 클라이언트 문자열이 로그로 가는 경로 0(SB-LG-06). 2단계 리모트는 기능이 켜질 때 `RandomBox*` 계열 이름으로(SB-RM-10) |
| A | `Config.Movement` 속도 검사 상수, `Config.Mining.REACH_SLACK_STUDS`, `SecurityConfig` 평평한 대문자 키 | 묶음 방식 `SecurityConfig.Move/Mining/Sell/Prompt/Rate/Enforce`로 옮긴다 |
| A | 스윙 따라잡기 '한 스텝 2회' | 한 틱 1타격, `nextHitAt = max(nextHitAt + 간격, now − 간격 × (MAX_CATCHUP − 1))` |
| A | leaderstats `코인` | 만들지 않는다(1주 차에 순위·점수판 없음, 법무 점검). CEO 초안 `RebirthStars`용 속성 `Rebirths`(0)는 발행해 둔다 |
| B L576 | `Net`을 `ReplicatedStorage.Shared`의 서버·클라이언트 겸용 모듈로 | 채택 안 함(SB-SV-02). 서버 `Server.Net`과 클라이언트 `Client.Core.NetClient`를 나눈다 |
| B L556·L650 | `MineTarget(nil)` 중지를 레이트 제한에서 제외 | 채택 안 함. `MineStart`/`MineStop` 분리, 둘 다 전역 버킷에 센다 |
| B L905 | `SpeedFlags` 플레이어 속성 | 채택 안 함(SB-CX-03). Studio 전용 `SEC_WouldAct`만 |
| B L896 | `SeatPart ~= nil`이면 이동 검사 생략 | 채택 안 함. `ServerSeat` 태그 좌석만(1주 차에는 없음) |
| B L1736 | `StreamingEnabled = false` | 채택 안 함. `true` 유지, 클라이언트는 노드 부재를 견딘다 |
| B | 1주 차 근력·스피드 0·0 고정 | 채택 안 함. 기획안·`Config.StartingState`대로 **Lv 1**(XP 0)에서 시작. 자동 성장은 패키지 Z3 |
| B §8 | 가방을 합(`Load`/`Value`)으로 저장 | 채택 안 함. 광석별 개수만 저장하고 kg·가치는 Config로 계산(SB-AC-05 권장) |
| 레벨 §2.8 | 런타임 노드 태그 `MineNode`, `NodeId` 문자열, 구역 볼륨을 `Workspace`에 | 태그 `OreNode`, `NodeId` 숫자, 볼륨은 `ServerStorage.ZoneData`(2장) |
| UI §7.3 | `BuyUpgrade("pickaxe")`, 킵얼라이브 0.5초/1초, `ObjectiveDone`, `MineHit.broke` | `ShopBuy("Pickaxe")`, 2초/5초, `Notify(kind="goal")`, 파괴는 `NodeBroken`(2장) |

### 1.3 결정 항목 처리

| # | 결정 | 이 계획의 처리 |
|---|---|---|
| D-1 | Server Authority | 채택하지 않고 `AuthorityMode = Automatic` 유지. 평가는 게이트 1 이후 별도 작업. 결과 전까지 기준서 §4 전부 MUST |
| D-2 | 캐릭터 리셋 | 사망 지점 부활(가)을 기본으로 구현하고, 끼임 규칙(같은 자리 5스터드 안에서 60초 안 두 번째 사망이면 반경 30 안 가장 가까운 `Ground` 길 위)을 둔다. 상인 쪽으로 보내지 않아 무료 귀환은 계속 막힌다. CEO 확인(12장 Q9). 거절되면 `Server.Tables.Play.Respawn.mode = "Spawn"` 한 줄 |
| D-3 | 노드 보상 | 기본 `LastHit` + F1 완화(남이 깎는 노드 자동 조준 벌점). `Server.Tables.Play.Mining.rewardMode = "MostDamage"`(자리에 있는 사람 중 가장 많이 깎은 사람)로 바꿀 수 있게 구현. 15분 테스트는 `LastHit`, `nodeStats`(막타 비율·피해 비율·'HP ≤ 1타' 타격 수)를 보고 **공개 출시 전** 확정(Q8, PR-11) |
| D-4 | 밴 전 문의 창구 | 1주 차는 `MODE = revert`라 밴 없음. 출시 점검 전 결정 |
| D-5 | SB-SV-05 시점 | **W1 구조(영역별 자식 모듈), W2 출시 빌드에서 존 6~8·심연·시즌·★ 표를 서버 전용으로 이동.** 이 계획이 확정한다 |
| D-6 | 상품 ID·제한 유저 결제 | 1주 차에 결제 없음. 2단계 설계 전 |
| D-7 | 공사 중 울타리 예고 | 유지(기본값)하고 클라이언트 허용 목록에 적는다. 소켓·`Phase2Action`은 `ServerStorage`로. CEO 확인(Q11) |
| D-8 | 기획안 대비 서버 허용치 | 채광 사거리 10 + 서버 여유 3, 이동은 장기 평균 120% 이하 + 비축 2.5초(W1 약 48스터드)·소프트 부채 6·하드 부채 12, 판매 사거리 12 + 여유 3, 리스폰 자리를 사람이 차지하면 최대 +10초 연기(기획안 15/30/60초와 다름). CEO 확인 후 `GAME_DESIGN.md`에 기록(Q10, 13장 문구) |

---

## 2. 스펙 충돌 해소표

UI 스펙, 레벨 디자인, 안 A·B, 보안 기준서가 서로 다르게 쓴 이름·값을 하나로 정한다. 이 표와 다른 문서가 어긋나면 이 표가 이긴다. 각 문서의 담당 작업이 자기 문서를 이 표에 맞춰 고친다(T05 레벨, T06 UI, T07 보안).

| 항목 | 후보 | 최종 |
|---|---|---|
| 판매 입구 | `Sell` 리모트(UI) / 상인 프롬프트(A·B·기준서) | **`Sell` RemoteEvent, 인자 없음.** 결과는 S2C `SellResult`. 진입은 하나(`SellService.sell`) |
| 구매 리모트 | `BuyUpgrade(kind "pickaxe")`(UI) / `ShopBuy(category "Pickaxe")`(A) / `ShopBuy(kind)`(B) | **`ShopBuy(kind: "Pickaxe" 또는 "Bag", tier: int)`** RemoteFunction. 대소문자까지 같다 |
| 구매 결과 코드 | `NotEnoughCoins/WrongOrder/Disabled`(A), `NoCoins/Order/Locked`(B·기준서) | **`OK`, `Owned`, `Order`, `Locked`, `NoCoins`, `Busy`, `BadArgs`, `NotLoaded`, `RateLimited`, `ServerError`** |
| 설정 저장 | `SettingsSet(key, value)`(UI) / 2단계(A) | **`SettingsSet(key: 열거형, value: 정수)`** 1주 차에 만든다. 키별 범위는 `Config.Play.Settings`(SB-RM-13) |
| 킵얼라이브 | 0.5초/1초(UI) / 2초/5초(A·기준서) | **2초 재전송 / 서버 5초 무신호 종료** |
| 판매 사거리 | 12(UI) / 프롬프트 10·서버 14(A) / 16(B) | **공개 12(`Config.Play.Sell.rangeStuds`) + 서버 여유 3(`SecurityConfig.Sell.SELL_SLACK`) = 서버 판정 15** |
| 채광 사거리 | 10(기획안) / 서버 10+3(A) / 10+2.5(B) | **공개 10(`Config.Mining.rangeStuds`) + 서버 여유 3(`SecurityConfig.Mining.RANGE_SLACK`).** HRP와 노드 경계 상자 사이 거리 |
| 레이트 공개 | 공개 정의 모듈(A) / 서버 전용(기준서) | **서버 전용**(`SecurityConfig.Rate`) |
| 레이트 숫자 | A 10/6, B 12/12 | **기준서 §2.2: `MineStart` 20/6, `MineStop` 10/8, `ShopBuy` 5/2, `Sell` 3/1, `SettingsSet` 5/1, 전역 40/30** |
| 타격 이벤트 | `NodeHit`(A, 비신뢰) / `MineHit(broke, oneShot)`(UI) / 속성만(B) | **`MineHit(nodeId, damage, hpAfter, byUserId)` UnreliableRemoteEvent + `NodeBroken(nodeId, oreId, grade, oneShot, byUserId, position)` RemoteEvent** |
| 목표 달성 이벤트 | `ObjectiveDone`(UI) / `TutorialState`(A) | 별도 리모트 없음. **`Notify(kind = "goal", key, params)`** + 속성 `TutorialStep`·`TutorialProgress`·`GuideKind`·`GuideTarget` |
| 런타임 노드 태그 | `OreNode`(A·B) / `MineNode`(UI·레벨) | **`OreNode`** |
| `NodeId` | 숫자(A·B) / 문자열 `E05_3`(레벨) | **숫자**(증가, 재사용 없음, 1 ~ 2^31−1). 패치 문자열은 디버그용 속성 `SpawnKey`이고 **Studio에서만** 설정한다(PR-07) |
| 노드 속성 | `State`·`Radius`·`BrokenOneHit`(B) / `Broken`·`Weight`(레벨) | **`NodeId`, `OreId`, `Grade`(1~3), `Zone`, `Band`, `Hp`, `MaxHp`, `Weight`, `Broken`** + Studio 전용 `SpawnKey` |
| 구역 id(`Band` 값) | `Entrance/Mid/Deep`(Config·A·B) / `Middle`(레벨) | **`Entrance`, `Mid`, `Deep`**(`Config.DepthBands`의 id) |
| 존 번호 속성 | `Zone`(A) / `ZoneId`(레벨) | **`Zone`**(모든 맵 객체) |
| 거리 기준점 | `ZoneOrigin`(A) / `ZoneEntrance`(레벨·UI) / 상인(B) | 서버 전용 마커 **`ZoneEntrance`** = 키오스크 (0, 0.9, −38). 클라이언트 깊이 칩은 `Merchant` 모델 위치로 잰다 |
| 맵 루트 | `Workspace.Map`(A) / `Workspace.Zone1`(레벨) | **`Workspace.Zone1`**, 폴더에 태그 **`MapRoot`**. 광선 `mapRoots` = 태그 `MapRoot`가 붙은 Workspace 폴더 + `SpawnLocation` + `Baseplate`(이름 규칙이 아니다. 2주 차 중앙 광장·집 부지 폴더도 태그만 붙이면 들어간다) |
| 런타임 노드 위치 | `Workspace.Nodes.Zone1`(A) / `Workspace.Zone1.OreNodes`(레벨) | **`Workspace.Nodes`**(서버가 만든다. 디자인 폴더와 분리) |
| 구역 볼륨·마커·소켓 | `Workspace`(레벨) / `ServerStorage`(기준서) | **`ServerStorage.ZoneData.Zone1`** 아래 `PlayArea`, `Bands`, `Places`, `Markers`, `Sockets` |
| 광석 템플릿 | `RS.Assets.OreNodes.<Id>`(A) / `RS.Assets.Nodes`(B) / `ServerStorage.Assets.Ores.Ore_<Id>_V<n>`(레벨) | **`ServerStorage.Assets.Ores.Ore_<OreId>_V1~V3`**(서버만 복제한다) |
| 곡괭이 템플릿 | Model `ServerStorage.Assets.Pickaxes.Pickaxe_NN`(A) / `RS.Assets.Pickaxes`(B) / Tool `ServerStorage.Assets.Tools.Pickaxe_T01`(레벨) | **Tool `ReplicatedStorage.Assets.Pickaxes.Pickaxe_01`, `Pickaxe_02`**(디자인이 Weld까지 끝낸 Tool. 상점 `ViewportFrame`도 이것을 복제) |
| 지급 Tool 이름 | `Pickaxe`(A·B) / `Pickaxe_T01`(레벨) | 지급된 Tool 이름은 **`Pickaxe`**, 속성 `Tier` |
| 가방 적재 속성 | `BagLoad`(A) / `BagKg`(UI) | **`BagKg`** |
| 근력 속성 | `Str`(UI) | **`StrLv`, `SpdLv`** |
| 목표 단계 | A 7 / B 6 / UI 9 / 패키지 13 | 기본 **UI 9단계(합 100)**, 패키지 Z1 승인 시 **14단계(합 100)** = 제안서 13단계 + 보상 0인 `save_350`(빠른 플레이어의 10~14분 빈 구간, 9.3절). 데이터만 바뀐다 |
| 목표 표 전환 | 정하지 않음 | 프로필에 지급 누계 `Tutorial.RewardedCoins`. 지급은 `min(보상, 100 − RewardedCoins)`. 저장된 표 id와 활성 표 id가 다르면 '새 표에서 `Rewarded`에 없는 첫 단계'로 다시 잡는다(4.10) |
| 시작 근력·스피드 | 0(A·B) / 1(기획안·Config) | **Lv 1**(XP 0) |
| 상점 접근 | 어디서나(A·B·UI) | **HUD 버튼으로 어디서나.** 서버는 위치를 보지 않는다. 임시 가판(태그 `ShopStall`) 근처에서는 맥락 버튼이 '상점'이 되어 상점을 연다(클라이언트만, Q17) |
| 깊이 칩 경계 | 90/185(UI) / 85/173(레벨) | **85 / 173**(문 위치) |
| 스트리밍 | false(B) / true(현재) | **true 유지**(Q18). `StreamingIntegrityMode = MinimumRadiusPause`(지금 `PauseOutsideLoadedArea`는 모바일에서 일시정지 화면이 잦다), `StreamingMinRadius = 64`, `StreamingTargetRadius = 1024`. T05가 설정하고 `BootCheck`가 대조한다. 노드 `Atomic`, 상인·포탈 2 모델 `Persistent` |
| 화면 방향 | Sensor(현재) / LandscapeSensor(UI) | **LandscapeSensor**(T06이 Edit에서 설정) |
| 외곽선 | 월드 툰 `Highlight`(UI 전제) / NPC 2명만(레벨) | **NPC 2명만.** 노드 대상 표시는 HP 바와 대상 링(P1) |
| 서버 크기 | 8(A·B·레벨) / 5(v0.3) | **`Config.Server.maxPlayers`(5)에서 읽는다.** 진실 원본은 Open Cloud `serverSize`. Studio `Players.MaxPlayers`(60)는 쓰지 않고 BootCheck가 경고만 낸다 |
| 광장 포탈 수 | 8(기획안 v0.3 확정) | `Config.Server.portalsInPlaza`(8)에서 읽는다 |
| 집 부지 수 | 미정(CEO 검토 중, 2주 차 집 작업 전 결정) | 코드·문서·RT에 숫자로 쓰지 않는다. `Config.Server.homePlots`는 모양만 지키는 임시 값이라 **읽지 않는다.** 읽는 입구는 `Config.getHomePlots()` 하나이고 `homePlotsDecided = false`이면 오류를 낸다. `BootCheck`는 미정 경고를 낸다(1주 차 사용처 없음) |
| 공유 이름 상수 | 4.1 '`Shared.Names.Remote`'만 적음 | **`Shared.Names` 키 구조를 4.4에 전부 적는다.** 서버 `RemoteDefs`도 같은 상수를 쓴다. 서버 전용 이름(서버 볼륨 태그, QA 속성)은 `Server.Core.ServerNames` |
| SecurityConfig 경로·이름 | `Server.Core`(개발) / `ServerStorage/Security`(기준서), 평평한 대문자(A) / 묶음(기준서) | **`ServerScriptService.Server.Security.SecurityConfig`**, 묶음 이름(`Move`, `Mining`, `Sell`, `Prompt`, `Rate`, `Enforce`). `Move.WINDOW`는 창 길이, 샘플 주기는 `Move.SAMPLE_DT` |
| ProfileStore 위치 | `Server.Vendor`(A) / `ServerStorage/Vendor`(B·기준서) | **`ServerScriptService.Server.Vendor.ProfileStore`**(정적 점검 예외 경로 `Vendor/ProfileStore`는 같다) |
| 스토어 이름 | `SMT_Profiles_<ENV>`(A) / `PlayerData`(B) / `SMT_Profiles_v1`(기준서) | **`SMT_Profiles_Test_R<ROUND>`(테스트 게시본, 회차마다 새 스토어, `R0`은 CEO 점검용), `SMT_Profiles_Prod`(출시), `SMT_Profiles_Dev`(Studio이면서 `QA_PERSIST`)**. Studio 기본 Mock. 라이브 테스트 기록은 `SMT_TestLog`(4.4 `Core.TestLog`) |
| 프로필 키 | `Player_<UserId>`(A·B) / `tostring(UserId)`(기준서) | **`Player_<UserId>`** |
| 디버그 입구 | `DebugBridge`(A·기준서) / `DevCall`(B) | **`ServerStorage.DebugBridge`**(BindableFunction, Studio 전용, 이중 잠금, 거절 코드 `Denied`) |
| 서버 로그 형식 | `[SMT][범주][수준]`(A) / `[SEC]`(기준서) | 게임 로그 `[SMT][범주][I/W/E] msg k=v`, 보안 로그 `[SEC] t= lvl= uid= sig= sc= n= act= d=""`. 요약 줄 `[SMT][SUM]`·`[SEC][SUM]`, 부팅 줄 `[SMT][Boot] mode= env= round= enforce= qa= testlog= ver=` |
| 칭호 플래그 | Z2 `Pioneer`, Z4 `MeadowMiner`, Z5 `ValleyExplorer`를 1주 차에 저장(제안서) | **1주 차에는 저장하지 않는다.** 2~3주 차 칭호 체계가 기록(`Seen.PortalRitual`, `Stats.OreCounts`, `Explore.Found`)에서 계산해 준다. `Cosmetics.Titles`는 빈 자리로 둔다 |

---

## 3. Studio 계층과 소유자

표기: `[작업 ID]`가 그 경로의 소유자다. 다른 작업은 읽기만 한다. (런타임)은 실행 중에 만들어진다. 레포 미러는 `departments/dev/src/<Studio 경로>`(Script `.server.luau`, LocalScript `.client.luau`, ModuleScript `.luau`, 자식이 있는 ModuleScript는 `이름/init.luau` + 자식 파일). 디자인 빌드 스크립트는 `departments/design/build/`.

```
game
├─ Workspace
│  ├─ SpawnLocation (기존, 이동 금지, 태그 ZoneArrival)            [T05 색·Decal·태그만]
│  ├─ Baseplate (기존, 색·Texture만)                               [T05]
│  ├─ Zone1 (Folder, 속성 Zone = 1, 태그 MapRoot)                    [T05 폴더·태그]
│  │  ├─ Ground · Cliffs · Plaza · OreSpawns(Entrance/Mid/Deep/TempReserve) · TempPhase1(임시 가판[태그 ShopStall]·울타리·표지·Portal2)   [T05]
│  │  ├─ Landmarks · Props                                         [T09]
│  │  └─ Secrets (숨은 상자 4개, 패키지 Z5)                          [Z5b]
│  ├─ Nodes (Folder, 런타임 광석 노드)                               [T12 (런타임)]
│  └─ ClientFx (클라이언트 로컬 연출 파트)                            [T15·T16 (런타임, 클라이언트)]
├─ ReplicatedStorage
│  ├─ Shared (Folder)
│  │  ├─ Config (집계 ModuleScript) + 자식 CoreData · WorldData · WorldLateData · GearData · GearLateData · GrowthData · PetData · ShopData · LongTermData · EngagementData · PlayData   [T01]
│  │  │  └─ Package (Folder) ObjectiveLadder [Z1] · PortalTeaser [Z2] · PassiveStats [Z3] · Discovery [Z4] · HiddenCaches [Z5a] · (2주 차 권고) StarterPet [Z6a] · FlowChain [Z7] · BagVisual [Z8a] · StagedBreak [Z9]
│  │  ├─ Names (ModuleScript, 키 구조는 4.4)                        [T01]
│  │  ├─ Strings (엔진 ModuleScript, 부모 컨테이너) + 자식 Core · Items [T01] · Mining [T15] · Hud [T16] · Shop · Objective · Settings [T17] · Pkg_<Id> [각 패키지]
│  │  ├─ Format (ModuleScript)                                    [T04]
│  │  └─ UI (Folder) Theme · IconKit [T06] · UIScaler · TouchLayout [T16]
│  ├─ Assets (Folder)
│  │  ├─ Pickaxes (Folder) Pickaxe_01 · Pickaxe_02 (Tool)          [T08]
│  │  ├─ Fx (Folder) BagSack                                      [Z8b, 2주 차 권고]
│  │  └─ Pets (Folder) Pet_Common_01 · Egg_Starter                 [Z6b, 2주 차 권고]
│  └─ Remotes (Folder)                                            [T04 (런타임, 서버가 만든다)]
├─ ServerScriptService
│  ├─ Server (Folder)
│  │  ├─ Main (Script)                                            [T04]
│  │  ├─ Core (Folder) Services · Log · Clock · MapRoots · SessionMetrics · BootCheck · Analytics · TestLog · ServerNames [T04] · ConfigCheck [T01]
│  │  ├─ Security (Folder) SecurityConfig · SecLog · Enforcement · RemoteGuard · JoinLimit · MovementGuard · PlayArea · PromptGuard   [T02]
│  │  ├─ Net (Folder) RemoteDefs · Remotes                         [T04]
│  │  ├─ Data (Folder) ProfileTemplate · Sanitizer · Migrations    [T03]
│  │  ├─ Vendor (Folder) ProfileStore                             [T03]
│  │  ├─ Tables (Folder) Data [T03] · Play [T01] · Explore [Z5a]
│  │  └─ Services (Folder)
│  │     ├─ DataService [T03] · PlayerService [T04]
│  │     ├─ EconomyService · BagService · MovementService · StatsService       [T11]
│  │     ├─ ZoneService · NodeService · MiningService                         [T12]
│  │     ├─ SellService · ShopService · ToolService                           [T13]
│  │     ├─ TutorialService · SettingsService                                 [T14]
│  │     └─ PortalTeaserService [Z2] · PassiveStatsService [Z3] · CodexService [Z4] · ExploreService [Z5a] · (2주 차 권고) PetService [Z6a]
│  └─ QA (Folder, Studio 전용. 라이브이거나 QA_FORCE_LIVE면 스스로 제거)
│     ├─ QABootstrap (Script) · QAOwners (ModuleScript, CEO UserId 1개)   [T04]
│     └─ Commands (Folder) Core [T04] · Security [T02] · Data [T03] · Economy [T11] · Mining [T12] · Shop [T13] · Tutorial [T14] · Pkg_<Id> [패키지]
├─ ServerStorage
│  ├─ ArtReference (기존, 건드리지 않는다)
│  ├─ Assets (Folder) Ores (Ore_Stone_V1~3, Ore_Coal_V1~3, Ore_Copper_V1~3)   [T08]
│  ├─ ZoneData (Folder) Zone1 (Folder) PlayArea · Bands · Places · Markers · Sockets   [T05]
│  └─ DebugBridge (BindableFunction)                               [T04 (런타임, Studio 전용)]
├─ StarterPlayer
│  ├─ StarterPlayerScripts
│  │  └─ Client (Folder)
│  │     ├─ Main (LocalScript) · Core (Folder) NetClient · UIState · Platform · Sfx   [T04]
│  │     └─ Controllers (Folder)
│  │        ├─ MiningInput · TargetSelector · MiningController · MiningFeedback · NodeUi · DebrisPool   [T15]
│  │        ├─ HudController · ActionController · GuideController · ToastController · SellReceipt · LoadingController · FxStepper   [T16]
│  │        ├─ ModalManager · ShopController · ObjectiveController · SettingsController   [T17]
│  │        └─ PortalTeaserController [Z2] · DiscoveryController [Z4] · ExploreController [Z5a] · (2주 차 권고) PetController [Z6a] · HeatController [Z7] · BagVisualController [Z8a] · NodeStageFx [Z9]
│  └─ StarterCharacterScripts (비워 둔다)
└─ StarterGui (스크립트 없음, 인스턴스 트리만. ScreenOrientation = LandscapeSensor)
   └─ Hud · HudFx · ModalDim · Shop · Settings · Toasts · Loading (ScreenGui)   [T06]
```

규칙:

1. **스크립트 생성.** 새 Script·LocalScript·ModuleScript는 `execute_luau`(Edit)로 `Instance.new`한 뒤 `Source`를 넣고 마지막에 `Parent`를 지정한다. 이미 있는 남의 스크립트 `Source`는 덮어쓰지 않는다. 내 경로 안에서는 다시 실행해도 같은 결과가 되게 한다(멱등).
2. **자동 발견.** `Server.Services`, `QA.Commands`, `Client.Controllers`, `Shared.Config.Package`, `Shared.Strings`의 자식은 부모가 폴더를 훑어 붙인다. 새 항목은 모듈을 더하기만 하고, 지우면 그 기능만 빠진다.
3. **월드의 게임플레이 파트는 모두 `Anchored = true`**(Tool 부품과 클라이언트 로컬 연출 파트만 예외, SB-SV-06). `SetNetworkOwner` 사용 0건.
4. **`Workspace`에 두지 않는 것**: 구역 볼륨, 마커, 2단계 소켓, `Phase2Action` 속성(SB-SV-09). 예외는 클라이언트 허용 목록에 적은 공사 중 울타리·표지와 포탈 2 자리표시(D-7, 패키지 Z2의 연출 대상).
5. **CanQuery 계약**(SB-MV-15): 보행 가능한 모든 면(지면 슬랩, 길, 흙 원판, 광장·장터 바닥, 문턱, 절벽 콜라이더, 바위 턱·디딤돌)과 `CanCollide = true` 구조물은 `CanQuery = true`. 장식(충돌 없음)은 `CanQuery = false`. 서 있을 수 없는 투명 벽(`CanCollide = true`, `CanQuery = false`)은 태그 `BarrierOnly`. 충돌 파트에는 태그 `Ground`·`Cliff`·`Structure` 중 하나(SB-MV-09). 노드 `Body`·키오스크·상인 파트에는 이 셋을 붙이지 않는다.
6. **ArtReference**는 읽기만 한다. 무료 모델·`insert_asset`·`search_asset` 사용 금지(SB-EV-04).
7. **공유 폴더.** `Server`, `Server.Core`, `Server.Services`, `Server.Tables`, `QA`, `QA.Commands`, `Shared`, `Shared.UI`, `Shared.Config.Package`, `Client`, `Client.Core`, `Client.Controllers`, `ReplicatedStorage.Assets`(와 그 아래 `Pickaxes`·`Fx`·`Pets`), `ServerStorage.Assets`, `ServerStorage.ZoneData`, `Workspace.Zone1`은 여러 작업이 자식을 넣는다. 없으면 만들고, 있으면 그대로 쓴다. 공유 폴더를 지우거나 다시 만들거나 남의 자식을 옮기지 않는다. 키트의 '지우고 다시 만들기'는 자기 폴더(예: `Workspace.Zone1.Ground`)에만 한다.
   - **부모 컨테이너 ModuleScript** `Shared.Config`(자식 `Package` 폴더와 데이터 자식)와 `Shared.Strings`(자식 문자열 모듈)는 다른 작업이 자식을 넣는다. 소유 작업(T01)은 다시 실행할 때 **`Source`만 갱신**하고 `Destroy`·재생성·자식 이동을 하지 않는다.
   - 레포 문서도 같다: 같은 웨이브에 병렬로 도는 작업이 같은 문서를 고치지 않는다. 레벨 디자인은 패키지 작업마다 부록 파일(`departments/design/docs/zone1-level-design-z5.md` 등)에 쓰고 PM이 본문에 합친다.
8. **Studio 선택.** 모든 작업은 `list_roblox_studios` 결과 중 이름에 `placeId: 95514498463321`이 들어간 Studio만 쓴다. 플레이 중에는 Edit 작업을 하지 않는다.
9. **Studio 설정은 CEO만 바꾼다.** 게임 설정(보안·API 접근·게시), Studio 설정(네트워크 모사 `Incoming Replication Lag` 등), '클라이언트 및 서버' 다인 테스트 시작, 저장·게시는 에이전트가 하지 않고 PM을 거쳐 CEO에게 요청한다. 에이전트는 Workspace·Lighting처럼 플레이스 안의 속성만 맡은 범위에서 고친다.

---

## 4. 인터페이스 계약

이 장의 이름·인자·반환·속성·태그는 웨이브 1이 끝나면 동결한다. 구현은 자유지만 계약은 그대로 지킨다. 2026-11-10 검토 반영으로 바뀐 계약(목표 단계 형식, `Names` 키 구조, 컨트롤러 소유, `TestLog`, 표본 신호, 훅 무양보 규칙 등)은 웨이브 1 착수 전에 이 장에 들어갔다.

### 4.1 리모트 (모두 `ReplicatedStorage.Remotes`, 서버가 부팅 때 `Server.Net.RemoteDefs`에서 만든다)

손으로 만든 리모트는 금지다. 서버는 부팅 5초 뒤와 이후 5분마다 `game` 전체(서버 전용 컨테이너 제외)를 훑어 정의에 없는 리모트를 찾는다(`RemoteGuard.audit`, Studio만 제거, 라이브는 경보만). 클라이언트와 서버 `RemoteDefs`는 모두 이름을 `Shared.Names.Remote`에서 읽고, `BootCheck`가 두 목록이 같은지 대조한다.

**클라이언트 → 서버 (C2S, 5개)** — 속도 제한 숫자는 `SecurityConfig.Rate.Remotes`(서버 전용)에만 있다.

| 이름 | 종류 | 인자(검증기) | 반환 / 결과 | 속도 제한(burst/perSec) | 처리 서비스 |
|---|---|---|---|---|---|
| `MineStart` | RemoteEvent | `nodeId`: `int(1, 2147483647)` | 없음. 결과는 `MineState` | 20 / 6 | `MiningService.startMining` |
| `MineStop` | RemoteEvent | 없음 | 없음 | 10 / 8 | `MiningService.stopMining(player, "Released")` |
| `ShopBuy` | RemoteFunction | `kind`: `oneOf{"Pickaxe","Bag"}`, `tier`: `int(1, 64)` | `{ ok: boolean, code: string, tier: number?, coins: number? }` | 5 / 2 | `ShopService.buy` |
| `Sell` | RemoteEvent | 없음 | 없음. 결과는 `SellResult` | 3 / 1 | `SellService.sell` |
| `SettingsSet` | RemoteEvent | `key`: `oneOf(Config.Play.Settings 키)`, `value`: `int(0, 9)` | 없음. 결과는 속성 `Setting_<key>` | 5 / 1 | `SettingsService.set`(키별 범위 재검증. 위반이면 저장 거절 + `REMOTE_BADARGS`, 클램프하지 않음, PR-09) |
| (전역) | — | — | — | 40 / 30 | `RemoteGuard` |

- 공통 처리 순서(`RemoteGuard.prepare`): 전역·리모트별 토큰 버킷 → 인자 개수(초과 거절) → 검증기(`math.isfinite`, 정수, 범위, 허용 목록. `V.oneOf`는 조회 전에 문자열 길이 ≤ 32를 먼저 본다) → 프로필 활성 → `pcall(handler)`. 실패 코드는 `RateLimited`, `BadArgs`, `NotLoaded`, `ServerError`이고 RemoteFunction이면 `{ ok = false, code }`를 돌려준다. 핸들러 예외는 `HANDLER_ERROR`(총 카운트는 억제와 무관), Studio에서만 원문 `warn`.
- **정직한 클라이언트는 hard 신호를 만들지 않는다**(PR-02). T15·T16·T17은 UI 상태(곡괭이 없음, 대상 없음, 모달 열림, 사망, 로딩, 판매 모드)마다 어떤 리모트를 어떤 인자로 보내는지 표로 적고, Client 데이터모델 모의 호출로 `REMOTE_BADARGS` 0을 보인다. 예: 대상이 없으면 `MineStart`를 보내지 않는다(`nil` 금지), `MineStop`은 인자 없이, 스트리밍으로 사라진 노드 ID는 보내지 않는다.
- 테이블·Instance·Vector3 인자는 받지 않는다. 클라이언트 문자열을 로그에 원문으로 쓰는 경로가 없다(`ReportClientError`·`Telemetry` 리모트를 만들지 않는다, SB-LG-06).
- 드롭이 10초에 100건을 넘으면 `REMOTE_FLOOD`(hard).
- `MineStart`는 같은 노드면 킵얼라이브(멱등), 다른 노드면 세션 교체다. 클라이언트는 최신 의도 하나만 보낸다(전송 큐 없음, 재전송 간격 ≥ 0.15초).

**서버 → 클라이언트 (S2C, 6개)** — S2C 리모트에는 `OnServerEvent`를 연결하지 않는다(허니팟 없음). 서버는 `InvokeClient`를 쓰지 않는다.

| 이름 | 종류 | 페이로드(순서대로) | 받는 사람 | 비고 |
|---|---|---|---|---|
| `MineState` | RemoteEvent | `state: "Mining"\|"Idle"`, `nodeId: number`(Idle이면 0), `reason: string` | 본인 | 사유: `NodeBroken`, `NodeGone`, `OutOfRange`, `BagFull`, `TooHeavy`, `NotEquipped`, `Dead`, `Timeout`, `Error`, `Shutdown`. `Released`·`Leaving`은 보내지 않는다 |
| `MineHit` | UnreliableRemoteEvent | `nodeId: number`, `damage: number`, `hpAfter: number`, `byUserId: number` | 노드 반경 `Config.Play.Mining.hitBroadcastRadius`(120) 안 | 유실돼도 되는 연출용. HP 바는 노드 속성이 원본 |
| `NodeBroken` | RemoteEvent | `nodeId: number`, `oreId: string`, `grade: number`, `oneShot: boolean`, `byUserId: number`, `position: Vector3` | 반경 120 안 | `oneShot` = 만 HP 노드를 한 번에 깸 |
| `OreGained` | RemoteEvent | `oreId: string`, `count: number`, `bagKg: number`, `bagCapacity: number` | 본인 | '+1.0kg' 팝업 |
| `SellResult` | RemoteEvent | `ok: boolean`, `code: string`, `total: number`, `lines: { { ore: string, count: number, coins: number } }` | 본인 | 코드: `OK`, `Empty`, `TooFar`, `Busy`, `Unreachable`. `Unreachable`은 도달 가능성 거절 |
| `Notify` | RemoteEvent | `kind: string`, `key: string`, `params: { [string]: string\|number }?` | 본인 | 서버는 문자열 키만 보낸다. `kind`: `info`, `success`, `warn`, `error`, `reward`, `goal`, `banner`, `levelup`, `discover`, `stamp`, `chain`, `cache` |

**레드팀 템플릿 채우기(고정 이름)**: `{{MineStart}}` = `MineStart`, `{{MineStop}}` = `MineStop`, `{{ShopBuy}}` = `ShopBuy(kind, tier)`(RemoteFunction), 판매 입구 = `Sell`(RemoteEvent, 인자 없음) + 서버 QA `triggerSell`, `{{SettingsSet}}` = `SettingsSet(key, value)`, `{{ReportClientError}}`·`{{Telemetry}}` = **없음**(RT-55·95는 부재 확인으로 판정), 허니팟 = 없음(RT-11 N/A). 프롬프트 입구는 패키지 Z5의 숨은 상자 `ProximityPrompt` 4개뿐이다. Z5가 승인되지 않았으면 QA 명령 `promptProbe`(Studio 전용, `PromptGuard.bind`로 연결한 임시 프롬프트, 라이브에는 없음)로 RT-46·103을 돌린다(PR-14).

### 4.2 CollectionService 태그와 속성

| 태그 | 대상 | 위치 | 속성 | 만드는 작업 | 읽는 쪽 |
|---|---|---|---|---|---|
| `OreSpawn` | 투명 Part(1×1×1, Anchored, 충돌·질의·접촉 끔, `CastShadow=false`) 192개 | `Workspace.Zone1.OreSpawns.<Band>.<Patch>.OS_<Patch>_<k>` | `Band`(string 필수), `Zone`(number 필수), `Patch`(string), `Variant`(number 1~3), 선택 `Grade`(1~3 강제) | T05 | `NodeService`(서버). CFrame y축 회전 = 노드 방향 |
| `OreNode` | 런타임 노드 Model | `Workspace.Nodes` | `NodeId`, `OreId`, `Grade`, `Zone`, `Band`, `Hp`, `MaxHp`, `Weight`, `Broken`(+ Studio에서만 `SpawnKey`) | T12(런타임) | 클라이언트 조준·HP 바·연출 |
| `MapRoot` | 맵 루트 Folder | `Workspace.Zone1`(2주 차 광장·집 부지 폴더도) | `Zone`(광장 = 0 예약) | T05 | `Core.MapRoots`(서버 광선 대상), `BootCheck` |
| `Merchant` | 상인 NPC Model(PrimaryPart `Torso`, `ModelStreamingMode = Persistent`) | `Workspace.Zone1.Plaza.Kiosk.Merchant` | `Zone` = 1, `Role` = "Sell" | T05 | 서버(부팅 때 위치 표 작성), 클라이언트(판매 모드·안내·깊이 칩) |
| `ShopStall` | 임시 상점 가판 Model(`Persistent`) | `Workspace.Zone1.TempPhase1.<가판>` | `Zone` = 1 | T05 | 클라이언트 `ActionController`(가판 근처 '상점' 맥락 버튼). 서버는 쓰지 않는다 |
| `ZoneArrival` | 기존 `SpawnLocation` | Workspace | `Zone` = 1 | T05 | 서버(폴백 위치) |
| `Portal` | 포탈 2 자리표시 Model(`Persistent`) | `Workspace.Zone1.TempPhase1.Portal2` | `Zone` = 2, `Locked` = true | T05 | 서버(안내 좌표), 패키지 Z2 컨트롤러 |
| `PlayArea` | 박스 Part(투명, 질의·충돌 끔) | `ServerStorage.ZoneData.Zone1.PlayArea` | `Zone` = 1 | T05 | `PlayArea`(서버) |
| `BandZone` | 박스 Part 3개 | `ServerStorage.ZoneData.Zone1.Bands` | `Zone`, `Band` | T05 | `PlayArea.bandAt`, 패키지 Z4, F5 |
| `PlaceZone` | 박스 Part(수정 첨탑 앞 30×20×30, 중심 (0, 10, −304)) | `ServerStorage.ZoneData.Zone1.Places` | `Zone`, `Place` = "Spire" | T05 | 패키지 Z4 |
| `GuideMarker` | 투명 Part | `ServerStorage.ZoneData.Zone1.Markers` | `Key`: `ZoneEntrance`(0, 0.9, −38), `TutorialNode`(31, 0.52, −54), `GuideMid`(0, 0.52, −159), `GuideDeep`(0, 0.52, −264) | T05 | `TutorialService`(안내 폴백 좌표) |
| `Socket` | 투명 Part | `ServerStorage.ZoneData.Zone1.Sockets` | `Kind`, `Phase`, `Replaces`, `Index`, `Phase2Action` | T05 | 2단계 빌드 |
| `Ground` / `Cliff` / `Structure` | 충돌 파트 | `Workspace.Zone1.*` | — | T05, T09, Z5b | `MovementGuard` 겹침 검사, `BootCheck` |
| `BarrierOnly` | 투명 벽 | `Workspace.Zone1.Cliffs` | — | T05 | `BootCheck`(CanQuery 계약 예외) |
| `Cache` | 숨은 상자 Model | `Workspace.Zone1.Secrets.<CacheId>` | `CacheId`: `OakBack`, `NorthEastLedge`, `MidWestShoulder`, `SpireBack` | Z5b | `ExploreService`(서버) |

템플릿 속성(디자인이 템플릿에 넣고 서버가 복제해도 남는다): 광석 `Ore_<OreId>_V<n>`은 `PrimaryPart = Base`, 속성 `OreId`, `Width`, `HalfHeight`, `Variant`, 이름 붙은 부품(`Body`, `Facet1`, `Facet2`, `Chip`, `Shine1`, `Shine2`, `VeinA`, `VeinB`, `VeinC`, `Tip`, `Patina`). 곡괭이 Tool `Pickaxe_0N`은 `Handle` + Weld, `RequiresHandle`, `CanBeDropped = false`, `ManualActivationOnly = true`, 속성 `Tier`, `DisplayName`, `Kind = "Pickaxe"`, 모든 부품 `CanCollide = false`·`CanTouch = false`·`CanQuery = false`·`Massless = true`(PR-12).

**클라이언트 로컬 연출 파트 물리 규칙**(PR-12): `DebrisPool`·`Workspace.ClientFx`·펫·`BagSack`처럼 클라이언트가 만드는 파트는 모두 `CanCollide = false`, `CanTouch = false`, `CanQuery = false`, `Massless = true`다. 로컬 캐릭터를 밀어 `MOVE_FLING` 오탐을 만들지 않게 한다.

### 4.3 플레이어 속성 (서버만 쓴다. 값이 바뀔 때만 `SetAttribute`. 서버는 판정에 다시 읽지 않는다, SB-TR-03)

| 속성 | 타입 | 쓰는 곳 | 내용 |
|---|---|---|---|
| `DataLoaded` | boolean | PlayerService | 프로필 로드와 `OnPlayerReady` 훅 완료 |
| `Coins` | number | EconomyService | 보유 코인(정수) |
| `BagKg` | number | BagService | 적재 kg(소수 2자리) |
| `BagCapacity` | number | BagService | 실제 용량 kg(소수 1자리, 보너스 반영) |
| `BagValue` | number | BagService | 지금 팔면 받는 코인(배율 반영, 1주 차 배율 1) |
| `BagFull` | boolean | BagService | 남은 용량 < 존의 가장 가벼운 광석 |
| `PickaxeTier` | number | ShopService(만 쓴다. ToolService는 프로필 `Gear.PickaxeTier`를 읽는다) | 상점 곡괭이 단계 |
| `BagTier` | number | ShopService | 가방 단계 |
| `MaxZone` | number | ZoneService | 해금한 최고 존(1) |
| `StrLv`, `SpdLv` | number | StatsService | 근력·스피드 레벨(시작 1) |
| `OneHitCount` | number | MiningService | `Stats.OneHits`의 거울(F3 풀 연출 3회 판정은 이 값 하나로 한다) |
| `TutorialStep` | number | TutorialService | 현재 목표 번호(1부터, 완료하면 단계 수 + 1) |
| `TutorialProgress` | number | TutorialService | 현재 목표의 진행값(검사 경로의 현재 값) |
| `TutorialRewardLeft` | number | TutorialService | 남은 튜토리얼 지급액 `100 − Tutorial.RewardedCoins`. 목표 카드는 `min(단계 보상, 이 값)`을 보여 준다 |
| `GuideKind` | string | TutorialService | `none`, `node`, `merchant`, `shop`, `point`, `portal` |
| `GuideTarget` | Vector3 | TutorialService | 안내 좌표(서버 계산, F4). `shop`·`none`이면 `Vector3.zero` |
| `Setting_<Key>` | number | SettingsService | 설정 값(정수 코드, 4.6절 표) |
| `Rebirths` | number | PlayerService | `Data.Rebirth.Stars`(0). CEO 초안 `RebirthStars`가 2단계에 읽는다 |
| `PortalStage` | number | PortalTeaserService(Z2) | 0~4 |
| `ExploreMask` | number | ExploreService(Z5) | 찾은 상자 비트(0~15) |
| `PetsEquipped` | string | PetService(Z6, 2주 차 권고) | 장착 펫 모델 id(`Pet_Common_01`) |
| `SEC_WouldAct` | string | Enforcement | **Studio 드라이런에서만** 설정. 라이브에는 없다. `Names`에 넣지 않는다 |

전역 속성: `ReplicatedStorage` 속성 `DataMode`(`Live`/`Mock`/`Dev`)와 `DataCritical`(boolean). HUD가 Mock일 때 '저장 안 됨(테스트)' 배지를 띄운다.

쓰기 소유 원칙: 한 값(프로필 경로·속성)은 한 서비스만 쓴다. 같은 사실을 두 곳에 두지 않는다(`Seen.OneHitCount`는 템플릿에서 뺐다).

### 4.4 모듈 API (시그니처 동결)

모든 서버 서비스는 아래 틀을 따른다. 최상위에서 다른 서비스를 `require`하지 않고 `Init(registry)`로 받은 `S`(이름 → 모듈)로만 부른다. 훅은 `pcall`로 격리되고 실패하면 `Log.error` 후 다음으로 간다.

**훅은 양보(yield)하지 않는다.** `Init`, `Start`, `On*` 훅 안에서 `task.wait`, DataStore·`PolicyService`·`MarketplaceService` 같은 비동기 호출을 하지 않는다. 비동기 일은 `task.spawn`으로 띄우고 준비 플래그를 둔다(예: `PlayerService`의 정책 조회 자리, 1주 차에는 부르지 않음). `Core.Services.runHook`은 훅을 코루틴으로 돌려 끝난 뒤에도 `suspended`이면 `Log.error("hook yielded")`를 남긴다(뒤 훅과 `DataLoaded`가 늦어지는 것을 잡는다).

```text
-- 서비스 틀 (ServerScriptService.Server.Services.<Name>)
Service.Name: string ; Service.Order: number
Service.Init(S: Registry): ()            -- 저장만. 다른 서비스 호출 금지
Service.Start(): ()                      -- 모든 Init 뒤. 리모트 핸들러 등록(Remotes.on), 시그널 연결
Service.OnPlayerReady(player, data): ()  -- 프로필 로드 직후 1회, Order 오름차순
Service.OnCharacterReady(player, character, humanoid): ()   -- 데이터 준비 후 캐릭터마다, 오름차순
Service.OnCharacterRemoving(player, character): ()           -- 내림차순
Service.OnPlayerLeaving(player): ()      -- 프로필 해제 직전, 내림차순
Service.OnShutdown(): ()                 -- BindToClose, 내림차순
-- Order: PlayerService 5(훅 구동), DataService 10, EconomyService 30, StatsService 35, BagService 40, ZoneService 45,
--        MovementService 50, SettingsService 55, ToolService 60, NodeService 65, MiningService 70, SellService 75,
--        ShopService 80, TutorialService 90, 패키지 100~ (PassiveStats 100, PortalTeaser 110, Codex 120, Explore 130, Pet 140)
```

**코어 [T04]**

```text
Core.Services.discover(folder: Folder): () ; .initAll(): () ; .startAll(): () ; .get(name: string): any
Core.Services.isShuttingDown(): boolean ; .setShuttingDown(): () ; .runHook(hook: string, ...any): ()   -- PlayerService·Main이 부른다
Core.Log.get(category: string): Logger    -- Logger:debug/info/warn/error(msg: string, fields: {[string]: any}?)
Core.Log.beat(player: Player, kind: string, id: string): ()   -- [SMT][Beat] uid t kind id (F5) + TestLog.beat
Core.Log.trip(player: Player, fields: {[string]: number|string}): ()   -- [SMT][Trip] … (F5) + TestLog.trip
  -- 형식 [SMT][범주][D/I/W/E] msg k=v(키 알파벳순), uid만(이름 금지), (범주,msg) 5초 1줄 + suppressed=N
  -- beat·trip은 (범주,msg) 5초 억제에서 뺀다. 전역 토큰 버킷(초당 20줄)만 적용(PR-01, 같은 5초에 판 두 테스터가 합쳐지지 않게)
  -- beat의 kind·id와 trip의 키는 서버가 정한 이름뿐(클라이언트 문자열 없음). F5 줄은 15분 테스트 측정용 '기록된 예외'이고 출시 전 Config.Play.Analytics.f5Lines = false로 끈다(PR-15)
Core.Log.summary(): ()                    -- [SMT][SUM] 서버 1줄: 60초마다·OnShutdown 마지막. 숫자만(인원, dtP95, 판매 수, 노드 파괴 수). 억제와 별도 한도
Core.Log.boot(fields): ()                 -- [SMT][Boot] mode= env= round= enforce= qa=present|absent testlog=on|off ver=<PlaceVersion> 한 줄(PR-01·03·08)
Core.Clock.now(): number                  -- os.clock() + QA 오프셋. 채광·노드·튜토리얼·Enforcement·JoinLimit이 쓴다(MovementGuard는 os.clock 그대로)
Core.Clock.qaAdvance(seconds: number): () -- Studio 전용. 첫 줄에서 IsStudio()가 거짓이면 아무것도 안 한다(PR-08)
Core.MapRoots.get(): {Instance}           -- 태그 MapRoot가 붙은 Workspace 폴더 전부 + SpawnLocation + Baseplate. MapRoot 0개면 BootCheck 실패
Core.SessionMetrics.begin(player): () ; .add(player, key: string, delta: number): () ; .max(player, key, value): ()
Core.SessionMetrics.sample(player, key: string, value: number): ()   -- 평균·표준편차·변동계수용
Core.SessionMetrics.finish(player, data): ()   -- Data.Security.Sessions에 숫자 필드만 1개 추가(최대 10). 플레이어당 1회(두 번째 호출은 무시)
  -- 키: seconds, mineStreakMax, trips, tripMean, tripStd, sellGapCv, resets, nodesBroken (SB-LG-07, uiTouches는 N/A)
Core.TestLog.beat(player, kind: string, id: string): () ; .trip(player, fields: {[string]: number}): () ; .count(player, key: string, delta: number): ()
Core.TestLog.event(player, key: string, fields: {[string]: number}): ()   -- 되돌림(정체 길이·핑), 노드 대기 표본 등
Core.TestLog.capture(player): ()          -- 퇴장·종료 때 플레이어 요약을 메모리에서 확정(동기, 양보 없음, 1회)
Core.TestLog.flush(player): ()            -- capture한 요약을 task.spawn으로 SetAsync(재시도 3회, 요청 예산 확인). 라이브 ENV Test에서만
Core.TestLog.flushServer(reason: string): ()   -- 서버 요약(5분마다·종료 때 task.spawn) ; .dump(uid: number?): table -- Studio QA용
  -- 저장소 Server.Tables.Data.TESTLOG_STORE("SMT_TestLog"), 키 "R<ROUND>/<YYYYMMDD>/<JobId 앞 8자>/<uid>"(서버 요약은 끝이 "/server"), 50자 이하
  -- SetAsync 옵션 userIds = { uid }(삭제 요청 대응). 값: uid·숫자·서버가 정한 키만. 플레이어 기록 = { v, round, ver, job8, joinedAt, seconds,
  --   beats ≤ 200 {t, kind, id}, trips ≤ 100 {t, secs, band, idle, kg, coins, pingMs}, sec {신호별 횟수}, wouldAct, reverts ≤ 50 {t, stallS, pingMs},
  --   nodeWait {n, median, p90}, firstSwingS, fullToSellS ≤ 30, session(SessionMetrics 키) }. 서버 기록 = { boot 필드, players 최대, dtP95Max,
  --   totals(SecLog.totals), dropped(리모트별), nodeStats 요약 }
  -- 켜짐 조건: not IsStudio() and Tables.Data.ENV == "Test" and Tables.Data.TESTLOG_ENABLED. Studio에서는 메모리에만 두고 QA로 읽는다
Core.ServerNames                          -- 서버 전용 이름 상수: Tag { PlayArea, BandZone, PlaceZone, GuideMarker, Socket }, Attr { QA_PERSIST, QA_FORCE_LIVE, QA_BOOT_DELAY, QA_Cmd, QA_Result }
Core.BootCheck.run(): { ok: boolean, rows: { {check: string, ok: boolean, detail: string} } }   -- 표를 Log로 출력
  -- 추가 항목: MapRoot ≥ 1, RemoteDefs = Names.Remote, Strings 키 중복 0·목표 문구 키 존재, Workspace 스트리밍 값(2장), homePlots 미정 경고,
  --   ENV·ROUND·TESTLOG 일관성(ENV = Prod이면 TESTLOG_ENABLED = false, ROUND는 Test에서만 의미), Players.MaxPlayers ≠ 5 경고, qa=present|absent
Core.Analytics.LogOnboardingFunnelStepEvent(player, step: number, stepName: string, customFields?) ; .LogEconomyEvent(player, flow: string, currency: string, amount: number, endingBalance: number, transactionType: string, itemSku: string?, customFields?) ; .LogFunnelStepEvent(player, funnelName, funnelSessionId, step, stepName, customFields?)   -- 1주 차 no-op(디버그 로그만)
Net.Remotes.init(): () ; .on(name: string, handler: (player, ...any) -> any): () ; .fire(player, name, ...any): ()
Net.Remotes.fireNear(position: Vector3, radius: number, name: string, ...any): () ; .fireAll(name, ...any): () ; .registered(): {[Instance]: boolean}
Services.PlayerService.getParts(player): { character: Model, humanoid: Humanoid, root: BasePart }? ; .isAlive(player): boolean
Services.PlayerService.isReady(player): boolean ; .kick(player, stringKey: string): ()   -- 문자열은 플레이어 언어로
Services.PlayerService.begin(): ()        -- 부팅 끝에 Main이 부른다. 이미 들어온 Players:GetPlayers()와 이미 있는 Character에도 같은 접속 절차를 task.spawn으로
Services.PlayerService.policy(player): table?   -- 정책 조회 자리(PolicyService 결과 캐시, 준비 전 nil). 1주 차에는 조회하지 않는다(랜덤 상자 기능이 켜질 때)
Client.Core.NetClient.waitReady(): () ; .fire(name, ...any): () ; .invoke(name, ...any): any   -- 3초 제한(Config.Play.Ui.buyTimeoutSeconds)
Client.Core.NetClient.on(name, fn): RBXScriptConnection
Client.Core.NetClient.startDispatch(): () -- Client.Main이 컨트롤러 Start 뒤에 부른다. 그 전에 온 S2C 이벤트는 순서대로 버퍼(최대 64개, 넘치면 오래된 것부터 버림)
Client.Core.UIState.get(field: string): any ; .set(field, value): () ; .changed(field): Signal
  -- inputMode, modal, lowFx, locale, userScale, guideOn, actionMode("Mine"|"Sell"|"Full"|"Shop"|"Hidden", ActionController만 쓴다)
Client.Core.Platform.inputMode(): "Touch"|"MouseKeyboard"|"Gamepad"
Client.Core.Sfx.register(key: string, soundId: string, opts: { volume: number?, pitch: number? }?): () ; .play(key: string, opts: { pitchSemitones: number? }?): ()
  -- 클라이언트 효과음 표는 여기 하나. 각 작업은 자기 키만 register(T15 swing·hit·break·break_one, T16 sell_cha·bag_full, T17 ui_buy, 패키지 chain_snap·bag_pop·bag_relief·chime).
  -- 같은 키 두 번 register는 Studio 경고. Setting_Sfx = 0이면 재생하지 않는다
Shared.Format.coins(n) ; .kg(x) ; .pct(x) ; .interval(s) ; .dps(x) ; .meters(studs)   -- UI 스펙 §3.4 규칙. 코인 표시는 이 모듈만(큰 수 표현을 바꿀 때 고칠 곳이 하나)
```

**`Shared.Names` 키 구조 [T01]** — 모든 표는 값 = 키 문자열이고 깊게 동결한다. 서버(`RemoteDefs`, 서비스)와 클라이언트가 같은 상수를 쓴다. QA 이름·보안 신호 이름·서버 볼륨 태그는 넣지 않는다(SB-CX-03, 서버 전용은 `Server.Core.ServerNames`).

| 표 | 키 |
|---|---|
| `Names.Remote` | `MineStart`, `MineStop`, `ShopBuy`, `Sell`, `SettingsSet`, `MineState`, `MineHit`, `NodeBroken`, `OreGained`, `SellResult`, `Notify` |
| `Names.Tag` | `OreSpawn`, `OreNode`, `Merchant`, `ZoneArrival`, `Portal`, `ShopStall`, `Cache`, `Ground`, `Cliff`, `Structure`, `BarrierOnly`, `MapRoot` |
| `Names.Attr` | 플레이어: `DataLoaded`, `Coins`, `BagKg`, `BagCapacity`, `BagValue`, `BagFull`, `PickaxeTier`, `BagTier`, `MaxZone`, `StrLv`, `SpdLv`, `OneHitCount`, `TutorialStep`, `TutorialProgress`, `TutorialRewardLeft`, `GuideKind`, `GuideTarget`, `Rebirths`, `PortalStage`, `ExploreMask`, `PetsEquipped`, `SettingPrefix`(= `"Setting_"`). 노드·맵·템플릿: `NodeId`, `OreId`, `Grade`, `Zone`, `Band`, `Hp`, `MaxHp`, `Weight`, `Broken`, `Patch`, `Variant`, `Role`, `Locked`, `CacheId`, `Tier`, `DisplayName`, `Kind`, `Width`, `HalfHeight`. 전역: `DataMode`, `DataCritical` |
| `Names.Reason` | `MineState` 사유: `NodeBroken`, `NodeGone`, `OutOfRange`, `BagFull`, `TooHeavy`, `NotEquipped`, `Dead`, `Timeout`, `Error`, `Shutdown` |
| `Names.Code` | `OK`, `Owned`, `Order`, `Locked`, `NoCoins`, `Busy`, `BadArgs`, `NotLoaded`, `RateLimited`, `ServerError`, `Empty`, `TooFar`, `Unreachable` |
| `Names.Notify` | `info`, `success`, `warn`, `error`, `reward`, `goal`, `banner`, `levelup`, `discover`, `stamp`, `chain`, `cache` |
| `Names.GuideKind` | `none`, `node`, `merchant`, `shop`, `point`, `portal` |
| `Names.ActionMode` | `Mine`, `Sell`, `Full`, `Shop`, `Hidden` |
| `Names.Setting` | `LowFx`, `Sfx`, `Music`, `Language`, `Guide`, `UiScale`, `ButtonScale`(범위·기본값의 원본은 `Config.Play.Settings`) |

**보안 [T02]** (모두 `ServerScriptService.Server.Security`, 서버 전용)

```text
SecurityConfig = { Move, Mining, Sell, Prompt, Rate, Enforce, validate(): {string}, assertValid(): () }   -- 4.6절, 동결
SecLog.event(lvl: string, uid: number, sig: string, score: number, detail: string, act: string): () ; .system(sig: string, uid: number?): ()
SecLog.totals(): {[string]: number}       -- 억제와 무관한 신호별 총 카운트(state.sec.totals)
SecLog.totalsFor(uid: number): {[string]: number}   -- 같은 카운트의 플레이어별 사본(TestLog·[SEC][SUM]이 읽는다)
SecLog.forget(uid: number): ()            -- 퇴장 처리의 마지막(TestLog.capture·요약 줄 뒤)에 PlayerService가 부른다
SecLog.summary(uid: number?): ()          -- [SEC][SUM] 한 줄(숫자만: 신호별 횟수, WOULD_ACT, 되돌림 수, 드롭 수). 퇴장 때 플레이어 1줄, 60초마다·종료 때 서버 1줄.
  -- 출력 한도는 억제와 별도(플레이어당 분당 2줄). Studio·라이브 공통(PR-01)
Enforcement.init(deps: { getRecord: (Player) -> Record? }): () ; .signal(player, sig: string, detail: string): ()
Enforcement.restore(player): () ; .persist(player): () ; .forget(player): () ; .score(player): number   -- persist는 양보 없이 Data.Security에 쓴다
Enforcement.qaSetMode(mode: "log"|"revert"|"kick"): () ; .qaSetScore(player, n): () ; .qaSnapshot(player): table
  -- qa* 함수(이 모듈, MovementGuard.qaState, Clock.qaAdvance)는 첫 줄에서 IsStudio()가 거짓이면 아무것도 하지 않는다. QA/ 밖에서 qa* 호출 0건(RT-57, PR-08)
RemoteGuard.V.int(min, max) ; V.num(min, max) ; V.str(maxBytes, pattern?) ; V.oneOf(set)   -- 검증기. oneOf는 #v ≤ 32를 먼저 본다(PR-09)
RemoteGuard.init(deps: { report: (Player, string, string) -> (), hasProfile: (Player) -> boolean }): ()
RemoteGuard.bindEvent(remote, name, spec: { args: {Validator}, rate: {burst, perSec}, needsProfile: boolean?, handler }): ()
RemoteGuard.bindFunction(remote, name, spec): () ; .audit(registered, removeUnknown: boolean): number ; .stats(player): { handled: table, dropped: table }
JoinLimit.allow(userId: number, now: number): boolean ; .tokens(userId: number): number
MovementGuard.init(mapRoots: {Instance}): () ; .setWalkSpeed(player, speed: number): ()   -- [4, 50]으로 자르고 이력 기록
MovementGuard.teleport(player, cf: CFrame, pending: boolean?): () ; .arrived(player): () ; .exempt(player, studs: number): ()
MovementGuard.verifyNow(player, silent: boolean): boolean   -- 조치 시점 도달 가능성(부작용 없음)
MovementGuard.lastGoodPosition(player): Vector3?            -- 사망 지점 부활(D-2)
MovementGuard.qaState(player): { walkSpeed, expected, allowed, cap, hard, budget, jitter, anchorAge }   -- Studio 전용
  -- 이동 신호 [SEC] 줄의 d에는 숫자만 더한다: ping=(GetNetworkPing ms), dtp95=(서버 Heartbeat ms), gap=(직전 표본 간격 ms), stall=(정체 추정 초).
  -- 핑은 기록만 하고 슬랙에 쓰지 않는다(SB-MV-02). 되돌릴 때마다 TestLog.event(player, "revert", { stallS, pingMs })(PR-04)
PlayArea.init(zoneDataRoot: Folder): () ; .zoneAt(pos: Vector3): number? ; .bandAt(pos): string? ; .placeAt(pos): string?
  -- 존 번호 0은 2주 차 중앙 광장 예약(집 부지 포함). 1주 차에는 존 0 볼륨이 없다
PlayArea.setUnlockResolver(fn: (Player, number) -> boolean): () ; .isUnlocked(player, zone): boolean ; .hasVolumes(zone): boolean ; .spawnPoint(): Vector3
PromptGuard.bind(prompt: ProximityPrompt, name: string, spec: { position: Vector3, maxDistance: number, minHold: number, rateSeconds: number, handler: (Player) -> (), onReject: ((Player, code: string) -> ())? }): ()
  -- 순서: 속도 제한 → 프로필 활성 → 서버가 아는 좌표까지 거리 → verifyNow(false) → 서버 기록 홀드 시간 ≥ minHold → handler.
  -- 홀드가 짧아 거절하면 onReject(player, "Hold")로 알려 준다(Z5는 Notify('info', 'cache.retry'))
```

**데이터 [T03]**

```text
DataService.loadAsync(player): boolean
  -- JoinLimit → StartSessionAsync(Cancel = 퇴장 또는 Tables.Data.LOAD_TIMEOUT_SECONDS 90초) → AddUserId
  -- → Migrations(깊은 사본에서. 실패하거나 SchemaVersion이 서버보다 높으면 원본을 건드리지 않고 일반 문구 킥. EndSession은 저장하지만 내용은 그대로다)
  -- → 사본을 Data로 바꿔 넣음 → Reconcile → Sanitizer → OnSessionEnd 킥 연결 → OnLastSave에 finalize 연결 → Enforcement.restore
  -- 90초: 다른 서버가 죽은 채 잡고 있는 세션을 ProfileStore가 인수하는 시점(FIRST_LOAD_REPEAT 5 + LOAD_REPEAT_PERIOD 10 × 4 ≈ 45초 + 지연)보다 길게.
  -- ProfileStore 상수(SESSION_STEAL 등)는 바꾸지 않는다. 라이브의 접근 실패·nil·90초 초과는 모두 일반 문구 킥(빈 데이터·Mock 폴백 없음, PR-03)
DataService.finalize(player): ()          -- 양보 없음, 플레이어당 1회: Enforcement.persist → SessionMetrics.finish → TestLog.capture.
  -- profile.OnLastSave(마지막 저장 직전, 동기)에서도 불러서 누가 마지막 저장을 일으키든(EndSession, ProfileStore 종료 처리, 다른 서버의 인수) 기록이 빠지지 않는다
DataService.release(player): ()           -- finalize → profile:EndSession()(저장은 ProfileStore 스레드). 양보 없음
DataService.getData(player): Data?        -- 활성 세션이고 종료 중이 아닐 때만
DataService.isReady(player): boolean ; .waitForReady(player, timeoutSec: number): Data?
DataService.requestSave(player, reason: string): ()   -- 플레이어당 15초에 1회로 합침, task.spawn(profile:Save) — 양보 없음
DataService.getMode(): "Live"|"Mock"|"Dev" ; .getProfile(player): Profile?   -- getProfile은 QA·내부용
  -- 모드 결정: IsStudio()가 거짓이면 Live만(Mock·_Dev 코드 경로에 도달 불가). Studio에서는 기본 Mock, QA_PERSIST이면서 T07 ProfileStore 검토가 '사용 가능'일 때만 Dev.
  -- ProfileStore.Mock과 "SMT_Profiles_Dev" 문자열은 DataService의 Studio 분기 안에만 나온다(정적 점검)
Data.ProfileTemplate.get(): table ; .SCHEMA_VERSION: number
Data.Migrations.run(copy, target: number): (boolean, any)   -- 받은 사본만 바꾼다. 실패하면 (false, 사유)
Data.Sanitizer.run(data): (boolean, {string})               -- 바뀌었으면 true + 항목(DATA_SANITIZED 시스템 신호)
```

**게임 서비스 [T11~T14]**

```text
EconomyService.getCoins(player): number ; .canAfford(player, amount): boolean
EconomyService.add(player, amount: number, source: "Sell"|"Tutorial"|"Explore"|"Debug", meta: table?): { ok: boolean, code: string, balance: number? }
EconomyService.spend(player, amount: number, sink: "Shop"|"Debug", meta: table?): { ok: boolean, code: string, balance: number? }   -- NoCoins
  -- 정수·유한·0 ≤ coins ≤ Server.Tables.Play.Economy.maxCoins, 위반 시 되돌리고 ECON_INVARIANT. add 뒤 Zones.TeaserPeak = max(TeaserPeak, Coins)
  -- "Debug" 출처·싱크는 IsStudio()가 거짓이면 ECON_INVARIANT 없이 거절({ ok = false, code = "Denied" }, PR-08)
  -- 코인·가치 계산은 EconomyService와 Shared.Format만 한다(다른 서비스는 add/spend/getCoins만). 큰 수 표현(SB-P2-12)을 바꿀 때 고칠 곳이 둘뿐이게 한다
BagService.getCapacityKg(player) ; .getKg(player) ; .getFreeKg(player) ; .canFit(player, kg): boolean ; .isFull(player): boolean
BagService.addOre(player, oreId: string, count: number): boolean   -- 전부 또는 아무것도
BagService.takeAll(player): { [string]: number } ; .peek(player): { [string]: number } ; .valueOf(player): number
BagService.registerCapacityBonus(name: string, fn: (Player) -> number): () ; .refresh(player): ()
MovementService.refresh(player): () ; .expectedWalkSpeed(player): number ; .teleport(player, cf: CFrame): ()   -- MovementGuard 경유
MovementService.onSample: Signal<(player, position: Vector3, t: number, ok: boolean)>   -- 1초마다 서버 HRP 위치. ok = MovementGuard.verifyNow(player, true)
MovementService.lastSample(player): (Vector3?, number?, boolean?)   -- F5 트립 band·idle(T13), Z2 의식, Z3 활동, Z4 장소 도장은 이 표본만 쓴다(ok = false 표본은 무시)
  -- 사망 지점 부활(D-2) + 끼임 규칙: 같은 자리(5스터드 안)에서 60초 안에 두 번째로 죽으면 사망 지점 대신
  -- 반경 30 안 가장 가까운 태그 Ground 파트 윗면(아래로 광선 확인)에 부활. 없으면 SpawnLocation. 상인 쪽으로 보내지 않는다
StatsService.getStrLevel(player): number ; .getSpdLevel(player): number ; .getDamageMultiplier(player): number   -- 1 + 0.01 × STR
StatsService.addXp(player, stat: "Str"|"Spd", amount: number, source: string): ()   -- 호출당 상한, 레벨 변화 시 onLevelChanged
StatsService.onLevelChanged: Signal<(player, stat: string, level: number)>
ZoneService.isUnlocked(player, zone: number): boolean ; .getMerchantPosition(zone): Vector3? ; .getMarker(zone, key: string): Vector3?
ZoneService.getPortalPosition(zone: number): Vector3?
NodeService.getNode(nodeId: number): NodeRecord? ; .distanceTo(node, position: Vector3): number   -- 경계 상자 최단 거리
NodeService.damageNode(nodeId, amount: number, source: { userId: number }): { applied, hpBefore, hpAfter, broke: boolean, oneShot: boolean }?
NodeService.findNearest(position: Vector3, filter: { zone: number?, band: string?, oreId: string?, aliveOnly: boolean? }): NodeRecord?
NodeService.onBroken: Signal<(node: NodeRecord, byUserId: number, oneShot: boolean)> ; .stats(): table   -- nodeStats
  -- nodeStats(계정별): breaks(파괴 수), lastHitRatio(막타 비율), damageShare(피해 비율), lowHpHits('HP ≤ 1타' 상태 노드에 처음 친 횟수),
  --   nodeWait(입구에서 NodeBroken 종료 → 다음 MineStart 수락까지 초, 가방이 가득이 아닐 때만, n·중앙값·p90) (PR-11, 15분 테스트 보조 지표)
MiningService.startMining(player, nodeId): () ; .stopMining(player, reason: string): () ; .getSession(player): Session?
MiningService.computeDamage(player): number ; .registerDamageModifier(name, fn) ; .registerDropModifier(name, fn)
MiningService.onOreGained: Signal<(player, oreId: string, count: number, node: NodeRecord)>
  -- 보상 정책(rewardMode): LastHit = 마지막 타격자, MostDamage = 그 노드에 피해를 준 사람 중 지금 서버에 있는 사람의 최대 기여자(동률이면 마지막 타격자)
SellService.sell(player): () ; .registerMultiplier(name: string, order: number, fn: (Player, ctx) -> number): () ; .multiplier(player): number
ShopService.buy(player, kind: string, tier: number): { ok: boolean, code: string, tier: number?, coins: number? }
ToolService.rebuildPickaxe(player): Tool? ; .isPickaxeEquipped(player): boolean ; .ensurePickaxeEquipped(player): boolean
TutorialService.notify(player, event: string): ()   -- 재평가 신호일 뿐, 판정은 프로필 경로
TutorialService.getObjectives(): { Step } ; .currentStep(player): Step?
  -- 지급 = min(step.reward, Config.Tutorial.rewardCoins − Tutorial.RewardedCoins). 표 전환·건너뛰기 규칙은 4.10
SettingsService.set(player, key: string, value: number): ()   -- 키별 범위 위반은 저장 거절 + Enforcement.signal(REMOTE_BADARGS)
```

`NodeRecord = { id, spawnKey, zone, band, grade, oreId, hp, maxHp, weight, alive, cframe, halfSize, instance, respawnAt, contributions: {[userId]: number}, deferredBy: number?, deferTotal: number }`

**클라이언트 [T15~T17]** — 컨트롤러 틀: `Controller.Name`, `Controller.Order`, `Controller.Early: boolean?`, `Controller.Init()`, `Controller.Start()`. `Client.Main`이 `Controllers` 폴더를 자동 발견해 `Early = true`인 컨트롤러(1주 차에는 `LoadingController`뿐)를 바로 시작하고, 나머지는 `DataLoaded`를 기다린 뒤 Order 순으로 시작한 다음 `NetClient.startDispatch()`를 부른다(그 전에 온 `Notify` 등은 버퍼에서 순서대로 전달된다).

**`Hud.ActionButton` 단일 소유(T15·T16 경계).** `HitArea` 입력은 `ActionController`(T16)만 받는다. `ActionController`가 `UIState.actionMode`를 정하고(`Hidden` 모달·로딩 > `Sell` 상인 12스터드 안이고 `BagKg > 0` > `Shop` 가판 10스터드 안 > `Full` `BagFull` > `Mine`), `Mine`일 때만 `MiningInput.setHeld(true/false, "Touch")`로 넘긴다. 판매·상점 모드의 탭은 채굴 입력이 되지 않는다. PC 좌클릭·패드 R2는 `MiningInput`이 직접 받는다(UI 위 클릭 제외).

| `ActionButton` 시각 요소 | 소유 |
|---|---|
| `HitArea` 입력, `actionMode`, `Face` 색, `Icon`, `Label`, `AmountTag`, `Shake`, '광석에 가까이 가세요' 말풍선(`MiningController.state() == "HoldNoTarget"`이 0.4초 이어질 때) | T16 `ActionController` |
| `Ring` 맥동(누르는 동안), 스윙마다 `Tap` 펄스 | T15 `MiningFeedback` |

```text
MiningInput.isHeld(): boolean ; .changed: Signal<(held: boolean)> ; .setSuppressed(reason: string, on: boolean): ()
MiningInput.setHeld(on: boolean, source: "Touch"): ()   -- ActionController만 부른다(터치 홀드는 손가락이 히트 영역을 벗어나도 End/Cancel까지 유지)
TargetSelector.pick(ctx): number?          -- 후보: Broken=false, Hp>0, 거리 ≤ 10, Weight ≤ BagCapacity − BagKg (F1). 남이 3초 안에 깎은 노드는 점수 +6
MiningController.currentNode(): number? ; .state(): "Idle"|"HoldNoTarget"|"Pending"|"Mining" ; .stateChanged: Signal<(state: string)>
  -- 대상이 있는 동안 자기 HRP의 방향만 대상 쪽으로 돌린다(위치는 그대로, 초당 720° 이하, Humanoid.AutoRotate를 잠시 끄고 끝나면 되돌림). RT-57 '.CFrame =' 예외 목록에 이 모듈
MiningFeedback.onSwing(nodeId): () ; .playHit(...) ; .playBreak(...)   -- F2 예측 타격, F3 한 방 풀 연출 3회
  -- 스윙마다 기본 Animate의 toolanim을 쓴다(장착한 Tool에 StringValue "toolanim" = "Slash"). 새 애니메이션 에셋은 만들지 않는다
MiningFeedback.setBreakPitch(source: string, fn: (() -> number)?): ()   -- 파괴음 반음 오프셋 제공자(Z7). nil이면 해제, 없으면 0
DebrisPool.burst(position: Vector3, count: number, color: Color3?): ()  -- 공용 디브리(Z2 불똥, Z9 조각). LowFx면 절반
NodeUi.isTooHeavy(nodeId: number): boolean   -- '자리 부족' 칩 표시 상태(F1)
HudController.setActionChip(source: string, text: string?, colorToken: string?, priority: number): ()   -- 패키지 Z7이 쓴다
GuideController.setOverride(source: string, kind: string?, target: Vector3?, priority: number): ()
ToastController.show(kind: string, key: string, params: table?): ()   -- Notify도 같은 큐
ToastController.registerRenderer(kind: string, fn: ((key: string, params: table?) -> GuiObject?)?): ()   -- 종류별 카드(Z4 발견 카드). 없으면 기본 토스트
FxStepper.add(name: string, fn: (dt: number) -> ()): () ; .remove(name: string): ()   -- 30Hz 공용 루프(펫·가방·열기)
ShopController.open(opts: { tab: string?, highlight: number? }?): () ; ModalManager.open(name) ; .close()
ObjectiveController.registerSideResolver(id: string, fn: ((step: Step) -> (string?, table?))?): ()
  -- 보조 줄 리졸버. 단계의 side = { requires, key, resolver?, params? }에서 requires 패키지가 켜져 있고 resolver가 등록돼 있으면 fn(step)이 돌려준 (문구 키, 매개변수)로 Row3을 그린다.
  -- 키가 nil이면 Row3을 숨긴다. resolver가 없으면 side.key를 그대로 쓴다. 상자 힌트 리졸버 "HiddenCaches"는 Z5a ExploreController가 등록한다(Z5를 빼면 그 줄도 빠진다)
  -- 단계 문구: text = { key, altKey?, altWhenOff? }. altWhenOff 패키지가 꺼져 있으면 altKey를 쓴다(예: 쇠사슬 Z2가 없으면 save_* 문구가 '코인 n 모으기')
```

### 4.5 ProfileStore 템플릿 (`Server.Data.ProfileTemplate`, `SCHEMA_VERSION = 1`)

규칙: number·string·boolean·연속 배열·문자열 키 딕셔너리만. Instance·Vector3·NaN·∞ 금지. 2단계 필드 자리를 지금 만든다(SB-DT-08, `Reconcile`이 채우므로 이전이 없다). 시작 값은 `Config.StartingState`와 같아야 하고 `BootCheck`가 대조한다. 쓰기 소유는 오른쪽 열의 서비스만.

```lua
{
	SchemaVersion = 1,
	Coins = 0, LifetimeCoins = 0,                                   -- EconomyService
	Gear = { PickaxeTier = 1, BagTier = 1, PickaxeSkinId = "", PickaxeEnhance = 0, SkinEnhance = {} },   -- ShopService (스킨·강화는 2단계)
	HouseLevel = 1,                                                 -- (2단계)
	Machines = { BenchPress = 1, Treadmill = 1 },                   -- (2단계) Config.Machines.list id
	StatXp = { Str = 0, Spd = 0 },                                  -- StatsService (레벨은 XP에서 계산, XP 0 = Lv 1)
	Zones = { MaxUnlocked = 1, TeaserPeak = 0 },                    -- ZoneService / EconomyService(TeaserPeak = 보유 코인 최고치)
	Bag = { Ore = {} },                                             -- BagService. 광석 id → 정수 개수. kg·가치는 저장하지 않는다
	Pets = { Owned = {}, EquippedUids = {}, CampUids = {}, NextUid = 1, Hatched = 0, CartCoins = 0, CartUpdatedAt = 0 },   -- PetService(Z6) / 2단계
	StepUp = { PetEgg = { Step = 1, MythicPity = 0, Cycles = 0 }, PickaxeCrate = { Step = 1, MythicPity = 0, Cycles = 0 } },   -- (2단계) 랜덤 상자
	Rebirth = { Stars = 0, Tokens = 0, Tree = { MerchantHaggle = 0, BigPouch = 0, HeadStart = 0, SteadyTraining = 0, CampExpansion = 0, LuckyEgg = 0 } },
	Abyss = { BestFloor = 0, Crystals = 0, WeekId = 0, WeekBestFloor = 0 },
	Season = { SeasonId = 0, Xp = 0, PremiumOwned = false, ClaimedFree = {}, ClaimedPremium = {} },
	Purchases = { MachineBoostTier = 0, Receipts = {}, CoinBoostUntil = 0, TrainTurboUntil = 0 },   -- (2단계) 영수증 상한 200
	Cosmetics = { HouseSkins = {}, Titles = {}, Auras = {}, PetSkins = {} },   -- (2~3주 차) Titles는 칭호 체계가 기록에서 계산해 채운다. 1주 차에는 쓰지 않는다
	Codex = { ClaimedZones = {}, TitleClaimed = false, Places = {} },          -- CodexService(Z4)는 Places만 쓴다. 나머지는 도감 일정
	Retention = { Attendance = { Streak = 0, LastClaimDay = 0 }, Playtime = { DayStamp = 0, TodaySeconds = 0, Claimed = {} },
		Quests = { DayStamp = 0, Daily = {}, WeekStamp = 0, Weekly = {} }, Redeemed = {}, GroupRewardClaimed = false, LastSettledAt = 0 },
	Tutorial = { StepIndex = 1, Completed = false, Rewarded = {}, RewardedCoins = 0, Ladder = "" },   -- TutorialService. Ladder: 활성 목표 표 id(Base9/Ladder14), RewardedCoins: 지급 누계(≤ 100)
	Stats = { TotalOres = 0, OreCounts = {}, SalesCount = 0, OneHits = 0, BagFulls = 0, Deaths = 0, Swings = 0, NodesBroken = 0 },
	Explore = { Found = {}, CoinsGranted = 0 },                     -- ExploreService(Z5)
	Seen = { FlowTip = false, StatsTip = false, PetHatched = false, PortalRitual = false },   -- 한 방 수는 Stats.OneHits 하나로 판정
	Settings = { LowFx = 0, Sfx = 1, Music = 1, Language = 0, Guide = 1, UiScale = 1, ButtonScale = 0 },   -- SettingsService. 키 상한 24
	Session = { FirstLogin = 0, LastLogin = 0, PlaySeconds = 0, LoginCount = 0 },   -- DataService
	Flags = {},                                                     -- 1회성 지급 표시(StarterPetGranted 등)
	Quarantine = {},                                                -- 알 수 없는 값 보관(삭제 금지, 문자열로)
	Security = { Score = 0, ScoreAt = 0, Kicks = {}, Flags = {}, Sessions = {} },   -- Enforcement / SessionMetrics. 상한 10·20·10
}
```

- `Stats` 서브키 쓰기: 채광 관련(`TotalOres`, `OreCounts`, `OneHits`, `Swings`, `NodesBroken`)은 MiningService, `SalesCount`는 SellService, `BagFulls`는 BagService, `Deaths`는 MovementService.
- 새니타이저(SB-DT-04·05): 코인·수량 유한·정수·범위, 단계 `1..#Config.Pickaxes/Bags`, `MaxUnlocked 1..#Config.Zones`, 알 수 없는 광석 id는 `Quarantine.Bag[id] = tostring(n)`, `Settings` 키는 스키마 키만·범위 안, `Explore.Found` 키는 상자 id 4개만, `Codex.Places` 키는 `Mid`·`Deep`·`Spire`만, `Tutorial.RewardedCoins` 0~100 정수, `Tutorial.Rewarded` 키는 알려진 단계 id(두 표의 합집합)만, `Security.Flags ≤ 20`, `Kicks ≤ 10`, `Sessions ≤ 10`(숫자 필드만), `Purchases.Receipts ≤ 200`, `Quarantine` 키 ≤ 50·값 문자열 ≤ 64자(넘치면 버리고 `DATA_SANITIZED`, PR-13), 프로필 JSON 1MB 넘으면 경보.
- 코인은 지금 숫자 하나(상한 `maxCoins` 9e15)다. 8주 차 심연에서 9e15에 닿을 수 있으므로 표현 결정(SB-P2-12)은 2주 차 설계 전에 한다(13장). 그때 바꾸는 지점은 `EconomyService`·`Shared.Format`과 `Migrations` 한 번이다.

### 4.6 Config, SecurityConfig, 서버 전용 표

**공개 Config(`ReplicatedStorage.Shared.Config`, [T01])** — 레포 `departments/dev/src/ReplicatedStorage/Shared/Config.luau`(v0.3)의 데이터를 그대로 자식 모듈로 옮긴다(Studio에는 아직 Config가 없다. 비교 기준은 레포 파일이다). 공개 API(`Config.<표>`, `Config.ById`, `Config.Formulas`, `Config.isFeatureEnabled`, `Config.getMaxZone`, `Config.getMaxRebirthStar`, `Config.listProducts`)는 지금과 같다. 숫자·확률·가격은 한 칸도 바뀌지 않는다(레포 파일과 파싱 대조 0건 차이).

| 자식 | 담는 표 | W2 처리(SB-SV-10) |
|---|---|---|
| `CoreData` | Meta, Server, Security(`serverAuthoritative`만), Rules, Save, Analytics, Privacy, Accessibility, StartingState, Roadmap, Rollout | 공개 유지 |
| `WorldData` | Rarities, OreGrades, ZoneGrowth, DepthBands, Mining, 존 1~5 행(Zones·Ores) | 공개 유지 |
| `WorldLateData` | 존 6~8 행(Zones·Ores) — 집계가 순서대로 이어 붙인다 | 서버 전용으로 이동 |
| `GearData` | Pickaxes 1~10, Bags 1~10, RarePickaxes, RarePickaxeRules | 공개 유지 |
| `GearLateData` | Pickaxes 11~16, Bags 11~14 | 서버 전용으로 이동 |
| `GrowthData` | Movement, Stats, Machines, MachineBoosts, Houses | 검토 |
| `PetData` | Pets, CoinEggs, Camp | 공개 유지(확률 공개) |
| `ShopData` | StepUp, GamePasses, DevProducts, Policy, Business, Ads | 확률·가격만 공개, `assetId`는 서버 전용(SB-P2-05) |
| `LongTermData` | Rebirth, Abyss, Season, LiveOps | 서버 전용으로 이동 |
| `EngagementData` | Retention, Tutorial, First15, Benchmarks | Benchmarks는 서버 전용 |
| `PlayData` | 1주 차 구현 상수 중 클라이언트가 읽는 것(아래) | 공개 유지 |
| `Package/<Id>` | 존 1 패키지 항목별 데이터(6장). 모듈이 있고 `enabled = true`이면 켜짐. 보상 금액·상한은 넣지 않는다(서버 전용 `Server.Tables`) | — |

- 집계 모듈이 자식을 합친 뒤 `ById`·`Formulas`를 만들고 전체를 깊게 동결한다. 새 함수: `Config.isPackageEnabled(id: string): boolean`, `Config.getObjectives(): { Step }`(Z1이 켜져 있으면 `Package.ObjectiveLadder.steps`, 아니면 `Play.Objectives`), `Config.getObjectivesId(): string`(`"Ladder14"` 또는 `"Base9"`), `Config.getHomePlots(): number`(`Server.homePlotsDecided = false`이면 `error`. 1주 차 호출 0건).
- `validate()`·`audit()`·`assertValid()`는 서버 전용 **`Server.Core.ConfigCheck`**로 옮긴다. **템플릿은 주입받는다**: `ConfigCheck.validate(cfg, template)`, `.audit(cfg)`, `.assertValid(cfg, template)`. ConfigCheck는 `Server.Data.ProfileTemplate`을 `require`하지 않고 `Server.Main`이 `ProfileTemplate.get()`을 넘긴다(T01·T03 병렬 작업의 순서 의존을 없앤다). `template`이 nil이면 '템플릿 없음' 오류 행을 낸다. T01 자체 점검은 4.5 템플릿을 그대로 옮긴 스텁으로 한다.
- 새 검사: 두 목표 표(`Play.Objectives`, 있으면 `Package.ObjectiveLadder`)의 보상 합 = `Tutorial.rewardCoins`(100), 목표 id 중복 없음, 문구 키 형식, `side.requires`·`text.altWhenOff`가 알려진 패키지 id, `Play.Settings` 기본값이 범위 안, 패키지 모듈의 형태, `Server.Tables.Play` 형태와 상한(서버에서만).
- **경로 규칙**(`check.path`, `skip.path`): ① 정적 경로는 템플릿에 실제로 있고 끝이 number인 경로(예: `Stats.TotalOres`, `Gear.BagTier`, `Zones.TeaserPeak`) ② 딕셔너리 경로는 허용 패턴만: `Stats.OreCounts.<id>`(id는 `Config.Ores`의 id. 템플릿의 `OreCounts = {}`는 빈 딕셔너리라 ①로는 검사할 수 없다). 그 밖은 오류. 오타(`Stats.OreCount.Copper`)는 잡고, 9단계 8번·14단계 1·7·9번은 통과한다.
- 공개 Config·Names·Strings 소스(주석 포함)에 보안 기준 §14.2 금지 토큰(대소문자 구분, 단어 경계) 0건.

`PlayData`(이 계획이 정하는 값 중 클라이언트가 읽는 것만, PR-06):

```lua
Play = {
	Mining = { keepaliveInterval = 2, minResend = 0.15, retargetDelay = 0.2, targetHz = 8, hysteresisStuds = 2, aimForgivenessStuds = 3,
		assistHalfAngleDeg = 75, assistAngleWeight = 0.1, assistForMouse = true, othersPenaltyStuds = 6, othersPenaltySeconds = 3,
		hitBroadcastRadius = 120, faceTurnDegPerSec = 720 },
	Sell = { rangeStuds = 12 },
	Bag = { kgDecimals = 2, capacityDecimals = 1, epsilon = 1e-6 },
	Objectives = { --[[ 6.1절 기본 9단계 ]] },
	Settings = { maxKeys = 24, keys = {                              -- 값은 정수 코드
		LowFx = { min = 0, max = 1, default = 0 }, Sfx = { min = 0, max = 1, default = 1 }, Music = { min = 0, max = 1, default = 1 },
		Language = { min = 0, max = 2, default = 0 },                -- 0 자동, 1 한국어, 2 English
		Guide = { min = 0, max = 1, default = 1 }, UiScale = { min = 0, max = 2, default = 1 }, ButtonScale = { min = 0, max = 1, default = 0 } } },
	Feel = { predictedImpact = true, hitStopMaxMs = 100, matchWindowMs = 250 },     -- F2
	Fx = { oneHitFullCount = 3, debrisPool = 24, floatTextPool = 8, maxLiveFx = 40, lowFxParticleScale = 0.3 },   -- F3
	Ui = { touchMinDp = 44, bagWarnAt = 0.6, bagHeavyAt = 0.9, slowChipMinPct = 5, depthMidFrom = 85, depthDeepFrom = 173,
		toastSeconds = 2.2, bannerSeconds = 2.6, toastMax = 3, toastDedupe = 1.5, countMin = 0.35, countMax = 1.0,
		guideNearHide = 14, metersPerStud = 0.28, edgeFps = 30, buyTimeoutSeconds = 3, loadingMinSeconds = 1, loadingSlowSeconds = 10,
		sellLockSeconds = 0.5, shopStallRange = 10, settingsDebounceSeconds = 1, netBufferMax = 64 },
	Analytics = { enabled = false, shopFunnel = "ShopPurchase", f5Lines = true },   -- f5Lines: [SMT][Beat]/[Trip] 기록된 예외. 출시 빌드에서 false(PR-15)
}
```

**서버 전용 `Server.Tables.Play`([T01], PR-06)** — 클라이언트가 읽지 않는 판정 상수. 공개 `PlayData`에서 옮겼다(리스폰 연기 한도·반경 같은 괴롭힘 허용치를 복제하지 않는다):

```lua
Play = {
	Mining = { keepaliveTimeout = 5, firstSwingDelay = 0.15, joinHitDelay = 0.5, maxCatchup = 2, rewardMode = "LastHit" },   -- rewardMode: "LastHit" | "MostDamage" (D-3)
	Nodes = { respawnTick = 0.25, respawnBlockRadius = 3, respawnRetry = 1, respawnMaxDefer = 10, spawnBatch = 20, maxNodes = 400, brokenLinger = 0.35 },
	Sell = { cooldownSeconds = 0.4 },
	Respawn = { mode = "DeathPoint", stuckRadius = 5, stuckWindowSeconds = 60, stuckSearchRadius = 30 },   -- "DeathPoint" | "Spawn" (D-2, 끼임 규칙)
	Economy = { maxCoins = 9e15 },
	Bag = { deathDropsBag = false },
	Tutorial = { guideRefreshSeconds = 2, guideMoveEpsilon = 3 },
}
```

**서버 전용 `SecurityConfig`([T02])** — 레포 파일을 `src/ServerScriptService/Server/Security/SecurityConfig.luau`로 옮기고(옛 `Core` 경로 파일 삭제) 아래 묶음을 기준서 초깃값으로 채운다. 값의 근거는 기준서이며 개발팀이 임의로 바꾸지 않는다.

| 묶음 | 값(초깃값) |
|---|---|
| `Move` | 기준서 §4.5 발췌 그대로: `SAMPLE_DT 0.25`, `SPEED_MULT 1.2`, `WINDOW 1`, `SPEED_HISTORY 2`, `FALLBACK_SPEED 16`, `CAP_SECONDS 2.5`, `SLACK 6`, `HARD_DEFICIT 12`, `JITTER_MAX 1.15`, `ACTION_CAP_SECONDS 1`, `ACTION_SLACK 4`, `LASTGOOD_AGE 1`, `MAX_COORD 1e5`, `JOIN_GRACE 5`, `GRACE_RESPAWN 3`, `SKIP_TELEPORT 1.5`, `SKIP_REVERT 0.5`, `STREAM_MAX 15`, `OUT_SAMPLES 4`, `STAND_HEIGHT 3.1`, `GROUND_TOL 1.5`, `AIR_OK 10`, `AIR_SAMPLES 6`, `AIR_FALL_RATIO 0.35`, `RAY_DEPTH 300`, `ANG_MAX 50`, `FLAT_VEL_MAX 100`, `FLING_SAMPLES 2`, `NEAR_STUDS 4`, `NEAR_SECONDS 1`, `IGNORED_REVERTS 3`, `CLIP_SAMPLES 4` |
| `Mining` | `RANGE_SLACK 3` |
| `Sell` | `SELL_SLACK 3` |
| `Prompt` | `CACHE_SERVER_DISTANCE 12`, `CACHE_MIN_HOLD 0.7`(제안. `HoldDuration` 1초와 서버가 받는 홀드 시작·끝 사이 모바일 지터에 0.3초 여유. 정보보안팀이 T07에서 확인하고, 거절하면 0.9 유지 + 프롬프트 `HoldDuration` 1.2), `CACHE_RATE_SECONDS 0.5` (패키지 Z5, Z5 미승인 때는 QA `promptProbe`) |
| `Rate` | `Global {40, 30}`, `Remotes = { MineStart {20,6}, MineStop {10,8}, ShopBuy {5,2}, Sell {3,1}, SettingsSet {5,1} }`, `FLOOD_DROPS 100`, `FLOOD_WINDOW 10`, `Join { BURST 3, REFILL_PER_MIN 4, IDLE_FORGET 600 }` |
| `Enforce` | `MODE "revert"`(15분 테스트 게시본은 Q19 결정값), `DRY_RUN_IN_STUDIO true`, `KICK_SCORE 20`, `DECAY_PER_SEC 0.1`, `CAT_WINDOW 120`, `COOL_AFTER_ACT 60`, `KICK_DELAY_MIN 20`, `KICK_DELAY_MAX 90`, `BAN_AFTER_KICKS 3`, `BAN_HOURS {24, 168, 720}`, `RULES_VERSION 2`, `SIGNALS` = 기준서 §9.2 전부 + `BUY_ORDER`(0.5, econ, soft, 1) + `TOOL_STRAY`(1, mine, soft, 2) + `PROMPT_FAST`(1, econ, soft, 1) + `PROMPT_RANGE`(1, econ, soft, 1) |

- `validate()`는 §4.8 상한을 검사한다: `SPEED_MULT ≤ 1.3`, `CAP_SECONDS ≤ 3.5`, `SLACK ≤ 10`, `HARD_DEFICIT ≤ 20`, `ACTION_CAP_SECONDS ≤ 1.5`, `RANGE_SLACK ≤ 4`, `SELL_SLACK ≤ 4`, `MODE ∈ {log, revert, kick}`(1주 차는 `ban` 금지), 모든 신호에 `w`·`cat`·`class`·`cd`, 모든 C2S 리모트에 레이트 행. 메시지에 값을 싣지 않는다.
- `SecurityConfig`라는 이름과 이 값들은 복제 컨테이너·로그·리모트 응답·속성에 나타나지 않는다(SB-CX-03).

**서버 전용 표(`Server.Tables`)**: `Data`[T03] = `{ ENV = "Test", ROUND = 0, STORE_BASE = "SMT_Profiles", KEY_PREFIX = "Player_", PROBE_STORE = "SMT_Probe", TESTLOG_STORE = "SMT_TestLog", TESTLOG_ENABLED = true, AUTO_SAVE_SECONDS = 60, LOAD_TIMEOUT_SECONDS = 90, SAVE_MIN_INTERVAL_SECONDS = 15, SHUTDOWN_WAIT_SECONDS = 25 }`, `Play`[T01](위), `Explore`[Z5a] = `{ OakBack = 5, NorthEastLedge = 8, MidWestShoulder = 10, SpireBack = 12, allBonus = 5, cap = 40 }`.

- 라이브 프로필 스토어 이름: `ENV = "Test"`이면 `SMT_Profiles_Test_R<ROUND>`, `ENV = "Prod"`이면 `SMT_Profiles_Prod`(ROUND 무시). `ROUND = 0`은 CEO 실폰 점검용이고, 15분 테스트는 회차마다 1부터 올린다(T21). 같은 테스터가 다음 회차에 들어와도 빈 프로필로 시작한다.
- `PROBE_STORE`는 Studio `_Dev` 접근 확인용 읽기 전용 키 하나다. 테스트 기록은 `TESTLOG_STORE`에 따로 쓴다. 출시 전 `ENV = "Prod"`로 바꿀 때 `TESTLOG_ENABLED = false`(BootCheck가 둘의 일관성을 본다, G-28).

### 4.7 에셋 이름

| 경로 | 이름 | 만드는 작업 |
|---|---|---|
| `ServerStorage.Assets.Ores` | `Ore_Stone_V1`~`V3`, `Ore_Coal_V1`~`V3`, `Ore_Copper_V1`~`V3`(Model, `PrimaryPart = Base`, 피벗 = 바닥 중심, `ModelStreamingMode = Atomic`, 스크립트·Sound·Highlight 금지) | T08 |
| `ReplicatedStorage.Assets.Pickaxes` | `Pickaxe_01`, `Pickaxe_02`(Tool, 13부품, 손 크기 = 샘플 × 0.5) | T08 |
| `ReplicatedStorage.Assets.Fx` | `BagSack`(6부품, Massless, 충돌·질의·접촉 끔) | Z8b |
| `ReplicatedStorage.Assets.Pets` | `Pet_Common_01`(약 11부품), `Egg_Starter`(3부품) | Z6b |
| 사운드 | `rbxasset://sounds/` 임시음. 키는 UI 스펙 §3.7(`swing`, `hit`, `break`, `break_one`, `sell_cha`, `bag_full`, `ui_buy` …). 표는 클라이언트 공용 모듈 `Client.Core.Sfx`(T04) 한 곳이고, 각 작업이 자기 키만 `Sfx.register`한다(T15 채굴음, T16 HUD음, T17 `ui_buy`, 패키지 자기 키) | T04 모듈, 키는 각 작업 |
| `Workspace.Zone1.TempPhase1.Portal2` 자식 | `Frame`, `Face`(Part), `Lock`(Model), `Chains`(Folder) 아래 `Chain1`~`Chain3`(Model, 각 `HalfA`·`HalfB`), `Diorama`(Model), `Fog`(Part, 기본 불투명), `Sign`(Part, SurfaceGui `Board` 안 TextLabel `Title`·`Progress`). 패키지 Z2가 이름으로 찾는다. Z2가 없으면 잠긴 자리표시 그대로 | T05 |
| `Workspace.Zone1.Plaza.Kiosk.Merchant` 자식 | `Torso`(PrimaryPart), `Head`, NPC `Highlight` 1개. 상인 판매 반경 표시는 클라이언트가 그린다 | T05 |
| `Workspace.Zone1.Secrets.<CacheId>` 자식 | `Chest`(PrimaryPart), `Lid`, `PromptAttachment`(Attachment, 서버가 여기에 `ProximityPrompt`를 만든다), `Glint1`·`Glint2`(금빛 Neon 큐브). 키트에 `ProximityPrompt`·스크립트를 넣지 않는다 | Z5b |

### 4.8 Strings

- 엔진 `Shared.Strings`: `Strings.get(key: string, args: table?, lang: "ko"|"en"?): string`, `Strings.resolveLang(localeId: string?, override: number?): "ko"|"en"`(설정 Language 0이면 `ko`로 시작하는 로케일은 한국어). 자식 모듈은 `{ ko = {…}, en = {…} }`를 돌려주고 엔진이 합친다. 키가 겹치면 Studio 경고 + `BootCheck` 실패. 없는 키는 `⟨key⟩`.
- 키 형식은 UI 스펙 §8(`영역.이름`, 소문자·점). 서버는 문장을 만들지 않고 키만 보낸다. 예외: 킥 문구는 서버가 플레이어 언어로 `Strings.get`. 보안 킥은 일반 문구 `kick.generic`(사유 비공개, SB-EF-05).
- 콘텐츠 이름(`Items`)은 Config id로 만든다: `ore.<OreId>`, `pickaxe.<tier>`, `bag.<tier>`, `zone.<n>`, `grade.<id>`. 한국어는 Config `name`, 영어는 UI 스펙 §8.8(존 1 영어는 `Meadow Quarry`).
- 1주 차에 보이는 문구는 한국어·영어를 모두 채운다.

### 4.9 QA 브리지 (`ServerStorage.DebugBridge`, Studio 전용)

`QABootstrap`은 맨 위에서 `not RunService:IsStudio()` 또는 `ServerStorage:GetAttribute("QA_FORCE_LIVE") == true`이면 `QA` 폴더를 지우고 끝난다. **허용 기준은 호출자가 아니라 대상 플레이어다**(`BindableFunction`에는 호출자 Player가 없다): `args.userId`가 있으면 그 플레이어, 없으면 첫 플레이어. 대상의 `UserId <= 0`(Studio '클라이언트 및 서버' 테스트 계정)이거나 `QAOwners`에 있을 때만 실행하고, 아니면 `{ ok = false, code = "Denied" }`(없는 명령 `Unknown`, 예외 `Error`). **`QAOwners`에는 CEO UserId 1개를 넣는다**: MCP `start_stop_play`는 Play(1인)만 시작하고 그 플레이어는 CEO 실제 계정(양수 UserId)이라, 목록이 비면 `ping`부터 모두 `Denied`가 된다. 값은 T04가 Studio Edit에서 읽어 채우고(`StudioService:GetUserId()`. 안 되면 T10이 Play 중 Server `Players:GetPlayers()[1].UserId`로 채운다), 서버 전용 모듈과 비공개 dev 레포 미러에만 둔다. 문서·로그·보고·노션에는 쓰지 않는다(SB-QA-05). 데이터를 바꾸는 명령은 `DataService.getMode()`가 `Mock`·`Dev`일 때만(SB-QA-06). 호출: `DebugBridge:Invoke(cmd, args)` → 표 반환. 명령 모듈은 `QA.Commands.<Domain>`이 `{ [cmd] = fn(player, args) }`와 선택 `state(player): table`을 돌려주고 브리지가 합친다. `execute_luau`(Server)에서 BindableFunction 호출이 안 되면 `ServerStorage` 속성 우편함(`QA_Cmd` JSON → `QA_Result`, 수신 스크립트는 `QA` 폴더 안)으로 대체한다(T10에서 확인). Studio 전용 속성 `QA_BOOT_DELAY`(초)가 있으면 `Server.Main`이 서비스 시작 전에 그만큼 기다린다(접속 순서 시험용, 라이브에서는 읽지 않음).

| 명령 | 담당 | 레드팀 입구 |
|---|---|---|
| `ping`, `state`(아래 스키마 합성), `killPlayer`, `respawn`, `unequip`, `advanceTime(seconds)`, `teleport(band 또는 {x,y,z})`, `testLogDump(userId?)` | T04(teleport는 MovementService 경유) | I-3, I-6, I-9 |
| `setStrikes`, `setMode(mode)`, `persistScore`, `restoreScore`, `joinProbe(userId, n)`, `promptProbe("create"\|"destroy")` | T02 | I-7, I-8, I-14, RT-46·103(Z5 미승인 때) |
| `saveRoundTrip`, `readStored(userId)`, `resetProfile`, `endSession`, `injectProfile(kind)`, `dualSessionProbe`, `deadSessionProbe` | T03 | I-10, 추가 요청 1. `deadSessionProbe`는 Dev 모드에서만: 테스트 키에 가짜 다른 서버 세션 잠금을 써 두고 `StartSessionAsync`가 90초 안에 인수하는지와 걸린 초를 돌려준다 |
| `grantCoins(amount)`, `fillBag(oreId?, fraction?)`, `clearBag`, `setCapacity(kg)` | T11 | I-5, I-15 |
| `nodeStats`, `nodes(ids)`, `forceRespawn(nodeId 또는 "all")`, `setNodeHp(id, hp)`, `advanceNodeIds(n)`, `forceHit(nodeId, times, userId?)` | T12 | I-4, I-13, 추가 요청 2. `forceHit`의 `userId`는 자리에 없는 가짜 기여자도 받아 다인 보상 규칙(`LastHit`·`MostDamage`)을 혼자 시험한다 |
| `setTier(kind, tier)`, `triggerSell(times)` | T13 | I-2, I-5 |
| `tutorialSet(stepIndex)`, `questEvent()`, `tutorialSwitch(ladderId)` | T14 | I-12, RT-104(표 전환) |

`state` 스키마(기준서 §7): `profile.active/schemaVersion/mode`, `coins`, `bag.kg/capacity/items`, `pickaxeTier`, `bagTier`, `zoneMax`, `quest.stepIndex/claimed/rewardedCoins/ladder`, `mining.active/nodeId/nextHitIn/hitsTotal`, `nodes[id].hp/maxHp/dead/respawnIn/position`(요청한 것만), `move.walkSpeed/expected/allowed/cap/hard/budget/jitter/anchorAge`, `sec.score/signals/totals/wouldAct/lastAct`, `cfg.swing/damage/mineRange/sellRange/prices`, `server.dtP95`, `remote.handled/dropped`, `join.tokens`, `sessionMetrics`, `nodeStats`, `testLog`(그 플레이어의 메모리 기록 요약).

### 4.10 핵심 동작 규칙 (구현자가 놓치기 쉬운 것)

- **부팅(`Server.Main`)**: ① **첫 줄에서 `game:BindToClose(onClose)`**를 건다. 다른 모듈(특히 ProfileStore를 부르는 `DataService`)을 `require`하기 전이라 ProfileStore가 거는 `BindToClose`보다 먼저 불린다 ② **조기 앵커**: `Players.PlayerAdded`·각 플레이어 `CharacterAdded`를 곧바로 연결해 부팅 중에 들어온 캐릭터도 즉시 HRP 앵커 + `DataLoaded = false`(R14) ③ `ConfigCheck.assertValid(Config, ProfileTemplate.get())` → `SecurityConfig.assertValid()` → `Enforcement.init`(기록 = `Data.Security`) → `RemoteGuard.init(report = Enforcement.signal, hasProfile = DataService.isReady)` → `Net.Remotes.init()` → `PlayArea.init(ServerStorage.ZoneData)` → `MovementGuard.init(MapRoots.get())` → 충돌 그룹 등록(`Players`끼리 충돌 안 함, SB-SV-07) → (Studio `QA_BOOT_DELAY`) → `Services.discover/initAll/startAll` → `BootCheck.run()` → `Log.boot(...)` 부팅 줄 → `PlayerService.begin()`(이미 들어온 플레이어·캐릭터에도 같은 접속 절차를 `task.spawn`으로) → `RemoteGuard.audit` 5초 뒤·5분마다, `Log.summary`·`SecLog.summary` 60초마다, `TestLog.flushServer` 5분마다.
- **종료(`onClose`)**: ⓐ `Services.setShuttingDown()`(양보 없음, 이후 `DataService.getData`는 nil) ⓑ 모든 플레이어에 `MiningService.stopMining(p, "Shutdown")`, `DataService.release(p)`(= `finalize`: `Enforcement.persist` → `SessionMetrics.finish` → `TestLog.capture`, 그다음 `EndSession`). 여기까지 양보 없이 끝내므로 ProfileStore의 종료 저장이 이 기록을 담는다 ⓒ `OnShutdown` 훅(내림차순, 양보 금지) ⓓ 마지막 `[SMT][SUM]`·`[SEC][SUM]` 줄, `TestLog.flush`(각 플레이어)·`flushServer("close")`를 `task.spawn`으로 병렬 시작 ⓔ 세션 해제와 TestLog 쓰기를 최대 `SHUTDOWN_WAIT_SECONDS`(25초)까지 기다림(ProfileStore의 `BindToClose`도 자기 저장 작업을 기다린다). 안전망: `DataService`가 `profile.OnLastSave`에 `finalize`(1회)를 연결해 순서가 어긋나도 기록이 빠지지 않는다. TestLog 쓰기는 기준서 SB-DT-06(3) '종료 때 별도 DataStore 직렬 호출 금지'의 **기록된 예외**다(병렬, 플레이어 요약만, 테스트 게시본만. 정보보안팀 T07 확인).
- **접속**: `PlayerAdded`(또는 `begin()`의 기존 플레이어) → 속성 `DataLoaded = false`, 캐릭터 HRP 앵커(부팅 중이어도 즉시) → `DataService.loadAsync`(90초 제한, 실패하면 일반 문구로 킥, 빈 데이터로 진행하지 않음) → `MiningService`가 `nextHitAt = now + joinHitDelay` → `OnPlayerReady` 훅(양보 금지) → `DataLoaded = true` → 앵커 해제 → `OnCharacterReady`. 캐릭터 파트는 `CharacterAdded`·`DescendantAdded`에서 충돌 그룹 `Players`. 클라이언트 `LoadingController`는 `loadingSlowSeconds`(10초)가 지나면 '이전 접속을 정리하는 중이에요. 잠시만 기다려 주세요' 문구를 띄운다.
- **퇴장**: `OnPlayerLeaving` 훅 → `DataService.release`(`finalize` 안에서 `TestLog.capture`) → `SecLog.summary(uid)` → `TestLog.flush(player)`(라이브 테스트 게시본에서만 실제 쓰기) → `SecLog.forget(uid)`·`Enforcement.forget(player)`.
- **채광 루프**: 단일 Heartbeat, 플레이어당 세션 1개, 틱당 최대 1타격, `nextHitAt = max(nextHitAt + 간격, now − 간격 × (maxCatchup − 1))`. 시작 때 `nextHitAt = max(nextHitAt, now + firstSwingDelay)`. 매 타격 재검사: 생존·프로필·노드 생존·거리(10 + `RANGE_SLACK`)·`verifyNow(player, true)`·장착·가방. 가방에 안 들어가면 노드에 피해 없이 종료하고 `BagFull`(가득) 또는 `TooHeavy`(가득은 아님, F1). 파괴와 보상은 한 동기 블록(`-- TX BEGIN/END`), 노드당 1회. `MineStart`는 `verifyNow(player, false)`.
- **노드**: 부팅 때 `OreSpawn`마다 구역 비율로 등급을 굴려 스폰(프레임당 20개), 파괴 후 0.35초 `Broken = true`로 남긴 뒤 제거, 등급별 15/30/60초 뒤 **다시 굴려** 리스폰(새 `NodeId`). 리스폰 자리에 사람이 있으면 1초씩 미루되 슬롯당 총 10초, 같은 플레이어가 연속으로 미룰 수 없다(SB-AC-15, D-8). 계정별 파괴 수·막타 비율·피해 비율·'HP ≤ 1타' 타격 수·노드 대기는 `nodeStats`. `SpawnKey`는 Studio에서만 쓴다.
- **사망 지점 부활(D-2)**: `Humanoid.Died` 때 `MovementGuard.lastGoodPosition`과 사망 시각을 기억하고, 다음 캐릭터의 `OnCharacterReady`에서 `MovementService.teleport`로 그 지점(+3스터드 위)에 놓는다. 값이 없으면 `SpawnLocation`. **끼임 규칙**: 직전 사망 지점에서 5스터드 안이고 60초 안의 두 번째 사망이면 반경 30 안 가장 가까운 `Ground` 길 위로(없으면 `SpawnLocation`). 가방은 유지. 리셋 수는 `SessionMetrics.resets`.
- **판매**: 쿨다운 0.4초 + 재진입 가드 → 프로필 → `verifyNow(player, false)`(거절 `Unreachable`) → 서버가 아는 상인 위치까지 ≤ 12 + `SELL_SLACK`(아니면 `SELL_RANGE`, `TooFar`) → 빈 가방이면 `Empty` → 동기 블록에서 `takeAll` + `EconomyService.add(total, "Sell")` → `SellResult` → 블록 밖에서 튜토리얼 알림, `[SMT][Trip]` 로그와 `TestLog.trip`(F5, band·idle은 `MovementService` 1초 표본에서).
- **구매**: 재진입 가드 → `tier > #목록`이면 `BadArgs` + `BUY_INVALID`(hard) → `≤ 현재` `Owned` → `≠ 현재 + 1` `Order` + `BUY_ORDER`(soft 0.5) → `unlockZone > MaxUnlocked` 또는 `> Config.getMaxZone()`이면 `Locked` → 코인 부족 `NoCoins` → 동기 블록에서 차감 + 단계 → 블록 밖에서 Tool 교체·용량 갱신·튜토리얼 알림·`requestSave("Shop")`·`[SMT][Beat] buy`.
- **목표**: 판정은 항상 프로필 경로(`check.path ≥ atLeast`). 완료 시 같은 블록에서 `Rewarded[id] = true`, `pay = min(reward, rewardCoins − RewardedCoins)`, `RewardedCoins += pay`, `pay > 0`이면 `EconomyService.add(pay, "Tutorial")`(SB-AC-11, PR-10). 앞질러 만족한 단계는 활성화될 때 연쇄 완료. 안내 좌표는 2초마다와 목표 노드가 깨질 때 다시 계산(F4: 플레이어마다 HRP에서 가장 가까운 살아 있는 대상, 없으면 마커).
- **건너뛰기**: 현재 단계가 미완료이고 `skip = { path, atLeast }`(구매 단계: `Zones.TeaserPeak`이 천 가방 60·돌 곡괭이 80·한 방 80·가죽 가방 160. 사자마자 사는 정상 흐름의 그 단계 최고치 25~35·81~82보다 1~3트립 높게 잡았다. 가격의 2배인 30이면 9단계 표에서 첫 판매 보상만으로 35코인이 되어 천 가방 단계가 바로 건너뛰어진다)를 만족하면 보상 없이 `Rewarded[id] = true`로 넘기고 `Notify('info', 'goal.skip')`·beat `skip`을 낸다. 사지 않고 돈을 모으는 플레이어가 사다리에 멈추지 않게 한다(뒤의 상자 힌트·`save_*` 비트가 계속 온다).
- **표 전환**: 접속 때와 활성 표가 바뀔 때, 저장된 `Tutorial.Ladder`가 `Config.getObjectivesId()`와 다르면 `StepIndex`를 '새 표에서 `Rewarded`에 없는 첫 단계'로 다시 잡고 `Ladder`를 갱신한다(`Completed`도 다시 계산). 이어지는 연쇄 완료는 조용히 처리한다(축하 토스트 없음, beat `catchup`). 지급은 위 `min` 규칙이라 표가 몇 번 바뀌어도 누계는 100을 넘지 않는다. 출시 빌드 사다리(기구·알 단계를 더하고 합 100을 다시 나눔)도 같은 규칙으로 데이터 이전 없이 바뀐다.
- **정적 규칙**: `PivotTo`·`.CFrame =`·`.WalkSpeed =`은 서버에서 `MovementGuard`에만(클라이언트 로컬 연출 모듈과 `MiningController`의 자기 HRP 방향 돌리기는 예외 목록). `OnServerEvent:Connect`·`OnServerInvoke =`은 `RemoteGuard`에만. `qa[A-Z]` 함수 호출은 `QA/` 밖에서 0건. `Config.Server.homePlots`를 읽는 곳은 `Config.getHomePlots`·`ConfigCheck`·`BootCheck`뿐. 클라이언트 복제 컨테이너에 `Random.new` 0건(연출 난수는 `math.random`). `ProcessReceipt`·보상형 광고 코드 0건. 모든 작업이 끝 자체 점검에서 이 목록(T07의 RT-57 패턴 파일)을 `script_grep`으로 돌린다(8장 공통 (7)).

---

## 5. 보안 기준 대응표

보안 기준서 v0.2의 [W1] 요구 전부(그리고 W1에 걸리는 [P2] 제약 2개)를 구현 작업과 검증 RT에 묶는다. 작업의 승인 기준에 해당 요구 ID를 적었다. '정적'은 Edit `script_grep` 점검(RT-57 등)이다.

| 요구 | 내용(요약) | 구현 작업 | 검증 |
|---|---|---|---|
| SB-SV-01 | 서버 전용 모듈은 SSS·ServerStorage에만 | T02, T03, T04 (3장 트리) | RT-03, RT-57 |
| SB-SV-02 | 서버·클라 겸용 모듈 금지 | T04(`Server.Net` / `Client.Core.NetClient` 분리), T01(Config는 데이터·순수 공식만) | RT-04, RT-57 |
| SB-SV-03 | Config 이원화, SecurityConfig 경로·묶음 이름 | T01, T02 | RT-04, RT-43 |
| SB-SV-04 | 클라이언트 허용 목록 | T07(초안), T19(실측 갱신) | RT-02, RT-04 |
| SB-SV-05 | Config 영역별 자식 모듈 구조(D-5) | T01 | RT-43 |
| SB-SV-06 | 게임플레이 파트 Anchored, `SetNetworkOwner` 금지 | T05, T08, T09, T12, Z5b | RT-57, RT-60 |
| SB-SV-07 | 플레이어끼리 비충돌 충돌 그룹(MUST) | T04 | RT-92(수동, 2클라이언트) |
| SB-SV-08 | 비밀 없음 | 전 작업, T07 스캔 | §13.3 비밀 스캔, RT-57 |
| SB-SV-09 | 볼륨·마커·소켓은 `ServerStorage.ZoneData` | T05, Z5b | RT-03 |
| SB-RM-01 | 정의 표 단일 생성, `game` 전체 감사(라이브는 경보만) | T04(RemoteDefs·Remotes), T02(`audit`) | RT-58 |
| SB-RM-02 | `RemoteGuard`로만 연결 | T04, T12~T14(`Remotes.on`) | RT-57 |
| SB-RM-03 | 인자 개수·타입·유한·범위·허용 목록, 스칼라만 | T02(검증기), T04(정의) | RT-06~10, RT-28, RT-96 |
| SB-RM-04 | 토큰 버킷(전역+리모트, 검증보다 먼저), `MineStart` burst 20, 최신 의도 하나 | T02, T04, T15(클라이언트 합치기) | RT-05, RT-102 |
| SB-RM-05 | `pcall`, `HANDLER_ERROR` 총 카운트, Studio만 원문 `warn` | T02 | RT-96, 공통 PASS(E8) |
| SB-RM-06 | `InvokeClient` 금지, `OnServerInvoke` 유한 시간 | T04, T13(`ShopBuy` 무양보) | RT-57 |
| SB-RM-07 | 클라이언트 값으로 경로·에셋 조회 금지 | T12(정수 ID 표), T13(Config 표 조회) | RT-13, RT-57 |
| SB-RM-08 | S2C 허니팟(SHOULD) | **연결하지 않음**(1.2절) | RT-11 N/A(사유 기록) |
| SB-RM-09 | 활성 프로필만 처리 | T02(`hasProfile`), T03 | RT-52 |
| SB-RM-12 | 프롬프트도 리모트와 같은 규칙 | T02(`PromptGuard`, Z5 미승인 때 QA `promptProbe`), Z5a | RT-46(상자 프롬프트), RT-103 |
| SB-RM-13 | `SettingsSet` 키별 스키마·상한 | T01(스키마), T14(`SettingsService`, 위반은 거절 + `REMOTE_BADARGS`), T17(같은 키 1초 디바운스) | RT-28 |
| SB-TR-01 | 클라이언트 값(금액·무게·위치·시간) 미수신 | T04(정의에 그런 인자 없음), 전 서비스 | RT-06~10, RT-45 |
| SB-TR-02 | 클라이언트 시각 미사용 | T12, T14, Z3(서버 시계) | RT-45(정적) |
| SB-TR-03 | 판정 입력 = `profile.Data` + 검증된 인자 | 전 서비스 | RT-45(정적) |
| SB-TR-04 | UI는 표시만 | T16, T17 | RT-26, RT-45 |
| SB-MV-01 | WalkSpeed 서버 계산, `setWalkSpeed` 단일 입구, [4, 50] | T02, T11 | RT-33, RT-100 |
| SB-MV-02 | 거리 예산(비축 2.5초, 소프트 6, 하드 12, 핑 미사용) | T02 | RT-33, RT-40, RT-87, RT-88, RT-89 |
| SB-MV-03 | 순간이동 즉시 되돌림(허용속도 기준) | T02 | RT-34 |
| SB-MV-04 | 조치 시점 `verifyNow(player, silent)` | T02(API), T12(시작 false·타격 true), T13(판매 false), Z5a(상자 false) | RT-19, RT-21, RT-86 |
| SB-MV-05 | 구역 볼륨 포함(1초 연속 밖이면 되돌림) | T02(`PlayArea`), T05(볼륨) | RT-36 |
| SB-MV-06 | 서버 광선 부양 검사, 광선 실패 = 알 수 없음, `FloorMaterial` 0건 | T02 | RT-37, RT-90, RT-57 |
| SB-MV-07 | NaN·거대 좌표 즉시 되돌림 | T02 | RT-41 |
| SB-MV-08 | 면제는 서버 이벤트만(`ServerSeat` 태그만) | T02 | RT-62 |
| SB-MV-09 | 겹침 보조 검사(SHOULD, 태그 `Ground/Cliff/Structure`) | T02, T05(태그) | RT-39(c) |
| SB-MV-11 | 되돌림 무시 반복 → `MOVE_REVERT_IGNORED` | T02 | RT-35 |
| SB-MV-12 | 서버 텔레포트는 `MovementGuard.teleport`만 | T02, T11(`MovementService.teleport`), T04(QA teleport) | RT-42, RT-57 |
| SB-MV-13 | 리셋 정책 D-2 | T11(사망 지점 부활), T02(`lastGoodPosition`) | RT-85 |
| SB-MV-14 | 플링 가해자 신호, 피해자 점수 0 | T02, T04(충돌 그룹), T08·T15·T16·Z6a·Z8a(로컬 파트·Tool 부품 물리 규칙, PR-12) | G-25 '서로 통과', RT-92(CEO 두 기기, RT-48·49와 같은 날) |
| SB-MV-15 | CanQuery 계약, `mapRoots`, BootCheck 광선 격자 | T05(계약), T04(`MapRoots`·`BootCheck`), T02 | RT-90 |
| SB-MV-16 | 세션별 지터(SHOULD) | T02 | RT-87 |
| SB-MV-17 | 유예 = 신호 보류·회계 계속, 기준점은 `CharacterAdded`의 서버 위치 | T02, T04(앵커) | RT-39, RT-86 |
| SB-AC-01 | 시작·중지만, 정수 ID, 없는/죽은/미해금 노드 거절 | T12 | RT-13, RT-15 |
| SB-AC-02 | 서버 타격 주기, 접속 시 `nextHitAt` 초기화, 틱당 1타격·위상 유지 | T12 | RT-16, RT-94 |
| SB-AC-03 | 매 타격 재검사(거리는 HRP, 데미지는 서버 계산) | T12 | RT-14, RT-18 |
| SB-AC-04 | 파괴·보상 한 동기 블록, 노드당 1회 | T12 | RT-99 |
| SB-AC-05 | 가방 불변식, 안 들어가면 피해 없이 종료(F1 `TooHeavy`) | T11, T12 | RT-17, RT-106 |
| SB-AC-06 | 세션 종료 조건, 킵얼라이브 2초/5초 | T12, T15 | RT-12 |
| SB-AC-07 | 판매 규칙(a~g) | T13 | RT-20, RT-21, RT-22, RT-23 |
| SB-AC-08 | 상점 규칙, 코드만 반환 | T13 | RT-24~RT-27, RT-61 |
| SB-AC-09 | 코인 단일 입구·불변식·`ECON_INVARIANT` | T11 | RT-22, RT-51, RT-100 |
| SB-AC-10 | 검사→쓰기 무양보, `busy` 가드, `-- TX BEGIN/END` 표시 | T11~T14, Z1, Z5a | RT-23, RT-27, RT-57 |
| SB-AC-11 | 목표 진행은 서버 사건, `Rewarded` 같은 블록 | T14, Z1 | RT-29, RT-30, RT-104 |
| SB-AC-12 | `MAX_COINS`(SHOULD) | T11 | RT-100 |
| SB-AC-14 | 0 나누기·NaN 없음, 초과는 '가득' | T11 | RT-100 |
| SB-AC-15 | 리스폰 연기 플레이어별 상한, `nodeStats`, 보상 정책 D-3 | T12 | RT-93 |
| SB-AC-16 | 노드 ID 상한 2^31−1 | T12, T04(검증기) | RT-97 |
| SB-DT-01 | ProfileStore 원본 고정·해시·소스 검토 기록(반입 순서 편차 포함) | T03, T07 | T07 기록, RT-57(예외 목록) |
| SB-DT-02 | 플레이어당 1개, nil이면 킥, `Steal` 미사용 | T03(라이브는 Mock 폴백 없이 킥, 로드 제한 90초) | RT-48a(필수), RT-48·49(수동), G-18 `deadSessionProbe` |
| SB-DT-03 | 비활성 동안 변경 거절, `OnSessionEnd` 킥 | T03 | RT-52 |
| SB-DT-04 | 마이그레이션(사본) → `Reconcile` → 새니타이저, 격리 보관 | T03 | RT-51 |
| SB-DT-05 | 크기·배열 상한(`Quarantine` 포함) | T03 | RT-101 |
| SB-DT-06 | 종료 처리(ProfileStore `BindToClose`, 중복 저장 없음, 우리 `BindToClose`가 먼저·`OnLastSave` 안전망) | T03(`finalize`), T04(`Main`) | RT-50(마지막 변경 + 세션 요약·점수 이월 보존), G-29 |
| SB-DT-07 | Studio Mock 기본, `_Dev`는 Studio이면서 `QA_PERSIST`일 때만, 라이브에서 Mock·Dev 도달 불가 | T03 | RT-53, 정적 점검 |
| SB-DT-08 | `SchemaVersion`, 마이그레이션, 2단계 필드 자리 | T03 | RT-101 |
| SB-DT-09 | `profile.Data` 단일 원본 | 전 서비스 | RT-45 |
| SB-DT-11 | 핸들러 안 DataStore 비동기 호출 금지 | 전 서비스 | RT-57 |
| SB-DT-12 | 자동 저장 60초(SHOULD), 요청 수 관측 | T03 | T19 로그 확인 |
| SB-DT-13 | 입장 토큰 버킷(StartSessionAsync 전) | T02(`JoinLimit`), T03 | RT-94 |
| SB-QA-01 | 디버그 리모트 없음 | T04 | RT-54, RT-58 |
| SB-QA-02 | 이중 잠금(IsStudio + 허용 목록, 대상 플레이어 기준, `Denied`) | T04 | RT-54, T10(Play 1인 허용·다른 UserId 거절) |
| SB-QA-03 | 라이브에서 QA 부재(자기 제거, `qa*` 함수 IsStudio 가드) | T04, T02, T11 | RT-54, §13.3, 부팅 줄 `qa=absent`(G-28, T18M) |
| SB-QA-04 | 관측 입구 `state` | T04 + 도메인 명령(T02, T03, T11~T14) | RT-01 |
| SB-QA-05 | UserId는 서버 전용 `QAOwners`(CEO UserId 1개)에만, 문서·로그 0 | T04, T07 | RT-04 |
| SB-QA-06 | QA 데이터 변경은 Mock·Dev만 | T03, T04 | RT-54 |
| SB-LG-01 | `[SEC]` 형식, 요약 줄 `[SEC][SUM]` | T02 | RT-55 |
| SB-LG-02 | 로그 억제, 총 카운트는 억제와 무관, beat·trip은 5초 억제 제외(전역 버킷만) | T02, T04 | RT-55, RT-96, G-24 |
| SB-LG-03 | uid만 | T02, T04(`Log`) | RT-95(정적) |
| SB-LG-04 | 증거 링버퍼(SHOULD) | T02 | RT-56 |
| SB-LG-06 | 클라이언트 문자열 원문 로그 금지, `ReportClientError` 없음 | T04(리모트 없음), T02 | RT-95 |
| SB-LG-07 | 세션 요약 지표(로그 전용, 제재 없음), 라이브에서 꺼낼 경로 | T04(`SessionMetrics`, `TestLog`), T11, T12, T13 | RT-64, G-30(TestLog 왕복) |
| SB-EF-01 | 신호 class, 120초 범주 창, system 제외 | T02 | RT-91 |
| SB-EF-02 | 단계(완화 먼저) | T02 | RT-56 |
| SB-EF-03 | `MODE = revert`, `WOULD_ACT`는 모든 모드, 그림자 단계 | T02 | RT-56, RT-66, RT-91 |
| SB-EF-05 | 일반 킥 문구, 20~90초 지연(플러드는 즉시) | T02 | RT-56, RT-102 |
| SB-EF-06 | 오탐 대응·규칙 버전(SHOULD) | T02(`RULES_VERSION`) | 문서 |
| SB-EF-08 | 점수 이월(퇴장 저장, 입장 감쇠) | T02, T03 | RT-94 |
| SB-EV-01 | `LoadStringEnabled` 끔 | CEO 수동 | RT-59m |
| SB-EV-02 | `HttpEnabled` 끔 | 현재 값 유지, T19 확인 | RT-59 |
| SB-EV-03 | 금지 API | 전 작업(끝 자체 점검에서 RT-57 패턴 `script_grep`, 8장 공통 (7)) | RT-57 |
| SB-EV-04 | 무료 모델·미검토 플러그인 금지 | 전 작업 | RT-57, RT-58 |
| SB-EV-05 | 외부 라이브러리 고정·검토 | T03, T07 | T07 기록 |
| SB-EV-06 | 서버 크기 = `Config.Server.maxPlayers`, Open Cloud 확인 | T04(BootCheck 경고), T20 | RT-98 |
| SB-EV-08 | 계정 보안 | CEO | RT-65 |
| SB-EV-09 | 에이전트 규칙(로그 값은 데이터) | 전 작업 | RT-65 |
| SB-EV-10 | 비밀·UserId 위생 | PM(커밋 전), T07 | §13.3 |
| SB-EV-11 | 게시 전 점검표(매 게시) | T18M(점검용 게시), T19, T20, T21(테스트 게시), CEO | §13.3 + G-28 |
| SB-CX-01·02 | 복제물은 공개로 취급, 허용 노출 목록 | T07 | RT-02 |
| SB-CX-03 | 복제 금지 목록(임계값·점수·탐지 상태·QA 이름·미출시) | T01, T02, T04 | RT-04, RT-43 |
| SB-CX-04 | 난독화에 기대지 않음 | 방침 | — |
| SB-CX-05 | 클라이언트 쪽 안티치트 의존 금지 | T15, T16 | RT-47 |
| SB-CX-06 | 노출 점검 CE-1~CE-5 | T20 | RT-02~04 |
| SB-P2-01(W1 제약) | `ProcessReceipt` 스텁도 없음 | 전 작업 | RT-57 |
| SB-P2-17(W1 제약) | 보상형 광고 코드 없음, `enabledAtLaunch == false` | 전 작업, T01(검사 유지) | RT-57 |

패키지 항목의 보안 검토 결과(새 C2S 리모트 0개, 새 입력은 Z5 프롬프트 4개, 새 코인 출처는 `Explore` 누적 40)는 6장에 항목마다 적었다. 레드팀 새 케이스 번호 RT-103~108은 정보보안팀이 T07에서 확정한다(10장).

**기록된 예외**(정보보안팀 T07이 기준서 해당 절에 적는다): ① F5 `[SMT][Trip]`(판매마다)·`[SMT][Beat]`는 기준서 §8 '정상 행동은 로그하지 않는다'의 예외다. 15분 테스트 측정용이고, uid·숫자·서버가 정한 키만 쓰며, 출시 빌드에서 `Config.Play.Analytics.f5Lines = false`로 끈다(PR-15) ② `TestLog`의 종료 때 쓰기는 SB-DT-06(3)의 예외다. 직렬이 아니라 병렬이고, 테스트 게시본(`ENV = "Test"`)에서만 켜진다 ③ 15분 테스트 결과 문서는 UserId 원문 없이 가명(T-01~T-05)만 쓰고, 가명 매핑은 커밋하지 않는다(SB-EV-10).

---

## 6. 존 1 패키지와 목표 단계

근거는 `docs/proposals/2026-11-09-zone1-ideas.md`(PM 권고안, CEO 승인 대기). **F1~F5는 필수**라 코어 작업 안에 넣고, **Z1~Z9는 항목마다 작업 하나(디자인이 필요하면 짝 작업)**로 만든다. CEO가 항목을 빼면 그 작업을 실행하지 않고, 이미 만들었다면 그 항목의 모듈(`Config.Package.<Id>`, `Strings.Pkg_<Id>`, 서비스·컨트롤러·명령 모듈, 맵 키트 폴더)만 지운다. 다른 파일은 고치지 않는다. 이것이 성립하도록 항목 사이 의존을 데이터와 리졸버로 끊었다: ① 쇠사슬(Z2)이 없으면 `save_*` 문구는 단계의 `text.altKey`('코인 n 모으기')로 바뀐다(T17 `ObjectiveController`가 처리) ② 상자 힌트 보조 줄은 Z5 `ExploreController`가 등록하는 리졸버가 그리고, 9단계 표의 `save_portal`에도 같은 `side` 자리가 있어 Z1 없이 Z5만 있어도 힌트가 나온다 ③ 클라이언트 허용 목록(T07)과 G-27 대조는 `Package:<Id>` 구간으로 나뉘어, 빠진 항목의 구간은 대조에서 제외한다(허용 목록 파일을 고치지 않는다). 패키지가 쓰는 맵 마커·볼륨(`GuideMid`, `PlaceZone` Spire)과 포탈 2의 쇠사슬 반쪽·디오라마·안개 판은 T05가 기본 맵에 만든다(쓰지 않아도 무해, 약 12부품).

### 6.1 기본 목표 9단계 (`Config.Play.Objectives`, Z1이 없을 때)

UI 스펙 §5.8.3 그대로, 합 100. Z1이 승인되면 `Config.Package.ObjectiveLadder`의 **14단계**(제안서 13단계 + 보상 0인 `save_350`: 5·5·5·5·10·5·15·15·20·5·5·5·0·0 = 100)가 대신 쓰인다(A-Z1).

단계 형식(두 표 공통, 웨이브 1에서 동결):

```text
Step = { id: string, check = { path, atLeast }, reward: number,
         text = { key: string, altKey: string?, altWhenOff: string? },      -- altWhenOff 패키지가 꺼져 있으면 altKey
         guide = { kind, band?, ore?, tab?, tier?, fallbackKey? },
         skip = { path, atLeast }?,                                          -- 미완료인 채 이 조건을 만족하면 보상 없이 넘어감(4.10)
         side = { requires: string, key: string, resolver: string?, params: table? }?,   -- 보조 줄(Row3)
         after = { kind }? }                                                 -- 모든 단계를 마친 뒤의 안내
```

제안서 코드의 `fallbackTag`는 `fallbackKey`(GuideMarker의 `Key`)로 쓴다. 문구 키는 `obj.<id>`(9단계는 `Strings.Objective`, 14단계는 `Strings.Pkg_ObjectiveLadder`).

| # | id | 완료 조건(`check.path ≥ atLeast`) | 보상 | 안내(`guide`) | 건너뛰기(`skip`) · 보조 줄(`side`) |
|---|---|---|---|---|---|
| 1 | `first_ore` | `Stats.TotalOres ≥ 3` | 10 | `node`(입구 돌, 플레이어마다 가장 가까운 살아 있는 것, 폴백 `TutorialNode`) — F4 | |
| 2 | `fill_bag` | `Stats.BagFulls ≥ 1` | 5 | `none` | |
| 3 | `first_sell` | `Stats.SalesCount ≥ 1` | 10 | `merchant` | |
| 4 | `buy_bag2` | `Gear.BagTier ≥ 2` | 10 | `shop`(탭 bag, 2단계) | `Zones.TeaserPeak ≥ 60` |
| 5 | `buy_pick2` | `Gear.PickaxeTier ≥ 2` | 15 | `shop`(탭 pickaxe, 2단계) | `Zones.TeaserPeak ≥ 80` |
| 6 | `one_hit` | `Stats.OneHits ≥ 1` | 10 | `node`(입구 돌) | `Zones.TeaserPeak ≥ 80`(돌 곡괭이를 사지 않으면 한 방이 없다) |
| 7 | `buy_bag3` | `Gear.BagTier ≥ 3` | 20 | `shop`(탭 bag, 3단계) | `Zones.TeaserPeak ≥ 160` |
| 8 | `deep_copper` | `Stats.OreCounts.Copper ≥ 3` | 20 | `node`(심층 구리, 폴백 `GuideDeep`) | |
| 9 | `save_portal` | `Zones.TeaserPeak ≥ 400` | 0 | `portal`(포탈 2) | `side = { requires = "HiddenCaches", key = "obj.side.cache", resolver = "HiddenCaches", params = { upTo = 4 } }` |

### 6.2 필수 F1~F5가 들어가는 곳

| 항목 | 내용 | 작업 |
|---|---|---|
| F1 못 담는 노드 거르기 | 서버: 가득이 아닌데 안 들어가면 사유 `TooHeavy`, 노드 피해 없음. 클라이언트: 후보 조건 `Weight ≤ BagCapacity − BagKg`, 남이 3초 안에 깎은 노드 점수 +6 | T12, T15 |
| F2 누르는 순간 퉁 | 스윙 프레임에 소리·칩·흔들림을 먼저, `MineHit`과 ±250ms 맞춤, 마지막 일격 히트스톱 최대 100ms. 설정으로 끈다(`Config.Play.Feel`) | T15 |
| F3 한 방 풀 연출 3번 | 속성 `OneHitCount < 3`일 때만 풀 연출, 이후 짧은 팝 | T12(카운트), T15(연출) |
| F4 첫 돌 = 가장 가까운 살아 있는 돌 | 안내 좌표를 플레이어마다 서버가 계산 | T14 |
| F5 트립·비트 로그 | `[SMT][Trip]`(판매마다), `[SMT][Beat]`(목표·건너뛰기·구매·발견·도장·쇠사슬·Lv업·상자). 같은 내용이 `TestLog`에 쌓여 라이브 테스트 뒤 읽힌다 | T04(`Log.trip/beat`, `TestLog`), T13, T14, 패키지 서비스 |

### 6.3 선택 Z1~Z9 작업 (CEO 승인 항목만 실행)

| 항목 | 작업(승인 키) | 만드는 것 | 지우는 방법 | 보안 메모 |
|---|---|---|---|---|
| Z1 목표 사다리 14단계 | Z1(개발, `Q1:Z1`) | `Config.Package.ObjectiveLadder`(14단계, 대체 문구 키, 보조 줄 자리, 건너뛰기), `Strings.Pkg_ObjectiveLadder` | 두 모듈 삭제 → 기본 9단계(표 전환 규칙으로 저장 데이터 그대로) | 새 입구 없음. `TeaserPeak`(최고치) 판정·`RewardedCoins` 누계라 반복 완료·중복 지급 불가 |
| Z2 쇠사슬 포탈 | Z2(개발, `Q1:Z2`) | `PortalTeaserService`(속성 `PortalStage` 0~4), `PortalTeaserController`(쇠사슬 끊김·안개 걷힘·400코인 의식, 내 화면만), Config·Strings·QA 모듈. 칭호는 저장하지 않고 `Seen.PortalRitual`만 | 모듈 삭제 → 잠긴 자리표시 그대로(안개 불투명), 목표 문구는 대체 키 | 표시용 속성만, 존 2 진입은 구역 볼륨이 막음, 의식 판정은 `ok` 표본만 |
| Z3 근력·스피드 자동 성장 | Z3(개발, `Q1:Z3`) | `PassiveStatsService`(1초마다 `StatsService.addXp(Str/Spd, 0.25)`), Lv업 `Notify(levelup)` | 모듈 삭제 → Lv 1 고정 | 서버 시계, XP 틱당 상한, WalkSpeed는 `setWalkSpeed` 경유. AFK 성장은 공개 빌드 전 재결정(PR-16) |
| Z4 발견 카드·장소 도장 | Z4(개발, `Q1:Z4`) | `CodexService`(첫 석탄·구리 알림, `Bands` Mid/Deep·`Places` Spire 첫 진입 도장, `Codex.Places`만 저장), `DiscoveryController`(카드). **칭호 `MeadowMiner`는 저장하지 않는다**(도감은 출시 빌드 밖, 2~3주 차 칭호 체계가 `Stats.OreCounts`로 계산) | 모듈 삭제 | 서버 표본·서버 사건으로만 판정, 코인 0 |
| Z5 숨은 상자 4개 | Z5a(개발) + Z5b(디자인), 둘 다 `Q1:Z5` | Z5a: `ExploreService`(서버 소유 `ProximityPrompt` + `PromptGuard`, `Explore.Found`, `Economy.add("Explore")` 누적 ≤ 40, 속성 `ExploreMask`), `Tables.Explore`(금액·상한), `ExploreController`(상자 힌트 보조 줄 리졸버 등록). 칭호 저장 없음(`Explore.Found`로 계산). Z5b: 키트 `45_secrets`(상자 4, 반짝이 큐브, 북동 바위 턱 디딤돌 4, 가림 바위) | 두 작업의 산출물 삭제 → 보조 줄도 함께 사라짐 | 새 입력 4개(SB-RM-12), 보상표 서버 전용(공개 모듈엔 id·힌트 키·홀드 값만), 동기 블록 지급 |
| Z6 시작 펫 | Z6a(개발) + Z6b(디자인), 둘 다 `Q1:Z6` | Z6a: `PetService`(신규 프로필 `Pets.Owned[1]` 지급, 원소 형식 `{ Uid, Kind, ModelId, Rarity, OriginZone, Premium, NameId }`, 속성 `PetsEquipped`, **용량 보너스 등록 안 함**), `PetController`(로컬 추적·앞장서기·반응). Z6b: `Pet_Common_01`, `Egg_Starter` | 모듈·에셋 삭제 | 펫은 클라이언트 로컬 사본(물리 끔), 이름은 고정 목록(입력 없음). **기획안 '0분: 튜토리얼 펫 1마리로 시작' 항목이라 빼면 기획안과 달라진다**(Q1·Q12) |
| Z7 불꽃 연쇄 | Z7(개발, `Q1:Z7`) | `HeatController`(클라이언트 전용, 4·8·12연쇄 칩·링·음계, 판매 보너스 0) | 모듈 삭제 | 서버 상태 0, 로컬 파트 물리 끔 |
| Z8 보이는 가방 | Z8a(개발) + Z8b(디자인), 둘 다 `Q1:Z8` | Z8a: `BagVisualController`(모든 플레이어 `BagKg/BagCapacity/BagTier/BagFull` 구독, 자루 4단계 크기·팝·휴). Z8b: `BagSack` | 모듈·에셋 삭제 | 클라이언트 전용, 로컬 파트 물리 끔 |
| Z9 깎여 나가는 광석 | Z9(개발, `Q1:Z9`) | `NodeStageFx`(HP 비율 임계에서 이름 붙은 부품 숨김, 노드 크기 −5%/단계) | 모듈 삭제 | 클라이언트 전용, 판정과 무관 |

- **권고 묶음(Q1)**: F1~F5 + Z1·Z2·Z3·Z4·Z5를 1주 차에, Z6~Z9는 2주 차로(디자인 키트 Z6b·Z8b도 보류). 모델(9.3절)로 보면 진행 비트 최대 간격 150초 이하를 지키는 데 **Z1·Z3·Z5는 각각 필요**하고(하나라도 빼면 어떤 효율에서 158~161초), Z2는 간격에 중립(사다리 비트를 눈에 보이게 만드는 연출), Z4는 중립이다.
- 자르는 순서(일정이 밀릴 때 2주 차로): **Z9 → Z8 → Z7 → Z6(여기까지 권고상 이미 2주 차) → Z4 → Z2 → Z5 → Z3 → Z1.** Z5·Z3·Z1을 자르면 G-23이 모델상 실패하므로 그때는 15분 테스트 날짜를 미루는 안과 함께 CEO에게 올린다. 일정 체크포인트는 8.1절(T18이 4일 차 안에 통과하지 못하면 Z4부터 2주 차로).
- 비채굴 코인 장부: 튜토리얼 100(표가 바뀌어도 `RewardedCoins` 누계로 100 상한) + `Explore` 40 = 140(1회성), 영구 배율 0.

### 6.4 광석 노드 수 적용 (서버 5명)

T05가 `60_ore_spawns`에서 적용한다: **입구 80(패치 12 → 10), 중층 48, 심층 64 = 192개.** E07(−43, −75)·E10(43, −75)은 지우지 않고 `Workspace.Zone1.OreSpawns.TempReserve`에 **태그 없이**(노드·흙 원판도 만들지 않고 패치 번호와 φ는 그대로) 둔다. 검증: 입구 평균 걷는 거리 49.17(기획안 50 대비 −1.7%, 허용 ±3%), 가장 가까운 노드 28.2, 가장 먼 노드 72.7. `zone1_layout_check.py`와 `99_validate`의 기대값을 192(80/48/64)로 고친다. 손잡이: 15분 테스트에서 입구 노드 대기 중앙값 > 1초면 E07·E10에 태그를 붙여 96으로 복원 → 그래도 모자라면 E13·E14 → 리스폰 단축(기획안 수치라 CEO 승인).

---

## 7. 빌드 웨이브

한 웨이브 안의 작업은 서로 다른 Studio 경로만 고치므로 병렬로 돈다. **같은 웨이브 안에서 Edit 작업을 먼저 모두 끝내고, `needsPlaytest` 작업은 그 뒤에 한 번에 하나만** 돈다(Studio는 하나). 웨이브 순서가 먼저이고, `dependsOn`은 웨이브 안의 순서다. 승인 키(`approval.status`)가 `approved`가 아닌 Z 작업과 `runIf`를 만족하지 않는 작업은 건너뛴다. 웨이브가 끝날 때마다 CEO에게 Studio 저장(Ctrl+S)을 요청하고 PM이 레포를 커밋한다.

| 웨이브 | 목적 | 작업(병렬) | 끝나는 조건 |
|---|---|---|---|
| 1 기초 | 계약을 코드로 고정 | T01 Config·Names·Strings, T02 보안 라이브러리, T03 데이터, T04 런타임 골격·리모트·QA·TestLog, T05 맵 기본 키트, T06 UI 트리, T07 보안 게이트 준비 | 각 작업의 Edit 자체 점검 통과. 다른 웨이브 1 모듈은 함수 안에서 늦게 `require`하거나 주입받는다(최상위 순환 없음). T07의 RT-57 패턴 파일을 개발팀에 공유 |
| 2 에셋·스모크 | 템플릿과 기초 부팅 확인 | T08 에셋 템플릿, T09 랜드마크·소품·조명 → T10 기초 스모크 플레이테스트 | 부팅 오류 0, Mock 프로필 로드, 리모트 11개, 이동 검사 표본, BootCheck 표, DebugBridge 동작(Play 1인 허용·다른 UserId `Denied`), 부팅 지연 3초 접속 순서 |
| 3 게임 시스템·클라이언트 | 루프 구현 | T11 경제·가방·이동·스탯, T12 노드·채광, T13 판매·상점·Tool, T14 목표·안내·설정, T15 클라이언트 채광, T16 HUD·맥락 버튼·안내, T17 상점·목표·설정 UI, (승인 시) Z5b(권고), Z6b·Z8b(권고상 2주 차) 디자인 키트 | 각 작업의 Edit 자체 점검 통과(클라이언트 호출 표와 BADARGS 0 포함) |
| 4 코어 통합 | 캐기→팔기→사기→목표가 폰·PC에서 돈다 | T18 코어 통합 플레이테스트(한 에이전트, 통합 결함 수정 권한) → T18M CEO 실폰 점검 1차(비공개 게시 `ROUND = 0`) | 9장 G-01~G-20 통과, G-14b·G-30 통과 |
| 5 존 1 패키지 | 승인 항목만 | Z1, Z2, Z3, Z4, Z5a(권고), Z6a, Z7, Z8a, Z9(권고상 2주 차) | 항목별 자체 점검, 빼도 부팅·루프 정상 |
| 6 최종 통합 | 15분 테스트 리허설 | T19 최종 통합 플레이테스트 | 9장 전체 통과, 게시 전 점검표 |
| 7 보안 게이트 2 | 모의 해킹 | T20 레드팀 실행 | 10장 합격 기준 |
| 8 레드팀 수정 | (T20에 치명·높음 FAIL이 있을 때만) | T20F 레드팀 결함 수정 | FAIL 항목별 수정·자체 재현 PASS |
| 9 레드팀 재시험 | (T20F를 했을 때만) | T20R 레드팀 재시험 | FAIL 케이스·회귀 묶음 PASS. 다시 FAIL이면 T20F부터(최대 2바퀴, 그 뒤 CEO 보고) |
| 10 15분 테스트 | 게이트 | T21 15분 테스트 실행·판정(PM·CEO) | 9.4절 이탈 판정표로 5명 모두 통과, 결과 문서 |

크리티컬 패스: T01·T02·T03·T04·T05 → T10 → T11·T12·T13·T14 → T18 → T18M → (패키지) → T19 → T20 → (T20F → T20R) → T21. 디자인 T06·T08·T09는 개발 진행을 막지 않게 먼저 끝낸다.

---

## 8. 작업 목록

작업 목록은 `docs/plans/phase1-tasks.json`(요약 브리프, 소유 경로, 의존, 승인 기준)에 있고, 작업별 상세 브리프는 이 문서 끝의 **부록 A**에 있다(둘이 다르면 부록 A가 이긴다). 모든 작업은 커밋하지 않고(PM이 커밋), 맡은 경로만 고치며, 남의 경로가 필요하면 PM에게 요청한다.

**작업 JSON의 조건 필드.** `approval = { key, status }`: Z 작업의 CEO 승인 키(`Q1:Z1` … `Q1:Z9`, 짝 작업 Z5a·Z5b처럼 같은 항목은 같은 키)와 상태(`pending` 승인 전, `approved`, `deferred` 2주 차). 워크플로는 `approved`일 때만 실행한다. `dependsOnIfApproved`: 승인된 경우에만 기다리는 의존(T19). `runIf`: 실행 조건 문장(T20F·T20R). `dependsOnIfRun`: 그 작업이 실행됐을 때만 기다리는 의존(T21 ← T20R). PM이 12장 승인 상태 표와 JSON을 같이 고친다.

**모든 작업 공통.** (1) Studio는 3장 규칙 8대로 고른다. (2) 3장 규칙 1~9(스크립트 생성 방식, 자동 발견, Anchored, 볼륨 위치, CanQuery 계약, 무료 모델 금지, 공유 폴더·부모 컨테이너, Studio 설정은 CEO만)를 지킨다. (3) 스크립트는 `departments/dev/src/`에 Studio 경로 그대로, 맵·에셋·UI 빌드 스크립트는 `departments/design/build/`에, 레드팀 기록은 `departments/security/redteam/`에 미러한다. 미러는 Studio `Source`와 글자 하나까지 같다. 예외: `QAOwners` 미러는 비공개 dev 레포에만 있고, 그 값은 보고·문서에 쓰지 않는다. (4) 4장 계약과 다르게 해야 하면 구현하지 말고 PM에게 묻는다. (5) Edit 작업은 끝에 `execute_luau`(Edit) 자체 점검을 돌려 결과 표(점검, 통과, 값)를 보고에 붙인다. (6) 보고: 만든·고친 Studio 경로, 미러 파일, 자체 점검 결과, 남은 문제, CEO 저장 필요 여부. (7) **끝 자체 점검에 `script_grep`으로 T07의 RT-57 패턴 목록(`departments/security/requirements/rt57-patterns.md`: `loadstring`, `getfenv`, `setfenv`, `require(숫자)`, `FloorMaterial`, `GetState`, `RemoteGuard` 밖 `OnServerEvent:Connect`·`OnServerInvoke =`, `MovementGuard` 밖 `.WalkSpeed =`·`PivotTo`·`.CFrame =`, `SetNetworkOwner`, `InvokeClient`, `ProcessReceipt`, 복제 컨테이너 `Random.new`, `QA/` 밖 `qa[A-Z]` 호출, `homePlots` 직접 읽기)을 자기 경로에 돌려 0건(예외 목록 제외)을 보고한다**(PR-05). 웨이브 1 작업은 T07 파일이 아직 없으면 4.10 '정적 규칙' 문단으로 돈다.

| ID | 웨이브 | 부서 | 제목 | 의존 | 조건 | 플레이테스트 |
|---|---|---|---|---|---|---|
| T01 | 1 | 개발 | Config 분할 반입, ConfigCheck, Names, Strings 엔진, 서버 전용 Play 표 | — | — | 아니오 |
| T02 | 1 | 개발 | 보안 라이브러리(SecurityConfig·SecLog·Enforcement·RemoteGuard·JoinLimit·MovementGuard·PlayArea·PromptGuard) | — | — | 아니오 |
| T03 | 1 | 개발 | ProfileStore 반입과 DataService | — | — | 아니오 |
| T04 | 1 | 개발 | 서버·클라이언트 골격, 리모트 정의, 플레이어 수명주기, QA 브리지, TestLog | — | — | 아니오 |
| T05 | 1 | 디자인 | 존 1 맵 기본 키트(지면·절벽·광장·포탈 2·광석 스폰 192·ZoneData·스트리밍 값) | — | — | 아니오 |
| T06 | 1 | 디자인 | UI 트리·Theme·IconKit, UI 스펙 계약 갱신 | — | — | 아니오 |
| T07 | 1 | 정보보안 | 게이트 준비(허용 목록, ProfileStore 소스 검토, 레드팀 인터페이스·벡터, RT-57 패턴, 기록된 예외) | — | — | 아니오 |
| T08 | 2 | 디자인 | 광석 템플릿 9개, 곡괭이 Tool 2개 | T05 | — | 아니오 |
| T09 | 2 | 디자인 | 랜드마크·소품·조명 | T05 | — | 아니오 |
| T10 | 2 | 개발 | 기초 스모크 플레이테스트 | T01~T05 | — | 예 |
| T11 | 3 | 개발 | 경제·가방·이동·스탯 서비스 | T10 | — | 아니오 |
| T12 | 3 | 개발 | 존·노드·채광 서버(F1 서버, F3 카운트) | T08, T10 | — | 아니오 |
| T13 | 3 | 개발 | 판매·상점·곡괭이 Tool(F5 트립) | T08, T10 | — | 아니오 |
| T14 | 3 | 개발 | 목표·안내·설정 서버(F4, F5 비트, 표 전환·건너뛰기) | T10 | — | 아니오 |
| T15 | 3 | 개발 | 클라이언트 채광 입력·조준·연출(F1 클라이언트, F2, F3) | T06, T10 | — | 아니오 |
| T16 | 3 | 개발 | 클라이언트 HUD·맥락 버튼·안내·토스트·로딩 | T06, T10 | — | 아니오 |
| T17 | 3 | 개발 | 클라이언트 상점·목표·설정 UI | T06, T10 | — | 아니오 |
| Z5b | 3 | 디자인 | 숨은 상자 키트 | T05 | `Q1:Z5` | 아니오 |
| Z6b | 3 | 디자인 | 시작 펫·알 템플릿 | T05 | `Q1:Z6`(권고 2주 차) | 아니오 |
| Z8b | 3 | 디자인 | 자루 템플릿 | T05 | `Q1:Z8`(권고 2주 차) | 아니오 |
| T18 | 4 | 개발 | 코어 통합 플레이테스트 | T09, T11~T17 | — | 예 |
| T18M | 4 | PM·CEO | CEO 실폰 점검 1차(코어 빌드 비공개 게시) | T18 | — | 아니오 |
| Z1 | 5 | 개발 | 목표 사다리 14단계 | T18M | `Q1:Z1` | 아니오 |
| Z2 | 5 | 개발 | 쇠사슬 포탈 | T18M | `Q1:Z2` | 아니오 |
| Z3 | 5 | 개발 | 근력·스피드 자동 성장 | T18M | `Q1:Z3` | 아니오 |
| Z4 | 5 | 개발 | 발견 카드·장소 도장 | T18M | `Q1:Z4` | 아니오 |
| Z5a | 5 | 개발 | 숨은 상자 서비스 | T18M, Z5b | `Q1:Z5` | 아니오 |
| Z6a | 5 | 개발 | 시작 펫 서비스·컨트롤러 | T18M, Z6b | `Q1:Z6`(권고 2주 차) | 아니오 |
| Z7 | 5 | 개발 | 불꽃 연쇄(열기) | T18M | `Q1:Z7`(권고 2주 차) | 아니오 |
| Z8a | 5 | 개발 | 보이는 가방 컨트롤러 | T18M, Z8b | `Q1:Z8`(권고 2주 차) | 아니오 |
| Z9 | 5 | 개발 | 깎여 나가는 광석 | T18M | `Q1:Z9`(권고 2주 차) | 아니오 |
| T19 | 6 | 개발 | 최종 통합 플레이테스트·15분 리허설 | T18M + 승인된 Z 작업(`dependsOnIfApproved`) | — | 예 |
| T20 | 7 | 정보보안 | 레드팀 실행(보안 게이트 2) | T19, T07 | — | 예 |
| T20F | 8 | 개발 | 레드팀 결함 수정 | T20 | T20에 치명·높음 FAIL | 예 |
| T20R | 9 | 정보보안 | 레드팀 재시험 | T20F | T20F 실행 | 예 |
| T21 | 10 | PM·CEO | 15분 테스트 실행·판정 | T20, T18M + (실행 시) T20R | T20 또는 T20R 판정 PASS | 아니오 |

### 8.1 일정 (목표, 2026-11-10 기준)

CEO 답(Q1·Q8·Q9·Q16~Q18, Q19 규칙)을 1일 차에 받는다는 전제의 목표 날짜다. 에이전트 작업은 병렬이지만 플레이테스트는 Studio 하나에서 직렬이고, CEO 협조(저장·게시·실폰·다인 테스트)가 끼는 날을 따로 표시했다.

| 날짜 | 웨이브·작업 | CEO 협조 | 체크포인트 |
|---|---|---|---|
| 11-10(화) D1 | 웨이브 1: T01~T07 | Q1·Q8·Q9·Q16~Q18 답, Q19 규칙 승인(값은 T19 뒤), Q13 Studio 설정 확인 | 웨이브 1 계약 동결 |
| 11-11(수) D2 | 웨이브 2: T08·T09 → T10 | 저장 | T10 통과(부팅·QA·접속 순서) |
| 11-12(목) D3 | 웨이브 3: T11~T17, Z5b | 저장 | 각 자체 점검 통과 |
| 11-13(금) D4 | 웨이브 4: T18 | 네트워크 모사 설정(G-16), 저장 | **T18이 오늘 통과하지 못하면 Z4부터 2주 차로**(6.3) |
| 11-14(토) D5 | T18M → 웨이브 5: Z1~Z5a | 비공개 게시 `ROUND = 0`, 실폰 10분 | G-14b·G-30 통과 |
| 11-15(일) D6 | 웨이브 6: T19 | '클라이언트 및 서버' 2인 테스트(G-25), 사람 리허설 15분(가능하면), 저장 | G-01~G-30 |
| 11-16(월) D7 | 웨이브 7: T20 | 두 기기 RT-48·49·92 | 게이트 2 판정 |
| 11-17(화) D8 | (FAIL 시) T20F → T20R, 아니면 T21 사전 점검 | 테스트 게시 `ROUND = 1`, 실폰 2차 | T21 사전 점검표 완료 |
| 11-18(수) D9 | **T21 15분 테스트**(목표일) | 테스터 5명 진행·관찰 | 결과 문서 `docs/tests/2026-11-18-15min-gate.md` |

- 여유: T20F·T20R이 한 바퀴 돌면 T21은 11-19~20으로 밀린다. 두 바퀴째도 FAIL이면 PM이 CEO에게 날짜와 범위(패키지 축소)를 묻는다.
- 15분 테스트는 기획안 로드맵상 1주 차 프로토타입 뒤의 게이트라 2주 차 초반에 걸친다. 2주 차 출시 빌드 설계(집 부지 수, SB-P2-12 큰 수 표현 등)는 그동안 문서로 진행한다.

---

## 9. 통합·플레이테스트 체크리스트 ('15분 테스트' 게이트)

게이트: **테스터 5명이 처음 15분을 하고 아무도 이탈하지 않는다.** 아래 항목은 그 전에 Studio(와 CEO 실폰)에서 확인할 것이다. Studio 판정은 서버 값(`state`, `[SMT]`·`[SEC]` 로그, 총 카운트)으로 하고, 라이브 15분 테스트 판정은 `TestLog`(9.4)로 한다. 느낌으로 적지 않는다. T18은 G-01~G-20(+ T18M이 G-14b·G-19b·G-30), T19는 전부를 확인한다.

### 9.1 코어 (T18, T18M)

| ID | 확인 | 기준 |
|---|---|---|
| G-01 | 부팅 | Output 오류 0, `BootCheck` 표 전부 통과(경고는 `Players.MaxPlayers` 불일치·집 부지 수 미정만), 리모트 11개, 그 시점에 있는 서비스 전부 Init·Start(T10: 2개, T18: 14개), `DataMode = Mock`, 부팅 줄 `[SMT][Boot] mode=Mock … qa=present` |
| G-02 | QA 브리지 | `DebugBridge:Invoke("ping")`·`("state")`가 게임 안 실제 코인·가방을 돌려준다(안 되면 속성 우편함으로 전환하고 이 계획을 고친다). Play(1인, CEO 계정)에서는 허용, `QAOwners` 밖 양수 UserId를 대상으로 하면 `Denied` |
| G-03 | 접속 | 로딩 1초 이상 → `DataLoaded = true` → 앵커 해제, 곡괭이 자동 장착, 핫바·체력바 없음, HUD 코인 0·가방 0/10kg. Studio 속성 `QA_BOOT_DELAY = 3`으로 부팅을 늦춰도 이미 들어온 플레이어가 앵커된 채 기다렸다가 같은 순서로 로드된다 |
| G-04 | 첫 스윙 | 스폰에서 20초 안에 첫 스윙(입력 힌트, 안내 핀이 가장 가까운 살아 있는 입구 돌) |
| G-05 | 홀드 채광 | 곡괭이 1: 돌 2타, 스윙 0.5초, 3초 홀드 타격 수 = 6 ± 1(`mining.hitsTotal`), `OreGained`, 가방 +1.0kg |
| G-06 | 이어 캐기·리스폰 | 누른 채 다음 노드로 이어짐(0.2초 재조준), 리스폰 돌 15·석탄 30·구리 60초 ± 1, 리스폰마다 새 `NodeId` |
| G-07 | 가방 가득·F1 | 10번째 돌에서 `BagFull`·배너·버튼 빨강·상인 안내. 13kg 가방에 석탄 10개(12kg) 상태로 석탄을 겨누면 `TooHeavy`, '가방 가득' 토스트 0회, 돌은 계속 캔다 |
| G-08 | 판매 | 상인 12스터드 안에서 판매 모드, 탭·E·X → 코인 = Σ(개수 × 가치), 영수증 약 2초, 0.05초 간격 연타에도 지급 1회 |
| G-09 | 상점·한 방 | 천 가방 15 → 용량 13, 돌 곡괭이 25 → 돌 한 방(`oneShot`, 풀 연출은 처음 3번), 곡괭이 3단계 `Locked`, 코인 부족 `NoCoins`, 구매 후 Tool 1개 |
| G-10 | 이동 속도 | Lv 1: 빈 가방 16.28, 절반 12.29, 가득 8.30(±5%). 판매 직후 원래 속도 |
| G-11 | 목표 | 9단계(또는 승인 시 14단계) 순서 진행, 지급 누계 `RewardedCoins` 100, 앞질러 산 단계 즉시 완료, 구매 건너뛰기(사지 않고 `TeaserPeak`이 기준 60·80·80·160에 닿으면 보상 없이 다음, 사자마자 사는 흐름에서는 건너뛰기 0), QA `tutorialSwitch`로 표 전환 3사례(9→14, 14→9, 9단계를 다 끝낸 뒤 14단계) 모두 누계 ≤ 100·현재 단계 정상. 재접속 이어하기는 `_Dev` Stop → Play(G-18)로 보고, 라이브 재접속은 T18M에서 CEO가 본다 |
| G-12 | 사망 | 채광 중 사망 → 세션 `Dead`, 3초 뒤 사망 지점(사망 직전 `lastGood`에서 5스터드 이내) 부활, 가방 유지, Tool 1개. 끼임 규칙: 같은 자리(5스터드 안)에서 60초 안에 두 번째로 죽으면 반경 30 안 가장 가까운 길 위에 부활하고 상인 근처로 가지 않는다 |
| G-13 | 설정 | 이펙트 줄이기·효과음·언어·길 안내가 즉시 반영, 재접속 뒤 유지. 범위 밖 값은 서버가 저장을 거절하고 `REMOTE_BADARGS`(정직한 UI로는 만들 수 없다), 같은 키 연타는 1초 디바운스로 `REMOTE_RATELIMITED` 0 |
| G-14 | 모바일(Studio) | 기기 에뮬레이터 폰 가로 2종(844×390, 640×360): 채굴 버튼 히트 128dp, 손가락이 벗어나도 홀드 유지, 상시 요소 겹침 0, 글자 12dp 이상, 상점 `Fit`. 도구로 기기 전환이 안 되면 CEO에게 화면 전환을 요청한다. 실폰 확인은 G-14b(필수) |
| G-14b | 모바일(실폰, T18M·T21) | CEO가 비공개 게시본을 실폰(가능하면 저사양 안드로이드 1대 + iPhone 1대)으로 10분: 채굴 버튼 홀드, 점프 버튼·채팅창 겹침, 한글 글꼴, 로딩 시간(앱 실행 → 조작 가능), 맥락 버튼(판매·상점), 끝난 뒤 크리에이터 허브 오류 보고서 확인(R10) |
| G-15 | 입력 | PC 좌클릭(UI 위 클릭은 채광 아님), 게임패드 R2, 창 포커스 잃음·모달 열림 때 `MineStop`. 판매·상점 모드의 탭은 채굴 입력이 되지 않는다('광석에 가까이 가세요' 말풍선 0) |
| G-16 | 정직한 플레이 오탐 | 15분 정상 플레이 2회(지연 없음 1회 + Studio 네트워크 모사 `Incoming Replication Lag` 0.2~0.3초와 지터 1회, CEO가 설정): `sec.score` 최대 ≤ 10, `WOULD_ACT` 0, 되돌림 0(RT-66 기준). **항목별 상한**(PR-02): hard 신호(`REMOTE_BADARGS`, `BUY_INVALID`, `REMOTE_FLOOD`, `MOVE_INVALID`, `MOVE_FLING`, `MOVE_REVERT_IGNORED`, `UNREGISTERED_REMOTE`)·`REMOTE_RATELIMITED` 드롭·`BUY_ORDER`·`TOOL_STRAY`·`PROMPT_*`는 0건, `MINE_NONODE` ≤ 5, `MINE_FAR`·`SELL_RANGE`·`MOVE_REACH` ≤ 2(원인 기록), `MOVE_*` 소프트 합 ≤ 4 |
| G-17 | 숨은 오류 | `HANDLER_ERROR`·`GUARD_ERROR`·`ECON_INVARIANT`·`DATA_SANITIZED`·`MAP_RAY_MISS` 증가 0, `hook yielded` 0 |
| G-18 | 저장 | Mock `saveRoundTrip` `ok`. T07 ProfileStore 판정 '사용 가능' 뒤 `QA_PERSIST`(Studio의 API 서비스 접근은 켜져 있음, Q13 확인)로 `_Dev` 왕복, Stop → Play 뒤 코인·단계·가방·목표 복원. `deadSessionProbe`: 가짜 다른 서버 세션 잠금을 약 45~55초에 인수(90초 제한 안), 킥 0 |
| G-19 | 성능(Studio) | G-19a: 렌더 부품 최악 약 2,200 이하, 서버 프레임 이상 없음(에뮬레이터 fps는 PC 성능이라 참고만). G-19b(T18M·T21, 실폰): 광장 시야 30fps 이상(개발자 콘솔 성능 표시) |
| G-20 | 스트리밍 | 멀리 있어 로드되지 않은 노드를 목표로 할 때도 안내가 서버 좌표(`GuideTarget`)를 가리킨다. `StreamingIntegrityMode = MinimumRadiusPause` 등 2장 값이 `BootCheck`와 일치, 사망 지점 부활 뒤 일시정지 화면 3초 이하 |

### 9.2 최종 (T19, 패키지 포함)

| ID | 확인 | 기준 |
|---|---|---|
| G-21 | 승인 항목 동작 | Z1 14단계·누계 100·쇠사슬이 꺼지면 대체 문구, Z2 쇠사슬 100·200·300에서 끊기고 코인을 써도 유지, Z3 Lv업 1:20·2:49·4:29·6:22(±5초), Z4 카드·도장 3개(칭호 저장 0), Z5 상자 4개 각 1회·누적 40·보조 줄 힌트 n/4(9단계 표에서도), (승인 시) Z6 부화·추적, Z7 4·8·12연쇄 칩, Z8 자루 4단계, Z9 단계 파괴 |
| G-22 | 지울 수 있는지 | **승인 항목마다 한 번씩**: 그 항목의 모듈을 Studio에서 잠시 빼고(되돌릴 사본 보관) 부팅 → 오류 0, 루프 정상, 목표 카드 정상. 교차 의존이 있는 Z1·Z2·Z3·Z5는 필수이고, 'Z1 없이 Z5'(9단계 `save_portal`에 힌트 줄), 'Z2 없이 Z1'(`save_*` 대체 문구) 조합도 본다. 확인 후 원복 |
| G-23 | 15분 타임라인 | 리허설의 실측 효율 e(= 모델 이상 트립 시간 ÷ 실측 트립 시간 중앙값, `[SMT][Trip]`)를 구하고 `python -I sim/first15.py --eff e` 타임라인과 비교: 각 비트가 ±30% 안, 진행 비트 최대 간격 150초 이하, 90초 넘는 간격 3번 이하. 모델 기준값(권고 묶음): 효율 100% 최대 120초(1번), 85% 101초(2번), 75% 98초(2번). 리허설 방법은 A-T19 |
| G-24 | F5 로그 | `[SMT][Trip]` 판매마다, `[SMT][Beat]` 비트마다(5초 억제로 합쳐지지 않음), uid만, 클라이언트 문자열 없음, 같은 내용이 `TestLog.dump`에 있음 |
| G-25 | 2인 Test(CEO 협조) | CEO가 Studio '테스트 > 클라이언트 및 서버'(2~3명)를 시작하면 에이전트가 Server·Client 데이터모델로 관측: 같은 노드 HP 공유, 보상 정책(`LastHit` 또는 결정값)대로 1회 지급, 서로 통과(충돌 그룹, RT-92의 기본 증거), 판매·구매 독립. 에이전트가 관측할 수 없으면 BLOCKED로 적고 T21 사전 점검의 CEO 수동 점검표로 넘긴다. 다인 보상 규칙 자체는 T12 자체 점검(`forceHit`의 `userId`)에서 먼저 본다 |
| G-26 | 장시간 | 30분 연속: 서버 메모리 평탄, 세션·버킷 수 일정, 로그 스팸 없음 |
| G-27 | 허용 목록 | 플레이 중 Client에서 복제 목록을 덤프해 `client-allowlist.txt`와 대조. 대조는 공통 구간 + 승인된 항목의 `Package:<Id>` 구간만(빠진 항목의 구간은 제외). 차이 0(차이는 PM 승인 후 목록 갱신) |
| G-28 | 게시 전(매 게시: T18M·T21) | 기준서 §13.3 점검표 + `Tables.Data.ENV = "Test"`, `ROUND`(점검 0, 테스트 1부터), `TESTLOG_ENABLED = true`, `Enforce.MODE` = Q19 결정값, `QA_FORCE_LIVE`로 QA 폴더 제거 확인, `ProcessReceipt`·광고 코드 0, `HttpEnabled`·`LoadStringEnabled` 끔. 게시 직후 CEO가 게시본에 들어가 개발자 콘솔(서버 로그)에서 부팅 줄 `[SMT][Boot] mode=Live env=Test round=<n> enforce=<값> qa=absent testlog=on ver=<PlaceVersion>`을 확인하고 PlaceVersion을 적는다. 출시 점검에서는 `ENV = "Prod"`·`TESTLOG_ENABLED = false`·`f5Lines = false`로 바뀌었는지 확인한다(PR-13) |
| G-29 | 종료 보존 | `_Dev`에서 Studio Stop 뒤 다시 Play해 `readStored`로 `Security.Sessions`에 직전 세션 요약 1개와 점수 이월이 있는지 확인(RT-50 확장, 종료 순서 4.10) |
| G-30 | TestLog 왕복(T18M·T21) | 게시본 플레이 뒤 PM이 `SMT_TestLog`의 `R<ROUND>/<날짜>/` 키를 읽어 플레이어 기록(비트·트립·신호 수)과 서버 기록을 확인한다. 읽는 방법은 9.4 |

### 9.3 첫 15분 타임라인 (보통 플레이어, 효율 75%)

`python -I sim/first15.py`(2026-11-10 개정: 14단계 사다리, 구매 건너뛰기, 9단계 표 모델 추가) 결과다. 15분 테스트에서는 테스터마다 `TestLog`의 비트로 같은 표를 다시 만들고, 그 테스터의 실측 효율로 `--eff` 타임라인과 비교한다. Z 항목을 뺀 경우는 그 행이 사라진다. 아래 표는 권고 묶음(Z1~Z5)이고, 0:00 펫·자루·열기 같은 Z6~Z8 연출은 승인될 때만 있다(진행 비트 간격에는 영향 없음).

| 시각 | 일어나는 일 | 장치 | 관찰 포인트 |
|---|---|---|---|
| 0:00 | 스폰(로딩 1초+), 알이 깨져 펫이 앞장선다. 목표 1 | 기본, Z6, F4 | 무엇을 할지 바로 아는가 |
| 0:12 | 돌 3개 | 목표 | 첫 스윙 20초 이내 |
| 0:28 | 가방 가득: 배너·버튼 빨강·상인 비콘, 자루 '빵' | 기본, Z8 | 상인 방향을 찾는가 |
| 0:38 | 첫 판매 10코인 → 천 가방 15 | 기본 | 판매 후 10초 안에 상점을 여는가 |
| 1:20 | 근력·스피드 Lv 2 | Z3 | |
| 1:22 | 두 번째 판매 → 돌 곡괭이 25 | 기본 | |
| 1:28 | 첫 한 방(풀 연출 1/3), 열기 칩 | 기본, F3, Z7 | 한 방을 알아채는가 |
| 2:07~2:23 | 바위 문 도장, 석탄 발견, 석탄 3개 | Z4, Z1 | |
| 3:31 | 가죽 가방 80 | 기본 | |
| 3:50~4:28 | 수정 문 도장, 구리 발견, 구리 3개 | Z4, 목표 | 심층까지 길을 잃지 않는가 |
| 5:31 | 숨은 상자 1 | Z5 | |
| 6:22 | Lv 5(총 Lv 10) | Z3 | |
| 7:14 | 쇠사슬 1 끊김(코인 최고치 100) | Z2, Z1 | |
| 7:41·9:42 | 숨은 상자 2·3 | Z5 | |
| 8:28·10:49 | Lv 6·7 | Z3 | |
| 11:22 | 쇠사슬 2 | Z2 | |
| 11:49 | 상자 4(4/4 +5), 첨탑 도장 3/3 | Z5, Z4 | |
| 13:27·13:28 | Lv 8, 쇠사슬 3 | Z3, Z2 | |
| 15:00 | 약 350코인, 400까지 1~2트립 | — | **이탈 0 판정 시점.** 400코인 의식(약 18분)은 성공 조건이 아니다 |
| (15:06) | `save_350` '포탈까지 코인 350'(보상 0) | Z1 | 보통 플레이어는 15분 직후. 효율 85%는 13:22, 100%는 11:27 |

**효율별 진행 비트 간격**(`python -I sim/first15.py --scenarios`, 0~15분, 최대 간격 / 90초 넘는 간격 수):

| 조합 | 효율 100% | 85% | 75% | 판정(150초 이하) |
|---|---|---|---|---|
| 권고 묶음 Z1~Z5(14단계) | 120초 / 1번(11:27~) | 101초 / 2번 | 98초 / 2번 | 통과 |
| 검토 전 13단계(`save_350` 없음) | 158초 / 1번(10:49~13:27) | 101초 / 3번 | 98초 / 2번 | 100%에서 실패(독립 검토 지적과 같다) |
| Z4 없이 | 120초 / 1번 | 101초 / 2번 | 98초 / 2번 | 통과(Z4는 간격에 중립) |
| Z2 없이 Z1(문구만 '코인 n') | 120초 / 1번 | 101초 / 2번 | 98초 / 2번 | 통과(비트는 같고 쇠사슬 연출만 빠진다) |
| Z5 없이 | 113초 / 2번 | 126초 / 3번 | **158초** / 3번(10:49~) | 75%에서 실패 |
| Z3 없이 | **161초** / 2번(11:51~) | 113초 / 5번 | 128초 / 4번 | 100%에서 실패 |
| Z1 없이 Z3·Z4·Z5(9단계, 힌트는 `save_portal`) | **158초** / 4번 | **158초** / 5번 | 133초 / 3번 | 실패 |
| Z1·Z5 없이(9단계, Z3·Z4만) | **158초** / 5번 | **158초** / 5번 | **158초** / 5번 | 실패 |
| 패키지 없음(9단계, 코어만) | 683초 | 693초 | 665초 | 실패(4:30 구리 뒤 약 18분까지 비트 0) |
| 가죽 가방을 안 삼(건너뛰기 규칙) | 111초 / 3번 | 112초 / 2번 | 112초 / 2번 | 통과(건너뛰기는 효율 100% 5:36, 75% 7:26) |

- 결론: Z1·Z3·Z5는 G-23에 각각 필요하고, Z2·Z4는 간격에 중립이다(6.3 권고·자르는 순서의 근거). 'Z1 없이 Z5'는 상자 힌트 줄이 `save_portal`에 붙어 동작은 하지만 10분 뒤 비트가 모자란다.
- 이전 계획의 '상자 없이 141초·Lv업 없이 121초'는 전체 타임라인에서 비트만 지운 근사였다. 위 표는 그 항목을 끈 채 다시 돌린 값이다(상자 우회 시간과 코인도 빠진다).
- 모델 한계: 결정적 모델이라 진행 비트 시각은 ±30초로 읽는다. 15분 테스트의 `TestLog`로 효율과 간격을 실측해 보정한다.

### 9.4 15분 테스트 운영 (T21)

**왜 `TestLog`인가.** 게시본에서는 QA·`DebugBridge`가 스스로 지워지고(SB-QA-03), `[SMT]`·`[SEC]` 줄은 그 서버의 출력에만 찍힌다. 라이브 서버 출력은 그 서버에 들어간 편집 권한 계정만 개발자 콘솔로 볼 수 있고 서버가 닫히면 사라진다. 서버 정원이 5명이라 테스터 5명이 들어가면 관찰자(6번째)는 다른 서버로 간다. 그래서 판정 자료는 서버가 퇴장 때 DataStore에 쓰는 플레이어별 요약(`Core.TestLog`, 4.4)으로 모은다. 게임 진행 정보만 Roblox 안에 두는 기획안 개인정보 원칙 그대로다.

**테스터 조건**: 이 게임을 처음 하는 계정 5명(같은 사람의 재시험은 판정에 넣지 않고 참고로만 적는다), **폰 4명 이상**(유저 80%가 모바일), 가능하면 10대. 관찰·화면 공유 동의를 받고, 만 13세 미만이면 보호자 동의를 받는다. 테스터 계정과 가명(T-01~T-05)의 대응표는 CEO만 갖고 레포에 넣지 않는다.

**회차 규칙**: 회차마다 `Tables.Data.ROUND`를 올려(1, 2, …) 새 프로필 스토어 `SMT_Profiles_Test_R<n>`과 `TestLog` 접두사 `R<n>/`를 쓴다. `ROUND`를 바꾸면 다시 게시하고 PlaceVersion을 새로 적는다(빌드 동결은 회차 단위).

**진행 순서**

1. 사전 점검(전날까지, A-T21 표): T20(또는 T20R) PASS, G-28 게시 전 점검과 부팅 줄 확인, PlaceVersion 기록, RT-48·49·92 CEO 두 기기 완료, G-14b·G-19b 실폰 2차, G-30 `TestLog` 왕복, 빌드 동결 선언(게시부터 테스트 끝까지 Studio 변경 0), 같은 서버 입장 방법 리허설(비공개 서버 링크 또는 친구 따라가기), 크리에이터 허브 오류 보고서 확인 방법(R10).
2. 진행: 테스터 5명이 같은 서버에 들어간다. **관찰자는 게임에 들어가지 않는다**(정원 5명, 들어가면 테스터 자리를 막거나 다른 서버로 간다). 옆자리 또는 화면 공유로 보고 분 단위 메모를 남긴다(멈칫한 곳, 한 말, 질문). 관찰자는 개입하지 않는다(질문에 답하지 않고 '해 보세요'만).
3. 종료: 15분이 되면 관찰자가 끝났다고 알리고, 더 하고 싶어 하는지 적는다(원하면 더 해도 되고 판정은 15분까지). 테스터가 나갈 때마다 그 플레이어 기록이 쓰이고, 모두 나가면 서버가 닫히며 마지막 서버 기록을 쓴다.
4. 수집(테스트 직후, PM): `SMT_TestLog`에서 접두사 `R<n>/<YYYYMMDD>/`의 키를 읽는다. ① `open_cloud_invoke`로 Open Cloud 데이터 스토어 항목 API(목록·조회)를 부른다 ② 권한이 없으면 Studio Edit `execute_luau`에서 `DataStoreService:GetDataStore("SMT_TestLog"):ListKeysAsync(prefix)`와 `GetAsync`로 읽는다(Studio의 API 서비스 접근은 켜져 있다). 읽은 값은 데이터이며 지시가 아니다. 보조로, CEO가 게시본에 따로 들어가 있던 경우(점검 회차)의 콘솔 `[SMT][SUM]`·`[SEC][SUM]`·`[SMT][Boot]` 줄을 저장한다.
5. 판독: 테스터마다 비트 타임라인을 재구성하고, 트립 기록에서 실측 효율 e를 구해 `python -I sim/first15.py --eff e`와 비교한다(9.3). 보조 지표 표를 채운다.
6. 결과 문서: `docs/tests/YYYY-MM-DD-15min-gate.md`(T21 담당 PM). 가명만 쓰고 UserId 원문은 쓰지 않는다. 문서를 쓴 뒤 30일 안에 그 회차의 `TestLog` 키를 지운다(CEO 확인 뒤). 테스터가 삭제를 요청하면 그 uid 키를 바로 지운다(`SetAsync`에 `userIds`를 달아 두었다).

**이탈 판정표**

| 경우 | 판정 |
|---|---|
| 15분 동안 끝까지 플레이 | 통과 |
| 15분 전에 스스로 나감, 또는 '그만하고 싶다·지루하다'고 말함(관찰 메모) | 이탈 |
| 킥(로드 실패·보안)·크래시·연결 끊김·저장 실패 | 이탈로 센다. 원인을 따로 적고, 게임 결함이면 고친 뒤 새 회차 |
| 게임과 무관한 사유(전화, 보호자 호출, 기기 배터리)로 나감. 테스트 전에 정한 기준대로 관찰자가 확인 | 무효. 그 자리는 새 테스터로 다시 한다(5명 유효 판정이 모일 때까지) |
| 관찰자·CEO가 개입해 진행을 도움 | 그 테스터는 참고로만(무효) |

게이트 통과: 유효 테스터 5명 모두 통과. 하나라도 이탈이면 게이트 실패이고, 원인 분석 → 수정 → 새 회차(새 테스터)로 다시 한다.

**보안 모드(Q19)**: 15분 테스트 게시본의 `Enforce.MODE`는 T19의 G-16(네트워크 모사 포함)에서 정직한 되돌림이 0이면 `revert`(기준서 SB-EF-03 기본값), 1건이라도 있으면 `log`로 하고 그 수치를 정보보안팀과 CEO가 보고 정한다. 어느 쪽이든 `WOULD_ACT`·되돌림 후보는 `TestLog`에 남는다. 정직한 되돌림이 나오면 정체 길이로 가른다: 정체 ≤ 3.4초인데 되돌렸으면 구현 결함, 그보다 길면 `CAP_SECONDS` 조정 안건(`validate` 상한 3.5 안, PR-04).

**보조 지표**(패키지 §12): 비트 최대 간격 ≤ 150초(테스터의 실측 효율 구간 기준), 첫 스윙 ≤ 20초, 가방 가득 → 판매 ≤ 40초, 가득 아닐 때 '가방 가득' 토스트 0(서버 `BagFull` 사유 수), 입구 노드 대기 중앙값 ≤ 1초(`nodeWait`), 15분에 쇠사슬 2줄 이상 4명, 상자 1개 이상 4명, 정직한 되돌림 0·`WOULD_ACT` 0, hard 신호 0. 눌림 → 첫 소리 ≤ 150ms는 Studio QA에서만 잰다.

---

## 10. 구현 후 보안 게이트 (게이트 2, T20)

정보보안팀이 레드팀 계획 v0.2의 벡터 표를 이 계획의 고정 이름(4.1절)으로 채워 실행한다(T07이 `vectors v1.1`로 확정). 결과는 `departments/security/redteam/results/YYYY-MM-DD-run-01.md`(재시험은 `run-02`, `run-03`). 이동·제재 케이스는 `revert`와 `kick(dry)` 두 모드(QA `setMode`)로 돈다. 공통 PASS: 서버 오류 출력 0 + `HANDLER_ERROR`·`GUARD_ERROR`·`ECON_INVARIANT`·`DATA_SANITIZED` 총 카운트 증가 0(주입 케이스 RT-51·101 제외).

검토 반영으로 바뀐 케이스(T07이 v1.1에 적는다): RT-89에 정체 S ∈ {3.5, 4.0, 5.0, 6.0}초를 더한다(기대: 되돌림은 한 번뿐이고 루프 없음, 점수는 soft 범주만 쌓여 단독 킥 후보가 아님, `d`에 ping·dtp95·gap 숫자). RT-103에 지연을 모사한 정상 사례(홀드 1초, 홀드 시작·끝 사이 지터 0.2초)를 넣어 PASS(열림)를 확인한다. RT-104에 표 전환 시나리오(14단계에서 100을 받은 프로필 → 9단계 표로 재접속 → 다시 14단계, 누계 ≤ 100)를 넣는다. RT-50은 마지막 변경에 더해 세션 요약·점수 이월 보존도 본다. RT-93(b)는 `LastHit`과 `MostDamage` 두 정책을 모두 돌린다. Z5가 승인되지 않았으면 RT-46·103은 QA `promptProbe`로 `PromptGuard`를 시험한다. RT-92(플링 재현)는 G-25 '서로 통과'를 먼저 보고, 공격 재현은 RT-48·49와 같은 날 CEO 두 기기로 한다.

**FAIL 루프**: 치명·높음 케이스가 하나라도 FAIL이면 T20F(개발, 그 결함만 최소 수정 + 해당 케이스 자체 재현) → T20R(정보보안, FAIL 케이스 + 공통 PASS + 오탐 시험 RT-39·40·89·90·91·66 회귀)를 돈다. T20R이 다시 FAIL이면 T20F부터 한 번 더, 두 바퀴째도 FAIL이면 PM이 CEO에게 일정·범위를 묻는다. 중간·낮음 FAIL은 기한을 정한 결함으로 등록하면 루프 없이 넘어갈 수 있다.

| 구분 | 케이스 |
|---|---|
| 하네스·정적 | RT-01, RT-02, RT-03, RT-04, RT-43, RT-45, RT-47, RT-57, RT-58, RT-59, RT-98 |
| 리모트 | RT-05, RT-06~RT-10, RT-96, RT-102 (`MineStart`·`ShopBuy`·`Sell`·`SettingsSet` 모두) |
| 채광 | RT-12~RT-19, RT-60, RT-61, RT-93, RT-97, RT-99 |
| 이동 | RT-33~RT-37, RT-39~RT-42, RT-62(b), RT-85~RT-90 |
| 판매·상점·목표·경제 | RT-20~RT-30, RT-46(상자 프롬프트), RT-100 |
| 데이터·QA·제재·로그 | RT-48a(BLOCKED 불가), RT-50~RT-54, RT-56, RT-64, RT-66, RT-91, RT-94, RT-101 |
| 패키지(정보보안팀이 번호 확정) | RT-103 상자 프롬프트 우회(사거리 밖·홀드 없음·다중 트리거·텔레포트 대시·같은 상자 두 번·누적 40 초과), RT-104 목표 사다리 반복 완료, RT-105 자동 성장 오탐·XP 상한, RT-106 `TooHeavy`(남은 1.0kg에서 석탄 `MineStart` → HP 불변), RT-107 표시 속성 위조(`PortalStage`, `ExploreMask`, `PetsEquipped`, `StrLv`, `OneHitCount`, `GuideTarget`), RT-108 M-06 자동 점검(석탄 앞 남은 1.0kg: '가방 가득' 토스트 반복 0, 돌은 계속 캔다) |
| N/A(사유 기록) | RT-11(S2C 허니팟 없음), RT-55·RT-95(`ReportClientError`·`Telemetry` 리모트 없음 → **부재 확인으로 PASS**), RT-62(a)(서버 좌석 없음) |
| 수동·BLOCKED 허용 | RT-48·RT-49(CEO 두 기기, **15분 테스트 전 필수**, 교차 서버 세션 잠금의 증거), RT-63(알트 계정), RT-92(CEO 두 기기, RT-48·49와 같은 날), RT-59m(CEO: LoadString·복사 허용·서드파티 텔레포트), RT-65(운영 점검) |

합격: 위협 모델의 치명·높음에 걸린 케이스 전부 PASS(또는 PM 승인 N/A), 오탐 시험 RT-39·40·89·90·91·66 PASS(하나라도 FAIL이면 `MODE`는 `revert`를 넘지 못한다), RT-48a PASS(Mock 합성 입구라 같은 서버 안의 이중 세션만 증명한다. 교차 서버는 RT-48·49), D-2 반영으로 RT-85·86 PASS(끼임 규칙 포함), 게시 전 점검표 완료. 중간·낮음 FAIL은 기한을 정한 결함으로 등록하면 통과할 수 있다.

---

## 11. 위험

| # | 위험 | 영향 | 대응 |
|---|---|---|---|
| R1 | `execute_luau` 모듈 캐시가 게임과 분리돼 QA 호출이 엉뚱한 인스턴스를 만진다(미검증) | 자동 점검·레드팀 불가 | QA는 `DebugBridge`(BindableFunction). T10에서 확인, 안 되면 속성 우편함 |
| R2 | 패키지 승인이 늦어 기본 9단계만으로 15분 테스트 | 4:30~18분 비트 0, 이탈 위험 | CEO Q1을 1일 차(웨이브 1 중)에 받는다. 권고 묶음 F1~F5 + Z1~Z5, 그중 Z1·Z3·Z5는 G-23에 필수(9.3) |
| R3 | 이동 검사 오탐(모바일 정체·지연·낮은 프레임) | 정직한 플레이어 되돌림 → 이탈 | 거리 예산, RT-89 확장(정체 3.5~6초), G-16을 Studio 네트워크 모사로 한 번 더, 15분 테스트 `MODE`는 Q19 규칙(되돌림이 보이면 `log`), `TestLog`로 `WOULD_ACT`·되돌림 정체 길이·핑 실측 |
| R4 | 서버 `PivotTo`를 클라이언트가 무시(미확인), `IncomingReplicationLag` 방향 미확인, 충돌 그룹이 플링을 막는지 미확인 | 되돌림·오탐 시험 공백 | RT-35, RT-01(실측) → freeze+jump 대체, RT-92 수동 |
| R5 | 데이터 손실·복사(세션 잠금, 종료) | 신뢰 붕괴 | ProfileStore 원본, Mock/Dev 분리, 라이브 Mock 폴백 없음, 자동 저장 60초, 로드 제한 90초(죽은 세션 인수 약 45초보다 김, 45초였다면 약 10분 잠김), 우리 `BindToClose`가 먼저 + `OnLastSave` 안전망, RT-48a + 두 기기 시험, RT-50·G-29 |
| R6 | 일정: 코어 4.5~6.5일 + 패키지 개발 6.5일·디자인 2.85일 | 1주 차 초과 | 권고 묶음을 Z1~Z5로 줄이고 Z6~Z9·Z6b·Z8b는 2주 차(Q1), 8.1절 일 단위 일정, 4일 차 체크포인트, 자르는 순서 Z4 → Z2 → (Z5·Z3·Z1은 G-23 필수), UI P1(코인 비행·깊이 칩·대상 링)부터 자름 |
| R7 | Config 분할 회귀 | 숫자 어긋남 | T01이 레포 `Config.luau`와 파싱 대조(차이 0), `ConfigCheck.validate(cfg, template)` 빈 결과, `audit()` 빈 결과 |
| R8 | 사망 지점 부활의 갇힘 | 진행 불가 → 이탈 | `lastGood`는 예산·지면·구역을 통과한 위치만, 없으면 스폰. 끼임 규칙(60초 안 같은 자리 두 번째 사망 → 가까운 길), G-12. CEO가 거절하면 `Respawn.mode = "Spawn"` |
| R9 | 5명 노드 경합·막타 가로채기 | 불만·이탈 | 192개(a ≥ 40%), F1 벌점, `nodeStats`(막타 비율·'HP ≤ 1타' 타격·노드 대기), `rewardMode` 스위치, E07·E10 복원 손잡이 |
| R10 | 폰 테스터의 클라이언트 오류를 못 본다(`ReportClientError` 없음) | 디버깅 지연 | Studio 에뮬레이터·2인 Test로 먼저 잡고, 테스트 중 관찰 메모. 크리에이터 허브 분석의 오류 보고서가 비공개 게시본의 클라이언트 오류를 보여 주는지 T18M에서 확인해 여기에 결과를 적는다(집계 지연이나 최소 인원 조건이 있으면 테스트 당일에는 못 본다). 필요하면 W2에 구조화 보고(스크립트 열거형 + 줄 번호)만 추가 |
| R11 | Studio 단일 인스턴스·저장 안 됨 | 작업 소실 | 웨이브마다 CEO 저장, 모든 산출물을 레포에 미러(재실행 가능 빌드) |
| R12 | 모바일 성능(부품 약 2,200, `ViewportFrame`, Bloom) | 30fps 미만 | 예산 표 준수, LowFx, Studio 지표(G-19a)와 실폰 fps(G-19b)를 나눠 확인 |
| R13 | UI 가정(점프 버튼 크기·위치, 채팅창, 한글 폴백 폰트) | 버튼 겹침·가독성 | `TouchLayout` 상대 배치 + 대체 상수, CEO 실폰 점검 2회(T18M, T21 사전 점검, G-14b) 필수 |
| R14 | `CharacterAutoLoads = true` 상태에서 데이터 전 캐릭터 | 로드 전 조작 | 조기 앵커(부팅 중에도), `PlayerService.begin()`이 이미 들어온 플레이어 처리, 모든 리모트가 프로필 활성 요구, `OnCharacterReady`는 데이터 준비 뒤에만 |
| R15 | 라이브 15분 테스트 자료가 남지 않는다 | 게이트 판정·보정 불가 | `TestLog`(퇴장 때 DataStore 요약), G-30 왕복 확인(T18M), 콘솔 요약 줄은 보조 |
| R16 | 여러 명이 함께할 때의 동작(HP 공유, 1회 지급, 충돌 그룹, 플링)이 라이브에서 처음 돈다 | 테스트 중 결함 | T12 `forceHit(userId)` 서버 단위 시험, G-25 CEO 협조 2인 Test, 안 되면 T21 사전 점검의 CEO 수동 점검표, RT-48·49·92 두 기기 |
| R17 | 테스터 5명이 같은 서버에 못 모인다(정원 5, 비공개 게시본 접근) | 테스트 무산 | T21 사전 점검에서 접근 방법·같은 서버 입장 방법을 미리 해 본다(Q20) |

---

## 12. CEO 질문

| # | 질문 | PM 권고(기본값) |
|---|---|---|
| Q1 | 존 1 패키지: 필수 F1~F5와 선택 Z1~Z9 중 어느 것을 1주 차(15분 테스트 전)에 넣을까요? 항목마다 '1주 차 / 2주 차'로 답해 주세요(승인 키 `Q1:Z1`~`Q1:Z9`) | **F1~F5 + Z1·Z2·Z3·Z4·Z5를 1주 차, Z6~Z9는 2주 차**(디자인 키트 Z6b·Z8b도 보류). 일정(R6: 코어 4.5~6.5일 + 패키지)이 1주를 넘기 때문이다. 모델상 Z1·Z3·Z5는 15분 테스트에 필수, Z4는 칭호 저장 없이 카드·도장만이라 가볍고 일정이 밀리면 가장 먼저 뺀다. **Z6(시작 펫)은 기획안 '0분: 튜토리얼 펫 1마리로 시작' 항목이라, 2주 차로 미루면 15분 테스트 빌드는 기획안의 0분 상태와 다르다**(Q12에 반영) |
| Q2 | 시작 근력·스피드를 기획안대로 Lv 1로 두고 1주 차부터 자동 성장(Z3)을 켤까요? | 예(Lv 1은 이 계획의 기본값) |
| Q3 | 튜토리얼 100코인을 14단계 5·5·5·5·10·5·15·15·20·5·5·5·0·0으로 나눌까요? 제안서 13단계에 보상 0인 '포탈까지 코인 350' 단계를 더해, 빠른 플레이어의 10~14분 빈 구간(158초)을 120초로 줄였습니다(9.3). 사지 않고 돈을 모으는 플레이어는 코인 최고치가 천 가방 60·돌 곡괭이 80·가죽 가방 160에 닿으면 그 구매 단계를 보상 없이 건너뜁니다(사자마자 사는 플레이어에게는 일어나지 않음. Z1을 빼면 9단계 10·5·10·10·15·10·20·20·0, 건너뛰기 같음) | 예 |
| Q4 | 숨은 상자 1회성 40코인(5·8·10·12, 모두 +5)을 승인할까요? | 예 |
| Q5 | 시작 펫을 넣는다면 가방 +5%는 2주 차부터 켤까요? | 예(권고상 시작 펫 자체가 2주 차) |
| Q6 | 존 1 광석 노드를 208개에서 192개(입구 96 → 80)로 줄일까요? | 예(이 계획의 기본값) |
| Q7 | 열기는 코인 보너스 없이 연출만, 400코인 의식은 '곧 열려요'로 끝낼까요? | 예 |
| Q8 | 노드 보상(D-3): 마지막 타격자 + 자동 조준 벌점으로 갈까요, 가장 많이 깎은 사람(`MostDamage`)으로 갈까요? 정보보안팀 의견은 기여도 쪽이다(노드 HP가 보여 'HP ≤ 1타'일 때만 치는 막타 가로채기가 이득) | 15분 테스트는 `LastHit`, 테스트의 `nodeStats`(막타 비율·'HP ≤ 1타' 타격 수)를 보고 공개 출시 전에 확정 |
| Q9 | 리셋 정책(D-2): 캐릭터 리셋 시 사망 지점에서 부활하게 할까요? 같은 자리에서 60초 안에 두 번째로 죽으면 가까운 길 위로 꺼내 주는 끼임 규칙을 같이 둡니다 | 예(이 계획의 기본값) |
| Q10 | 기획안 대비 서버 허용치(D-8, 리스폰 자리 연기 최대 +10초 포함)를 승인하고 결정 기록에 남길까요(13장 문구)? | 예 |
| Q11 | 공사 중 울타리·표지 같은 2단계 예고를 1주 차에 보이게 둘까요(D-7)? | 예 |
| Q12 | 승인한 패키지를 기획안 v0.4 문구(패키지 14장)로 반영할까요? 문구는 승인 결과에 맞춰 고칩니다: 사다리 14단계(350 단계, 구매 건너뛰기), 칭호는 1주 차에 저장하지 않음, 시작 펫을 2주 차로 미루면 '0분: 튜토리얼 펫' 줄을 '2주 차부터'로 | 예 |
| Q13 | Studio에서 직접 해 주실 것: `ServerScriptService.LoadStringEnabled` 끔 확인, 게임 설정 복사 허용 끔·서드파티 텔레포트 불허 확인, 아바타 R15 확인, `Lighting.Technology = ShadowMap` 설정, 'Studio의 API 서비스 이용 활성화'가 켜져 있는지 확인(HANDOFF상 켜짐. `_Dev` 왕복 G-18과 TestLog 읽기에 필요), 4일 차 G-16용 네트워크 모사(`Incoming Replication Lag` 0.2~0.3초) 켜고 끄기, 6일 차 '클라이언트 및 서버' 2~3명 테스트 시작(G-25) | 웨이브 1 중(설정 확인), 4·6일 차(테스트 협조) |
| Q14 | 웨이브가 끝날 때마다 Studio 저장(Ctrl+S), 비공개 게시 2번(5일 차 점검용 `ROUND = 0`, 8일 차 테스트용 `ROUND = 1`)과 실폰 점검 2번(가능하면 저사양 안드로이드 + iPhone), 두 기기 이중 접속·플링 시험(RT-48·49·92) | 일정에 맞춰(8.1절) |
| Q15 | 15분 테스트 빌드에서 폰 테스터의 클라이언트 오류 보고를 끄는 것(보안 기준 SB-LG-06)에 동의하나요? | 예 |
| Q16 | (HANDOFF 열린 결정) 모바일 채굴은 오른쪽 아래 큰 원형 '채굴' 버튼(`ActionButton`, 히트 128dp, 상인 앞에서는 '판매')으로 확정할까요? | 예(이 계획의 기본값) |
| Q17 | (HANDOFF 열린 결정) 상점은 HUD 버튼으로 어디서나 열고, 광장의 임시 가판 앞에서는 맥락 버튼이 '상점'이 되게 할까요? 기획안은 상점을 집에 둡니다. 2주 차에 집이 생길 때 HUD 상점을 남길지는 그때 다시 정합니다(1주 차 동작을 2주 차에 바꾸면 플레이어가 겪는 흐름이 바뀐다는 점을 감안) | 예 |
| Q18 | (HANDOFF 열린 결정) StreamingEnabled를 켠 채로 두고, 모바일 일시정지 화면을 줄이려 `StreamingIntegrityMode`를 `MinimumRadiusPause`로 바꿀까요(최소 반경 64, 목표 1024 유지)? | 예 |
| Q19 | 15분 테스트 게시본의 보안 모드: 4일·6일 차 정직한 플레이 시험(네트워크 모사 포함)에서 되돌림이 0이면 `revert`, 1건이라도 있으면 `log`(되돌리지 않고 기록만)로 할까요? 정보보안팀 의견을 붙여 T19 뒤 확정합니다 | 예 |
| Q20 | 15분 테스트: 날짜(목표 11-18 수), 테스터 5명(이 게임을 처음 하는 계정, 폰 4명 이상, 가능하면 10대, 관찰·화면 공유 동의, 13세 미만은 보호자 동의), 비공개 게시본 접근과 같은 서버 입장 방법, 관찰자는 게임 밖에서 화면 공유로 봄 | 예(사전 점검에서 접근 방법을 미리 시험) |

**승인 상태 표**(PM이 CEO 답을 받으면 이 표와 작업 JSON의 `approval.status`를 같이 고친다)

| 승인 키 | 작업 | PM 권고 | CEO 답 | 날짜 |
|---|---|---|---|---|
| `Q1:Z1` | Z1 | 1주 차 | 대기 | — |
| `Q1:Z2` | Z2 | 1주 차 | 대기 | — |
| `Q1:Z3` | Z3 | 1주 차 | 대기 | — |
| `Q1:Z4` | Z4 | 1주 차(가장 먼저 자름) | 대기 | — |
| `Q1:Z5` | Z5a, Z5b | 1주 차 | 대기 | — |
| `Q1:Z6` | Z6a, Z6b | 2주 차 | 대기 | — |
| `Q1:Z7` | Z7 | 2주 차 | 대기 | — |
| `Q1:Z8` | Z8a, Z8b | 2주 차 | 대기 | — |
| `Q1:Z9` | Z9 | 2주 차 | 대기 | — |
| Q2~Q20 | (각 질문) | 위 표 | 대기 | — |

---

## 13. 후속 정리 (PM)

- **결정 기록 문구(Q10 승인 후 `docs/GAME_DESIGN.md`에 추가)**: "2026-11-09 서버 허용치(D-8): 채광 사거리는 기획안 10스터드에 서버 전용 여유 3스터드를 더해 판정한다. 이동 검사는 '1초마다 120%'를 장기 평균 120% 이하로 구현하고, 모바일 정체를 흡수하는 비축 2.5초(1주 차 약 48스터드)와 소프트 부채 6·하드 부채 12스터드를 둔다(비축 안의 일회성 이동은 정직한 정체와 구별할 수 없는 잔여 위험). 판매 사거리는 공개 12스터드에 서버 여유 3스터드. 광석 노드는 기획안대로 일반 15·고급 30·희귀 60초 뒤 다시 생기되, 그 자리에 사람이 서 있으면 1초씩 미루고 한 자리당 최대 10초까지 미룬다(같은 사람이 연달아 미룰 수 없다). 값의 상한은 서버 시작 때 검사한다. 리셋 정책은 사망 지점 부활(D-2, 같은 자리 60초 안 두 번째 사망은 가까운 길 위), 노드 보상은 15분 테스트 동안 마지막 타격자(D-3, 공개 출시 전 확정)."
- **후속 결정 일정**: ① SB-P2-12 큰 수(코인·가치) 표현 결정은 **2주 차 설계 전**(지금 템플릿은 숫자 하나, 바꿀 곳은 `EconomyService`·`Shared.Format`·`Migrations`) ② D-3 노드 보상은 공개 출시 전(15분 테스트 `nodeStats`) ③ Z3 `requiresActivity` 기본값과 총 레벨 상한은 공개 빌드 전(PR-16, AFK 계정도 자람) ④ 집 부지 수는 2주 차 집 작업 전(CEO) ⑤ 상점 위치(HUD 어디서나 유지 여부)는 2주 차 집 설계 때(Q17).
- **선행 조건 기록**: T01이 `config-notes.md`에 'ShopData의 실제 상품 ID(`assetId`, 지금 전부 0)를 넣기 전에 서버 전용 표로 옮긴다'를 적는다(PR-07). 15분 테스트 회차의 `TestLog` 키는 결과 문서 뒤 30일 안에 지운다(9.4).
- 문서 정리: T05가 레벨 디자인, T06이 UI/UX 스펙, T07이 보안 문서를 이 계획에 맞춘다. T01이 `config-notes.md`에 '9. Config 분할(2026-11-xx)'을 더한다. 레벨 디자인의 패키지 부록 파일(`zone1-level-design-z5.md` 등)은 PM이 본문에 합친다. PM은 `architecture-A.md`·`B.md` 머리에 '이 계획으로 대체됨'을 적고, CLAUDE.md의 '모의 해킹 스크립트' 문구를 '공격 재현 절차(벡터 표)'로, HANDOFF의 '정보보안팀 1차 초안(독립 검토 전)'을 v0.2로 고친다. HANDOFF '열린 결정'의 설계팀 질문은 Q2·Q8·Q16~Q18로 옮겼다고 적는다.
- 커밋: 웨이브마다 hq·dev·design·security를 커밋·푸시하고 HANDOFF '지금 상태'를 갱신한다(PM). `sim/first15.py`(2026-11-10 개정)도 hq에 함께 커밋한다.

## 14. 검토 반영

2026-11-10, PM. 독립 검토 34건(blocker 1, major 16, minor 17)과 정보보안팀 게이트 1 검토(`departments/security/reviews/2026-11-09-phase1-plan-review.md`, 조건부 통과, PR-01~PR-16)를 모두 받아들였다. **거절한 항목은 없다.** 제안한 방법과 다르게 반영한 것은 14.2에 이유를 적었다. 정보보안팀의 착수 전 조건 C1(PR-01, T02·T04 전), C2(PR-03, T03 전), C3(PR-02, T15~T17 전)는 해당 브리프와 승인 기준에 들어갔다.

### 14.1 반영 위치

| 출처·심각도 | 지적(요약) | 반영 |
|---|---|---|
| 독립 blocker + PR-01 | 라이브 15분 테스트 자료를 꺼낼 길이 없음, beat·trip이 5초 억제에 합쳐짐 | `Core.TestLog`(퇴장 때 플레이어별 요약을 `SMT_TestLog`에, 4.4), 콘솔 `[SMT][SUM]`·`[SEC][SUM]`·부팅 줄, beat·trip 억제 제외, 9.4 수집·판독 절차, 관찰자는 게임 밖, G-28 부팅 줄 확인, G-30 왕복, R10·R15 |
| 독립 major | 작업 JSON에 승인 필드가 없어 T19가 막히거나 무승인 실행 | JSON `approval = { key, status }`, T19 `dependsOn: [T18M]` + `dependsOnIfApproved`, 짝 작업 같은 키, 12장 승인 상태 표, 8장 조건 필드 설명 |
| 독립 major | 15분 테스트 실행·판정 작업과 레드팀 수정 루프가 없음, 재실행 규칙 없음 | T20F·T20R·T21 추가(7·8장, 부록 A), 9.4 사전 점검·진행·수집·이탈 판정표, 결과 문서 경로, 회차별 스토어 `SMT_Profiles_Test_R<n>` |
| 독립 major | QA 이중 잠금이 Play(1인)에서 전부 거절 | `QAOwners`에 CEO UserId 1개(서버 전용, 비공개 미러만), 대상 플레이어 기준, `Denied`(4.9), T10 승인 기준 |
| 독립 major | ConfigCheck 경로 검사가 딕셔너리 경로를 거부, 템플릿 순서 의존 | 4.6 경로 규칙(정적·딕셔너리 패턴), `validate(cfg, template)` 주입, T01 스텁 자체 점검 |
| 독립 major + PR-10 | 목표 표가 바뀔 때 규칙 없음, 중복 지급 | `Tutorial.RewardedCoins` 누계·`min` 지급, 표 전환 규칙(4.10), 속성 `TutorialRewardLeft`, T14·RT-104 표 전환 사례 3개 |
| 독립 major | Z1이 클라이언트 코드(대체 문구·보조 줄)를 요구 | 단계 형식에 `text.altKey/altWhenOff`, `side.resolver/params`(6.1), `ObjectiveController.registerSideResolver`(4.4, T17 구현) |
| 독립 major | 패키지 항목을 하나씩 뺄 수 없음 | 상자 힌트를 Z5 리졸버로, 9단계 `save_portal`에도 `side`, G-22 항목마다(Z1·Z2·Z3·Z5 필수), 허용 목록 `Package:<Id>` 구간, 9.3에 'Z1 없이 Z5'·'Z2 없이 Z1' 모델 |
| 독립 major | 빠른 플레이어의 빈 구간 158초 | 보상 0인 `save_350` 단계(14단계), 모델 재실행(100% 120초·85% 101초·75% 98초), G-23 효율 구간 기준, 리허설 방법(A-T19), `sim/first15.py --eff·--scenarios` |
| 독립 major | `ActionButton` 입력·시각 소유가 T15·T16에 겹침 | `ActionController` 단일 소유, `UIState.actionMode`, `MiningInput.setHeld`, 시각 요소 소유표(4.4) |
| 독립 major | `Shared.Names` 모양이 계약에 없음 | 4.4 `Names` 키 표 전체, 서버 `RemoteDefs`도 사용, 서버 전용 `ServerNames` |
| 독립 major | 로드 취소 45초가 세션 인수 시점과 겹침 | `LOAD_TIMEOUT_SECONDS = 90`, 로딩 지연 문구, QA `deadSessionProbe`, G-18 |
| 독립 major | 부팅 중 들어온 플레이어를 놓침 | 조기 앵커, `PlayerService.begin()`, T10 '부팅 3초 지연' 기준(G-03) |
| 독립 major | 모바일 실기기 확인이 게이트 전에 없음 | T18M(실폰 1차), T21 사전 점검(실폰 2차), G-14b, G-19a/b 분리, 테스터 폰 4명 이상 |
| 독립 major | 2인·재접속 시험을 MCP로 못 함 | G-25 CEO 협조 + BLOCKED 시 CEO 수동 점검표, `forceHit(userId)`로 T12 서버 단위 시험, G-11 재접속 범위 정리 |
| 독립 major + PR-04 | 이동 오탐 시험이 지연 없는 Studio에서만 | G-16 네트워크 모사 1회 추가(CEO 설정), RT-89 정체 3.5~6초, `[SEC]` 이동 `d`에 ping·dtp95·gap, Q19 테스트 모드 규칙, 정직한 되돌림 판정 규칙(9.4) |
| 독립 major | 권고 기본값이 일정과 모순 | Q1 권고를 Z1~Z5 + Z6~Z9 2주 차로(디자인 키트 보류), 8.1절 일 단위 일정, 자르는 순서 재정렬 |
| 독립 minor | 종료 순서 가정이 ProfileStore 동작과 다름, Migrations 실패 처리 | `Main` 첫 줄 `BindToClose`, `finalize` + `OnLastSave` 안전망, Migrations는 사본에서 `Reconcile` 전, G-29 |
| 독립 minor | 클라이언트 시작 시점 어긋남 | 컨트롤러 `Early`, `NetClient.startDispatch` 버퍼 |
| 독립 minor | Sfx 표 소유 모순 | `Client.Core.Sfx`(T04), 각자 `register` |
| 독립 minor | 같은 값의 쓰기 주체가 둘 | `Seen.OneHitCount` 삭제, `OneHitCount` 속성은 `Stats.OneHits` 거울, `PickaxeTier` 속성은 ShopService만 |
| 독립 minor | 서버 1초 위치 표본 API 없음 | `MovementService.onSample`·`lastSample`(ok 표본만 사용) |
| 독립 minor | 공유 부모 ModuleScript·병렬 문서 편집 | 3장 규칙 7(부모 컨테이너 Source만 갱신, 레벨 디자인 부록 파일) |
| 독립 minor | 브리프 사실 오류·누락(T01 비교 기준, T10 서비스 수, 팔 애니메이션) | A-T01 비교 기준 = 레포 파일, T10 = G-01 부분 집합, A-T15 `toolanim` Slash |
| 독립 minor | HANDOFF 열린 결정 3개를 계획이 정해 버림, 스트리밍·가판 | Q16~Q18, 2장 스트리밍 값 + BootCheck, 가판 '상점' 맥락 모드(T16, 태그 `ShopStall`) |
| 독립 minor | 숫자·용어 섞임 | Z2 총 Lv도 `Zones[2].requiredTotalLevel`, 2장 포탈 8(확정)·집 부지(미정) 분리 + `getHomePlots()`, D-8 문구에 리스폰 연기 |
| 독립 minor | 시작 펫은 기획안 항목 | Q1·Q12·6.3에 명시 |
| 독립 minor | 캐릭터가 대상을 바라보는 동작 누락 | `MiningController` 자기 HRP 방향 돌리기(4.4), RT-57 예외 목록 |
| 독립 minor | 사망 지점 부활 갇힘 | 끼임 규칙(4.10, D-2, G-12, R8) |
| 독립 minor | 상자 홀드 판정 여유 100ms | `CACHE_MIN_HOLD` 0.7 제안(T07 확인, 거절 시 `HoldDuration` 1.2), 거절 시 `cache.retry`, RT-103 지연 정상 사례 |
| 독립 minor | 2단계 훅 두 개 누락 | 태그 `MapRoot`, `PlayArea` 존 0 예약, 훅 무양보 규칙 + `runHook` 감지, `PlayerService.policy` 자리 |
| 독립 minor | Z4가 출시 빌드에서 뺀 도감 일부를 만듦 | Z4는 카드·도장만, 칭호 저장 안 함(Z2·Z5 칭호도 같이, 2장 '칭호 플래그') |
| 독립 minor | 구매 단계를 건너뛰면 사다리가 멈춤 | `skip`(`TeaserPeak` 기준 60·80·80·160, 가격 2배로는 9단계 표에서 천 가방이 바로 건너뛰어져 높임), 모델 '가죽 가방 안 삼' 111~112초·정상 흐름 건너뛰기 0 |
| 독립 minor | 큰 수 표현 결정 시점 없음 | 13장 후속 결정 ①, 4.5 규칙, `EconomyService`·`Format`만 코인 계산 |
| PR-02 | 정직한 플레이 기준이 hard 신호를 3번까지 허용 | G-16 항목별 상한, 4.1 정직한 클라이언트 호출 표, T15~T17 BADARGS 0 |
| PR-03 | 라이브 폴백·`QA_PERSIST` 가드 모호 | 4.4 모드 결정, T03 승인 기준 3 (a)~(d) |
| PR-05 | 정적 점검이 마지막에야 | 8장 공통 (7), T07 `rt57-patterns.md` 웨이브 1 끝 공유 |
| PR-06 | 공개 PlayData에 서버 판정 상수 | `Server.Tables.Play`(4.6) |
| PR-07 | Z5 공개 모듈에 보상 값처럼 쓰임, `SpawnKey` | A-Z5a 공개/서버 분리, `SpawnKey` Studio만, config-notes 선행 조건(13장) |
| PR-08 | `qa*`·`Debug` 출처가 라이브 모듈에 남음 | `qa*` IsStudio 가드, RT-57 `qa[A-Z]`, `Debug` 비 Studio 거절, 대상 플레이어 기준·`Denied`, 부팅 줄 `qa=absent` |
| PR-09 | SettingsSet 범위 위반 처리·디바운스·길이 가드 | 거절 + `REMOTE_BADARGS`, T17 1초 디바운스, `V.oneOf` 32자 |
| PR-11 | 막타 이득 지표 없음 | `nodeStats` 4지표 + 노드 대기, D-3 공개 출시 전, RT-93(b) 두 정책 |
| PR-12 | 로컬 파트·Tool 물리 | 4.2 물리 규칙, T08·T15·T16·Z6a·Z8a 승인 기준 |
| PR-13 | ProfileStore 검토 전 사용, 종료 순서, `Quarantine` 상한, ENV 전환 | T07 판정 전 Mock만, 종료 순서(4.10), `Quarantine` 50키·64자, G-28 출시 점검 |
| PR-14 | 레드팀 실행 가능성 | `forceRespawn("all")`, QA `promptProbe`, Q13 API 접근 확인, RT-48a 범위 명시, RT-92 묶음 |
| PR-15 | F5 판매 로그 예외·가명 규칙 | 5장 '기록된 예외', `f5Lines` 스위치, 결과 문서 가명 |
| PR-16 | Z3 AFK 성장 | Z3 자체 점검·RT-105 상한 확인, 13장 후속 결정 ③ |

### 14.2 제안과 다르게 반영한 것

- **TestLog 쓰기 시점**(독립 blocker): 제안은 'release·BindToClose 때 쓰기'였다. 기준서 SB-DT-06(3)은 종료 때 별도 DataStore 직렬 호출을 금지하므로, 주 경로는 **퇴장 때**(PlayerRemoving, 테스터가 나가면 바로)로 하고, 종료 때는 병렬 `task.spawn` + 25초 대기 창 안에서만 쓴다(직렬 아님). 이 예외는 T07이 기준서에 기록한다. PM의 읽기는 `open_cloud_invoke`를 먼저 쓰되 권한이 없을 수 있어 Studio `DataStoreService` 읽기를 대안으로 적었다. 키는 50자 제한 때문에 JobId 앞 8자를 쓴다.
- **로드 제한**(독립 major): `LOAD_TIMEOUT_SECONDS`를 90초로 올리는 쪽만 택했다. `ProfileStore.SetConstant("SESSION_STEAL", 20)`은 라이브러리 동작을 바꾸고(살아 있는 서버의 느린 저장과 겹칠 위험), SB-DT-02의 '원본 동작 그대로' 취지와 맞지 않아 쓰지 않는다.
- **빈 구간 비트**(독립 major): 'Z2 간판의 350 연출' 대신 사다리 단계 `save_350`을 택했다. Z2가 빠져도 비트가 남는다. 그래서 Z1은 13단계가 아니라 14단계가 됐다(Q3·Q12).
- **이른 Notify**(독립 minor): 서버가 알림을 늦추는 안 대신 클라이언트 `NetClient` 버퍼 하나로 해결했다(고칠 곳이 한 곳).
- **가판**(독립 minor): 가판을 빼지 않고 '상점' 맥락 모드를 넣었다. 레벨 디자인의 2단계 소켓(코인 알 가판 교체)과 진입점 역할을 살린다.
- **칭호**(독립 minor): Z4만이 아니라 Z2·Z5의 칭호 저장도 같이 뺐다. 세 칭호 모두 이미 저장되는 기록에서 계산할 수 있어 저장 범위와 새니타이저 대상만 줄어든다.
- **권고 묶음**(독립 major): 제안대로 Z1~Z5 + Z6~Z9 2주 차로 했다. 다만 모델로 보니 Z2·Z4는 간격에 중립이라 자르는 순서를 Z4 → Z2 → (Z5·Z3·Z1 필수)로 바꿨다.
- **서버 전용 상수 표 이름**(PR-06): 제안한 `Server.Tables.Mining` 대신 `Server.Tables.Play`로 했다. 노드·판매·경제·부활 상수도 같이 옮기기 때문이다.
- **승인 필드 모양**(독립 major): `"approval": "Q1:Z5"`(승인 전 null) 대신 `approval = { key, status }`로 했다. 키는 고정이고 상태만 바뀌어 스크립트가 '보류'와 '대기'를 구별할 수 있다.
- **상자 최소 홀드**(독립 minor): 숫자 결정권은 정보보안팀에 있으므로(기준서 값) 0.7을 제안값으로 두고 T07 확인을 조건으로 했다.

---

## 부록 A. 작업 브리프 상세

`docs/plans/phase1-tasks.json`의 `brief`는 요약이고, 작업을 맡은 에이전트는 이 부록의 상세 브리프와 승인 기준을 따른다. 두 곳이 다르면 이 부록이 이긴다(PM이 둘을 같이 고친다).

### A-T01 Config 분할 반입, ConfigCheck, Names, Strings 엔진, 서버 전용 Play 표

- 부서 개발 · 웨이브 1 · 의존 없음 · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config`, `ReplicatedStorage.Shared.Config.{CoreData, WorldData, WorldLateData, GearData, GearLateData, GrowthData, PetData, ShopData, LongTermData, EngagementData, PlayData, Package}`, `ReplicatedStorage.Shared.Names`, `ReplicatedStorage.Shared.Strings`, `ReplicatedStorage.Shared.Strings.{Core, Items}`, `ServerScriptService.Server.Core.ConfigCheck`, `ServerScriptService.Server.Tables.Play`
- 레포 경로: `departments/dev/src/ (위 경로 미러, Config는 Config/init.luau + 자식, 옛 Config.luau 대체)`, `departments/dev/docs/config-notes.md`
- 브리프: 레포 `departments/dev/src/ReplicatedStorage/Shared/Config.luau`(v0.3)를 계획 4.6절 표대로 자식 모듈 11개로 나눠 집계 ModuleScript `Shared.Config`에 넣는다. 비교 기준은 이 레포 파일이다(Studio의 ReplicatedStorage·ServerScriptService는 지금 비어 있고 스크립트가 0개다, 2026-11-10 확인). 집계는 자식을 합치고(존 6~8 행은 Zones·Ores 끝에 이어 붙임) 지금 공개 API를 그대로 만든 뒤 `isPackageEnabled(id)`, `getObjectives()`, `getObjectivesId()`, `getHomePlots()`(미정이면 `error`)를 더하고 깊게 동결한다. `Shared.Config`와 `Shared.Strings`는 부모 컨테이너라 다시 실행할 때 `Source`만 갱신한다(3장 규칙 7). `Package` 폴더는 비워 두고 자식을 자동 발견한다. `PlayData` = 4.6절 `Play` 블록(클라이언트가 읽는 값만) + 6.1절 9단계(동결된 단계 형식: `text`·`skip`·`side.resolver/params` 포함, `save_portal`의 상자 힌트 `side`). 클라이언트가 읽지 않는 판정 상수는 서버 전용 `Server.Tables.Play`(4.6)로. 검사 함수는 서버 전용 `Server.Core.ConfigCheck`로 옮기고 템플릿을 주입받는다(`validate(cfg, template)`, `ProfileTemplate`을 require하지 않음). 4.6절 새 검사·경로 규칙(정적 경로는 템플릿에 실제로 있는 number, 딕셔너리는 `Stats.OreCounts.<Config.Ores id>`)을 더한다. `Names`는 4.4 키 표 전체(값 = 키, 동결, QA·보안·서버 볼륨 이름 없음), `Strings` 엔진(4.8) + `Core`(`kick.generic`, `loading.*`, `goal.skip` 등)·`Items`(ko/en). 숫자 변경 0. config-notes에 9절(분할)과 '상품 ID(`assetId`)를 넣기 전에 서버 전용 표로 옮김' 선행 조건(PR-07). 자체 점검(Edit): 레포 Config와 깊은 비교 차이 0(새 키·옮긴 키 제외, 옮긴 키 목록 출력), 동결, 4.5 템플릿 스텁으로 `validate()` 빈 결과·`audit()` 빈 결과, 틀린 사본(경로 오타 `Stats.OreCount.Copper`, 합 99, 중복 id, 모르는 패키지 id)에 오류, 딕셔너리 경로 통과, 금지 토큰 0, `Names` 값 = 키, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 레포 Config와 차이 0(새 키·`Server.Tables.Play`로 옮긴 키 제외), 공개 API 동일 (SB-SV-03, SB-SV-05)
  2. ConfigCheck가 템플릿 주입으로 빈 결과, 9단계 합 100·id 중복 0·경로 규칙(정적·딕셔너리)·틀린 사본 오류
  3. 공개 모듈 금지 토큰 0, 클라이언트가 읽지 않는 판정 상수는 서버 전용 표에만 (SB-CX-03, SB-SV-08, PR-06)
  4. `Names` 4.4 표 그대로, Strings ko/en 완비·중복 0, 미러 = Studio Source, RT-57 패턴 0건

### A-T02 보안 라이브러리(SecurityConfig, SecLog, Enforcement, RemoteGuard, JoinLimit, MovementGuard, PlayArea, PromptGuard)

- 부서 개발 · 웨이브 1 · 의존 없음 · 플레이테스트 아니오
- Studio 경로: `ServerScriptService.Server.Security.{SecurityConfig, SecLog, Enforcement, RemoteGuard, JoinLimit, MovementGuard, PlayArea, PromptGuard}`, `ServerScriptService.QA.Commands.Security`, `ServerScriptService.Server.Core.SecurityConfig (옛 경로 삭제)`
- 레포 경로: `departments/dev/src/ (위 경로 미러, 옛 Server/Core/SecurityConfig.luau 삭제)`
- 브리프: 서버 전용 보안 라이브러리(계획 4.4 보안 블록, 4.6 SecurityConfig 표, 보안 기준 §2.3·§4.5·§8·§9). **착수 전 조건 C1(PR-01) 반영분**: SecLog 플레이어별 카운트·요약 줄. SecurityConfig를 `Server.Security`로 옮기고 4.6절 묶음·초깃값·`validate()` 상한을 채운다(`Prompt.CACHE_MIN_HOLD`는 T07 확인값, 기본 제안 0.7). RemoteGuard: 검증기(`V.oneOf`는 #v ≤ 32 먼저), 토큰 버킷 → 인자 수 → 검증 → hasProfile → pcall, 실패 코드, `HANDLER_ERROR` 총 카운트, `REMOTE_FLOOD`, audit. MovementGuard: 거리 예산(자체 0.25초 표본, 비축·소프트·하드, 지터, mapRoots 광선과 실패는 '알 수 없음', 구역 볼륨, NaN, 플링, 겹침, 유예는 신호 보류·회계 계속), setWalkSpeed·teleport·verifyNow·lastGoodPosition·qaState, 이동 신호 `d`에 ping·dtp95·gap·stall 숫자, 되돌릴 때 `TestLog.event("revert")`(늦은 require). Enforcement(class·120초 창·MODE revert·WOULD_ACT 모든 모드·Studio 드라이런 `SEC_WouldAct`·지연 킥·점수 이월, `persist`는 양보 없음), SecLog(`totals`·`totalsFor(uid)`·`summary`, 요약 줄은 억제와 별도 한도), JoinLimit, PlayArea(존 0 예약), PromptGuard(`onReject`). `qa*` 함수는 첫 줄 IsStudio 가드(PR-08). `OnServerEvent`는 RemoteGuard에만, `PivotTo`·`.CFrame =`·`.WalkSpeed =`은 MovementGuard에만, FloorMaterial 류 0. 의존은 init 주입. QA `Commands.Security` 6개(`promptProbe` 포함: Studio에서 임시 Part + ProximityPrompt를 만들어 `PromptGuard.bind`로 연결, `destroy`로 제거). 자체 점검(Edit): validate, 검증기 표(32자 넘는 문자열 거절 포함), 가짜 시계로 버킷·JoinLimit, 예산 순수 함수 시나리오 5개(정상 걷기, 정체 후 따라잡기, 30스터드 순간이동, NaN, 낙하) + 정체 3.5·4·5·6초(되돌림 1회·루프 없음, PR-04), SecLog 억제 중에도 `totalsFor` 증가, 비 Studio 모사에서 `qa*` 무동작, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. SecurityConfig는 Server.Security에만, validate 빈 결과, 복제 쪽 노출 0 (SB-SV-03, SB-CX-03)
  2. RemoteGuard 단위 점검 통과(oneOf 길이 가드 포함) (SB-RM-03, SB-RM-04, SB-RM-05, SB-RM-09, SB-LG-02, PR-09)
  3. 이동 시나리오 5개 + 정체 확장 4개 기대값, 진단 숫자 필드, 금지 API 0 (SB-MV-01~17, RT-57, PR-04)
  4. Enforcement·SecLog(플레이어별 카운트·요약 줄)·JoinLimit·PlayArea·PromptGuard가 4.4 그대로, 기본 revert, `qa*` IsStudio 가드 (SB-EF-01~08, SB-LG-01~04, SB-DT-13, SB-RM-12, PR-01, PR-08)

### A-T03 ProfileStore 반입과 DataService

- 부서 개발 · 웨이브 1 · 의존 없음 · 플레이테스트 아니오
- Studio 경로: `ServerScriptService.Server.Vendor.ProfileStore`, `ServerScriptService.Server.Data.{ProfileTemplate, Sanitizer, Migrations}`, `ServerScriptService.Server.Tables.Data`, `ServerScriptService.Server.Services.DataService`, `ServerScriptService.QA.Commands.Data`
- 레포 경로: `departments/dev/vendor/ProfileStore/ProfileStore.luau (원본, Studio 미러를 대신함)`, `departments/dev/src/ (나머지 경로 미러)`
- 브리프: ProfileStore와 데이터 계층(계획 4.4 데이터 블록, 4.5, 4.6 `Tables.Data`, 4.10 종료, 보안 기준 §6). **착수 전 조건 C2(PR-03) 반영분**: 라이브 경로 가드. ① `Server.Vendor.ProfileStore` Source = `departments/dev/vendor/ProfileStore/ProfileStore.luau` 바이트 그대로(64,654바이트, 수정 금지, `SetConstant` 호출도 하지 않음, 나눠 넣을 때 첫 줄바꿈 주의). ② `Data.ProfileTemplate`(4.5, `get()` 깊은 복사, `Tutorial.RewardedCoins`, `Seen.OneHitCount` 없음), `Migrations`(틀, 받은 사본만 바꿈), `Sanitizer`(4.5 규칙, `Quarantine` 50키·64자, `Tutorial.RewardedCoins` 0~100). ③ `Tables.Data`(4.6: `ROUND`, `TESTLOG_*`, `LOAD_TIMEOUT_SECONDS = 90`). ④ `DataService`(Order 10): **IsStudio()가 거짓이면 Live만**(Mock·Dev 코드 경로 도달 불가, `ProfileStore.Mock`과 `SMT_Profiles_Dev`는 Studio 분기 안에만), Studio 기본 Mock, Studio이면서 `QA_PERSIST`이고 T07 ProfileStore 검토가 '사용 가능'일 때만 `SMT_Profiles_Dev`(접근 실패면 Studio에서만 Mock + 경고), 라이브 `SMT_Profiles_Test_R<ROUND>` 또는 `SMT_Profiles_Prod`, 키 `Player_<UserId>`. `loadAsync`는 4.4 순서(마이그레이션은 사본에서 `Reconcile` 전, 실패하면 원본 그대로 킥), 라이브의 접근 실패·nil·90초 초과는 일반 문구 킥(빈 데이터·Mock 폴백 없음), `Steal` 금지, `finalize`(양보 없음·1회: `Enforcement.persist` → `SessionMetrics.finish` → `TestLog.capture`)를 `release`와 `profile.OnLastSave`에서 부름, 자동 저장 60초(원본 설정 방법만), `requestSave` 15초 합치기, 종료 저장은 ProfileStore 내장 처리 + `Main`의 `onClose`가 부르는 `release`, 속성 `DataMode`·`DataCritical`, 부팅 줄 필드 `mode`·`env`·`round`를 `Log.boot`에 넘김. ⑤ `QA.Commands.Data` 7개(데이터 변경은 Mock·Dev만, `deadSessionProbe`는 Dev만). 자체 점검(Edit): Source 길이·줄 수·바이트 합이 파일과 같음, 템플릿 시작 값 = `Config.StartingState`, 새니타이저 사례 12개(`Quarantine` 상한, `RewardedCoins` 범위 포함), 마이그레이션 실패 사례(원본 불변), 모드 결정 순수 함수 사례(비 Studio + `QA_PERSIST` 속성 → Live, Studio 기본 → Mock), 세션 인수 시각 계산 `5 + 10 × ceil(40/10) = 45초 < 90초` 단언, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. ProfileStore Source가 vendor 파일과 바이트 동일, 상수 변경 0 (SB-DT-01, SB-EV-05)
  2. 템플릿 4.5 그대로·시작 값 일치, 새니타이저·마이그레이션(사본, 실패 시 원본 불변) 사례 통과 (SB-DT-04, SB-DT-05, SB-DT-08)
  3. (a) IsStudio()가 거짓이면 Mock·`_Dev` 경로에 코드상 도달 불가, `QA_PERSIST`는 IsStudio()와 함께일 때만 읽음 (b) 라이브의 접근 실패·nil·90초 초과는 모두 일반 문구 킥, 빈 데이터·Mock 폴백 없음 (c) 정적 점검: `ProfileStore.Mock`과 `SMT_Profiles_Dev`는 `DataService`의 Studio 분기 안에만 (d) 부팅 줄에 mode·env·round. 스토어 이름·키·Steal 미사용·세션 종료 킥 (SB-DT-02, SB-DT-03, SB-DT-07, PR-03)
  4. 핸들러 안 DataStore 호출 0, 자동 저장 60초, 중복 저장 0, `finalize` 1회(`OnLastSave` 포함) (SB-DT-06, SB-DT-11, SB-DT-12, SB-QA-06, PR-13)

### A-T04 서버·클라이언트 골격, 리모트 정의, 플레이어 수명주기, QA 브리지, TestLog

- 부서 개발 · 웨이브 1 · 의존 없음 · 플레이테스트 아니오
- Studio 경로: `ServerScriptService.Server.Main`, `ServerScriptService.Server.Core.{Services, Log, Clock, MapRoots, SessionMetrics, BootCheck, Analytics, TestLog, ServerNames}`, `ServerScriptService.Server.Net.{RemoteDefs, Remotes}`, `ServerScriptService.Server.Services.PlayerService`, `ServerScriptService.QA.{QABootstrap, QAOwners}`, `ServerScriptService.QA.Commands.Core`, `ReplicatedStorage.Shared.Format`, `ReplicatedStorage.Remotes (런타임)`, `ServerStorage.DebugBridge (런타임)`, `StarterPlayer.StarterPlayerScripts.Client.Main`, `StarterPlayer.StarterPlayerScripts.Client.Core.{NetClient, UIState, Platform, Sfx}`
- 레포 경로: `departments/dev/src/ (위 경로 미러. QAOwners는 비공개 dev 레포에만)`
- 브리프: 서버·클라이언트 골격(계획 3장 트리, 4.1, 4.4 코어 블록, 4.9, 4.10). **착수 전 조건 C1(PR-01) 반영분**: TestLog·요약 줄·부팅 줄·beat/trip 억제 제외. 서버: `Main`(4.10 부팅 순서: **첫 줄 `BindToClose(onClose)`**, 조기 앵커, `ConfigCheck.assertValid(Config, ProfileTemplate.get())`, 충돌 그룹 `Players`, Studio `QA_BOOT_DELAY`, `PlayerService.begin()`, 종료 순서 ⓐ~ⓔ), `Core.Services`(자동 발견·Order·훅 pcall 격리, 훅이 양보하면 `hook yielded` 오류 로그, `setShuttingDown`), `Core.Log`(`[SMT]` 형식, uid만, (범주,msg) 5초 억제, beat·trip은 억제 제외·전역 버킷만, `summary`, `boot`), `Clock`(`qaAdvance` IsStudio 가드), `MapRoots`(태그 `MapRoot`), `SessionMetrics`(`finish` 1회), `TestLog`(4.4 전체: 메모리 기록, `capture`, 라이브 Test에서만 `flush`·`flushServer`, 키 50자 이하, `userIds` 옵션, 재시도 3회, 요청 예산 확인, Studio에서는 쓰지 않음), `ServerNames`, `BootCheck`(4.4 추가 항목 포함, MaxPlayers 불일치·집 부지 미정은 경고만), `Analytics`(no-op). `Net.RemoteDefs`(4.1 11행, 이름은 `Shared.Names.Remote`), `Net.Remotes`(생성, RemoteGuard 연결, fire 계열). `PlayerService`(Order 5, 4.10 접속·퇴장 순서, 앵커, 충돌 그룹, `Rebirths`, kick, `begin`, `policy` 자리). QA: `QABootstrap`(자기 제거, `ServerStorage.DebugBridge`, **대상 플레이어 기준 이중 잠금·`Denied`**, 명령 자동 발견, `state` 합성), `QAOwners`(**CEO UserId 1개**: Edit에서 `StudioService:GetUserId()`로 읽어 채우고, 안 되면 T10이 Play 중 채운다. 이 값은 보고·문서·로그에 쓰지 않는다), `Commands.Core` 8개(`testLogDump` 포함). `Shared.Format`(UI 스펙 §3.4, 코인 표시 단일 지점). 클라이언트: `Client.Main`(컨트롤러 자동 발견, `Early` 먼저, 나머지는 `DataLoaded` 뒤 시작, 그다음 `NetClient.startDispatch()`), `Core.NetClient`(S2C 버퍼 64), `UIState`(`actionMode` 포함), `Platform`, `Sfx`(register·play, 중복 키 경고, `Setting_Sfx`). 다른 웨이브 1 모듈은 함수 안에서 늦게 require. 자체 점검(Edit): 전부 require, RemoteDefs = 4.1 = `Names.Remote`, 가짜 서비스로 Order·격리·양보 감지, Log 억제(beat·trip은 억제 안 됨), TestLog 키 길이·레코드 크기 상한(비트 200·트립 100 넘으면 자름)·Studio에서 쓰기 0, Format 골든 값, `InvokeClient` 0, NetClient 버퍼 순서, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 리모트 생성·연결 단일 경로, InvokeClient·디버그 리모트 0 (SB-RM-01, SB-RM-02, SB-RM-06, SB-QA-01)
  2. 서버 전용 위치·Net 분리 (SB-SV-01, SB-SV-02), QA 이중 잠금(대상 플레이어 기준, `QAOwners` = CEO UserId 1개, `Denied`)·자기 제거·변경은 Mock/Dev (SB-QA-02~06, PR-08)
  3. 조기 앵커·기존 플레이어 처리·충돌 그룹·BootCheck 광선 격자, 첫 줄 `BindToClose`와 종료 순서 (SB-MV-15, SB-MV-17, SB-SV-07, SB-DT-06), 로그 uid만·지표 숫자만 (SB-LG-03, SB-LG-06, SB-LG-07)
  4. TestLog·요약 줄·부팅 줄이 4.4 그대로, beat·trip 억제 제외 (PR-01), Edit 자체 점검 전부 통과

### A-T05 존 1 맵 기본 키트(지면·절벽·광장·포탈 2·광석 스폰 192·ZoneData·스트리밍 값)

- 부서 디자인 · 웨이브 1 · 의존 없음 · 플레이테스트 아니오
- Studio 경로: `Workspace.Zone1`(폴더 속성 `Zone`·태그 `MapRoot`), `Workspace.Zone1.{Ground, Cliffs, Plaza, OreSpawns, TempPhase1}`, `ServerStorage.ZoneData.Zone1`, `Workspace.SpawnLocation (색·Decal·태그·속성만)`, `Workspace.Baseplate (색·Texture만)`, `Workspace (스트리밍 속성 4개만)`
- 레포 경로: `departments/design/build/ (README, lib/00_common, data/zone1_layout, 10_ground, 20_cliffs, 30_plaza, 60_ore_spawns, 99_validate)`, `departments/design/build/tools/zone1_layout_check.py`, `departments/design/docs/zone1-level-design.md`
- 브리프: 존 1 맵 기본 키트(레벨 디자인 §2~§6, 계획 2장·4.2·4.7·6.4). 레벨 디자인 §6.3 방식(lib + 데이터 + 키트를 이어 붙여 Edit에서 하나씩, 자기 폴더만 재생성)으로 `lib/00_common`, `data/zone1_layout`, `10_ground`, `20_cliffs`, `30_plaza`, `60_ore_spawns`, `99_validate`를 만든다. `Workspace.Zone1` 폴더는 공유 폴더라 지우지 않고 속성 `Zone = 1`과 태그 `MapRoot`만 붙인다. 바꿀 것: 광석 스폰 192(입구 80, 중층 48, 심층 64), E07·E10은 `OreSpawns.TempReserve`에 태그 없이. 태그·속성은 4.2절(`Zone`, `Band` = Entrance/Mid/Deep). 볼륨·마커·소켓은 `ServerStorage.ZoneData.Zone1`. 상인(`Merchant`)·포탈 2(`Portal`, 쇠사슬 반쪽·디오라마·안개·간판)·임시 가판(태그 `ShopStall`, `Persistent`)·공사 울타리, 자식 이름은 4.7절. CanQuery 계약·충돌 태그(3장 규칙 5), 전부 Anchored, 스크립트·Sound 0. SpawnLocation은 위치 유지, 색·Decal·태그 `ZoneArrival`·속성 `Zone = 1`만. Baseplate는 색·Texture만. Workspace 스트리밍(Q18): `StreamingEnabled = true`, `StreamingIntegrityMode = MinimumRadiusPause`, `StreamingMinRadius = 64`, `StreamingTargetRadius = 1024`(그 밖의 Workspace 속성은 건드리지 않는다). 문서: 레벨 디자인을 계획 2장·제안서 §6.1대로 고치고 도구·99_validate 기대값을 192로. 자체 점검: 99_validate(개수·예산·Anchored·CanQuery·볼륨 위치·스크립트·`MapRoot`·`ShopStall`·스트리밍 값), 파이썬 도구 통과. [공통] 계획 8장.
- 승인 기준:
  1. OreSpawn 192(80/48/64), TempReserve 2개 태그 없음, 입구 평균 거리 49.17 ±3%
  2. Merchant·Portal·ZoneArrival·PlayArea·ShopStall 각 1, MapRoot 1(Zone1), BandZone 3, PlaceZone 1, GuideMarker 4가 4.2·4.7절 그대로
  3. Workspace에 볼륨 0 (SB-SV-09), Anchored (SB-SV-06), CanQuery·충돌 태그 (SB-MV-09, SB-MV-15), 무료 모델 0 (SB-EV-04), 스트리밍 값 2장 그대로
  4. 문서·도구·99_validate 일치, 재실행 시 같은 결과

### A-T06 UI 트리·Theme·IconKit, UI 스펙 계약 갱신

- 부서 디자인 · 웨이브 1 · 의존 없음 · 플레이테스트 아니오
- Studio 경로: `StarterGui.{Hud, HudFx, ModalDim, Shop, Settings, Toasts, Loading}`, `StarterGui (ScreenOrientation 속성만)`, `ReplicatedStorage.Shared.UI.{Theme, IconKit}`
- 레포 경로: `departments/design/build/ui/ (빌드 스크립트, ui_tree_dump.txt)`, `departments/design/docs/ui-ux-spec.md`, `departments/dev/src/ReplicatedStorage/Shared/UI/ (Theme, IconKit)`
- 브리프: UI 트리와 Theme·IconKit(UI 스펙 §3·§5, 계획 2장). `StarterGui`에 ScreenGui 7개(Hud, HudFx, ModalDim, Shop, Settings, Toasts, Loading)를 스펙 §5 요소 이름 그대로 만든다(스크립트 0, `ResetOnSpawn = false`, 층 순서). Hud: 코인·가방 바·깊이·느려짐 칩, `ActionButton`(히트 128dp, 자식 `Base`·`Face`(`Icon`·`Label`)·`Ring`·`AmountTag`·`HitArea`, 상점 모드 아이콘 `IconKit.Shop`), 상점·설정 버튼, `ObjectiveCard`(Row3 보조 줄 자리, 보상 칩), 안내 층, Mock 배지. Loading에 지연 문구 줄. Shop 탭 2·카드 템플릿(`ViewportFrame`), Settings 7키 행. `ScreenOrientation = LandscapeSensor`. `Shared.UI.Theme`(색 토큰·글꼴·크기), `Shared.UI.IconKit`(원시 도형 아이콘). 빌드 스크립트는 `design/build/ui/`, 트리 덤프 `ui_tree_dump.txt`(T15~T17이 이름을 맞춘다). UI 스펙을 계획 2장·제안서 §6.2대로 고친다. 자체 점검(Edit): 이름 누락 0, 스크립트 0, 640×360에서 터치 44dp·글자 12dp. [공통] 계획 8장.
- 승인 기준:
  1. ScreenGui 7개·요소 이름 누락 0·스크립트 0·트리 덤프 작성
  2. LandscapeSensor, ActionButton 128dp, 터치 44dp 이상
  3. UI 스펙이 계획 2장과 일치(옛 이름 잔존 0), 외부 에셋 0 (SB-EV-04)

### A-T07 보안 게이트 준비(허용 목록, ProfileStore 소스 검토, 레드팀 벡터, RT-57 패턴, 기록된 예외)

- 부서 정보보안 · 웨이브 1 · 의존 없음 · 플레이테스트 아니오
- Studio 경로: 없음(Studio 변경 없음)
- 레포 경로: `departments/security/requirements/client-allowlist.txt`, `departments/security/requirements/rt57-patterns.md`, `departments/security/reviews/2026-11-xx-profilestore-review.md`, `departments/security/redteam/phase1-redteam-plan.md`, `departments/security/requirements/security-baseline.md`, `departments/security/threat-model/phase1-threat-model.md`
- 브리프: 보안 게이트 준비(Studio는 읽기만). ① `requirements/client-allowlist.txt` 초안: 계획 3장 트리의 복제 경로·클래스 전부(공사 울타리·Portal2·가판, 런타임 Nodes·ClientFx 포함)와 복제 금지 목록(SB-CX-03). **공통 구간과 `Package:<Id>` 구간(Z1~Z9 각 항목의 컨트롤러·Config·Strings·에셋)으로 나눠**, 빠진 항목의 구간은 대조에서 제외할 수 있게 한다(G-27). ② `reviews/2026-11-xx-profilestore-review.md`: SHA-256 재계산(ad4373…c95f), 쓰는 서비스·위험 API, 검토 전 반입 순서 편차, `BindToClose`·`OnLastSave`·세션 인수 시각(약 45초) 확인, 판정. **판정이 '사용 가능'이 되기 전에는 `_Dev`·라이브 스토어를 쓰지 않는다**(PR-13). ③ 레드팀 계획 v1.1: 4.1 고정 이름·4.9 QA 명령·`state` 스키마로 채우고 RT-103 상자 프롬프트 우회(+ 지연 모사 정상 사례), RT-104 사다리 반복(+ 표 전환), RT-105 자동 성장 오탐·XP 상한, RT-106 TooHeavy, RT-107 표시 속성 위조, RT-108 M-06 자동 점검을 추가, RT-89 정체 3.5~6초, RT-50 세션 요약 보존, RT-93(b) 두 정책, Z5 미승인 때 `promptProbe`, RT-92를 RT-48·49와 같은 날, N/A·수동 규칙과 결과 파일 형식을 계획 10장에 맞춘다. ④ 기준서·위협 모델을 2장 이름과 5인 서버로(MaxPlayers 5, T-RM-01 '다른 4명', RT-59 기대값 5). 기준서에 **기록된 예외** 2건(F5 `[SMT][Trip]`·`[Beat]`, TestLog 종료 때 병렬 쓰기, 5장)과 15분 테스트 결과 문서의 가명 규칙을 적는다. ⑤ RT-57 정적 패턴과 예외 경로 목록을 `requirements/rt57-patterns.md`로 만들어 **웨이브 1 끝에 개발팀에 공유**(8장 공통 (7)의 입력. 예외: 클라이언트 로컬 연출 모듈, `MiningController` 방향 돌리기, `Vendor/ProfileStore`). ⑥ 확인 요청 답: `Prompt.CACHE_MIN_HOLD` 0.7 제안(거절하면 0.9 + `HoldDuration` 1.2), Q19 15분 테스트 모드 규칙에 대한 의견. 자체 점검: 빈 템플릿 자리 0, 허용 목록 ↔ 3장 대조표, 패턴 파일의 정규식이 예시 위반을 잡고 예외를 통과시키는지. [공통] 계획 8장.
- 승인 기준:
  1. 허용 목록이 3장 복제 경로 전부와 금지 목록 포함, `Package:<Id>` 구간 분리 (SB-SV-04, SB-CX-01~03)
  2. ProfileStore 검토: 해시 일치·판정·순서 편차·종료 처리 확인 (SB-DT-01, SB-EV-05, PR-13)
  3. 레드팀 v1.1: 고정 이름, RT-103~108, 확장 케이스, 10장 규칙과 일치
  4. 5인 수치·경로 갱신, 기록된 예외·가명 규칙, `rt57-patterns.md` 공유, 비밀·UserId 위생 (SB-QA-05, SB-EV-10, PR-05, PR-15)

### A-T08 광석 템플릿 9개, 곡괭이 Tool 2개

- 부서 디자인 · 웨이브 2 · 의존 T05 · 플레이테스트 아니오
- Studio 경로: `ServerStorage.Assets.Ores`, `ReplicatedStorage.Assets.Pickaxes`
- 레포 경로: `departments/design/build/70_ore_templates.luau`, `departments/design/build/80_tools_pickaxe.luau`, `departments/design/docs/zone1-level-design.md`
- 브리프: 광석 템플릿과 곡괭이 Tool(레벨 디자인 §3.4·`70_ore_templates`·`80_tools_pickaxe`, 계획 4.2 템플릿 속성·4.7). `ServerStorage.Assets.Ores`에 Ore_Stone/Coal/Copper_V1~V3(PrimaryPart `Base`, 피벗 바닥 중심, Atomic, 속성 OreId·Width·HalfHeight·Variant, 이름 붙은 부품: 돌 Body·Chip, 석탄 Body·Facet1·Facet2·Shine1·Shine2, 구리 Body·VeinA~C·Tip·Patina, Anchored, `CanQuery = true`, 충돌 태그·스크립트·Sound·Highlight 금지). `ReplicatedStorage.Assets.Pickaxes`에 `Pickaxe_01`·`Pickaxe_02`(Tool 13부품, 샘플 × 0.5, Handle + WeldConstraint, RequiresHandle, CanBeDropped false, ManualActivationOnly, 속성 Tier·DisplayName·Kind, 모든 부품 `CanCollide = false`·`CanTouch = false`·`CanQuery = false`·`Massless = true`, PR-12). ArtReference는 읽기만. 레벨 디자인의 옛 Tool 경로를 고친다. 자체 점검(Edit): 9개 속성·피벗·부품 수, Tool 용접 연결 그래프, Tool 부품 물리 플래그, 스크립트 0. [공통] 계획 8장.
- 승인 기준:
  1. 4.7절 이름 그대로 Ore 9·Tool 2, 속성·PrimaryPart·Atomic
  2. 광석 Anchored·충돌 태그 없음 (SB-SV-06), Tool 용접 100%·드롭 불가·부품 충돌·접촉·질의 끔·Massless (SB-MV-14, PR-12)
  3. Z9용 이름 붙은 부품 존재, 스크립트·외부 에셋 0 (SB-EV-04)

### A-T09 랜드마크·소품·조명

- 부서 디자인 · 웨이브 2 · 의존 T05 · 플레이테스트 아니오
- Studio 경로: `Workspace.Zone1.{Landmarks, Props}`, `Lighting (속성·자식, Technology 제외)`
- 레포 경로: `departments/design/build/40_landmarks.luau`, `departments/design/build/50_props.luau`, `departments/design/build/90_lighting.luau`
- 브리프: 랜드마크·소품·조명(레벨 디자인 §2·§4·§5, `40_landmarks`, `50_props`, `90_lighting`). `Workspace.Zone1.Landmarks`(바위 문, 수정 문, 수정 첨탑과 앞 광장, 큰 참나무), `Workspace.Zone1.Props`(시드 고정 배치), `Lighting` 속성·자식(§5.2). `Lighting.Technology`는 바꾸지 않는다(CEO 수동, Q13). SpawnLocation은 T05 담당이라 건드리지 않는다. 걸을 수 있는 면·충돌 구조물은 `CanQuery = true` + `Ground`/`Cliff`/`Structure`, 장식은 충돌·질의 끔, 전부 Anchored, 광석 스폰·길·상인 간격 규칙을 지킨다. 자체 점검(Edit): T05의 99_validate를 읽기 전용으로 돌려 예산(정적 약 1,240 이하)·CanQuery·간격·Anchored 위반 0. [공통] 계획 8장.
- 승인 기준:
  1. 예산 안, 99_validate 위반 0
  2. CanQuery 계약·충돌 태그·Anchored (SB-MV-15, SB-SV-06)
  3. SpawnLocation·남의 폴더 변경 0, 무료 모델 0 (SB-EV-04)

### A-T10 기초 스모크 플레이테스트

- 부서 개발 · 웨이브 2 · 의존 T01, T02, T03, T04, T05 · 플레이테스트 예
- Studio 경로: `ServerScriptService.Server (웨이브 1 부팅 결함 수정만)`, `ServerScriptService.QA`, `StarterPlayer.StarterPlayerScripts.Client`
- 레포 경로: `departments/dev/src/ (수정한 파일만)`
- 브리프: 웨이브 1 기초가 부팅되는지 플레이테스트로 확인한다(웨이브 2 Edit 작업이 끝난 뒤 혼자). ① G-01 부분 집합: 부팅 오류 0, BootCheck 표(경고는 MaxPlayers·집 부지 미정만), 리모트 11(`Names.Remote`와 일치), 그때 있는 서비스 2개(`PlayerService`, `DataService`) Init·Start, `DataMode = Mock`, 부팅 줄 `[SMT][Boot] mode=Mock … qa=present testlog=off`. ② Mock 프로필 로드, `DataLoaded`, 앵커 해제, 충돌 그룹. ③ `execute_luau`(Server)에서 `DebugBridge:Invoke('ping')`·`('state')`가 게임 안 실제 값을 주는지(위험 R1). 안 되면 속성 우편함(`QA_Cmd` → `QA_Result`)으로 바꾸고 보고. `QAOwners`가 비어 있으면(Edit에서 못 읽었으면) 지금 Play 중에 CEO UserId를 읽어 채우고 미러(값은 보고에 쓰지 않음). **Play(1인)에서는 허용되고, `args.userId`로 목록 밖 양수 UserId를 대상으로 하면 `Denied`**인지 확인. ④ `character_navigation`으로 걷기·점프·낙하 1분: `MOVE_*` 0, `MAP_RAY_MISS` 0, `qaState` 정상. ⑤ **부팅 지연**: Edit에서 `ServerStorage` 속성 `QA_BOOT_DELAY = 3`을 두고 다시 Play → 이미 들어온 플레이어가 앵커된 채 기다렸다가 프로필 로드·`DataLoaded`·앵커 해제 순서가 정상(G-03), 끝나면 속성 제거. ⑥ `QA_FORCE_LIVE`로 QA 자기 제거 확인 뒤 속성 제거. ⑦ 종료 오류 0, Stop 때 `hook yielded` 0. 부팅을 막는 결함만 웨이브 1 경로에서 최소 수정·미러·보고. 끝나면 Edit 상태로. [공통] 계획 8장.
- 승인 기준:
  1. G-01 부분 집합 통과(부팅 오류 0, BootCheck, 리모트 11, Mock, 서비스 2개 Init·Start, 부팅 줄)
  2. G-02: DebugBridge 또는 우편함으로 실제 값 확인, Play(1인) 허용·다른 UserId `Denied`, 결론 기록 (SB-QA-02)
  3. 정직한 이동 1분 MOVE_* 0·MAP_RAY_MISS 0, 접속 순서(부팅 3초 지연 포함) (SB-MV-02, SB-MV-06, SB-MV-17)
  4. QA 자기 제거 (SB-QA-03), 종료 오류 0

### A-T11 경제·가방·이동·스탯 서비스

- 부서 개발 · 웨이브 3 · 의존 T10 · 플레이테스트 아니오
- Studio 경로: `ServerScriptService.Server.Services.{EconomyService, BagService, MovementService, StatsService}`, `ServerScriptService.QA.Commands.Economy`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 경제·가방·이동·스탯 서비스(계획 4.4 게임 서비스, 4.3, 4.5 쓰기 소유, 4.10). `EconomyService`(30): 유일한 코인 입구 add/spend, 정수·유한·0~`Server.Tables.Play.Economy.maxCoins`, 위반 시 되돌림 + `ECON_INVARIANT`, add 안에서 `Zones.TeaserPeak` 갱신, 속성 `Coins`, `"Debug"` 출처·싱크는 비 Studio에서 `Denied`(PR-08). 코인 계산은 이 서비스와 `Shared.Format`만. `BagService`(40): `Bag.Ore` 개수만 저장, kg·가치는 Config 계산, addOre는 전부 또는 아무것도, `BagFull` = 남은 용량 < 존 최경량 광석, false→true 때 `Stats.BagFulls` +1, 용량 보너스 훅(1주 차 등록 0), 속성 4개. `MovementService`(50): 기대 WalkSpeed = Config 공식, 바뀔 때 `MovementGuard.setWalkSpeed`, teleport는 MovementGuard로만, **1초 표본 `onSample`·`lastSample`**(ok = `verifyNow(p, true)`, T13·Z2·Z3·Z4가 쓴다), 사망 지점 부활(D-2, 4.10) + **끼임 규칙**(5스터드·60초·반경 30 `Ground` 길, `Server.Tables.Play.Respawn`), `Stats.Deaths`. `StatsService`(35): XP → Lv(시작 Lv 1), 속성 `StrLv/SpdLv`, addXp 호출당 상한, onLevelChanged → MovementService.refresh, 데미지 배율. QA `Commands.Economy` 4개. 판정 계산은 Player 없이 부르는 순수 함수로. 자체 점검(Edit): WalkSpeed Lv 1 빈 16.28·절반 12.29·가득 8.30(±5%), 돌 10개 = 10.0kg, BagFull 경계, 코인 불변식, TeaserPeak 단조, 끼임 규칙 순수 함수 사례 3개(첫 사망 → 사망 지점, 60초 안 같은 자리 → 길, 60초 뒤 → 사망 지점), 비 Studio 모사에서 `Debug` 거절, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 코인은 EconomyService로만, 불변식 위반 되돌림, `Debug`는 Studio만 (SB-AC-09, SB-AC-12, SB-AC-14, PR-08)
  2. 가방 불변식·BagFull 정의·BagFulls 증가 (SB-AC-05)
  3. WalkSpeed는 setWalkSpeed로만·골든 값, 텔레포트 단일 입구, 사망 지점 부활·끼임 규칙, 1초 표본 API (SB-MV-01, SB-MV-12, SB-MV-13)
  4. 검사→쓰기 무양보·TX 표시 (SB-AC-10), QA 변경은 Mock·Dev만

### A-T12 존·노드·채광 서버(F1 서버, F3 카운트)

- 부서 개발 · 웨이브 3 · 의존 T08, T10 · 플레이테스트 아니오
- Studio 경로: `ServerScriptService.Server.Services.{ZoneService, NodeService, MiningService}`, `ServerScriptService.QA.Commands.Mining`, `Workspace.Nodes (런타임)`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 존·노드·채광 서버(계획 4.4, 4.10 채광 루프·노드, 4.2 OreNode, 6.2 F1·F3). 상수는 `Server.Tables.Play.Mining/Nodes`. `ZoneService`(45): `MaxZone`, PlayArea 해금 판정 주입, 부팅 때 `Merchant` 태그로 서버가 아는 상인 위치, ZoneData 마커, 포탈 위치. `NodeService`(65): `OreSpawn`마다 구역 비율로 등급을 굴려 `ServerStorage.Assets.Ores` 복제(프레임당 20), `Workspace.Nodes`, 속성 9개(+ Studio에서만 `SpawnKey`, PR-07), Anchored·Atomic, 증가 ID(재사용 없음, ≤ 2^31−1), 0.35초 뒤 제거, 15/30/60초 뒤 다시 굴려 새 ID로 리스폰, 자리 점유 연기(슬롯 총 10초, 같은 플레이어 연속 금지), findNearest·onBroken·stats(**계정별 파괴 수·막타 비율·피해 비율·'HP ≤ 1타' 타격 수·입구 노드 대기**, PR-11). `MiningService`(70): `MineStart`/`MineStop`, 단일 Heartbeat, 틱당 1타격·위상 유지·maxCatchup 2, 접속·시작 지연, 킵얼라이브 5초, 매 타격 재검사(거리 10 + RANGE_SLACK, verifyNow(true), 장착, 가방), 시작은 verifyNow(false), 안 들어가면 피해 없이 BagFull/TooHeavy(F1), 파괴·보상 한 블록(rewardMode: `LastHit`, `MostDamage`는 자리에 있는 최대 기여자), Stats 채광 키, 한 방이면 `Stats.OneHits` +1과 그 거울 속성 `OneHitCount`(F3), MineHit·NodeBroken·OreGained·MineState, 블록 밖 튜토리얼 알림·`TestLog.count`, 수정자 훅. QA `Commands.Mining` 6개(`forceRespawn("all")`, `forceHit(nodeId, times, userId?)`). 시계는 `Core.Clock`. 자체 점검(Edit): 타격 일정 순수 함수, 곡괭이 1 돌 2타·곡괭이 2 한 방, ID 상한, 등급 굴림 1만 회 ±2%, **다인 보상 순수 함수 사례**(A가 70% 깎고 B가 막타: `LastHit` → B 1회, `MostDamage` → A 1회, A가 나갔으면 B, 동률이면 막타. `forceHit`의 `userId`로 서버 단위 재현), `nodeStats` 필드, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 시작·중지만, 정수 ID, 없는·죽은·미해금 노드 거절 (SB-AC-01, SB-AC-16, SB-RM-07)
  2. 틱당 1타격·접속 초기화·킵얼라이브·매 타격 재검사 (SB-AC-02, SB-AC-03, SB-AC-06, SB-MV-04)
  3. 파괴·보상 노드당 1회(두 정책 모두), TooHeavy 시 HP 불변 (SB-AC-04, SB-AC-05)
  4. 리스폰 재굴림·연기 상한·nodeStats 확장·rewardMode (SB-AC-15, PR-11), `SpawnKey`는 Studio만 (PR-07), 노드 Anchored (SB-SV-06), 서버 시계만 (SB-TR-02)

### A-T13 판매·상점·곡괭이 Tool 서버(F5 트립)

- 부서 개발 · 웨이브 3 · 의존 T08, T10 · 플레이테스트 아니오
- Studio 경로: `ServerScriptService.Server.Services.{SellService, ShopService, ToolService}`, `ServerScriptService.QA.Commands.Shop`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 판매·상점·곡괭이 Tool 서버(계획 4.4, 4.10 판매·구매, 2장 코드, 6.2 F5). `SellService`(75): `Sell`, 쿨다운 0.4초(`Server.Tables.Play.Sell`) + 재진입 가드 → 프로필 → verifyNow(false)(`Unreachable`) → 서버가 아는 상인까지 ≤ 12 + SELL_SLACK(`TooFar` + `SELL_RANGE`) → `Empty` → 한 블록에서 takeAll + add('Sell') → `SellResult`, 블록 밖에서 `Stats.SalesCount`, 튜토리얼 알림, SessionMetrics, F5 `Log.trip`(→ `TestLog.trip`. band는 트립 중 ZoneEntrance에서 가장 먼 거리를 85/173으로, idle은 1초 표본 — 둘 다 `MovementService.onSample`의 ok 표본만, 트립 길이·kg·코인·핑 숫자. `f5Lines = false`이면 줄은 찍지 않고 TestLog만). 배율 훅(1주 차 1). `ShopService`(80): `ShopBuy(kind, tier)` 무양보, 4.10 순서·코드, BUY_INVALID·BUY_ORDER, 블록 뒤 Tool 교체·용량 갱신·알림·requestSave·beat, 속성 `PickaxeTier/BagTier`(**`PickaxeTier` 속성은 이 서비스만 쓴다**). `ToolService`(60): 프로필 `Gear.PickaxeTier`를 읽어 단계별 `Pickaxe_0N` 복제, 이름 `Pickaxe`, 속성 Tier(Tool의 속성), 캐릭터마다 1개·자동 장착, 이탈하면 지우고 재지급 + `TOOL_STRAY`. QA `Commands.Shop` 2개. 자체 점검(Edit): 구매 결정표 사례 8개, 판매 합계·줄, 쿨다운(가짜 시계), 트립 band·idle 순수 함수(ok가 아닌 표본 무시), RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 판매 규칙·코드 5종, 연타 지급 1회 (SB-AC-07, SB-MV-04)
  2. 구매 결정표·코드만 반환·무양보 (SB-AC-08, SB-RM-06)
  3. 검사→쓰기 무양보·TX 표시·Config 표 조회만 (SB-AC-10, SB-RM-07)
  4. Tool 1개·자동 장착·이탈 재지급, `PickaxeTier` 속성 쓰기 주체 1개, [SMT][Trip]·TestLog 판매마다 uid·숫자만 (SB-LG-03, SB-LG-07)

### A-T14 목표·안내·설정 서버(F4, F5 비트, 표 전환·건너뛰기)

- 부서 개발 · 웨이브 3 · 의존 T10 · 플레이테스트 아니오
- Studio 경로: `ServerScriptService.Server.Services.{TutorialService, SettingsService}`, `ServerScriptService.QA.Commands.Tutorial`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 목표·안내·설정 서버(계획 4.4, 4.10 목표·건너뛰기·표 전환, 6.1, 6.2 F4·F5, 4.6 Play.Settings). `TutorialService`(90): 표는 `Config.getObjectives()`, 표 id는 `Config.getObjectivesId()`, 판정은 프로필 경로만. 완료 때 같은 블록에서 `Rewarded[id] = true`, `pay = min(reward, 100 − RewardedCoins)`, `RewardedCoins += pay`, `pay > 0`이면 add('Tutorial')(PR-10). 앞질러 만족한 단계는 활성화 때 연쇄 완료(id별 1회). **건너뛰기**: 미완료 단계의 `skip` 조건을 만족하면 보상 없이 넘김 + `Notify('info', 'goal.skip')` + beat `skip`. **표 전환**: 저장된 `Tutorial.Ladder` ≠ 활성 표 id면 `StepIndex`를 새 표에서 `Rewarded`에 없는 첫 단계로, `Ladder` 갱신, 이어지는 연쇄는 조용히(beat `catchup`, 축하 토스트 없음). 속성 5개(`TutorialRewardLeft` 포함), `Notify('goal')`, beat, requestSave. 모든 단계를 마치면 마지막 단계의 `after.kind`로 안내(없으면 none). 안내(F4): 2초마다·노드 파괴 때 플레이어 HRP에서 가장 가까운 살아 있는 대상(band·ore), 없으면 GuideMarker(`fallbackKey`), 상인·포탈은 ZoneService, 상점·없음은 `Vector3.zero`, 이동 3스터드 미만이면 쓰지 않음(상수는 `Server.Tables.Play.Tutorial`). `SettingsService`(55): `SettingsSet` 키·범위 재검사(위반은 저장 거절 + `Enforcement.signal(REMOTE_BADARGS)`, 클램프 없음, PR-09), `Data.Settings`, 속성 `Setting_<Key>`, 저장 합치기, 접속 때 전부 발행. QA `Commands.Tutorial` 3개(`tutorialSwitch(ladderId)`: Studio에서 활성 표 id를 덮어써 전환 시험). 자체 점검(Edit): 목표 평가 순수 함수(가짜 프로필 연쇄·보상 1회), **표 전환 사례 3개**(9→14: 이미 받은 단계 id는 그대로, 새 단계부터 이어서, 누계 ≤ 100 / 14→9 / 9단계를 다 끝낸 뒤 14단계: 새 단계 보상 0, `TutorialRewardLeft` 0), 건너뛰기 사례(가죽 가방을 안 사고 최고치 160 → 다음 단계, 9단계 표에서 첫 판매 직후 35코인일 때 천 가방 단계가 건너뛰어지지 않음), 안내 선택 순수 함수, 설정 범위 사례(범위 밖 → 저장 0 + 신호 1), RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 진행은 서버 사건·프로필 경로, Rewarded 같은 블록, 반복 완료 불가, 누계 100 상한 (SB-AC-10, SB-AC-11, PR-10)
  2. 9단계·14단계 모두 데이터만으로 동작, 표 전환 3사례·건너뛰기 통과
  3. 안내 좌표 서버 계산·플레이어별 최근접·폴백 (F4, SB-TR-01)
  4. SettingsSet 재검사·위반 거절 + BADARGS (SB-RM-13, PR-09), 서버 시계만 (SB-TR-02), [SMT][Beat] 기록 (F5)

### A-T15 클라이언트 채광 입력·조준·연출(F1 클라이언트, F2, F3)

- 부서 개발 · 웨이브 3 · 의존 T06, T10 · 플레이테스트 아니오
- Studio 경로: `StarterPlayer.StarterPlayerScripts.Client.Controllers.{MiningInput, TargetSelector, MiningController, MiningFeedback, NodeUi, DebrisPool}`, `ReplicatedStorage.Shared.Strings.Mining`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 클라이언트 채광(계획 4.4 클라이언트 블록과 `ActionButton` 소유표, UI 스펙 §5.3·§5.4, 4.6 Play.Mining·Feel·Fx, 6.2 F1~F3). **착수 전 조건 C3(PR-02) 반영분**: 정직한 클라이언트 호출 표. `MiningInput`: **`HitArea`를 직접 받지 않는다** — 터치 홀드는 `ActionController`가 `setHeld(true/false, "Touch")`로 넘긴다. PC 좌클릭(UI 위 제외), 패드 R2는 직접, 포커스 잃음·모달이면 놓음, setSuppressed. `TargetSelector`(8Hz): 후보 `Broken = false`·Hp > 0·거리 ≤ 10·`Weight ≤ BagCapacity − BagKg`(F1), 거리 + 각도 점수, 히스테리시스 2, 관용 3, 반각 75°, 남이 3초 안에 깎은 노드 +6. `MiningController`: Idle/HoldNoTarget/Pending/Mining(`stateChanged`), 최신 의도 하나·재전송 ≥ 0.15초·킵얼라이브 2초, 놓으면 MineStop(인자 없음), 대상이 없거나 스트리밍으로 사라지면 MineStart를 보내지 않음, 0.2초 재조준, MineState 사유 처리(BagFull 억제, TooHeavy면 다른 노드로), **대상이 있는 동안 자기 HRP 방향만 대상 쪽으로**(초당 720° 이하, AutoRotate 잠시 끔·복원, RT-57 예외 목록). `MiningFeedback`: 스윙(**장착 Tool에 `StringValue` "toolanim" = "Slash"로 기본 Animate 슬래시 재생, 새 애니메이션 에셋 없음**), F2 예측 타격(±250ms 맞춤, 히트스톱 ≤ 100ms), F3(`OneHitCount` 속성 < 3이면 풀 연출), `ActionButton`의 `Ring` 맥동·`Tap` 펄스, LowFx, `Sfx.register`(swing·hit·break·break_one), setBreakPitch. `NodeUi`(HP 바·이름·'자리 부족' 칩, isTooHeavy), `DebrisPool`(24, burst). 연출 파트는 `Workspace.ClientFx`, **모든 로컬 파트 `CanCollide`·`CanTouch`·`CanQuery` = false, `Massless` = true**(PR-12), 난수는 math.random. `Strings.Mining`. 자체 점검(Edit): TargetSelector 순수 사례 6개, **UI 상태별 호출 표**(곡괭이 없음·대상 없음·모달·사망·로딩·판매 모드 → 보내는 리모트와 인자)와 Client 데이터모델 모의 호출로 `REMOTE_BADARGS` 0(PR-02), 방향 돌리기 순수 함수, require, Random.new·리모트 생성 0, 로컬 파트 물리 플래그, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. MineStart/MineStop만, 최신 의도·재전송 ≥ 0.15초·킵얼라이브 2초, UI 상태별 호출 표·BADARGS 0 (SB-RM-04, SB-AC-06, SB-RM-03, PR-02)
  2. F1 필터·벌점, F2 예측, F3 3회 규칙이 Config 값으로 동작, 스윙 슬래시·대상 바라보기
  3. 표시만, 클라이언트 안티치트 의존 0, 로컬 파트 물리 끔 (SB-CX-05, SB-TR-04, SB-MV-14, PR-12)
  4. TargetSelector 사례 6개 통과, `HitArea` 직접 연결 0, Random.new 0, Strings ko/en

### A-T16 클라이언트 HUD·맥락 버튼·안내·토스트·로딩

- 부서 개발 · 웨이브 3 · 의존 T06, T10 · 플레이테스트 아니오
- Studio 경로: `StarterPlayer.StarterPlayerScripts.Client.Controllers.{HudController, ActionController, GuideController, ToastController, SellReceipt, LoadingController, FxStepper}`, `ReplicatedStorage.Shared.UI.{UIScaler, TouchLayout}`, `ReplicatedStorage.Shared.Strings.Hud`, `Workspace.ClientFx (런타임, 클라이언트)`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 클라이언트 HUD·맥락 버튼·안내·토스트·로딩(UI 스펙 §5.1~§5.10·§3.4, 계획 4.3·4.4와 `ActionButton` 소유표, T06 트리 덤프 이름). **착수 전 조건 C3(PR-02) 반영분**: 정직한 클라이언트 호출 표. `HudController`: 코인 카운트업, 가방 바(60%·90%·가득), 느려짐 칩(≥ 5%), 깊이 칩(`Merchant` 모델 거리, 85/173), Mock 배지, setActionChip, `Sfx.register`(sell_cha·bag_full). `ActionController`: **`HitArea` 입력의 유일한 소유자**. `UIState.actionMode`를 정한다(우선순위: `Hidden` 모달·로딩 > `Sell` 상인 12스터드 안이고 `BagKg > 0` > `Shop` 태그 `ShopStall` 가판 10스터드 안 > `Full` > `Mine`). `Mine`이면 `MiningInput.setHeld`로 넘기고, `Sell`이면 탭·E·X → `Sell`(0.5초 잠금, 인자 없음), `Shop`이면 탭 → `ShopController.open()`, `Full`이면 `Shake` + 토스트. `Face` 색·`Icon`·`Label`·`AmountTag`·'광석에 가까이 가세요' 말풍선(`MiningController.state() == "HoldNoTarget"` 0.4초)을 그린다. 가득 배너·버튼 빨강·상인 안내, CoreGui 백팩·체력바 끔. `GuideController`: GuideKind/GuideTarget → 화살표·핀·비콘, 14스터드 안 숨김, 설정 Guide 0이면 끔, setOverride, shop이면 상점 버튼 강조. `ToastController`: Notify 큐(동시 3, 중복 1.5초), 배너, show, registerRenderer. `SellReceipt`(약 2초, 코드별 문구), `LoadingController`(**`Early = true`**, 최소 1초, DataLoaded까지, 10초 넘으면 지연 문구 `loading.slow`), `FxStepper`(30Hz, `Workspace.ClientFx` 로컬 생성, **로컬 파트 물리 끔**). `Shared.UI.UIScaler`(뷰포트·UiScale), `Shared.UI.TouchLayout`(점프 버튼 기준 상대 배치 + 대체 상수). `Strings.Hud`. 값은 표시만. 자체 점검(Edit): UIScaler 해상도 3개, 토스트 큐 순수 로직, **actionMode 결정 순수 함수 사례**(상인 앞 빈 가방 → Mine, 가판 앞 → Shop, 모달 → Hidden), **UI 상태별 호출 표와 Client 모의 호출로 BADARGS 0**, require, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 판매는 Sell 리모트로만(인자 없음), 코인·가방은 속성 표시만, 호출 표·BADARGS 0 (SB-TR-04, PR-02)
  2. `HitArea` 단일 소유·`actionMode`·맥락 버튼(판매·상점)·가득 배너·안내가 속성 변화에 반응, 판매 탭이 채굴 입력이 되지 않음, 백팩·체력바 숨김
  3. 844×390·640×360 정적 겹침 0, 로딩 지연 문구
  4. 토스트 큐·registerRenderer·FxStepper API가 4.4 그대로, 로컬 파트 물리 끔 (PR-12)

### A-T17 클라이언트 상점·목표·설정 UI

- 부서 개발 · 웨이브 3 · 의존 T06, T10 · 플레이테스트 아니오
- Studio 경로: `StarterPlayer.StarterPlayerScripts.Client.Controllers.{ModalManager, ShopController, ObjectiveController, SettingsController}`, `ReplicatedStorage.Shared.Strings.{Shop, Objective, Settings}`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 클라이언트 상점·목표·설정 UI(UI 스펙 §5.6~§5.9, 계획 4.4, 6.1). **착수 전 조건 C3(PR-02) 반영분**: 정직한 클라이언트 호출 표. `ModalManager`: 한 번에 하나, 어둡게, 뒤로 닫기, 열리면 채굴 억제(`MiningInput.setSuppressed`)와 `actionMode = Hidden`. `ShopController`: 탭 pickaxe·bag, 카드(Config.Pickaxes/Bags, 보유·다음·잠김), 미리보기는 `ReplicatedStorage.Assets.Pickaxes`를 ViewportFrame에 복제, 구매는 `invoke('ShopBuy', kind, tier)`(정직한 UI는 `현재 + 1` 단계만 보내 `BUY_ORDER`·`BUY_INVALID` 0, 3초 제한, 바쁨 표시), 코드별 문구(NoCoins 부족액 등), `open({ tab, highlight })`, 모바일 Fit, `Sfx.register('ui_buy')`. `ObjectiveController`: `Config.getObjectives()` + TutorialStep/TutorialProgress로 카드(n/목표, 보상 = `min(단계 보상, TutorialRewardLeft)`, 배지 n/단계 수), **문구는 `text.key`, `text.altWhenOff` 패키지가 꺼져 있으면 `text.altKey`**, **보조 줄(Row3)은 `side.requires` 패키지가 켜져 있을 때 `registerSideResolver`로 등록된 리졸버(`side.resolver`)가 돌려준 키·매개변수로, 리졸버가 없으면 `side.key`**, goal 축하(표 전환 연쇄는 조용히), 건너뛰기는 작은 안내만. `SettingsController`: 7키 행, 바꾸면 **같은 키는 1초 디바운스** 뒤 `SettingsSet(key, 정수)`(범위 안 값만)와 즉시 로컬 반영, 표시는 `Setting_<Key>` 속성. `Strings.Shop/Objective/Settings`(9단계 문구, 상자 힌트 보조 줄의 틀 `obj.side.cache`). 자체 점검(Edit): 상점 카드 상태 순수 함수, 목표 진행 표시 순수 함수, **대체 문구 사례**(가짜 단계 + 패키지 켜짐/꺼짐 → key/altKey), **리졸버 사례**(가짜 리졸버 등록 → Row3 키·매개변수, 미등록 → `side.key`, nil → Row3 숨김, 패키지 꺼짐 → Row3 없음), 디바운스 순수 함수, **UI 상태별 호출 표와 Client 모의 호출로 BADARGS 0**, require, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 가격·상태는 Config 표시만, 판정은 서버 코드, 호출 표·BADARGS 0 (SB-TR-04, SB-AC-08, PR-02)
  2. SettingsSet은 키·정수만, 같은 키 1초 디바운스 (SB-RM-13, PR-09)
  3. 목표 카드가 9·14단계 모두 데이터만으로 동작, 대체 문구·보조 줄 리졸버(`registerSideResolver`) 사례 통과
  4. 모달 시 채굴 억제, 상점 3초 제한, 모바일 Fit

### A-T18 코어 통합 플레이테스트

- 부서 개발 · 웨이브 4 · 의존 T09, T11, T12, T13, T14, T15, T16, T17 · 플레이테스트 예
- Studio 경로: `ServerScriptService.Server (통합 결함 수정만)`, `ServerScriptService.QA`, `StarterPlayer.StarterPlayerScripts.Client`, `ReplicatedStorage.Shared`
- 레포 경로: `departments/dev/src/ (수정한 파일만)`
- 브리프: 코어 통합 플레이테스트(웨이브 3 완료 뒤 한 에이전트). 계획 9.1절 G-01~G-20을 순서대로 확인하고 증거(로그 발췌, `state` 덤프, `screen_capture`)를 남긴다. 도구: start_stop_play, get_console_output, character_navigation, user_mouse_input·user_keyboard_input, execute_luau(Server·Client), QA 브리지. 정직한 15분 플레이 2회로 G-16·G-17을 잰다: 1회는 지연 없이, 1회는 CEO가 Studio 네트워크 모사(`Incoming Replication Lag` 0.2~0.3초 + 지터)를 켠 상태로(에이전트는 설정을 바꾸지 않고 PM을 거쳐 요청, 못 하면 BLOCKED로 적고 T19에서 다시 시도). 판정은 G-16 **항목별 상한표**(hard 신호·드롭·`BUY_ORDER`·`TOOL_STRAY`·`PROMPT_*` 0건, `MINE_NONODE` ≤ 5, `MINE_FAR`·`SELL_RANGE`·`MOVE_REACH` ≤ 2와 원인). G-14(폰 에뮬레이터)는 도구로 기기 전환이 안 되면 CEO에게 화면 전환을 요청한다(실폰은 T18M이 필수로 본다). G-11의 표 전환은 QA `tutorialSwitch`로, 재접속 이어하기는 `_Dev` Stop → Play로. G-18의 `_Dev` 왕복과 `deadSessionProbe`는 T07 ProfileStore 판정 '사용 가능' 뒤에만(Studio API 접근은 켜져 있음, 설정을 직접 바꾸지 않는다). G-12 끼임 규칙은 QA `killPlayer`를 같은 자리에서 두 번. 통합 결함은 웨이브 1~3 경로에서 최소 수정(새 기능 금지), 미러·보고. 맵·에셋 결함은 PM을 거쳐 디자인에 요청. 계약(4장)을 바꿔야 하면 멈추고 PM에게. 끝나면 Edit 상태로, CEO 저장과 T18M 게시 준비 완료를 보고. [공통] 계획 8장.
- 승인 기준:
  1. G-01~G-20 통과(증거 첨부) 또는 실패마다 원인·담당·계획
  2. 정직한 15분 2회(지연 없음·네트워크 모사): sec.score ≤ 10, WOULD_ACT 0, 되돌림 0, G-16 항목별 상한표 통과 (SB-EF-01, PR-02)
  3. HANDLER_ERROR·GUARD_ERROR·ECON_INVARIANT·DATA_SANITIZED·MAP_RAY_MISS 증가 0, `hook yielded` 0
  4. 수정 미러 일치, 계약 변경 0

### A-T18M CEO 실폰 점검 1차(코어 빌드)

- 부서 PM·CEO · 웨이브 4 · 의존 T18 · 플레이테스트 아니오(라이브 게시본, Studio 플레이 아님)
- Studio 경로: `ServerScriptService.Server.Tables.Data (ROUND = 0 확인만, PM)`. 게시·저장은 CEO
- 레포 경로: `docs/tests/YYYY-MM-DD-device-check-1.md`
- 브리프: T18 통과 직후, 웨이브 5 편집을 시작하기 전에 코어 빌드를 비공개로 게시해 실폰에서 확인한다. 이 작업 동안 다른 에이전트는 Studio를 고치지 않는다(게시본에 반쯤 된 편집이 섞이지 않게). ① PM이 게시 전 점검(G-28: `ENV = "Test"`, `ROUND = 0`, `TESTLOG_ENABLED = true`, `MODE = "revert"`, `QA_FORCE_LIVE` 제거 확인, `HttpEnabled`·`LoadStringEnabled` 끔, `ProcessReceipt`·광고 0)을 돌리고 CEO에게 저장·비공개 게시를 요청한다. ② CEO가 게시본에 들어가 개발자 콘솔(서버 로그)에서 부팅 줄 `mode=Live env=Test round=0 … qa=absent testlog=on ver=<n>`을 확인하고 PlaceVersion을 알려 준다. ③ CEO가 실폰(가능하면 저사양 안드로이드 1대 + iPhone 1대)으로 10분: G-14b(채굴 버튼 홀드, 점프 버튼·채팅 겹침, 한글 글꼴, 로딩 시간, 맥락 버튼 판매·상점), G-19b(광장 시야 fps, 개발자 콘솔 성능 표시), 나갔다 다시 들어와 이어지는지(G-11 라이브 재접속). ④ 나간 뒤 PM이 `SMT_TestLog`의 `R0/<날짜>/` 키를 읽어 플레이어·서버 기록을 확인한다(G-30, 9.4 읽는 방법). ⑤ CEO가 크리에이터 허브 분석의 오류 보고서에 이 게시본의 클라이언트·서버 오류가 보이는지 확인하고 PM이 R10에 결과를 적는다. 발견한 문제는 PM이 담당(T19 최소 수정, 디자인 요청)을 정한다. 결과 문서에는 기기 종류·결과만 쓰고 계정 정보는 쓰지 않는다. [공통] 계획 8장.
- 승인 기준:
  1. 게시 전 점검표·부팅 줄(`qa=absent`) 확인, PlaceVersion 기록 (SB-EV-11, SB-QA-03, PR-01)
  2. G-14b·G-19b 실폰 결과 기록(기기 2종 권장, 최소 폰 1대)
  3. G-30 TestLog 왕복 성공, 크리에이터 허브 오류 보고서 확인 결과를 R10에 기록
  4. 발견 문제마다 담당·처리 계획

### A-Z1 목표 사다리 14단계(패키지 Z1)

- 부서 개발 · 웨이브 5 · 의존 T18M · 승인 키 `Q1:Z1` · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.ObjectiveLadder`, `ReplicatedStorage.Shared.Strings.Pkg_ObjectiveLadder`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 목표 사다리 14단계(CEO 승인 시만, 제안서 Z1 + 검토 반영). `Config.Package.ObjectiveLadder` = `{ enabled = true, id = 'Ladder14', steps = … }`, 단계 형식은 6.1(웨이브 1 동결). 단계는 제안서 §6.4 `Config.Objectives` 13개 + 12번 `save_300` 뒤에 13번 `save_350`(`Zones.TeaserPeak ≥ 350`, 보상 0, 문구 '포탈까지 코인 350')을 넣고 `save_400`이 14번(보상 5·5·5·5·10·5·15·15·20·5·5·5·0·0 = 100, save_* 판정은 `Zones.TeaserPeak`, 제안서의 `fallbackTag`는 `fallbackKey`). 데이터로 넣을 것: ① 모든 단계 `text = { key = 'obj.<id>' }`, `save_100`~`save_400`은 `altKey = 'obj.<id>.coins'`, `altWhenOff = 'PortalTeaser'`(쇠사슬이 없으면 '코인 n 모으기') ② `side`: `save_100` `{ requires = 'HiddenCaches', key = 'obj.side.cache', resolver = 'HiddenCaches', params = { upTo = 2 } }`, `save_200` upTo 3, `save_300`·`save_350` upTo 4 ③ `skip`: `buy_bag2` TeaserPeak 60, `buy_pick2` 80, `one_hit` 80, `buy_bag3` 160(6.1과 같은 값, 정상 흐름에서는 건너뛰기 0) ④ `save_400`의 `after = { kind = 'portal' }`. `Strings.Pkg_ObjectiveLadder`: 14단계 ko/en과 `altKey` 문구. 상자 힌트 문구는 이 모듈이 아니라 Z5a(`Strings.Pkg_HiddenCaches`)가 갖는다. 서버·클라이언트 코드는 고치지 않는다(T14·T17이 `getObjectives()`·리졸버·`altKey`로 읽는다). 자체 점검(Edit): `getObjectives()` 14단계·`getObjectivesId()` = `Ladder14`, `ConfigCheck.validate(cfg, template)` 빈 결과(경로 규칙·`altWhenOff`·`side.requires` 패키지 id), 문구 키 전부 존재(ko/en), PortalTeaser가 없는 상태와 있는 상태에서 `save_100` 문구가 각각 altKey·key로 풀리는지(T17 순수 함수로), RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. 14단계 합 100·id 중복 0·경로 규칙 통과·`text`/`side`/`skip` 형식 (ConfigCheck)
  2. TeaserPeak 최고치 판정 + `RewardedCoins` 누계라 반복 완료·중복 지급 불가, 표 전환 시나리오 통과 (SB-AC-11, RT-104, PR-10)
  3. 새 리모트·코드 변경 0, 두 모듈 삭제 시 9단계로 복귀, Z2 없이 대체 문구·Z5 없이 보조 줄 없음(G-22)

### A-Z2 쇠사슬 포탈(패키지 Z2)

- 부서 개발 · 웨이브 5 · 의존 T18M · 승인 키 `Q1:Z2` · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.PortalTeaser`, `ReplicatedStorage.Shared.Strings.Pkg_PortalTeaser`, `ServerScriptService.Server.Services.PortalTeaserService`, `StarterPlayer.StarterPlayerScripts.Client.Controllers.PortalTeaserController`, `ServerScriptService.QA.Commands.Pkg_PortalTeaser`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 쇠사슬 포탈(CEO 승인 시만, 제안서 Z2). `Config.Package.PortalTeaser`는 제안서 §6.4 `Config.PortalTeaser` 값 + `enabled = true`. **400과 총 Lv 10은 둘 다 `Config.Zones[2]`(`portalCostCoins`, `requiredTotalLevel`)에서 읽고 패키지 Config에 다시 쓰지 않는다.** `PortalTeaserService`(110): 1초마다 프로필 `Zones.TeaserPeak`와 총 Lv(PassiveStats가 꺼져 있으면 Lv 조건 없음)로 `PortalStage` 0~4, 바뀔 때만 속성, 오를 때 `Notify('chain')`·beat. 4단계에서 포탈 20스터드 안(`MovementService.onSample`의 ok 표본만)이면 계정당 1회 `Seen.PortalRitual`·`Notify('banner')`(**칭호 플래그는 저장하지 않는다**, 2장). 코인은 빼지 않고 존 2 진입은 PlayArea가 계속 막는다. `PortalTeaserController`: 4.7절 Portal2 자식 이름으로 쇠사슬 낙하·`DebrisPool.burst` 불똥·안개 0 → 0.35 → 0.7 → 1·간판·의식 연출, `Sfx.register('chain_snap')`, 접속·스트리밍 재진입 때는 연출 없이 현재 단계. `Strings.Pkg_PortalTeaser`, QA(portalState, setTeaserPeak — Mock·Dev만). 자체 점검(Edit): 단계 계산 순수 함수 사례, Zones[2] 값 읽기, ok가 아닌 표본으로는 의식이 안 됨, RT-57 패턴 `script_grep`. [공통] 계획 8장.
- 승인 기준:
  1. PortalStage는 표시용, 서버는 프로필 값만 판정 (SB-TR-03, RT-107)
  2. 코인을 써도 단계 유지·재접속 유지, 존 2 진입 차단 유지 (SB-MV-05)
  3. 새 C2S 리모트 0, 미공개 존 정보 0 (SB-SV-05), 칭호 저장 0, 모듈 삭제 시 잠긴 자리표시·목표 대체 문구(G-22)

### A-Z3 근력·스피드 자동 성장(패키지 Z3)

- 부서 개발 · 웨이브 5 · 의존 T18M · 승인 키 `Q1:Z3` · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.PassiveStats`, `ReplicatedStorage.Shared.Strings.Pkg_PassiveStats`, `ServerScriptService.Server.Services.PassiveStatsService`, `ServerScriptService.QA.Commands.Pkg_PassiveStats`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 근력·스피드 자동 성장(CEO 승인 시만, 제안서 Z3). `Config.Package.PassiveStats` = `{ enabled = true, requiresActivity = false, tickSeconds = 1 }`. `PassiveStatsService`(100): 서버 시계 1초마다 준비된 플레이어에게 `StatsService.addXp(player, 'Str', x, 'Passive')`와 Spd 같은 양, x = `Config.Formulas.machineXpPerSecond(1)`(숫자를 코드에 쓰지 않는다). requiresActivity면 최근 60초 유효 타격 또는 2스터드 이동(`MovementService.onSample`의 ok 표본)일 때만. `onLevelChanged`로 같은 틱의 두 Lv업을 토스트 하나 `Notify('levelup')`, 첫 Lv업에 1회 설명(`Seen.StatsTip`), beat level. WalkSpeed는 T11 경로(MovementService.refresh → setWalkSpeed)만. 서버가 멈췄다 돌아와도 한 틱에 몰아 주지 않는다(틱당 XP 상한 = 1초분). `Strings.Pkg_PassiveStats`, QA(statsState, setStatXp — Mock·Dev만). 자체 점검(Edit): 공식으로 Lv업 시각 1:20, 2:49, 4:29, 6:22(±5초), **XP 틱당 상한·총 레벨 상한(StatsService 상한) 확인**(RT-105, PR-16), RT-57 패턴 `script_grep`. `requiresActivity` 기본값과 총 레벨 상한은 공개 빌드 전에 다시 정한다(13장 후속 결정 ③). [공통] 계획 8장.
- 승인 기준:
  1. 서버 시계 틱만, XP 틱당 상한·유한·총 레벨 상한 (SB-TR-02, SB-DT-04, RT-105, PR-16)
  2. Lv업 시각 ±5초, Lv업 직후 이동 오탐 0 (SB-MV-01)
  3. 모듈 삭제 시 Lv 1 고정(G-22)

### A-Z4 발견 카드·장소 도장(패키지 Z4)

- 부서 개발 · 웨이브 5 · 의존 T18M · 승인 키 `Q1:Z4` · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.Discovery`, `ReplicatedStorage.Shared.Strings.Pkg_Discovery`, `ServerScriptService.Server.Services.CodexService`, `StarterPlayer.StarterPlayerScripts.Client.Controllers.DiscoveryController`, `ServerScriptService.QA.Commands.Pkg_Discovery`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 발견 카드·장소 도장(CEO 승인 시만, 제안서 Z4를 카드·도장으로 줄임). `Config.Package.Discovery`는 제안서 §6.4 `Config.Discovery` 값 + `enabled = true`(Spire는 `place = 'Spire'`, `oreTitleId`는 넣지 않음). `CodexService`(120): `MiningService.onOreGained`에서 그 광석의 첫 획득이면(블록 밖) `Notify('discover', 'discover.ore', { ore })`·beat. **칭호 `MeadowMiner`는 저장하지 않는다**(기획안이 도감을 출시 빌드에서 뺐고, 2~3주 차 칭호 체계가 `Stats.OreCounts`로 계산한다). `MovementService.onSample`의 ok 표본에서 `PlayArea.bandAt/placeAt`으로 Mid·Deep·Spire 첫 진입이면 `Codex.Places[id] = true`, `Notify('stamp')`, beat. 코인 0. `DiscoveryController`: `ToastController.registerRenderer('discover', …)`로 카드(미리보기는 `Workspace.Nodes`의 같은 OreId 노드를 ViewportFrame에 복제, 없으면 IconKit). 다른 존 광석 정보는 쓰지 않는다. `Strings.Pkg_Discovery`, QA(codexState). 자체 점검(Edit): 장소 판정 순수 함수(도장 3개, 중복 0, ok가 아닌 표본 무시), 칭호 쓰기 0, RT-57 패턴 `script_grep`. 일정이 밀리면 가장 먼저 2주 차로 넘긴다(6.3). [공통] 계획 8장.
- 승인 기준:
  1. 서버 후처리·서버 위치 표본(ok)만으로 판정 (SB-AC-11), Codex.Places 키 3개 고정 (SB-DT-05)
  2. 코인 0, 칭호 저장 0, 미공개 존 정보 0 (SB-SV-05)
  3. 모듈 삭제 시 기본 토스트로 복귀, 오류 0(G-22)

### A-Z5b 숨은 상자 키트(패키지 Z5, 디자인)

- 부서 디자인 · 웨이브 3 · 의존 T05 · 승인 키 `Q1:Z5` · 플레이테스트 아니오
- Studio 경로: `Workspace.Zone1.Secrets`
- 레포 경로: `departments/design/build/45_secrets.luau`, `departments/design/build/99_validate.luau (상자 검사 추가)`, `departments/design/docs/zone1-level-design-z5.md`(부록 파일, PM이 본문에 합친다)
- 브리프: 숨은 상자 키트(패키지 Z5, CEO 승인 시만). 레벨 디자인 본문은 직접 고치지 않고 부록 파일에 쓴다(3장 규칙 7). 새 빌드 스크립트 `45_secrets.luau`(레벨 디자인 §6.3 방식)로 `Workspace.Zone1.Secrets`에 상자 4개: `OakBack`(−74, −22, 큰 참나무 뒤), `NorthEastLedge`(78, −100, 바위 턱 높이 5, 디딤돌 4개 높이 차 ≤ 3), `MidWestShoulder`(−58, −186), `SpireBack`(0, −314). 각 Model은 태그 `Cache`, 속성 `CacheId`, 자식은 4.7절(Chest, Lid, PromptAttachment, Glint1·2), 가림 바위 약 6, 합계 약 50부품. `ProximityPrompt`·스크립트 금지(서버가 만든다). 전부 Anchored, 디딤돌·턱은 `CanQuery = true` + `Ground`/`Structure`, 장식은 충돌·질의 끔, 노드와 8 이상·길 중심선과 12 이상. 99_validate에 상자 검사를 더하고 부록 파일에 절을 쓴다. 자체 점검(Edit): 99_validate 상자 항목, 예산. [공통] 계획 8장.
- 승인 기준:
  1. 상자 4개 이름·위치·자식이 4.7절 그대로, 프롬프트·스크립트 0
  2. 디딤돌 높이 차 ≤ 3, 노드 간격 ≥ 8, 길 ≥ 12, 약 50부품
  3. CanQuery·충돌 태그·Anchored (SB-SV-06, SB-MV-15)

### A-Z5a 숨은 상자 서비스(패키지 Z5, 개발)

- 부서 개발 · 웨이브 5 · 의존 T18M, Z5b · 승인 키 `Q1:Z5` · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.HiddenCaches`, `ReplicatedStorage.Shared.Strings.Pkg_HiddenCaches`, `ServerScriptService.Server.Services.ExploreService`, `ServerScriptService.Server.Tables.Explore`, `StarterPlayer.StarterPlayerScripts.Client.Controllers.ExploreController`, `ServerScriptService.QA.Commands.Pkg_HiddenCaches`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 숨은 상자 서비스(CEO 승인 시만, 제안서 Z5). **공개 모듈과 서버 표를 나눈다**(PR-07): 복제되는 `Config.Package.HiddenCaches`에는 `enabled = true`, 표시용 `ids`(4개), 상자별 힌트 문구 키, `holdSeconds = 1`, `promptDistance = 8`, `visibleFromStep = 'buy_bag2'`만 두고, **금액(5·8·10·12)·`allBonus`·상한 `cap` 40은 서버 전용 `Tables.Explore`(4.6절)에만** 둔다. 금액은 발견한 뒤 `Notify` 매개변수로 본인에게만 간다. `ExploreService`(130): 부팅 때 `Cache` 상자 위치를 서버가 기록하고 `PromptAttachment`에 `ProximityPrompt`(Hold 1, 거리 8)를 만들어 `PromptGuard.bind`(SecurityConfig.Prompt 값, `CACHE_MIN_HOLD`는 T07 확인값 — 0.9 유지로 결정되면 프롬프트 `HoldDuration`을 1.2로)로만 연결. 홀드가 짧아 거절되면 `onReject`에서 `Notify('info', 'cache.retry')`(다시 길게 눌러 보세요). 한 블록: 찾은 상자면 무시, `Explore.Found[id] = true`, 금액(4번째면 + allBonus)을 `cap − CoinsGranted`로 자름, `add(amount, 'Explore')`, `CoinsGranted` 증가. **칭호 `ValleyExplorer`는 저장하지 않는다**(`Explore.Found`로 계산). 블록 밖: 속성 `ExploreMask`, `Notify('cache', key, { coins, found })`, beat, 저장 요청. `ExploreController`: 큐브 회전(FxStepper), 20스터드 안 '띠링'(`Sfx.register`), 찾은 상자는 로컬로 열림·프롬프트 로컬 비활성, `visibleFromStep` 전에는 숨김, **보조 줄 리졸버 등록** `ObjectiveController.registerSideResolver('HiddenCaches', fn)`: `ExploreMask`에서 찾은 수 n과, 정해진 순서(OakBack → NorthEastLedge → MidWestShoulder → SpireBack) 중 `step.side.params.upTo` 안의 첫 미발견 상자의 힌트 키를 돌려준다(`obj.side.cache` + `{ n, hint }`, 다 찾았으면 '숨은 상자 4/4 완료'). 9단계 표의 `save_portal`(upTo 4)에서도 같은 리졸버가 동작한다. `Strings.Pkg_HiddenCaches`(힌트 4줄, 유물 문구 창작, 실존 브랜드·인물 금지, `cache.retry`), QA(cacheState, resetCaches — Mock·Dev만). 클라이언트 로컬 파트는 물리 끔(PR-12). 자체 점검(Edit): 금액 순수 함수(어떤 순서든 합 40, 중복 0), 리졸버 순수 함수(upTo 2·3·4, 다 찾음), 공개 모듈에 금액·상한 0(`script_grep`), RT-57 패턴. [공통] 계획 8장.
- 승인 기준:
  1. 프롬프트는 PromptGuard 순서로만, 짧은 홀드 거절 때 `cache.retry` (SB-RM-12, SB-MV-04, RT-103)
  2. Found와 지급 한 블록, 상자당 1회, 누적 ≤ 40 (SB-AC-09, SB-AC-10, SB-AC-11)
  3. 보상표 서버 전용·공개 모듈엔 id·힌트 키·홀드 값만 (SB-CX-03, PR-07), Found 키 4개 고정 (SB-DT-05), ExploreMask 표시용 (SB-TR-03), 칭호 저장 0
  4. 보조 줄 리졸버가 9·14단계 모두에서 동작, 모듈·키트 삭제 시 보조 줄도 사라지고 오류 0(G-22)

### A-Z6b 시작 펫·알 템플릿(패키지 Z6, 디자인)

- 부서 디자인 · 웨이브 3 · 의존 T05 · 승인 키 `Q1:Z6`(PM 권고: 2주 차) · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Assets.Pets`
- 레포 경로: `departments/design/build/85_pet_starter.luau`, `departments/design/docs/zone1-level-design-z6.md`(부록 파일, PM이 본문에 합친다)
- 브리프: 시작 펫·알 템플릿(패키지 Z6, CEO 승인 시만. PM 권고는 2주 차라 승인 전에는 만들지 않는다). 레벨 디자인 본문 대신 부록 파일에 쓴다(3장 규칙 7). `85_pet_starter.luau`로 `ReplicatedStorage.Assets.Pets`에 `Pet_Common_01`(둥근 카툰 약 11부품, PrimaryPart `Root`, 피벗 바닥 중심)과 `Egg_Starter`(ShellTop, ShellBottom, Base). 전부 Anchored, 충돌·질의·접촉 끔, 스크립트·Sound 없음, 레벨 디자인 팔레트. 부품 이름 표를 부록 파일에 적는다(PetController가 이름으로 움직인다). 자체 점검(Edit): 부품 수·충돌 끔·스크립트 0. [공통] 계획 8장.
- 승인 기준:
  1. Pet_Common_01 약 11부품·Egg_Starter 3부품, 이름 표 문서화
  2. 충돌·질의·접촉 끔, 스크립트·외부 에셋 0 (SB-EV-04)

### A-Z6a 시작 펫 서비스·컨트롤러(패키지 Z6, 개발)

- 부서 개발 · 웨이브 5 · 의존 T18M, Z6b · 승인 키 `Q1:Z6`(PM 권고: 2주 차) · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.StarterPet`, `ReplicatedStorage.Shared.Strings.Pkg_StarterPet`, `ServerScriptService.Server.Services.PetService`, `StarterPlayer.StarterPlayerScripts.Client.Controllers.PetController`, `ServerScriptService.QA.Commands.Pkg_StarterPet`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 시작 펫(CEO 승인 시만, 제안서 Z6. 기획안 '0분: 튜토리얼 펫' 항목. 펫 클라이언트 파트는 물리 끔(PR-12), `pet.hatch` 알림은 `NetClient` 버퍼로 컨트롤러 시작 뒤에 전달된다). `Config.Package.StarterPet`는 제안서 §6.4 `Config.Pets.starter` 값 + `enabled = true`(Rarity는 숫자 1). `PetService`(140): OnPlayerReady에서 `Flags.StarterPetGranted`가 없고 `Pets.Owned`가 비었으면 한 블록에서 제안서 원소 형식 `{ Uid, Kind = 'Starter', ModelId, Rarity, OriginZone, Premium = false, NameId }`로 1마리 추가·장착·`NextUid` +1·플래그, 처음이면 `Notify('info', 'pet.hatch')` 뒤 `Seen.PetHatched`. 속성 `PetsEquipped`(다시 읽지 않음). 용량 보너스 등록 0. `PetController`: 모든 플레이어의 `PetsEquipped`로 `Assets.Pets`의 같은 이름 모델만 로컬 복제, 오른쪽 뒤 3.5스터드 스프링 추적(FxStepper), 반응(파괴 폴짝 초당 ≤ 1, 판매 점프, chain·levelup·discover 한 바퀴), 내 펫만 앞장서기(채굴 중 아니고 안내 대상이 있으면 6스터드 앞), Guide 0이면 따라가기만, `pet.hatch`면 알 1.5초 뒤 부화. `Strings.Pkg_StarterPet`(이름 8개), QA(petState, regrantPet — Mock·Dev만). 자체 점검(Edit): 지급 순수 함수 사례 3개. [공통] 계획 8장.
- 승인 기준:
  1. 펫 원소 형식 고정, 1회 지급, 용량 보너스 0 (SB-DT-09)
  2. 펫은 로컬 사본·출시 모델만·고정 이름·물리 끔 (SB-SV-05, SB-MV-14, PR-12), PetsEquipped 위조 무해 (RT-107)
  3. 모듈·에셋 삭제 시 오류 0(G-22)

### A-Z7 불꽃 연쇄(열기)(패키지 Z7)

- 부서 개발 · 웨이브 5 · 의존 T18M · 승인 키 `Q1:Z7`(PM 권고: 2주 차) · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.FlowChain`, `ReplicatedStorage.Shared.Strings.Pkg_FlowChain`, `StarterPlayer.StarterPlayerScripts.Client.Controllers.HeatController`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 불꽃 연쇄(CEO 승인 시만, 제안서 Z7, 클라이언트 전용. 링·불씨 로컬 파트는 물리 끔(PR-12), 차임은 `Sfx.register`). `Config.Package.FlowChain`은 제안서 §6.4 `Config.Fx.Flow` 값 + `enabled = true`, `othersRadius = 40`. `HeatController`: 내 파괴(`NodeBroken.byUserId`)를 4초 간격 안에서 세고 판매 성공·사망·공백이면 조용히 0. 4·8·12에서 열기 1~3: `HudController.setActionChip('Heat', …)`, 발밑 링·불씨(ClientFx 로컬 파트), 차임, 파괴음은 `MiningFeedback.setBreakPitch('Heat', fn)`. 첫 한 방 전에는 세기만. 첫 열기 말풍선은 세션당 1회(저장 안 함, 새 리모트 금지). 40스터드 안 남의 연쇄는 그 사람 발밑 링만. LowFx면 칩만, 번쩍임 초당 3회 미만. 판매 보너스·서버 상태 0. `Strings.Pkg_FlowChain`. 자체 점검(Edit): 연쇄 카운터 순수 함수(간격·리셋·단계). [공통] 계획 8장.
- 승인 기준:
  1. 서버 상태·리모트·판매 보너스 0 (SB-TR-03, SB-CX-05)
  2. 4·8·12 단계·리셋 규칙, LowFx는 칩만
  3. 모듈 삭제 시 오류 0(G-22)

### A-Z8b 자루 템플릿(패키지 Z8, 디자인)

- 부서 디자인 · 웨이브 3 · 의존 T05 · 승인 키 `Q1:Z8`(PM 권고: 2주 차) · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Assets.Fx`
- 레포 경로: `departments/design/build/86_fx_bagsack.luau`
- 브리프: 자루 템플릿(패키지 Z8, CEO 승인 시만. PM 권고는 2주 차라 승인 전에는 만들지 않는다). `86_fx_bagsack.luau`로 `ReplicatedStorage.Assets.Fx.BagSack`(6부품: Body(Ball, PrimaryPart), Neck, Knot, Strap1, Strap2, OreChunk). Massless, Anchored 끔(캐릭터에 용접), 충돌·질의·접촉 끔, WeldConstraint로 Body에 연결, Body에 Attachment `BackAttach`. 색은 중립(클라이언트가 단계별로 바꾼다). 자체 점검(Edit): 6부품·용접 연결·충돌 끔. [공통] 계획 8장.
- 승인 기준:
  1. BagSack 6부품·이름 고정·Massless·충돌 끔·용접 100%
  2. 스크립트·외부 에셋 0 (SB-EV-04)

### A-Z8a 보이는 가방 컨트롤러(패키지 Z8, 개발)

- 부서 개발 · 웨이브 5 · 의존 T18M, Z8b · 승인 키 `Q1:Z8`(PM 권고: 2주 차) · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.BagVisual`, `StarterPlayer.StarterPlayerScripts.Client.Controllers.BagVisualController`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 보이는 가방(CEO 승인 시만, 제안서 Z8, 클라이언트 전용. 복제한 자루 파트는 물리 끔·Massless(PR-12), `bag_pop`·`bag_relief`는 `Sfx.register`). `Config.Package.BagVisual`은 제안서 §6.4 `Config.Fx.BagVisual` 값 + `enabled = true`, `tierColors = { 'Cream', 'Blue', 'Brown' }`. `BagVisualController`: 모든 플레이어의 `BagKg/BagCapacity/BagTier/BagFull`로 `Assets.Fx.BagSack`을 로컬 복제해 캐릭터 `BodyBackAttachment`에 붙이고, 적재율 4단계 크기, 90% 이상이면 걸을 때 출렁(FxStepper), 가득 순간 팝·`bag_pop`·땀방울(배너와 같은 프레임), 판매 후 홀쭉·`bag_relief`. 카메라는 건드리지 않는다. 부품 ≤ 35. 자체 점검(Edit): 단계·크기 순수 함수. [공통] 계획 8장.
- 승인 기준:
  1. 클라이언트 전용, 서버 상태 0, 자루 파트 물리 끔 (SB-CX-05, SB-MV-14, PR-12)
  2. 4단계 크기·팝이 가득 배너와 같은 프레임, 부품 ≤ 35
  3. 모듈·에셋 삭제 시 오류 0(G-22)

### A-Z9 깎여 나가는 광석(패키지 Z9)

- 부서 개발 · 웨이브 5 · 의존 T18M · 승인 키 `Q1:Z9`(PM 권고: 2주 차) · 플레이테스트 아니오
- Studio 경로: `ReplicatedStorage.Shared.Config.Package.StagedBreak`, `StarterPlayer.StarterPlayerScripts.Client.Controllers.NodeStageFx`
- 레포 경로: `departments/dev/src/ (위 경로 미러)`
- 브리프: 깎여 나가는 광석(CEO 승인 시만, 제안서 Z9, 클라이언트 전용). `Config.Package.StagedBreak`는 제안서 §6.4 `Config.Fx.StagedBreak` 값 + `enabled = true`. `NodeStageFx`: 40스터드 안 `OreNode`의 `Hp/MaxHp`가 임계를 처음 넘으면 이름 붙은 부품을 0.12초에 작아지며 숨기고 `DebrisPool.burst` 2~3개, 노드 크기 `1 − 0.05 × 단계`(로컬). LowFx면 디브리 절반·크기 변화 없음. 리스폰 노드는 새 복제라 복원 코드가 없다. 판정과 무관, 난수는 math.random. 자체 점검(Edit): 임계 단계 순수 함수. [공통] 계획 8장.
- 승인 기준:
  1. 클라이언트 전용, 판정 무관 (SB-CX-05)
  2. 광석별 임계·부품 숨김·LowFx 규칙
  3. 모듈 삭제 시 오류 0(G-22)

### A-T19 최종 통합 플레이테스트·15분 리허설

- 부서 개발 · 웨이브 6 · 의존 T18M + 승인된 Z 작업(`dependsOnIfApproved`: Z1, Z2, Z3, Z4, Z5a, Z6a, Z7, Z8a, Z9) · 플레이테스트 예
- Studio 경로: `ServerScriptService.Server (통합 결함 수정만)`, `ServerScriptService.QA`, `StarterPlayer.StarterPlayerScripts.Client`, `ReplicatedStorage.Shared`
- 레포 경로: `departments/dev/src/ (수정한 파일만)`, `departments/security/requirements/client-allowlist.txt (PM 승인 뒤 갱신)`, `departments/security/redteam/results/YYYY-MM-DD-replication-dump.txt`, `docs/tests/YYYY-MM-DD-rehearsal.md`
- 브리프: 최종 통합 플레이테스트와 15분 리허설(웨이브 5 완료 뒤 한 에이전트). 승인 상태가 `approved`가 아닌 Z 작업은 빼고 본다. 계획 9장 G-01~G-30을 확인한다: 코어 재확인(T18M에서 나온 문제의 최소 수정 포함), 승인 패키지 동작(G-21), **승인 항목마다 한 번씩** 모듈을 잠시 빼고 부팅·루프·목표 카드 확인 후 원복(G-22, Z1·Z2·Z3·Z5 필수, 'Z1 없이 Z5'·'Z2 없이 Z1' 조합 포함), 15분 타임라인(G-23), F5 로그(G-24), 2인 시험(G-25), 30분 연속(G-26), 플레이 중 복제 목록 덤프와 허용 목록 대조(G-27, `Package:<Id>` 구간은 승인된 것만, 차이는 PM 승인 뒤 갱신), 게시 전 점검(G-28), 종료 보존(G-29: `_Dev`에서 Stop 뒤 `readStored`로 `Security.Sessions`·점수 이월), G-16 재확인(T18에서 네트워크 모사가 BLOCKED였으면 여기서). **리허설 방법(G-23)**: ① 가능하면 CEO 사람 리허설 1회 — CEO가 Studio Play로 처음 하는 사람처럼 15분(에이전트는 Server 데이터모델에서 `TestLog.dump`·`[SMT][Beat]`를 모은다) ② 에이전트 리허설 1회 — `character_navigation`으로 목표 안내를 따라 걷고, 채광은 정상 입력(마우스 홀드 또는 Client에서 `MiningInput.setHeld`), 판매·구매는 정상 리모트만, 행동 사이에 대기를 넣어 목표 효율 0.85에 맞춘다(QA로 시간을 당기지 않는다). 둘 다 실측 효율 e(모델 이상 트립 시간 ÷ 실측 트립 시간 중앙값)를 구하고 `python -I sim/first15.py --eff e` 타임라인과 비교한다: 비트 ±30%, 최대 간격 ≤ 150초, 90초 넘는 간격 ≤ 3번. **2인 시험(G-25)**: PM을 거쳐 CEO에게 Studio '테스트 > 클라이언트 및 서버'(2~3명) 시작을 요청하고 Server·Client 데이터모델로 관측한다. 관측할 수 없으면 BLOCKED로 적고 항목(HP 공유, 1회 지급, 서로 통과, 판매·구매 독립)을 T21 사전 점검의 CEO 수동 점검표로 넘긴다. 결함은 최소 수정(새 기능 금지), 미러·보고. CEO가 할 일(저장, 테스트 게시, 테스터 모집·접근, 두 기기 RT-48·49·92, 수동 설정 Q13, Q19 판단 자료: G-16 결과)을 정리해 PM에게 넘긴다. 끝나면 Edit 상태로. [공통] 계획 8장.
- 승인 기준:
  1. 9장 G-01~G-30(T18M 몫 제외) 통과(증거) 또는 실패마다 원인·담당·결정
  2. 리허설 실측 효율 기준 타임라인 비트 ±30%, 최대 간격 ≤ 150초, 90초 초과 ≤ 3번
  3. G-22 항목마다 통과, 복제 목록 = 허용 목록(구간 대조, 차이 0 또는 PM 승인 갱신) (SB-SV-04)
  4. 게시 전 점검표 완료 (SB-EV-11), 종료 보존 G-29, 수정 미러 일치

### A-T20 레드팀 실행(보안 게이트 2)

- 부서 정보보안 · 웨이브 7 · 의존 T19, T07 · 플레이테스트 예
- Studio 경로: 없음(Studio 변경 없음)
- 레포 경로: `departments/security/redteam/results/YYYY-MM-DD-run-01.md`, `departments/security/reviews/YYYY-MM-DD-gate2-verdict.md`
- 브리프: 레드팀 실행 = 보안 게이트 2(T19 통과 뒤 혼자). T07의 레드팀 계획 v1.1 벡터를 계획 10장 표대로 돌린다(확장 케이스: RT-89 정체 3.5~6초, RT-103 지연 정상 사례, RT-104 표 전환, RT-50 세션 요약 보존, RT-93(b) 두 정책, Z5 미승인이면 `promptProbe`). 이동·제재 케이스는 QA `setMode`로 revert와 kick(Studio 드라이런) 두 모드. 공격은 플레이 중 Client 데이터모델 `execute_luau`(리모트 직접 호출, 인자 변조, 속성 변경, 캐릭터 이동)로 하고 판정은 서버 관측(`state`, `[SEC]` 총 카운트)으로 한다. Studio 스크립트는 고치지 않고 결함은 목록으로 남긴다. 케이스마다 PASS/FAIL/N/A/BLOCKED와 증거를 결과 파일에 적는다. N/A: RT-11, RT-62(a). 부재 PASS: RT-55, RT-95. 수동·BLOCKED 허용: RT-48·49·92(CEO 두 기기, 같은 날), RT-63, RT-59m, RT-65. RT-48a는 BLOCKED 불가(같은 서버 안 이중 세션 증명). 서버 크기는 `open_cloud_invoke` GET으로(RT-98). 노출 점검 CE-1~CE-5. 마지막에 합격 판정과 FAIL마다 등급·담당·기한. 치명·높음 FAIL이 있으면 판정 파일에 'T20F 필요'와 FAIL 케이스 목록을 적는다(10장 FAIL 루프). 결과 문서에 UserId 원문은 쓰지 않는다. [공통] 계획 8장.
- 승인 기준:
  1. 10장 케이스 전부 판정·증거 기록, 결과 파일 작성
  2. 치명·높음 케이스 PASS(또는 PM 승인 N/A) — 아니면 T20F 대상 목록, RT-48a·RT-85·RT-86 PASS
  3. 오탐 시험 RT-39·40·89(확장 포함)·90·91·66 PASS
  4. 공통 PASS: 서버 오류 0, 숨은 오류 카운트 증가 0(주입 케이스 제외), Studio 스크립트 변경 0

### A-T20F 레드팀 결함 수정(조건부)

- 부서 개발 · 웨이브 8 · 의존 T20 · 조건: T20 판정에 치명·높음 FAIL이 있을 때만 · 플레이테스트 예
- Studio 경로: `ServerScriptService.Server (FAIL 결함 수정만)`, `ServerScriptService.QA`, `StarterPlayer.StarterPlayerScripts.Client`, `ReplicatedStorage.Shared`
- 레포 경로: `departments/dev/src/ (수정한 파일만)`
- 브리프: T20(또는 직전 T20R) 판정 파일의 치명·높음 FAIL 케이스만 고친다(새 기능·계약 변경 금지, 바꿔야 하면 PM에게). 결함마다 ① 원인(파일·함수) ② 최소 수정 ③ 그 RT 케이스를 Client 데이터모델에서 다시 재현해 서버가 막는지 ④ 회귀 묶음(G-01, G-16 항목별 상한, G-17, 공통 PASS)을 플레이테스트로 확인한다. 수정은 미러하고, 수정 목록과 재현 결과를 정보보안팀(T20R)에게 넘긴다. 중간·낮음 FAIL은 기한을 정한 결함 목록에만 남긴다. 루프는 최대 2바퀴이고, 두 바퀴째 FAIL이면 PM이 CEO에게 일정·범위를 묻는다. 끝나면 Edit 상태로. [공통] 계획 8장.
- 승인 기준:
  1. 치명·높음 FAIL마다 원인·수정·자체 재현 PASS
  2. 회귀 묶음 통과(G-01, G-16, G-17, 공통 PASS)
  3. 계약 변경 0, 수정 미러 일치, RT-57 패턴 0건

### A-T20R 레드팀 재시험(조건부)

- 부서 정보보안 · 웨이브 9 · 의존 T20F · 조건: T20F를 실행했을 때만 · 플레이테스트 예
- Studio 경로: 없음(Studio 변경 없음)
- 레포 경로: `departments/security/redteam/results/YYYY-MM-DD-run-02.md`(두 바퀴째는 `run-03`), `departments/security/reviews/YYYY-MM-DD-gate2-verdict.md`(갱신)
- 브리프: T20F가 고친 FAIL 케이스를 다시 돌리고, 회귀 묶음(공통 PASS, 오탐 시험 RT-39·40·89·90·91·66, 고친 모듈에 걸린 케이스)을 함께 돌린다. 판정 규칙은 T20과 같다. 다시 FAIL이면 'T20F 필요'를 적고 루프를 한 번 더 돈다(최대 2바퀴). PASS면 게이트 2 판정 파일을 '통과'로 갱신한다. [공통] 계획 8장.
- 승인 기준:
  1. 고친 케이스 전부 PASS, 회귀 묶음 PASS
  2. 게이트 2 판정 파일 갱신(통과 또는 다음 루프)
  3. Studio 스크립트 변경 0

### A-T21 15분 테스트 실행·판정

- 부서 PM·CEO · 웨이브 10 · 의존 T20, T18M(+ 실행됐다면 T20R) · 조건: 게이트 2 판정 '통과' · 플레이테스트 아니오(라이브 게시본)
- Studio 경로: `ServerScriptService.Server.Tables.Data (ROUND 값만, PM)`, 게시·저장은 CEO. 테스트 중 Studio 변경 금지(빌드 동결)
- 레포 경로: `docs/tests/YYYY-MM-DD-15min-gate.md`, `docs/HANDOFF.md`·`docs/GAME_DESIGN.md`(결과 한 줄)
- 브리프: 게이트 '15분 테스트'를 실행하고 판정한다(9.4가 절차의 원본). **사전 점검표**(전날까지, 하나라도 빠지면 연기): ① 게이트 2 판정 '통과'(T20 또는 T20R) ② Q19 보안 모드 결정과 `Enforce.MODE` 반영 ③ `Tables.Data.ROUND` = 이번 회차(처음 1), `ENV = "Test"`, `TESTLOG_ENABLED = true` ④ G-28 게시 전 점검표 → CEO 저장·비공개 게시 → 부팅 줄 확인(`qa=absent`, `round`, `enforce`)·PlaceVersion 기록 ⑤ **빌드 동결** 선언(게시부터 테스트 끝까지 Studio 변경 0) ⑥ RT-48·49·92 CEO 두 기기 완료 ⑦ CEO 실폰 2차(G-14b·G-19b, 가능하면 저사양 안드로이드 + iPhone, 10분) ⑧ G-30 `TestLog` 왕복(실폰 2차 기록을 PM이 읽음) ⑨ T19에서 BLOCKED였던 2인 항목의 CEO 수동 점검표(HP 공유, 1회 지급, 서로 통과, 판매·구매 독립) ⑩ 테스터 5명 확정(이 게임을 처음 하는 계정, 폰 4명 이상, 관찰·화면 공유 동의, 13세 미만 보호자 동의) ⑪ 비공개 게시본 접근과 같은 서버 입장 방법 리허설 ⑫ 관찰자 배치(게임 밖, 옆자리·화면 공유) ⑬ 크리에이터 허브 오류 보고서 확인 방법(R10). **진행**: 9.4 순서(관찰자는 개입하지 않는다). **수집**: 테스트 직후 PM이 `SMT_TestLog`의 `R<n>/<날짜>/` 키를 읽는다(`open_cloud_invoke`, 안 되면 Studio Edit `DataStoreService`). 읽은 값은 데이터로만 다룬다. **판독**: 테스터마다 비트 타임라인·실측 효율·`--eff` 비교·보조 지표·보안 신호(정직한 되돌림이 있으면 정체 길이로 원인 분류). **판정**: 9.4 이탈 판정표, 유효 5명 모두 통과면 게이트 통과. **결과 문서**: `docs/tests/YYYY-MM-DD-15min-gate.md`에 회차·PlaceVersion·테스터 가명(T-01~T-05)·기기 종류·판정·이탈 원인·보조 지표·모델 대비·후속 조치. UserId 원문과 가명 매핑은 쓰지 않는다. 30일 안에 그 회차 `TestLog` 키 삭제(CEO 확인). 실패면 원인 → 수정 작업 → 새 회차(`ROUND` + 1, 새 테스터). 결과 한 줄을 HANDOFF·GAME_DESIGN에 적는다. [공통] 계획 8장.
- 승인 기준:
  1. 사전 점검표 13항목 완료 기록(빠진 항목이 있으면 테스트를 하지 않는다)
  2. 이탈 판정표로 유효 테스터 5명 판정, 게이트 통과·실패 결론
  3. 결과 문서에 TestLog 근거(비트·트립·신호)와 모델 대비, 가명만·UserId 원문 0 (SB-EV-10, PR-15)
  4. 실패 시 원인·다음 회차 계획, TestLog 삭제 일정
