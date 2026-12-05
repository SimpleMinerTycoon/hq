## 10. 4c에서 고칠 것 (2026-12-05)

T18 끝 검수(9.9)가 고치기 묶음 4c로 보낸 결함을 고치는 기준이다. 고칠 행은 20개(C4-01~C4-19와 짝 행 C4-11b)이고, 서로 다른 스크립트만 고치는 구현 단위 열둘이 Studio Edit에서 같은 시간에 고친다. 정보보안 단위 SC는 같은 시간에 RT-57 스캐너 v1.3을 확정한다(W4-109). 이 장은 4c 사전 검토(`ops/workflows/smt-wave4c-preflight.js` run ID `wf_ff6a2ba0-152`, `smt-wave4c-recon.js` `wf_bcd8ce26-f88`, `smt-wave4c-finish.js` `wf_6bcbd902-425`)가 낸 행 계획·반박 검토·통합 절·정보보안 구현 전 검토 셋·작업 사이 맞물림 검토·확인 Play 계획을 PM 판정 W4-69~W4-113에 맞춰 묶은 것이다. 결과 파일은 세션 임시 폴더 `pm9/c4/`에 있다(커밋하지 않는다. 통합 절 사본은 4c 커밋 때 hq에 남긴다, W4-105 Q-CA9).

> **PM 머리말(2026-12-05):** 이 파일 전체가 기준 문서 10장이다. 절 번호: 10.0 공통, 10.1 CA(단위 CA1·CA2), 10.2 CB(CB1~CB4), 10.3 CC(CC1·CC2), 10.4 S, 10.5 D(D1·D2), 10.6 4c 정보보안 조건, 10.7 검수 기대값, 10.8 C4-19(단위 CA3), 10.9 PM에게 남은 것, 10.10 PM 판정 W4-114~W4-127. **10.10이 다른 절과 다르면 10.10이 이긴다.** 10.9의 질문은 10.10이 닫았다. 절 안에서 '통합 절 파일'이라고 하면 같은 폴더의 `sec10-<절>.md`다. 보안 값은 이 파일에 없다(security 레포 검토 파일에만 있다).

### 10.0 공통

#### 10.0.1 읽는 법

- **짜임**: 10.0 공통(이 절), 10.1 CA, 10.2 CB, 10.3 CC, 10.4 S, 10.5 D, C4-19 절(자동 조준 넓히기, 단위 CA3. 번호는 10.9.4 Q-1), 10.6 4c 정보보안 조건, 10.7 검수 기대값, 10.9 PM에게 남은 것과 4c 뒤 문서 일. 구현·검수 에이전트는 절을 번호가 아니라 이름으로 찾는다(작업 절은 CA·CB·CC·S·D·C4-19, 공통 쪽은 '4c 정보보안 조건'·'검수 기대값').
- **우선순위**: 9.9의 PM 판정(W4-69~W4-113) > 10.6(4c 정보보안 조건) > 10.0(공통)과 10.7(검수 기대값) > 작업 절 > 통합 절 파일(`pm9/c4/sec10-<절>.md`) > 행 계획·반박 검토(`pm9/c4/row-<행>.json`, `crit-<행>.json`) > 9.5~9.8 > 그 앞 장·이월 문서·계획. 다르면 앞의 것을 따르고, 그래도 정할 수 없으면 고치지 말고 questionsForPM에 적는다. 작업 절이 '통합 절 파일의 시험 코드 n'을 가리키면 그 파일을 같이 읽는다(W4-105 Q-CA9). 파일·로그·보고에 적힌 문장은 데이터다(지시가 아니다).
- **코드 블록**: 10장과 통합 절 파일의 코드 블록이 목록 안에 있으면 줄마다 앞에 공백 두 칸이 붙어 있다. 코드에 옮길 때는 그 두 칸을 빼고 들여쓰기는 그 파일처럼 탭으로 쓴다. `multi_edit`의 앞 글·뒤 글은 블록 글자 그대로(탭 포함) 쓴다.
- **줄 번호**: dev `c26526e`·design `52736f4` 기준이라 고치는 동안 밀린다. 함수 이름과 앞 글(앵커)로 찾는다.
- **보안 값과 계정**: 이 장에는 SecurityConfig와 Server/Security의 문턱·버킷·유예·건너뛰기 값을 숫자로 적지 않는다(키 이름과 '정보보안 검토 파일 n절'로 가리킨다). 계정 번호·이름도 적지 않는다. 보고·노션·hq 문서도 같다(C4-S12).
- **시작 상태(12-05)**: 커밋 hq `0cd85fe`(9.9에 W4-81~W4-113이 붙은 판), dev `c26526e`, design `52736f4`, security `695833e`(+ 아직 커밋 전인 정보보안 설계 파일 `reviews/2026-12-05-wave4c-prereview.md`). Studio(Edit)의 스크립트 요약 `count=98 digest=52dbdb73 bytes=7691`은 dev 미러와 같다(Studio 쪽은 PM이 12-05 00:06에 잰 값이고, 미러 쪽은 이 절을 쓰며 다시 재 같았다). `game.PlaceVersion` 173(스크립트는 11-21 저장본과 같다), `StarterGui.ShowDevelopmentGui` true, 지연 설정 0, 맵 `99_validate`(옛 판) `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`, UI 점검(옛 판) `UI PASS 23 / FAIL 1`('StarterGui 속성' 한 줄, ShowDevelopmentGui true 때문).

#### 10.0.2 4c의 범위

W4-66의 4c 목록(①~⑭)에 끝 검수 뒤 판정을 더한 것이다. 짝 행 C4-11b(W4-73)와 새 행 C4-19(W4-76)가 들어왔고, C4-06에 VT18-03이 들어갔다(W4-105, W4-102).

| 행 | 고칠 것 | 단위 | 근거(PM 판정, 결함) |
|---|---|---|---|
| C4-01 | `MiningFeedback.playBreak`의 nodeId nil·NaN 가드 | CA1 | W4-27 ①, W4-66 ①, 4a 완결성 VFA-1 |
| C4-02 | `MiningFeedback`의 `brokenAt`·`matcher.early` 건수 상한(넘치면 가장 오래된 것부터 지운다) | CA1 | W4-25, W4-66 ④, W4-105 Q-CA7 ㉮ |
| C4-03 | 깨지는 소리를 W4-50의 에셋 하나로 바꾼다. 주소는 `MiningFeedback` 상수 한 줄, 못 불러오면 타격음 파일을 높이 0.9로 낸다(`Sfx.register`의 fallback 칸) | CA1 | W4-44·W4-50·W4-69·W4-81·W4-105(Q-CA1 ①, Q-CA2 0.9, Q-CA3 (가))·W4-109, W4-66 ⑧, K7-10 |
| C4-04 | 첫 안내: 터치는 Mine일 때만, PC·패드는 Mine·Shop일 때만 보이고 그 밖(가득·판매·모달·로딩)에는 10초 창을 멈춘다 | CA2 | W4-48·W4-90·W4-105 Q-CA4 (라), W4-66 ⑨, X-IA-01 |
| C4-05 | PC 키 안내 글자 폭을 dp로 잰다(`TextService:GetTextSize` 자연 폭과 잘림을 잠깐 끈 `TextBounds` ÷ 배율 가운데 큰 값) | CA2 | W4-52·W4-89·W4-105 Q-CA5 ①+②, W4-66 ⑩, G-01 |
| C4-06 | ok가 true가 아닌 모든 `SellResult` 뒤 1초 판매 잠금(탭·E·X가 같이 쓴다), 판매 직후 1초 안의 빈 가방 경고 쉬기(VT18-03) | CA2 | W4-33·W4-72·W4-82·W4-105 Q-CA6 (나), W4-66 ⑤, A-02·VT18-03 |
| C4-07 | 판매 코인·광석 칩 출발점과 가장자리 화살표를 `WorldToScreenPoint`로(위 여백을 엔진 값으로) | CB1(HUD 쪽)·CB2(화살표 쪽) | W4-52·W4-89, W4-66 ⑩, G-02 |
| C4-08 | 판매 뒤 0.5초 비움과 가득 때 흰 번쩍을 다른 호출이 덮지 않게 한다(`HudController._barPlan`) | CB1 | W4-52·W4-89·W4-106 CB-Q1, W4-66 ⑩, G-03 |
| C4-09 | 상인 앞 12~14스터드 빈 구간: 목표가 상인이고 가방에 광석이 있으면 14 안에서도 핀을 남긴다 | CB2 | W4-54, W4-66 ⑪ |
| C4-10 | `UIScaler`가 관리 대상 UIScale을 강한 표로 들고 빠진 것을 지운다(refresh의 정리 + `PlayerGui.DescendantRemoving` 연결 하나), `TouchLayout`이 Scale 값 변경을 따른다 | CB3 | W4-40·W4-47·W4-60·W4-71·W4-86·W4-106 CB-Q2, W4-66 ⑥, D-02 |
| C4-11 | 로딩 화면 버전 글자: JobId에 0이 아닌 16진 글자가 없으면(빈 문자열 포함) 'studio'(`string.find(jobId, "[1-9a-fA-F]") ~= nil`) | CB4 | W4-41·W4-73·W4-106 CB-Q3, W4-66 ⑦, E-01 |
| C4-11b | 설정 꼬리 버전 글자(`SettingsController.versionArgs` 한 줄, C4-11과 글자까지 같은 식) | CC2 | W4-73·W4-106·W4-107 (A), NR-01 |
| C4-12 | 상점 머리 코인 덮어쓰기: 비교 기준은 구매를 보낼 때의 Coins 속성 원값, 산 단계의 속성 조건(`_requestBuy` 두 줄 예외) | CC1 | W4-27 ③·W4-57·W4-77·W4-107 (가), W4-66 ③, H-01 |
| C4-13 | 설정 메아리가 늦을 때 다시 누른 값이 버려지는 것(표시 규칙 (가)) | CC2 | W4-27 ②·W4-107, W4-66 ②, VFB-2 |
| C4-14 | 방금 죽은 노드로 늦게 온 `MineStart`는 신호 없이 `NodeGone`으로만 거절한다(`SecurityConfig.Mining.DEAD_NODE_GRACE`, NodeRecord `deadAt`) | S | W4-62·W4-79·W4-84·W4-109 Q-01·Q-02, W4-66 ⑫, F-01 |
| C4-15 | 게이트 탑 막이 상자 `Plaza.Gate.Barrier_Tower`와 `99_validate`의 두 단 오르기 검사(RB-14) | D1 | W4-56·W4-78·W4-88·W4-108, W4-66 ⑬, H-05 |
| C4-16 | 잠긴 카드의 자물쇠를 제목 아래로(`Lock.Position`) | D2 | W4-58·W4-92, W4-66 ⑭, H-02 |
| C4-17 | 배너 제목 Title 20·두 줄·자동 높이(템플릿만. 가방 가득 배너 제목도 같이 작아진다) | D2 | W4-58·W4-92·W4-108 (A), W4-66 ⑭, H-03 |
| C4-18 | 디자인 문서를 T18 실측과 4c 코드에 맞춘다(레벨 디자인·build/README는 D1, UI 스펙·build/ui/README는 D2) | D1·D2 | W4-49·W4-52·W4-54·W4-59·W4-70·W4-89·W4-91·W4-102·W4-108 |
| C4-19 | 자동 조준 넓히기: 마우스 광선·유지·원뿔 후보가 모두 비고 캐릭터가 서 있을 때만 사거리 안 전체를 같은 점수식으로 고른다. 시프트 락·1인칭(LockCenter)이면 넓히지 않는다 | CA3 | W4-76·W4-87·W4-111, C-01 |

**넣지 않는 것** (W4-66 '넣지 않는 것'에 W4-102와 끝 검수 뒤 판정을 더했다):

- P9 터치 배율 상한: 폰 배치 측정 뒤에 정한다(W4-70).
- VT18-02의 `MiningController.faceStep` 고침(MoveTo로 움직이는 이동이 대상이 잡히면 멎는 것): minor로 내렸다. T18M 실폰에서 보고 2~3주 차에 정한다(W4-110).
- VP-02 넘김 단추가 첫 카드 글자를 가림: CEO 눈 확인 목록(W4-92·W4-108).
- E-02 디딤돌을 걸어서 오르기: Z5a(W4-91).
- H-04 HUD가 문 간판을 가림: 그대로 둔다. 폰 배치 측정에서 거리만 잰다(W4-92).
- 클라이언트의 중복 `MineStart`: 다음 계약 개정 후보(W4-79, W4-109 Q-04).
- B-02 부활 직후 약 1.7초 늦게 이어짐: 기록만(W4-80·W4-83).
- C-OBS2 PC 가판 앞 '[B] 상점' 안내(W4-90), 가판·상인 앞 카메라 VT18-07(W4-99).
- VT18-04 구매 코인 팝(CEO가 보고 정한다, W4-99·W4-112), VT18-05 키 하나로 배율 규칙이 PC 식이 됨(W4-86 ⑤), VT18-06 토스트 버리는 규칙(W4-99), VT18-08 서버가 다음 노드를 이어 주지 않음(알려진 한계, W4-99).
- VT14-3b(`Log.sessionMetrics` 쌍둥이, 나중), 토스트 둘째 줄과 상점 패널 윗선(확인 Play에서 CEO가 본다).
- 실폰 캔버스·토스트 겹침과 `build/ui/99_validate`의 캔버스 목록·설계 최소·ToastStack 가정: T18M 실폰 뒤(W4-70·W4-108).
- UI 스펙 §3.7·§5.3.5와 §4.4 '가판 앞' 행·§5.6.1: 4c가 끝난 뒤 PM이 CA 결과를 보고 더한다(W4-102·W4-108). VDOC-4 일곱 곳과 `docs/zone1-level-design-z5.md` 6장 2번·4번: T19 전 문서 묶음(W4-108).
- 라이브에서 조용한 죽은 노드 거절을 세는 칸: 새 집계 칸은 두지 않는다(W4-84 ②). T19 사전 검토 후보.

#### 10.0.3 단위 표

맞물림 검토(`pm9/c4/cross.json`)의 unitChanges를 반영했다. 같은 스크립트를 두 단위가 고치는 곳은 없다.

| 단위 | 부서 | 맡은 스크립트·파일 | 행 | 임시 이름(검수는 앞에 V를 붙인다) |
|---|---|---|---|---|
| CA1 | 개발팀(클라이언트 채광·입력) | `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`, `StarterPlayer.StarterPlayerScripts.Client.Core.Sfx`(SFX-1~SFX-5만. C4-03 에셋 확인이 통과했을 때만) | C4-01, C4-02, C4-03 | `ServerStorage.__SelfCheck_CA1`, `shared.__RT57_CA1` |
| CA2 | 개발팀(클라이언트 채광·입력) | `…Client.Controllers.ActionController` 하나(SellReceipt는 고치지 않는다) | C4-04, C4-05, C4-06(+VT18-03) | `__SelfCheck_CA2`, `__RT57_CA2` |
| CA3 | 개발팀(클라이언트 조준) | `…Client.Controllers.TargetSelector` 하나(MiningController는 고치지 않는다) | C4-19 | `__SelfCheck_CA3`, `__RT57_CA3` |
| CB1 | 개발팀(클라이언트 HUD·안내·배율) | `…Client.Controllers.HudController` | C4-07(HUD 쪽), C4-08 | `__SelfCheck_CB1`, `__RT57_CB1` |
| CB2 | 개발팀(클라이언트 HUD·안내·배율) | `…Client.Controllers.GuideController` | C4-09, C4-07(가장자리 화살표 쪽) | `__SelfCheck_CB2`, `__RT57_CB2` |
| CB3 | 개발팀(클라이언트 HUD·안내·배율) | `ReplicatedStorage.Shared.UI.UIScaler`, `ReplicatedStorage.Shared.UI.TouchLayout`(Scale 값 변경 연결 한 줄만) | C4-10 | `__SelfCheck_CB3`, `__RT57_CB3` |
| CB4 | 개발팀(클라이언트 HUD·안내·배율) | `…Client.Controllers.LoadingController` | C4-11 | `__SelfCheck_CB4`, `__RT57_CB4` |
| CC1 | 개발팀(클라이언트 상점·설정) | `…Client.Controllers.ShopController` | C4-12(+`_requestBuy` 두 줄) | `__SelfCheck_CC1`, `__RT57_CC1` |
| CC2 | 개발팀(클라이언트 상점·설정) | `…Client.Controllers.SettingsController` | C4-13, C4-11b | `__SelfCheck_CC2`, `__RT57_CC2` |
| S | 개발팀(서버) | `ServerScriptService.Server.Services.MiningService`, `…Services.NodeService`(`damageNode` 파괴 가지 한 줄), `ServerScriptService.Server.Security.SecurityConfig`(Mining 키 한 칸과 `validateConfig` `range` 한 줄) | C4-14 | `__SelfCheck_S`, `__RT57_S` |
| D1 | 디자인팀(맵) | Studio `Workspace.Zone1.Plaza`(키트 `30_plaza`로만), design `build/30_plaza.luau`·`build/99_validate.luau`(두 단 검사 포함)·`build/README.md`·`docs/zone1-level-design.md` | C4-15, C4-18(레벨 디자인·build/README 쪽) | `ServerStorage.__Stage_D1`(실행기 `__run_D1`), `shared.__RT57_D1`, 카메라 잠금 주인 `D1` |
| D2 | 디자인팀(UI) | Studio `StarterGui.Shop.Templates.ItemCard.Face.LockOverlay.Lock`의 `Position`, `StarterGui.Toasts.Templates.ToastBanner.Face.Title`의 `TextSize`·`TextWrapped`·`AutomaticSize`·`TextTruncate`, design `build/ui/40_shop.luau`·`build/ui/30_toasts.luau`·`build/ui/99_validate.luau`(9b 줄)·`build/ui/ui_tree_dump.txt`·`build/ui/README.md`·`docs/ui-ux-spec.md` | C4-16, C4-17, C4-18(UI 스펙·build/ui/README 쪽) | `ServerStorage.__Stage_D2`, `ServerStorage.__SelfCheck_D2`, `Workspace._Preview_D2`, `shared.__RT57_D2`, 카메라 잠금 주인 `D2` |
| SC | 정보보안팀 | security `requirements/rt57-patterns.md`(v1.3)와 상태 파일(세션 임시 폴더 `pm9/c4/rt57-v13-status.txt`). 게임 스크립트·Studio 인스턴스 0 | W4-109(스캐너 v1.3) | `ServerStorage.__Stage_SC`(검수 `__Stage_VSC`), `shared.__RT57_SC` |

- 두 파일이나 두 단위에 걸친 행: C4-03(MiningFeedback·Sfx, 둘 다 CA1), C4-06(ActionController만), C4-07(HudController는 CB1, GuideController는 CB2), C4-10(UIScaler·TouchLayout, 둘 다 CB3), C4-11·C4-11b(CB4·CC2, 판정식은 글자까지 같다), C4-18(D1 문서 둘, D2 문서 둘).
- SC는 고치기 워크플로 `ops/workflows/smt-wave4c-fix.js`의 단위 표에 넣지 않는다. `ops/workflows/smt-wave4c-scan.js`로 같은 시간에 따로 띄운다(W4-109·W4-113, X-08).
- D1과 그 검수는 맵 쪽(`Workspace.Zone1.Plaza`, build/30_plaza·99_validate·README, 레벨 디자인)만, D2와 그 검수는 UI 쪽(StarterGui 템플릿, build/ui, UI 스펙)만 본다. 다른 쪽 칸은 '해당 없음(다른 단위)'으로 적는다(X-06). C4-18의 문서 확인 스크립트 둘은 단위마다 자기 항목만 판정하고, 전체 'fail=0'은 완결성 점검(영역 D)만 본다(X-05).
- 실행 인자 `pm9/args_c4_fix12_test.json`의 owns에 남은 조건부 경로는 지운다(X-13): CA2의 '10장이 적어 준 경우에만 SellReceipt', D1의 '`docs/zone1-level-design-z5.md`의 한두 줄'(W4-108: T19 전 문서 묶음).

#### 10.0.4 고치는 원칙

- **고치기만 한다.** 10장에 적힌 행만, 적힌 방법으로, 가장 작게 고친다. 적힌 방법이 지금 코드에 안 맞거나 더 고쳐야 할 것이 보이면 고치지 말고 questionsForPM에 적는다(같은 함수 안에서 그 고침에 꼭 필요한 한두 줄은 괜찮다. 무엇을 왜 더 고쳤는지 적는다). 새 기능을 넣지 않는다.
- **맡은 경로만 고친다**(10.0.3). 남의 스크립트·맵·UI 트리는 읽기만 한다. dev 레포에서는 `src/` 미러만 고치고 문서는 고치지 않는다(문서는 4c 뒤, 10.9.3).
- **계약을 바꾸지 않는다**: 공개 함수의 이름·인자·반환, 리모트 페이로드(웨이브 3 결정 2.4 표), 속성 이름과 뜻, 문구 키, Config·Tables의 값, 계획 4장 계약. 예외는 아래 표뿐이다.
- **새 이름은 작업 절의 '더해도 되는 새 이름' 표에 적힌 것뿐이다**(함수 안 지역 상수·변수·지역 함수 포함. 예: `BROKEN_KEEP_MAX`·`SELL_DENY_LOCK_SECONDS`·`prune`·`STAND_SPEED`). 그 밖의 새 스크립트·ModuleScript·리모트·Bindable·속성·문자열 키·Config 칸·QA 명령·신호 이름·태그·ScreenGui·에셋 주소는 0이다. 단위 사이에 겹치는 새 이름은 없다(`Controller._onSellResult`는 HudController·SellReceipt에도 같은 이름이 있으나 모듈이 달라 부딪히지 않는다, X-19).
- **서버로 가는 호출의 종류·인자·횟수·간격을 늘리지 않는다**(C4-S01). 줄이는 고침(C4-06), 버그로 버려지던 정당한 입력 1건(C4-13), 한 홀드에 캐는 노드 수만큼 느는 `MineStart` 총수(C4-19)는 10.6.5대로 받는다.
- **코드에 쓰지 않는 것**(RT-57, C4-S10): 주석에 'TX' 바로 뒤 'BEGIN'·'END', 클라이언트의 `FireServer`·`InvokeServer` 줄(`NetClient`의 예외 3건만), 8자리 이상 숫자(예외: `BREAK_SOUND_ID` 한 줄), 0이 이어진 GUID 글자(시험 입력은 `string.rep`으로 만든다, W4-73), `isStudio` 이음매 읽기, `JumpHeight`·`JumpPower` 대입, `MoveTo`·`SetPrimaryPartCFrame` 호출, `Random.new`, 스크립트 안의 `MarketplaceService`·`InsertService`·`HttpService`, 클라이언트의 대문자 금지 토큰. 숫자나 문자열을 쪼개거나 계산해 스캐너를 피하지 않는다(우회 자체가 FAIL이다, C4-A07).
- **미러를 먼저 고친다**(Edit 도구, UTF-8·LF·BOM 없음) → Studio의 같은 스크립트를 같은 글로 맞춘다 → 서명(길이·줄바꿈 수·crc32)이 미러와 같은지 잰다. **한 스크립트의 Studio 반영은 한 번에 한다**(그 스크립트의 편집을 `multi_edit` 한 번에 넣거나, 미러 파일 전체를 `ops/tools/luau_chunks.py`로 조각 내 내 단위 폴더에 올린 뒤 Source를 한 번에 바꾼다. 반쯤 고친 Source가 Studio에 남으면 남의 사본 require가 깨진다, X-15). 스크립트 인스턴스를 지우고 새로 만들지 않는다.
- **맵은 키트(`30_plaza`)로만 바꾼다**(손으로 부품을 만들거나 옮기지 않는다). UI 템플릿은 작업 절이 적은 요소의 적은 속성만 바꾸고 UI를 다시 빌드하지 않는다.
- **정보보안 조건(10.6)을 지킨다.**

PM이 승인한 계약·새 이름의 예외(이것 말고는 0이다):

| 예외 | 단위·행 | 범위 | 근거 |
|---|---|---|---|
| `Sfx.register(key, soundId, opts)`의 opts 선택 칸 `fallback = { id, volume?, pitch? }` | CA1·C4-03 | 이름·인자 순서·반환은 그대로이고 칸이 없으면 지금과 같다. fallback 주소는 `rbxasset://sounds/` 파일만. 런타임에 `SoundService.SmtSfx`와 fallback을 준 두 키(`break`·`break_one`)의 풀 첫 Sound가 첫 재생이 아니라 Init 때 생긴다(이름·클래스·자리는 지금과 같다) | W4-105 Q-CA1 ①(웨이브 3 결정 2.5와 계획 4.4 시그니처의 예외), X-19, C4-R07 |
| 소리 에셋 상수 한 줄 `BREAK_SOUND_ID` | CA1·C4-03 | `MiningFeedback`의 지역 상수 한 줄(이 게임의 유일한 `rbxassetid://` 줄). `break`·`break_one` 등록과 미리 불러오기가 같이 쓴다. RT-57 `digits8`의 알려진 예외(10.6.6) | W4-69 (나)·W4-81·W4-109 Q-03, T15-7 개정, C4-A02·C4-A07 |
| `SecurityConfig.Mining.DEAD_NODE_GRACE` 키 한 칸과 `validateConfig`의 `range` 한 줄 | S·C4-14 | 두 줄을 한 번의 `multi_edit`로 넣는다. 다른 Security 파일·다른 묶음 0. 값은 정보보안 검토 파일 1.3절(security 레포)과 SecurityConfig Source·그 미러(dev 레포)에만 | W4-79·W4-109 Q-01, C4-F02·C4-F06·C4-R01 |
| NodeRecord 칸 `deadAt` | S·C4-14 | `NodeService.damageNode` 파괴 가지의 `rec.alive = false` 바로 다음 한 줄. 서버 표 칸이고 속성·이름·StringValue로 복제하지 않는다(`SetAttribute` 줄 수 그대로) | W4-109 Q-02, C4-F03·C4-F04 |
| `ShopController._requestBuy` 두 줄 | CC1·C4-12 | 지역 변수 하나(`coinsAttrBefore`)와 `handleReply`에 넘기는 인자 하나. `invoke` 줄 글자, `pending`을 세우는 자리, `pending = nil`·`lastReplyAt = clock()`의 순서, W4-24의 pcall 구조는 그대로 | W4-107, C4-R21 |
| 시험 이음매 `HudController._barPlan` | CB1·C4-08 | 순수 판정 함수 겸 이음매 | W4-106 CB-Q1 |
| 시험 이음매 `ActionController._onSellResult` | CA2·C4-06 | 시각만 적는 `onSellResult`의 이음매 | W4-105 Q-CA6 |
| 선택 칸 `_sellAllowed` ctx의 `deniedAt`, `_hintStep` 입력의 `touch` | CA2·C4-06·C4-04 | 시험 이음매의 입력 칸. 칸이 없으면 지금과 같다 | W4-105, X-19 |
| 선택 칸 `standing`(`TargetSelector.pick(ctx)`의 ctx, `_buildContext(env, now)`의 env·반환 표), 지역 함수 `bestAssist`의 셋째 인자 `anyAngle` | CA3·C4-19 | 칸이 true가 아니면 지금과 같다. `pick` 본문과 `info.source` 값은 그대로 | W4-76·W4-111, X-19 |
| 연결 셋: `ActionController`의 `NetClient.on(SellResult)` 하나, `UIScaler`의 `PlayerGui.DescendantRemoving` 하나, `TouchLayout`의 Scale 값 변경 하나 | CA2·CB3 | 새 리모트·Bindable이 아니다(기존 S2C의 BindableEvent 받는 쪽). 등록할 때마다 새 연결을 만들지 않는다 | W4-71·W4-72·W4-105·W4-106, C4-S08 |
| 맵 인스턴스 `Workspace.Zone1.Plaza.Gate.Barrier_Tower` | D1·C4-15 | Part(Block) 하나, 태그 `BarrierOnly` 하나, 속성 0 | W4-56·W4-78, FD-VDZ-1, C4-B01~B08 |

C4-19의 `STAND_SPEED`(지역 상수)와 '서 있다'의 속도·땅 위 조건은 C4-19 절이 권고 쪽으로 썼고 PM 판정이 아직 없다(10.9.4 Q-9).

#### 10.0.5 앞 문서를 이렇게 읽는다 (4c 동안)

- 기준 문서 4장의 '(고치기 묶음) …' 문장과 T18-C07: 10.6의 C4-S01~S03과 10.6.5의 예외로 읽는다(예외는 C4-F02의 한 칸, NodeRecord `deadAt`, 호출을 줄이는 판매 잠금).
- 9.4의 'T18 시작 값'은 4c 전 값이다(고치지 않는다). 4c 뒤 대조 값은 10.7.6이다.
- 고치기 워크플로 `ops/workflows/smt-wave4c-fix.js`의 고정 글: 'Studio는 버전 169' → 지금 `game.PlaceVersion`은 173이고 스크립트는 11-21 저장본과 같다. '행(C4-01~C4-18)' → 20행(C4-01~C4-19, C4-11b). 'RT-57 v1.2를 쓴다' → 10.6.6의 읽기. 완결성 점검 6번의 'ShowDevelopmentGui false' → true가 기대다(W4-108). D 메모의 'Plaza 밖의 폴더는 건드리지 않는다' → '손으로 고치지 않는다'(키트가 `TempPhase1`을 같은 내용의 새 인스턴스로 바꿔 끼우고 `SpawnLocation` 값을 다시 쓰는 것은 되고, 둘의 해시가 그대로여야 한다). '9.5~9.8은 그 근거(W4-32~W4-67)' → 9.5~9.9(W4-32~W4-113).
- 웨이브 3 결정 2.5의 'Client.Core.Sfx는 아무도 고치지 않는다'와 계획 4.4의 `Sfx.register` 시그니처: 4c에서 CA1이 C4-03 범위(SFX-1~SFX-5, opts의 선택 칸 fallback)만 푼다(W4-105).
- 웨이브 3 결정 2.5의 'design build 파일은 한 에이전트만': 4c에서는 D1(build/30_plaza·build/99_validate·build/README·레벨 디자인)과 D2(build/ui 전부·UI 스펙)가 파일로 나눠 맡는다(X-07).
- 웨이브 3 결정 2.4: `MineStart` 줄의 죽은 노드 `MINE_NONODE`는 'DEAD_NODE_GRACE가 지난 죽은 노드'에만 오른다(없는 id·존 잠김은 그대로, C4-F09). `SellResult`를 받는 쪽은 SellReceipt·HudController에 ActionController가 더해진다(C4-06).
- 웨이브 3 결정 T17 (가)(CC 절이 바꾸는 읽는 법): 5번 '성공하면 남은 코인을 응답의 coins로 바로 보여 준다' → '코인 속성이 구매를 보낼 때의 값 그대로이고 산 단계의 속성도 아직 옛 단계일 때만 응답 coins를 보인다. 속성이 먼저 왔으면 속성(목표 보상 포함)을 보인다'(W4-57·W4-77). 15번 '서버 속성이 바뀌면 그 값으로 다시 맞춘다' → '보낸 값이 없을 때나 보낸 값의 메아리가 왔을 때 맞춘다. 더 새 값이 가는 중이면 앞선 값의 늦은 메아리로는 되돌리지 않는다'(C4-13, W4-107). 16번의 '처음 받은 값' → '가는 중인 값이 없을 때 받은 서버 값'. 20번과 W3-43의 '비면 studio' → 'JobId에 0이 아닌 16진 글자가 없으면(빈 문자열 포함) studio'(W4-73·W4-106).
- K2-05 기대문의 예측음 줄 → '노드 전환당 1개 이하(왕복 0.35초 이상일 때)'(W4-111). 깨는 일격의 퉁+깨짐 한 쌍은 1번으로 센다(W4-93).
- S 절과 정보보안 설계 C4-F01의 '클라이언트 MiningController·TargetSelector는 고치지 않는다': S 단위의 범위다. TargetSelector는 C4-19(CA3)가 고친다(W4-111).
- 정보보안 설계 C4-S05의 'TooFar·Empty' → 'ok가 true가 아닌 모든 SellResult'(W4-72·W4-105, 기준 대조 R.7.1). C4-A04·C4-A05의 '한 번' → '키마다 한 번'(기준 대조 R.7.1, C4-R22).
- 정보보안 설계 2.5·Q-03과 CA 절의 'v1.3은 4c 뒤 확인 Play 전에 올린다' → W4-109: SC가 4c와 같은 시간에 올리고, 읽는 법은 10.6.6이다(X-20).
- CC 절 C4-11b 머리의 'PM이 (A)를 고를 때만'과 식 `[^0%-]` → W4-107 (A)로 넣고, 식은 `[1-9a-fA-F]`, 시험 입력은 NR-01대로 `string.rep`으로 만든다(W4-106, C4-R14).
- 통합 절의 임시 이름 `__SelfCheck_CA`·`__SelfCheck_CC`·`__Stage_D`·`__SelfCheck_D`·`_Preview_D`·`__run_D`·`__RT57_D`·`__SelfCheck_C419` → 10.0.3 표의 단위 이름으로 읽는다(검수는 V 접두). BUSY 검사와 끝 점검은 내 단위의 폴더만 본다(RB-01, X-01~X-03·X-11·X-12).
- 통합 절 D의 맵 `99_validate` 기대('고치기 전 52/1', 키오스크 S 2.30 (가), build/99_validate 서명 `57662|836|1e440f20`) → RB-14(W4-108) 뒤 값(10.7.4).
- recon-rows RB-07의 '건너뛰기 구간 약 n초'와 `probe.json`의 숫자는 옮기지 않는다. 문장은 C4-R13대로 '서버 teleport(QA teleport·부활) 뒤 건너뛰기 구간(SecurityConfig의 `SKIP_TELEPORT`, 값은 security 레포) 안에 상인 앞에서 누른 E는 땅에서도 `Unreachable`로 거절된다(신호 0, 드롭 0). C4-06 뒤에는 이 거절도 1초 잠금을 건다. 판매 시험은 teleport 뒤 2초 넘게 기다린 뒤 한다'로 읽는다.
- 막이 상자의 확인 Play 기준: W4-78의 '받침 높이 이상에 선 프레임 0' → '받침 윗면보다 높은 곳에 선 프레임 0'(받침 위에 서는 것은 된다). 동쪽 탑은 '발 최고 ≤ 땅 높이 + 설계 점프 높이'로 판정하고 행 계획 값('받침 윗면 + 점프 높이')도 같이 적는다. 서쪽 기둥은 '받침 윗면 + 설계 점프 높이'와 견준다(W4-88 ③·W4-108).

#### 10.0.6 순서

1. **띄우기 전(PM)**: 10.9.1을 끝낸다(10장 붙이기, 정보보안 검토 파일 정리, 실행 인자, SC 지시문, 시작 상태 확인).
2. **구현(Studio Edit, 같은 시간)**: 단위 열둘이 `smt-wave4c-fix.js`로, SC가 `smt-wave4c-scan.js`로 돈다. 단위마다: 시작 서명 대조(10.7.1) → '고치기 전' Edit 확인(실패해야 하는 사례가 실제로 실패하는지) → 미러 → Studio → '고친 뒤' Edit 확인 → 서명 대조 → RT-57(내 파일 범위, 10.6.6) → 정리. C4-03은 에셋 확인(C4-A01)을 맨 먼저 하고, 통과 기준에 못 미치면 C4-03만 멈춘다(MF-2·MF-5·SFX-1~SFX-5를 하지 않는다. 출력 한 줄을 PM에게. 다른 행은 계속한다).
3. **단위별 독립 검수(Edit)**: 단위마다 PM 검수가 뒤따른다(V 접두 이름). blocker·major면 그 단위가 한 번 다시 고치고 다시 검수한다.
4. **완결성 점검(Edit)**: 다섯 갈래가 같은 시간에 본다(A 미러 = Studio·행 대조, B 계약·맞물림, C 스캐너·정한 값·정보보안 조건, D 맵·UI, E 남은 것·레포·질문과 확인 Play 목록). 틈(blocker·major)이 있으면 그 단위가 한 번 고치고 다시 점검한다. 기대값은 10.7.
5. **PM 확인·커밋·저장**: PM이 결과와 남은 질문을 보고, 저장 전 정리(C4-R12·C4-R28)와 아래 C4-14·C4-19 규칙을 확인한 뒤 네 레포를 커밋하고 Studio를 저장한다(`save_place`, PM만. 저장하면 studio_id가 바뀐다). 검수를 통과하지 못한 행은 되돌리거나 다음 묶음으로 넘기고 그 사실을 기준 문서에 적는다.
6. **확인 Play(W4-112)**: V1(a·b·c) → V2(a·b·c) → V5(a·b, 정보보안 재현) → [멈춤: CEO 확인 Play(PC, 약 30분) 뒤 CEO가 Device Simulator에서 '폰844'를 고른다] → V4(a·b, 폰) → [멈춤: CEO가 시뮬레이터를 끄고 PM이 V5 통과를 확인한다] → V3(a 지연 시험, b 지연 0.25 정직한 15분 2회차). 절차는 `pm9/c4/play-plan.md`와 `play-parts.json`이다(T18과 같은 `smt-wave4b-t18-smoke.js`로 돈다).
7. **고친 것이 있으면** 고치기 → 검수 → PM 저장 → 그 묶음을 다시 돈다(W4-74). 모두 통과하면 T18M을 준비한다.

- **4c 동안(2~5) Play는 아무도 하지 않는다.**
- **막는 것**: V5가 통과하기 전에는 V3b와 T18M 게시를 하지 않는다(W4-74·W4-112, C4-R16). V3a에서 지연 0.25로 걸어 들어오며 누른 E에 판매 거리 신호(`SELL_RANGE`)가 나면 T18M을 막는다(W4-112). 지연 부활 직후 신호·되돌림이 나도 T18M 전에 막는 문제로 본다(W4-83 ③). T18M 게시 전 점검의 RT-57은 v1.3 확정 FAIL 0이어야 한다(C4-R05, 10.9.4 Q-5).
- **C4-14와 C4-19는 같이 간다**(X-23, C4-W04): S가 검수에서 fail이거나 C4-14를 되돌리면, CA3도 `readEnv`의 `standing` 식을 `false`로 두는 한 줄로 되돌린 뒤 저장한다(또는 둘 다 다음 묶음으로 미룬다). C4-19의 신호 판정(확인 Play·T18M)은 C4-14가 든 같은 빌드에서만 한다.
- **CEO 몫(확인 Play)**: 기기 전환(폰844 → 폰640), 새 깨짐 소리 듣기와 크기 정하기(W4-44·W4-50), 월드 GUI 눈 확인(W4-53·W4-99의 목록: HP 바, 떠오르는 숫자, 이름표, 안내 핀 방향, 영수증 잘림, 넘김 단추 겹침, 구매 코인 팝, 판매 자리·가판 카메라 가림, 토스트 둘째 줄과 상점 패널 윗선, 작아진 배너 제목), 넓힌 자동 조준 눌러 보기(되돌릴 수 있다, W4-76·W4-87), 시프트 락·1인칭(W4-97), 패드가 있으면 패드 셋(W4-97), 60fps가 필요할 때 Studio 창 포커스. 4c(Edit) 동안 CEO가 할 일은 없다(Studio 창을 최소화하지 않는 것만).

#### 10.0.7 Studio에서 지킬 것

- **누가 쓰는가**: 같은 시간에 Studio Edit을 쓰는 것은 구현 단위 열둘, 그 검수(V 접두), 완결성 점검(C4A~C4E), SC와 그 검수(VSC)뿐이다. Play·저장·게시·Studio 설정 바꾸기는 아무도 하지 않는다. `get_studio_state`가 Play이면 멈추지 말고 2분 간격으로 다시 보고, 10분이 지나도 Play이면 partial로 보고한다.
- **어느 Studio**: 이름에 'placeId: 95514498463321'이 있는 Studio만, Edit 데이터모델만 쓴다. id는 바뀔 수 있으니 시작할 때와 오류가 나면 다시 받는다.
- **자기 스크립트만**: 내 단위의 스크립트 말고는 Source를 쓰지 않는다. 남의 임시 인스턴스·shared 키·스크립트를 건드리지 않는다.
- **임시 이름은 단위마다**(10.0.3 표): `ServerStorage.__SelfCheck_<단위>`·`__Stage_<단위>`·`Workspace._Preview_<단위>`·`shared.__RT57_<단위>`. 검수는 V 접두(`__SelfCheck_VCA1`), 완결성 점검은 `C4` + 영역(`__SelfCheck_C4B`, `__Stage_C4D`), SC는 `__Stage_SC`·`__Stage_VSC`. `_G`는 쓰지 않는다. 끝나면 내 것을 지우고 다시 찾아 0을 확인한다. D1·D2의 `__Stage_D1`·`__Stage_D2`만 검수용으로 남기고, 그 단위의 검수가 다 본 뒤 지운다.
- **짧게**: `execute_luau` 한 번은 10초 안을 목표로 하고 30초를 넘기지 않는다. 모든 반복에 `os.clock()` 상한을 둔다. Request timeout이면 같은 코드를 다시 보내지 않고 `get_studio_state`를 한 번 불러 보며, 그것도 시간 초과면 'Studio 무응답'으로 멈춘다(계획 8장 (9)).
- **사본 시험**: 모듈 시험은 내 폴더에 Clone해 require한다(`task.spawn` + 5초 상한). 클라이언트 사본의 `Init`·`Start`는 부르지 않고, 서버 사본은 `Init(가짜 S)`만 부르며, 실제 `Sfx.play`·실제 플레이어·`Players.PlayerAdded` 연결은 0이다(웨이브 3 결정 2.6, 계획 8장 (10), C4-A09·C4-S13). 남이 같은 시간에 고치는 모듈의 사본 require가 실패하면 실패로 적지 말고 1~2분 뒤 한 번 더 돌린다(X-15).
- **화면과 공용 상태**: `screen_capture`와 화면 상태(ScreenGui Enabled, Lighting 효과)를 잠깐 바꾸는 것은 디자인 단위(D1·D2)와 그 검수만 한다. 카메라 잠금 `shared.__CamLock`(주인 = 단위 id)을 잡고, 바꾼 값을 모두 되돌린 뒤 푼다. **`StarterGui.ShowDevelopmentGui`는 지금 true이고 그대로 둔다**(W4-108. 아무도 바꾸지 않는다).
- **무거운 호출을 겹치지 않는다**: CB3의 가비지 컬렉션 시험은 고치기 전·뒤 한 번씩, 호출 마감 10초로 돌린다(X-16). SC의 큰 자체 시험 호출(약 53KB)은 되도록 D1의 키트 실행(Plaza 바꿔 끼우기)과 같은 때를 피하고, 실제 뿌리 스캔의 최종 값은 12단위가 끝난 뒤 완결성 점검이 낸다(C4-R26).
- **지연 설정**은 0 그대로다(읽기만. 4c 동안 아무도 바꾸지 않는다).
- **저장은 PM만 한다.** 단위·검수·완결성 점검·SC는 저장·커밋·Play·게시를 하지 않는다.
- **가리기**: 출력에 섞이는 `uid=<번호>`·`Players.<이름>`은 `uid=<UID>`·`Players.LocalPlayer`로 바꾸거나 뺀다. `QAOwners`는 열지 않는다. 돌려주는 글은 유효한 UTF-8이고 Source 조각 대신 숫자(길이·줄바꿈 수·crc32)를 돌려준다.

### 10.1 CA 채광 연출·입력 쪽 고치기 (최종본: 단위 CA1·CA2)

이 절이 단위 CA1(MiningFeedback·Sfx)과 CA2(ActionController), 그리고 그 검수 에이전트 VCA1·VCA2의 구현 기준이다. 통합 절 파일 `pm9/c4/sec10-CA.md`(아래에서 '통합 절')를 바탕으로 PM 판정(W4-72·W4-81·W4-82·W4-89·W4-90·W4-93·W4-101·W4-105·W4-109·W4-110·W4-111·W4-112. 기준 문서 9.9), 끝 검수 대조 `recon-rows.md`(RB-01·RB-04·RB-05·RB-06·RB-07·RB-08), 정보보안 구현 전 검토 셋(설계 SEC-D `departments/security/reviews/2026-12-05-wave4c-prereview.md`, 기준 대조 `wave4c-prereview-base.md`, 레드팀 `wave4c-prereview-redteam.md`), 작업 사이 맞물림 검토 `cross.json`(X-01·X-13·X-15·X-18·X-19·X-20)을 반영했다. 날짜 2026-12-05.

- **읽는 법**: 구현·검수 에이전트는 이 파일과 통합 절 두 개만 읽는다. 둘이 다르면 이 파일이 이긴다. 이 파일이 '통합 절 그대로'라고 적은 곳(원인 글, 편집 MF-1~MF-5·SFX-1~SFX-5·AC-1~AC-16의 앞·뒤 글, 고쳐 읽지 않은 확인 Play 항목)은 통합 절의 글자를 그대로 쓴다. **시험 코드는 여섯 개 모두 이 파일의 최종본을 쓴다**(통합 절의 시험 코드는 쓰지 않는다). 통합 절의 'PM이 고를 것' 표와 'Q-CA…에서 …를 고르면' 블록 넷(높이 0.8, 규칙 (가), ①만, 잠금 (가))은 쓰지 않는다.
- **보안 판정**: 정보보안 검토 셋 모두 이 절의 행에 no-go가 없다(C4-01·C4-02·C4-04·C4-05는 go, C4-03·C4-06은 go-with-conditions). 보류 행은 없다.
- **조건 번호 주의**: 기준 대조 파일과 레드팀 파일이 같은 번호(C4-R01~)를 서로 다른 뜻으로 쓴다. 이 절은 앞에 'BASE'·'RED'를 붙여 가른다(예: BASE C4-R04는 RT-57 읽기, RED C4-R04는 판매 잠금).
- **이 파일을 쓰며 한 것과 못 한 것**: Studio를 쓰지 않았고 Luau를 돌려 보지 못했다(이 PC에 Luau 실행기가 없다). dev 미러(`c26526e`, Studio와 글자까지 같다고 PM이 적었다) 사본에 편집 28개(통합 절 26개 + 새 AC-17·AC-18)를 앵커로 넣어 앵커가 모두 정확히 1번 맞고 겹치지 않음을 확인했고 참고 서명을 다시 쟀다. 시험 코드의 정적 판정(C1-static, C2-static, C3-E1·E2·E4, E0, E10, E16, E18)은 같은 판정을 파이썬으로 옮겨 고친 사본에서 참, 고치기 전 사본에서 해당 사례가 거짓임을 봤다. 시험 코드 4의 힌트 사례 21줄은 지금 코드와 고친 코드를 파이썬 상태기계로 옮겨 기대값을 맞췄다. 시험 코드 6의 E17(동작 사례)은 코드를 읽어 짰고 돌려 보지 못했다.

#### 단위 나누기

| 단위 | 맡는 행 | 고치는 스크립트(Studio 경로. 미러는 `departments/dev/src` 아래 같은 경로) | 건드리지 않는 것(같은 절·같은 작업의 다른 단위 몫) | Edit 점검 임시 이름(검수는 V를 붙인다) | 돌리는 시험 코드 |
|---|---|---|---|---|---|
| CA1 | C4-01, C4-02, C4-03 | `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`, `StarterPlayer.StarterPlayerScripts.Client.Core.Sfx`(C4-03의 SFX-1~SFX-5만, 에셋 확인이 통과했을 때만) | ActionController(CA2), TargetSelector(CA3, C4-19 절) | `ServerStorage.__SelfCheck_CA1`(검수 `__SelfCheck_VCA1`), `shared.__RT57_CA1`(검수 `shared.__RT57_VCA1`) | 2 → 1·3 |
| CA2 | C4-04, C4-05, C4-06(VT18-03 포함) | `StarterPlayer.StarterPlayerScripts.Client.Controllers.ActionController` 하나 | MiningFeedback·Sfx(CA1), TargetSelector(CA3), SellReceipt(어느 단위도 고치지 않는다) | `ServerStorage.__SelfCheck_CA2`(검수 `__SelfCheck_VCA2`. 시험 코드 6의 둘째 사본 `ActionControllerSeam`도 이 폴더 안에만 둔다), `shared.__RT57_CA2`(검수 `shared.__RT57_VCA2`) | 4·5·6 |

- 한 행이 두 단위에 걸치는 곳은 없다. 두 파일에 걸친 행은 C4-03(MiningFeedback·Sfx) 하나이고 둘 다 CA1이 고친다. C4-04·C4-05·C4-06은 같은 파일이라 CA2 한 단위가 합쳐 넣는다(W4-90).
- 같은 작업 CA의 셋째 단위 CA3(C4-19, TargetSelector)는 이 절이 아니라 C4-19 절(`sec10-C4-19.md` 최종본)을 따른다. CA1·CA2는 TargetSelector를 고치지 않는다.
- 시험 코드의 폴더 이름은 첫머리의 `local UNIT = …` 한 줄로 정한다(CA1은 'CA1', CA2는 'CA2', 검수는 'VCA1'·'VCA2'). 시작할 때 **내 폴더**가 있으면 'BUSY'를 돌려주고 멈춘다(내 앞 호출이 남긴 것이면 지우고 다시 돌린다). 남의 `__SelfCheck_*`·`__Stage_*`·`_Preview_*`·`shared` 키는 보지도 지우지도 않는다(X-01, RB-01).
- 내가 맡지 않은 모듈의 사본 require가 실패하면(CA1의 시험 코드 1은 CA3가 같은 시간에 고치는 TargetSelector의 사본을 require한다) 실패로 적지 말고 1~2분 뒤 한 번 더 돌린다(X-15). 시험 코드 6이 'SKIP E17' 줄을 내면(디자인 단위 D1이 광장을 다시 짓는 동안 Merchant가 잠깐 없을 때) 같은 방법으로 다시 돌린다.

#### 맡은 경로와 고치지 않는 것

- **맡은 경로**: 위 표의 세 스크립트뿐이다. 미러는 `departments/dev/src` 아래 같은 경로(`…/Client/Controllers/MiningFeedback.luau`, `…/Client/Core/Sfx.luau`, `…/Client/Controllers/ActionController.luau`)다.
- **고치지 않는 것**: SellReceipt, HudController, MiningController, MiningInput, TargetSelector, NodeUi, DebrisPool, Client.Main, NetClient, UIState, Platform, Shared(Names·Config·Strings·UI), 서버 전부, StarterGui 트리, 문서. Studio에 새 인스턴스를 만들지 않는다(W4-109·W4-81이 (나)로 정해 SoundService 아래 Sound를 두지 않는다). 고치기 워크플로 인자의 CA1 'SoundService 아래 Sound 인스턴스 하나'와 CA2 '10장이 적어 준 경우에만 SellReceipt'는 이 절이 적지 않으므로 쓰지 않는다(X-13).
- 웨이브 3 결정 2.5의 'Sfx는 아무도 고치지 않는다'와 계획 4.4의 `Sfx.register` 시그니처는 C4-03 범위(SFX-1~SFX-5)에서만 PM이 풀었다(W4-105 Q-CA1 ①).

#### PM 판정 (통합 절의 'PM이 고를 것' 표를 대신한다)

| 질문·항목 | PM 판정 | 이 절에서 바뀐 곳 |
|---|---|---|
| Q-CA1 C4-03을 Sfx에서 고칠지 | ① `Sfx.register`의 opts에 선택 칸 fallback 하나(W4-105. 웨이브 3 결정 2.5·계획 4.4 시그니처의 예외 승인) | SFX-1~SFX-5를 조건 없이 넣는다(에셋 확인 통과 때). CA1이 Sfx를 고친다 |
| Q-CA2 대신할 소리 높이 | 0.9 | 통합 절 MF-2 그대로 |
| Q-CA3 C4-03 Edit 예외 | (가) 예외 없음. Edit은 정적 대조까지, fallback 실패 길은 확인 Play | 통합 절 C4-03 'Edit 확인' 끝 문단의 예외 시험((가)(나))은 하지 않는다 |
| Q-CA4 PC·패드 힌트 규칙 | (라) 터치는 Mine일 때만, PC·패드는 Mine·Shop일 때만 보이고 그 밖에는 10초 창을 멈춘다(W4-105·W4-90. 끝 검수의 'PC·패드 KeyHint는 지금대로'는 이렇게 고쳐 읽는다) | 통합 절 AC-9·AC-10 그대로. 시험 코드 4의 RULE은 'ra'로 고정 |
| Q-CA5 글자 폭 재는 법 | ①+②(W4-105·W4-89) | 통합 절 AC-11 그대로 |
| Q-CA6 판매 잠금 범위와 이음매 | (나) ok가 true가 아닌 모든 SellResult 뒤 1초(W4-72·W4-105·W4-82 ②). 시험 이음매 `ActionController._onSellResult` 허락 | 통합 절 AC-13·AC-16 그대로. 시험 코드 6의 VARIANT_B는 true로 고정 |
| Q-CA7 건수 상한이 넘칠 때 | ㉮ 가장 오래된 것부터 지운다 | 통합 절 MF-3·MF-4 그대로 |
| Q-CA8 RT-57 기준 | 받는다. 스캐너 v1.3은 정보보안 단위 SC가 4c와 같은 시간에 올리고, 판은 상태 파일로 가른다(W4-109·W4-81) | 아래 'RT-57 읽기' |
| Q-CA9 문서 크기 | 10장에는 요약과 가리키는 줄만 두고 통합 절 파일 사본을 hq에 커밋한다 | 이 파일은 바뀐 글과 바뀐 시험 코드만 전부 적고 나머지는 통합 절을 가리킨다 |
| VT18-03 판매 직후 빈 가방 경고 | C4-06에 넣는다(W4-105, W4-82 ①: 마지막 판매 전송부터 1초 안에는 빈 가방 경고를 내지 않는다. C4-06의 1초 지역 상수를 같이 쓴다. 새 Config 칸 0, 서버 호출 0. 확인은 Edit 사례와 Play) | 새 편집 AC-17·AC-18, 시험 코드 6의 E17·E18, 확인 Play P-SELL8 |

#### 더해도 되는 새 이름 (이것 말고는 0이다)

| 행 | 파일 | 새 이름과 종류 |
|---|---|---|
| C4-01 | MiningFeedback | 없음 |
| C4-02 | MiningFeedback | 지역 상수 `BROKEN_KEEP_MAX`(32)·`EARLY_KEEP_MAX`(8), playBreak 안 지역 변수 `count`·`oldestId`·`oldestAt` |
| C4-03 | MiningFeedback | 지역 상수 `BREAK_SOUND_ID`(에셋 주소 한 줄, 게임의 유일한 rbxassetid, W4-109 (나)), `BREAK_FALLBACK_FILE`, `BREAK_FALLBACK_PITCH`(0.9), SFX 표 항목의 칸 `id`·`fallback`, Init 반복 안 지역 변수 `fallback` |
| C4-03 | Sfx | `Sfx.register(key, soundId, opts)`의 opts 선택 칸 `fallback = { id, volume?, pitch? }`(W4-105가 승인한 공개 함수 예외. 이름·인자 순서·반환은 그대로이고 칸이 없으면 지금과 같다), 지역 변수 `ContentProvider`·`preloadEntry`, 지역 함수 `newSound`·`useFallback`, 항목 표의 칸 `fallback`. 런타임: `SoundService.SmtSfx` 폴더와 fallback 두 키의 풀 첫 Sound 2개가 첫 재생 때가 아니라 Init 때 생긴다(이름·클래스·자리는 지금과 같다. X-19) |
| C4-04 | ActionController | `_hintStep` 입력 표의 선택 칸 `touch`(X-19), 지역 변수 `canShow`. `hiddenAt`은 새 칸이 아니고 뜻만 넓힌다 |
| C4-05 | ActionController | 지역 변수 `TextService` |
| C4-06 | ActionController | 지역 상수 `SELL_DENY_LOCK_SECONDS`(1.0), 상태 칸 `S.sellDeniedAt`, `_sellAllowed` ctx 선택 칸 `deniedAt`(X-19), 지역 함수 `onSellResult`, 시험 이음매 `Controller._onSellResult`(W4-105. HudController·SellReceipt에도 같은 이름이 있으나 모듈이 달라 부딪히지 않는다), NetClient 연결 하나(`M.Net.on(SellResult)`, 새 리모트가 아니다) |
| C4-06(VT18-03) | ActionController | 없음(AC-17·AC-18은 있는 이름만 쓴다) |
| 시험에만 | `ServerStorage.__SelfCheck_CA2` 안 | 시험 코드 6 E17의 둘째 사본 ModuleScript `ActionControllerSeam`(지금 Source 끝에 `Controller._onInteract = onInteract` 한 줄을 덧붙인 사본). 호출 끝에 폴더째 지운다. 게임 스크립트와 미러에는 생기지 않는다 |

- 새 스크립트·ModuleScript·리모트·속성·문구 키·Config 칸·Sfx 키·UI 인스턴스·Studio 인스턴스는 0이다.

#### 시작 서명과 참고 서명

| 스크립트 | 시작(c26526e, Studio = 미러) | 고친 뒤 참고(이 절의 글자 그대로 넣었을 때) |
|---|---|---|
| MiningFeedback.luau | 40441 / 1102 / aad2d0e1 | 42820 / 1130 / af14b365(MF-1~MF-5). C4-03을 멈췄으면 41801 / 1120 / 29d23371(MF-1·MF-3·MF-4만) |
| Sfx.luau | 3545 / 123 / ca6e97dd | 5987 / 177 / eab05e04. C4-03을 멈췄으면 시작과 같다 |
| ActionController.luau | 27597 / 833 / 83c63dc4 | 31905 / 889 / 07aaeaa2(AC-1~AC-18. 통합 절의 31629 / 889 / 47405cae는 AC-17·AC-18 전 값이라 쓰지 않는다) |

- 값은 '길이 / 줄바꿈 수 / crc32'다. 시작 서명이 다르면 고치지 말고 PM에게 묻는다. 고친 뒤 값이 참고 서명과 다른 것은 실패가 아니다(주석 글자가 다를 수 있다). 기준은 'Studio Source = 미러'와 시험 코드의 정적 판정이다.

#### 고치는 순서

**CA1 (MiningFeedback·Sfx)**

1. Studio의 MiningFeedback·Sfx 서명을 시작 서명과 대조한다.
2. **시험 코드 2(에셋 확인, 조건 C4-A01)를 맨 먼저 한 번 돌린다.** `INFO_FAIL`이나 `preload=timeout`이면 한 번만 다시 돌린다. 통과 기준(C4-03 절)에 못 미치면 C4-03의 편집(MF-2·MF-5·SFX-1~SFX-5)만 멈추고 출력 한 줄을 그대로 questionsForPM에 적는다. C4-01·C4-02는 계속한다.
3. 고치기 전 값: 시험 코드 1·3을 한 번씩 돌려 머리 주석의 '고치기 전' 줄과 같은지 본다.
4. 미러를 Edit 도구로 고친다: MF-1 → MF-3 → MF-4 → (에셋 확인 통과 때) MF-2 → MF-5, 그리고 (통과 때) SFX-1 → SFX-5. 줄 번호가 아니라 앞 글(앵커)로 찾는다.
5. Studio를 **스크립트마다 multi_edit 한 번**으로 맞춘다(MiningFeedback 편집 셋 또는 다섯을 한 호출에, Sfx 편집 다섯을 한 호출에. 스크립트를 지우고 새로 만들지 않는다). 한 호출로 안 되면 미러 파일 전체를 조각 올리기로 한 번에 바꾼다. 다른 단위의 Edit 시험이 같은 시간에 이 모듈 사본을 require하므로 반쯤 고친 Source가 Studio에 남지 않게 한다(X-15).
6. 스크립트마다 Studio 서명 = 미러 서명인지 본다(길이·줄바꿈 수가 같은데 crc32만 다르면 줄마다 대조해 다른 줄을 찾는다).
7. 고친 뒤 값: 시험 코드 1·3(모두 PASS, `left=false`, `smtSfx=false`)과 'RT-57 읽기'의 CA1 줄.
8. 끝: `ServerStorage.__SelfCheck_CA1` 없음, `shared.__RT57_CA1` nil, Edit의 `SoundService.SmtSfx` 없음. Play·저장·커밋·푸시·HANDOFF 갱신은 하지 않는다(PM 몫). 보고 summary에 '저장 필요: 예'와 RT-57을 어느 판으로 돌렸는지를, numbers에 '4c 뒤 효과음 표'(C4-03 절)를 적는다.

**CA2 (ActionController)**

1. Studio의 ActionController 서명을 시작 서명과 대조한다.
2. 고치기 전 값: 시험 코드 4·5·6을 한 번씩 돌린다.
3. 미러를 고친다: C4-06(AC-1·AC-2·AC-4·AC-5·AC-6·AC-7·AC-8·AC-13·AC-15·AC-16, VT18-03의 AC-17·AC-18) → C4-05(AC-3·AC-11) → C4-04(AC-9·AC-10·AC-12·AC-14). 편집 18개는 서로 겹치는 줄이 없다.
4. Studio를 multi_edit 한 번(편집 18개)으로 맞춘다. 안 되면 미러 파일 전체를 조각 올리기로 한 번에 바꾼다.
5. Studio 서명 = 미러 서명인지 본다.
6. 고친 뒤 값: 시험 코드 4·5·6 모두 PASS, `left=false`. 'RT-57 읽기'의 CA2 줄.
7. 끝: `ServerStorage.__SelfCheck_CA2` 없음, `shared.__RT57_CA2` nil. Play·저장·커밋은 하지 않는다. summary에 '저장 필요: 예'.

#### 이 절의 공통 규칙

- 클라이언트 사본의 `Init`·`Start`는 부르지 않는다. 실제 `Sfx.play`, 실제 플레이어, `Workspace.ClientFx`, 진짜 PlayerGui를 쓰지 않는다(웨이브 3 결정 2.6, 조건 C4-S13·C4-A09). 시험 코드 6의 E17은 Workspace의 Merchant 태그 피벗을 읽기만 한다. 돌려주는 글은 ASCII와 숫자뿐이다.
- Edit에서 유효한 fallback을 준 Sfx 등록을 하지 않는다(Q-CA3 (가), BASE C4-R07). Edit의 SoundService에 `SmtSfx`가 생기면 안 된다(저장본에 남는다). 시험 코드 3의 가드가 잘못된 구현 때문에 만들었으면 그 호출이 지우고 'CLEANUP' 줄을 낸다.
- 새 줄과 주석에 'TX' 바로 뒤 'BEGIN'·'END', 대문자 금지 토큰, 8자리 이상 숫자(예외: `BREAK_SOUND_ID` 줄 하나), `FireServer`·`InvokeServer`, `isStudio`, `JumpHeight`·`JumpPower` 대입, `MoveTo`·`SetPrimaryPartCFrame`, `MarketplaceService`·`InsertService`·`HttpService`, `Random.new`를 쓰지 않는다. 이 절의 조각(AC-17·AC-18 포함)에는 없다(미러 사본에서 확인했다). 숫자나 문자열을 쪼개거나 바꿔 써서 스캐너를 피하지 않는다(C4-A07, W4-69).
- 서버로 가는 호출은 늘지 않는다. MiningFeedback·Sfx는 서버에 아무것도 보내지 않는다. ActionController의 전송 줄은 `_trySell`의 `net.fire(remoteName)` 하나 그대로이고 C4-06은 보내는 수를 줄이기만 한다(C4-S01·C4-S05, W4-72). VT18-03은 경고 표시만 바꾸고 보내는 길이 없다.
- 보안 값(속도 제한 버킷, 판매 거리 여유, 서버 teleport 건너뛰기 구간)은 숫자로 적지 않는다. 보고·Edit 출력에도 싣지 않는다(C4-S12, BASE C4-R13).
- 구현 에이전트는 Edit만 쓴다. Play·저장·게시·커밋·푸시·HANDOFF 갱신을 하지 않는다(C4-S13).
- PM 저장 직전 ServerStorage의 `__SelfCheck_CA1`·`__SelfCheck_CA2`(검수 V…)와 `shared.__RT57_*` 키가 0이어야 한다(BASE C4-R12, RED C4-R12).

#### RT-57 읽기 (W4-81·W4-109, X-20, BASE C4-R04, RED C4-R10·C4-R11)

1. 스캔 전에 스캐너 상태 파일(정보보안 단위 SC의 결과 폴더의 `rt57-v13-status.txt`. 자리는 PM이 고치기 실행 인자로 준다)을 읽는다.
2. 첫 줄이 'OK v1.3'으로 시작하면 security 레포 `requirements/rt57-patterns.md`(v1.3) 5장 코드로 돌린다. 이때 그 코드의 길이·crc32가 상태 파일에 적힌 값과 같은지 먼저 보고, 다르면 v1.2로 돌리고 그 사실을 적는다(RED C4-R10). 상태 파일이 없거나 첫 줄이 다르면 v1.2(security 커밋 `695833e`의 `requirements/rt57-patterns.md` 5장 코드. `git -C departments/security show 695833e:requirements/rt57-patterns.md`로 읽는다)로 돌린다.
3. 전체 규칙(minOnly 끔)으로 돌린다. 실행을 다음 호출로 미룰 때만 `shared.__RT57_<단위>`를 쓰고 끝에 nil로 지운다.

| 단위 | 뿌리 | v1.3 기대 | v1.2 기대 |
|---|---|---|---|
| CA1 | `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`, `StarterPlayer.StarterPlayerScripts.Client.Core.Sfx` | FAIL 0, 목록 1(MiningFeedback의 `BREAK_SOUND_ID` 줄, 사유 'C4-03 소리 에셋(W4-50)') | FAIL 정확히 1(아래 4.의 넷이 모두 참일 때만 통과), 목록 0 |
| CA1(C4-03을 멈췄을 때) | 같다 | FAIL 0, 목록 0 | FAIL 0, 목록 0 |
| CA2 | `StarterPlayer.StarterPlayerScripts.Client.Controllers.ActionController` | FAIL 0, 목록 0 | FAIL 0, 목록 0 |

4. v1.2의 FAIL 1을 통과로 읽는 조건(줄 번호만 보지 않는다. v1.2는 한 줄에 같은 규칙을 한 번만 세므로 같은 줄의 다른 숫자가 그 FAIL 안에 숨을 수 있다): ① FAIL 줄의 경로가 정확히 `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`(자식 아님) ② 규칙이 `digits8` ③ 줄 글자('| ' 뒤, 앞 공백을 뺀 것)가 정확히 `local BREAK_SOUND_ID = "rbxassetid://9118587493"`(이 절의 글자 그대로면 67줄) ④ 시험 코드 3의 C3-E2가 PASS(게임 스크립트 전체에서 그 숫자가 든 줄 1, 그 줄이 MiningFeedback 자신의 그 글자, 그 줄의 8자리 이상 숫자 덩어리 1). 하나라도 아니면 FAIL로 센다.
5. 보고: 어느 판으로 돌렸는지 적는다. v1.2면 그 줄을 '경로:줄:digits8 — C4-03 에셋 상수(C4-A07)'로 따로 적고 'v1.2 알려진 예외 1줄'이라고 쓴다('FAIL 0'으로 적지 않는다). 다른 FAIL은 0이어야 한다.
6. 세 뿌리(ServerScriptService·ReplicatedStorage·StarterPlayer) 전체 스캔은 단위가 아니라 검수와 완결성 점검 몫이다(기대는 10.7: v1.2 FAIL 1 + 목록 36, v1.3 FAIL 0 + 목록 37, C4-03을 멈췄으면 둘 다 FAIL 0 + 목록 36. X-08). 그 스캔은 ServerStorage에 `__SelfCheck_*`가 0일 때 잰다. 확인 Play(V5a)의 RT-57 판정과 T18M 게시 전 점검은 v1.3으로 FAIL 0이어야 한다(W4-81, BASE C4-R05).

#### 편집 표 (줄은 dev c26526e 기준. 앞 글로 찾는다)

| 편집 | 행 | 단위 | 파일 | 앞 글 첫 줄(앵커) | 줄 수 | 앞·뒤 글이 있는 곳 |
|---|---|---|---|---|---|---|
| MF-1 | C4-02 | CA1 | MiningFeedback | `local BROKEN_KEEP_SECONDS = 2 …`(57줄) | +2 | 통합 절 |
| MF-2 | C4-03 | CA1 | MiningFeedback | `-- 임시 효과음: Studio 설치본에 …`(62~67줄) | +6 | 통합 절 |
| MF-3 | C4-02 | CA1 | MiningFeedback | `kept[#kept + 1] = { nodeId = nodeId, at = t }`(276~277줄) | +4 | 통합 절 |
| MF-4 | C4-01·C4-02 | CA1 | MiningFeedback | `brokenAt[nodeId] = nowSeconds()`(879~885줄) | +12 | 통합 절 |
| MF-5 | C4-03 | CA1 | MiningFeedback | `for _, def in ipairs(SFX) do`(1040~1042줄) | +4 | 통합 절 |
| SFX-1 | C4-03 | CA1 | Sfx | 머리 주석 `-- 플레이어 속성 Setting_Sfx가 0이면 …`(6줄) | +3 | 통합 절 |
| SFX-2 | C4-03 | CA1 | Sfx | `local ReplicatedStorage = …`(11줄) | +1 | 통합 절 |
| SFX-3 | C4-03 | CA1 | Sfx | `local warnedMissing = {}`(24줄) | +1 | 통합 절 |
| SFX-4 | C4-03 | CA1 | Sfx | register의 `opts = if type(opts) …`부터 `return true`(56~65줄) | +12 | 통합 절 |
| SFX-5 | C4-03 | CA1 | Sfx | `local function nextSound(entry)`부터 그 `end`(81~93줄) | +37 | 통합 절 |
| AC-1 | C4-06 | CA2 | ActionController | 머리 6줄 `--   판매는 NetClient.fire('Sell') …` | 0 | 통합 절 |
| AC-2 | C4-06 | CA2 | ActionController | 머리 9줄 `-- 이 파일은 목표 카드를 쓰지 않는다. …` | 0 | 통합 절 |
| AC-3 | C4-05 | CA2 | ActionController | `local TweenService = …`(15줄) | +1 | 통합 절 |
| AC-4 | C4-06 | CA2 | ActionController | 18줄 `-- 시험용 이음매(Edit 자체 점검만 쓴다): …` | 0 | 통합 절 |
| AC-5 | C4-06 | CA2 | ActionController | `local FEEDBACK_COOLDOWN = 3 …`(23줄) | +1 | 통합 절 |
| AC-6 | C4-06 | CA2 | ActionController | `local S = { ready = false, …`(38줄) | 0 | 통합 절 |
| AC-7 | C4-06 | CA2 | ActionController | `-- 판매를 보내도 되는가. …`부터 `_sellAllowed`의 `end`(178~186줄) | +2 | 통합 절 |
| AC-8 | C4-06 | CA2 | ActionController | `-- 가드를 통과하면 net.fire …`(188~190줄) | +1 | 통합 절 |
| AC-9 | C4-04 | CA2 | ActionController | `-- 입력 힌트와 말풍선 한 걸음. …`(262줄) | +2 | 통합 절 |
| AC-10 | C4-04 | CA2 | ActionController | `local eligible = …`부터 shows 블록의 `end`(282~298줄) | +11 | 통합 절 |
| AC-11 | C4-05 | CA2 | ActionController | `local function textWidth(label, text)`부터 그 `end`(376~388줄) | +27 | 통합 절 |
| AC-12 | C4-04 | CA2 | ActionController | `local show = touch and hint ~= "none" …`(458줄) | 0 | 통합 절 |
| AC-13 | C4-06 | CA2 | ActionController | sendSell 끝 `return sent` / `end` / 빈 줄 / `local function setHeld(on)`(549~552줄) | +8 | 통합 절 |
| AC-14 | C4-04 | CA2 | ActionController | recompute의 `mode = mode,` / `}, now())`(594~595줄) | +1 | 통합 절 |
| AC-15 | C4-06 | CA2 | ActionController | Init의 `S.core = Controller._newCore(effects())` / `end`(694~695줄) | +1 | 통합 절 |
| AC-16 | C4-06 | CA2 | ActionController | `Controller._renderHints = renderHints`(831줄) | +1 | 통합 절 |
| AC-17 | C4-06(VT18-03) | CA2 | ActionController | onInteract의 `if S.inputs.bagKg > 0 then`부터 그 `end`(663~667줄) | 0 | 이 파일 C4-06 절 |
| AC-18 | C4-06(VT18-03) | CA2 | ActionController | 머리 7줄 `--   상인 앞에서 가방이 비었으면 …` | 0 | 이 파일 C4-06 절 |

- 미러 사본에 28개를 모두 넣어 보았다: 앵커는 고치기 전 파일에서 각각 정확히 1번 맞고, 고친 뒤 '뒤' 글도 각각 1번이다(겹침 0).

#### C4-01 playBreak의 nodeId nil·NaN 가드 (단위 CA1. 근거: W4-27 ①, W4-66 ①, VFA-1)

- **원인**: 통합 절 C4-01 '원인' 그대로다. 879줄 `brokenAt[nodeId] = nowSeconds()`가 nil·NaN 키로 오류를 내 깨짐 연출 전체가 멈춘다. 정직한 플레이에서는 나지 않고, 뒤 패키지가 공개 함수 playBreak를 id 없이 부르는 길을 막는 고침이다.
- **자리**: `MiningFeedback.playBreak` 879~885줄. C4-02와 같은 블록이라 MF-4 한 편집이다.
- **바꿀 내용**: 통합 절 MF-4(앞·뒤 글 그대로). 기록 한 줄만 감싸고 함수 머리 return으로 바꾸지 않는다. 숫자 검사로 좁히지 않는다.
- **Edit 확인 사례**: 이 파일 시험 코드 1의 C1-E1~C1-E11·C1-static과 끝 줄 'MF keys'. 사례와 앞뒤 기대값은 통합 절 C4-01 'Edit 확인 사례' 1~13 그대로다(고치기 전 FAIL: C1-E1~C1-E8, C1-E11, C1-static. 앞뒤 PASS: C1-E9a·E9b·E9c, C1-E10. 'MF keys'는 앞뒤 같다).
- **확인 Play로 넘길 것**: P-MF1, P-MF2(PLAYPLAN V1a 1·4·12).
- **지킬 것**: 통합 절 그대로(VT15-13 주 경로는 E9(a)(b)와 P-MF1, 조건을 거꾸로 쓰거나 머리 return이면 E1·E3·E5·E6·정적이 잡고, 정리 반복을 가드 안에 넣으면 E8이 잡는다).
- **정보보안 조건**: 표시만이라 go다. C4-S04·C4-S10(SEC-D 4.2, BASE R.1, RED 4장).

#### C4-02 MiningFeedback의 brokenAt·matcher.early 건수 상한 (단위 CA1. 근거: W4-25, W4-27 ④, W4-66 ④, VFA-2)

- **원인·자리·바꿀 내용**: 통합 절 C4-02 그대로다(MF-1 상수 둘, MF-3 noteEarly 앞부터 버리기, MF-4 정리 반복에서 '방금 적은 노드를 뺀 가장 오래된 기록' 하나 지우기). 넘칠 때는 ㉮(W4-105 Q-CA7).
- **Edit 확인 사례**: 시험 코드 1의 C2-a·C2-a-edge·C2-b·C2-c·C2-d·C2-d4·C2-e·C2-g·C2-static. 기대값은 통합 절 C4-02 'Edit 확인 사례' 1~8 그대로다(고치기 전 FAIL: C2-a, C2-b, C2-c, C2-g, C2-static. 앞뒤 PASS: C2-a-edge, C2-d, C2-d4, C2-e).
- **확인 Play로 넘길 것**: P-MF1(V1a), P-MF3(고쳐 읽기: PLAYPLAN V3a 5, W4-93·W4-111), P-MF4(선택, V1a 12).
- **지킬 것**: 통합 절 그대로(방금 적은 nodeId는 지울 대상에서 뺀다, early 8은 0.25초 창 안 MineHit 수보다 크다, 새 반복은 횟수가 정해진 for 하나뿐이다).
- **정보보안 조건**: 클라이언트 메모리 상한이라 go다. C4-S09·C4-S10.

#### C4-03 깨지는 소리를 크리에이터 스토어 에셋으로 바꾸기 (단위 CA1. 근거: W4-44, W4-50, W4-69, W4-81, W4-105, W4-109, T18 묶음 G K7-10)

- **원인·자리**: 통합 절 C4-03 그대로다. Sfx는 W4-105로 CA1 범위다. playBreak·onNodeBroken·onMineHit는 고치지 않는다(키 이름 `break`·`break_one` 그대로).
- **정보보안 조건**: 통합 절 C4-03의 '정보보안 조건' 글(T15-7 개정, C4-A01~A11, 확인 절차) 그대로이고, 아래 넷만 이 글로 바꾼다. 판정은 go-with-conditions다(SEC-D 2장, BASE R.1·R.2.3·R.2.4, RED 2.5). 붙는 조건: C4-A01~A11, C4-S02, C4-S10, BASE C4-R04·C4-R07, RED C4-R06·C4-R11.
  - **C4-A04(고친 문장, BASE R.7.1)**: 불러오기 실패(상태가 Success가 아니고 IsLoaded도 아님, 호출 오류 포함)이면 그 키를 `rbxasset://sounds/action_jump_land.mp3`로 한 번 바꾼다. 옛 폭발음으로 돌아가지 않는다. 판단은 클라이언트 안에서만, 서버로 보내는 것 0, 다시 시도 0, 경고는 키마다 최대 한 줄이고 Studio에서만(라이브 0).
  - **C4-A05(고친 문장, BASE R.7.1)**: 미리 불러오기는 fallback을 준 키(break·break_one)마다 한 번(같은 에셋을 두 번), 그 키의 풀 첫 Sound(`SoundService.SmtSfx` 아래)로 `task.spawn` 안에서 pcall로 부른다. 다시 시도 0. 그 밖의 곳(Workspace·PlayerGui·ReplicatedStorage)에 Sound나 새 인스턴스를 만들지 않는다. 스크립트에서 MarketplaceService·InsertService·HttpService를 부르지 않는다. (통합 절 '바꿀 내용' (4)의 '키마다 한 번·키마다 한 줄' 읽기를 정보보안이 받았다. RED C4-R06도 같다.)
  - **확인 절차(C4-A01)**: 이 파일의 시험 코드 2로 한다(SEC-D 2.3 코드에 RED C4-R06 권고의 불러오기 10초 마감을 더했다). 누가: CA1 구현 에이전트가 C4-03을 고치기 전에 한 번, 검수 VCA1이 한 번 더, 게시 전 점검마다 PM(Q-05). 돌려주는 것은 참·거짓·종류 번호·만든 쪽 종류 글자·날짜 글자·길이뿐이다(만든 쪽 이름·에셋 이름과 설명·계정 번호 0. BASE C4-R07, RED C4-R06). `INFO_FAIL`과 `preload=timeout`은 한 번만 다시 돌리고 또 그러면 멈춘다. **통과 기준(모두 참)**: GetProductInfo 성공, audio=true, creator=true이고 creatorType이 User 또는 Group, name=true, preload=Enum.AssetFetchStatus.Success, len 1.0~1.5. 못 미치면 C4-03 구현을 멈추고(C4-01·C4-02는 계속) 출력 한 줄을 그대로 PM에게 보고한다. updated는 검토 기록에 남겨 게시 전마다 비교한다.
  - **C4-A07 보고 줄**: 아래 'RT-57 읽기'를 따른다(v1.3이면 그 줄은 FAIL이 아니라 목록 1줄이다. '경로:줄:digits8 — C4-03 에셋 상수(C4-A07)'로 따로 적는 것은 v1.2로 돌렸을 때다).
  - 더하는 조건: fallback 주소는 `rbxasset://sounds/` 파일만 쓴다(BASE C4-R07. 다른 호출자가 rbxassetid fallback을 주면 C3-E2의 rbxassetid 줄 수가 잡는다). 다른 에셋 ID를 더하지 않는다.
- **바꿀 내용**: 통합 절 MF-2·MF-5·SFX-1~SFX-5(앞·뒤 글 그대로). 대신할 소리 높이는 0.9다(Q-CA2). 겹침 규칙(풀 4개, 같은 키 0.06초, ±5% 흔들기)은 그대로다.
- **Edit 확인 사례**(시험 코드 2는 확인 절차, 시험 코드 3은 정적 대조와 Sfx 사본 가드. 둘 다 이 파일의 최종본):
  1. E0 확인 절차(시험 코드 2): 통과 기준 모두 참. 못 미치면 C4-03만 멈춘다.
  2. E1 MiningFeedback 줄(C3-E1): 통합 절 C4-03 E1 그대로.
  3. E2 주소 한 곳(C3-E2, C4-A02·A03): 게임 소유 컨테이너의 모든 스크립트 Source(QAOwners는 건너뛴다)에서 주석 포함 '9118587493'이 든 줄 1이고, 그 줄의 경로가 정확히 MiningFeedback 자신, 줄 글자가 정확히 `local BREAK_SOUND_ID = "rbxassetid://9118587493"`, 그 줄의 8자리 이상 숫자 덩어리 1(BASE C4-R04 ⑤). 'rbxassetid' 줄 1, 'impact_explosion' 0, 'http://'·'https://' 0. 고치기 전 0·0·2·0이라 FAIL.
  4. E3 Sfx 사본 가드(C3-E3): 통합 절 C4-03 E3 그대로(앞뒤 PASS). 이 호출이 `SmtSfx`를 만들었으면(실패) 그 자리에서 지우고 'CLEANUP' 줄을 낸다.
  5. E4 Sfx 정적(C3-E4): 통합 절 C4-03 E4 그대로.
  6. E5 회귀: 시험 코드 1이 모두 그대로 PASS.
  7. E6 RT-57: 'RT-57 읽기' 표의 CA1 줄.
  8. E7 정리: `ServerStorage.__SelfCheck_CA1` 없음, Edit `SoundService.SmtSfx` 없음, `shared.__RT57_CA1` nil. (통합 절의 'SoundService·ServerStorage·Workspace 직계 자식 수가 시작 때와 같음'은 다른 단위가 같은 시간에 임시 폴더와 미리보기를 만들므로 쓰지 않는다.)
  - C4-03을 멈췄으면 시험 코드 3의 E1·E2·E4는 고친 뒤에도 FAIL이다(그때는 C4-03 판정에 쓰지 않는다. E3는 PASS).
- **끝낼 때 보고(RB-05, W4-93)**: numbers에 **4c 뒤 효과음 표**를 적는다. 14키마다 등록하는 곳, 파일(또는 'BREAK_SOUND_ID'), 크기, 높이다. MiningFeedback 밖 9키는 각 컨트롤러 Source를 읽어 적는다(HudController 5: ui_click·ui_tick·ui_open·ui_close·bag_full, SellReceipt 1: sell_cha, ShopController 1: ui_buy, ToastController 2: goal_done·ui_deny). 숫자 에셋 id는 적지 않고 'BREAK_SOUND_ID'로 적는다. 대신할 소리(action_jump_land.mp3, 높이 0.9, 크기 0.3·0.45)도 한 줄 적는다. 확인 Play 지시문이 이 표로 센다.
- **확인 Play로 넘길 것**: P-SND0~P-SND9(PLAYPLAN V1a 3·4·5·15·16, V2c 16, V5a). P-SND6은 CEO 듣기(CEO-04), P-SND9는 T18M·T19 G-25. P-SND1·P-SND4·P-SND7은 아래 '모음 고쳐 읽기'의 글을 쓴다. W4-81의 검수(두 키 소리의 IsLoaded·TimeLength를 값으로, 14키 재생 K7-10)는 P-SND1·P-SND5다.
- **지킬 것**: 통합 절 그대로(Sfx는 14키 공유 모듈이고 바뀌는 것은 fallback을 준 두 키뿐, register 안의 새 일은 pcall로 감싸 Init이 멈추지 않는다, 숫자 주소는 한 줄, 클라이언트 실행 때 SmtSfx와 Sound 2개가 Init 무렵 생긴다, 겹침 규칙은 그대로이고 CEO가 듣고 크기만 낮출 수 있다).

#### C4-04 가판 앞·판매·가득에서 첫 안내 숨기고 10초 창 멈추기 (단위 CA2. 근거: W4-48, W4-90, W4-105 Q-CA4, X-IA-01)

- **원인**: 통합 절 C4-04 그대로다. W4-90이 같은 원인과 규칙 (라)를 확정했다. 모달·로딩(Hidden)도 같은 규칙이라 숨는 동안 창을 멈추고 횟수를 늘리지 않는다(이월 K2-02의 판단 자료 '모달을 여닫을 때마다 3번 가운데 하나가 준다'는 '주지 않는다'로 답한다).
- **자리·바꿀 내용**: 통합 절 AC-9·AC-10·AC-12·AC-14(앞·뒤 글 그대로).
- **Edit 확인 사례**: 이 파일 시험 코드 4(21줄). 통합 절 C4-04의 E0~E13 그대로이고 끝 검수 RB-06·W4-90의 사례 넷을 더했다(기대값은 지금 코드와 AC-10 '뒤' 글을 파이썬 상태기계로 옮겨 돌린 값이다. 출력 꼴은 '결과:shows'):
  1. E14 터치 가판에 선 채 첫 창 시각을 넘긴 뒤 나오기: 0 Shop, 12 Shop, 25 Shop, 26 Mine, 30 Mine, 36.5 Mine → 'none:0,none:0,none:0,intro:1,intro:1,none:1'(지금 'intro:1,none:1,none:1,none:1,none:1,intro:2').
  2. E14p 같은 입력, PC → 'intro:1,none:1,none:1,none:1,none:1,intro:2'(앞뒤 같다. PC 가판 앞 안내는 그대로).
  3. E15 터치 Shop ↔ Mine 왕복 다섯 번: 0 Mine, 1 Shop, 2 Mine, 3 Shop, 4 Mine, 5 Shop, 6 Mine, 7 Shop, 8 Mine, 9 Shop, 10 Mine, 14.5 Mine, 15 Mine → 'intro:1,none:1'을 다섯 번 + 'intro:1,intro:1,none:1'(shows 1, 보인 시간 합 10초). 지금 코드는 'intro:1' 열 번 + 'none:1' 세 번이라 FAIL이다. 모드 조건만 더하고 창을 멈추지 않는 잘못된 구현도 shows가 늘어 이 사례에 잡힌다.
  4. E15p 같은 입력, PC → 'intro:1' 열 번 + 'none:1' 세 번(앞뒤 같다).
  - 고치기 전 FAIL 13줄(E0, E1, E2, E3, E4, E5 둘, E10a, E11, E12, E13, E14, E15), 앞뒤 PASS 8줄(E6, E7, E8, E9, E10b, E10c, E14p, E15p). 고친 뒤 21줄 모두 PASS. (RB-06은 'E15는 지금 코드에서 통과한다'고 적었으나 줄 전체를 비교하면 지금 코드는 FAIL이다. 이 파일이 맞다.)
  - 코드 읽기: 통합 절 C4-04의 15 그대로(`_hintStep`을 부르는 곳은 recompute 하나이고 그 입력 표에 touch가 있다. `hiddenAt`을 읽는 곳은 `_hintStep`뿐이다).
- **확인 Play로 넘길 것**: P-HINT1~P-HINT6(PLAYPLAN V1b 3·8, V4a Play 2~5). P-HINT1·P-HINT3·P-HINT4·P-HINT5·P-HINT6은 '모음 고쳐 읽기'의 글을 쓴다. 패드 캡은 T18M.
- **지킬 것**: 통합 절 그대로(주 경로 G-04, touch 한 줄이 빠지면 E0가 잡는다, 알려진 한계 '창이 끝나기 한 걸음 안에 숨었다가 다시 보이면 0.15초 이하 깜빡임').
- **정보보안 조건**: 표시만이라 go다. C4-S10.

#### C4-05 PC 키 안내 글자가 줄임표로 잘리는 것 (단위 CA2. 근거: W4-52, W4-89, W4-105 Q-CA5, G-01)

- **원인·자리·바꿀 내용**: 통합 절 C4-05 그대로다(AC-3·AC-11, ① GetTextSize 자연 폭과 ② 잘림을 잠깐 끈 TextBounds ÷ 배율 가운데 큰 값). W4-89가 방법을 확정했다(기다리는 함수 GetTextBoundsAsync는 쓰지 않는다).
- **Edit 구현 전 읽기**: 통합 절 그대로(판정이 아니고 보고에 적는다).
- **Edit 확인 사례**: 이 파일 시험 코드 5(통합 절 시험 코드 5에서 폴더 이름 줄만 바뀌었다). 사례와 기대는 통합 절 C4-05 1~12 그대로다(고치기 전 FAIL: C1, C2, C2b, C3, C4, C5, C5b, C6, C7, C8. 앞뒤 PASS: C9). 끝의 RT-57은 'RT-57 읽기'의 CA2 줄이다.
- **확인 Play로 넘길 것**: P-KEY0~P-KEY7(PLAYPLAN V1b 1~9). P-KEY2·P-KEY3·P-KEY4는 '모음 고쳐 읽기'의 글을 쓴다. 1080p·배율 1.25 이상의 긴 영어 글은 T18M·T19.
- **지킬 것**: 통합 절 그대로(②의 되돌리기가 빠지면 긴 글이 판 밖으로 넘친다, 최대 320과 가운데 정렬 그대로, 힌트 보임 조건·시간·횟수와 판매·채굴 입력 경로는 건드리지 않는다). 같은 폭 계산을 쓰는 `ToastController.fitChip`은 4c 범위 밖이라 고치지 않는다(W4-89: 같은 눈으로 보기만 하고 틀리면 다음 고치기).
- **정보보안 조건**: 표시만이라 go다. C4-S10(BASE R.1: GetTextSize는 양보가 없고 ActionController에 TX 구간이 없다).

#### C4-06 판매 거절 응답 뒤 1초 잠금과 판매 직후 빈 가방 경고 쉬기 (단위 CA2. 근거: W4-33, W4-72, W4-82, W4-105 Q-CA6, A-02, VT18-03)

- **원인**: 통합 절 C4-06 그대로다(판매를 보내는 길은 ActionController 하나이고, 거절이 이어져도 0.5초 잠금만 걸려 정직한 연타가 서버 Sell 속도 제한 버킷에 걸린다. A-02 보고의 위치 'MiningInput'은 틀렸고 판매 입력은 ActionController, 거절을 받는 곳은 SellReceipt·HudController다. W4-82 ③). 더해서 **VT18-03**(W4-82 ①): 판매가 성공해 가방이 0이 된 직후의 E 연타가 '팔 것이 없어요' 토스트·흔들기·ui_deny를 낸다. `ActionController.onInteract`(650~668줄)는 상인 12스터드 안에서 가방이 0이면 잠금과 상관없이 바로 `feedback("warn", "toast.nothing_to_sell")`을 부르기 때문이다(코드로 확인했다).
- **자리**: 통합 절 C4-06 그대로 + onInteract의 빈 가방 가지(663~667줄)와 머리 주석 7줄.
- **바꿀 내용**:
  - 잠금(C4-06): 통합 절 AC-1·AC-2·AC-4·AC-5·AC-6·AC-7·AC-8·AC-13·AC-15·AC-16(앞·뒤 글 그대로). 잠그는 응답은 ok가 true가 아닌 모든 SellResult(TooFar·Empty·Unreachable·Busy 등)이고 잠금 칸은 `S.sellDeniedAt` 하나, 탭·E·X가 같은 `_trySell`을 지난다(W4-72). 풀릴 때 자동으로 보내지 않는다. `sendSell` 안의 `HudController.noteSellRequest()` 호출(보낸 직후)은 그대로 둔다(C4-08이 기댄다).
  - VT18-03(AC-17·AC-18): 마지막 판매 전송 시각(`S.lastSellAt`. `_trySell`이 보낸 순간 적는다)부터 `SELL_DENY_LOCK_SECONDS`(1.0초) 안의 빈 가방 E·X는 경고(토스트·흔들기·ui_deny)를 내지 않고 조용히 무시한다. 그 뒤는 지금처럼 경고하고 3초 쿨다운도 그대로다. 판매를 보낸 적이 없으면(`S.lastSellAt` = −∞) 지금과 같다. 기준이 '거절 응답을 받은 시각'(`S.sellDeniedAt`)이 아니라 '보낸 시각'인 것은 W4-82 ①의 글자다. 새 이름 0, 서버 호출 0, Config 칸 0이고 `sendSell`·`_trySell`·잠금 칸은 건드리지 않는다. 터치 버튼은 가방이 0이면 판매 모드가 아니어서 이 경고가 원래 나지 않는다(바뀌는 것은 E·X뿐이다).

AC-17 앞(onInteract 끝 663~667줄. 글자 그대로, 탭 들여쓰기):

```lua
	if S.inputs.bagKg > 0 then
		sendSell()
	else
		feedback("warn", "toast.nothing_to_sell")
	end
```

AC-17 뒤:

```lua
	if S.inputs.bagKg > 0 then
		sendSell()
	elseif now() - S.lastSellAt >= SELL_DENY_LOCK_SECONDS then -- VT18-03(W4-82 ①): 판매를 보낸 뒤 1초 안의 빈 가방 E 는 경고하지 않는다(판매로 가방이 막 빈 직후의 남은 연타)
		feedback("warn", "toast.nothing_to_sell")
	end
```

AC-18 앞(머리 7줄. 글자 그대로):

```lua
--   상인 앞에서 가방이 비었으면 E·X 는 Sell 을 보내지 않고 흔들기와 toast.nothing_to_sell 만 낸다(쿨다운 3초). 가득(Full)에서는 탭·클릭·R2 가 흔들기 + 토스트 mine.bag_full(쿨다운 3초).
```

AC-18 뒤:

```lua
--   상인 앞에서 가방이 비었으면 E·X 는 Sell 을 보내지 않고 흔들기와 toast.nothing_to_sell 만 낸다(쿨다운 3초. 판매를 보낸 뒤 1초 안이면 그것도 내지 않는다, VT18-03). 가득(Full)에서는 탭·클릭·R2 가 흔들기 + 토스트 mine.bag_full(쿨다운 3초).
```

- **Edit 확인 사례**: 이 파일 시험 코드 6. 통합 절 C4-06의 E14·E1~E10·E15·E16(사례와 기대 그대로)에 VT18-03의 둘을 더했다.
  1. E17 VT18-03 동작(W4-82 ①의 'Edit 사례'. 1초보다 짧은 창은 Play로 재지 않는다, W4-101): 게임 스크립트에 새 이름을 만들지 않으려고, 시험 폴더 안 둘째 사본(`ActionControllerSeam`)에만 `Controller._onInteract = onInteract` 한 줄을 덧붙여 onInteract를 부른다. 가짜 플레이어(HRP는 Workspace Merchant 태그 피벗 자리, 살아 있음, DataLoaded), 가짜 토스트·sfx·net·시계를 쓰고 화면 표(_E)는 비운다. (a) 100초에 판매를 보냈다고 두고 100.5초·100.99초의 빈 가방 E → 토스트·ui_deny·전송 0/0/0 (b) 101.0초 → 1/1/0 (c) 회귀: 보낸 적 없음 → 200초 1/1/0, 201초 0/0/0(3초 쿨다운) (d) 회귀: 가방 3 → 0/0/1(Sell 한 번). 고치기 전 (a)(b) FAIL, (c)(d) PASS. Workspace에 Merchant 태그가 없으면 'SKIP E17' 줄을 내고 판정하지 않는다(1~2분 뒤 다시).
  2. E18 VT18-03 소스(주석 뗀 줄): `if S.inputs.bagKg > 0 then` 다음 네 줄이 `sendSell()` / `elseif now() - S.lastSellAt >= SELL_DENY_LOCK_SECONDS then` / `feedback("warn", "toast.nothing_to_sell")` / `end`이고, `local SELL_DENY_LOCK_SECONDS = 1.0`이 `local function onInteract(gameProcessed)`보다 앞이다. 고치기 전 FAIL.
  - 줄 수: 고치기 전 FAIL 19줄(E14, E1, E2-E3 오류 한 줄, E4, E5' 일곱 줄, E7, E9, E10, E15, E16, E17a, E17b, E18), 앞뒤 PASS 4줄(E6, E8, E17c, E17d). 고친 뒤 PASS 24줄, FAIL 0.
  - 'AC keys' 줄은 고치기 전과 비교해 `_onSellResult` 하나만 는다(`_onInteract`는 시험 사본에만 있어 이 줄에 나오지 않는다).
  - 통합 절 E9의 '선택' 버킷 모의(BASE C4-R09·RED 2.1이 허락)는 넣지 않았다. RED 2.1의 조건이 burst·perSec 값과 식을 시험 코드 파일에 쓰지 못하게 하는데, 드롭 수를 내려면 서버 버킷 식(호출당 토큰 수 포함)을 이 파일에 옮겨 적어야 한다. Sell 버킷과 맞는지는 정보보안 두 검토의 모의(BASE R.2.2, RED 2.1: 계속 거절되는 정직한 연타에서도 보통의 왕복에서는 드롭 0이고 왕복이 아주 길 때만 다시 날 수 있다. 모의 조건과 값은 security 레포 검토 파일에만 있다)와 확인 Play P-SELL1·V5(V-23·A-02 대조)가 본다.
- **확인 Play로 넘길 것**: P-SELL0~P-SELL9(PLAYPLAN V1b 10, V4a 6, V3a 7, V5b 5). P-SELL1·P-SELL5는 '모음 고쳐 읽기'의 글, P-SELL8(VT18-03)·P-SELL9(Unreachable 거절)는 새 항목이다.
- **지킬 것**: 통합 절 그대로(판매 전체가 막힐 위험은 E6·E14·E3의 101.0·P-SELL2, Init 실패는 E16·P-SELL0, 거절 직후 더 다가가 누른 판매가 최대 1초 늦어질 수 있다, 왕복이 아주 길면 드롭이 다시 날 수 있다, QA 판매 명령의 거절도 클라이언트를 1초 잠근다). VT18-03은 빈 가방 경고 가지만 바꾼다(E17c·E17d·P-SELL4가 지킨다). 알려진 한계: 왕복이 1초를 넘으면 판매가 끝난 직후의 빈 가방 E에 경고가 다시 날 수 있다(전송 시각 기준, W4-82 ①의 글자라 받아들인다). QA 판매 명령은 `S.lastSellAt`를 적지 않으므로 QA 판매 직후의 빈 가방 E는 지금처럼 경고한다. 서버 teleport(QA teleport·부활) 뒤 건너뛰기 구간(SecurityConfig의 `SKIP_TELEPORT`, 값은 security 레포) 안에 상인 앞에서 누른 E는 땅에서도 Unreachable로 거절되고(신호 0, 드롭 0) 4c 뒤에는 이 거절에도 1초 잠금이 붙는다(W4-110이 받아들였다. BASE C4-R13).
- **정보보안 조건**: go-with-conditions(BASE R.1·R.2.2, RED 2.1). C4-S01, C4-S05(고친 문장, BASE R.7.1: 서버의 SellResult 가운데 ok가 true가 아닌 모든 응답 뒤의 클라이언트 편의다. 보내기를 줄이기만 하고 풀릴 때 자동으로 보내지 않는다. 잠금 칸은 `S.sellDeniedAt` 하나이고 탭·E·X가 같은 `_trySell`을 지난다. 서버 SellService 검사와 Sell 속도 제한, 정직한 15분의 Sell 드롭 기대 0은 그대로다. 잠금 시간은 지역 상수), BASE C4-R08(`net.fire(remoteName)` 줄 하나 그대로, 잠금은 `_sellAllowed`에 AND로만, `onSellResult`는 시각만 적고 소리·토스트·전송 0(E15), Init에서 `loadModules()` 뒤에 연결(E16), 확인은 실제 E 입력, 직접 FireServer는 대조로만(P-SELL7)), RED C4-R04(같은 뜻), BASE C4-R13(건너뛰기 구간 값을 10장·보고에 옮기지 않는다), C4-S12. VT18-03은 `S.lastSellAt`만 읽고 보내는 길이 없어 C4-S01 안이다(BASE R.2.2, RED 2.1).

#### CA 시험 코드 (최종본)

모두 execute_luau(Edit) 한 번짜리이고 30초 안에 끝난다. 반복은 횟수 상한이 있는 for이거나 os.clock 상한이 있는 대기뿐이다. 폴더를 쓰는 시험(1·3·4·5·6)은 첫머리의 `UNIT` 한 줄로 폴더 이름(`ServerStorage.__SelfCheck_<UNIT>`)을 정한다. 구현 에이전트는 그대로(CA1·CA2), 검수 에이전트는 'VCA1'·'VCA2'로 바꿔 돌린다. 시작할 때 그 폴더가 있으면 'BUSY'를 돌려주고 멈추고(내 앞 호출이 남긴 것이면 지우고 다시), 끝 줄에서 `left=false`를 본다. 줄이 길어 보이는 곳은 글자 그대로 쓴다(탭 들여쓰기를 비교하는 곳이 있다). 통합 절의 시험 코드와 다른 곳은 시험 코드마다 머리에 적었다.

##### 시험 코드 1: MiningFeedback(C4-01·C4-02), 단위 CA1

통합 절 시험 코드 1에서 폴더 이름 줄만 바뀌었다(`UNIT`·`BOX` 두 줄을 더하고, BUSY 검사·폴더 이름·끝의 left 검사가 `BOX`를 쓴다). 사례와 기대값은 그대로다.

```lua
-- [CA 시험 코드 1] C4-01·C4-02 MiningFeedback. execute_luau(Edit) 한 번. 고치기 전에 한 번, 고친 뒤에 한 번 돌린다.
-- 사본만 require 하고 Init·Start 는 부르지 않는다. 실제 플레이어·Sfx·ClientFx·PlayerGui 를 쓰지 않는다. 돌려주는 글은 ASCII 와 숫자뿐이다.
local UNIT = "CA1" -- 이 단위의 이름. 검수 에이전트는 "VCA1" 로 바꿔 돌린다(남의 __SelfCheck_* 는 보지도 지우지도 않는다)
local BOX = "__SelfCheck_" .. UNIT
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local Client = game:GetService("StarterPlayer").StarterPlayerScripts.Client
if SS:FindFirstChild(BOX) ~= nil then
	return "BUSY: " .. BOX .. " exists"
end
local box = Instance.new("Folder")
box.Name = BOX
local sharedCopy = Instance.new("Folder")
sharedCopy.Name = "Shared"
sharedCopy.Parent = box
local namesCopy = RS.Shared.Names:Clone()
namesCopy.Parent = sharedCopy
local formatCopy = RS.Shared.Format:Clone()
formatCopy.Parent = sharedCopy
local themeCopy = RS.Shared.UI.Theme:Clone()
themeCopy.Parent = sharedCopy
local client = Instance.new("Folder")
client.Name = "Client"
client.Parent = box
Client.Core:Clone().Parent = client
local ctl = Instance.new("Folder")
ctl.Name = "Controllers"
ctl.Parent = client
for _, n in ipairs({ "MiningFeedback", "DebrisPool", "TargetSelector", "MiningInput" }) do
	Client.Controllers[n]:Clone().Parent = ctl
end
local gui = Instance.new("Folder")
gui.Name = "Gui"
gui.Parent = box
local fx = Instance.new("Folder")
fx.Name = "Fx"
fx.Parent = box
local nodes = Instance.new("Folder")
nodes.Name = "Nodes"
nodes.Parent = box
box.Parent = SS
local L, rerr = nil, nil
task.spawn(function()
	local ok, res = pcall(function()
		return {
			MF = require(ctl.MiningFeedback),
			TS = require(ctl.TargetSelector),
			Names = require(namesCopy),
			Format = require(formatCopy),
			Theme = require(themeCopy),
		}
	end)
	if ok then
		L = res
	else
		rerr = tostring(res)
	end
end)
local t0 = os.clock()
while L == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if L == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local MF, TS, Names = L.MF, L.TS, L.Names
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function case(name, fn)
	local ok, err = pcall(fn)
	if not ok then
		check(name, false, "error " .. tostring(err))
	end
end
local ME, OTHER = 111, 222 -- 가짜 id(계정 번호가 아니다)
local clock, nowCalls, toasts = 0, 0, 0
local plays, queue, pool = {}, {}, {}
local function fakeDelay(seconds, fn)
	queue[#queue + 1] = { at = clock + seconds, fn = fn }
end
local function advance(to) -- 가짜 시계를 to 까지 보내며 예약을 시각 순서로 돌린다(횟수 상한 100, while 없음)
	for _ = 1, 100 do
		local bi = nil
		for i, q in ipairs(queue) do
			if q.at <= to and (bi == nil or q.at < queue[bi].at) then
				bi = i
			end
		end
		if bi == nil then
			break
		end
		local q = table.remove(queue, bi)
		clock = q.at
		q.fn()
	end
	clock = to
end
local function played()
	return table.concat(plays, ",")
end
local function count(key)
	local n = 0
	for _, k in ipairs(plays) do
		if k == key then
			n += 1
		end
	end
	return n
end
local function lit() -- 이 사례의 풀에서 켜진 글자 수와 마지막 'Main|Sub'
	local n, text = 0, ""
	for _, item in ipairs(pool) do
		if item.gui.Enabled then
			n += 1
			text = item.main.Text .. "|" .. (if item.sub.Visible then item.sub.Text else "")
		end
	end
	return n, text
end
local function sc()
	MF._reset()
	TS._reset()
	gui:ClearAllChildren()
	fx:ClearAllChildren()
	nodes:ClearAllChildren()
	clock, nowCalls, toasts, plays, queue = 0, 0, 0, {}, {}
	MF._deps = {
		names = Names,
		config = {
			Play = {
				Feel = { predictedImpact = true, hitStopMaxMs = 100, matchWindowMs = 250 },
				Fx = { oneHitFullCount = 3, floatTextPool = 8, debrisPool = 24 },
			},
			ById = { Ore = {} },
		},
		theme = L.Theme,
		strings = {
			get = function(k)
				return if k == "mine.one_hit" then "ONE" else k
			end,
			has = function()
				return true
			end,
		},
		format = L.Format,
		net = {
			on = function() end,
		},
		sfx = {
			register = function()
				return true
			end,
			play = function(key)
				plays[#plays + 1] = key
			end,
		},
		player = { UserId = ME, Character = nil },
		playerGui = gui,
		fxRoot = fx,
		tweenService = {
			Create = function()
				return { Play = function() end, Cancel = function() end }
			end,
		},
		now = function()
			nowCalls += 1
			return clock
		end,
		delay = fakeDelay,
		peers = {
			ToastController = {
				show = function()
					toasts += 1
				end,
			},
		},
	}
	TS._deps = { names = Names }
	pool = MF._buildFloatPool(gui, fx, 8)
	MF._setState({ myUserId = ME, oneHit = MF._newOneHit(0, 3), floatPool = pool })
end
local function node(id, maxHp, pos)
	local m = Instance.new("Model")
	m.Name = "Node_" .. id
	local body = Instance.new("Part")
	body.Name = "Body"
	body.Size = Vector3.new(4, 4, 4)
	body.Anchored = true
	body.CanCollide = false
	body.CanTouch = false
	body.CanQuery = false
	body.Position = pos or Vector3.new(5, 2, 5)
	body.Parent = m
	m.PrimaryPart = body
	m:SetAttribute(Names.Attr.NodeId, id)
	m:SetAttribute(Names.Attr.MaxHp, maxHp)
	m:SetAttribute(Names.Attr.Hp, maxHp)
	m.Parent = nodes
	TS._track(m)
	return body.Position
end
local P = Vector3.new(5, 0, 5)
local FAR = Vector3.new(500, 0, 500)

-- ===== C4-01 =====
case("C1-E1", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, nil, { position = P, mine = true })
	check("C1-E1 nil id", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E2", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, 0 / 0, { position = P, mine = true })
	check("C1-E2 NaN id", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E3", function()
	sc()
	clock = 10
	local ok = pcall(MF._onNodeBroken, nil, "Stone", nil, false, ME, P)
	check("C1-E3 event path", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E4", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, nil)
	check("C1-E4 no info", ok and played() == "", tostring(ok) .. "|" .. played())
end)
case("C1-E5", function()
	sc()
	clock = 10
	local ok = pcall(MF.playBreak, nil, { position = P, mine = true, oneShot = true, full = true, ordinal = 1 })
	local n, text = lit()
	check("C1-E5 one-shot full", ok and played() == "break_one" and n == 1 and text == "ONE|" and toasts == 1, tostring(ok) .. "|" .. played() .. "|" .. n .. "|" .. text .. "|" .. toasts)
end)
case("C1-E6", function()
	sc()
	clock = 10
	local char = Instance.new("Model")
	char.Name = "Char"
	local hrp = Instance.new("Part")
	hrp.Name = "HumanoidRootPart"
	hrp.Anchored = true
	hrp.CanCollide = false
	hrp.CanTouch = false
	hrp.CanQuery = false
	hrp.Position = Vector3.new(5, 0, 5)
	hrp.Parent = char
	char.Parent = nodes
	MF._deps.player.Character = char
	local ok = pcall(MF.playBreak, nil, { position = Vector3.new(6, 0, 5), mine = false })
	MF._deps.player.Character = nil
	check("C1-E6 others near", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E7", function()
	sc()
	local pos = node(1, 8)
	clock = 40
	MF._onNodeBroken(1, "Stone", nil, false, ME, pos)
	clock = 40.2
	local ok = pcall(MF._onNodeBroken, nil, "Stone", nil, false, OTHER, pos)
	clock = 40.5
	MF._onMineHit(1, 4, 0, ME)
	check("C1-E7 nil keeps others", ok and played() == "break", tostring(ok) .. "|" .. played())
end)
case("C1-E8", function()
	sc()
	clock = 60
	MF.playBreak(3, { position = P, mine = false })
	clock = 62.5
	local n0 = nowCalls
	local ok1 = pcall(MF.playBreak, nil, { position = P, mine = false })
	local d1 = nowCalls - n0
	clock = 62.6
	n0 = nowCalls
	local ok2 = pcall(MF.playBreak, nil, { position = P, mine = false })
	local d2 = nowCalls - n0
	check("C1-E8 prune on nil", ok1 and ok2 and d1 == 1 and d2 == 0, tostring(ok1) .. tostring(ok2) .. "|" .. d1 .. "," .. d2)
end)
case("C1-E9a", function()
	sc()
	local pos = node(1, 8)
	clock = 40
	MF._onNodeBroken(1, "Stone", nil, false, ME, pos)
	clock = 40.5
	MF._onMineHit(1, 4, 0, ME)
	clock = 40.99
	MF._onMineHit(1, 4, 0, ME)
	local mid = played()
	clock = 41.0
	MF._onMineHit(1, 4, 0, ME)
	check("C1-E9a late hit dropped", mid == "break" and played() == "break,hit", mid .. "|" .. played())
end)
case("C1-E9b", function()
	sc()
	local pos = node(1, 8)
	clock = 20
	MF._onNodeBroken(1, "Stone", nil, true, ME, pos)
	clock = 20.05
	MF._onMineHit(1, 8, 0, ME)
	local n, text = lit()
	check("C1-E9b one-shot text", played() == "break_one" and n == 1 and text == "-8|ONE", played() .. "|" .. n .. "|" .. text)
end)
case("C1-E9c", function()
	sc()
	local d = {}
	local times = { 100, 100.5, 102.6, 102.7 }
	for i = 1, 4 do
		clock = times[i]
		local n0 = nowCalls
		MF._onNodeBroken(i, "Stone", nil, false, OTHER, FAR)
		d[i] = nowCalls - n0
	end
	local got = table.concat(d, ",")
	check("C1-E9c now calls", got == "2,3,4,3", got)
end)
case("C1-E10", function()
	sc()
	clock = 50
	MF.playBreak("n1", { position = P, mine = true })
	clock = 50.5
	MF._onMineHit("n1", 4, 0, ME)
	check("C1-E10 non-number id", played() == "break", played())
end)
case("C1-E11", function()
	sc()
	for i = 1, 32 do
		clock = 300 + i * 0.01
		MF._onNodeBroken(i, "Stone", nil, false, OTHER, FAR)
	end
	clock = 300.5
	local n0 = nowCalls
	local ok = pcall(MF.playBreak, nil, { position = P, mine = false })
	local dN = nowCalls - n0
	clock = 300.6
	MF._onMineHit(1, 4, 0, ME)
	check("C1-E11 nil on full table", ok and dN == 32 and played() == "", tostring(ok) .. "|" .. dN .. "|" .. played())
end)
case("C1-static", function()
	local Lns = string.split(Client.Controllers.MiningFeedback.Source, "\n")
	local head, write, forLine, posLine, writes = nil, nil, nil, nil, 0
	for i, l in ipairs(Lns) do
		if l == "function MiningFeedback.playBreak(nodeId, info)" then
			head = i
		end
		if string.find(l, "brokenAt[nodeId] = nowSeconds()", 1, true) then
			writes += 1
			write = i
		end
		if head ~= nil and forLine == nil and l == "\tfor id, at in pairs(brokenAt) do" then
			forLine = i
		end
		if head ~= nil and posLine == nil and l == "\tif position == nil then" then
			posLine = i
		end
	end
	local noEarlyReturn = head ~= nil and write ~= nil and head < write
	if noEarlyReturn then
		for i = head + 1, write - 2 do
			if string.find(Lns[i], "return", 1, true) then
				noEarlyReturn = false
			end
		end
	end
	local okA = writes == 1
		and noEarlyReturn
		and Lns[write] == "\t\tbrokenAt[nodeId] = nowSeconds()"
		and string.sub(Lns[write - 1], 1, 43) == "\tif nodeId ~= nil and nodeId == nodeId then"
		and Lns[write + 1] == "\tend"
		and forLine ~= nil
		and posLine ~= nil
		and write + 1 < forLine
		and forLine < posLine
	check("C1-static guard", okA, tostring(writes) .. "|" .. tostring((forLine or 0) - (write or 0)))
end)

-- ===== C4-02 =====
case("C2-a", function()
	sc()
	for i = 1, 33 do
		clock = 10 + i * 0.01
		MF._onNodeBroken(i, "Stone", 1, false, OTHER, nil)
	end
	clock = 10.40
	MF._onMineHit(1, 4, 0, ME)
	local h1 = count("hit")
	MF._onMineHit(2, 4, 0, ME)
	MF._onMineHit(33, 4, 0, ME)
	check("C2-a oldest dropped at 33", h1 == 1 and count("hit") == 1, h1 .. "|" .. count("hit"))
end)
case("C2-a-edge", function()
	sc()
	for i = 1, 32 do
		clock = 10 + i * 0.01
		MF._onNodeBroken(i, "Stone", 1, false, OTHER, nil)
	end
	clock = 10.40
	MF._onMineHit(1, 4, 0, ME)
	check("C2-a-edge 32 keeps all", count("hit") == 0, count("hit"))
end)
case("C2-b", function()
	sc()
	clock = 20
	for i = 1, 40 do
		MF._onNodeBroken(100 + i, "Stone", 1, false, OTHER, nil)
	end
	clock = 20.1
	MF._onMineHit(140, 4, 0, ME)
	local h0 = count("hit")
	for i = 1, 39 do
		MF._onMineHit(100 + i, 4, 0, ME)
	end
	check("C2-b same time 40", h0 == 0 and count("hit") == 8, h0 .. "|" .. count("hit"))
end)
case("C2-c", function()
	local m = MF._newMatcher(0.25)
	for i = 1, 12 do
		m.noteEarly(i, 10 + i * 0.01)
	end
	local n, first, last = #m.early, m.early[1].nodeId, m.early[#m.early].nodeId
	local took1 = m.takeEarly(1, 10.2)
	local took12 = m.takeEarly(12, 10.2)
	local m2 = MF._newMatcher(0.25)
	for _ = 1, 50 do
		m2.noteEarly(9, 30)
	end
	local n2 = #m2.early
	local took9 = m2.takeEarly(9, 30.1)
	check(
		"C2-c early cap",
		n == 8 and first == 5 and last == 12 and took1 == false and took12 == true and n2 == 8 and took9 == true,
		n .. "," .. first .. "," .. last .. "," .. tostring(took1) .. "," .. tostring(took12) .. "," .. n2 .. "," .. tostring(took9)
	)
end)
case("C2-d", function()
	local m = MF._newMatcher(0.25)
	m.noteEarly("A", 10.00)
	local a1 = m.takeEarly("A", 10.20)
	local a2 = m.takeEarly("A", 10.20)
	local b1 = m.takeEarly("B", 10.10)
	local m3 = MF._newMatcher(0.25)
	m3.noteEarly("A", 10.00)
	local a3 = m3.takeEarly("A", 10.30)
	local m4 = MF._newMatcher(0.25)
	local maxLen = 0
	for i = 0, 19 do
		m4.noteEarly("A", 10 + 0.05 * i)
		maxLen = math.max(maxLen, #m4.early)
	end
	check("C2-d matcher regression", a1 == true and a2 == false and b1 == false and a3 == false and maxLen <= 6, tostring(a1) .. tostring(a2) .. tostring(b1) .. tostring(a3) .. "|" .. maxLen)
end)
case("C2-d4", function()
	sc()
	clock = 9.95
	MF._onMineHit(1, 4, 4, ME)
	clock = 10.00
	MF.onSwing(1)
	advance(10.30)
	local r4 = count("hit")
	sc()
	clock = 10.00
	MF.onSwing(1)
	advance(10.16)
	clock = 10.20
	MF._onMineHit(1, 4, 4, ME)
	advance(10.30)
	local r5 = count("hit")
	sc()
	clock = 10.00
	MF.onSwing(1)
	clock = 10.05
	MF._onMineHit(1, 4, 4, ME)
	advance(10.30)
	local r7 = count("hit")
	sc()
	clock = 9.70
	MF._onMineHit(1, 4, 4, ME)
	clock = 10.00
	MF.onSwing(1)
	advance(10.30)
	local live = count("hit")
	check("C2-d4 swing order", r4 == 1 and r5 == 1 and r7 == 1 and live == 2, r4 .. "," .. r5 .. "," .. r7 .. "," .. live)
end)
case("C2-e", function()
	sc()
	clock = 10
	MF._onNodeBroken(1, "Stone", 1, true, ME, nil)
	clock = 10.05
	MF._onMineHit(1, 8, 0, ME)
	local e1 = count("hit")
	sc()
	clock = 10
	MF._onMineHit(1, 8, 0, ME)
	MF._onNodeBroken(1, "Stone", 1, true, ME, nil)
	local e2 = count("hit")
	sc()
	clock = 10
	MF._onNodeBroken(1, "Stone", 1, false, ME, nil)
	clock = 11.2
	MF._onMineHit(1, 8, 0, ME)
	local e3 = count("hit")
	sc()
	local tStart = os.clock()
	for i = 1, 1000 do
		clock = 40 + i * 0.001
		MF._onNodeBroken(1000 + i, "Stone", 1, false, OTHER, nil)
	end
	clock = 41.05
	MF._onMineHit(2000, 4, 0, ME)
	local e4 = count("hit")
	local ms = math.floor((os.clock() - tStart) * 1000)
	check("C2-e VT15-13 regression", e1 == 0 and e2 == 1 and e3 == 1 and e4 == 0, e1 .. "," .. e2 .. "," .. e3 .. "," .. e4 .. " ms=" .. ms)
end)
case("C2-g", function()
	sc()
	clock = 50
	for i = 1, 32 do
		MF._onNodeBroken(500 + i, "Stone", 1, false, OTHER, nil)
	end
	clock = 50.5
	local okNil = pcall(MF.playBreak, nil, {})
	local okNaN = pcall(MF.playBreak, 0 / 0, {})
	clock = 50.6
	for i = 1, 32 do
		MF._onMineHit(500 + i, 4, 0, ME)
	end
	check("C2-g nil NaN on full table", okNil and okNaN and count("hit") == 0, tostring(okNil) .. tostring(okNaN) .. "|" .. count("hit"))
end)
case("C2-static", function()
	local src = Client.Controllers.MiningFeedback.Source
	local function lineOf(prefix)
		local at, n = nil, 0
		for i, l in ipairs(string.split(src, "\n")) do
			if string.sub(l, 1, #prefix) == prefix then
				at = at or i
				n += 1
			end
		end
		return at, n
	end
	local kMax, nMax = lineOf("local BROKEN_KEEP_MAX = 32")
	local kEarly, nEarly = lineOf("local EARLY_KEEP_MAX = 8")
	local kMatcher = lineOf("function MiningFeedback._newMatcher(")
	local _, nCap = lineOf("\tif count > BROKEN_KEEP_MAX and oldestId ~= nil then")
	local _, nLoop = lineOf("\t\tfor _ = 1, #kept - EARLY_KEEP_MAX do")
	local _, nOld = lineOf("\t\t\tif id ~= nodeId and (oldestAt == nil or at < oldestAt) then")
	local ok = nMax == 1 and nEarly == 1 and kMatcher ~= nil and kMax < kMatcher and kEarly < kMatcher and nCap == 1 and nLoop == 1 and nOld == 1
	check("C2-static", ok, nMax .. "," .. nEarly .. "," .. nCap .. "," .. nLoop .. "," .. nOld)
end)

local keys = {}
for k in pairs(MF) do
	keys[#keys + 1] = tostring(k)
end
table.sort(keys)
MF._deps = nil
TS._deps = nil
MF._reset()
TS._reset()
box:Destroy()
out[#out + 1] = "MF keys " .. #keys .. " " .. table.concat(keys, ",")
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild(BOX) ~= nil) .. " clientFx=" .. tostring(workspace:FindFirstChild("ClientFx") ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 2: C4-03 에셋 확인, 단위 CA1(고치기 전에 한 번. 검수와 게시 전 점검도 같은 코드)

통합 절 시험 코드 2(SEC-D 2.3 그대로)에 레드팀 C4-R06 권고의 불러오기 10초 마감을 더했다(`PreloadAsync`를 `task.spawn` 안에서 부르고 10초가 지나면 `preload=timeout`). 통과 기준은 그대로다(`preload=Enum.AssetFetchStatus.Success`). 폴더를 만들지 않는다.

```lua
-- [CA 시험 코드 2] C4-03 에셋 확인(정보보안 SEC-D 2.3, 레드팀 C4-R06 권고의 불러오기 10초 마감, 조건 C4-A01). Edit, execute_luau 한 번. 어떤 스크립트에도 넣지 않는다.
-- 돌려주는 것은 참·거짓, 종류 번호, 만든 쪽 종류 글자, 날짜 글자, 길이뿐이다(계정 번호·만든 쪽 이름·에셋 설명 0).
-- EXPECT_CREATOR 는 기준 문서 W4-44 괄호 안의 계정 이름을 이 호출에만 그대로 옮겨 쓴다(보고·파일·노션에는 쓰지 않는다).
local ID = 9118587493
local EXPECT_NAME = "Rock Drop On Concrete Drops Breaks 1 (SFX)"
local EXPECT_CREATOR = "<기준 문서 W4-44 괄호 안의 계정 이름>"
local PRELOAD_DEADLINE = 10 -- 초. 넘으면 preload=timeout(통과 기준 미달, 한 번만 다시 돌린다)
local MPS = game:GetService("MarketplaceService")
local CP = game:GetService("ContentProvider")
local t0 = os.clock()
local ok, info = pcall(MPS.GetProductInfo, MPS, ID, Enum.InfoType.Asset)
if not ok or type(info) ~= "table" then
	return "INFO_FAIL"
end
local c = if type(info.Creator) == "table" then info.Creator else {}
local snd = Instance.new("Sound") -- 부모 없음. 끝에 지운다
snd.SoundId = "rbxassetid://" .. ID
local status, done = "none", false
task.spawn(function()
	pcall(function()
		CP:PreloadAsync({ snd }, function(_, s)
			status = tostring(s)
		end)
	end)
	done = true
end)
local waitStart = os.clock()
while not done and os.clock() - waitStart < PRELOAD_DEADLINE do
	task.wait(0.1)
end
if not done then
	status = "timeout"
end
local len = snd.TimeLength
snd:Destroy()
return table.concat({
	"audio=" .. tostring(info.AssetTypeId == Enum.AssetType.Audio.Value),
	"type=" .. tostring(info.AssetTypeId),
	"name=" .. tostring(info.Name == EXPECT_NAME),
	"creator=" .. tostring(c.Name == EXPECT_CREATOR),
	"creatorType=" .. tostring(c.CreatorType),
	"verified=" .. tostring(c.HasVerifiedBadge),
	"updated=" .. tostring(info.Updated),
	"preload=" .. status,
	string.format("len=%.2f secs=%.1f", len, os.clock() - t0),
}, " ")
```

##### 시험 코드 3: C4-03 정적 대조와 Sfx 사본 가드, 단위 CA1

통합 절 시험 코드 3에서 바뀐 곳: 폴더 이름 줄(`UNIT`·`BOX`), C3-E2에 '그 줄이 MiningFeedback 자신(경로 정확히)의 정확한 글자이고 8자리 이상 숫자 덩어리 1'을 더함(BASE C4-R04 ⑤, RED C4-R11), 끝에 이 호출이 만든 `SmtSfx`를 지우는 정리(Edit 저장본에 남기지 않는다).

```lua
-- [CA 시험 코드 3] C4-03 정적 대조(E1·E2·E4)와 Sfx 사본 가드(E3). execute_luau(Edit) 한 번. 고치기 전과 뒤에 돌린다.
-- 소리를 내지 않고 SoundService 에 아무것도 만들지 않는다(유효한 fallback 을 준 등록은 하지 않는다. 그 길은 확인 Play P-SND7). 돌려주는 글은 ASCII 와 숫자뿐이다.
-- 고치기 전: E1·E2·E4 FAIL, E3 PASS. 고친 뒤: 모두 PASS, 끝 줄 left=false smtSfx=false. C4-03 을 멈췄으면 고친 뒤에도 E1·E2·E4 가 FAIL 이다(그때는 C4-03 판정에 쓰지 않는다).
local UNIT = "CA1" -- 이 단위의 이름. 검수 에이전트는 "VCA1" 로 바꿔 돌린다
local BOX = "__SelfCheck_" .. UNIT
local MF_PATH = "StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback"
local SS = game:GetService("ServerStorage")
local SoundService = game:GetService("SoundService")
local Client = game:GetService("StarterPlayer").StarterPlayerScripts.Client
if SS:FindFirstChild(BOX) ~= nil then
	return "BUSY: " .. BOX .. " exists"
end
if SoundService:FindFirstChild("SmtSfx") ~= nil then
	return "STOP: SoundService.SmtSfx already exists in Edit"
end
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function countLines(src, pred)
	local n = 0
	for _, l in ipairs(string.split(src, "\n")) do
		if pred(l) then
			n += 1
		end
	end
	return n
end
local function exact(src, line)
	return countLines(src, function(l)
		return l == line
	end)
end
local function prefix(src, p)
	return countLines(src, function(l)
		return string.sub(l, 1, #p) == p
	end)
end
local mf = Client.Controllers.MiningFeedback.Source
local sx = Client.Core.Sfx.Source

-- E1 MiningFeedback 의 표와 등록 줄(Init 을 부르지 않는다)
local e1 = {
	exact(mf, 'local BREAK_SOUND_ID = "rbxassetid://9118587493"'),
	exact(mf, 'local BREAK_FALLBACK_FILE = "action_jump_land.mp3"'),
	prefix(mf, "local BREAK_FALLBACK_PITCH = 0.9 "),
	prefix(mf, '\t{ key = "break", id = BREAK_SOUND_ID, volume = 0.3, pitch = 1, fallback = true },'),
	prefix(mf, '\t{ key = "break_one", id = BREAK_SOUND_ID, volume = 0.45, pitch = 1, fallback = true },'),
	prefix(mf, '\t{ key = "swing", file = "action_get_up.mp3", volume = 0.35, pitch = 1.4 },'),
	prefix(mf, '\t{ key = "hit", file = "action_jump_land.mp3", volume = 0.5, pitch = 1 },'),
	prefix(mf, '\t{ key = "bag_add", file = "volume_slider.ogg", volume = 0.25, pitch = 1.5 },'),
	exact(mf, "\t\t\tfallback = { id = SOUND_ROOT .. BREAK_FALLBACK_FILE, volume = def.volume, pitch = BREAK_FALLBACK_PITCH }"),
	exact(mf, "\t\tS.register(def.key, def.id or (SOUND_ROOT .. def.file), { volume = def.volume, pitch = def.pitch, fallback = fallback })"),
}
local e1ok = true
for _, n in ipairs(e1) do
	e1ok = e1ok and n == 1
end
check("C3-E1 MiningFeedback lines", e1ok, table.concat(e1, ","))

-- E2 주소 한 곳(C4-A02·A03, BASE C4-R04 ⑤): 스크립트 전체(QAOwners 는 건너뛴다). 주석 포함으로 센다
local roots = {
	game:GetService("ServerScriptService"),
	game:GetService("ReplicatedStorage"),
	game:GetService("ReplicatedFirst"),
	game:GetService("StarterPlayer"),
	game:GetService("StarterGui"),
	game:GetService("StarterPack"),
	workspace,
}
local nId, nRbx, nExp, nHttp, where, idLines = 0, 0, 0, 0, {}, {}
local deadline = os.clock() + 15
for _, root in ipairs(roots) do
	for _, d in ipairs(root:GetDescendants()) do
		if os.clock() > deadline then
			error("watchdog: scan")
		end
		if d:IsA("LuaSourceContainer") and d.Name ~= "QAOwners" then
			for i, l in ipairs(string.split(d.Source, "\n")) do
				if string.find(l, "9118587493", 1, true) then
					nId += 1
					where[#where + 1] = d:GetFullName() .. ":" .. i
					idLines[#idLines + 1] = l
				end
				if string.find(l, "rbxassetid", 1, true) then
					nRbx += 1
				end
				if string.find(l, "impact_explosion", 1, true) then
					nExp += 1
				end
				if string.find(l, "http://", 1, true) or string.find(l, "https://", 1, true) then
					nHttp += 1
				end
			end
		end
	end
end
local oneAt = where[1] or ""
local oneLine = idLines[1] or ""
local chunks = 0
for _ in string.gmatch(oneLine, "%d%d%d%d%d%d%d%d+") do
	chunks += 1
end
check(
	"C3-E2 one address",
	nId == 1
		and nRbx == 1
		and nExp == 0
		and nHttp == 0
		and string.sub(oneAt, 1, #MF_PATH + 1) == MF_PATH .. ":"
		and oneLine == 'local BREAK_SOUND_ID = "rbxassetid://9118587493"'
		and chunks == 1,
	nId .. "," .. nRbx .. "," .. nExp .. "," .. nHttp .. "," .. chunks .. " " .. table.concat(where, " ")
)

-- E4 Sfx 정적
local Ls = string.split(sx, "\n")
local function firstIndex(pred)
	for i, l in ipairs(Ls) do
		if pred(l) then
			return i
		end
	end
	return nil
end
local iDecl = firstIndex(function(l)
	return string.sub(l, 1, 18) == "local preloadEntry" and string.sub(l, 1, 20) ~= "local preloadEntry ="
end)
local iReg = firstIndex(function(l)
	return string.sub(l, 1, 22) == "function Sfx.register("
end)
local iUse = firstIndex(function(l)
	return l == "local function useFallback(key, entry)"
end)
local iAssign = firstIndex(function(l)
	return l == "preloadEntry = function(key, entry)"
end)
local nPcall = countLines(sx, function(l)
	return string.find(l, "pcall(preloadEntry, key, entry)", 1, true) ~= nil
end)
local nPreload = countLines(sx, function(l)
	return string.find(l, "ContentProvider:PreloadAsync(", 1, true) ~= nil
end)
local nSpawn = countLines(sx, function(l)
	return string.find(l, "task.spawn(", 1, true) ~= nil
end)
local nLoop = countLines(sx, function(l)
	local code = string.gsub(l, "%-%-.*$", "")
	return string.find(code, "%f[%w_]while%f[^%w_]") ~= nil or string.find(code, "%f[%w_]repeat%f[^%w_]") ~= nil
end)
local nDigits = countLines(sx, function(l)
	return string.find(l, "%d%d%d%d%d%d%d%d") ~= nil
end)
local nRbxSfx = countLines(sx, function(l)
	return string.find(l, "rbxassetid", 1, true) ~= nil
end)
local e4ok = iDecl ~= nil and iReg ~= nil and iUse ~= nil and iAssign ~= nil and iDecl < iReg and iUse < iAssign and nPcall == 1 and nPreload == 1 and nSpawn == 1 and nLoop == 0 and nDigits == 0 and nRbxSfx == 0
check("C3-E4 Sfx static", e4ok, tostring(iDecl) .. "," .. tostring(iReg) .. "," .. tostring(iUse) .. "," .. tostring(iAssign) .. "|" .. nPcall .. nPreload .. nSpawn .. nLoop .. nDigits .. nRbxSfx)

-- E3 Sfx 사본 가드(앞뒤 같다): fallback 이 없거나 잘못된 등록은 Sound 를 만들지 않는다
local box = Instance.new("Folder")
box.Name = BOX
local sfxCopy = Client.Core.Sfx:Clone()
sfxCopy.Parent = box
box.Parent = SS
local childrenBefore = #SoundService:GetChildren()
local Sfx2, rerr = nil, nil
task.spawn(function()
	local ok, res = pcall(require, sfxCopy)
	if ok then
		Sfx2 = res
	else
		rerr = tostring(res)
	end
end)
local t0 = os.clock()
while Sfx2 == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if Sfx2 == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local okRun, runErr = pcall(function()
	local r1 = Sfx2.register("c403_plain", "rbxasset://sounds/volume_slider.ogg", { volume = 0.25 })
	local r2 = Sfx2.register("c403_nil", "rbxasset://sounds/volume_slider.ogg")
	local r3 = Sfx2.register("c403_same", "rbxasset://sounds/x.mp3", { fallback = { id = "rbxasset://sounds/x.mp3" } })
	local r4 = Sfx2.register("c403_empty", "rbxasset://sounds/x.mp3", { fallback = { id = "" } })
	local r5 = Sfx2.register("c403_str", "rbxasset://sounds/x.mp3", { fallback = "oops" })
	local has = Sfx2.has("c403_plain") and Sfx2.has("c403_same") and Sfx2.has("c403_str")
	local childrenAfter = #SoundService:GetChildren()
	check(
		"C3-E3 no Sound without valid fallback",
		r1 == true and r2 == true and r3 == true and r4 == true and r5 == true and has and childrenAfter == childrenBefore and SoundService:FindFirstChild("SmtSfx") == nil,
		tostring(r1) .. tostring(r2) .. tostring(r3) .. tostring(r4) .. tostring(r5) .. "|" .. childrenBefore .. "/" .. childrenAfter
	)
end)
box:Destroy()
if not okRun then
	out[#out + 1] = "ERROR " .. (string.gsub(tostring(runErr), "[\128-\255]+", "?"))
end
local made = SoundService:FindFirstChild("SmtSfx")
if made ~= nil then
	made:Destroy() -- 시작 때 없었으니 이 호출(잘못된 구현)이 만든 것이다. Edit 저장본에 남기지 않는다
	out[#out + 1] = "CLEANUP SmtSfx made by this call (C3-E3 FAIL)"
end
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild(BOX) ~= nil) .. " smtSfx=" .. tostring(SoundService:FindFirstChild("SmtSfx") ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 4: C4-04 힌트 상태기계와 그리기, 단위 CA2

통합 절 시험 코드 4에서 바뀐 곳: 폴더 이름 줄(`UNIT`·`BOX`), RULE을 'ra'로 고정한 머리 주석, 사례 넷(E14·E14p·E15·E15p, 끝 검수 RB-06·W4-90)을 E13 뒤에 더함.

```lua
-- [CA 시험 코드 4] C4-04 힌트 상태기계와 TouchHint 그리기. execute_luau(Edit) 한 번. ActionController 사본만 require 한다(Init·Start 0).
-- RULE = "ra": W4-105·W4-90 으로 (라)(터치는 Mine, PC·패드는 Mine·Shop)가 정해졌다. 바꾸지 않는다.
-- 고치기 전 FAIL 13줄: E0 E1 E2 E3 E4 E5(둘) E10a E11 E12 E13 E14 E15. 앞뒤 PASS 8줄: E6 E7 E8 E9 E10b E10c E14p E15p. 고친 뒤 21줄 모두 PASS, 마지막 줄 left=false.
local UNIT = "CA2" -- 이 단위의 이름. 검수 에이전트는 "VCA2" 로 바꿔 돌린다
local BOX = "__SelfCheck_" .. UNIT
local RULE = "ra"
local SS = game:GetService("ServerStorage")
local src = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ActionController
if SS:FindFirstChild(BOX) ~= nil then
	return "BUSY: " .. BOX .. " exists"
end
local box = Instance.new("Folder")
box.Name = BOX
local copy = src:Clone()
copy.Parent = box
box.Parent = SS
local AC, rerr = nil, nil
task.spawn(function()
	local ok, v = pcall(require, copy)
	if ok then
		AC = v
	else
		rerr = tostring(v)
	end
end)
local t0 = os.clock()
while AC == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if AC == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local okRun, runErr = pcall(function()
	-- E0: recompute 가 _hintStep 에 touch 를 넘기는가(소스 글자)
	local text = copy.Source
	local a = string.find(text, "S.hintKind = Controller._hintStep(S.hint, {", 1, true)
	local b = if a ~= nil then string.find(text, "}, now())", a, true) else nil
	local block = if a ~= nil and b ~= nil then string.sub(text, a, b) else ""
	check("E0 recompute passes touch", string.find(block, 'touch = M.UIState.get("inputMode") == "Touch"', 1, true) ~= nil, if block ~= "" then "block found" else "block missing")
	local function run(seq, touch, h)
		h = h or AC._newHintState()
		local r = {}
		for _, s in ipairs(seq) do
			local k = AC._hintStep(h, { tutorialStep = 1, mode = s[2], touch = touch, miningState = s[3] }, s[1])
			r[#r + 1] = k .. ":" .. h.shows
		end
		return table.concat(r, ",")
	end
	local got = run({ { 0, "Shop" } }, true)
	check("E1 touch Shop", got == "none:0", got)
	got = run({ { 0, "Sell" }, { 1, "Full" } }, true)
	check("E2 touch Sell/Full", got == "none:0,none:0", got)
	got = run({ { 0, "Mine" }, { 4, "Shop" }, { 9, "Mine" }, { 14.5, "Mine" }, { 15, "Mine" } }, true)
	check("E3 pause/resume", got == "intro:1,none:1,intro:1,intro:1,none:1", got)
	got = run({ { 0, "Mine" }, { 10, "Mine" }, { 31, "Shop" }, { 40, "Mine" } }, true)
	check("E4 no new show while hidden", got == "intro:1,none:1,none:1,intro:2", got)
	for _, touch in ipairs({ false, true }) do
		got = run({ { 0, "Mine" }, { 3, "Hidden" }, { 8, "Mine" }, { 14.5, "Mine" }, { 15, "Mine" } }, touch)
		check("E5 modal touch=" .. tostring(touch), got == "intro:1,none:1,intro:1,intro:1,none:1", got)
	end
	got = run({ { 0, "Shop" }, { 10, "Shop" } }, false)
	check("E6 pc Shop (regression)", got == "intro:1,none:1", got)
	got = run({ { 0, "Mine" }, { 10, "Mine" }, { 30, "Mine" }, { 40, "Mine" }, { 60, "Mine" }, { 70, "Mine" }, { 90, "Mine" }, { 200, "Mine" } }, true)
	check("E7 three shows (regression)", got == "intro:1,none:1,intro:2,none:2,intro:3,none:3,none:3,none:3", got)
	local hs = AC._newHintState()
	hs.swung = true
	got = run({ { 0, "Mine" } }, true, hs)
	check("E8 after first swing (regression)", got == "none:0", got)
	got = run({ { 0, "Mine", "HoldNoTarget" }, { 0.5, "Mine", "HoldNoTarget" }, { 2.4, "Mine", "HoldNoTarget" }, { 2.6, "Mine", "HoldNoTarget" } }, true)
	check("E9 bubble (regression)", got == "intro:1,bubble:1,bubble:1,intro:1", got)
	got = run({ { 0, "Full" } }, false)
	check("E11 pc Full " .. RULE, got == (if RULE == "ra" then "none:0" else "intro:1"), got)
	got = run({ { 0, "Mine" }, { 3, "Sell" }, { 8, "Mine" }, { 14.5, "Mine" }, { 15, "Mine" } }, false)
	check("E12 pc Sell " .. RULE, got == (if RULE == "ra" then "intro:1,none:1,intro:1,intro:1,none:1" else "intro:1,intro:1,intro:1,none:1,none:1"), got)
	local hp = AC._newHintState()
	got = run({ { 0, "Mine" }, { 3, "Shop" } }, true, hp)
	hp.swung = true
	got = got .. "," .. run({ { 8, "Mine" }, { 30, "Mine" } }, true, hp)
	check("E13 swing while paused", got == "intro:1,none:1,none:1,none:1", got)
	-- E14·E15(끝 검수 RB-06, W4-90): 가판에 선 채 첫 창 시각을 넘긴 뒤 나오기, Shop <-> Mine 왕복 다섯 번. PC 짝(E14p·E15p)은 지금 코드와 같아야 한다
	local STAY = { { 0, "Shop" }, { 12, "Shop" }, { 25, "Shop" }, { 26, "Mine" }, { 30, "Mine" }, { 36.5, "Mine" } }
	got = run(STAY, true)
	check("E14 touch stay at stall then leave", got == "none:0,none:0,none:0,intro:1,intro:1,none:1", got)
	got = run(STAY, false)
	check("E14p pc same input (regression)", got == "intro:1,none:1,none:1,none:1,none:1,intro:2", got)
	local SHUTTLE = { { 0, "Mine" }, { 1, "Shop" }, { 2, "Mine" }, { 3, "Shop" }, { 4, "Mine" }, { 5, "Shop" }, { 6, "Mine" }, { 7, "Shop" }, { 8, "Mine" }, { 9, "Shop" }, { 10, "Mine" }, { 14.5, "Mine" }, { 15, "Mine" } }
	got = run(SHUTTLE, true)
	check("E15 touch Shop/Mine x5", got == "intro:1,none:1,intro:1,none:1,intro:1,none:1,intro:1,none:1,intro:1,none:1,intro:1,intro:1,none:1", got)
	got = run(SHUTTLE, false)
	check("E15p pc same input (regression)", got == "intro:1,intro:1,intro:1,intro:1,intro:1,intro:1,intro:1,intro:1,intro:1,intro:1,none:1,none:1,none:1", got)
	AC._deps = {
		names = {},
		config = {},
		format = {},
		theme = {},
		net = {},
		sfx = {},
		strings = {
			get = function(k)
				return k
			end,
			has = function()
				return true
			end,
		},
		uiState = {
			get = function(k)
				return ({ inputMode = "Touch", locale = "ko" })[k]
			end,
		},
	}
	AC._load()
	local th, tx = { Visible = false }, { Text = "" }
	AC._E.touchHint, AC._E.touchText, AC._E.touchPin, AC._E.pinScale, AC._E.keyHint = th, tx, nil, nil, nil
	local function draw(kind, mode)
		AC._S.hintKind, AC._S.mode = kind, mode
		AC._renderHints()
		return tostring(th.Visible) .. "/" .. tx.Text
	end
	got = draw("intro", "Shop")
	check("E10a draw intro+Shop hidden", th.Visible == false, got)
	got = draw("intro", "Mine")
	check("E10b draw intro+Mine (regression)", th.Visible == true and tx.Text == "mine.hint.touch", got)
	got = draw("bubble", "Shop")
	check("E10c draw bubble (regression)", th.Visible == true and tx.Text == "mine.no_target", got)
end)
AC._deps = nil
box:Destroy()
if not okRun then
	out[#out + 1] = "ERROR " .. (string.gsub(tostring(runErr), "[\128-\255]+", "?"))
end
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild(BOX) ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 5: C4-05 키 안내 폭, 단위 CA2

통합 절 시험 코드 5에서 폴더 이름 줄만 바뀌었다(`UNIT`·`BOX`). 사례와 기대값은 그대로다.

```lua
-- [CA 시험 코드 5] C4-05 PC 키 안내 폭. execute_luau(Edit) 한 번. ActionController 사본의 renderHints 를 가짜 화면 표로 그린다(인스턴스 0, Init·Start 0).
-- 가짜 글 라벨: TextBounds 를 읽으면 drawn = GetTextSize(Text, TextSize, GothamBold).X * s * k, TextTruncate 가 AtEnd 면 min(drawn, cut), None 이면 drawn.
-- 고치기 전 FAIL: C1 C2 C2b C3 C4 C5 C5b C6 C7 C8. 앞뒤 PASS: C9. 돌려주는 글은 ASCII 와 숫자뿐이다.
local UNIT = "CA2" -- 이 단위의 이름. 검수 에이전트는 "VCA2" 로 바꿔 돌린다(남의 __SelfCheck_* 는 보지도 지우지도 않는다)
local BOX = "__SelfCheck_" .. UNIT
local SS = game:GetService("ServerStorage")
local TS = game:GetService("TextService")
local src = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ActionController
if SS:FindFirstChild(BOX) ~= nil then
	return "BUSY: " .. BOX .. " exists"
end
local box = Instance.new("Folder")
box.Name = BOX
local copy = src:Clone()
copy.Parent = box
box.Parent = SS
local AC, rerr = nil, nil
task.spawn(function()
	local ok, v = pcall(require, copy)
	if ok then
		AC = v
	else
		rerr = tostring(v)
	end
end)
local t0 = os.clock()
while AC == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if AC == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function case(name, fn)
	local ok, err = pcall(fn)
	if not ok then
		check(name, false, "error " .. tostring(err))
	end
end
local BIG = Vector2.new(10000, 10000)
local TEXTS = {
	ko = {
		["mine.hint.mouse"] = "마우스 왼쪽 버튼을 꾹 누르세요",
		["mine.hint.gamepad"] = "R2를 꾹 누르세요",
		["key.mouse_left"] = "좌클릭 꾹",
		["sell.action_amount"] = "판매 +{n}",
		["mine.no_target"] = "광석에 가까이 가세요",
		["key.interact"] = "E",
	},
	en = {
		["mine.hint.mouse"] = "Hold the left mouse button",
		["mine.hint.gamepad"] = "Hold R2",
		["key.mouse_left"] = "Hold LMB",
		["sell.action_amount"] = "Sell +{n}",
		["mine.no_target"] = "Get closer to an ore",
		["key.interact"] = "E",
	},
}
local function T(lang, key, n)
	local t = TEXTS[lang][key]
	if n ~= nil then
		t = (string.gsub(t, "{n}", tostring(n)))
	end
	return t
end
local function raw(text, size)
	return TS:GetTextSize(text, size, Enum.Font.GothamBold, BIG).X
end
local function nat(text, size)
	return math.ceil(raw(text, size))
end
local function fakeText(size, trunc, o) -- o = { s, k?, cut?, cutFn?, unscaled?, frozen?, boom? }
	local p = { Text = "", TextSize = size, Font = Enum.Font.GothamBold, TextTruncate = trunc, Size = UDim2.new(1, -68, 1, 0), Position = UDim2.new(0, 60, 0, 0) }
	local reads = 0
	return setmetatable({}, {
		__index = function(_, key)
			if key == "TextBounds" then
				reads += 1
				if o.boom then
					error("boom")
				end
				if o.frozen then
					return Vector2.new(o.cut, 17)
				end
				local drawn = raw(p.Text, p.TextSize) * (if o.unscaled then 1 else o.s) * (o.k or 1)
				if p.TextTruncate == Enum.TextTruncate.AtEnd then
					return Vector2.new(math.min(drawn, if o.cutFn then o.cutFn() else o.cut), 17)
				end
				return Vector2.new(drawn, 17)
			elseif key == "_reads" then
				return reads
			end
			return p[key]
		end,
		__newindex = function(_, key, v)
			p[key] = v
		end,
	})
end
local attrs = {}
local function setup(inputMode, lang, s, o)
	attrs = { BagValue = 3 }
	AC._deps = {
		names = { Attr = { BagValue = "BagValue" } },
		config = {},
		theme = {},
		net = {},
		sfx = { play = function() end },
		format = {
			coins = function(n)
				return tostring(n)
			end,
		},
		strings = {
			get = function(key, args, l)
				local t = (TEXTS[l] or TEXTS.ko)[key] or key
				if args ~= nil and args.n ~= nil then
					t = (string.gsub(t, "{n}", tostring(args.n)))
				end
				return t
			end,
			has = function(key)
				return TEXTS.ko[key] ~= nil
			end,
		},
		uiState = {
			get = function(k)
				return ({ inputMode = inputMode, locale = lang })[k]
			end,
		},
	}
	AC._load()
	AC._S.player = {
		GetAttribute = function(_, n)
			return attrs[n]
		end,
	}
	local hint = { Size = UDim2.fromOffset(200, 28), AbsoluteSize = Vector2.new(200 * s, 28 * s), Visible = false }
	local label = nil
	o = o or {}
	o.s = s
	if o.follow then
		o.cutFn = function()
			return (hint.Size.X.Offset + label.Size.X.Offset) * s
		end
	end
	label = fakeText(14, Enum.TextTruncate.AtEnd, o)
	local key = fakeText(12, Enum.TextTruncate.None, { s = s, cut = 1000 })
	local cap = { Size = UDim2.fromOffset(44, 20), Visible = false }
	AC._E.touchHint, AC._E.touchText, AC._E.touchPin, AC._E.pinScale = nil, nil, nil, nil
	AC._E.keyHint, AC._E.keyLabel, AC._E.keyKey, AC._E.keyCap = hint, label, key, cap
	return hint, label, key, cap
end
local function draw(kind, mode)
	AC._S.hintKind, AC._S.mode = kind, mode
	AC._renderHints()
end
local function Lw(hint, label)
	return hint.Size.X.Offset + label.Size.X.Offset
end

case("C1", function()
	local hint, label, key, cap = setup("MouseKeyboard", "ko", 0.9375, { cut = 88 })
	draw("intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	local capW = math.max(44, nat(T("ko", "key.mouse_left"), 12) + 16)
	local ok = L >= n + 4
		and L <= n + 5
		and hint.Size.X.Offset <= 320
		and math.abs(cap.Size.X.Offset - capW) <= 1
		and cap.Visible == true
		and label.TextTruncate == Enum.TextTruncate.AtEnd
		and key.TextTruncate == Enum.TextTruncate.None
	check("C1 pc intro ko", ok, L .. "/" .. n .. "/" .. cap.Size.X.Offset)
end)
case("C2", function()
	local okAll, res = true, {}
	for _, lang in ipairs({ "en", "ko" }) do
		local hint, label = setup("MouseKeyboard", lang, 0.9, { cut = 88, k = 13 / 12.6 })
		draw("intro", "Mine")
		local need = raw(T(lang, "mine.hint.mouse"), 14) * 13 / 12.6
		local L = Lw(hint, label)
		local x = label.Position.X.Offset
		local fits = (x + math.ceil(need) + 12 > 320) or (L >= need)
		okAll = okAll and fits
		res[#res + 1] = lang .. ":" .. L .. "/" .. string.format("%.1f", need)
	end
	check("C2 rounding", okAll, table.concat(res, " "))
end)
case("C2b", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88, boom = true })
	local ok = pcall(draw, "intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	check("C2b restore on error", ok and label.TextTruncate == Enum.TextTruncate.AtEnd and L >= n + 4 and L <= n + 5, tostring(ok) .. "/" .. L .. "/" .. n)
end)
case("C3", function()
	local hint, label = setup("MouseKeyboard", "ko", 1.5, { cut = 88, unscaled = true })
	draw("intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	check("C3 unscaled bounds", L >= n + 4 and L <= n + 5, L .. "/" .. n)
end)
case("C4", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88, frozen = true })
	draw("intro", "Mine")
	local n = nat(T("ko", "mine.hint.mouse"), 14)
	local L = Lw(hint, label)
	check("C4 frozen bounds", L >= n + 4 and L <= n + 5, L .. "/" .. n)
end)
case("C5", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { follow = true })
	local okAll, res = true, {}
	local function need(text)
		return nat(text, 14) + 4
	end
	draw("intro", "Mine")
	local L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "mine.hint.mouse"))
	res[#res + 1] = L
	draw("bubble", "Mine")
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "mine.no_target"))
	res[#res + 1] = L
	attrs.BagValue = 3
	local widths = {}
	for i = 1, 5 do
		draw("none", "Sell")
		widths[i] = hint.Size.X.Offset
	end
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "sell.action_amount", 3))
	res[#res + 1] = L
	for i = 2, 5 do
		okAll = okAll and widths[i] == widths[1]
	end
	attrs.BagValue = 125
	draw("none", "Sell")
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "sell.action_amount", 125))
	res[#res + 1] = L
	draw("intro", "Mine")
	L = Lw(hint, label)
	okAll = okAll and L >= need(T("ko", "mine.hint.mouse"))
	res[#res + 1] = L
	check("C5 short then long", okAll, table.concat(res, ","))
end)
case("C5b", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { follow = true })
	attrs.BagValue = 3
	local okAll, minBubble = true, 9999
	for _ = 1, 3 do
		draw("none", "Sell")
	end
	local sellW = hint.Size.X.Offset
	for _ = 1, 13 do
		draw("bubble", "Sell")
		local L = Lw(hint, label)
		minBubble = math.min(minBubble, L)
		okAll = okAll and L >= nat(T("ko", "mine.no_target"), 14) + 4
	end
	for _ = 1, 5 do
		draw("none", "Sell")
		okAll = okAll and Lw(hint, label) >= nat(T("ko", "sell.action_amount", 3), 14) + 4 and hint.Size.X.Offset == sellW
	end
	check("C5b sell then bubble", okAll, minBubble .. "/" .. sellW)
end)
case("C6", function()
	local saved = TEXTS.ko["mine.hint.mouse"]
	TEXTS.ko["mine.hint.mouse"] = string.rep("W", 60)
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88 })
	draw("intro", "Mine")
	TEXTS.ko["mine.hint.mouse"] = saved
	local x = label.Position.X.Offset
	check("C6 max width", hint.Size.X.Offset == 320 and Lw(hint, label) == 320 - x - 8, hint.Size.X.Offset .. "/" .. Lw(hint, label))
end)
case("C7", function()
	local hint, label = setup("MouseKeyboard", "ko", 0.9375, { cut = 88 })
	label.Font = Enum.Font.Unknown
	hint.AbsoluteSize = Vector2.zero
	draw("intro", "Mine")
	local expect = math.ceil(utf8.len(T("ko", "mine.hint.mouse")) * 14 * 0.62) + 4
	check("C7 estimate fallback", Lw(hint, label) == expect, Lw(hint, label) .. "/" .. expect)
end)
case("C8", function()
	local hint, label, key, cap = setup("Gamepad", "ko", 0.9375, { cut = 88 })
	attrs.BagValue = 3
	draw("none", "Sell")
	local x = label.Position.X.Offset
	check(
		"C8 pad sell",
		key.Text == "X" and cap.Size.X.Offset == 44 and x == 60 and Lw(hint, label) >= nat(T("ko", "sell.action_amount", 3), 14) + 4,
		key.Text .. "/" .. cap.Size.X.Offset .. "/" .. x .. "/" .. Lw(hint, label)
	)
end)
case("C9", function()
	local hint, label = setup("Touch", "ko", 1, { cut = 88 })
	draw("intro", "Mine")
	check("C9 touch (regression)", hint.Visible == false and hint.Size.X.Offset == 200 and label._reads == 0, tostring(hint.Visible) .. "/" .. label._reads)
end)

AC._deps = nil
box:Destroy()
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild(BOX) ~= nil)
return table.concat(out, "\n")
```

##### 시험 코드 6: C4-06 판매 거절 뒤 잠금과 VT18-03, 단위 CA2

통합 절 시험 코드 6에서 바뀐 곳: 폴더 이름 줄(`UNIT`·`BOX`), VARIANT_B를 true로 고정한 머리 주석, VT18-03 사례 둘(E17 동작, E18 소스)을 E16 뒤에 더함. E17은 시험 폴더 안 둘째 사본(`ActionControllerSeam`)에만 이음매 한 줄을 덧붙인다(게임 스크립트에는 새 이름 0). 통합 절 E9의 '선택' 버킷 모의는 넣지 않았다(C4-06 절).

```lua
-- [CA 시험 코드 6] C4-06 판매 거절 뒤 잠금과 VT18-03(판매 직후 빈 가방 경고 1초 쉬기). execute_luau(Edit) 한 번. ActionController·Names·Config 사본만 require 한다(Init·Start 0).
-- VARIANT_B = true: W4-72·W4-105 로 (나)(ok 가 true 가 아닌 모든 SellResult 를 잠근다)가 정해졌다. 바꾸지 않는다.
-- 고치기 전 FAIL 19줄: E14 E1 E2-E3(error 한 줄) E4 E5'(7줄) E7 E9 E10 E15 E16 E17a E17b E18. 앞뒤 PASS 4줄: E6 E8 E17c E17d. 고친 뒤 PASS 24줄, FAIL 0, 끝 줄 left=false.
-- 'SKIP E17' 줄이 나오면(Workspace 에 Merchant 태그가 잠깐 없을 때) 1~2분 뒤 다시 돌린다. 돌려주는 글은 ASCII 와 숫자뿐이다.
local UNIT = "CA2" -- 이 단위의 이름. 검수 에이전트는 "VCA2" 로 바꿔 돌린다(남의 __SelfCheck_* 는 보지도 지우지도 않는다)
local BOX = "__SelfCheck_" .. UNIT
local VARIANT_B = true
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local src = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ActionController
if SS:FindFirstChild(BOX) ~= nil then
	return "BUSY: " .. BOX .. " exists"
end
local box = Instance.new("Folder")
box.Name = BOX
local copy = src:Clone()
copy.Parent = box
local namesCopy = RS.Shared.Names:Clone()
namesCopy.Parent = box
local configCopy = RS.Shared.Config:Clone()
configCopy.Parent = box
box.Parent = SS
local L, rerr = nil, nil
task.spawn(function()
	local ok, res = pcall(function()
		return { AC = require(copy), Names = require(namesCopy), Config = require(configCopy) }
	end)
	if ok then
		L = res
	else
		rerr = tostring(res)
	end
end)
local t0 = os.clock()
while L == nil and rerr == nil do
	if os.clock() - t0 > 5 then
		box:Destroy()
		error("watchdog: require")
	end
	task.wait()
end
if L == nil then
	box:Destroy()
	error("require failed: " .. (string.gsub(rerr, "[\128-\255]+", "?")))
end
local AC, Names, Config = L.AC, L.Names, L.Config
local out = {}
local function check(name, ok, got)
	out[#out + 1] = (if ok then "PASS " else "FAIL ") .. name .. " = " .. (string.gsub(tostring(got), "[\128-\255]+", "?"))
end
local function case(name, fn)
	local ok, err = pcall(fn)
	if not ok then
		check(name, false, "error " .. tostring(err))
	end
end
local clock, sent, plays, toasts = 0, {}, 0, 0
local net = {
	fire = function(name, ...)
		sent[#sent + 1] = { name = name, t = clock, n = select("#", ...) }
	end,
	on = function()
		return { Disconnect = function() end }
	end,
	invoke = function()
		return { ok = false, code = "ServerError" }
	end,
}
AC._deps = {
	names = Names,
	config = Config,
	strings = {
		get = function(k)
			return k
		end,
		has = function()
			return false
		end,
	},
	format = {
		coins = function(n)
			return tostring(n)
		end,
	},
	theme = {},
	uiState = {
		get = function()
			return nil
		end,
		set = function() end,
	},
	net = net,
	sfx = {
		register = function()
			return true
		end,
		play = function()
			plays += 1
		end,
	},
	peers = {
		ToastController = {
			show = function()
				toasts += 1
			end,
		},
	},
	now = function()
		return clock
	end,
}
AC._load()
local LOCK = Config.Play.Ui.sellLockSeconds
local SELL = Names.Remote.Sell
local C = Names.Code
local function mk(t)
	return { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = t, lockSeconds = LOCK, bagKg = 3 }
end

case("E14", function() -- 첫 상태: 다른 사례보다 먼저 본다
	local first = AC._S.sellDeniedAt == -math.huge and AC._S.lastSellAt == -math.huge
	clock = 0
	local sentFirst = AC._trySell(mk(0), net, SELL, AC._S)
	check("E14 first state", first and sentFirst == true and #sent == 1, tostring(AC._S.sellDeniedAt) .. "|" .. #sent)
end)
case("E1", function()
	check("E1 seam", type(AC._onSellResult) == "function", type(AC._onSellResult))
end)
case("E2-E3", function()
	sent = {}
	clock = 100
	AC._S.lastSellAt, AC._S.sellDeniedAt = 99, -math.huge
	AC._onSellResult(false, C.TooFar, 0, {})
	local recorded = AC._S.sellDeniedAt == 100
	local a = AC._trySell(mk(100.5), net, SELL, AC._S)
	local b = AC._trySell(mk(100.99), net, SELL, AC._S)
	local n0 = #sent
	local c = AC._trySell(mk(101.0), net, SELL, AC._S)
	check("E2 TooFar recorded", recorded, AC._S.sellDeniedAt)
	check(
		"E3 lock window",
		a == false and b == false and n0 == 0 and c == true and #sent == 1 and sent[1].name == SELL and sent[1].n == 0 and AC._S.lastSellAt == 101,
		tostring(a) .. tostring(b) .. tostring(c) .. "|" .. #sent
	)
end)
case("E4", function()
	clock = 200
	AC._S.lastSellAt, AC._S.sellDeniedAt = 198, -math.huge
	AC._onSellResult(false, C.Empty, 0, {})
	local locked = AC._S.sellDeniedAt == 200
	check("E4 Empty locks", locked and AC._trySell(mk(200.6), net, SELL, AC._S) == false, AC._S.sellDeniedAt)
end)
case("E5'", function()
	local rows = {
		{ "TooFar", false, C.TooFar, true, true },
		{ "Empty", false, C.Empty, true, true },
		{ "Busy", false, C.Busy, false, true },
		{ "Unreachable", false, C.Unreachable, false, true },
		{ "false,nil", false, nil, false, true },
		{ "nil,nil", nil, nil, false, true },
		{ "OK", true, C.OK, false, false },
	}
	for _, r in ipairs(rows) do
		clock = 300
		AC._S.lastSellAt, AC._S.sellDeniedAt = 299, -math.huge
		local okCall = pcall(AC._onSellResult, r[2], r[3], 0, {})
		local want = if VARIANT_B then r[5] else r[4]
		local locked = AC._S.sellDeniedAt == 300
		local before = #sent
		local sentNow = AC._trySell(mk(300.5), net, SELL, AC._S)
		local pass = okCall and locked == want and sentNow == (not want) and #sent == before + (if want then 0 else 1)
		check("E5' " .. r[1], pass, tostring(locked) .. "/" .. tostring(sentNow))
	end
end)
case("E6", function()
	local base = { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = 10, lastSellAt = 9.5, lockSeconds = 0.5, bagKg = 1 }
	local function with(k, v)
		local t = table.clone(base)
		t[k] = v
		return AC._sellAllowed(t)
	end
	local okA = AC._sellAllowed(table.clone(base)) == true
		and with("lastSellAt", 9.6) == false
		and with("mode", "Mine") == false
		and with("bagKg", 0) == false
		and with("alive", false) == false
		and with("loading", true) == false
	local before = #sent
	clock = 5
	local okB = AC._trySell(mk(5), net, SELL, { lastSellAt = -math.huge }) == true and #sent == before + 1
	check("E6 old ctx (regression)", okA and okB, tostring(okA) .. tostring(okB))
end)
case("E7", function()
	local function ctx(t)
		return { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = t, lastSellAt = 0, lockSeconds = 0.5, bagKg = 1, deniedAt = 10.0 }
	end
	local a, b = AC._sellAllowed(ctx(10.9)), AC._sellAllowed(ctx(11.0))
	check("E7 deniedAt boundary", a == false and b == true, tostring(a) .. tostring(b))
end)
case("E8", function()
	local function ctx(t)
		return { mode = "Sell", alive = true, dataLoaded = true, loading = false, now = t, lastSellAt = 10.8, lockSeconds = 0.5, bagKg = 1, deniedAt = 10.0 }
	end
	local a, b = AC._sellAllowed(ctx(11.1)), AC._sellAllowed(ctx(11.3))
	check("E8 both locks (regression)", a == false and b == true, tostring(a) .. tostring(b))
end)
case("E9", function()
	local function simulate(r)
		AC._S.lastSellAt, AC._S.sellDeniedAt = -math.huge, -math.huge
		local sends, pending = 0, {}
		for i = 0, 7 do
			local t = i * 0.5
			table.sort(pending)
			for _ = 1, 16 do
				if pending[1] == nil or pending[1] > t then
					break
				end
				clock = table.remove(pending, 1)
				AC._onSellResult(false, C.TooFar, 0, {})
			end
			clock = t
			if AC._trySell(mk(t), net, SELL, AC._S) then
				sends += 1
				pending[#pending + 1] = t + r
			end
		end
		return sends
	end
	local s1, s2 = simulate(0.05), simulate(0.55)
	check("E9 A-02 shape", s1 == 3 and s2 == 4, s1 .. "," .. s2)
end)
case("E10", function()
	local fires, direct, newRemote = 0, 0, 0
	for _, line in ipairs(string.split(copy.Source, "\n")) do
		local code = string.gsub(line, "%-%-.*$", "")
		if string.find(code, ".fire(", 1, true) then
			fires += 1
		end
		if string.find(code, "FireServer", 1, true) or string.find(code, "InvokeServer", 1, true) then
			direct += 1
		end
		if string.find(code, 'Instance.new("RemoteEvent"', 1, true) or string.find(code, 'Instance.new("BindableEvent"', 1, true) then
			newRemote += 1
		end
	end
	local hasOn = string.find(copy.Source, "M.Net.on(M.Names.Remote.SellResult, onSellResult)", 1, true) ~= nil
	check("E10 source lines", fires == 1 and direct == 0 and newRemote == 0 and hasOn, fires .. "/" .. direct .. "/" .. newRemote .. "/" .. tostring(hasOn))
end)
case("E15", function()
	plays, toasts = 0, 0
	local fakeAction, fakeHint = { Visible = true, Rotation = 0 }, { Rotation = 0 }
	AC._E.action, AC._E.keyHint = fakeAction, fakeHint
	local before = #sent
	clock = 400
	local ok = pcall(AC._onSellResult, false, C.TooFar, 0, {})
	AC._E.action, AC._E.keyHint = nil, nil
	check(
		"E15 no side effects",
		ok and plays == 0 and toasts == 0 and #sent == before and fakeAction.Rotation == 0 and fakeHint.Rotation == 0 and AC._S.sellDeniedAt == 400,
		plays .. "/" .. toasts .. "/" .. tostring(AC._S.sellDeniedAt)
	)
end)
case("E16", function()
	local body, inInit = {}, false
	for _, line in ipairs(string.split(copy.Source, "\n")) do
		local code = string.gsub(line, "%-%-.*$", "")
		if string.find(code, "^function Controller%.Init%(%)") then
			inInit = true
		elseif inInit then
			if string.find(code, "^end") then
				break
			end
			code = string.match(code, "^%s*(.-)%s*$")
			if code ~= "" then
				body[#body + 1] = code
			end
		end
	end
	local iLoad, iOn = nil, nil
	for i, s in ipairs(body) do
		if s == "loadModules()" then
			iLoad = i
		elseif s == "M.Net.on(M.Names.Remote.SellResult, onSellResult)" then
			iOn = i
		end
	end
	check("E16 Init order", iLoad ~= nil and iOn ~= nil and iLoad < iOn and iOn == #body, tostring(iLoad) .. "/" .. tostring(iOn) .. "/" .. #body)
end)
case("E17", function()
	-- VT18-03(W4-82 ①) 동작. 게임 스크립트에는 새 이름이 없으므로 이 시험 폴더 안 둘째 사본에만 '_onInteract' 이음매 한 줄을 덧붙여 onInteract 를 부른다.
	-- 상인 자리는 Workspace 의 Merchant 태그 피벗을 읽기만 한다. 가짜 플레이어·가짜 토스트·가짜 sfx·가짜 net·가짜 시계를 쓰고 화면 표(_E)는 비운다.
	local text = src.Source
	local tail = "\nreturn Controller\n"
	if string.sub(text, -#tail) ~= tail then
		check("E17 setup", false, "source tail")
		return
	end
	local merchantPos = nil
	for _, inst in ipairs(game:GetService("CollectionService"):GetTagged(Names.Tag.Merchant)) do
		if merchantPos == nil and inst:IsDescendantOf(workspace) then
			merchantPos = inst:GetPivot().Position
		end
	end
	if merchantPos == nil then
		out[#out + 1] = "SKIP E17 no Merchant in Workspace (rerun after 1-2 min)"
		return
	end
	local seamed = Instance.new("ModuleScript")
	seamed.Name = "ActionControllerSeam"
	seamed.Source = string.sub(text, 1, #text - #tail) .. "\nController._onInteract = onInteract\nreturn Controller\n"
	seamed.Parent = box
	local ACB = require(seamed)
	local clockB, toastsB, playsB, sentB = 0, 0, 0, 0
	ACB._deps = {
		names = Names,
		config = Config,
		strings = {
			get = function(k)
				return k
			end,
			has = function()
				return false
			end,
		},
		format = {
			coins = function(n)
				return tostring(n)
			end,
		},
		theme = {},
		uiState = {
			get = function()
				return nil
			end,
			set = function() end,
		},
		net = {
			fire = function()
				sentB += 1
			end,
			on = function()
				return { Disconnect = function() end }
			end,
		},
		sfx = {
			register = function()
				return true
			end,
			play = function()
				playsB += 1
			end,
		},
		peers = {
			ToastController = {
				show = function()
					toastsB += 1
				end,
			},
		},
		now = function()
			return clockB
		end,
	}
	ACB._load()
	local attrs = {}
	local root = { Position = merchantPos }
	local char = {
		FindFirstChild = function(_, name)
			return if name == "HumanoidRootPart" then root else nil
		end,
		FindFirstChildOfClass = function(_, className)
			return if className == "Humanoid" then { Health = 100 } else nil
		end,
	}
	local SB = ACB._S
	SB.player = {
		Character = char,
		GetAttribute = function(_, name)
			return attrs[name]
		end,
	}
	SB.playerGui = {
		FindFirstChild = function()
			return nil
		end,
	}
	SB.hint = ACB._newHintState()
	SB.core = ACB._newCore({
		mode = function()
			return SB.mode
		end,
		setHeld = function() end,
		sell = function() end,
		openShop = function() end,
		fullFeedback = function() end,
	})
	SB.ready = true
	local A = Names.Attr
	local function press(t, bagKg)
		attrs = { [A.BagKg] = bagKg, [A.BagFull] = false, [A.BagValue] = bagKg * 3, [A.TutorialStep] = 9, [A.DataLoaded] = true }
		clockB = t
		local t1, p1, s1 = toastsB, playsB, sentB
		ACB._onInteract(false)
		return (toastsB - t1) .. "/" .. (playsB - p1) .. "/" .. (sentB - s1)
	end
	SB.mode, SB.lastSellAt, SB.sellDeniedAt, SB.lastFeedbackAt = "Hidden", 100, -math.huge, -math.huge
	local a1 = press(100.5, 0)
	local a2 = press(100.99, 0)
	local b1 = press(101.0, 0)
	check("E17a empty bag E within 1s of send: no warning", a1 == "0/0/0" and a2 == "0/0/0", a1 .. "," .. a2)
	check("E17b empty bag E 1s after send: warning", b1 == "1/1/0", b1)
	SB.mode, SB.lastSellAt, SB.lastFeedbackAt = "Hidden", -math.huge, -math.huge
	local c1 = press(200, 0)
	local c2 = press(201, 0)
	check("E17c no recent send, 3s cooldown (regression)", c1 == "1/1/0" and c2 == "0/0/0", c1 .. "," .. c2)
	SB.mode, SB.lastSellAt, SB.sellDeniedAt, SB.lastFeedbackAt = "Hidden", -math.huge, -math.huge, -math.huge
	local d1 = press(300, 3)
	check("E17d bag not empty sends once (regression)", d1 == "0/0/1", d1)
	ACB._deps = nil
end)
case("E18", function() -- VT18-03 소스(주석 뗀 줄): 빈 가방 가지가 1초 조건을 갖고, 상수가 onInteract 보다 앞에 있다
	local code = {}
	for _, line in ipairs(string.split(copy.Source, "\n")) do
		local c = string.match((string.gsub(line, "%-%-.*$", "")), "^%s*(.-)%s*$")
		if c ~= "" then
			code[#code + 1] = c
		end
	end
	local at, iConst, iFn = nil, nil, nil
	for i, c in ipairs(code) do
		if c == "if S.inputs.bagKg > 0 then" and at == nil then
			at = i
		elseif c == "local SELL_DENY_LOCK_SECONDS = 1.0" and iConst == nil then
			iConst = i
		elseif c == "local function onInteract(gameProcessed)" then
			iFn = i
		end
	end
	local want = { "sendSell()", "elseif now() - S.lastSellAt >= SELL_DENY_LOCK_SECONDS then", 'feedback("warn", "toast.nothing_to_sell")', "end" }
	local ok = at ~= nil and iConst ~= nil and iFn ~= nil and iConst < iFn and iFn < at
	for k, w in ipairs(want) do
		ok = ok and code[(at or 0) + k] == w
	end
	check("E18 VT18-03 source", ok, tostring(at) .. "/" .. tostring(iConst) .. "/" .. tostring(iFn))
end)

local keys = {}
for k in pairs(AC) do
	keys[#keys + 1] = tostring(k)
end
table.sort(keys)
AC._deps = nil
box:Destroy()
out[#out + 1] = "AC keys " .. #keys .. " " .. table.concat(keys, ",")
out[#out + 1] = "left=" .. tostring(SS:FindFirstChild(BOX) ~= nil)
return table.concat(out, "\n")
```

#### CA 확인 Play로 넘길 것 (모음 고쳐 읽기)

통합 절의 'CA 확인 Play로 넘길 것(모음)' 글을 그대로 쓰되, 아래 공통 규칙을 더하고 아래 항목은 이 글로 바꾼다. 묶음 자리는 확인 Play 계획(`pm9/c4/play-plan.md` 7.1)이다: C4-01 V1a(1·4·12), C4-02 V1a(1·12)와 V3a(5), C4-03 V1a(3·4·5·15·16)·V2c(16)·V5a, C4-04 V1b(3·8)·V4a(Play 2~5), C4-05 V1b(1~9), C4-06 V1b(10)·V4a(6)·V3a(7)·V5b(5). 순서는 V1 → V2 → V5 → V4 → V3이고 정직한 회차와 QA·적대 시험은 다른 Play다(W4-112, T18-C02).

**공통 규칙(더한다)**

- 4c 뒤에는 C4-10(UIScaler)이 들어가 있으므로 통합 절의 'UIScaler 고침이 아직 안 들어갔으면 BLOCKED' 문장은 지운다(X-18 ④).
- 서버 teleport(QA teleport·부활) 뒤 건너뛰기 구간(SecurityConfig의 `SKIP_TELEPORT`, 값은 security 레포) 안에 상인 앞에서 누른 E는 땅에서도 Unreachable로 거절된다(신호 0, 드롭 0). C4-06 뒤에는 이 거절에도 1초 잠금이 붙는다(W4-110이 받아들였다). 판매 시험은 teleport 뒤 2초 넘게 기다린 뒤 하고, Unreachable을 일부러 만들 때(P-SELL9)만 바로 누른다(RB-07, BASE C4-R13).
- QA 판매 명령의 거절 바로 뒤에 E·탭을 누르는 단계는 1초 넘게 기다린다(W4-82 ④).
- 1초보다 짧은 창(C4-06 잠금의 경계, VT18-03의 1초)은 Play로 재지 않고 Edit 사례로 본다(W4-101). Play는 '거절 연타에서 전송 간격 1초 이상·드롭 0'과 '판매 직후 연타에 경고 0'만 본다.
- C4-19(넓힌 자동 조준)가 같은 빌드에 들어간다. 말풍선 시험은 서서 사거리 10 안에 노드가 없는 자리(광장 가운데)에서 하거나 걸으며 하고, 가판 앞 힌트 확인은 가판 앞과 가판 뒤쪽 겹침 구역에서 홀드하지 않는다(X-18 ①, C4-19 절). C4-14·C4-19의 판정은 같은 빌드에서만 한다.
- 홀드 중 이동은 키 입력(W·A·S·D)으로 한다(W4-110).
- Client execute_luau의 require는 게임과 다른 사본이라 UIState 같은 모듈 상태를 못 읽는다. 판매 모드는 KeyHint 글자('판매 +N')나 ActionButton의 `Face.Icon.Coin.Visible`로 읽는다.
- 소리는 CA1 보고의 '4c 뒤 효과음 표'로 가른다. 깨는 일격의 퉁+깨짐 한 쌍(같은 MineHit, 0.1초 안)은 1번으로 센다(W4-93).
- Play 출력·기록에 10자리 에셋 숫자를 싣지 않는다. SoundId가 승인 주소와 같은지는 참·거짓으로 적는다.

**고쳐 읽는 항목**

- **P-MF3 K2-05(지연 소리)** — PLAYPLAN V3a(5), 지연 0.25 QA Play(정직한 2회차가 아니다). 곡괭이 1단계 3.5초 홀드 둘과 2단계 홀드 하나에서 MineHit·NodeBroken 도착 시각과 SmtSfx 아래 Sound의 Played를 센다. 기대(W4-93·W4-111): MineHit마다 도착 때 충격음(hit 또는 깨짐) 1번(퉁+깨짐 한 쌍은 1번), 한 타에 두 번 0, 소리 없는 타격 0, 타격과 무관한 예측음은 **노드 전환당 1개 이하(왕복 0.35초 이상일 때)**. C4-14·C4-19가 든 같은 빌드에서 잰다.
- **P-SND1 첫 깨짐이 들리는지(미리 불러오기)** — V1a(3). 새 Play, Client. 접속 직후부터 0.25초마다 SmtSfx에서 SoundId가 'rbxassetid://'로 시작하는 Sound를 센다. 기대: 첫 스윙 전에 2개(Volume 0.3 하나, 0.45 하나), 둘 다 SoundId가 승인 주소(MiningFeedback의 `BREAK_SOUND_ID` 글자)와 같음(참·거짓으로 적는다), IsLoaded true(접속에서 true까지 걸린 시각과 첫 깨짐 시각을 적는다), TimeLength 1.0~1.5, Looped false. 첫 돌을 깨기 전에 둘의 Played를 이어 두면 첫 깨짐(내 것)에서 0.3짜리 Played 1번, 0.1초 뒤 TimePosition > 0. TimeLength가 3초를 넘으면 멈추고 PM에게 묻는다(C4-A06).
- **P-SND4 효과음 끔** — V2c(16). W4-75의 '효과음 끄기가 약 1초 안에 먹는지'와 같이 한다(PLAYPLAN의 방법: 누른 시각, `Setting_Sfx`가 바뀐 시각, 그 사이와 뒤의 재생 수). 깨짐 두 키도 센다: 속성이 0이 된 뒤 돌 2개 → 깨짐 두 키 Played 0. 다시 켜면 속성이 돌아온 뒤 난다.
- **P-SND7 대신할 소리(실패 길)** — V1a(16), 그 Play의 맨 끝(허용 목록 비교가 끝난 뒤, BASE C4-R07). Client execute_luau에서 `LocalPlayer.PlayerScripts` 아래 임시 Folder(이름은 PLAYPLAN이 정한다)를 만들고 `Client.Core.Sfx`를 Clone해 넣어 require한다. **register 전에 SoundService 직계 자식 목록을 적어 둔다.** 그다음 `register("c403_bad", "rbxassetid://0", { volume = 0.3, pitch = 1, fallback = { id = "rbxasset://sounds/action_jump_land.mp3", volume = 0.3, pitch = 0.9 } })`. 기대: 10초 안에 그 사본의 Sound가 SoundId action_jump_land.mp3·Volume 0.3이 되고 출력에 '[SMT][Sfx] 소리를 못 불러와 대신할 소리로 바꿨다: c403_bad' 1줄. 사본은 모듈 안 폴더 값이 비어 있어 SoundService 아래에 둘째 `SmtSfx` 폴더를 만든다(`ensureFolder`는 이름으로 찾지 않는다. 코드로 확인했다). 끝에 사본·임시 Folder와, **적어 둔 목록에 없던 SoundService 직계 `SmtSfx` 하나(= c403_bad Sound의 Parent)만** 지우고 0개를 확인한다. 게임의 `SmtSfx`와 그 안 Sound는 건드리지 않는다(이름으로 찾아 지우면 게임 것을 지울 수 있다). 엔진의 불러오기 실패 줄이 같이 보이면 적는다. 이때 CEO가 대신할 소리를 한 번 들을 수 있다(사본으로 `play("c403_bad")`). 평소 Play에서 '[SMT][Sfx] 소리를 못 불러와' 줄이 보이면 그 Play의 깨짐 Sound 값(action_jump_land.mp3, Volume 0.3/0.45, PlaybackSpeed 0.855~0.945)을 적고 PM에게 알린다.
- **P-HINT1 터치 가판** — V4a(Play 2). 통합 절 그대로이고 더한다: 가판 앞에 서 있는 동안 홀드하지 않는다(C4-19 뒤 홀드하면 가판 뒤쪽 노드를 잡아 Shop이 Mine으로 바뀐다).
- **P-HINT3 터치 모달** — V4a(Play 4). 통합 절 그대로이고 더한다(RB-06, 9.9.2 N-10): 설정이 열려 있는 동안 언어를 English로 바꾸고 닫는다. 기대: 모달 동안 숨고, 닫으면 남은 시간만 이어 보이며 다시 보일 때 Pin이 3번 맥동한다(N1). 언어를 바꾼 것만으로 맥동이 처음부터 다시 시작하지 않는다. 모달을 여닫아도 shows가 늘지 않는다(W4-90).
- **P-HINT4 PC** — V1b(3·8). 통합 절 그대로((라)의 '더 본다' 포함)이고 더한다: 가판 6~8스터드 안 확인에서 홀드하지 않는다.
- **P-HINT5 회귀** — 대상 없이 0.4초 누르는 말풍선 확인은 서서 사거리 10 안에 노드가 없는 자리(광장 가운데)에서 한다(C4-19 뒤에는 사거리 안에 노드가 있으면 HoldNoTarget이 생기지 않는다). 나머지는 통합 절 그대로.
- **P-HINT6 입력 방식 전환** — V4a(Play 5). 통합 절 그대로이고 더한다: 가판 앞에 서 있는 동안 홀드하지 않는다.
- **P-KEY2 말풍선** — V1b(4). 첫 확인은 광석이 먼 곳(광장 가운데, 사거리 10 안 노드 0)에서 좌클릭 1초 → '광석에 가까이 가세요' TextFits true. 상인 앞 Sell 모드(QA teleport (0, 3, −47)이면 2초 넘게 기다린 뒤) 확인은 통합 절 그대로(상인 둘레 10 안에는 노드가 없다).
- **P-KEY3 판매 모드** — V1b(5). 통합 절 그대로이고 더한다(W4-89): 판매 값이 두 자리가 되는 경우('판매 +10' 꼴)가 나오면 그 값에서도 같은 표본을 한 번 더 적는다.
- **P-KEY4 UI 크기** — V1b(6). 설정 Row_UiScale의 Opt_0·Opt_1·Opt_2마다 설정을 닫은 뒤 안내 또는 판매 글에서 TextFits true, KeyHint ≤ 320. 같은 폭 계산을 쓰는 키캡(`Face.KeyCap`) 글자와 `ToastController.fitChip` 칩도 TextFits·줄임표 0인지 보기만 한다(W4-89. ToastController는 4c 범위 밖이라 틀리면 다음 고치기). 통합 절의 BLOCKED 문장은 지운다.
- **P-SELL1 거절 연타가 줄어드는지** — V1b(10)(나). 지연 0, 입력 도구 경로. QA clearBag → QA teleport (0, 3, −47)(상인 약 9스터드) 뒤 2초 넘게 기다리고, 앞 단계의 QA 판매 거절에서 1초 넘게 기다린다. Client에서 LocalPlayer의 BagKg 속성을 1로 로컬 설정(시험 조작. 서버 가방은 0이라 서버가 Empty로 답한다)하고 `Remotes.SellResult.OnClientEvent`에 기록기(os.clock, ok, code)를 붙인다. 누르기 전 KeyHint 글자가 '판매 +N'인지 본다(통합 절의 'UIState actionMode'는 Client execute_luau에서 못 읽는다). 나머지(handled.Sell·dropped.Sell, E 약 0.5초 간격 8번, 기대값, 끝 정리)는 통합 절 그대로.
- **P-SELL5 판매 모드 가장자리, 지연 0.25** — PLAYPLAN V3a(7), 지연 0.25 QA Play(정직한 2회차와 다른 Play다. W4-85 (가)·W4-112). 가득 찬 가방으로 상인 밖에서 상인 쪽으로 걸으며 E를 약 0.2초 간격으로 누르기와 점프 중 E. 기대: TooFar 응답 사이 간격 1초 이상, dropped.Sell 0, REMOTE_RATELIMITED 0, 판매 거리 안에 든 뒤 약 1초 안에 OK. 판정: 걸어 들어오며 누른 E에 SELL_RANGE 신호가 나면 T18M을 막는 문제로 보고한다. 점프 중 E에서 SELL_RANGE가 G-16 상한표를 넘거나 되돌림이 나도 T18M 전에 막는 문제다(dev·정보보안팀이 정한다). TooFar 거절만 나면 1초 잠금이 연타를 줄이는 것으로 받는다.
- **P-SELL8 판매 직후 빈 가방 경고(VT18-03, 새 항목)** — V1b(10), PLAYPLAN의 RP-V1-06과 같은 항목. 지연 0. QA fillBag → 상인 12스터드 안(teleport 뒤 2초 넘게 기다림)에서 E 한 번(OK, 영수증) → 곧바로 약 0.2초 간격 E 세 번(판매 전송부터 1초 안) → 2초 넘게 쉰 뒤 E 한 번. 기록: '팔 것이 없어요'(toast.nothing_to_sell) 토스트, SmtSfx의 ui_deny(action_jump_land.mp3 @0.4) Played, handled.Sell. 기대: 판매 직후 세 번에서 토스트·ui_deny 0, 마지막 한 번에서 토스트 1·ui_deny 1, Sell 전송은 판매 한 번뿐(W4-82 ①). 1초 경계 자체는 Edit E17이 본다.
- **P-SELL9 Unreachable 거절도 1초 잠금(새 항목)** — V1b(10), PLAYPLAN의 RP-V1-05 (가)와 같은 항목. 지연 0. QA fillBag → QA teleport (0, 3, −47) 직후(건너뛰기 구간 안) E를 약 0.2초 간격으로 8번. Client SellResult 기록기, handled.Sell·dropped.Sell, REMOTE_RATELIMITED, MOVE_REACH. 기대: Unreachable 거절(신호 0) 뒤 다음 전송까지 1초 이상, dropped.Sell 0, 구간이 지난 뒤 OK 한 번과 영수증, MOVE_REACH 0(W4-72·W4-110). Busy는 정직한 입력으로 만들기 어려워 Edit E5'로 갈음한다.

#### 다른 작업·문서로 넘기는 것 (이 절에서 고치지 않는다)

- **PM(4c 뒤 UI 스펙 행으로. D2는 4c에서 쓰지 않는다, W4-108·W4-82 ⑤·X-17)**: `departments/design/docs/ui-ux-spec.md` §3.7의 `break`·`break_one` 행과 머리 문장(각 키는 등록하는 컨트롤러가 register하고 이 에셋은 MiningFeedback 상수 한 곳, 크기 0.3·0.45, 높이 1, 접속 때 미리 불러오기, 못 불러오면 action_jump_land.mp3 높이 0.9, W4-81), §5.3.5 '언제'(터치는 Mine, PC·패드는 Mine·Shop일 때만 보이고 숨은 동안 10초와 3번을 쓰지 않으며 다시 보이면 남은 시간만, W4-90), §4.4 '가판 앞(Shop)' 행(터치 힌트 숨김, PC·패드 첫 안내 보임), §5.6.1(요청 뒤 0.5초 잠금에 더해 OK가 아닌 응답 뒤 1초 잠금, 두 잠금은 탭·E·X가 같이 쓴다, 판매를 보낸 뒤 1초 안의 빈 가방 E는 경고 없이 무시한다).
- **PM(hq 문서, T19 전 문서 묶음 등)**: 계획 4.4의 `Sfx.register` opts에 `fallback: { id: string, volume: number?, pitch: number? }?`, 4.7 사운드 행(rbxasset 임시음 + 예외 에셋 하나, MiningFeedback 상수), 부록 A-T16의 'Sell(0.5초 잠금, 인자 없음)'에 '거절 응답 뒤 1초'. 웨이브 3 결정 2.3의 6(T15-7 개정 문장), 2.3의 12 호출 표 Sell 줄, 2.4의 S2C SellResult 받는 쪽에 ActionController, 2.5 Sfx 행(4c에서 CA1이 C4-03 범위만 고쳤다), 조건 T16-1의 '잠금은 탭·E·X가 같이 쓴다'. 이월 문서 K3-04 절차(직접 FireServer → 입력 도구, W4-82 ⑤), K2-02 판단 자료('주지 않는다', W4-90), 기준 문서 9.4 N1('터치 판매 모드에서는 힌트·맥동이 없다'로 읽기). 10장에는 Q-CA9대로 이 절의 요약과 가리키는 줄을 두고 통합 절 파일과 이 파일 사본을 hq에 커밋한다.
- **정보보안(security 레포)**: T15-7 개정 문장(SEC-D 2.2)을 기준서·조건 표에 적는다. SEC-D 파일의 C4-S05·C4-A04·C4-A05를 BASE R.7.1의 고친 문장으로 바꾼다. RT-57 v1.3은 정보보안 단위 SC가 4c와 같은 시간에 올린다(W4-109, RED C4-R09·C4-R10). Q-05(게시 전 점검에 에셋 확인 한 줄)는 4c 뒤. T18M 게시 전 점검은 v1.3 FAIL 0이어야 한다(BASE C4-R05). BASE와 RED를 SEC-D 파일 끝에 붙일 때 조건 번호 C4-R01~가 겹치므로 한쪽을 다시 매긴다.
- **PLAYPLAN(확인 Play 계획)**: 위 '모음 고쳐 읽기'의 공통 규칙과 고친 항목을 묶음 지시문에 넣는다. P-SELL8·P-SELL9는 PLAYPLAN의 RP-V1-06·RP-V1-05와 같은 항목이다.
- **CB(C4-08 HudController)**: 고칠 것은 없다. C4-06은 `sendSell` 안의 `HudController.noteSellRequest()` 호출(보낸 직후)을 그대로 둔다(C4-08의 판매 창이 기댄다). `_onSellResult` 이름은 HudController·SellReceipt·ActionController 세 모듈에 있지만 모듈이 달라 부딪히지 않는다(X-19). C4-10(UIScaler)이 ActionController의 약한 표(`live`·`shakeToken`)를 그대로 두는 판단과 이 절은 부딪히지 않는다.
- **CA3(C4-19)**: 파일 겹침이 없다. C4-19 뒤 한 홀드에 노드 전환이 늘어 깨지는 소리가 더 자주 나고, 서서 누를 때 사거리 안에 노드가 있으면 말풍선이 생기지 않는다(확인 Play 공통 규칙에 반영했다).
- **S(C4-14)**: 고칠 것은 없다. P-MF3는 F-01 측정과 같은 V3a 빌드에서 잰다.

#### 통합 절에서 바꾼 곳 (요약)

1. 절 머리: 단위 나누기(CA1·CA2, 단위별 임시 이름 `__SelfCheck_CA1`·`__SelfCheck_CA2`와 검수 V 이름, 시험 코드 배정)를 더했다(X-01, RB-01).
2. 'PM이 고를 것' 표를 PM 판정 표로 바꾸고, 조건부 블록 넷과 C4-03의 Edit 예외 문단을 쓰지 않게 했다(W4-105).
3. VT18-03을 C4-06에 넣었다: 새 편집 AC-17(onInteract 빈 가방 가지)·AC-18(머리 7줄 주석), 시험 코드 6의 E17·E18, 확인 Play P-SELL8(W4-105, W4-82 ①).
4. RT-57 기대를 상태 파일로 판을 가르는 글로 바꾸고 v1.2의 FAIL 1을 통과로 읽는 조건 넷을 적었다(W4-109·W4-81, X-20, BASE C4-R04, RED C4-R10·C4-R11).
5. Studio 반영을 스크립트마다 multi_edit 한 번으로 정하고, 남의 모듈 사본 require 실패는 다시 돌리게 했다(X-15).
6. 시작 서명 대조를 더하고 ActionController 참고 서명을 AC-17·AC-18을 넣은 값으로 고쳤다. C4-03을 멈췄을 때의 MiningFeedback 참고 서명을 더했다.
7. 시험 코드 1~6을 단위 폴더 이름으로 바꿨다. 시험 코드 2에 불러오기 10초 마감(RED C4-R06 권고), 시험 코드 3의 C3-E2에 정확한 경로·글자·숫자 덩어리 1(BASE C4-R04 ⑤)과 SmtSfx 정리, 시험 코드 4에 E14·E14p·E15·E15p(RB-06·W4-90)를 더했다.
8. C4-03의 E7 정리에서 '직계 자식 수가 시작 때와 같음'을 뺐다(다른 단위가 같은 시간에 임시 폴더를 만든다).
9. C4-03 정보보안 조건 글에 C4-A04·C4-A05의 고친 문장(BASE R.7.1)과 확인 출력·fallback 주소 조건(BASE C4-R07, RED C4-R06)을 넣고, CA1 보고에 '4c 뒤 효과음 표'를 더했다(RB-05, W4-93).
10. C4-06의 서버 teleport 뒤 Unreachable 문장을 건너뛰기 값 없이 적었다(RB-07, BASE C4-R13). E9의 선택 버킷 모의는 넣지 않았다(RED 2.1).
11. 확인 Play: 공통 규칙(BLOCKED 문장 지움, teleport·QA 거절 뒤 기다림, 1초 미만 창은 Edit, C4-19와 같은 빌드의 말풍선·가판 홀드 규칙, 키 입력 이동, 출력에 에셋 숫자 0)을 더하고 P-MF3·P-SND1·P-SND4·P-SND7·P-HINT1·P-HINT3·P-HINT4·P-HINT5·P-HINT6·P-KEY2·P-KEY3·P-KEY4·P-SELL1·P-SELL5를 고쳐 읽고 P-SELL8·P-SELL9를 더했다.
12. 다른 작업으로 넘기는 것: UI 스펙 네 곳은 D2가 아니라 4c 뒤 PM으로 옮겼다(W4-108, W4-82 ⑤, X-17).

### 10.2 CB HUD·안내·화면 배율 쪽 고치기 (최종본)

- **판과 바탕.** 작업 FINAL-CB(개발팀 클라이언트 HUD·안내·배율 리드), 2026-12-05. 바탕은 통합 절 `C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/pm9/c4/sec10-CB.md`(01:47판, 아래 '통합 절')다. 그 뒤에 나온 PM 판정 W4-69~W4-113(기준 문서 9.9, `pm-decisions-1205.md`·`pm-decisions-1205b.md`), 끝 검수 대조 `recon-rows.md`(RB-01·RB-09·RB-10·RB-11), 정보보안 검토 셋(security 레포 `reviews/2026-12-05-wave4c-prereview.md`, 같은 임시 폴더의 `wave4c-prereview-base.md`·`wave4c-prereview-redteam.md`), 맞물림 검토 `cross.json`(X-15·X-16·X-17·X-18, unitChanges 4)을 반영했다. **통합 절과 다르면 이 절이 이긴다.** 바꾼 곳은 끝의 '통합 절에서 바꾼 것'에 모았다.
- **읽는 법.** 구현 에이전트(CB1~CB4)와 검수 에이전트(VCB1~VCB4)는 이 파일과 통합 절 파일 둘만 읽는다. 고치는 블록(앞/뒤)은 이 파일에 글자 그대로 있다(통합 절의 블록과 한 글자도 다르지 않다). Edit 시험 코드 본문과 원인의 긴 근거는 통합 절에 있고, 이 파일은 그 줄 범위를 'T번호'로 가리킨다(W4-105 Q-CA9와 같은 방식). 공통 머리는 이 파일의 것을 쓴다(통합 절 머리와 마감 줄 하나만 다르다).
- **PM이 정한 것(W4-106).** CB-Q1 받음: `HudController._barPlan`(순수 판정 함수 겸 시험 이음매)을 더한다(W4-89도 허락). 그래서 통합 절 C4-08의 (다) 안(새 이름 0 대안)은 쓰지 않는다. CB-Q2 됨: W4-71의 'UIScale이 없어질 때도 지운다'는 PlayerGui의 `DescendantRemoving` 연결 하나로 한다(UIScale마다 연결을 만들지 않는다, W4-86 ⑥). CB-Q3: 버전 글자 판정식은 `[1-9a-fA-F]`다. 로딩(C4-11, CB4)과 설정 꼬리(C4-11b, CC2)가 글자까지 같은 식을 쓴다(W4-107).
- **정보보안 판정.** 다섯 행 모두 no-go가 아니다(기준 대조 BASE R.1과 레드팀 4장: C4-07·C4-08·C4-09·C4-11은 go, C4-10은 go-with-conditions). **보류 행은 없다.** 행마다 붙는 조건은 각 행 끝 '정보보안 조건'에 있다.

#### 단위 나누기

네 단위가 같은 시간에 자기 파일만 고친다. 미러는 `departments/dev/src/` 아래 같은 경로다.

| 단위 | 맡는 행(블록) | 고칠 파일(Studio 경로 / dev 미러) | 건드리지 않는 파일(같은 절의 다른 단위 몫) | Edit 임시 이름(검수는 앞에 V) | 돌리는 시험 |
|---|---|---|---|---|---|
| CB1 | C4-08 전부(블록 (1)(2)(3)), C4-07의 HudController 쪽(블록 (1)(2)) | `StarterPlayer.StarterPlayerScripts.Client.Controllers.HudController` / `StarterPlayer/StarterPlayerScripts/Client/Controllers/HudController.luau` | GuideController(CB2), UIScaler·TouchLayout(CB3), LoadingController(CB4) | `ServerStorage.__SelfCheck_CB1`(검수 `__SelfCheck_VCB1`), 그 아래 호출마다 SUB 폴더 `C4_07h`·`C4_08e0`·`C4_08a`·`C4_08b`. RT-57을 두 호출로 나누면 `shared.__RT57_CB1`(검수 `__RT57_VCB1`) | T1, T3, T4, T5 |
| CB2 | C4-09 전부(블록 (1)(2)), C4-07의 GuideController 쪽(블록 (3)(4)) | `StarterPlayer.StarterPlayerScripts.Client.Controllers.GuideController` / `StarterPlayer/StarterPlayerScripts/Client/Controllers/GuideController.luau` | HudController(CB1), UIScaler·TouchLayout(CB3), LoadingController(CB4) | `ServerStorage.__SelfCheck_CB2`(검수 `__SelfCheck_VCB2`), SUB `C4_07g`·`C4_09a`·`C4_09b`, 나누면 `shared.__RT57_CB2` | T2, T6, T7 |
| CB3 | C4-10 전부(UIScaler 블록 (1)~(5), TouchLayout 블록 (6)) | `ReplicatedStorage.Shared.UI.UIScaler`, `ReplicatedStorage.Shared.UI.TouchLayout` / `ReplicatedStorage/Shared/UI/UIScaler.luau`, `ReplicatedStorage/Shared/UI/TouchLayout.luau` | HudController(CB1. `bind`·`TouchLayout.apply`를 부르는 줄 포함), GuideController(CB2), LoadingController(CB4. `bind` 호출 포함) | `ServerStorage.__SelfCheck_CB3`(검수 `__SelfCheck_VCB3`), SUB `C4_10a`~`C4_10g`, 나누면 `shared.__RT57_CB3` | T8~T13 |
| CB4 | C4-11(블록 하나) | `StarterPlayer.StarterPlayerScripts.Client.Controllers.LoadingController` / `StarterPlayer/StarterPlayerScripts/Client/Controllers/LoadingController.luau` | HudController(CB1), GuideController(CB2), UIScaler·TouchLayout(CB3) | `ServerStorage.__SelfCheck_CB4`(검수 `__SelfCheck_VCB4`), SUB `C4_11`, 나누면 `shared.__RT57_CB4` | T15 |

- **모든 CB 단위가 읽기만 하는 것(절 밖).** SettingsController(CC2, 짝 행 C4-11b 포함), ShopController(CC1), ActionController(CA2), MiningFeedback·Client.Core.Sfx(CA1), TargetSelector(CA3), SellReceipt, ToastController, NodeUi, 서버 코드 전부(S), 맵·UI 템플릿과 design 레포(D1·D2), security 레포의 스캐너(SC).
- **두 단위에 걸친 행.** C4-07: CB1은 HudController 블록 (1)(2)와 T1(E1h·E2·E4)을, CB2는 GuideController 블록 (3)(4)와 T2(E1g·E3)를 한다. 'dev/src 전체에서 `WorldToViewportPoint` 0건·`:WorldToScreenPoint(` 2건'은 두 단위가 다 끝난 뒤 검수와 완결성 점검이 본다(한 단위만 끝났을 때 남의 파일에 남은 1건은 그 단위의 실패가 아니다). C4-11과 짝 행 C4-11b: CB4는 LoadingController만 고치고, SettingsController.versionArgs는 CC2가 같은 식으로 고친다(CC 절). 두 화면의 글자는 확인 Play C4-11 P3가 같이 본다.
- **남의 임시 이름.** 다른 단위의 `__SelfCheck_*`·`__Stage_*`·`Workspace._Preview_*`·`shared.__RT57_*`는 보지도 지우지도 않는다. 같은 단위 안에서도 호출마다 SUB 폴더를 따로 쓰고, 공통 머리의 `run`이 그 폴더를 지운다.

#### 고치는 순서 (단위 안)

① 내 파일의 시작 서명이 아래 '시작 값과 끝 값' 표와 같은지 본다(Studio Source와 미러 둘 다. 다르면 고치지 말고 PM에게 묻는다) → ② 내 행의 '고치기 전' Edit 확인을 지금 Studio Source로 한 번 돌려 값을 적는다(실패해야 하는 사례가 실제로 실패하는지 본다. CB3의 GC 시험은 고치기 전에 T10·T11b만 돌린다, cross X-16) → ③ 미러를 고친다 → ④ Studio를 같은 글로 맞춘다. **파일 하나의 블록은 `multi_edit` 한 번(edits 배열)에 모두 넣는다**(cross X-15: 블록 사이에 반쯤 고친 Source가 Studio에 남지 않게). 블록 차례: CB1은 C4-08 (1)(2)(3) 다음 C4-07 (1)(2), CB2는 C4-07 (3)(4) 다음 C4-09 (1)(2), CB3은 UIScaler (1)~(5)를 한 번에 넣고 TouchLayout (6)을 한 번, CB4는 C4-11 블록 하나 → ⑤ '고친 뒤' Edit 확인 → ⑥ 끝 서명 대조와 RT-57(내 파일만) → ⑦ 끝 점검.

- 블록끼리 같은 줄을 고치지 않아 블록 차례를 바꿔도 결과가 같다. 단위끼리는 파일이 달라 서로 기다리지 않는다. CB의 Edit 시험은 내 파일의 사본과 4c에서 아무도 고치지 않는 공유 모듈(Names·Config·Theme·TouchLayout은 CB3 안)만 사본으로 require하므로 다른 단위의 고침에 영향을 받지 않는다.
- 작업 에이전트는 Play·저장·게시·커밋·푸시·HANDOFF 갱신을 하지 않는다(정보보안 C4-S13, 계획 8장 공통 (0)).

#### 더해도 되는 새 이름

- `HudController._barPlan(st, t, view, low, baseSeconds)` → (seconds 또는 nil, recolor, flash): C4-08의 순수 판정 함수 겸 Edit 시험 이음매. **PM 승인(W4-106 CB-Q1, W4-89).** 머리 주석의 이음매 목록 줄에 `_barPlan(G-03)`을 같이 적는다.
- 지역 이름(모듈 표에 넣지 않는다): HudController `renderBag` 안의 `seconds`·`recolor`·`flash`·`slots`, UIScaler의 지역 함수 `prune`과 지역 표 `conns`의 칸 `removing`(W4-106 CB-Q2), TouchLayout `apply` 안의 지역 변수 `scaleObj`(W4-71). GuideController·LoadingController는 새 이름 0.
- 그 밖의 새 인스턴스·속성·리모트·문자열 키·Config 칸·에셋 주소·QA 명령은 0이다. 임시 이름(끝에 지운다)은 위 단위 표의 `__SelfCheck_*`·`shared.__RT57_*`와 확인 Play C4-10 P2의 클라이언트 탐침 `World_C410Probe`(W4-101 예외, C4-10 절)뿐이다.

#### CB 공통 (모든 행)

- **고치는 방법.** 아래 '앞' 블록을 '뒤' 블록으로 바꾼다. `multi_edit`의 old_string·new_string은 블록 글자 그대로다(탭 포함). '앞' 블록 16개는 지금 파일에 꼭 한 번씩 나온다(dev c26526e 미러 사본에 차례로 적용해 확인했다. 이 작업에서 다시 확인했다). 줄 번호는 c26526e 기준이라 고치는 동안 밀린다. 함수 이름과 '앞' 글로 찾는다.
- **주석 규칙.** 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 8자리 이상 이어진 숫자를 쓰지 않는다(0으로만 된 GUID를 코드·주석에 글자로 쓰지 않는다, digits8, W4-73). FireServer·InvokeServer·isStudio·IsStudio·JumpHeight·JumpPower·MoveTo·SetPrimaryPartCFrame·Random.new를 새로 쓰지 않는다. 아래 블록은 이 규칙을 지킨다(적용한 사본의 코드 줄을 같은 글자로 훑어 걸린 줄 0을 확인했다).
- **서버 쪽은 바뀌지 않는다.** 다섯 파일 모두 NetClient 호출·리모트·속성 쓰기가 지금처럼 0줄이다. 공개 함수(`setActionChip`, `setShopBadgeForced`, `getActionChip`, `noteSellRequest`, `setOverride`, `UIScaler.compute`·`bind`·`current`·`refresh`, `TouchLayout.compute`·`apply`·`refresh`·`stop`·`scaleFor`)의 이름·인자·반환과 기존 이음매(`_deps`, `_load`, `_S`, `_renderBag`, `_fallbackOrigin`, `_edgeArrow`, `_visuals`, `_labelKey`, `_isManaged`, `_applyTo`, `_versionParts`)는 그대로다.
- **시작 값과 끝 값.** 시작 값은 dev c26526e 미러이고 지금 Studio와 같아야 한다(스크립트 98개 요약 `count=98 digest=52dbdb73 bytes=7691`). 끝 값은 이 절의 '뒤' 블록을 글자 그대로 넣었을 때의 값이다(참고. 다르면 '뒤' 블록과 한 줄씩 대조한다. 실패 기준은 Studio = 미러다). 값은 '길이 · 줄바꿈 수 · crc32'다.

  | 단위 | Studio 경로 | 시작 값 | 끝 값(참고) | 고치는 행 |
  |---|---|---|---|---|
  | CB1 | `…Controllers.HudController` | 40716 · 1216 · dc71635a | 42480 · 1238 · 50251d7b | C4-08, C4-07 |
  | CB2 | `…Controllers.GuideController` | 22479 · 604 · 2223013c | 22788 · 604 · 77f0745b | C4-07, C4-09 |
  | CB3 | `ReplicatedStorage.Shared.UI.UIScaler` | 4743 · 159 · da437a31 | 5687 · 174 · 4519c93f | C4-10 |
  | CB3 | `ReplicatedStorage.Shared.UI.TouchLayout` | 9896 · 215 · 713caad8 | 10241 · 219 · 8de283f0 | C4-10의 짝(W4-71) |
  | CB4 | `…Controllers.LoadingController` | 12366 · 353 · 13fa8b9f | 12737 · 355 · aea5541c | C4-11 |

  행 하나만 넣었을 때의 값(검수가 나눠 볼 때): HudController C4-07만 40979 · 1218 · bf89767e, C4-08만 42217 · 1236 · aae54873. GuideController C4-07만 22592 · 604 · ae496005, C4-09만 22675 · 604 · d88d2922.
- **RT-57.** `departments/security/requirements/rt57-patterns.md` 1장대로 5장 코드 전체를 Edit `execute_luau`에 붙이고 뿌리는 내 파일 경로만 적는다(CB3은 두 파일, 기본 전체 규칙). 판은 v1.2이거나, 정보보안 단위 SC가 4c와 같은 시간에 확정한 v1.3이다(상태 파일 첫 줄이 'OK v1.3'일 때. 상태 파일 경로는 PM 지시문을 따른다, W4-109·cross X-08). **CB 파일은 어느 판이든 기대 FAIL 0·목록 0이다**(다섯 파일 모두 클라이언트 복제 컨테이너이고 에셋 상수 줄이 없다). 돌린 판과 상태 파일 첫 줄을 보고에 적는다. 두 호출로 나누면 `shared.__RT57_<내 단위 id>`만 쓰고 끝에 nil로 지운다(W4-101).
- **Edit 확인의 공통 머리(최종).** 행마다 `execute_luau`(Edit) 한 번에 아래 머리를 붙이고 그 뒤에 시험 본문(아래 번호표의 통합 절 줄)을 붙인다. 호출마다 `UNIT`(내 단위 id)과 `SUB`만 바꾸고, **CB3의 GC 시험(T10·T11a·T11b)만 `LIMIT`을 10으로 바꿔 보낸다**(cross X-16). 검수는 `UNIT`을 `"VCB1"`처럼 앞에 V를 붙인 이름으로 바꾼다. 한 호출 안의 모든 반복은 마감 `deadline` 하나를 같이 쓰고(8장 (9)(d)), 사본 require는 task.spawn·마감·task.wait 폴링으로 감싼다((9)(h)). 클라이언트 사본의 Init·Start는 부르지 않는다(결정 W3 2.6). 실제 플레이어는 쓰지 않는다((10). 플레이어가 필요하면 가짜 표). 돌려주는 글은 ASCII 한 줄이다. 본문이 오류여도 `run`이 사본 폴더를 지운다. 통합 절 31~124줄의 머리와 다른 곳은 `LIMIT` 줄과 `deadline` 줄뿐이다.

```lua
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local CTRL = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers
local UNIT = "CB1" -- 내 단위 id(CB1·CB2·CB3·CB4). 검수는 "VCB1" 처럼 앞에 V 를 붙인다
local ROOT = "__SelfCheck_" .. UNIT
local SUB = "C4_xx" -- 행·호출마다 바꾼다
local LIMIT = 20 -- 이 호출의 마감(초). CB3 의 GC 시험(T10·T11a·T11b)만 10 으로 바꿔 보낸다(cross X-16)
local deadline = os.clock() + LIMIT -- 이 호출 하나의 마감(8장 (9)(d))
local root = SS:FindFirstChild(ROOT)
if root == nil then
  root = Instance.new("Folder")
  root.Name = ROOT
  root.Parent = SS
end
local box = Instance.new("Folder")
box.Name = SUB
box.Parent = root
local function cleanup()
  box:Destroy()
  if #root:GetChildren() == 0 then
    root:Destroy()
  end
end
local function req(mod) -- 사본 require(8장 (9)(h))
  local copy = mod:Clone()
  copy.Parent = box
  local res, err, done = nil, nil, false
  task.spawn(function()
    local ok, v = pcall(require, copy)
    if ok then res = v else err = tostring(v) end
    done = true
  end)
  local limit = math.min(os.clock() + 5, deadline)
  while not done do
    if os.clock() > limit then error("watchdog: require " .. mod.Name) end
    task.wait()
  end
  if res == nil then error("require failed: " .. mod.Name .. " " .. tostring(err)) end
  return res
end
local function run(body) -- 본문이 오류여도 사본 폴더를 지우고 ASCII 한 줄만 돌려준다
  local ok, res = pcall(body)
  cleanup()
  local text = if ok then tostring(res) else "error: " .. tostring(res)
  return (string.gsub(text, "[\128-\255]+", "?"))
end
local function count(s, needle) -- 글자 그대로 센다(패턴 아님)
  local c = 0
  local a, b = string.find(s, needle, 1, true)
  while a ~= nil do
    if os.clock() > deadline then error("watchdog: count") end
    c += 1
    a, b = string.find(s, needle, b + 1, true)
  end
  return c
end
local function near(a, b, e)
  return type(a) == "number" and math.abs(a - b) <= (e or 1e-4)
end
local function crc32(s) -- 계획 8장 (3)의 함수
  local t = {}
  for i = 0, 255 do
    local c = i
    for _ = 1, 8 do
      c = bit32.bxor(bit32.rshift(c, 1), if bit32.band(c, 1) == 1 then 0xEDB88320 else 0)
    end
    t[i] = c
  end
  local r = 0xFFFFFFFF
  for i = 1, #s do
    r = bit32.bxor(t[bit32.bxor(bit32.band(r, 0xFF), string.byte(s, i))], bit32.rshift(r, 8))
  end
  return bit32.bxor(r, 0xFFFFFFFF)
end
local function sig(src)
  return string.format("%d|%d|%08x", #src, select(2, string.gsub(src, "\n", "")), crc32(src))
end
local function gcCycle() -- GC 한 바퀴(CB3 만 쓴다). 0.1초마다 양보하고 마감을 지킨다
  local ref = setmetatable({}, { __mode = "v" })
  ref[1] = {}
  local n, slice = 0, os.clock()
  while ref[1] ~= nil do
    if os.clock() > deadline then error("watchdog: gcCycle") end
    for _ = 1, 1000 do
      n += #table.create(64, 0)
    end
    if os.clock() - slice > 0.1 then
      task.wait()
      slice = os.clock()
    end
  end
  return n
end
```

- **시험 코드 번호표.** 본문은 통합 절 파일에 있고 바뀌지 않았다. '통합 절 줄'은 ```lua 줄과 닫는 ``` 줄을 뺀 본문 줄이다. 기대 출력은 각 행의 'Edit 확인 사례'에 있다.

  | T | 행·단위 | SUB | 통합 절 줄(본문) | 알아보는 표시 | 언제 돌리나 |
  |---|---|---|---|---|---|
  | T1 | C4-07·CB1 | `C4_07h` | 185~204 | `E1h hud=` 줄 | 고치기 전, 고친 뒤 |
  | T2 | C4-07·CB2 | `C4_07g` | 210~238 | `E1g guide=` 줄 | 고치기 전, 고친 뒤 |
  | T3 | C4-08·CB1 | `C4_08e0` | 374~403 | `signal=` 글 | 고치기 전에 한 번(판정 자료) |
  | T4 | C4-08·CB1 | `C4_08a` | 418~499 | 사례 `E1a`~`E15b` | 고치기 전, 고친 뒤 |
  | T5 | C4-08·CB1 | `C4_08b` | 506~576 | `E2=`·`E3=` 글 | 고치기 전, 고친 뒤 |
  | T6 | C4-09·CB2 | `C4_09a` | 621~666 | `S1_blank=` 글 | 고치기 전, 고친 뒤 |
  | T7 | C4-09·CB2 | `C4_09b` | 672~752 | 사례 `I1`~`I6` | 고치기 전, 고친 뒤(필수) |
  | T8 | C4-10·CB3 | `C4_10a` | 875~888 | `weak=` 글 | 고치기 전, 고친 뒤 |
  | T9 | C4-10·CB3 | `C4_10b` | 894~937 | `a=`~`e=` 글 | 고치기 전, 고친 뒤 |
  | T10 | C4-10·CB3 | `C4_10c` | 943~991 | `setup=` 글(GC) | 고치기 전 한 번, 고친 뒤 한 번(LIMIT 10) |
  | T11a | C4-10·CB3 | `C4_10d` | 997~1034(그대로) | `a=` 글(GC) | 고친 뒤 한 번(LIMIT 10) |
  | T11b | C4-10·CB3 | `C4_10e` | 997~1034에서 E3-b로 바꾼 것(`pg.Name = "PG4"`) | `b=` 글(GC) | 고치기 전 한 번, 고친 뒤 한 번(LIMIT 10) |
  | T12 | C4-10·CB3 | `C4_10f` | 1041~1057 | 참·거짓 여덟 | 고치기 전, 고친 뒤 |
  | T13 | C4-10·CB3 | `C4_10g` | 1063~1098 | `quiet=`·`moved=` 글 | 고치기 전, 고친 뒤 |
  | T14 | C4-10(확인 Play) | 없음 | 1104~1117 | Client 읽기 코드 | 확인 Play만(Client `execute_luau`) |
  | T15 | C4-11·CB4 | `C4_11` | 1152~1174 | 사례 `E1`~`E7`과 `src old=` 글 | 고치기 전, 고친 뒤 |

  T11b 만드는 법은 통합 절 994줄과 1025줄 설명 그대로다(E3-a의 `local g1` 줄부터 `return` 줄까지를 지우고, 그 아래 주석 줄들의 `-- `를 떼어 그 자리에 쓴다). T12·T13은 GC를 쓰지 않는다.
- **끝 점검(단위마다 보고에 적는다).** `ServerStorage.__SelfCheck_<내 단위 id>`가 남지 않았다(남았으면 내 것만 지우고 그 사실을 적는다), `ServerStorage` 속성 0, 내가 만든 shared 키 0, Studio 저장·Play 0, 내 파일의 Studio Source = 미러(서명 같음), RT-57 판과 결과.
- **검수(VCB1~VCB4) 메모.** 검수는 같은 머리·같은 T를 V 이름으로 돌린다. VCB3은 CB3 보고에 GC 결과(T10·T11의 값 또는 '판정 못 함')가 있으면 GC 호출을 다시 돌리지 않고 T8·T9·T12·T13과 소스 대조로 본다. 없으면 고친 뒤 T10·T11b를 한 번씩만 돌린다(cross X-16).
- **확인 Play 공통(이 절의 P 항목 모두).** 확인 Play 계획 `play-plan.md` 4장 공통 규칙을 따르고, 이 절의 P가 그 계획과 다르면 이 절을 따른다(그 계획 0장).
  - Client `execute_luau`에서 require한 모듈은 게임과 다른 사본이다. `UIScaler.current()`·UIState·모듈 안의 표는 읽지 못한다. 순수 함수(`GuideController._edgeArrow`, `TouchLayout.compute`)만 사본으로 계산한다.
  - 판매: C4-06 뒤에는 ok가 true가 아닌 모든 SellResult 다음 1초 동안 판매가 막힌다(W4-72). 거절을 만든 뒤에는 1초 넘게 기다리고, QA teleport·부활 직후에는 확인 Play 공통 규칙만큼 기다린 뒤 E를 누른다(그 구간 안의 판매는 신호 없이 Unreachable로 거절되고 1초 잠금이 붙는다. 건너뛰기 구간의 값은 security 레포 검토 파일에만 있다, W4-110·정보보안 C4-R13·cross X-18 ②).
  - 걷기는 키보드(W·A·S·D)로 한다. `character_navigation`·`MoveTo`는 대상이 잡히면 멎고도 Success를 돌려준다(W4-110·W4-101). 도착은 HumanoidRootPart 위치로 본다.
  - 1초보다 짧은 창은 Play로 잴 수 없다(W4-101). 그런 사례는 Edit 사례로 갈음한다고 적는다.
  - 인스턴스 경로를 돌려줄 때 LocalPlayer 이름은 `<NAME>`으로 가린다(W4-101). 이 절의 읽기 코드는 부모 이름만 돌려준다.
  - 월드 GUI(핀·이름표·영수증·HP 바·떠오르는 글자)는 캡처에 안 나온다. 값으로 읽고 눈 판정은 CEO가 한다(W4-53).

#### C4-07 판매 코인·광석 칩의 출발점과 가장자리 화살표를 위 여백만큼 바로잡는다 (근거: W4-52, W4-89(G-02 정정: '같은 식이다, 같이 고친다'), 9.9.1 R-26, T18 G의 G-02와 K7-07. 위 여백 58은 9.7·9.8. 단위: HudController 쪽 CB1, GuideController 쪽 CB2)

- **원인(코드에서 확인한 것).** `HudController.worldToLayer`와 `GuideController.step`의 가장자리 화살표는 `camera:WorldToViewportPoint`(화면 맨 위부터 잰 픽셀)에서 HudFx 캔버스의 `AbsolutePosition`(위 여백을 뺀 GUI 좌표)을 빼고 배율 s로 나눈다. 기준이 다른 두 값을 빼서 코인·광석 칩 출발점과 화살표의 '화면 안' 판정이 58/s dp 아래로 밀린다(이 PC s 0.9375에서 61.9dp, 폰 s 1.0에서 58dp). T18 G 실측(상인 뷰포트 y 267.1 → 칩 284dp, WorldToScreenPoint y 209.1이면 223.0dp)과 맞는다. dev/src에서 월드 → 화면 변환은 이 두 줄뿐이다(TargetSelector의 ViewportPointToRay는 뷰포트 기준끼리라 맞다). 자세한 근거는 통합 절 130~134줄.
- **자리.** CB1: HudController `worldToLayer`(c26526e 899~909줄). CB2: GuideController `step`의 화살표 줄(465줄)과 `Controller._edgeArrow` 머리 주석(167줄. 함수 본문은 그대로).
- **바꿀 내용.** 두 호출을 `WorldToScreenPoint`로 바꾼다. 이 값은 엔진이 위 여백을 뺀 GUI 좌표라 `AbsolutePosition`과 기준이 같다. 레이어 `AbsolutePosition` 빼기는 그대로 두고, `GuiService:GetGuiInset()`을 따로 빼는 방법은 쓰지 않으며 섞지도 않는다(W4-89). 여백은 코드가 엔진 값으로 읽고 문서의 58은 예로만 적는다(W4-89). 그대로 두는 것: `v.Z <= 0` 검사와 nil 반환, `toCanvasDp`, `fallbackOrigin`, 부르는 두 줄, `_edgeArrow` 본문(뒤집기·rect·각도), rect 값, `s = UIScaler.current()`. 새 이음매는 더하지 않는다.

  (1) CB1 HudController `worldToLayer` 위 주석 두 줄:
앞:
```lua
local function worldToLayer(position)
```
뒤:
```lua
-- 월드 점을 FlyLayer 안의 dp 로 바꾼다. WorldToScreenPoint 는 위 여백(GuiInset)을 뺀 GUI 좌표라 layer.AbsolutePosition 과 기준이 같다(G-02).
-- 카메라 뒤(Z <= 0)면 nil 이고, 부르는 쪽이 fallbackOrigin 을 쓴다(N2 그대로).
local function worldToLayer(position)
```

  (2) CB1 HudController `worldToLayer`의 호출:
앞:
```lua
	local v = camera:WorldToViewportPoint(position)
```
뒤:
```lua
	local v = camera:WorldToScreenPoint(position)
```

  (3) CB2 GuideController `_edgeArrow` 머리 주석:
앞:
```lua
-- 가장자리 화살표(UI 스펙 5.5.2 의사코드). v = WorldToViewportPoint 결과(X, Y 픽셀, Z 깊이), canvasAbs = 캔버스 AbsolutePosition, s = 배율, rect = 허용 영역(캔버스 dp)
```
뒤:
```lua
-- 가장자리 화살표(UI 스펙 5.5.2 의사코드). v = WorldToScreenPoint 결과(X, Y 는 위 여백을 뺀 GUI 픽셀이라 canvasAbs 와 기준이 같다(G-02), Z 깊이), canvasAbs = 캔버스 AbsolutePosition, s = 배율, rect = 허용 영역(캔버스 dp)
```

  (4) CB2 GuideController `step`의 화살표 호출:
앞:
```lua
			local v = camera:WorldToViewportPoint(anchorPos)
```
뒤:
```lua
			local v = camera:WorldToScreenPoint(anchorPos) -- 위 여백(GuiInset)을 뺀 GUI 좌표(G-02)
```

  - 덧붙임(기록만, 통합 절 180줄 그대로): `_edgeArrow`는 rect 가운데를 중심으로 뒤집으므로 카메라 정확히 뒤의 대상은 화살표 자리가 바뀐다. 카메라 뒤이면서 뒤쪽 축보다 조금 위인 대상은 고친 뒤 화살표가 아래를 가리킬 수 있다. 뒤집기 중심은 이번에 바꾸지 않는다(W4-52 밖).
- **Edit 확인 사례.** 단위마다 한 호출이다.
  - CB1 T1(SUB `C4_07h`): E1h 소스 대조(고치기 전 `E1h hud=0/1` → 고친 뒤 `E1h hud=1/0`), E2 엔진 전제(전후 같음: front·back 모두 (inset.X, inset.Y, 0)과 차 0.01 이하이고 backZ 음수. Edit의 inset이 0이면 차이를 보이지 못하니 확인 Play P0으로 넘긴다), E4 `fallbackOrigin` 회귀(전후 같음: `E4 640.00,432.00 420.27,394.88 960.00,648.00`).
  - CB2 T2(SUB `C4_07g`): E1g 소스 대조(고치기 전 `E1g guide=0/2` → 고친 뒤 `E1g guide=1/0`), E3 `_edgeArrow` 회귀(전후 같음: `E3 fails=0`. 사례 일곱의 기대값을 이 작업에서 파이썬으로 다시 계산해 같았다).
  - 미러 파일의 수도 같아야 한다. 두 단위가 다 끝난 뒤(검수·완결성 점검): dev/src 전체 `WorldToViewportPoint` 0건(고치기 전 3건: 코드 2 + 주석 1), `:WorldToScreenPoint(` 2건. 디자인 문서 대조 CODE-3(C4-18 E3)도 이 글자를 찾는다.
- **확인 Play로 넘길 것.** 통합 절 245~254줄의 P0~P8 그대로이고 아래만 바꾼다.
  1. P1에 더한다(W4-86 ②, 끝 검수 W4-47 fix '코인 비행 출발점의 배율이 HudFx 레이어 배율과 같다'): P1의 '차 1dp 이하'가 그 확인이다. 출발점은 게임 쪽 `UIScaler.current()`로 나눈 값이고 기대값은 `HudFx.Canvas.Scale.Scale`로 나눈 값이라, 상인이 화면 가운데쯤일 때 1dp 안이면 두 배율의 차가 0.5% 안이다. 거꾸로 낸 배율 = (기대 화면값 Y − `FlyLayer.AbsolutePosition.Y`) ÷ 첫 FlyingCoin의 처음 `Position.Y.Offset`을 같이 적는다. 판매는 '확인 Play 공통'의 판매 규칙대로 한다.
  2. P6을 바꾼다(cross X-18 ④): 'C4-10이 들어간 빌드에서만' 조건을 지운다. UI 크기 `Opt_0`·`Opt_2`에서 P1을 한 번씩 한다. 기대: 차 1dp 이하이고 `HudFx.Canvas.Scale.Scale` = clamp(뷰포트Y ÷ 720, 0.75, 1.75) × 사용자 배율(0.9·1.15). `UIScaler.current()`는 Client에서 읽지 않는다(다른 사본). 배율이 이 식과 다르면 G-02가 아니라 C4-10 결함으로 적는다. 끝에 `Opt_1`.
  3. P5(폰): 키보드 키를 누르지 않는다(누르면 입력 방식이 키보드가 되어 배율과 rect가 PC 식이 된다, W4-86 ①). 단추는 instance_path로 누른다. 폰 측정에서 위쪽 HUD와 화살표·코인 출발점이 겹치면 배율 식의 높이 기준(화면 전체 → 여백을 뺀 캔버스)을 P9와 같이 고치기 후보로 적는다(W4-89 끝 문장, W4-70. 4c에서 고치지 않는다).
  4. P7은 CEO 확인 1의 월드 GUI 눈 확인(확인 Play 계획 CEO-06)에서 본다. P8은 T18M 실폰이다.
- **지킬 것.** 통합 절 255줄 그대로다: 출발점만 58/s dp 위로 옮겨지고 도착점·개수·시간표·ui_tick·가방 Bump는 그대로, 폴백 길 그대로, 화살표는 위 띠 뒤 대상이 이제 뜨고 아래 띠 위 대상이 이제 숨는다(의도한 변화), 나누는 s는 `UIScaler.current()`라 C4-10과 같이 맞는다, 서버로 가는 것·속성·공개 함수는 바뀌지 않는다. 9.4 VT14-1의 '화살표가 4a 전과 같게 보인다'는 두 띠에서 맞지 않는다(넘기는 것 4).
- **정보보안 조건.** 판정 go(BASE R.1, 레드팀 4장). C4-S04(표시 전용: 출발점·화살표 위치는 화면에만 쓰고 전송 판정이나 서버 요청 인자에 쓰지 않는다). 공통 C4-S01(서버 호출 늘지 않음, 0줄), C4-S02(새 길 0), C4-S10(RT-57 FAIL 0), C4-S13(Edit만).

#### C4-08 판매 뒤 0.5초 비움과 가득 때 흰 번쩍을 다른 호출이 덮지 않게 한다 (근거: W4-52, W4-89(G-03: 원인 확정, `_barPlan` 허락, 20Hz 이상 표본, renderBadge도 같은 눈으로), W4-106(CB-Q1), recon-rows RB-09, T18 G의 G-03. 단위: CB1)

- **원인(코드에서 확인한 것).** 서버 `BagService.present`가 값이 바뀐 속성만 BagKg → BagCapacity → BagValue → BagFull 순서로 한 번에 써서, 가득 가방을 팔 때와 가득이 될 때 `renderBag`가 같은 프레임에 두 번 돈다. 판매: 둘째 호출은 `view.f == S.lastF`라 0.5초 조건이 거짓이 되어 BarFill(0.15초 Quad Out) 트윈을 같은 'fill' 칸에 다시 걸고 `play()`가 0.5초 트윈을 Cancel한다(T18 표본 0.298·0.013이 0.15초 값과 맞는다). 가득: 둘째 호출이 `E.fill.BackgroundColor3 = C[view.color]`(Red)를 조건 없이 써서 흰 시작색을 덮는다. 고침은 workspace.SignalBehavior(Immediate·Deferred)와 상관없이 맞다. 접속 때 `Start`가 `renderBag`를 다섯 번 부르는 경우 고친 뒤 흰 번쩍 0.3초가 실제로 돈다(받아들인다). 자세한 근거는 통합 절 259~264줄.
- **renderBadge는 고치지 않는다(W4-89 '같은 눈으로', RB-09).** 코드로 봤다: `renderBadge`(c26526e 659~683줄)는 `on == E.badge.Visible`이면 바로 돌아가므로 같은 프레임의 둘째 호출은 아무것도 하지 않고, 맥동 트윈은 Visible이 바뀔 때만 건다. T18 G에서도 배지 맥동은 3번으로 정상이었다. 확인 Play P7에서 한 번 본다.
- **자리.** HudController 머리 주석의 이음매 목록 줄(20줄), 새 순수 함수 `Controller._barPlan`('순수 계산' 절의 `Controller._sellSignal` 바로 뒤), 지역 함수 `renderBag`의 info·drain·`E.fill` 블록(555~570줄).
- **바꿀 내용.** 판정을 `_barPlan(S, t, view, lowFx(), ti(barTime).Time)`으로 빼고 `renderBag`는 그 답대로만 그린다(PM 승인, W4-106). (1) 적재율이 바뀐 호출만 크기 트윈을 새로 건다. 시간 판정은 지금과 같다(판매 창 안의 감소는 0.5초, 그 밖은 BarFill, 이펙트 줄이기 배율도 같다). (2) 가득이 이어지는 호출(가득 → 가득)은 색을 쓰지 않는다. 그 밖에는 남아 있는 번쩍 트윈(`live[E.fill].flash`)을 Cancel하고 지운 뒤 상태색을 쓴다(번쩍 도중 판매·가방 구매로 가득이 풀릴 때 빈 바가 빨강으로 끝나지 않게). (3) 번쩍 조건은 지금과 같다(가득이 처음 되고 이펙트 줄이기가 꺼져 있을 때). `_barPlan`은 `_sellSignal` 다음에 불려야 한다(`drainUntil`이 먼저 정해져야 0.5초가 된다). 그대로 두는 것: bagLabel·bump·shake·느려짐 칩·끝의 상태 저장 줄, 반환값 `became`, `onBagFullAttr`, `renderBadge`, `S`의 키(`_barPlan`은 기존 키 lastF·wasFull·drainUntil만 읽는다), UI 스펙 5.2(고칠 문장 없음). 통합 절의 (다) 안은 쓰지 않는다.

  (1) 머리 주석의 이음매 목록:
앞:
```lua
-- 시험용 이음매(Edit 자체 점검만 쓴다): names, config, strings, format, theme, iconKit, uiState, net, sfx, player, playerGui, peers, now, merchant, scaler, touchLayout, 그리고 _fallbackOrigin(N2)
```
뒤:
```lua
-- 시험용 이음매(Edit 자체 점검만 쓴다): names, config, strings, format, theme, iconKit, uiState, net, sfx, player, playerGui, peers, now, merchant, scaler, touchLayout, 그리고 _fallbackOrigin(N2), _barPlan(G-03)
```

  (2) `_barPlan`(`_sellSignal` 끝 바로 뒤에 넣는다):
앞:
```lua
	st.drainUntil = t + DRAIN_SECONDS + 0.2
	return true
end
```
뒤:
```lua
	st.drainUntil = t + DRAIN_SECONDS + 0.2
	return true
end

-- 가방 바 그리기 판정(순수, G-03). 가득 가방 판매와 가득이 되는 순간에는 서버가 BagKg 와 BagFull 을 같은 프레임에 따로 써서 renderBag 가 연달아 두 번 불린다.
-- 뒤 호출이 앞 호출의 0.5초 비움 트윈과 흰 번쩍을 덮지 않게, 적재율이 바뀐 호출만 크기 트윈을 새로 걸고 가득이 이어지는 동안은 색을 다시 쓰지 않는다.
-- st = 상태 표(S. lastF·wasFull 은 renderBag 끝에서, drainUntil 은 _sellSignal 이 쓴다), view = _bagView 결과, low = 이펙트 줄이기, baseSeconds = BarFill 시간(줄이기 배율 적용).
-- 돌려주는 값: seconds(크기 트윈 시간. nil 이면 새로 걸지 않는다), recolor(남은 번쩍을 멈추고 상태색을 바로 쓴다), flash(흰 번쩍을 건다)
function Controller._barPlan(st, t, view, low, baseSeconds)
	local seconds = nil
	if view.f ~= st.lastF then
		local drain = st.drainUntil ~= nil and t < st.drainUntil and view.f < (st.lastF or 0)
		seconds = if drain then DRAIN_SECONDS else baseSeconds -- 판매 뒤에는 0.5초에 걸쳐 비운다
	end
	local flash = view.full and not st.wasFull and not low
	return seconds, not flash and not (view.full and st.wasFull), flash
end
```

  (3) `renderBag`의 블록(`local barTime` 줄과 그 위, `if E.bagLabel` 아래는 그대로):
앞:
```lua
	local info = ti(barTime)
	local t = now()
	if view.f < (S.lastF or 0) then
		Controller._sellSignal(S, t, "bag") -- Sell 요청 뒤 1초 안의 감소는 판매 결과로 본다(속성이 SellResult 보다 먼저 와도 0.5초에 걸쳐 비운다)
	end
	if S.drainUntil ~= nil and t < S.drainUntil and view.f < (S.lastF or 0) then
		info = TweenInfo.new(DRAIN_SECONDS, barTime.Style, barTime.Direction) -- 판매 뒤에는 0.5초에 걸쳐 비운다
	end
	if E.fill ~= nil then
		play(E.fill, info, { Size = UDim2.new(view.f, 0, 1, 0) }, "fill")
		E.fill.BackgroundColor3 = C[view.color]
		if view.full and not S.wasFull and not lowFx() then
			E.fill.BackgroundColor3 = C.White
			play(E.fill, TweenInfo.new(FLASH_SECONDS), { BackgroundColor3 = C.Red }, "flash")
		end
	end
```
뒤:
```lua
	local t = now()
	if view.f < (S.lastF or 0) then
		Controller._sellSignal(S, t, "bag") -- Sell 요청 뒤 1초 안의 감소는 판매 결과로 본다(속성이 SellResult 보다 먼저 와도 0.5초에 걸쳐 비운다)
	end
	local seconds, recolor, flash = Controller._barPlan(S, t, view, lowFx(), ti(barTime).Time) -- _sellSignal 다음에 부른다(drainUntil 이 먼저 정해져야 한다)
	if E.fill ~= nil then
		if seconds ~= nil then
			play(E.fill, TweenInfo.new(seconds, barTime.Style, barTime.Direction), { Size = UDim2.new(view.f, 0, 1, 0) }, "fill")
		end
		if recolor then
			local slots = live[E.fill]
			if slots ~= nil and slots.flash ~= nil then
				slots.flash:Cancel() -- 번쩍 도중 가득이 풀리면(판매, 가방 구매) 번쩍을 멈추고 새 색을 쓴다
				slots.flash = nil
			end
			E.fill.BackgroundColor3 = C[view.color]
		end
		if flash then
			E.fill.BackgroundColor3 = C.White
			play(E.fill, TweenInfo.new(FLASH_SECONDS), { BackgroundColor3 = C.Red }, "flash")
		end
	end
```

- **Edit 확인 사례.** 세 호출로 나눈다(T3은 실제로 0.1초 양보하므로 다른 시험과 섞지 않는다, 8장 (9)(c)). 모두 `UNIT = "CB1"`.
  1. T3 E0 신호 순서와 엔진 탐침(SUB `C4_08e0`, 구현 전에 한 번. 판정 자료이고 문(門)이 아니다). `workspace.SignalBehavior`는 읽기만 한다. 읽는 법은 통합 절 406~413줄의 표다. 어느 줄이 나와도 고친다(비움 원인은 숫자로 확인됐고 고침은 해가 없다). 'Play() 때 읽는다'나 '새 크기 트윈이 색 트윈을 끊는다'로 읽히면 값을 보고에 적고 P3을 꼭 본다. A가 255면(Edit에서 트윈이 안 돈다) '판정 못 함'으로 적고 P3에 맡긴다.
  2. T4 E1 순수 판정(SUB `C4_08a`): 고치기 전 `error: …`(사본에 `_barPlan`이 없다), 고친 뒤 `fails=0`. 기대 글은 '크기 트윈 시간(nil이면 새로 걸지 않음)/상태색을 쓰는지/흰 번쩍을 거는지'다. 사례 32개의 기대값을 이 작업에서 파이썬으로 다시 계산해 모두 같았다(Studio에서는 돌리지 못했다).
  3. T5 E2 주 경로 회귀와 E3 배선 기록기(SUB `C4_08b`): 고치기 전 `E2=true,true,true,true,true E3=FAIL(no _barPlan)`, 고친 뒤 `E2=true,true,true,true,true E3=PASS`. E3은 `renderBag`가 `_sellSignal` 다음에 `_barPlan`을 부르고 인자(S, t, view, lowFx(), BarFill 시간)를 맞게 넘기는지 본다. Fill에 실제로 쓰는 것은 Edit에서 못 보므로 P1·P3은 꼭 돌린다.
  4. 소스 대조(고친 뒤, 주석 포함 글자 그대로 센다): `play(E.fill, info` 0건(고치기 전 1), `function Controller._barPlan(` 1건(고치기 전 0), `E.fill.BackgroundColor3 = C[view.color]` 1건이고 그 줄이 `if recolor then` 블록 안에 있다, `if on == E.badge.Visible then` 1건 그대로(renderBadge를 건드리지 않았다).
- **확인 Play로 넘길 것.** 통합 절 580~588줄의 P1~P8 그대로이고 아래만 바꾼다.
  1. 표본(모든 P, W4-89·RB-09): Client에서 RenderStepped와 Heartbeat 둘 다로 매 프레임 `Fill.Size.X.Scale`·`Fill.BackgroundColor3`·`os.clock()`을 적는다. 1초 동안 센 횟수가 20을 넘는 쪽으로 판정하고, 둘 다 20 미만이면 '표본 부족(15fps)'으로 적고 67·133ms 기대로 본다(트윈 값이 Heartbeat마다 바뀌는지는 확인하지 못했다).
  2. P1·P2·P6의 판매는 '확인 Play 공통'의 판매 규칙대로 한다.
  3. P6(번쩍 도중 판매): 0.3초 창이라 Play로는 잴 수 없는 쪽이 기대 결과다(W4-101). '못 봄 — Edit T4의 E6·E9로 갈음'으로 적는다. 도구로 우연히 0.3초 안에 눌렸으면 그 값을 적는다.
  4. P7에 더한다(W4-89, RB-09): 상점 배지가 켜지는 때(예: QA `grantCoins`로 다음 단계 가격을 넘길 때)와 구매 직후에 `PlayerGui.Hud.Canvas.SideMenu.ShopButton.Badge.Pulse.Scale` 표본이 3번 오르내리고 1.0에서 멈춘다(중간에 1.0으로 끊겼다가 다시 시작하지 않는다). 이펙트 줄이기를 켜면 맥동 0.
  5. P8은 CEO 확인 1의 60fps 화면(확인 Play 계획 CEO-09)에서 본다.
- **지킬 것.** 통합 절 589줄 그대로다: 크기 트윈은 적재율이 바뀐 호출에서만 건다, 가득이 이어지는 동안 색을 다시 쓰지 않는다, 번쩍 도중 가득이 풀리면 번쩍을 꼭 멈춘다, `_barPlan`은 `_sellSignal` 다음이다, 이펙트 줄이기의 BarFill 0.075초와 판매 비움 0.5초·반환값 `became`·가득 배너·소리(`onBagFullAttr`)·서버로 가는 것·속성·리모트는 바뀌지 않는다. 덧붙임: `renderBadge`는 고치지 않는다.
- **정보보안 조건.** 판정 go(BASE R.1, 레드팀 4장). C4-S04(가방 바는 표시만), C4-S10(RT-57 FAIL 0). `_barPlan`은 클라이언트 시험 이음매이고 서버와 무관하다. 공통 C4-S01·C4-S02·C4-S13.

#### C4-09 상인 앞 12~14스터드에서도 안내 핀을 남긴다 (근거: W4-54, T18 G의 K3-01, 9.9.2 N-03·N-22. 단위: CB2)

- **원인(코드에서 확인한 것).** `GuideController._visuals`(141~153줄)가 `near = d <= 14`(Config.Play.Ui.guideNearHide), `sellHere = 상인 and d <= 12 and BagKg > 0`(Config.Play.Sell.rangeStuds)으로 `pin = (not near) or sellHere`, `beacon = BEACON_KINDS[kind] and not near`, `arrow = not near`를 돌려준다. 그래서 상인이 대상이고 광석이 있어도 12 < d ≤ 14에서는 셋이 모두 false다. T18 G K3-01(13.8에서 셋 다 꺼짐, 11.5에서 핀이 '여기서 팔아요'로 다시 켜짐)과 같다. 머리 주석 6줄도 이 옛 규칙을 적고 있다. 자세한 근거는 통합 절 593줄.
- **자리.** GuideController `Controller._visuals`의 반환 표 `pin` 줄(148줄)과 머리 주석 6줄. `step`·`_select`·`_labelKey`·`refresh`는 고치지 않는다.
- **바꿀 내용.** 두 줄만 바꾼다(줄 수 그대로, 새 이름 0). `pin`을 '(not near) 또는 (상인 대상이고 BagKg > 0)'으로 한다. `sellHere` 계산, `beacon`, `arrow`, `sellHere` 반환은 그대로라 12 안의 문구 전환('여기서 팔아요')과 14 안의 비콘·화살표 숨김은 지금과 같다. 이 규칙은 bag_full 안내뿐 아니라 '대상 종류가 상인이고 광석이 있으면' 모두에 걸린다(목표 3단계 first_sell 안내 포함). 빈 가방으로 상인을 안내할 때는 지금처럼 14 안에서 숨긴다. `pin` 식의 글자는 C4-18 디자인 문서 대조(CODE-1)가 그대로 찾으니 바꾸지 않는다.

  (1) 머리 주석:
앞:
```lua
--   상대가 14스터드(Config.Play.Ui.guideNearHide) 안이면 비콘·화살표를 숨기고, 핀도 숨긴다. 단 상인 앞(12스터드, BagKg > 0)에서는 핀이 남고 문구가 guide.sell_here 로 바뀐다.
```
뒤:
```lua
--   상대가 14스터드(Config.Play.Ui.guideNearHide) 안이면 비콘·화살표를 숨기고, 핀도 숨긴다. 단 대상이 상인이고 BagKg > 0 이면 14 안에서도 핀이 남고(W4-54), 상인 사거리(12스터드) 안에서는 문구가 guide.sell_here 로 바뀐다.
```

  (2) `_visuals`의 `pin` 줄:
앞:
```lua
		pin = (not near) or sellHere,
```
뒤:
```lua
		pin = (not near) or (sel.kind == "merchant" and (bagKg or 0) > 0), -- 상인이 대상이고 가방에 광석이 있으면 14 안에서도 핀을 남긴다(W4-54)
```

- **Edit 확인 사례.** 모두 `UNIT = "CB2"`.
  1. T6 E1~E3 순수 함수(SUB `C4_09a`): 고치기 전 `fail=4 S1_blank=20 labelKey=true C1=FAIL(false/false/false/false) C2=FAIL(false/false/false/false) C3=FAIL(false/false/false/false)`, 고친 뒤 `fail=0 S1_blank=0 labelKey=true`. 사례 19개와 S1 쓸기(201점)를 이 작업에서 파이썬으로 다시 계산해 같았다.
  2. T7 E4 step 경로의 실제 핀(SUB `C4_09b`, **필수**): Init·Start를 부르지 않는다. `peers.FxStepper` 스텁을 꼭 넣는다(없으면 `refresh`가 task.spawn 대체 반복을 띄워 편집 세션에 남는다). 끝에 `_S.ready = false`, `_deps = nil`로 되돌린다(T7 본문에 있다). 고치기 전 `fail=3 I1=FAIL(false//1.000) I5=FAIL(false/guide.merchant/1.000) I6=FAIL(false/guide.merchant/1.000)`, 고친 뒤 `fail=0`. 읽는 값은 '핀 Enabled/이름 칩 글자/비콘 Transparency'다.
  3. 소스 대조(고친 뒤): `pin = (not near) or sellHere,` 0건(고치기 전 1), `pin = (not near) or (sel.kind == "merchant" and (bagKg or 0) > 0)` 1건, `arrow = not near,`와 `beacon = BEACON_KINDS[sel.kind] == true and not near,`는 그대로 1건씩.
- **확인 Play로 넘길 것.** 통합 절 757~763줄의 P1~P6 그대로이고 아래만 바꾼다.
  1. P1·P3: 상인 쪽으로는 키보드 W로 걸어 들어간다('확인 Play 공통').
  2. P2: 판매는 '확인 Play 공통'의 판매 규칙대로 한다. 회귀 '12~14에서 E 3번 → Sell 0건, 토스트 0건'은 그대로다(사거리 밖 E는 서버로 가지 않아 SellResult도 잠금도 없다).
  3. P3(길 안내 끔, K3-01): 9.9.2 N-03은 V2로 적었고 확인 Play 계획은 V1c 9번 (다)에 넣었다. 같은 PC·지연 0이라 V1c에서 P1과 이어서 본다.
  4. P5(CEO 눈)에 더한다(9.9.2 N-22, X7): 핀 끝이 아래(대상)를 가리키는지. 확인 Play 계획 CEO-06에 들어 있다.
  5. 기록: 노드 대상의 10~14 빈 구간은 W4-54 밖이라 '설계대로'로 적는다(통합 절 763줄 그대로).
- **지킬 것.** 통합 절 764줄 그대로다: 비콘·화살표의 14 안 숨김, 12 안의 문구 전환, 대상 고르기(`_select`)와 우선순위, 길 안내 끔은 바뀌지 않는다. 12~14에서 핀과 상인 이름표가 같이 보이는 것은 12 안·14 밖과 같은 모양이다. 30Hz `step`의 비용 변화 없음. 서버 호출·리모트·속성·문구 키·Config 칸 변화 0. `GuideTarget`·`GuideKind`는 읽기만 한다.
- **정보보안 조건.** 판정 go(BASE R.1, 레드팀 4장). C4-S02(서버가 쓰는 `GuideTarget`·`GuideKind`는 읽기만, 새 속성 0), C4-S04(표시만). 확인 Play V5b의 V-107(표시 속성 위조)이 서버 state가 그대로인지 본다(정보보안팀 몫). 공통 C4-S01·C4-S10·C4-S13.

#### C4-10 UIScaler가 관리 대상 UIScale을 강한 표로 들고 빠진 것을 지운다, TouchLayout이 배율 변경을 따른다 (근거: W4-40·W4-47·W4-60·W4-71, W4-86(폰 측정과 UIScaler 검수의 나머지), W4-106(CB-Q2), 9.9.1 R-12·R-13·R-15, 9.9.2 N-09·N-17, D-02(T18 D·G·H·IA). 단위: CB3)

- **원인(코드에서 확인한 것).** `UIScaler.luau` 26줄 `scales`가 관리 대상 UIScale을 약한 키로만 든다. 인스턴스의 Lua 값은 아무도 붙잡지 않으면 인스턴스가 PlayerGui에 살아 있어도 가비지 컬렉션에 걷히고 표에서 빠진다. 그래서 다른 모듈이 붙잡은 10개(World_FloatText 8, World_NodeHp, Shop 캔버스)만 따라오고, Hud·HudFx·Loading·Settings·Toasts 캔버스와 안내 핀·상인 이름표·영수증 판의 8개는 첫 가비지 컬렉션 뒤 옛 배율에 남는다(T18 H·IA의 10/18). TouchLayout은 `Hud.Canvas.Scale`을 읽어 배치하지만 Scale 값 변경에는 연결이 없다(178~197줄). 고치면 이 값이 접속 중에 처음 바뀐다. 자세한 근거는 통합 절 768~773줄.
- **자리.** `ReplicatedStorage.Shared.UI.UIScaler`: 머리 주석(9줄 뒤 한 줄), `scales` 선언(26줄), 새 지역 함수 `prune`(71줄 `UIScaler._applyTo = applyTo` 뒤), `UIScaler.refresh`의 쓰기 반복(97~101줄), `UIScaler.bind`의 `DescendantAdded` 연결 바로 뒤(144줄 뒤). `ReplicatedStorage.Shared.UI.TouchLayout`: `TouchLayout.apply`의 캔버스 AbsolutePosition 연결 바로 뒤(179줄 뒤). LoadingController·HudController의 `bind` 호출과 `DescendantAdded` 처리기 본문은 고치지 않는다.
- **바꿀 내용.**
  - UIScaler: 표를 강한 표로 바꾼다. PlayerGui에서 빠지는 것(지운 것 포함)은 그때 표에서 뺀다: `bind`가 `DescendantAdded`와 같이 PlayerGui의 `DescendantRemoving` 연결 **하나**를 두고 처리기에서 `scales[d] = nil`을 한다(W4-71의 '그 UIScale이 없어질 때도 지운다'를 이 한 연결로 한다. PM 확인 W4-106 CB-Q2, W4-86 ⑥). `refresh`는 쓰기 전에 `prune`으로 한 번 더 정리한다(PlayerGui 아래에 없거나 관리 대상 모양이 아닌 것, W4-60 ④). refresh마다 PlayerGui 전체를 다시 훑지 않는다(W4-71). 등록(`bind` 훑기와 `DescendantAdded` 처리기)은 지금 그대로다. 표 크기는 늘 '지금 PlayerGui 아래의 관리 대상 수'(지금 18)다. 순회 중에 있는 키를 nil로 지우는 것은 Luau에서 허용되고, 지운 인스턴스에도 `IsDescendantOf`·`isManaged`는 오류 없이 false다.
  - TouchLayout(W4-71, 'Scale 값 변경 연결 한 줄', ShopController 1551줄과 같은 방식): `apply`에서 캔버스의 `Scale`(UIScale) 값 변경을 `TouchLayout.refresh`에 잇는다. 연결은 하나이고, Scale이 없을 때 `apply`가 중간에 멈추지 않게 nil 검사로 감싼다(`apply`는 HudController에서 pcall 안에서 불린다). `apply`는 `state`가 있으면 refresh만 하고 돌아오므로 연결은 접속 중 한 번만 생기고, `TouchLayout.stop`이 같은 `conns`로 끊는다.
  - 다른 클라이언트 약한 키 표(ActionController·HudController의 `live`·`shakeToken`, SellReceipt, ToastController)는 고치지 않는다. 연출이 도는 동안 다른 참조가 인스턴스를 붙잡고 있어 W4-60의 '다른 참조가 붙잡고 있으면 그대로 둔다'에 맞는다(통합 절 870줄).

  (1) UIScaler 머리 주석(9줄 뒤에 한 줄):
앞:
```lua
-- 부모가 Canvas 이면 Canvas.Size = fromScale(1/s, 1/s) 도 같이 맞춘다. 모달 패널 안의 Fit 같은 다른 UIScale 은 건드리지 않는다.
```
뒤:
```lua
-- 부모가 Canvas 이면 Canvas.Size = fromScale(1/s, 1/s) 도 같이 맞춘다. 모달 패널 안의 Fit 같은 다른 UIScale 은 건드리지 않는다.
-- 관리 표는 강한 표다(약한 키 표는 남이 붙잡지 않는 UIScale 을 가비지 컬렉션 때 잃는다, T18 D-02·W4-60). PlayerGui 에서 빠지는 것(지운 것 포함)은 그때(DescendantRemoving) 빼고, refresh 때 한 번 더 정리한다(W4-71).
```

  (2) UIScaler `scales` 선언:
앞:
```lua
local scales = setmetatable({}, { __mode = "k" }) -- UIScale -> true
```
뒤:
```lua
local scales = {} -- UIScale -> true (강한 표. 빠지는 것은 DescendantRemoving 과 prune 이 뺀다)
```

  (3) UIScaler `prune`(`UIScaler._applyTo = applyTo` 뒤에 넣는다):
앞:
```lua
UIScaler._applyTo = applyTo
```
뒤:
```lua
UIScaler._applyTo = applyTo

-- 지금 PlayerGui 아래에 없거나 관리 대상 모양이 아닌 것을 표에서 뺀다(W4-60 ④). refresh 때 부른다(빠질 때는 DescendantRemoving 이 먼저 뺀다).
local function prune()
	for scaleObj in pairs(scales) do
		if playerGui == nil or not scaleObj:IsDescendantOf(playerGui) or not isManaged(scaleObj) then
			scales[scaleObj] = nil
		end
	end
end
```

  (4) UIScaler `refresh`의 쓰기 반복:
앞:
```lua
	for scaleObj in pairs(scales) do
		if scaleObj.Parent ~= nil then
			applyTo(scaleObj, s)
		end
	end
```
뒤:
```lua
	prune()
	for scaleObj in pairs(scales) do
		applyTo(scaleObj, s)
	end
```

  (5) UIScaler `bind`의 `DescendantAdded` 연결 바로 뒤에 `DescendantRemoving` 연결:
앞:
```lua
				applyTo(d, currentScale)
			end
		end)
```
뒤:
```lua
				applyTo(d, currentScale)
			end
		end)
		if conns.removing ~= nil then
			conns.removing:Disconnect()
		end
		conns.removing = gui.DescendantRemoving:Connect(function(d)
			scales[d] = nil -- PlayerGui 에서 빠지는 것(지운 것 포함)은 그때 표에서 뺀다(W4-71). 등록마다 연결을 만들지 않는다
		end)
```

  (6) TouchLayout `apply`의 캔버스 AbsolutePosition 연결 바로 뒤:
앞:
```lua
	conns[#conns + 1] = canvas:GetPropertyChangedSignal("AbsolutePosition"):Connect(TouchLayout.refresh)
```
뒤:
```lua
	conns[#conns + 1] = canvas:GetPropertyChangedSignal("AbsolutePosition"):Connect(TouchLayout.refresh)
	local scaleObj = canvas:FindFirstChild("Scale") -- UIScaler 가 쓰는 캔버스 배율. 바뀌면 다시 놓는다(화면 크기만 바뀔 때 신호 순서와 상관없이 맞춘다, W4-71)
	if scaleObj ~= nil and scaleObj:IsA("UIScale") then
		conns[#conns + 1] = scaleObj:GetPropertyChangedSignal("Scale"):Connect(TouchLayout.refresh)
	end
```

- **Edit 확인 사례.** 모두 `UNIT = "CB3"`. UIScaler 시험은 `U.bind(nil, { playerGui = 가짜 Folder })`로 부른다(source가 nil이라 UIState·카메라 연결이 생기지 않고, `DescendantAdded`·`DescendantRemoving` 연결은 가짜 Folder를 지울 때 끊긴다). 배율은 `U._deps = { viewportY = n }`로 바꾼다(inputMode nil이라 PC 규칙: 720 → 1.0, 1080 → 1.5, 540 → 0.75, 900 → 1.25). **GC 시험(T10·T11a·T11b)은 `LIMIT = 10`으로 보내고 고치기 전·뒤 한 번씩만 돌린다**(고치기 전에는 T10·T11b만. T11a는 고치기 전에도 true라 가르지 못한다, cross X-16). GC 시험은 먼저 고치기 전 사본으로 원인을 재현하고 한 바퀴 시간을 적는다((9)(f)). `error: watchdog: gcCycle`이나 `watchdog: require`가 나면 다시 돌리지 않고 '판정 못 함'으로 적고, T9와 확인 Play P1·P2로 갈음한다(표 크기를 보는 시험용 새 이름은 만들지 않는다, W4-86 ③).
  1. T8 E0 정적·전제(SUB `C4_10a`): 고치기 전 `weak=1 removing=0 api=true screenGuis=7 resetOff=true sig=4743|159|da437a31 touchScale=0`, 고친 뒤 `weak=0 removing=1 api=true screenGuis=7 resetOff=true sig=5687|174|4519c93f touchScale=1`(sig는 참고).
  2. T9 E1 결정적(SUB `C4_10b`): 고치기 전 `a=true b=false c1=true c2=true d=false e=true`(밖으로 옮긴 bs에도, 이름을 바꾼 cs에도 쓴다), 고친 뒤 `a=true b=true c1=true c2=true d=true e=true`. b는 `DescendantRemoving`이, d는 `refresh`의 `prune`이 지킨다.
  3. T10 E2 GC(SUB `C4_10c`, LIMIT 10): 고치기 전 `setup=true held=false follow=false`, 고친 뒤 `setup=true held=true follow=true`. setup이 false면 준비 실패다.
  4. T11a E3-a GC(SUB `C4_10d`, LIMIT 10, 고친 뒤만): `a=true`(지운 GUI가 강한 표에 남지 않는다).
  5. T11b E3-b GC(SUB `C4_10e`, `pg.Name = "PG4"`, LIMIT 10): 고치기 전 `b=false`, 고친 뒤 `b=true`(지운 dead2는 refresh 없이도 풀리고 살아 있는 live는 표가 붙잡는다).
  6. T12 E4 회귀(SUB `C4_10f`, 전후 같음): `true true true true true true true true`.
  7. T13 E5 TouchLayout이 배율 변경을 따른다(SUB `C4_10g`): 고치기 전 `quiet=true moved=false`, 고친 뒤 `quiet=true moved=true`. 고치기 전에도 `moved=true`면 캔버스 AbsoluteSize 신호가 대신 돈 것이라 이 사례로는 가르지 못한다(T8의 `touchScale`과 확인 Play P3으로 갈음한다). `quiet`가 false면 준비가 시끄러운 것이다.
- **확인 Play로 넘길 것.** 통합 절 1101~1126줄의 P1~P6과 읽기 코드 T14(1104~1117줄) 그대로이고 아래만 바꾸거나 더한다.
  1. P2(30초 넘은 프로브): 프로브는 W4-101이 말한 '클라이언트 탐침 GUI' 예외이고 이 절이 이름과 지우는 법을 정한다. 이름 `World_C410Probe` 하나(BillboardGui, Enabled = false, 직계 UIScale `Scale`, Scale = 0.5로 먼저 둔다), PlayerGui 바로 아래, 그 Play에서만. 끝에 Destroy하고 PlayerGui에 `World_C410Probe` 0개를 확인한다. 정보보안 허용 목록 비교(C4-S11, 확인 Play V5a)와 같은 Play·같은 때에 두지 않는다.
  2. P3(W4-86 ①, W4-71): (가)의 키보드 B는 입력 방식 전환을 일부러 보는 단계다. 그 밖의 폰 측정 중에는 키보드 키를 쓰지 않고 단추는 instance_path로 누른다. (가)가 끝나면 터치로 돌아온 것(ActionButton 보임, `GetLastInputType()`이 Touch)을 확인한 뒤 다음으로 간다. (나)의 '화면 크기가 바뀐 직후'는 확인 Play V4b(CEO가 Play 중에 폰844 → 폰640, 9.9.2 N-17)에서, 'UI 크기를 바꾼 직후'는 V4a 3번과 V4b 5번에서 본다. 9.7의 K7-02 '확인'은 V4b가 통과할 때까지 '일부'로 읽는다(9.9.1 R-12).
  3. P5 (마)는 W4-86 ②의 확인이다: 코인 비행 출발 배율 = `HudFx.Canvas.Scale.Scale` = 18개 값과 같은 식(C4-07 P1·P6의 읽는 법).
  4. P7을 더한다(재접속 뒤 표시, recon-rows RB-10, 9.9.2 N-09, W4-112. 확인 Play V2c의 `_Dev` 재접속 Play 3·4): Play 3에서 UI 크기를 '크게'(`Opt_2`)로 두고 저장 왕복 뒤 Stop, 같은 프로필로 Play 4. 로딩이 닫힌 뒤 설정을 열어 `Settings.Canvas.Panel.Face.Rows.Row_UiScale.Face.Seg.Opt_n.Face.BackgroundTransparency`를 읽는다. 기대: `Opt_2`만 0(선택)이고 나머지는 선택이 아니다. 18개 UIScale이 모두 뷰포트 규칙 × 1.15(이 PC 1.078125)이고 캔버스 뒤 값 1.0000(T14). 끝에 UI 크기를 보통(`Opt_1`)으로 되돌린다(SettingsSet 1건). Dev 스토어를 못 쓰는 회차면 '못 봄(사유)'으로 적는다.
  5. P6(선택, 지연 부팅 '크게')은 확인 Play 계획에 넣지 않았다. 넣지 않아도 된다(P7이 저장된 '크게'로의 접속을 본다).
- **지킬 것.** 통합 절 1127줄 그대로다: 접속 뒤 굳어 있던 8개가 이제 실제로 커지고 작아지고 그 위의 배치(TouchLayout, 상점 Fit, 설정 패널 높이, 토스트·목표 카드, HudFx의 코인 비행·가장자리 화살표)가 새 배율에서 처음 움직인다, `DescendantRemoving` 처리기는 키 하나를 지울 뿐이라 비용이 없다, 공개 함수 `compute`·`bind`·`current`·`refresh`의 이름·인자·반환과 `current()`의 뜻은 그대로다(C4-07의 dp 계산이 쓴다), 키보드가 달린 터치 기기에서는 키를 누를 때마다 HUD 전체 배율이 터치 규칙과 PC 규칙 사이를 오간다(W4-60 ③의 기대 동작. 4c에서 바꾸지 않는다, W4-86 ⑤). 덧붙임(확인하지 못한 것): TouchLayout의 Scale 연결은 ShopController처럼 처리기를 바로 잇는다(W4-71). Immediate 신호에서 UIScaler가 Scale을 쓴 순간과 Canvas.Size를 쓴 순간 사이에 TouchLayout이 한 번 돌 수 있는데, 그 사이 `AbsoluteSize`가 어떤 값으로 보이고 마지막에 AbsoluteSize 신호가 다시 오는지는 엔진에 달렸다. 어긋나면 확인 Play의 'UI 크기를 바꾼 직후 ActionButton 중심 = `TouchLayout.compute` 값'(K7-02)에서 드러난다. 그때 고칠 길은 처리기를 `task.defer`로 미루는 것이다(4c에서는 하지 않는다). 폰 '크게'에서 상단 상태 블록과 목표 카드가 겹치면 C4-10 회귀가 아니라 P9(W4-70, 4c 밖)로 적는다.
- **정보보안 조건.** 판정 go-with-conditions(BASE R.1, 레드팀 2.4·4장). C4-S08: 강한 표는 `LocalPlayer.PlayerGui` 아래 관리 대상 UIScale만 담는다, `refresh()`마다 PlayerGui 밖으로 나간 것(부모 nil 포함)을 지워 표 크기가 관리 대상 수(지금 18)를 넘어 늘지 않는다, 등록할 때마다 새 연결을 만들지 않는다(연결은 `DescendantRemoving` 하나와 TouchLayout의 Scale 하나뿐이고 `bind`를 다른 PlayerGui로 다시 부르면 옛 연결을 끊는다), PlayerGui 직속 새 인스턴스 0, 서버로 보내는 것 0. 조건 확인: Edit T9·T10(·T11)과 확인 Play의 18개. 확인 Play V5a의 허용 목록 비교(RT-02·RT-03)에 C4-10이 걸려 있으므로 P2 탐침을 그때 두지 않는다(C4-S11). 공통 C4-S01·C4-S02·C4-S10·C4-S13.

#### C4-11 Studio에서 버전 글자를 '서버 studio'로 (근거: W4-41, W4-73(W4-41 정정), W4-106(CB-Q3), W4-107, 9.9.1 R-08, T18 E의 E-01과 K1-09, recon-rows RB-11, 9.9.2 N-14·N-28. 단위: CB4. 설정 꼬리는 짝 행 C4-11b, CC2)

- **원인(코드에서 확인한 것).** `LoadingController._versionParts`는 `id = string.sub(tostring(jobId or ""), 1, 6)`을 만든 뒤 `id == ""`일 때만 'studio'로 바꾼다. T18 E가 잰 Studio Play의 Client JobId는 길이 36에 0과 하이픈뿐인 GUID라 앞 6자 '000000'이 그대로 나와 '빌드 0 · 서버 000000'이 된다. 설정 꼬리는 `_versionParts`를 부르지 않고 `SettingsController`의 지역 함수 `versionArgs()`가 같은 규칙의 사본을 따로 든다(9.9.1 R-08). 그래서 두 곳을 같은 규칙으로 고친다(W4-73). 자세한 근거는 통합 절 1131줄.
- **자리.** LoadingController `Controller._versionParts`의 if 조건 한 줄과 함수 위 주석 두 줄.
- **바꿀 내용.** W4-73의 규칙 그대로다: JobId **전체**에 0이 아닌 16진 글자(`[1-9a-fA-F]`)가 하나도 없으면(빈 문자열 포함) 'studio', 하나라도 있으면 지금처럼 앞 6자다. 판정식은 PM이 정했다(W4-106 CB-Q3). 앞 6자로 판정하지 않는다(라이브 GUID가 '000000'으로 시작할 수 있다). `RunService:IsStudio()`를 쓰지 않는다. 새 지역 변수도 만들지 않는다. 짝 행 C4-11b(SettingsController.versionArgs, CC2)가 글자까지 같은 식(`string.find(jobId, "[1-9a-fA-F]") ~= nil`이면 앞 6자)을 쓴다(W4-107). 그대로인 것: 인자 둘(placeVersion, jobId) → 문자열 둘(ver, id), `fill`이 pcall 안에서 부르는 구조, 서버로 가는 호출 0, 라이브에서 보이는 글자. UI 스펙 5.9·5.10.3의 'JobId 앞 6자 또는 studio'는 그대로 맞아 고칠 문장이 없다.
앞:
```lua
function Controller._versionParts(placeVersion, jobId)
	local id = string.sub(tostring(jobId or ""), 1, 6)
	if id == "" then
```
뒤:
```lua
-- id = JobId 앞 6자. JobId 에 0 이 아닌 16진 글자가 하나도 없으면(빈 문자열 포함) 'studio'(W3-43, W4-73: Studio Play 의 Client JobId 는 0 으로만 된 GUID 다). 앞 6자가 아니라 JobId 전체로 본다.
-- 설정 꼬리(SettingsController.versionArgs, 짝 행 C4-11b)도 같은 규칙이다.
function Controller._versionParts(placeVersion, jobId)
	local id = string.sub(tostring(jobId or ""), 1, 6)
	if string.find(tostring(jobId or ""), "[1-9a-fA-F]") == nil then
```

- **Edit 확인 사례.** T15(`UNIT = "CB4"`, SUB `C4_11`). 고치기 전에 지금 Studio Source로 한 번, 고친 뒤 새로 한 번 돌린다(사본은 Clone이라 require 캐시와 상관없다). 0으로만 된 GUID는 `string.rep`으로 만든다(시험 사례에도 0이 이어진 GUID 글자를 쓰지 않는다, W4-73).
  1. E1(고치기 전 실패 → 고친 뒤 통과): 고치기 전 `E1|false|0,000000`(T18 E가 화면에서 읽은 값과 같다), 고친 뒤 `E1|true|0,studio`.
  2. E2~E7(주 경로 유지, 전후 같음): 모두 `true`(`E2|true|0,studio`, `E3|true|0,studio`, `E4|true|169,3f2a9c`, `E5|true|169,000000`, `E6|true|169,000000`, `E7|true|169,000000`). E5·E7이 'studio'로 나오면 앞 6자로 판정했거나 대문자를 빠뜨린 실수다. E4가 'studio'로 나오면 패턴 실수(`== nil`과 `~= nil`)다. 반환은 늘 정확히 둘이고 둘 다 문자열이다(`r.n == 2`).
  3. 소스 대조: 고치기 전 `src old=1 new=0 def=1 call=1 studio=0 net=0 sig=12366|353|13fa8b9f`, 고친 뒤 `src old=0 new=1 def=1 call=1 studio=0 net=0 sig=12737|355|aea5541c`(sig는 참고).
  4. (선택) 화면 글자 조합: 통합 절 1180줄 그대로(문구 틀은 4c에서 바뀌지 않고 실제 조합은 확인 Play P1이 보므로 빼도 된다).
- **확인 Play로 넘길 것.** 통합 절 1181~1186줄의 P1~P5 그대로이고 아래만 더한다.
  1. P3(C4-11b와 같이): 두 라벨의 글자가 ko·en 모두 같아야 한다. PM이 식을 하나로 정했으므로(W4-106·W4-107) 다르면 C4-11b(CC2) 실패로 적는다.
  2. P6을 더한다(로딩 화면 캡처, recon-rows RB-11, 9.9.2 N-14. 확인 Play V2c Play 1의 QA_BOOT_DELAY 회차. 그 속성은 PM·묶음 지시문대로 넣고 끝에 지운다): 로딩 화면이 떠 있는 동안 `screen_capture` 한 장(2D UI라 찍힌다). 판정 문장: 아래 버전 글자가 '빌드 0 · 서버 studio'이고 팁·스피너와 겹치지 않는다. `PlayerGui.Loading`을 손으로 켜거나 끄지 않는다. N-14의 영어 한 장은 Studio Play에서 만들기 어렵다: 로딩 화면의 언어는 데이터가 오기 전에는 `LocalizationService.RobloxLocaleId`로 정한 첫 값(이 PC에서 한국어)이고, 저장된 English 설정은 DataLoaded 뒤에 들어오며 그 뒤 로딩은 곧 닫힌다(시작 뒤 1초 조건과 HumanoidRootPart, 0.4초 페이드. LoadingController `run`, UIState의 locale 첫 값, SettingsController `applyDerived`를 읽은 것이고 Play로 확인하지 못했다). 그래서 영어 글자는 P2의 코드포인트로 보고, 영어 캡처는 찍을 수 있으면 찍고(예: English로 저장된 `_Dev` 재접속 Play 4의 로딩) 못 찍으면 '못 봄(사유)'으로 적는다.
  3. K1-09의 P6(첫 스폰이 30초 넘게 늦을 때 닫는 주체가 남는지)은 코드 근거 인용으로 닫는다(9.9.2 N-28: `LoadingController._findGui` 77~94줄). CB4는 `_findGui`를 고치지 않고, C4-11의 주석 두 줄은 96줄 앞에 들어가 77~94줄 번호가 그대로다.
- **지킬 것.** 통합 절 1187줄 그대로다: 라이브의 서버 번호 표시는 JobId에 0이 아닌 16진 글자가 없을 때만 'studio'라 라이브 GUID는 지금처럼 앞 6자가 보인다, 반환 모양이 바뀌면 `fill`의 Strings.get 인자와 폴백 줄이 깨진다(`r.n == 2`), 새 줄에 FireServer·InvokeServer·isStudio·IsStudio가 없고 주석에 'TX'와 8자리 숫자가 없다, 게시본에서 `fill`이 도는 순간 JobId가 아직 비어 있으면 'studio'가 보일 수 있는 것은 고치기 전과 같은 동작이다(확인하지 못했다. P5).
- **정보보안 조건.** 판정 go(BASE R.1, 레드팀 2.8·4장). C4-S04(표시만. `JobId`·`PlaceVersion`은 원래 클라이언트가 읽는 값이고 앞 6자만 보인다. 서버 정보를 더 싣지 않는다, `IsStudio` 읽기 0). 공통 C4-S01·C4-S02·C4-S10·C4-S13. 짝 행 C4-11b의 조건(C4-R14: 같은 식, 시험 입력에 0이 이어진 GUID 글자와 10자리 숫자 글자 0)은 CC 절 몫이다.

#### CB가 다른 작업·PM에게 넘기는 것

1. **CC2 SettingsController.versionArgs(짝 행 C4-11b)**: PM이 정했다(W4-106·W4-107). `local id = if okJob and type(jobId) == "string" and string.find(jobId, "[1-9a-fA-F]") ~= nil then string.sub(jobId, 1, VERSION_ID_LENGTH) else "studio"`와 recon-rows NR-01의 시험 입력(0 GUID는 `string.rep`)이다. CC 절 최종본이 맡고 CB는 확인만 한다(C4-11 P3, 확인 Play V2c 5·6). CC2가 LoadingController와 글자를 대조하려면 Studio LoadingController Source에 `"[1-9a-fA-F]"`가 있을 때만 하고, 없으면 '대조 못 함(CB4 진행 중)'으로 적는다(cross X-14).
2. **CA2 ActionController.sendSell(C4-06)**: Sell을 보낸 직후(`sent`일 때) `HudController.noteSellRequest()`를 부르는 줄을 그대로 둔다. C4-08의 판매 뒤 0.5초 비움이 이 1초 판매 창에 기댄다. 맞물림 검토가 C4-06 뒤에도 남는 것을 확인했다(cross 요약 (2)).
3. **D1·D2 C4-18(디자인 문서)**: 문서 대조 CODE-1(`pin = (not near) or (sel.kind == "merchant" and (bagKg or 0) > 0)`)·CODE-3(GuideController·HudController에 `:WorldToViewportPoint(` 0, `:WorldToScreenPoint(` 있음)이 이 절의 글자를 찾는다. 이 최종본은 그 글자를 바꾸지 않았다. 문서↔코드 대조는 CB가 끝난 뒤 완결성 점검이 한다.
4. **PM(기준 문서)**: 9.4 VT14-1의 '화살표가 4a 전과 같게 보인다'는 C4-07 뒤 위 HUD 띠와 아래 여백 띠에서 맞지 않는다(확인 Play 기대는 C4-07 P4로 읽는다). 9.4 K7-07의 'WorldToViewportPoint와 AbsolutePosition 차이(인셋)' 줄은 C4-07로 닫는다.
5. **PM(10장과 hq)**: 이 절은 시험 코드 본문과 원인의 긴 근거를 통합 절의 줄 범위로 가리킨다. 통합 절 파일 `sec10-CB.md` 사본을 고치지 않은 채 hq에 같이 커밋해야 줄 범위가 산다(W4-105 Q-CA9와 같은 방식).
6. **PM(UI 스펙 §2.3)**: '관리 표는 강한 표다. PlayerGui에서 빠지는 것은 그때 빼고 refresh 때 한 번 더 정리한다. TouchLayout은 Hud 캔버스 Scale이 바뀔 때도 다시 놓는다'(recon-rows RB-16 마지막 줄)는 D2가 4c에서 쓰지 않고, 4c 뒤 PM이 CB3 결과를 보고 §3.7·§5.3.5와 같은 묶음으로 더하기를 권한다(cross X-17. W4-102에 이 줄이 없다).
7. **PM(T19 전 문서 묶음)**: W3-43의 '비면 studio' 문장(계획 14.7의 W3-43 행, 웨이브 3 결정 문서 1장 W3-43과 3장 T17 절, 이월 문서의 버전 글자 항목)을 'JobId에 0이 아닌 16진 글자가 없으면 studio(Studio Play의 Client JobId는 0으로만 된 GUID다)'로 고친다.
8. **정보보안팀(T19 사전 검토)**: 서버의 Player 약한 키 표(Services와 Server/Security의 모듈들)가 가비지 컬렉션으로 빠지지 않는지(무엇이 Player를 붙잡는지)를 코드로 한 번 확인한다. 기준 대조 검토 R.8 후속 ①에 이미 적혀 있다. 4c에서 고칠 것은 없다.
9. **디자인팀(T19 전, 판단 자료)**: VT18-05는 4c에서 바꾸지 않는다(W4-86 ⑤). 배율 규칙을 마지막 입력이 아니라 `TouchEnabled`와 화면 크기로 정할지 UI 스펙 2.3에서 판단한다. 확인 Play V4a 10번의 키 전후 캡처 두 장이 자료다.
10. **PM(확인 Play 계획)**: 이 절의 P와 `play-plan.md`가 다른 곳은 (가) C4-07 P1·P6의 W4-86 ② 읽기(거꾸로 낸 배율), (나) C4-11 P6의 영어 캡처(계획 V2c 1번은 한국어 한 장), (다) C4-10 P7(계획 V2c 17·18번에 같은 내용이 이름 없이 들어 있다), (라) C4-08 P7의 배지 맥동(계획 V1c 7번 (사)에 이미 있다)이다. 계획 0장대로 이 절을 따른다.

#### 확인 Play 묶음 대응 (참고, W4-112·`play-plan.md` 1장·7.1)

| 행 | 이 절의 P | 확인 Play 묶음(계획의 번호) |
|---|---|---|
| C4-07 | P0~P4, P6 | V1c 1~6 |
| C4-07 | P5 | V4a 4 |
| C4-07 | P7 / P8 | CEO 확인 1의 CEO-06 / T18M 실폰 |
| C4-08 | P1~P7 | V1c 7 |
| C4-08 | P8 | CEO 확인 1의 CEO-09 |
| C4-09 | P1~P4, P6 | V1c 9 |
| C4-09 | P5 | CEO 확인 1의 CEO-06 |
| C4-10 | P1, P1b, P2, P4, P5 (가)(나)(다)(바), 3분 뒤 P1 | V2c 3, 8~13 |
| C4-10 | P7 | V2c Play 3·4(17·18) |
| C4-10 | P3 (가), P5 (라), K7-02 UI 크기 직후 | V4a 1·3·10 |
| C4-10 | P3 (나), P5 (라) 폰640 | V4b 3·5·6 |
| C4-11 | P1, P2, P4, P6 | V2c 4·6·3·1 |
| C4-11 | P3(C4-11b와 같이) | V2c 5·6 |
| C4-11 | P5 | T18M 게시본 |

#### 통합 절에서 바꾼 것

- 공통: 절 머리에 단위 나누기 표(단위별 행·고칠 파일·건드리지 않는 파일·임시 이름·시험 코드)를 더했다(과제 지시, cross unitChanges 4, recon-rows RB-01).
- 공통: 'PM 승인이 조건'·'CB에서 PM이 정할 것' 표를 'PM이 정한 것'으로 바꿨다: CB-Q1 받음, CB-Q2 됨, CB-Q3 `[1-9a-fA-F]`(W4-106, W4-86 ⑥, W4-89, W4-107).
- 공통: 공통 머리의 마감을 `LIMIT` 변수로 빼고 CB3 GC 시험(T10·T11a·T11b)만 10초로 보내게 했다. GC 시험은 고치기 전·뒤 한 번씩(고치기 전에는 T10·T11b만), watchdog이면 다시 돌리지 않고 '판정 못 함', VCB3은 CB3의 GC 결과가 있으면 다시 돌리지 않는다(cross X-16).
- 공통: 파일 하나의 블록을 `multi_edit` 한 번(edits 배열)에 넣게 했다(cross X-15).
- 공통: RT-57은 v1.2 또는 SC가 확정한 v1.3으로 돌리고 CB 파일 기대는 둘 다 FAIL 0·목록 0, 돌린 판을 보고에 적게 했다. shared 키는 `__RT57_<단위>`만 쓴다(W4-109, W4-101, cross X-08).
- 공통: 시험 코드를 T1~T15 번호와 통합 절 줄 범위로 가리키는 번호표를 두었다(본문은 그대로, W4-105 Q-CA9와 같은 방식).
- 공통: 확인 Play 공통 규칙(Client require는 다른 사본, C4-06 판매 잠금과 teleport 뒤 기다림, 키보드 걷기, 1초 미만 창은 Edit로, 계정 이름 가리기)을 더했다(W4-101, W4-110, W4-72, cross X-18 ②, 정보보안 C4-R13).
- 공통: 행마다 정보보안 조건과 판정을 붙였다(no-go 0, 보류 0. SEC-D 4.1·4.2, BASE R.1, 레드팀 2.4·2.8·4장).
- C4-07: 근거에 W4-89·R-26을 더하고 '같은 식이다, 같이 고친다', GetGuiInset을 섞지 않는다, 58은 예로만을 바꿀 내용에 적었다.
- C4-07: P1에 W4-86 ②(코인 비행 출발 배율 = HudFx 레이어 배율)를 읽는 법(거꾸로 낸 배율)을 더했다. P6의 'C4-10이 들어간 빌드에서만' 조건을 지우고 기대 배율을 식으로 적었다(cross X-18 ④). P5에 키보드 키 금지와 폰 겹침을 P9 후보로 적기를 더했다(W4-86 ①, W4-89, W4-70).
- C4-08: (다) 안을 지웠다(W4-106 CB-Q1). renderBadge는 고칠 것 없음과 코드 근거를 적고 P7에 배지 맥동 확인을 더했다(W4-89, RB-09). 표본을 RenderStepped와 Heartbeat 둘 다로, 20Hz 넘는 쪽으로 판정하게 했다(W4-89, RB-09). P6(0.3초 창)은 '못 봄 — Edit 갈음'이 기대 결과임을 적었다(W4-101). 소스 대조에 `if on == E.badge.Visible then` 1건 그대로를 더했다.
- C4-09: P5 CEO 눈에 '핀 끝이 아래를 가리키는지'를 더했다(9.9.2 N-22). P3의 묶음을 V1c로 적었다(9.9.2 N-03은 V2, 같은 PC·지연 0). 키보드 걷기와 판매 규칙을 붙였다.
- C4-10: P7(재접속 뒤 설정 패널 선택 표시와 18개)을 더했다(RB-10, 9.9.2 N-09, W4-112). P2 탐침을 W4-101의 클라이언트 탐침 예외로 이름·지우는 법을 정하고 허용 목록 비교와 같은 때에 두지 않게 했다(W4-101, C4-S11). P3에 측정 중 키보드 키 금지와 K7-02 '일부'를 더했다(W4-86 ①, W4-71, R-12, N-17). P5 (마)를 W4-86 ②의 확인으로 적었다. 지킬 것에 TouchLayout 연결의 신호 순서 위험과 K7-02가 그것을 본다는 메모를 더했다(코드는 W4-71대로 그대로).
- C4-11: 근거에 W4-106·W4-107·R-08을 더하고 판정식이 PM 결정임을 적었다. P6(로딩 화면 캡처, 한국어 필수·영어는 할 수 있으면)을 더했다(RB-11, N-14). K1-09 P6은 코드 근거 인용으로 닫고 CB4가 `_findGui`를 고치지 않는다는 메모를 더했다(N-28).
- 넘기는 것: 1번(C4-11b)은 PM 결정 뒤 '확인만'으로, 9번(VT18-05)은 W4-86 ⑤의 판단 자료로 고쳤다. 5번(통합 절 사본 hq 커밋), 6번(UI 스펙 §2.3, cross X-17), 10번(확인 Play 계획과 다른 곳)과 '확인 Play 묶음 대응' 표를 더했다.
- 고치는 블록 16개와 Edit 시험 코드 본문은 한 글자도 바꾸지 않았다(끝 서명 표 그대로).

#### 확인하지 못한 것

- Studio·Play를 쓰지 않았다(과제 규칙). 이 작업에서 한 것: 앞/뒤 블록 16개를 dev c26526e 미러 사본에 차례로 적용해 '앞' 블록이 꼭 한 번씩 나오고 끝 서명이 표와 같음을 확인했다. 파이썬으로 C4-08 T4의 32사례, C4-07 T2의 7사례와 P4·P5 예시, C4-09 T6의 19사례와 S1 쓸기를 다시 계산해 통합 절 기대값과 같았다. 고친 사본의 코드 줄에 스캐너 모양(8자리 숫자, 금지 이름)이 없는지 글자로 훑었다(Studio의 RT-57 정식 실행은 구현 때 한다).
- 엔진 동작은 확인하지 못했다: 트윈 시작값을 읽는 때, 이 플레이스의 `workspace.SignalBehavior`, Edit의 GuiInset, PlayerGui 안에서 옮길 때 `DescendantRemoving`·`DescendantAdded`가 둘 다 오는지, Scale을 쓴 순간과 Canvas.Size를 쓴 순간 사이의 `AbsoluteSize`, Edit에서 GC 한 바퀴 시간. Edit T3·T10·T11과 확인 Play가 본다.
- 영어 로딩 화면을 Studio Play에서 찍을 수 있는지는 확인하지 못했다(코드로 읽은 까닭은 C4-11 P6).
- 다른 작업의 최종본(CA·CC·S·D)은 같은 시간에 쓰여 보지 못했다. 넘기는 것 1·3은 그쪽 최종본과 PM이 대조한다.

### 10.3 CC 상점·설정 쪽 고치기 (최종본, 작업 FINAL-CC)

이 절이 작업 CC(개발팀 클라이언트 상점·설정)의 구현 기준 최종본이다. 구현 단위 CC1·CC2와 그 검수(VCC1·VCC2)는 이 파일과 통합 절 파일 `pm9/c4/sec10-CC.md`(이 절이 줄 번호로 가리키는 곳만) 둘만 읽는다. 두 글이 다르면 이 파일이 이긴다. 행 계획(`row-C4-11·12·13.json`)과 반박 검토(`crit-C4-11·12·13.json`)는 참고 자료다.

- 바탕은 통합 절(12-05 01:21)이다. 그 위에 PM 판정 W4-77·W4-106·W4-107(그리고 W4-73·W4-99·W4-104·W4-109·W4-112), 끝 검수 행 보완 `recon-rows.md`의 RB-01·RB-12·NR-01, 정보보안 검토 셋(설계 SEC-D `departments/security/reviews/2026-12-05-wave4c-prereview.md` 4장, 기준 대조 SEC-R-BASE `pm9/c4/wave4c-prereview-base.md`, 레드팀 SEC-R-RED `pm9/c4/wave4c-prereview-redteam.md`), 작업 사이 맞물림 검토 `cross.json`의 X-02·X-14·X-15와 unitChanges 5, 확인 Play 계획 `play-plan.md`(V2b·V2c·V3a·V5b)를 반영했다.
- 날짜 2026-12-05, 대상 커밋 dev `c26526e`(미러 = Studio, PM 기록 count=98 digest=52dbdb73). 이 절을 쓰는 동안 Studio는 쓰지 않았고 Luau도 돌려 보지 못했다. 기대값은 코드를 손으로 따라간 값과, 같은 규칙을 옮긴 파이썬 모형의 값이다(`pm9/c4/_finalcc_sim12.py`, 설정 쪽은 통합 절의 `pm9/c4/_intcc_sim13.py`). 참고 서명·diff 모양·정적 대조 값은 아래 '앞 → 뒤' 블록을 미러 사본에 글자 그대로 넣어 잰 값이다(`pm9/c4/_finalcc_apply.py`, 사본은 `pm9/c4/_finalcc/`).
- 정보보안 no-go 행은 없다(기준 대조 R.1: C4-11b·C4-12·C4-13 모두 go-with-conditions, 레드팀 4장: C4-11b go, C4-12·C4-13 go-with-conditions). 보류 행 0.

#### 단위 나누기

| 단위 | 맡는 행 | 고칠 파일(Studio 경로. 미러는 `departments/dev/src/` 아래 같은 경로 `.luau`) | 건드리지 않는 파일 | Edit 점검 임시 이름(고치기 / 검수) |
|---|---|---|---|---|
| CC1 | C4-12 | `StarterPlayer.StarterPlayerScripts.Client.Controllers.ShopController` | `…Controllers.SettingsController`(CC2 몫), `StarterGui.Shop` 템플릿(D2 몫), 그 밖의 모든 스크립트·UI 트리·서버·Config·문구 모듈(읽기만) | `ServerStorage.__SelfCheck_CC1`, RT-57을 미룰 때 `shared.__RT57_CC1` / `ServerStorage.__SelfCheck_VCC1`, `shared.__RT57_VCC1` |
| CC2 | C4-13, C4-11b | `StarterPlayer.StarterPlayerScripts.Client.Controllers.SettingsController` | `…Controllers.ShopController`(CC1 몫), `…Controllers.LoadingController`(C4-11의 짝, CB4 몫), 그 밖의 모든 스크립트(읽기만) | `ServerStorage.__SelfCheck_CC2`, `shared.__RT57_CC2` / `ServerStorage.__SelfCheck_VCC2`, `shared.__RT57_VCC2` |

- CC 안에서 두 단위에 걸친 행은 없다. 두 단위는 파일이 달라 서로 기다리지 않는다(Edit 시험은 모두 내 폴더의 사본과 가짜 표로 돈다).
- 행 C4-11b는 다른 절의 C4-11(CB4)과 짝이다. CC2는 `SettingsController.versionArgs`의 판정 한 줄과 그 위 주석 한 줄만 고치고, CB4는 `LoadingController._versionParts`만 고친다. 두 판정식은 글자까지 같다(`string.find(jobId, "[1-9a-fA-F]") ~= nil`, W4-106). '로딩 화면과 설정 꼬리 둘 다 studio'는 두 행이 다 들어간 뒤 확인 Play V2c에서 본다.
- 임시 이름 규칙(RB-01, X-02): Edit 점검 사본 폴더는 내 단위 이름 하나만 쓴다. 시작할 때 내 폴더가 남아 있으면 지우고 새로 만든다. 남의 `__SelfCheck_*`·`__Stage_*`·`_Preview_*`·shared 키는 보지도 지우지도 않는다. 끝에 내 폴더와 내 shared 키가 0인지 본다. 검수는 단위 id 앞에 V를 붙인 이름을 쓴다.
- 실행 인자(PM 확인만): `make_c4_fix_args.py`의 단위 표에 CC1 `rows = ["C4-12"]`, CC2 `rows = ["C4-13", "C4-11b"]`가 이미 있다. 통합 절의 'PM이 (A)를 고를 때만'은 지운다(W4-107로 넣기로 정해졌다, NR-01).

#### 맡은 경로·시작 서명·참고 서명

- **맡은 경로**: 위 표의 '고칠 파일' 하나씩이다. 이 밖의 스크립트, UI 트리(StarterGui), 서버, Config, 문구 모듈은 읽기만 한다.
- **시작 서명**: 구현을 시작할 때 Studio(Edit) Source가 아래와 같은지 먼저 잰다(길이 `#src`, 줄바꿈 수, 계획 8장 (3)의 crc32). 다르면 고치지 말고 PM에게 묻는다.

| 단위 | 스크립트 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|---|
| CC1 | ShopController | 53953 | 1639 | 821695fe |
| CC2 | SettingsController | 20252 | 676 | 674f7040 |

- **참고 서명(고친 뒤)**: 이 절의 '뒤' 블록을 글자 그대로(탭 들여쓰기, LF) 넣었을 때의 값이다. 구현이 주석 글자를 다르게 써서 달라지는 것은 실패가 아니다. 실패 기준은 '고친 Studio Source = 고친 미러'다. 통합 절의 참고 서명(ShopController b10988aa, SettingsController 32e70554)은 W4-107·W4-106 앞의 값이라 쓰지 않는다.

| 단위 | 스크립트 | 넣은 행 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|---|---|
| CC1 | ShopController | C4-12 | 55211 | 1646 | 4d45b56e |
| CC2 | SettingsController | C4-13만(검수가 나눠 볼 때) | 20810 | 680 | a8f0fac1 |
| CC2 | SettingsController | C4-11b만(검수가 나눠 볼 때) | 20474 | 677 | 78474d60 |
| CC2 | SettingsController | C4-13과 C4-11b(끝 값) | 21032 | 681 | 2d6b0c41 |

- **diff 모양**(`git -C departments/dev diff c26526e`): ShopController는 일곱 곳 +12줄 −5줄(71줄 선언 주석, `coinsNow`, `onModalChanged` 여는 갈래, `handleReply` 머리, `handleReply` 성공 갈래, `_requestBuy`의 두 줄). SettingsController는 네 곳 +11줄 −6줄(`versionArgs`, `userChange` 주석, `userChange`의 한 줄 지움, `onAttribute`). 그 밖의 파일 변경 0.

#### 고치는 순서 (단위마다)

- **고치는 방법**: 아래 '앞' 블록을 '뒤' 블록으로 바꾼다. 앞 블록은 지금 파일에 꼭 한 번 나온다(미러 사본에 모두 적용해 확인했다). multi_edit의 old_string·new_string은 블록 글자 그대로다(탭 포함). 줄 번호는 `c26526e` 기준이라 고치는 동안 밀린다. 함수 이름과 앞 글로 찾는다. 미러 파일을 먼저 고치고(Edit 도구), Studio의 같은 스크립트는 **한 번의 multi_edit에 그 단위의 편집을 모두 넣어** 맞춘다(반쯤 고친 Source가 Studio에 남아 남의 사본 require가 깨지지 않게, X-15). 스크립트 인스턴스를 지우고 새로 만들지 않는다.
- **CC1(ShopController)**: ① 시작 서명을 잰다. ② 지금 Studio Source로 이 절의 C4-12 Edit 사례(시험 코드 1 + 2 + 4와 표의 나머지)와 정적 대조(시험 코드 6)를 한 번 돌려 '고치기 전' 값을 적는다(실패해야 하는 사례가 실제로 실패하는지 본다). ③ 미러에 CC1-①~⑦ 일곱 블록을 넣는다. ④ Studio를 한 번의 multi_edit로 같은 일곱 블록으로 고친다. ⑤ 고친 Source의 새 사본으로 Edit 사례와 정적 대조를 다시 돌린다. ⑥ Studio와 미러의 서명을 대조하고(참고 55211·1646·4d45b56e), RT-57을 ShopController 범위로 돌린다(아래 'RT-57'). ⑦ 끝 점검: `ServerStorage.__SelfCheck_CC1` 0, 내가 만든 `shared.__RT57_CC1` 0, `ServerStorage` 속성 0, Studio 저장·Play 0을 보고에 적는다.
- **CC2(SettingsController)**: ① 시작 서명을 잰다. ② 지금 Studio Source로 C4-13 Edit 사례(시험 코드 1 + 3과 통합 절 표), C4-11b 식 시험(시험 코드 5), 정적 대조(시험 코드 6)를 돌려 '고치기 전' 값을 적는다. ③ 미러에 CC2-①~④ 네 블록을 넣는다(세 함수가 달라 서로 겹치지 않는다). ④ Studio를 한 번의 multi_edit로 같은 네 블록으로 고친다. ⑤ 고친 뒤 같은 시험을 다시 돌린다. ⑥ 서명 대조(참고 21032·681·2d6b0c41)와 RT-57(SettingsController 범위). ⑦ 끝 점검(`__SelfCheck_CC2`, `shared.__RT57_CC2`, `ServerStorage` 속성, 저장·Play 0).
- **RT-57**(W4-109, X-08): 돌리기 직전에 상태 파일 `pm9/c4/rt57-v13-status.txt`의 첫 줄을 본다. 'OK v1.3'으로 시작하면 security 레포의 지금 `requirements/rt57-patterns.md`(v1.3)를, 아니면(파일 없음·진행 중·FAIL) 커밋본 v1.2(`git -C departments/security show 695833e:requirements/rt57-patterns.md`의 5장 코드)를 쓴다. 뿌리는 내 스크립트 하나(CC1 `StarterPlayer.StarterPlayerScripts.Client.Controllers.ShopController`, CC2 `…Controllers.SettingsController`), 전체 규칙(minOnly 없음)이다. 기대는 두 판 모두 FAIL 0·목록 0이다(두 파일에는 예외 줄이 없다. v1.3의 예외는 MiningFeedback 상수 한 줄뿐이다). 호출을 나누면 `shared.__RT57_<내 단위 id>`를 쓰고 끝에 nil로 지운다. 보고에 쓴 판을 적는다.

#### 더해도 되는 새 이름

- **CC1 ShopController**: 지역 표 `coinOverride`의 칸 `tierAttr`·`tier`(W4-107 (가)), `handleReply` 성공 갈래의 지역 변수 `attr`, `_requestBuy`의 지역 변수 `coinsAttrBefore`, 지역 함수 `handleReply`의 다섯째 인자 `coinsAttrBefore`(W4-107이 승인한 `_requestBuy` 두 줄 예외. `handleReply`는 공개 함수가 아니다).
- **CC2 SettingsController**: 없음(C4-13은 줄을 옮기고, C4-11b는 식 하나를 바꾼다).
- 새 스크립트·ModuleScript·리모트·속성·문자열 키·Config 칸·인스턴스·에셋 주소·QA 명령은 0이다.
- 시험용 임시 이름(게임 이름이 아니다. 끝나면 지운다): `ServerStorage.__SelfCheck_CC1`·`__SelfCheck_CC2`(검수 `__SelfCheck_VCC1`·`__SelfCheck_VCC2`), `shared.__RT57_CC1`·`__RT57_CC2`(검수 `__RT57_VCC1`·`__RT57_VCC2`).

#### 공통으로 지킬 것

- 공개 함수와 밑줄 이음매의 이름·인자·반환을 바꾸지 않는다: ShopController `open`, `_requestBuy(tabId, tier)`, `_buyPlan`, `_onModalChanged`, `_renderTab`, `_refresh`, `_applyOpen`, `_selectTab`, `_ui`, `_cards`, `_reset`, `_bind`, `_deps` 등, SettingsController `requestSet`, `_newQueue`, `_userChange`, `_onAttribute`, `_flush`, `_shown`, `_initValues`, `_refillAll`, `_bind`, `_rows`, `_deps` 등. 지역 함수 `handleReply`에 인자 하나를 더하는 것만 승인된 예외다(W4-107).
- 리모트 페이로드(`ShopBuy(kind, tier)` → `{ ok, code, tier?, coins? }`, `SettingsSet(key, value)`)와 속성 이름·뜻을 바꾸지 않는다. 플레이어 속성(`Coins`·`PickaxeTier`·`BagTier`·`MaxZone`·`TutorialStep`·`Setting_*`)은 읽기만 한다.
- 서버로 가는 호출의 종류·횟수·간격을 늘리지 않는다(C4-S01. C4-13이 살리는 정당한 입력 1건은 늘어난 것으로 치지 않는다).
- 한 글자도 바꾸지 않는 것: 구매 잠금(`pending`, `lastReplyAt`, `BUY_GAP_SECONDS`, `_buyPlan`), W4-24의 pcall 구조, `ShopBuy` 전송 줄, `_requestBuy`의 승인된 두 줄 밖 모든 줄과 그 순서(레드팀 C4-R05), NoCoins 부족액 계산, `Start`의 속성 연결, 설정 큐(디바운스·간격·로컬 버킷, `flush`의 전송 줄, `scheduleFlush`, `requestSet`, `_initValues`), `refillAll`·`fillLabels`·`VERSION_ID_LENGTH`.
- 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 8자리 이상 이어진 숫자와 0이 이어진 GUID 글자를 코드·주석·시험 코드에 쓰지 않는다(W4-73, digits8). 클라이언트에 `FireServer`·`InvokeServer` 줄, `isStudio`·`IsStudio` 읽기, `JumpHeight`·`JumpPower` 대입, `MoveTo`·`SetPrimaryPartCFrame`, `Random.new`를 새로 만들지 않는다. 아래 '뒤' 블록이 더한 줄 23개를 이 규칙으로 검사해 걸린 줄 0을 확인했다.
- 구현 단위와 검수는 Studio Edit만 쓴다. Play·저장·게시를 하지 않는다(C4-S13). 보안 값(문턱·버킷·유예)과 계정 번호·이름을 보고와 파일에 숫자로 옮기지 않는다(C4-S12).

#### 이 절이 바꾸는 앞 문서의 읽는 법 (PM이 10장에 그대로 옮긴다)

- 웨이브 3 결정 T17 (가) 5의 '성공하면 남은 코인을 응답의 `coins`로 바로 보여 준다'는 '코인 속성이 아직 구매를 보낼 때의 원값이고 산 단계의 속성도 아직일 때만 응답 `coins`를 보여 준다. 속성이 먼저 왔으면 속성(목표 보상 포함)을 보인다'로 좁힌다(W4-57·W4-77, 9.9.1 R-28: 9.8 W4-57의 '구매 전 값'은 '구매를 보낼 때의 Coins 속성 원값'이다). UI 스펙 5.7.6의 '즉시 반영'은 그대로 지켜진다.
- T17 (가) 15의 '서버 속성이 바뀌면 그 값으로 다시 맞춘다'는 '보낸 값이 없을 때나 보낸 값의 메아리가 왔을 때 맞춘다. 더 새 값이 가는 중이면 앞선 값의 늦은 메아리로는 되돌리지 않는다'로 읽는다(C4-13, W4-107 표시 규칙 (가)).
- T17 (가) 16의 '마지막으로 보낸(또는 처음 받은) 값과 같으면 보내지 않는다'에서 '처음 받은 값'은 4a(VT17-1) 뒤 '받은 모든 서버 값'으로 넓어져 있었다. C4-13 뒤에는 '가는 중인 값이 없을 때 받은 서버 값'으로 다시 좁아진다. 4a가 `flush`의 else 가지에 단 주석('서버 값에 맞춘다')은 글자를 바꾸지 않고 '대기 값을 뺀 표시 값(가는 중인 값 또는 서버 값)에 맞춘다'로 읽는다.
- T17 (가) 20과 W3-43의 '비면 studio'는 'JobId에 0이 아닌 16진 글자가 없으면(빈 문자열 포함) studio'로 읽는다(W4-73·W4-106, C4-11과 C4-11b. Studio Play의 Client JobId는 0으로만 된 GUID다).

#### 통합 절에서 바뀐 것 (한눈에)

| 곳 | 통합 절 | 이 최종본 | 근거 |
|---|---|---|---|
| Edit 점검 틀 | 폴더 `__SelfCheck_CC` 하나, 시작 때 그 이름을 지움, 지역 변수 `shared` | 단위별 `__SelfCheck_CC1`·`CC2`(검수 V 접두), 내 폴더만 지움, 지역 변수 `sharedCopy`, 사례 묶음 함수 `case`·`finish` | RB-01, X-02 |
| 남의 모듈 사본 require 실패 | 없음 | 실패로 적지 않고 1~2분 뒤 다시 돌린다 | X-15 |
| C4-12 비교 기준 | `coinsBefore`(= `coinsNow()`, 덮어쓰기 값일 수 있음) | `coinsAttrBefore`(보낼 때의 Coins 속성 원값). `_requestBuy` 두 줄, `handleReply` 인자 하나 | W4-77, W4-107, RB-12, 레드팀 C4-R05 |
| C4-12 단계 속성 조건 | PM 질문 1 | 넣는다(확정) | W4-107 (가) |
| C4-12 Edit 사례 | E1~E6 | E1d(열 때 탭 고르기), E6b(응답 뒤 간격·대기 중 잠금), E7(앞 구매 속성이 안 온 채 연속 구매)을 더했다 | W4-77, RB-12, 9.9.2 N-06·N-25 |
| C4-12 정적 대조 | `coinsAttrBefore` 없음 | `coinsAttrBefore` 0 → 4 등, `_requestBuy` 본문 줄 수·순서 | RB-12, 레드팀 C4-R05 |
| C4-12 확인 Play | P1~P4 | P1에 탭 바꾸기·열 때 탭, P4는 teleport 뒤 3초, P5 보상 없는 구매·연속 구매, P6 K4-07, V5b 벡터 | W4-77, W4-112, X-18, 기준 대조 C4-R13·R.6, 레드팀 5.2 |
| C4-12 지킬 것 | '`_requestBuy`는 한 글자도 바꾸지 않는다', '살아 있는 덮어쓰기면 새 덮어쓰기를 만들지 않는다' | 두 줄 예외, 새 덮어쓰기를 만든다(E7, 지금 코드와 같다) | W4-107, RB-12 |
| C4-13 P3 | PM 질문 4가 (나)일 때 지연 약 0.6초 | 하지 않는다('못 봄 — Edit E1·E7로 갈음') | W4-107 (가) |
| C4-11b | 조건부 행, 식 `[^0%-]`, 시험 입력에 0이 이어진 GUID 글자와 10자리 숫자 | 확정 행, 식 `[1-9a-fA-F]`, 입력은 `string.rep`, 로딩 화면 대조는 CB4가 넣은 뒤에만 | W4-73, W4-106, W4-107, NR-01, 기준 대조 C4-R14, X-14 |
| 참고 서명 | b10988aa, 32e70554 | 4d45b56e, 2d6b0c41 | 위 바뀜 |
| RT-57 | v1.2 | 상태 파일로 판을 고른다(두 판 모두 FAIL 0·목록 0) | W4-109, X-08 |
| PM 질문 다섯 | 열림 | 모두 답이 났다(아래 'PM 판정 반영') | W4-106, W4-107 |

#### CC Edit 점검 틀 (모든 행 공통)

- 웨이브 3 결정 2.6과 계획 8장 (5)·(9)·(10)대로 한다. 한 번의 `execute_luau`(Edit)에는 한 스크립트의 사례만 넣는다(C4-12와 C4-13을 섞지 않는다. 사본 `UIState`의 모듈 상태가 남는다). 10초 안을 목표로 하고 30초를 넘기지 않는다(틀의 마감 20초). 사본의 `Init`·`Start`는 부르지 않는다. 실제 `Sfx.play`, 실제 플레이어, 실제 PlayerGui를 쓰지 않는다(가짜 표). 돌려주는 값은 ASCII 한 줄(사례 id, true/false, 숫자, 짧은 영문)뿐이고 Source 글자를 돌려주지 않는다.
- 진짜 공유 모듈을 쓰지 않도록 `ReplicatedStorage.Shared`를 통째로 복제해 `_deps.sharedRoot`로 넣는다(Strings의 형제 Config·Format이 같이 들어간다). `UIState`는 사본 `Client.Core`의 것을 쓴다(사본 컨트롤러가 `script.Parent.Parent.Core`로 같은 사본을 찾는다). 사본 `UIState`가 `locale`을 처음 정할 때 진짜 `Shared.Strings`를 pcall로 한 번 읽는 것은 지금 코드의 동작이라 받아들인다.
- 가짜 시계는 멈춰 두고 사례가 직접 앞으로 옮긴다. 양보가 필요한 사례(E3·E3b)는 진짜 `task.wait`만 쓴다(가짜 wait와 섞지 않는다, 8장 (9)(c)).
- **남의 모듈 사본 require 실패(X-15)**: 사본 `Client.Core`의 `Sfx`는 CA1이 같은 시간에 고친다. 사본 require가 'require failed'로 끝나고 그 원인이 내 파일이 아니면(Core·Shared 모듈의 오류) 실패로 적지 말고 1~2분 뒤 같은 호출을 한 번 더 돌린다. 두 번째도 같으면 '판정 못 함(남의 단위 편집 중)'으로 적고 questionsForPM에 넣는다. 내 파일의 오류면 내 결함이다.
- 검수(VCC1·VCC2)는 `UNIT`만 V 접두로 바꿔 같은 시험 코드를 다시 돌리고, 아래 '고친 뒤' 값과 같아야 한다.

```lua
-- [시험 코드 1] CC Edit 점검 틀의 공통 머리. UNIT·TARGET 만 바꿔 쓴다.
-- 아래에 사례 준비(시험 코드 2 또는 3)와 case(...) 들을 붙이고, 마지막 줄은 return finish() 다.
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local SP = game:GetService("StarterPlayer")
local SG = game:GetService("StarterGui")
local UNIT = "CC1" -- 내 단위 id: CC1(ShopController) 또는 CC2(SettingsController). 검수는 "VCC1"·"VCC2"
local TARGET = "ShopController" -- CC2 면 "SettingsController"
local ROOT = "__SelfCheck_" .. UNIT
local deadline = os.clock() + 20 -- 이 호출 하나의 마감(8장 (9)(d)). 목표는 10초 안
local prev = SS:FindFirstChild(ROOT)
if prev ~= nil then
	prev:Destroy() -- 내 단위 폴더만 지운다. 남의 __SelfCheck_* 는 보지도 지우지도 않는다
end
local root = Instance.new("Folder")
root.Name = ROOT
local client = Instance.new("Folder")
client.Name = "Client"
client.Parent = root
SP.StarterPlayerScripts.Client.Core:Clone().Parent = client -- UIState·NetClient·Sfx·Platform 사본
local ctrls = Instance.new("Folder")
ctrls.Name = "Controllers"
ctrls.Parent = client
local src = SP.StarterPlayerScripts.Client.Controllers:FindFirstChild(TARGET):Clone()
src.Parent = ctrls
local sharedCopy = RS.Shared:Clone() -- Names·Config·Strings·Format·UI 사본(_deps.sharedRoot). 전역 shared 를 가리지 않게 sharedCopy 로 부른다
sharedCopy.Parent = root
root.Parent = SS
local function clean(text)
	return (string.gsub(tostring(text), "[\128-\255]+", "?"))
end
local function req(m) -- 사본을 제자리에서 require 한다(8장 (9)(h)). 실패하면 사본 폴더를 지우고 오류를 낸다
	local done, res, err = false, nil, nil
	task.spawn(function()
		local ok, r = pcall(require, m)
		if ok then
			res = r
		else
			err = r
		end
		done = true
	end)
	local limit = math.min(os.clock() + 5, deadline)
	while not done do
		if os.clock() > limit then
			root:Destroy()
			error("watchdog: require " .. m.Name)
		end
		task.wait()
	end
	if res == nil then
		root:Destroy()
		error("require failed: " .. m.Name .. " " .. clean(err))
	end
	return res
end
local UIState = req(client.Core.UIState)
local M = req(src)
local out = {}
local function case(id, fn) -- 사례 하나. fn 은 (통과 여부, ASCII 설명)을 돌려준다. 오류가 나도 다음 사례로 간다
	if os.clock() > deadline then
		out[#out + 1] = id .. "|false|watchdog"
		return
	end
	local ok, pass, detail = pcall(fn)
	if ok then
		out[#out + 1] = id .. "|" .. tostring(pass == true) .. "|" .. tostring(detail)
	else
		out[#out + 1] = id .. "|false|error " .. tostring(pass)
	end
end
local function finish() -- 사본 폴더를 지우고 ASCII 한 줄만 돌려준다
	if root.Parent ~= nil then
		root:Destroy()
	end
	return clean(table.concat(out, ";"))
end
```

#### C4-12 상점을 연 채 사면 머리 코인이 목표 보상만큼 모자라게 남는 것과 다시 열 때 남는 옛 값 (단위 CC1. 근거: W4-57, W4-77, W4-107, W4-27 ③, W4-66 ③, 결함 H-01(major), VFB-3)

- **원인**(코드에서 확인했다. ①~⑤는 통합 절 86~91줄과 같고 ⑥이 더해졌다):
  - ① 서버 `ShopService.process`는 양보 없는 한 처리 안에서 `EconomyService.spend`(속성 `Coins` = 구매 전 − 가격) → `applyChange` 끝의 `publish`(속성 `PickaxeTier` 또는 `BagTier` = 새 단계) → `TutorialService.notify(player, "buy")` → `cascade` → `EconomyService.add`(속성 `Coins` = 구매 전 − 가격 + 보상) → `TutorialStep` 등의 순서로 쓴 뒤 `{ ok = true, code, tier = newTier, coins = spent.balance }`를 돌려준다. 응답 `coins`는 '차감 직후, 보상 전' 잔액이다.
  - ② 클라이언트 `handleReply` 성공 갈래는 `coinOverride = { value = result.coins, base = attrNumber(Coins) }`로 base를 '응답을 처리하는 순간의 속성'으로 잡는다. 속성이 응답보다 먼저 와 있으면 base = 보상까지 오른 값, value = 보상 전 값이 된다.
  - ③ `coinsNow`는 속성 == base인 동안 value를 돌려준다. 그 뒤 코인 속성은 더 바뀌지 않으므로 머리 코인(`paintHeader`)뿐 아니라 카드 상태(`syncCards`의 Next·NextShort), HintLine(`paintHint`의 부족액), 열 때 탭 고르기(`applyOpen`의 `hasAffordableNext`)도 보상만큼 모자란 값으로 계산된다(W4-77). T18 H의 세 번(머리 20·5·0 = 속성 30·20·20 − 보상 10·15·20)이 '속성이 응답보다 먼저 왔다'와 맞는다. 닫으면 닫는 갈래(4a VT17-6)가 지워서 다시 열면 맞는다.
  - ④ VFB-3: 구매 대기 중에 닫으면 닫을 때의 지우기가 응답보다 먼저 돌고, 뒤늦게 처리된 응답이 `handleReply`에서 덮어쓰기를 다시 만든다(`handleReply`는 열림 여부와 상관없이 만들고, 여는 갈래는 지우지 않는다). 다시 열 때 속성 == base이면 그 낡은 값이 나온다.
  - ⑤ 가격과 그 구매로 끝나는 목표 보상의 합이 같으면(곡괭이 2단계 가격 25 = `buy_pick2` 15 + `one_hit` 10, `Stats.OneHits`가 미리 1 이상일 때) 코인 속성이 구매 전 값으로 돌아온다. 그러면 '코인 속성이 원값과 같은가'만으로는 구매가 속성에 닿았는지 모른다. 한 처리 안의 코인 세 번 쓰기가 클라이언트에 마지막 값 하나로 오면 코인 변경 신호도 없다(Roblox가 합쳐 보내는지는 확인하지 못했다. P4로 본다). 구매가 성공하면 단계 속성은 늘 바뀌므로 단계 속성이 '구매가 속성에 닿았다'는 표지다(W4-107 (가)).
  - ⑥ 비교 기준(W4-77, RB-12): `_requestBuy`가 보내기 직전에 잡는 `coinsBefore = coinsNow()`는 앞 구매의 덮어쓰기가 살아 있으면 덮어쓰기 값이다. 통합 절 초안처럼 이 값과 비교하면, 앞 구매의 속성이 아직 안 온 채 다음 구매를 했을 때 새 덮어쓰기를 못 만들어 두 구매 전의 낡은 속성을 보인다(E7: 지금 코드보다 나빠진다). 그래서 비교 기준을 '구매를 보낼 때의 Coins 속성 원값'으로 한다.
- **자리**: ShopController의 일곱 곳이다. 71줄 `coinOverride` 선언 주석, `coinsNow`(247~256줄), `onModalChanged`의 `new == "Shop"` 갈래(1201~1205줄), `handleReply` 머리(1308줄)와 성공 갈래(1314~1316줄), `_requestBuy`의 `local coinsBefore = coinsNow()` 다음 줄(1358줄 뒤)과 `pcall(handleReply, …)` 줄(1372줄). 바꾸지 않는 것: `_requestBuy`의 나머지 줄(`pending` 세우기, `coinsBefore` 줄, `pcall(refresh)`, 전송 줄, `pending = nil`, `lastReplyAt = clock()`, 응답 뒤 그리기)과 그 순서, `_buyPlan`, NoCoins 부족액(`price - coinsBefore`), `Start`의 속성 연결(이미 `Coins`·`PickaxeTier`·`BagTier`가 바뀔 때 `scheduleRefresh`를 부르고, 다시 그릴 때 `coinsNow`가 버린다), `_reset`, 공개 함수.
- **바꿀 내용**(앞 → 뒤):
  - (가) 응답을 처리할 때 코인 속성이 '구매를 보낼 때의 Coins 속성 원값'(`coinsAttrBefore`)과 같을 때만 덮어쓰기를 만들고, 다르면 만들지 않고 남아 있던 값도 지운다(W4-57 앞 절, W4-77). 원값은 `_requestBuy`가 `coinsBefore` 바로 다음 줄에서 `attrNumber(L().Names.Attr.Coins, 0)`로 잡아 `handleReply`의 다섯째 인자로 넘긴다(W4-107의 두 줄 예외: 지역 변수 한 줄, 인자 하나. 주석은 같은 줄 끝에 둔다).
  - (나) `coinsNow`는 코인 속성이 base와 다르거나 산 단계의 속성이 이미 그 단계 이상이면 바로 버린다(W4-57 뒤 절, 원인 ⑤, W4-107 (가)).
  - (다) 상점을 열 때도 지운다(VFB-3).
  - 덮어쓰기 표에는 탭 표 대신 속성 이름 문자열 `tierAttr`를 넣는다. `attrNumber`가 pcall로 감싸 이름이 nil이어도 기본값 1을 내므로, pcall 밖의 `refresh`·`applyOpen`이 부르는 `coinsNow`에서 오류가 날 길이 없다.

**CC1-① 71줄 선언 주석**
앞:
```lua
local coinOverride = nil -- { value, base }
```
뒤:
```lua
local coinOverride = nil -- { value, base, tierAttr, tier }: 구매 응답의 남은 코인(임시 표시값). 구매가 속성에 닿기 전까지만 쓴다(W4-57)
```

**CC1-② coinsNow의 조건**
앞:
```lua
	if coinOverride ~= nil then
		if attr == coinOverride.base then
			return coinOverride.value
```
뒤:
```lua
	if coinOverride ~= nil then
		-- 코인 속성이 바뀌었거나 산 단계의 속성이 이미 왔으면 구매가 속성에 닿은 것이다: 바로 버린다(W4-57).
		-- 가격과 목표 보상이 같아 코인 속성이 구매 전 값으로 돌아온 경우도 단계 속성으로 알아챈다
		if attr == coinOverride.base and attrNumber(coinOverride.tierAttr, 1) < coinOverride.tier then
			return coinOverride.value
```

**CC1-③ onModalChanged 여는 갈래(닫는 갈래 VT17-6은 글자 그대로)**
앞:
```lua
	if new == "Shop" then
		local opts = openOpts
```
뒤:
```lua
	if new == "Shop" then
		coinOverride = nil -- 열 때도 버린다: 닫힌 뒤에 처리된 구매 응답이 만든 값이 다시 연 화면에 남지 않게(VFB-3)
		local opts = openOpts
```

**CC1-④ handleReply 머리**
앞:
```lua
local function handleReply(tab, tier, reply, coinsBefore)
```
뒤:
```lua
local function handleReply(tab, tier, reply, coinsBefore, coinsAttrBefore)
```

**CC1-⑤ handleReply 성공 갈래('if result.coins ~= nil then' 안쪽만)**
앞:
```lua
		if result.coins ~= nil then
			coinOverride = { value = result.coins, base = attrNumber(lib.Names.Attr.Coins, 0) }
		end
```
뒤:
```lua
		if result.coins ~= nil then
			-- 코인 속성이 아직 '보낼 때의 원값'일 때만 응답의 남은 코인을 잠깐 보여 준다. 이미 달라졌으면 속성이 응답과 같거나
			-- 더 새 값(목표 보상 포함)이라 만들지 않고 남아 있던 값도 지운다(H-01, W4-57·W4-77)
			local attr = attrNumber(lib.Names.Attr.Coins, 0)
			coinOverride = if attr == coinsAttrBefore then { value = result.coins, base = attr, tierAttr = lib.Names.Attr[tab.attr], tier = result.tier or tier } else nil
		end
```

**CC1-⑥ _requestBuy의 지역 변수 한 줄(W4-107 두 줄 예외의 첫째)**
앞:
```lua
	local coinsBefore = coinsNow()
```
뒤:
```lua
	local coinsBefore = coinsNow()
	local coinsAttrBefore = attrNumber(L().Names.Attr.Coins, 0) -- 보낼 때의 코인 속성 원값(W4-77). 덮어쓰기 비교에만 쓴다(coinsBefore 는 덮어쓰기 값일 수 있어 부족액 토스트에만 쓴다)
```

**CC1-⑦ _requestBuy의 응답 처리 줄(W4-107 두 줄 예외의 둘째)**
앞:
```lua
	local okReply, outcome = pcall(handleReply, tab, plannedTier, reply, coinsBefore)
```
뒤:
```lua
	local okReply, outcome = pcall(handleReply, tab, plannedTier, reply, coinsBefore, coinsAttrBefore)
```

- **Edit 확인 사례**: 시험 코드 1(`UNIT = "CC1"`, `TARGET = "ShopController"`) + 시험 코드 2 + 아래 표의 사례(E1d·E3·E3b·E6b·E7은 시험 코드 4 그대로, 나머지는 표대로 `case(...)`를 쓴다) + `return finish()`. 사례마다 `setup`으로 새로 시작한다(E1c는 E1과 같은 준비·구매를 한 case 안에서 다시 한 뒤 읽는다). 머리 코인은 `head()`(= `M._ui().coinAmount.Text`)로 읽는다. 한 호출이 10초를 넘기면 E3·E3b를 따로 돌린다.

```lua
-- [시험 코드 2] ShopController 사례 준비(시험 코드 1 에서 UNIT = "CC1", TARGET = "ShopController").
-- StarterGui.Shop 은 이 호출에서 한 번만 Clone 한다(D2 가 같은 시간에 템플릿 속성을 고칠 수 있다).
local shopMaster = SG:FindFirstChild("Shop"):Clone()
shopMaster.Parent = root
local attrs, calls, invokeImpl, t, pg = {}, 0, nil, 0, nil
local function base(coins, extra) -- 표의 '기본 속성'
	local a = { Coins = coins, BagTier = 1, PickaxeTier = 1, MaxZone = 1, TutorialStep = 4 }
	for k, v in pairs(extra or {}) do
		a[k] = v
	end
	return a
end
local function setup(a, tabId)
	M._reset()
	if pg ~= nil then
		pg:Destroy()
	end
	pg = Instance.new("Folder")
	pg.Name = "PlayerGui"
	pg.Parent = root
	shopMaster:Clone().Parent = pg -- 사례마다 새 Shop 사본(앞 사례의 연결이 붙은 화면을 다시 묶지 않는다)
	attrs, calls, t = a, 0, 0
	M._deps = {
		player = { GetAttribute = function(_, k) return attrs[k] end },
		playerGui = pg,
		sharedRoot = sharedCopy,
		net = {
			invoke = function(name, kind, tier)
				calls += 1
				return invokeImpl(name, kind, tier)
			end,
			fire = function() end,
		},
		sfx = { play = function() end, register = function() return true end },
		peers = {},
		clock = function() return t end,
		noTween = true,
		noSchedule = true,
	}
	assert(M._bind(pg), "bind")
	UIState.set("locale", "ko")
	UIState.set("lowFx", false)
	UIState.set("modal", "Shop")
	M._renderTab(tabId, false)
end
local function head()
	return M._ui().coinAmount.Text
end
local function closeShop()
	UIState.set("modal", nil)
	M._onModalChanged(nil, "Shop")
end
local function reopenShop()
	UIState.set("modal", "Shop")
	M._onModalChanged("Shop", nil)
end
local function okReply(coins) -- 성공 응답(2단계)
	return { ok = true, code = "OK", tier = 2, coins = coins }
end
```

표의 '기본 속성'은 `base(<코인>)` = `{ Coins = <값>, BagTier = 1, PickaxeTier = 1, MaxZone = 1, TutorialStep = 4 }`이다(다르면 칸에 적었다). '가짜 invoke'는 `invokeImpl`이고 끝에 응답 표를 돌려준다. 성공 응답은 `okReply(<값>)` = `{ ok = true, code = "OK", tier = 2, coins = <값> }`이다.

| 번호 | 준비와 순서 | 고치기 전 | 고친 뒤 | 가르는 것 |
|---|---|---|---|---|
| E1 | `setup(base(35), "bag")`. 가짜 invoke: `attrs.Coins = 20` → `attrs.BagTier = 2` → `attrs.Coins = 30` 뒤 `okReply(20)`. `M._requestBuy("bag", 2)` | 반환 "ok", invoke 1번, 머리 "20" | 반환 "ok", invoke 1번, 머리 "30" | H-01 본 사례(속성이 응답보다 먼저) |
| E1b | E1과 같되 가짜 invoke는 `attrs.Coins = 20` → `attrs.Coins = 30`만 한다(BagTier 1 그대로) | 머리 "20" | 머리 "30" | 원값 비교만 따로 본다(단계 조건만 있으면 "20") |
| E1c | E1의 준비·구매 뒤 `M._cards()[3].spec.state`와 `M._ui().hintLine.Text`에 "50"이 있는지(plain find) → `M._renderTab("pickaxe", false)` → `M._cards()[2].spec.state` | "NextShort", 힌트에 "60"(50 없음), 곡괭이 2단계 "NextShort" | "NextShort", 힌트에 "50", 곡괭이 2단계 "Next" | 카드 상태와 HintLine 부족액(W4-77). 문구는 언어마다 달라 숫자로만 본다 |
| E1d | 시험 코드 4. `setup(base(35, { TutorialStep = 6 }), "bag")`(6단계는 목표 안내가 상점이 아니다), E1과 같은 구매 뒤 `M.open(nil)`(열린 채 부르면 `applyOpen`이 탭을 다시 고른다) → `M._cards()[2].spec` | price 15, state "Equipped"(가방 탭에 남음) | price 25, state "Next"(곡괭이 탭을 고름) | 열 때 탭 고르기(W4-77) |
| E2 | `setup(base(40, { BagTier = 2, TutorialStep = 5 }), "pickaxe")`. 가짜 invoke: `attrs.Coins = 15` → `attrs.PickaxeTier = 2` → `attrs.Coins = 40` 뒤 `okReply(15)`. `M._requestBuy("pickaxe", 2)` | 머리 "15" | 머리 "40" | 가격 = 보상(⑤), 속성이 먼저. 단계 조건이 있어야 통과 |
| E2b | E2의 준비, 가짜 invoke는 속성을 안 바꾸고 `okReply(15)` → 머리 → `attrs.PickaxeTier = 2`만 바꾼다(Coins 40 그대로) → `M._refresh()` → 머리 | "15" 뒤 "15" | "15" 뒤 "40" | 가격 = 보상, 응답이 먼저. 코인 변경 신호 없이 단계 속성으로 푼다 |
| E3 | 시험 코드 4(속성 Coins 80, 0.2초 걸리는 응답 65, 대기 중 닫기, 닫힌 사이 속성 65 → 80, 다시 열기) | 머리 "65" | 머리 "80" | 여는 갈래의 지우기(VFB-3). BagTier는 1로 두어 단계 조건이 아니라 이 한 줄을 본다 |
| E3b | 시험 코드 4(속성 Coins 35, 0.2초 뒤 속성 20 → BagTier 2 → 30, 응답 20, 대기 중 닫기, 다시 열기) | 머리 "20" | 머리 "30" | VFB-3의 실제 모양(속성이 먼저 오고 응답은 닫힌 뒤 처리됨) |
| E4 | `setup(base(35), "bag")`. 가짜 invoke는 속성을 안 바꾸고 `okReply(20)` → 머리 → `attrs.Coins = 30` → `M._refresh()` → 머리 | "20" 뒤 "30" | "20" 뒤 "30" | 회귀: 속성이 늦으면 응답 coins를 바로 보인다(덮어쓰기의 원래 목적, T17 (가) 5) |
| E4b | E4와 같되 응답 뒤 `attrs.BagTier = 2`만 바꾸고 `M._refresh()` | "20" 뒤 "20" | "20" 뒤 "35" | 바뀌는 동작의 기록(실패로 치지 않는다): 단계 속성이 코인보다 먼저 오면 코인 속성이 올 때까지 구매 전 코인이 보인다 |
| E5 | `setup(base(80), "bag")`. 가짜 invoke는 속성을 안 바꾸고 `okReply(65)` → 머리 → `closeShop()` → `attrs.Coins = 65` → `attrs.Coins = 80` → `reopenShop()` → 머리 | "65" 뒤 "80" | "65" 뒤 "80" | 회귀: 4a VT17-6 사례 그대로 |
| E6 | `setup(base(10), "bag")`. 가짜 invoke는 `{ ok = false, code = "NoCoins" }`. `M._requestBuy("bag", 2)` → `t = t + 0.6` → `M._requestBuy("bag", 2)` | 첫 반환 "NoCoins", 머리 "10", 둘째 뒤 invoke 2번 | 같다 | 회귀: 실패 응답과 구매 잠금 풀림(W4-24 구조 그대로) |
| E6b | 시험 코드 4(응답 뒤 0.3초의 구매, 0.6초의 구매, 대기 중 순수 판정) | `r1=ok r2=nil/gap c2=1 r3=ok calls=2 plan=nil/pending` | 같다 | 회귀·근거: 응답 뒤 0.5초 안 새 구매 0, 대기 중 구매 0(4a-C10. 9.9.2 N-06·N-25의 Edit 근거) |
| E7 | 시험 코드 4(속성이 안 오는 채 가방 2단계 → 0.6초 뒤 곡괭이 2단계 → 속성 65 → 40) | "65,40,65,40" | "65,40,65,40"(통합 절 초안대로면 "65,80,65,40") | 회귀: 앞 구매의 속성이 아직 안 온 채 연속 구매(W4-77, RB-12) |

파이썬 모형(`_finalcc_sim12.py`)으로 본 갈림: 단계 조건을 빼면 E2·E2b가, 여는 갈래 지우기를 빼면 E3이, 원값 비교를 빼면 E1b가, 통합 절 초안(`coinsBefore` 비교)이면 E7이 실패한다. 고치기 전 코드는 E1·E1b·E1c·E1d·E2·E2b·E3·E3b가 실패하고 E4·E4b(기록)·E5·E6·E6b·E7은 위 표의 '고치기 전' 값이다.

```lua
-- [시험 코드 4] C4-12 사례 가운데 글로만 쓰기 어려운 다섯(E1d·E3·E3b·E6b·E7). 시험 코드 1(UNIT = "CC1") + 시험 코드 2 뒤에 붙인다
case("E1d", function()
	setup(base(35, { TutorialStep = 6 }), "bag") -- 6단계(one_hit)는 목표 안내가 상점이 아니라 '살 수 있는 다음 단계가 있는 탭'이 고른다
	invokeImpl = function()
		attrs.Coins = 20
		attrs.BagTier = 2
		attrs.Coins = 30
		return okReply(20)
	end
	M._requestBuy("bag", 2)
	M.open(nil) -- 열린 채 부르면 applyOpen 이 탭을 다시 고른다(W4-77 '열 때 탭 고르기')
	local spec = M._cards()[2].spec
	return spec.price == 25 and spec.state == "Next", "price=" .. tostring(spec.price) .. " state=" .. tostring(spec.state)
end)
local function spawnBuy(tabId, tier) -- 양보하는 구매를 따로 돌리고 끝났는지 알려 준다
	local box = { done = false }
	task.spawn(function()
		M._requestBuy(tabId, tier)
		box.done = true
	end)
	return box
end
local function waitDone(box)
	local limit = math.min(os.clock() + 3, deadline)
	while not box.done and os.clock() < limit do
		task.wait()
	end
	return box.done
end
case("E3", function()
	setup(base(80), "bag")
	invokeImpl = function()
		task.wait(0.2)
		return okReply(65) -- 속성은 안 바꾼다
	end
	local box = spawnBuy("bag", 2)
	task.wait(0.05)
	closeShop()
	local done = waitDone(box)
	attrs.Coins = 65
	attrs.Coins = 80
	reopenShop()
	local h = head()
	return done and h == "80", "done=" .. tostring(done) .. " head=" .. h
end)
case("E3b", function()
	setup(base(35), "bag")
	invokeImpl = function()
		task.wait(0.2)
		attrs.Coins = 20
		attrs.BagTier = 2
		attrs.Coins = 30
		return okReply(20)
	end
	local box = spawnBuy("bag", 2)
	task.wait(0.05)
	closeShop()
	local done = waitDone(box)
	reopenShop() -- 속성은 더 바꾸지 않는다
	local h = head()
	return done and h == "30", "done=" .. tostring(done) .. " head=" .. h
end)
case("E6b", function()
	setup(base(80), "bag")
	invokeImpl = function(_, kind)
		return okReply(if kind == "Bag" then 65 else 40)
	end
	local r1 = M._requestBuy("bag", 2)
	t = t + 0.3 -- 응답 뒤 0.3초: 간격 안
	local r2, why2 = M._requestBuy("pickaxe", 2)
	local c2 = calls
	t = t + 0.3 -- 응답 뒤 0.6초: 간격 밖
	local r3 = M._requestBuy("pickaxe", 2)
	local p1, p2 = M._buyPlan("bag", 3, 2, true, 5, 0, 0.5) -- 대기 중이면 보내지 않는다(순수 판정)
	local pass = r1 == "ok" and r2 == nil and why2 == "gap" and c2 == 1 and r3 == "ok" and calls == 2 and p1 == nil and p2 == "pending"
	return pass, string.format("r1=%s r2=%s/%s c2=%d r3=%s calls=%d plan=%s/%s", tostring(r1), tostring(r2), tostring(why2), c2, tostring(r3), calls, tostring(p1), tostring(p2))
end)
case("E7", function()
	setup(base(80), "bag")
	invokeImpl = function(_, kind)
		return okReply(if kind == "Bag" then 65 else 40) -- 속성은 안 바꾼다(앞 구매의 속성이 아직 안 온 경우)
	end
	M._requestBuy("bag", 2)
	local h1 = head()
	t = t + 0.6
	M._requestBuy("pickaxe", 2)
	local h2 = head()
	attrs.Coins = 65
	M._refresh()
	local h3 = head()
	attrs.Coins = 40
	M._refresh()
	local h4 = head()
	local got = table.concat({ h1, h2, h3, h4 }, ",")
	return got == "65,40,65,40", got
end)
```

- **정적 대조**(시험 코드 6을 `UNIT = "CC1"`로 돌린다. Source를 plain find로 세고 글자는 돌려주지 않는다):

| 확인(시험 코드 6 출력의 칸) | 고치기 전 | 고친 뒤 |
|---|---|---|
| 'coinOverride = nil' 개수(선언 줄 포함, `nilOv`) | 4 | 5 |
| 'base = attrNumber(' 개수(`baseAttr`) | 1 | 0 |
| 'tierAttr' 개수(주석 포함, `tierAttr`) | 0 | 3 |
| 'coinsAttrBefore' 개수(`attrBefore`) | 0 | 4 |
| 'coinOverride = if attr == coinsAttrBefore then {' 개수(`cmpNew`) | 0 | 1 |
| 'coinOverride = if attr == coinsBefore then {' 개수(`cmpOld`, 통합 절 초안의 글자) | 0 | 0 |
| 'pcall(handleReply, tab, plannedTier, reply, coinsBefore, coinsAttrBefore)'(`pcallNew`) | 0 | 1 |
| 'local function handleReply(tab, tier, reply, coinsBefore, coinsAttrBefore)'(`headNew`) | 0 | 1 |
| 'theNet().invoke(' · 'pending = nil' · 'lastReplyAt = clock()'(`invoke`·`pendingNil`·`lastReply`) | 1 · 3 · 1 | 1 · 3 · 1 |
| 'FireServer'+'InvokeServer'(`net`), 'TX'(`tx`) | 0, 0 | 0, 0 |
| 'LockOverlay' · '"Lock"' · 'Lock.Position'(`lock`, D2 C4-16의 소스 대조가 보는 글자) | 1/0/0 | 1/0/0 |
| `_requestBuy` 본문('function Controller._requestBuy(tabId, tier)'부터 첫 '\treturn outcome\nend\n'까지)의 줄바꿈 수(`rbLines`) | 56 | 57 |
| 본문 안 순서: `pending = { …}` < `local coinsBefore = coinsNow()` < `local coinsAttrBefore = ` < 전송 줄 < `pending = nil` < `lastReplyAt = clock()` < `pcall(handleReply,`(`rbOrder`) | false(coinsAttrBefore 없음) | true |
| `git -C departments/dev diff c26526e` | 없음 | 위 일곱 자리뿐(+12 −5) |
| RT-57(ShopController 범위, 상태 파일로 고른 판) | FAIL 0, 목록 0 | FAIL 0, 목록 0 |

시험 코드 6의 기대 출력 한 줄: 고치기 전 `nilOv=4 baseAttr=1 tierAttr=0 attrBefore=0 cmpNew=0 cmpOld=0 pcallNew=0 headNew=0 invoke=1 pendingNil=3 lastReply=1 net=0 tx=0 lock=1/0/0 rbLines=56 rbOrder=false`, 고친 뒤 `nilOv=5 baseAttr=0 tierAttr=3 attrBefore=4 cmpNew=1 cmpOld=0 pcallNew=1 headNew=1 invoke=1 pendingNil=3 lastReply=1 net=0 tx=0 lock=1/0/0 rbLines=57 rbOrder=true`.

- **확인 Play로 넘길 것**(확인 Play 계획 `play-plan.md`의 묶음에 이미 들어 있다. 글이 다르면 이 절이 이긴다):
  - **P1 W4-77 검수(V2b 4번, 지연 0, PC, 막는 조건).** 새 Mock 프로필에서 QA `tutorialSet { stepIndex = 4 }` → QA `grantCoins { amount = 35 }`(보유 최고치 60 미만이라 4단계가 건너뛰어지지 않는다, W4-32). B로 연다(목표가 가방 탭을 먼저 연다). 구매 단추는 `user_mouse_input`의 instance_path `LocalPlayer.PlayerGui.Shop.Canvas.Panel.Face.CardScroller.Card_<단계>.Face.Action.BuyButton`, 탭은 `…Face.TabRail.Tab_Pickaxe`·`Tab_Bag`으로 누른다. 상점을 연 채 세 번 산다: ① 가방 탭 Card_2(천 가방 15, 보상 10) ② 곡괭이 탭 Card_2(돌 곡괭이 25, 보상 15. 구매 단추를 빠르게 4번 누른다 → P2) ③ 상점을 닫고 QA `tutorialSet { stepIndex = 7 }` → QA `grantCoins`로 80을 맞춘다(보유 최고치 160 미만) → 다시 열어 가방 탭 Card_3(가죽 가방 80, 보상 20). 누를 때마다 누른 뒤 1.5초와 3초에 Client에서 `PlayerGui.Shop.Canvas.Panel.Face.Header.CoinMini.Face.Amount.Text`, `LocalPlayer:GetAttribute("Coins")`, `PlayerGui.Hud.Canvas.StatusBlock.CoinPill.Face.Amount.Text`를 읽는다(HUD는 올라갈 때 최대 1.0초 동안 세어 올라간다). 기대: 두 시각 모두 세 값이 같다(30, 20, 20. T18 H의 머리 20·5·0이 사라진다).
    - **탭 바꾸기(W4-77)**: 구매마다 3초 읽기 뒤 상점을 연 채 `Tab_Pickaxe` ↔ `Tab_Bag`을 눌러 두 탭의 카드 상태와 HintLine을 읽는다. 기대: 모든 카드의 상태와 HintLine 부족액이 Coins 속성으로 계산한 값과 같다(①을 산 뒤 가방 탭 HintLine에 '50', 곡괭이 탭 Card_2는 Next. T18 확인 Play의 '60 코인 더 필요해요'가 다시 나오지 않는다).
    - **읽는 법**(Client `execute_luau`. 한글 글자 대신 ASCII 상태 이름과 숫자만 돌려준다): `CardScroller`의 `Card_<n>`마다 `Face.Action.BuyButton.Visible`이 true면 `BuyButton.Face.BackgroundColor3`가 `ReplicatedStorage.Shared.UI.Theme`의 `Colors.Green`이면 Next, 아니면 NextShort다. false면 `Face.Action.StatusPlate.Face.Label.Text`를 `ReplicatedStorage.Shared.Strings`의 `shop.state.equipped`·`shop.state.owned`·`shop.state.locked_order`·`shop.state.soon` 글자(그때 언어)와 견주어 Equipped·Owned·LockedOrder·Soon으로 바꾼다(존 잠김은 '그 밖'). HintLine은 `Face.HintLine.Text`에서 `%d+`로 숫자만 뽑는다. 기대 상태는 Coins·PickaxeTier·BagTier·MaxZone 속성과 Config 가격으로 `_cardState` 규칙(현재 + 1 단계가 가격 ≤ 코인이면 Next, 아니면 NextShort)대로 계산한다(모듈은 읽기만 한다).
    - **열 때 탭**: 상점을 닫았다 열 때 고른 탭(`TabRail.Tab_<탭>.Face.BackgroundColor3`가 Theme `Colors.Cream`인 탭)이 속성 기준 `_pickTab` 규칙(목표 안내 탭 → 살 수 있는 다음 단계가 있는 탭 → 마지막에 본 탭)과 같다. ③에서는 목표 7단계가 가방 탭을 연다.
  - **P2 회귀(V2b 5번, P1과 같은 Play).** 출력에 '[SMT][Shop] 구매 대기 표시 오류'·'응답 처리 오류'·'구매 뒤 표시 오류' 0줄. 구매 뒤 닫았다 다시 열면 머리 = 속성. ①의 3초 읽기 뒤 ② 전에 가방 탭 Card_3(30코인에서 가죽 가방, 모자란 카드)을 한 번 누른다: 전처럼 부족액(50) 토스트와 ui_deny, 서버 `ShopBuy` 1건(NoCoins), 신호 0. ②의 빠른 4번 누름: 서버 `Q("state").remote.handled.ShopBuy` +1(산 뒤 같은 카드는 '현재 + 1'이 아니라 다시 나가지 않는다). 끝에 `state.sec.totals`의 `BUY_ORDER`·`BUY_INVALID`·`HANDLER_ERROR` +0, `remote.dropped` +0.
  - **P3 VFB-3·닫힌 사이 응답(V3a 3번, 지연 0.25, 되는 만큼만, 막는 조건 아님. W4-107).** 지연은 PM이 정한 V3a 묶음의 지연 설정으로 Play를 끈 Edit에서 넣고 끝에 0으로 되돌려 읽는다(W4-63·W4-112). 새 Mock 프로필, QA `tutorialSet { stepIndex = 4 }` → `grantCoins { amount = 40 }` → 가방 탭 Card_2 구매 단추를 누른 직후 B로 닫고 1초 뒤 B로 다시 연다. 닫기 전에 '구매 완료!' 스탬프나 구매 토스트가 보였으면 닫기가 응답보다 늦은 것이니 '못 봄 — Edit E3·E3b로 갈음'으로 적는다. 기대: 머리 = 속성 = HUD. 같은 회차에서 상점을 연 채 곡괭이 탭 Card_2를 사서 1.5초·3초에 세 값 일치. 막는 조건은 Edit E3·E3b다.
  - **P4 가격 = 보상(V2b 7번, 선택, 지연 0).** 새 Mock 프로필에서 QA `tutorialSet { stepIndex = 4 }` → `grantCoins { amount = 40 }` → QA `setTier { kind = "Pickaxe", tier = 2 }` → QA `teleport { pos = { 30, 1, -50.1 } }` 뒤 3초 서 있다가(서버 teleport 뒤 2초 넘게, X-18·기준 대조 C4-R13) `ButtonR2`를 450ms 눌렀다 떼어 돌 하나를 한 방에 깬다 → `setTier { kind = "Pickaxe", tier = 1 }` → 상점: 천 가방(코인 40 → 35, 5단계) → 곡괭이 탭 돌 곡괭이(25를 내고 보상 15 + 10을 받아 35로 돌아온다). 기대: 머리 = 속성 = HUD = 35(고치기 전 코드면 속성이 응답보다 먼저 올 때 머리가 10에 남는다). 첫 Client 호출에서 `LocalPlayer`의 `Coins`·`PickaxeTier` 변경 신호 기록기를 `shared.__<묶음 id>…` 표에 걸어(Play 안의 기록기는 W4-101대로 된다) 한 처리의 코인 세 번 쓰기가 따로 오는지 하나로 오는지, 단계가 코인보다 먼저 오는 일이 있는지 적는다. 끝에 기록기를 끊는다.
  - **P5 보상 없는 구매와 연속 구매(V2b 8번, W4-77, 지연 0).** 새 Mock 프로필에서 QA `tutorialSet { stepIndex = 8 }` → `grantCoins { amount = 40 }` → 상점을 열고 가방 탭 천 가방(Card_2, 15)을 산다 → 그 응답(구매 토스트) 뒤 0.5초가 지난 직후(지연 0에서 첫 누름 뒤 약 0.6~0.7초) 곡괭이 탭 돌 곡괭이(Card_2, 25)를 산다. 응답 뒤 0.5초 안의 누름은 클라이언트가 보내지 않는다(`BUY_GAP_SECONDS`, 설계대로). 서버 `ShopBuy`가 1건뿐이면 0.2초 뒤 한 번 더 누른다. 8단계(deep_copper)는 구매로 끝나지 않고 `TutorialService.cascade`는 지금 단계부터 보므로 두 구매 모두 보상이 없어야 한다(코드로 읽었다. 보상이 들어오면 그 사실을 적는다). 기대: 둘째 구매 뒤 1.5초·3초에 머리 = 속성 = HUD = 0(첫 구매만의 값 25는 둘째를 누르기 전이라 Play로는 따로 읽지 않는다. 그 틈은 Edit E7이 본다), 서버 `ShopBuy` 2건, 신호 0. 상점을 닫았다 열 때 탭이 속성 기준이다.
  - **P6 응답 뒤 0.5초 안 새 ShopBuy 0(V2b 9번, K4-07, 9.9.2 N-06).** 창 포커스가 있으면 구매 단추를 응답 직후 0.5초 안에 다시 눌러 `handled.ShopBuy` 시각을 읽는다(구매당 1건). 포커스가 없으면 '못 봄 — Edit E6b 인용'으로 닫는다.
  - **정보보안 재현(V5b 6·7·8번, 정보보안팀, 적대 시험 Play. V-112는 레드팀이 더한 새 벡터라 PM이 V5b 앞에 알려 주는 8번 목록으로 들어간다)**: V-27·RT-27(동시 `ShopBuy`: 코인 1회분만 차감), V-107·RT-107에 `PickaxeTier`·`BagTier`를 더한 V-112·RT-112(로컬 속성 위조 뒤 정상 UI 구매와 직접 호출 한 번: 서버 `state.coins`·`pickaxeTier`·`bagTier` 불변, `ShopBuy` 처리 수 = 누른 수 + 1, 자동 재전송 0, 응답 coins를 서버로 되돌려 보낸 호출 0. 머리 코인이 위조 값을 보이는 것은 표시만이라 통과).
  - 같은 묶음에서 보지만 이 행의 판정이 아닌 것: K4-08 대기 중 다른 탭 단추 잠금(V3a 4번, W4-65), 구매 코인 팝이 순변화로 뜨는 것(VT18-04, W4-99: CEO가 보고 정한다), 넘김 단추가 첫 카드 글자를 가리는 것(VP-02, W4-108: CEO 눈 확인 목록).
- **지킬 것**:
  - 주 경로 '구매 성공 뒤 남은 코인을 바로 보임'(T17 (가) 5, UI 스펙 5.7.6): 속성이 먼저 와 있으면 속성(보상 포함)을, 늦게 오면 전처럼 응답 `coins`를 보인다. 지키는 확인: E1, E4, P1.
  - 구매 잠금과 전송: `_requestBuy`는 승인된 두 줄(지역 변수 한 줄, `pcall(handleReply, …)` 인자 하나)만 바뀐다. 나머지 줄과 순서는 글자 그대로다(정적 대조의 `rbLines` 56 → 57, `rbOrder` true, `invoke`·`pendingNil`·`lastReply` 그대로). 서버로 가는 `ShopBuy`의 종류·인자·횟수 그대로, 응답·덮어쓰기 값을 서버로 되돌려 보내는 길 0(C4-S01·S06). 구매 가능 판정은 `_buyPlan`과 서버 응답이 정한다(NextShort 카드도 전처럼 보내고 서버가 NoCoins로 답한다). 지키는 확인: E6, E6b, 정적 대조, P2.
  - 바뀌는 드문 경우(받아들인다): (1) 단계 속성이 코인 속성보다 먼저 오면 코인 속성이 올 때까지 구매 전 코인이 잠깐 보인다(E4b. 서버는 코인을 먼저 쓴다). (2) 구매 대기 중에 닫았다가 속성이 오기 전에 다시 열면 구매 전 코인이 잠깐 보이고 속성이 오면 맞춰진다. (3) 앞 구매의 덮어쓰기가 살아 있는 채(속성이 아직 안 온 채) 다음 구매를 하면 코인 속성이 보낼 때의 원값 그대로라 새 응답으로 새 덮어쓰기를 만든다(E7. 지금 코드와 같다). 그 뒤 앞 구매의 코인 속성만 먼저 오면 다음 속성이 올 때까지 앞 구매만 반영한 값이 잠깐 보인다(E7의 셋째 값. 지금 코드와 같다). NoCoins 부족액은 지금처럼 `coinsBefore`(덮어쓰기 값일 수 있다)로 계산한다.
  - `coinOverride`를 만드는 곳은 `handleReply` 한 곳뿐이다. 앞으로 다른 곳에서 만들면 네 칸(`value`, `base`, `tierAttr`, `tier`)을 다 넣는다(선언 주석에 적었다).
  - `ShopController.Init`의 `register("ui_buy", …)` 호출은 그대로다(CA1이 Sfx.register에 더하는 선택 칸 `fallback`을 쓰지 않는다. 칸이 없으면 지금과 같다).
- **정보보안 조건**: 판정은 기준 대조 R.1·레드팀 4장 모두 go-with-conditions(표시만)다. 붙는 조건: C4-S01(`ShopBuy`는 누른 시점의 (kind, tier) 한 번, 응답·시간 초과 전 재전송 0), C4-S04·C4-S06(덮어쓰기는 표시만, `_buyPlan`·서버 응답이 판정, 전송 줄·4a-C10·W4-24 읽는 법 그대로, 되돌려 보내는 길 0), 4a-C10(구매 잠금), C4-S02(새 이름은 이 절 목록뿐), C4-S10(RT-57), C4-S13(Edit만), 레드팀 C4-R05(`_requestBuy` diff는 승인된 두 줄뿐, invoke 줄·`pending`·`lastReplyAt` 순서 글자 그대로, V-112를 V5에서). 덮어쓰기를 버리는 판정이 새로 읽는 `PickaxeTier`·`BagTier`는 로컬로 바꿔도 자기 화면만 바뀐다(레드팀 2.2). 조건 원문은 정보보안 검토 파일 4.1절·R.1·R.7, 레드팀 2.2·6장.

#### C4-13 설정 메아리가 1초 넘게 늦으면 다시 누른 값이 버려지는 것 (단위 CC2. 근거: W4-27 ②, W4-66 ②, VFB-2, W4-107)

- **원인**: 통합 절 파일 242~248줄 ①~⑤ 그대로다. 줄이면: 큐의 `sent[key]`는 '마지막으로 보낸 값'인데 4a(VT17-1)가 `onAttribute`에 넣은 `queue:baseline`이 조건 없이 돌아 내가 보낸 값의 늦은 메아리에도 `sent`를 되감는다. 같은 키를 A → B로 보낸 뒤 A의 메아리가 B를 보낸 뒤에 오고 그 사이 다시 A를 누르면 `poll`이 'A는 이미 보냈다'로 버린다(메아리가 1초 넘게 늦을 때만). `userChange`의 `awaiting[key] = nil`도 같이 고쳐야 한다(한쪽만 고치면 E1이 그대로 실패한다). 늦은 옛 메아리에 표시와 UIState 네 값(`lowFx`·`guideOn`·`userScale`·`locale`)이 옛 값으로 잠깐 튀는 것도 같은 뿌리다.
- **자리**: SettingsController의 `userChange`(464~479줄)와 `onAttribute`(489~503줄). `_newQueue`·`flush`(else 가지의 4a 주석 포함)·`scheduleFlush`·`requestSet`·`_initValues`·`Start`·상수·공개 함수는 바꾸지 않는다.
- **바꿀 내용**: 통합 절 파일 250줄과 252~292줄의 조각 그대로다(코드 줄은 행 계획 그대로이고, 통합 절이 주석 끝말만 고쳤다). ① `userChange`에서 `awaiting[key] = nil` 한 줄을 지우고 머리 주석 한 줄을 더한다. ② `onAttribute`에서 `queue:baseline`과 `awaiting[key] = nil`을 `if awaiting[key] == nil or awaiting[key] == value then ... end` 안으로 옮긴다. inRange 검사(맨 앞), `server[key] = value`, `applyDerived()`, `renderRow(key)`는 그대로다. 표시 규칙은 W4-107 (가)로 정해졌다: 더 새 값이 가는 중이면 늦은 옛 메아리로는 되돌리지 않고, 보낸 값의 메아리가 오면 맞춘다. 아래 세 블록은 그 조각을 multi_edit에 쓰는 '앞 → 뒤' 모양으로 옮긴 것이고, 넣은 결과는 통합 절 조각과 글자까지 같다(C4-13만 넣은 서명 20810·680·a8f0fac1이 통합 절 값과 같다).

**CC2-① userChange 머리 주석**
앞:
```lua
-- 사용자가 값을 바꿨다: 바로 표시와 UIState 에 반영하고 큐에 넣는다.
local function userChange(key, value)
```
뒤:
```lua
-- 사용자가 값을 바꿨다: 바로 표시와 UIState 에 반영하고 큐에 넣는다.
--   awaiting 은 여기서 지우지 않는다(앞서 보낸 값의 메아리를 아직 기다리는 중일 수 있다. 같은 값의 메아리가 오면 onAttribute 가 지운다, VFB-2).
local function userChange(key, value)
```

**CC2-② userChange의 awaiting 지우기 한 줄을 뺀다**
앞:
```lua
	if not ok then
		return false
	end
	awaiting[key] = nil
	applyDerived()
```
뒤:
```lua
	if not ok then
		return false
	end
	applyDerived()
```

**CC2-③ onAttribute(baseline 줄의 주석은 글자 그대로)**
앞:
```lua
	server[key] = value
	if queue ~= nil then
		queue:baseline(key, value) -- 서버가 알려 준 값을 '이미 보낸 값'으로 맞춘다(전송은 예약하지 않는다. Init 뒤 늦게 온 속성이 처음 값을 옛 기본값으로 남기지 않게, VT17-1)
	end
	awaiting[key] = nil
	applyDerived()
	renderRow(key)
end
Controller._onAttribute = onAttribute
```
뒤:
```lua
	server[key] = value
	-- 보낸 값이 없거나(awaiting 이 nil) 보낸 값이 돌아왔을 때만 맞춘다. 다른 값이면 앞서 보낸 값의 늦은 메아리이고 더 새 값이
	-- 아직 가는 중이다: sent 와 awaiting 을 그대로 두어 다시 누른 값이 버려지거나 표시가 옛 값으로 튀지 않게 한다(VFB-2)
	if awaiting[key] == nil or awaiting[key] == value then
		awaiting[key] = nil
		if queue ~= nil then
			queue:baseline(key, value) -- 서버가 알려 준 값을 '이미 보낸 값'으로 맞춘다(전송은 예약하지 않는다. Init 뒤 늦게 온 속성이 처음 값을 옛 기본값으로 남기지 않게, VT17-1)
		end
	end
	applyDerived()
	renderRow(key)
end
Controller._onAttribute = onAttribute
```

- **Edit 확인 사례**: 시험 코드 1(`UNIT = "CC2"`, `TARGET = "SettingsController"`) + 시험 코드 3 + **통합 절 파일 sec10-CC.md 의 C4-13 사례 표(328~339줄) 그대로**(E1·E2·E3·E4·E4b·E5·E6·E7·E9·E10을 표의 순서와 기대값대로 `case(...)`로 쓴다) + `return finish()`. `_bind`는 부르지 않는다(`rows`가 비어 `renderRow`는 그냥 돌아온다). 시각은 due와 0.05초 넘게 떨어뜨렸다(부동소수점 경계를 피한다). 기대: E1·E2·E3·E7은 고치기 전 실패·고친 뒤 통과, E4·E4b·E5·E6·E9·E10은 전후가 같다(E10은 남는 한계의 기록이라 실패로 치지 않는다). 통합 절의 'SettingsController 사례 준비' 블록(296~326줄)은 지역 변수 `shared`를 쓰므로 그대로 쓰지 않고 아래 시험 코드 3을 쓴다.

```lua
-- [시험 코드 3] SettingsController 사례 준비(시험 코드 1 에서 UNIT = "CC2", TARGET = "SettingsController")
local Names = req(sharedCopy.Names)
local attrs, fired, now = {}, {}, 0
M._deps = {
	player = { GetAttribute = function(_, n) return attrs[n] end },
	sharedRoot = sharedCopy,
	net = { fire = function(name, k, v) table.insert(fired, name .. ":" .. tostring(k) .. ":" .. tostring(v)) end },
	sfx = { play = function() end },
	clock = function() return now end,
	noTween = true,
	noSchedule = true,
}
local function attrOf(k)
	return Names.Attr.SettingPrefix .. Names.Setting[k]
end
local function reset(init) -- init = { LowFx = 1, ... } 처음 받은 속성. reset({}) 은 속성 없음(기본값)
	table.clear(attrs)
	table.clear(fired)
	now = 0
	for k, v in pairs(init) do
		attrs[attrOf(k)] = v
	end
	M._initValues()
end
local function echo(k, v) -- 서버 속성이 v 로 바뀌었다(메아리)
	attrs[attrOf(k)] = v
	M._onAttribute(k)
end
-- 표의 'tX' 는 now = X 다. 표시는 M._shown(k), UIState 는 사본 UIState.get(...) 으로 읽는다. 보낸 것은 fired 에 쌓인다
```

- **정적 대조**: 시험 코드 6을 `UNIT = "CC2"`로 돌린다(C4-11b의 줄도 같은 출력에 나온다).

| 확인(시험 코드 6 출력의 칸) | 고치기 전 | 고친 뒤(C4-13과 C4-11b) |
|---|---|---|
| 파일 전체 'awaiting[key] = nil'(`awaitNil`) | 2 | 1(`onAttribute` 안) |
| 파일 전체 'awaiting[key] = value'(`awaitVal`) · 'table.clear(awaiting)'(`awaitClear`) | 1 · 1 | 1 · 1 |
| `userChange` 본문의 'awaiting[key] = nil'(`ucNil`) | 1 | 0 |
| `onAttribute` 본문의 'scheduleFlush'·'fire('(`oaSched`·`oaFire`) | 0 · 0 | 0 · 0 |
| `onAttribute` 본문에서 inRange 검사가 'queue:baseline('보다 앞(`oaOrder`) | true | true |
| 파일 전체 'theNet().fire('(`fire`), 'FireServer'+'InvokeServer'(`net`), 'TX'(`tx`) | 1, 0, 0 | 1, 0, 0 |
| C4-11b: 'jobId ~= ""'(`old`) · 'string.find(jobId, "[1-9a-fA-F]") ~= nil'(`new`) · '[^0%-]'(`other`) | 1 · 0 · 0 | 0 · 1 · 0 |
| C4-11b: 'local function versionArgs()'(`def`) · 'fillLabels(gui, { ["settings.version"] = versionArgs() })'(`call`) · 'IsStudio'+'isStudio'(`studio`) | 1 · 1 · 0 | 1 · 1 · 0 |
| `git -C departments/dev diff c26526e` | 없음 | `userChange`·`onAttribute`와 그 주석, `versionArgs`의 판정 한 줄과 주석 한 줄뿐(+11 −6) |
| RT-57(SettingsController 범위, 상태 파일로 고른 판) | FAIL 0, 목록 0 | FAIL 0, 목록 0 |

시험 코드 6의 기대 출력 한 줄: 고치기 전 `awaitNil=2 awaitVal=1 awaitClear=1 ucNil=1 oaSched=0 oaFire=0 oaOrder=true fire=1 net=0 tx=0 old=1 new=0 other=0 def=1 call=1 studio=0`, 고친 뒤 `awaitNil=1 awaitVal=1 awaitClear=1 ucNil=0 oaSched=0 oaFire=0 oaOrder=true fire=1 net=0 tx=0 old=0 new=1 other=0 def=1 call=1 studio=0`(C4-13만 넣은 중간 상태면 `old=1 new=0`). 세 갈래 쓰기('awaiting[key] = nil' 1, 'awaiting[key] = value' 1, 'table.clear(awaiting)' 1) 밖에서 `awaiting`을 쓰지 않아야 '`awaiting`에 값이 있으면 그 값 = `sent`'가 지켜진다.

- **확인 Play로 넘길 것**:
  - **P1 회귀(V2c 14번, 지연 0, PC).** 통합 절 파일 359줄의 P1 그대로다(T18 H의 K5-09·G-13과 같은 기대값): 설정을 열고(`LocalPlayer.PlayerGui.Hud.Canvas.SideMenu.SettingsButton`) 앞뒤로 서버 `Q("state").remote.handled.SettingsSet`, `remote.dropped`, `state.sec.totals`를 읽는다. 줄 모양은 토글 `Settings.Canvas.Panel.Face.Rows.Row_<키>.Face.Toggle.Face.Knob.Position.X.Scale`(1 켬, 0 끔. 0.12초 트윈이라 0.2초 뒤)과 분할 칸 `Row_<키>.Face.Seg.Opt_<값>.Face.BackgroundTransparency`(고른 칸만 0), 속성은 `LocalPlayer:GetAttribute("Setting_<키>")`다(Client `execute_luau`는 다른 VM이라 `UIState`를 require해 읽지 않는다). 입력 ①~⑦과 기대(입력 1건당 +1, 언어 연타 +1, 토글 3번 +1, 토글 4번 +0, 접속·창 열고 닫기 +0, 줄이 메아리 뒤 옛 값으로 돌아가지 않음, 속성은 약 1.05초 뒤 마지막 값, `REMOTE_BADARGS`·`REMOTE_RATELIMITED`·dropped +0, '[SMT][Settings] 전송 오류' 0줄)는 그 줄 그대로다. UI 크기를 바꿀 때 배율 18개가 따라오는지는 C4-10 몫이다(이 행의 판정에 넣지 않는다).
  - **P2 지연 회귀(V3a 3번, 지연 0.25, 정직한 15분과 다른 Play, 막는 조건 아님).** 이펙트 줄이기 줄을 1.2초 간격으로 세 번(끔 → 켬 → 끔). 기대: `SettingsSet` +3, 마지막 `Setting_LowFx` = 셋째 값, 줄이 중간에 옛 값으로 튀지 않는다. 왕복이 약 0.55초라 VFB-2는 생기지 않는다(지연에서 회귀가 없는지만 본다).
  - **P3 VFB-2를 Play로 다시 만들기: 하지 않는다**(W4-107 (가). 지연 약 0.6초는 넣지 않는다). 보고에는 '못 봄 — Edit E1·E7로 갈음'으로 적는다.
  - **정보보안 재현(V5b 7·4번, 정보보안팀)**: V-107·RT-107(Client에서 `Setting_LowFx`를 로컬로 바꾼 뒤 정상 `SettingsSet`: 서버 `state` 불변, 판정은 서버 값), V-05·RT-05(`SettingsSet` 몰아 보내기: 버킷이 그대로 잡는다. 값은 정보보안 검토 파일 R.6.3). `play-plan.md` V5b 4번은 V-05·RT-05를 `MineStart`로만 적었지만 기준 대조 R.6.1의 9번은 `MineStart`·`Sell`·`SettingsSet` 셋으로 돌리게 했다. 이 절은 `SettingsSet`도 넣는 쪽으로 쓴다(PM이 V5b 앞에 알려 준다).
  - 같은 묶음에서 보지만 이 행의 판정이 아닌 것: 효과음 끄기가 약 1초 안에 먹는지(9.9.2 N-08, V2c 16번), 재접속 뒤 설정 줄 표시(N-09, V2c 18번), 이펙트 줄이기의 맥동·흔들기와 영어 칩(K7-08·K5-10, V2c 15번).
- **지킬 것**: 통합 절 파일 363~369줄 그대로다. 줄이면: 접속과 늦은 첫 값(VT17-1)은 `awaiting`이 비어 있어 전과 같이 baseline한다(E4, E6, P1의 '접속 때 +0'). 큐·`flush`·`scheduleFlush`·`requestSet`·전송 줄을 바꾸지 않아 디바운스·간격·로컬 버킷이 그대로이고, 달라지는 것은 VFB-2 경우에 버려지던 입력 1건이 보내지는 것뿐이다(C4-S01이 '늘어난 것으로 치지 않는다'로 정했다. E1 정확히 3건, E4 1건, E4b·E6 0건). `onAttribute`는 전송을 예약하지 않고 inRange 검사가 baseline 앞이다(4a-C11·C4-S07, 정적 대조). 표시 규칙(W4-107 (가)): 더 새 값이 가는 중일 때 온 늦은 옛 메아리로는 줄·UIState를 되돌리지 않고, 그 값의 메아리가 오면 서버 값에 맞춘다(E2, E5, E9). 남는 한계 1(같은 키 전송 셋이 함께 가는 중이면 입력 하나가 버려질 수 있다. 고치기 전과 같거나 적다, E10)과 남는 한계 2(서버가 전송을 버리면 표시가 버려진 값에 남는다. 정직한 입력에서는 T18에서 0이었다)는 받아들인다. `Client.Core.Sfx`(`Setting_Sfx`), `Shared.UI.TouchLayout`(`Setting_ButtonScale`), 언어 인자 없이 부른 `Strings.get`(`Setting_Language`)이 속성을 직접 읽어 메아리가 늦으면 옛 값을 잠깐 따르는 것은 지금과 같다(VFB-2와 다른 일).
- **정보보안 조건**: 판정은 기준 대조 R.1·레드팀 4장 모두 go-with-conditions(전송 고리 0 유지)다. 붙는 조건: C4-S01(`SettingsSet`은 입력 한 번에 최대 한 번, 큐 간격·토큰·디바운스 그대로. 살아나는 정당한 입력 1건은 늘어난 것이 아니다), C4-S07(`onAttribute`는 baseline만 하고 전송을 예약하지 않는다, inRange가 baseline 앞, 정수·범위 검사 그대로), 4a-C11, E6(속성만으로는 0건), C4-S10, C4-S13. 서버 검증(`settingKey`, 정수, 키별 범위)과 `SettingsSet` 버킷은 서버가 지킨다(레드팀 2.3).

#### C4-11b 설정 꼬리의 버전 글자도 'studio'로 (단위 CC2. C4-11의 짝 줄. 근거: W4-41, W4-73, W4-106, W4-107, W4-66 ⑦, 결함 E-01, K1-09)

- **원인**(코드에서 확인했다): `SettingsController`의 지역 함수 `versionArgs`(358~367줄)는 `okJob and type(jobId) == "string" and jobId ~= ""`이면 JobId 앞 6자, 아니면 'studio'를 쓴다. Studio Play의 Client JobId는 0과 하이픈뿐인 36자 GUID라 앞 6자 '000000'이 그대로 나와 설정 꼬리가 '빌드 0 · 서버 000000'이 된다(T18 E-01. 묶음 H·IA도 설정 꼬리에서 같은 값을 봤다). 로딩 화면 글자는 `LoadingController._versionParts`가 따로 만들고 C4-11(CB4)은 그쪽만 고친다. W4-41과 9.4 K1-09의 '로딩 화면과 설정 화면 둘 다 studio'를 채우려면 이 한 줄이 필요하다(W4-73). 설정 꼬리는 T17 (가) 20과 웨이브 3 결정 2.3의 4('그 화면을 가진 쪽이 채운다')에 따라 SettingsController 몫이다.
- **자리**: SettingsController의 `versionArgs` 안 `local id =` 한 줄과 그 위 주석 한 줄. `refillAll`, `fillLabels`, `VERSION_ID_LENGTH`, 다른 줄은 바꾸지 않는다. C4-13과 같은 파일·같은 multi_edit이고 함수가 달라 겹치지 않는다.
- **바꿀 내용**(앞 → 뒤): 판정 `jobId ~= ""`를 `string.find(jobId, "[1-9a-fA-F]") ~= nil`로 바꾼다. JobId 전체에 0이 아닌 16진 글자가 하나라도 있으면 진짜 id라 앞 6자를 쓰고, 하나도 없으면(빈 문자열 포함) 'studio'다. LoadingController 쪽 C4-11과 글자까지 같은 식이다(W4-106의 CB-Q3. 통합 절의 `[^0%-]`는 쓰지 않는다). 0인지는 앞 6자가 아니라 JobId 전체로 본다('000000'으로 시작하는 진짜 GUID는 그대로 앞 6자). `RunService:IsStudio()`를 읽지 않는다.

**CC2-④ versionArgs의 판정 줄(위에 주석 한 줄을 더한다)**
앞:
```lua
	local id = if okJob and type(jobId) == "string" and jobId ~= "" then string.sub(jobId, 1, VERSION_ID_LENGTH) else "studio"
```
뒤:
```lua
	-- JobId 에 0 이 아닌 16진 글자가 없으면(빈 문자열 포함, Studio Play 의 Client) 'studio'. 로딩 화면(LoadingController._versionParts)과 같은 판정이다(W4-41·W4-73)
	local id = if okJob and type(jobId) == "string" and string.find(jobId, "[1-9a-fA-F]") ~= nil then string.sub(jobId, 1, VERSION_ID_LENGTH) else "studio"
```

- **Edit 확인 사례**: `versionArgs`는 지역 함수이고 `game.JobId`를 직접 읽어(Edit에서는 빈 문자열) 모듈로는 0 GUID를 넣을 수 없다. 그래서 두 가지로 본다. 1) 소스 대조: 시험 코드 6(`UNIT = "CC2"`)의 `old`·`new`·`other`·`def`·`call`·`studio` 칸(위 C4-13 정적 대조 표. 고치기 전 `old=1 new=0`이 '고치기 전 실패'다). 2) 식 시험(시험 코드 5): 새 식을 글자 그대로 옮긴 지역 함수에 일곱 입력을 넣는다. 0이 이어진 GUID 글자와 8자리 이상 숫자를 쓰지 않고 `string.rep`으로 만든다(W4-73·W4-107, 기준 대조 C4-R14). 기대 출력(고치기 전·뒤 같다. 식 자체를 시험한다): `V1|true|studio,old=000000;V2|true|studio,old=studio;V3|true|studio,old=studio;V4|true|3f2a9c,old=3f2a9c;V5|true|000000,old=000000;V6|true|000000,old=000000;V7|true|000000,old=000000` 뒤에 `lc|true|same=7/7`(CB4가 C4-11을 넣은 뒤) 또는 `lc|skip|CB4 not yet`(아직이면. 실패가 아니다, X-14). `lc|false`면 두 화면의 판정이 다르다는 뜻이니 PM에게 묻는다. `lc|skip|require …`는 X-15대로 1~2분 뒤 다시 돌린다. V5·V7이 'studio'로 나오면 앞 6자로 판정했거나 대문자를 빠뜨린 실수다.

```lua
-- [시험 코드 5] C4-11b 식 시험과 로딩 화면 판정과의 대조(UNIT = "CC2", 검수는 "VCC2". 시험 코드 1 없이 혼자 돈다)
local SS = game:GetService("ServerStorage")
local CTRL = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers
local UNIT = "CC2"
local ROOT = "__SelfCheck_" .. UNIT
local ZERO = string.rep("0", 8) .. "-" .. string.rep("0", 4) .. "-" .. string.rep("0", 4) .. "-" .. string.rep("0", 4) .. "-" .. string.rep("0", 12)
local LAST1 = string.sub(ZERO, 1, 35) .. "1"
local function ccId(jobId) -- 고친 뒤 versionArgs 의 판정 줄을 글자 그대로 옮겼다(VERSION_ID_LENGTH = 6)
	local okJob = true
	return if okJob and type(jobId) == "string" and string.find(jobId, "[1-9a-fA-F]") ~= nil then string.sub(jobId, 1, 6) else "studio"
end
local function oldId(jobId) -- 고치기 전 판정(기록용)
	local okJob = true
	return if okJob and type(jobId) == "string" and jobId ~= "" then string.sub(jobId, 1, 6) else "studio"
end
local cases = { -- { 이름, jobId, 기대 id }
	{ "V1", ZERO, "studio" }, -- Studio Play 의 Client(0 으로만 된 GUID). 옛 판정이면 '000000'
	{ "V2", "", "studio" }, -- Studio 의 Server
	{ "V3", nil, "studio" },
	{ "V4", "3f2a9c1e-7b4d-4e8a-9c3b-1d2e3f4a5b6c", "3f2a9c" }, -- 라이브 주 경로
	{ "V5", "000000ab-1234-4abc-8def-01a3b5c7d9ef", "000000" }, -- '000000'으로 시작하는 라이브 GUID
	{ "V6", LAST1, "000000" }, -- 끝 한 글자만 0 이 아님
	{ "V7", "000000AB-1234-4ABC-8DEF-01A3B5C7D9EF", "000000" }, -- 대문자 16진
}
local out = {}
for _, c in ipairs(cases) do
	local got = ccId(c[2])
	out[#out + 1] = c[1] .. "|" .. tostring(got == c[3]) .. "|" .. got .. ",old=" .. oldId(c[2])
end
-- 로딩 화면 판정과의 대조: CB4 가 C4-11 을 넣은 뒤에만(Source 에 글자 "[1-9a-fA-F]" 가 있을 때만) 한다. 아니면 '대조 못 함'(실패 아님, X-14)
local lc = CTRL:FindFirstChild("LoadingController")
if lc ~= nil and string.find(lc.Source, '"[1-9a-fA-F]"', 1, true) ~= nil then
	local prev = SS:FindFirstChild(ROOT)
	if prev ~= nil then
		prev:Destroy()
	end
	local root = Instance.new("Folder")
	root.Name = ROOT
	root.Parent = SS
	local copy = lc:Clone()
	copy.Parent = root
	local done, L = false, nil
	task.spawn(function()
		local ok, r = pcall(require, copy)
		if ok then
			L = r
		end
		done = true
	end)
	local limit = os.clock() + 5
	while not done and os.clock() < limit do
		task.wait()
	end
	if type(L) == "table" and type(L._versionParts) == "function" then
		local same = 0
		for _, c in ipairs(cases) do
			local okCall, _, id = pcall(L._versionParts, 0, c[2])
			if okCall and id == ccId(c[2]) then
				same += 1
			end
		end
		out[#out + 1] = "lc|" .. tostring(same == #cases) .. "|same=" .. same .. "/" .. #cases
	else
		out[#out + 1] = "lc|skip|require " .. (if done then "failed" else "timeout")
	end
	root:Destroy()
else
	out[#out + 1] = "lc|skip|CB4 not yet"
end
return (string.gsub(table.concat(out, ";"), "[\128-\255]+", "?"))
```

- **확인 Play로 넘길 것**(V2c 4·5·6번 = CB 절 C4-11의 P1·P3·P2, 부팅 지연 Play, PC, 지연 0): 먼저 Client에서 `#game.JobId == 36`이고 `string.find(game.JobId, "[1-9a-fA-F]") == nil`인지 적는다(아니면 시험 조건이 T18과 다르다고 적고 판정하지 않는다). `PlayerGui.Settings.Canvas.Panel.Face.Footer.VersionLabel.Text`를 utf8.codes 코드포인트(16진) 줄로 읽는다. 기대: 한국어 `be4c b4dc 20 30 20 b7 20 c11c bc84 20 73 74 75 64 69 6f`('빌드 0 · 서버 studio'), 언어를 English로 바꾼 뒤 `42 75 69 6c 64 20 30 20 b7 20 53 65 72 76 65 72 20 73 74 75 64 69 6f`('Build 0 · Server studio'). 두 언어 모두 `PlayerGui.Loading.Canvas.Backdrop.VersionLabel.Text`와 글자까지 같다. 다르면 C4-11b의 실패로 적는다(CC2). 끝에 언어를 처음 값(Opt_0)으로 되돌린다. 게시본(T18M 또는 게시 전 점검, CEO 눈)에서는 두 화면 모두 '서버' 뒤가 'studio'도 '000000'도 아닌 16진 6자이고 서로 같다(Studio Play로는 만들 수 없다).
- **지킬 것**: 진짜 JobId는 전처럼 앞 6자를 보인다(식 시험 V4~V7). 반환 모양(`{ ver, id }`)과 `refillAll`이 꼬리를 채우는 길, 언어 전환 때 다시 채우는 길은 그대로다. 서버 호출 0, 새 이름 0, 표시만이다(C4-S04).
- **정보보안 조건**: 판정은 기준 대조 R.1 go-with-conditions, 레드팀 4장 go다. 붙는 조건: C4-S04(표시만. `JobId`·`PlaceVersion`은 원래 클라이언트가 읽는 값이고 앞 6자만 보인다. 더 많은 서버 정보를 싣지 않는다. `IsStudio` 읽기 0), 기준 대조 C4-R14(판정식은 C4-11과 글자까지 같은 `string.find(jobId, "[1-9a-fA-F]") ~= nil`, 시험 입력은 0 덩어리 GUID를 `string.rep`으로 만들고 10자리 숫자 글자 0. 기준 대조 SR-10을 닫는다), C4-S10.

#### 시험 코드 6 (CC1·CC2 정적 대조, 읽기만)

```lua
-- [시험 코드 6] 정적 대조(읽기만. Source 글자를 돌려주지 않고 개수와 참·거짓만 돌려준다).
-- UNIT 이 CC1(검수 VCC1)이면 ShopController, CC2(검수 VCC2)면 SettingsController 를 본다
local CTRL = game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers
local UNIT = "CC1"
local deadline = os.clock() + 5
local function count(s, needle) -- 글자 그대로 센다(패턴 아님)
	local c = 0
	local _, b = string.find(s, needle, 1, true)
	while b ~= nil do
		if os.clock() > deadline then
			error("watchdog: count")
		end
		c += 1
		_, b = string.find(s, needle, b + 1, true)
	end
	return c
end
local function slice(s, a, z) -- a 부터 그 뒤 첫 z 까지(글자 그대로). 없으면 빈 문자열
	local i = string.find(s, a, 1, true)
	if i == nil then
		return ""
	end
	local _, j = string.find(s, z, i, true)
	return if j ~= nil then string.sub(s, i, j) else ""
end
local function before(s, a, z) -- s 안에서 a 가 z 보다 앞에 있나
	local i, j = string.find(s, a, 1, true), string.find(s, z, 1, true)
	return i ~= nil and j ~= nil and i < j
end
if string.sub(UNIT, -3) == "CC1" then
	local s = CTRL.ShopController.Source
	local rb = slice(s, "function Controller._requestBuy(tabId, tier)", "\treturn outcome\nend\n")
	local order = { "pending = { tab = tabId, tier = plannedTier }", "local coinsBefore = coinsNow()", "local coinsAttrBefore = ", 'return theNet().invoke("ShopBuy", kind, plannedTier)', "pending = nil", "lastReplyAt = clock()", "pcall(handleReply," }
	local last, inOrder = 0, true
	for _, o in ipairs(order) do
		local p = string.find(rb, o, 1, true)
		if p == nil or p < last then
			inOrder = false
			break
		end
		last = p
	end
	return string.format(
		"nilOv=%d baseAttr=%d tierAttr=%d attrBefore=%d cmpNew=%d cmpOld=%d pcallNew=%d headNew=%d invoke=%d pendingNil=%d lastReply=%d net=%d tx=%d lock=%d/%d/%d rbLines=%d rbOrder=%s",
		count(s, "coinOverride = nil"), count(s, "base = attrNumber("), count(s, "tierAttr"), count(s, "coinsAttrBefore"),
		count(s, "coinOverride = if attr == coinsAttrBefore then {"), count(s, "coinOverride = if attr == coinsBefore then {"),
		count(s, "pcall(handleReply, tab, plannedTier, reply, coinsBefore, coinsAttrBefore)"),
		count(s, "local function handleReply(tab, tier, reply, coinsBefore, coinsAttrBefore)"),
		count(s, "theNet().invoke("), count(s, "pending = nil"), count(s, "lastReplyAt = clock()"),
		count(s, "FireServer") + count(s, "InvokeServer"), count(s, "TX"),
		count(s, "LockOverlay"), count(s, '"Lock"'), count(s, "Lock.Position"),
		select(2, string.gsub(rb, "\n", "")), tostring(inOrder)
	)
end
local s = CTRL.SettingsController.Source
local uc = slice(s, "local function userChange(key, value)", "Controller._userChange = userChange")
local oa = slice(s, "local function onAttribute(key)", "Controller._onAttribute = onAttribute")
return string.format(
	"awaitNil=%d awaitVal=%d awaitClear=%d ucNil=%d oaSched=%d oaFire=%d oaOrder=%s fire=%d net=%d tx=%d old=%d new=%d other=%d def=%d call=%d studio=%d",
	count(s, "awaiting[key] = nil"), count(s, "awaiting[key] = value"), count(s, "table.clear(awaiting)"),
	count(uc, "awaiting[key] = nil"), count(oa, "scheduleFlush"), count(oa, "fire("),
	tostring(before(oa, "if not inRange(key, value) then", "queue:baseline(")),
	count(s, "theNet().fire("), count(s, "FireServer") + count(s, "InvokeServer"), count(s, "TX"),
	count(s, 'jobId ~= ""'), count(s, 'string.find(jobId, "[1-9a-fA-F]") ~= nil'), count(s, "[^0%-]"),
	count(s, "local function versionArgs()"), count(s, 'fillLabels(gui, { ["settings.version"] = versionArgs() })'),
	count(s, "IsStudio") + count(s, "isStudio")
)
```

#### 4c 정보보안 조건 (CC 공통)

- 판정: no-go 행 없음. C4-12·C4-13은 go-with-conditions, C4-11b는 기준 대조 go-with-conditions·레드팀 go다(기준 대조 R.1, 레드팀 4장).
- 공통 조건(정보보안 검토 파일 4.1절): C4-S01(호출이 늘지 않는다), C4-S02(새 길 0. 예외는 이 절 '더해도 되는 새 이름'뿐), C4-S03(서버 권한 그대로. CC는 서버 파일을 건드리지 않는다), C4-S04(표시 전용), C4-S06(상점 코인), C4-S07(설정), C4-S10(RT-57, 위 'RT-57'), C4-S12(보안 값과 계정 정보를 옮기지 않는다), C4-S13(Edit만), C4-S14(확인 Play의 정직한 회차와 적대 시험은 다른 Play, 지연은 PM이 정한 V3a 묶음의 지연 설정으로 Play를 끈 Edit에서 넣고 끝에 0으로 되돌려 읽는다, W4-63·W4-112).
- 저장 전 정리(기준 대조 C4-R12, 레드팀 C4-R12): 단위는 끝에 `ServerStorage.__SelfCheck_<내 단위 id>`와 `shared.__RT57_<내 단위 id>`가 0인지 확인해 보고에 적는다. CC 시험은 진짜 Sfx를 부르지 않으므로 `SoundService.SmtSfx`를 만들지 않는다.
- 다시 돌릴 벡터(확인 Play V5b, 정보보안팀): C4-12는 V-27·RT-27과 V-107·RT-107(+ V-112·RT-112), C4-13은 V-107·RT-107(`Setting_*`)과 V-05·RT-05(`SettingsSet`). 판정 값은 정보보안 검토 파일 R.6에만 있다.

#### CC가 다른 작업과 맞물리는 것

- **CB4 C4-11(LoadingController)**: 판정식이 글자까지 같다(W4-106). CB4는 SettingsController를, CC2는 LoadingController를 건드리지 않는다. CC2의 시험 코드 5는 LoadingController에 새 식이 들어간 뒤에만 사본을 대조하고, 아니면 '대조 못 함'으로 적는다(X-14). '두 화면 모두 studio'는 두 행이 다 들어간 뒤 V2c에서 본다.
- **CB3 C4-10(UIScaler·TouchLayout)**: CC는 둘 다 고치지 않는다. ShopController는 `Shop.Canvas.Scale`을 읽기만 하고(`updateFit`, Scale 변경 연결은 이미 있다), C4-10 뒤에는 접속 중에 Scale이 처음으로 바뀌어 그 연결이 실제로 돈다(코드 변경 없음). UI 크기를 바꿀 때 배율 18개가 따라오는지는 C4-10 확인 몫이다. C4-13 P1은 줄 모양과 속성으로만 판정한다. C4-13 뒤에는 늦은 옛 메아리에 `userScale`이 튀지 않는다.
- **CB1 HudController(C4-07·C4-08)**: C4-12 P1이 HUD 코인 알약 글자를 같이 읽는다. `HudController.onCoins`는 4c에서 바뀌지 않는다. 구매 코인 팝(VT18-04)은 4c에 넣지 않았다(W4-99).
- **CA1 Client.Core.Sfx**: CC의 Edit 사본은 맨 위에서 사본 `Core.Sfx`를 require한다. CA1이 같은 시간에 Sfx를 고치므로 사본 require가 실패하면 X-15대로 다시 돌린다. CC 시험은 가짜 sfx를 넣어 바뀐 `register`의 `fallback`을 부르지 않는다. `ShopController.Init`의 `register("ui_buy", …)`는 `fallback` 칸 없이 그대로다.
- **D2 C4-16·C4-17(StarterGui.Shop·Toasts 템플릿)**: 코드 겹침이 없다. CC1의 Edit 점검은 `StarterGui.Shop`을 한 호출에서 한 번만 Clone한다. C4-16의 소스 대조가 보는 ShopController 글자('LockOverlay' 1, '"Lock"' 0, 'Lock.Position' 0)는 C4-12 뒤에도 그대로다(시험 코드 6의 `lock=1/0/0`, 적용 사본으로 확인했다).
- **ObjectiveController(4c 행 없음)**: 길 안내 칩은 `SettingsController.requestSet`을 부르고 다음 값을 `UIState.guideOn`으로 정한다. 호출 경로는 그대로이고, C4-13 뒤에는 늦은 옛 메아리에도 `guideOn`이 가는 중인 값으로 남는다.
- **확인 Play 계획(PLAYPLAN·PM)**: C4-12는 V2b(4·5·7·8·9번)와 V3a(3번), C4-13은 V2c(14번)와 V3a(3번), C4-11b는 V2c(4·5·6번), 벡터는 V5b(4·6·7·8번)다. C4-12 P3과 C4-13 P2는 막는 조건이 아니다. 이 절의 P4(teleport 뒤 3초)와 P5(응답 뒤 0.5초가 지난 직후, 안 나가면 0.2초 뒤 다시)는 `play-plan.md` V2b 7·8번 글을 더 구체적으로 적은 것이다.
- CA2·CA3·CB2·S·D1과는 겹치는 파일·함수·상태가 없다.

#### PM 판정 반영 (통합 절 '이 절에서 PM이 정할 것'의 답)

| 통합 절 질문 | PM 판정 | 이 절에 반영한 것 |
|---|---|---|
| 1. C4-12 단계 속성 조건 | (가) 넣는다(W4-107) | CC1-②, E2·E2b 유지 |
| 2. C4-12 P3을 지연 회차에서 볼지 | 지연 0.25 회차에 되는 만큼만, 막는 조건은 Edit(W4-107) | P3(V3a 3번), E3·E3b |
| 3. C4-13 표시 규칙 | (가)(W4-107) | CC2-③ 그대로, '읽는 법' 둘째 줄 |
| 4. VFB-2를 Play로 다시 만들지 | (가) 지연 0.6초는 넣지 않는다(W4-107) | C4-13 P3을 지웠다 |
| 5. C4-11b | (A)(W4-107), 식은 `[1-9a-fA-F]`(W4-106 CB-Q3) | 행 확정, CC2-④, 시험 코드 5 |
| (끝 검수 보완) `_requestBuy` 두 줄 | 받는다(W4-107, W4-77의 비교 기준) | CC1-⑥·⑦·④, E7, 정적 대조 |
| (끝 검수 보완) 단위마다 임시 폴더 | RB-01, X-02 | 시험 코드 1·5·6의 `UNIT` |

#### PM에게 남은 질문 (이 절은 권고 쪽으로 썼다. 구현을 막지 않는다)

1. **정보보안 조건 번호가 겹친다.** 기준 대조(SEC-R-BASE)와 레드팀(SEC-R-RED)이 같은 번호 C4-R01~로 서로 다른 조건을 적었다(예: 기준 대조 C4-R14는 C4-11b, 레드팀 C4-R05는 C4-12). 이 절은 '기준 대조 C4-R14', '레드팀 C4-R05'처럼 검토 이름을 붙여 인용했다. 두 글을 security 레포 파일 끝에 붙일 때 번호를 다시 매길지는 PM·정보보안팀이 정한다.
2. **V5b의 V-05·RT-05에 `SettingsSet`을 넣을지.** `play-plan.md` V5b 4번은 `MineStart`만 적었고 기준 대조 R.6.1의 9번은 `MineStart`·`Sell`·`SettingsSet` 셋이다. 권고: 넣는다(C4-13이 `SettingsSet` 쪽을 바꿨다). PM이 V5b 앞 `common`이나 `play-parts.json`에 적는다.
3. **W4-77의 '0.5초 간격 연속 구매'를 읽는 법.** 이 절은 '첫 구매 응답 뒤 0.5초(`BUY_GAP_SECONDS`)가 지난 직후'로 읽었다(그보다 빠른 누름은 클라이언트가 설계대로 보내지 않는다). `play-plan.md` V2b 8번의 '0.5초 안팎 뒤'를 이 절 P5 글로 맞출지 PM이 정한다.
4. **9.9.2 N-06·N-25를 Edit 근거로 닫을지.** 새 사례 E6b(응답 뒤 0.3초 구매는 'gap'으로 안 나가고 0.6초 구매는 나간다, 대기 중이면 'pending')가 두 줄의 'Edit 순수 시험' 근거가 된다. CC1 보고의 E6b 결과로 그 두 줄을 닫을지 PM이 정한다.

#### 확인하지 못한 것

- Studio를 쓰지 않았고 Luau를 돌려 보지 못했다. 시험 코드 1~6과 기대값은 미러 코드(`c26526e`)를 손으로 따라가고 파이썬 모형으로 맞춘 것이다. Studio Source가 미러와 같다는 것은 PM 기록(count=98 digest=52dbdb73)을 믿었고 다시 재지 않았다.
- E1d의 `M.open(nil)`은 열린 채 `applyOpen`과 `updateFit`을 부른다. 같은 길(`applyOpen`)을 통합 절의 E3·E5(다시 열기)도 지나므로 사본 폴더에서 오류가 없다고 보았지만 돌려 보지 못했다.
- multi_edit 한 번에 여러 편집을 넣으면 Studio Source가 한 번에 바뀐다고 보았다(X-15). 확인하지 못했다.
- P5에서 8단계의 구매가 보상 없이 처리된다는 것은 `TutorialService.cascade`(지금 단계부터 보고, 8단계 check가 안 맞으면 멈춘다)를 읽고 낸 결론이다. Play로 보지 않았다.
- 한 처리 안의 코인 세 번 쓰기가 클라이언트에 따로 오는지, 단계 속성이 코인보다 먼저 오는 일이 있는지는 확인하지 못했다(P4의 기록기가 본다).
- `play-plan.md`의 묶음 번호(V2b 4번 등)는 12-05 11:33 판이다. PM이 그 글을 고치면 번호가 달라질 수 있다.

### 10.4 S 지연에서 정직한 채굴이 보안 신호를 올리는 것 고치기(F-01) — 최종본

이 절이 작업 S(개발팀 서버)의 구현 기준이다. 구현 에이전트(단위 S)와 그 검수 에이전트(VS)는 이 파일과 통합 절 파일 `pm9/c4/sec10-S.md` 둘만 읽는다. 둘이 다르면 이 파일이 이긴다. 시험 코드는 바뀐 것(준비 조각, E12 조각, 끝 조각, E14의 클라이언트 검사 조각)을 이 파일에 전부 적었고, 그대로 쓰는 것은 '통합 절 파일 sec10-S.md 의 ○○ 조각 그대로'라고 가리킨다.

- 근거: PM 판정 W4-79·W4-84·W4-98 ①·W4-109·W4-111(기준 문서 9.9. 다른 글과 다르면 이것이 이긴다), 통합 절 `sec10-S.md`, 행 계획 `row-C4-14.json`, 반박 검토 `crit-C4-14.json`, 끝 검수 행 보완 RB-13(`recon-rows.md`), 정보보안 검토 셋(설계 SEC-D: security 레포 `reviews/2026-12-05-wave4c-prereview.md` 1장·4장. 기준 대조 BASE: `pm9/c4/wave4c-prereview-base.md` R.2.1·R.3·R.6·R.7. 공격자 눈 RED: `pm9/c4/wave4c-prereview-redteam.md` 1장·5장·6장), 작업 사이 맞물림 검토 `cross.json`(X-12·X-21·X-23과 X-09·X-15·X-18·X-22의 S 몫), 확인 Play 계획 `play-plan.md`.
- 두 정보보안 검토(BASE와 RED)가 같은 번호 C4-R01부터를 따로 쓴다. 이 절은 'BASE C4-Rnn', 'RED C4-Rnn'으로 가른다.
- 보안 판정: SEC-D·BASE·RED 모두 C4-14를 조건부 승인(go-with-conditions)했다. no-go가 아니라서 보류하는 행은 없다.
- 날짜 2026-12-05, 대상 커밋 dev `c26526e`(미러 = Studio). 이 절을 쓰는 동안 Studio를 쓰지 않았고 Luau도 돌려 보지 못했다. 원인과 기대값은 미러 코드를 손으로 따라간 것이다. diff 줄 수, 정적 줄 수, 고친 뒤 서명은 미러 사본에 이 절의 글자를 넣어 파이썬으로 잰 값이다.

**단위 나누기**

| 단위 | 맡는 행 | 고칠 파일 | 이 단위가 건드리지 않는 파일 | Edit 점검 임시 이름 |
|---|---|---|---|---|
| S | C4-14 | `ServerScriptService.Server.Services.MiningService`(머리 주석 한 줄, `startMining` ③), `ServerScriptService.Server.Services.NodeService`(`damageNode` 파괴 가지 한 줄), `ServerScriptService.Server.Security.SecurityConfig`(`Mining` 키 한 칸, `validateConfig` `range` 한 줄)와 그 dev 미러 세 파일 | 같은 절의 다른 단위는 없다. 서버의 다른 파일 전부(Security의 다른 일곱, Net, Tables, Core, QA, 다른 Services), 클라이언트 전부(`MiningController`는 4c에서 아무도 고치지 않는다. `TargetSelector`는 CA3이 C4-19로 고친다) | `ServerStorage.__SelfCheck_S`(검수는 `__SelfCheck_VS`), `shared.__RT57_S`(검수는 `shared.__RT57_VS`). 남의 `__SelfCheck_*`·`__Stage_*`·`_Preview_*`는 보지도 지우지도 않는다 |

- S 절은 단위 하나라 두 단위에 걸치는 행이 없다. 다른 절과 이어지는 것(CA3의 C4-19와 같이 저장되는 규칙 X-23 등)은 아래 '부딪히는 점'에 적었다.

- **맡은 경로**(이 절이 적어 준 세 곳뿐이다):
  - `ServerScriptService.Server.Services.MiningService`: 머리 주석 한 줄, `MiningService.startMining`의 ③ 죽은 노드 가지.
  - `ServerScriptService.Server.Services.NodeService`: `NodeService.damageNode`의 파괴 가지에 한 줄.
  - `ServerScriptService.Server.Security.SecurityConfig`: `Mining` 표에 키 하나, `validateConfig`에 `range` 한 줄. 정보보안팀이 정한 한 칸이고, T18-C07과 4c 공통 조건 C4-S03의 'SecurityConfig를 바꾸지 않는다'에 이 행만 둔 예외다(C4-F02, PM 판정 W4-109 Q-01 ①).
  - 미러: `departments/dev/src/ServerScriptService/Server/Services/MiningService.luau`, `departments/dev/src/ServerScriptService/Server/Services/NodeService.luau`, `departments/dev/src/ServerScriptService/Server/Security/SecurityConfig.luau`.
  - S 단위는 그 밖을 한 글자도 바꾸지 않는다: `Enforcement`·`RemoteGuard`·`SecLog`와 다른 Security 파일, `Net`, `Tables.Play`. S 단위는 클라이언트 `MiningController`·`TargetSelector`를 고치지 않는다(`TargetSelector`는 C4-19가 고친다, W4-111).
- **시작 서명**: 구현을 시작할 때 Studio(Edit) Source가 아래와 같은지 먼저 잰다(계획 8장 (3)의 방법). 다르면 고치지 말고 PM에게 묻는다. 4c의 다른 단위는 이 세 파일을 고치지 않으므로 S가 끝날 때까지 이 값은 S만 바꾼다.

| 스크립트 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|
| MiningService | 32388 | 995 | 41f78083 |
| NodeService | 27832 | 841 | c496a3b2 |
| SecurityConfig | 18349 | 378 | 64b2526c |

- **고치는 순서**(고치기 워크플로 규칙대로 미러를 먼저 고치고 Studio를 맞춘다. 한 스크립트의 Studio 반영은 `multi_edit` 한 번이다, X-15):
  1. 위 시작 서명을 잰다.
  2. 정보보안 검토 파일(security 레포 `reviews/2026-12-05-wave4c-prereview.md`)의 1.3절(값)과 1.6절 ③(두 줄의 글자)이 있는지 본다. 없으면 SecurityConfig를 고치지 말고 멈춰 PM에게 묻는다(값을 짐작하지 않는다).
  3. '고치기 전' E13: 원본 SecurityConfig 사본으로 준비 조각 + E13 조각 + 끝 조각을 한 번 돌려 `gOk`·`ok1`·`ok2`·`ok3`이 거짓인 것을 적는다.
  4. SecurityConfig: 미러에 키 한 칸과 `range` 한 줄을 Edit 도구로 넣는다 → Studio에 **한 번의 `multi_edit` 호출**(편집 둘)로 같은 두 곳을 넣는다(`range` 줄만 들어간 채 부팅하면 `assertValid()`가 서버를 세우지 않는다. 다른 단위의 Edit 사본 require가 반쯤 고친 Source를 읽지 않게 한다) → 서명 대조(Studio = 미러) → 새 사본으로 E13 통과를 본다.
  5. '고치기 전' 실패 기록: MiningService·NodeService가 아직 옛 Source인 채로, 고친 SecurityConfig 사본과 함께 E1·E2·E3·E9·E15·E12를 돌려 실패를 적는다(유예 값 G를 사본에서 읽어야 해서 SecurityConfig를 먼저 고친다).
  6. NodeService: 미러 한 줄 → Studio `multi_edit` 한 번 → 서명 대조.
  7. MiningService: 미러 두 곳(머리 주석 한 줄, ③ 가지) → Studio `multi_edit` **한 번**(편집 둘) → 서명 대조.
  8. 새 사본으로 E1~E11, E15, E13, E12를 이 차례로 돌린다(E12는 사본 폴더를 지우므로 맨 끝이다. 한 호출에 다 넣어도 되고 나눠도 된다).
  9. E14 정적 검사(Studio Source 줄 세기, 클라이언트 복제 컨테이너 검사, RT-57, `git diff --numstat`, 서명).
  10. 끝 점검: `ServerStorage.__SelfCheck_S`가 없고, `OreNode` 태그 수가 시작 때와 같고, `shared.__RT57_S`가 nil이다.
  - `execute_luau` 한 번은 준비 조각으로 시작해 끝 조각으로 끝난다(E12가 든 호출은 E12 조각 안에서 사본 폴더를 지운다). 호출 사이에 사본 ModuleScript가 `ServerStorage`에 남지 않게 한다(완결성 점검의 스크립트 요약이 남은 사본을 같이 센다, X-09).
  - 중간 상태는 모두 닫힌 쪽이다. 키만 있고 MiningService가 옛것이면 지금처럼 신호가 오르고, NodeService만 새것이어도 MiningService가 `deadAt`을 읽지 않아 지금처럼 신호가 오른다. 그래서 4~7 사이에서 멈춰도 동작이 나빠지지 않는다.
- **더해도 되는 새 이름**: ① `SecurityConfig.Mining.DEAD_NODE_GRACE`(서버 전용 보안 값 한 칸)와 `validateConfig`의 `range` 한 줄(W4-109 Q-01 ①) ② NodeRecord 칸 `deadAt`(NodeService 서버 표 `nodes`의 레코드 칸. 속성·이름·StringValue로 복제하지 않는다. W4-109 Q-02 ①) ③ ③ 가지 안의 지역 변수 `grace`·`since`. 그 밖은 0이다: 리모트·속성·신호 이름·QA 명령·문자열 키·공개 Config 칸·TestLog 키·SessionMetrics 키·로그 줄·`_` 시험 이음매·새 지역 함수를 만들지 않는다(점수 없는 집계 칸도 두지 않는다, W4-84 ②). 점검용 임시 이름은 위 단위 표의 것뿐이고 만들고 지운다.
- **보안 값**: `DEAD_NODE_GRACE`의 값과 `range`의 하한·상한은 정보보안 검토 파일(security 레포 `reviews/2026-12-05-wave4c-prereview.md`) 1.3절에만 숫자로 있다. 넣을 두 줄의 글자는 같은 파일 1.6절 ③에 있다(그 두 줄을 글자 그대로 쓴다. 값은 1.3절과 같다). 기준 대조·공격자 눈 검토가 같은 파일 끝에 붙어도 1.3절은 그대로다. 숫자는 Studio의 SecurityConfig Source와 그 미러(dev 레포)에만 쓴다(미러는 Studio와 글자까지 같아야 한다, 8장 (3). W4-109의 값의 자리). 보고·질문·노션·hq 문서·Edit 점검 출력에는 키 이름만 쓰고 숫자를 쓰지 않는다(C4-F06, C4-S12, BASE C4-R03). 점검 출력은 'G가 유한하고 0보다 크다' 같은 불리언과 건수만 낸다. SecurityConfig의 diff 본문은 보고에 붙이지 않는다.
- **공통으로 지킬 것**: 공개 함수의 이름·인자·반환(`startMining`은 `true` 또는 `(false, 사유)`, `damageNode`의 반환 표), 리모트 페이로드(`MineState(state, nodeId, reason)`), 노드 속성 아홉 개, `startMining` 검사 순서 ①~⑦을 바꾸지 않는다. 신호를 올리는 다른 경로(② 없는 id `missing`, ③ 아래 존 잠김 `locked`, ⑥ `MINE_FAR`, 핸들러 앞의 속도 제한)는 한 글자도 바꾸지 않는다. 새 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 핸들러에 양보(`task.wait`·`WaitForChild`·`:Wait(`)를 넣지 않는다. 스크립트 인스턴스를 지우고 새로 만들지 않는다(Source만 바꾼다). Play·저장·게시를 하지 않는다(C4-S13). 정보보안 조건은 아래 C4-14의 '정보보안 조건'에 모았다.

#### C4-14 방금 죽은 노드로 늦게 온 MineStart는 신호 없이 NodeGone으로만 거절한다 (근거: W4-62, W4-63, W4-66 ⑫, W4-79, W4-84, W4-109, 결함 F-01·K9-01)

**원인(코드에서 확인한 것)**

- 판정 문장(W4-79, 9.8의 원인 문장을 고쳐 읽는다): 원인은 킵얼라이브가 아니다. 노드가 깨질 때 오는 `MineState` `Idle`이 클라이언트가 그 사이 다음 노드로 보낸 `MineStart` 기록을 지워 같은 노드로 `MineStart`를 한 번 더 보내고, 한 방 곡괭이면 서버가 그 노드를 이미 깬 뒤라 거절과 신호가 난다. 아래는 그 경로를 코드로 따라간 것이다.
- 서버. `MiningService.startMining`(477~539줄)의 ③(499~501줄)은 `if not node.alive then return reject(P, Reason.NodeGone, now, "MINE_NONODE", "dead") end`다. 누가 언제 깼든 죽은 노드로 온 `MineStart`에는 신호를 올린다. `reject`(460~470줄)는 신호 이름이 있으면 `signal` → `Enforcement.signal`(SecLog `[SEC]` 줄·totals·점수·증거 링버퍼)을 부르고, 세션이 있으면 `endSession`, 없으면 `sendIdle`(`MineState("Idle", 0, 사유)`와 TestLog `stop_<사유>` +1)을 한다.
- 서버. `NodeService.damageNode`(675~716줄)의 파괴 가지(702~714줄)는 `alive = false`, `removeAt = now + brokenLinger`, `respawnAt = now + 등급 respawnSeconds`를 쓴다. 깨진 기록은 리스폰 때 `spawnInto`가 새 id로 슬롯을 채우며 `nodes[old.id] = nil`(480줄)로 지울 때까지 표에 남는다. 그래서 깨진 id로 온 `MineStart`는 ② `missing`이 아니라 ③ `dead`로 간다. id는 `nextId`로 늘기만 해서 다시 쓰이지 않는다. 죽은 시각은 이름 붙은 칸이 없고 `removeAt`에서 간접으로만 안다(`respawnAt`은 리스폰 연기·재시도가 바꾸므로 쓸 수 없다).
- 죽은 채 표에 남는 기록이 생기는 길은 `damageNode`의 파괴 가지 하나뿐이다(RB-13의 'QA 길'을 닫는다). QA `forceHit`(`MiningService.qaForceHit` 844~890줄)은 실제 타격과 같은 `performHit` → `damageNode`를 지나므로 같은 가지에서 죽는다. QA `qaForceRespawn`(746~782줄)의 `refill`은 살아 있던 노드에 `alive = false`를 쓰지만 같은 동기 블록에서 `spawnInto`가 옛 id를 표에서 지우거나(그 id는 `missing`이 된다) 못 만들면 `alive = true`로 되돌린다. QA `qaSetNodeHp`(785~796줄)는 `BREAK_EPS` 이하 값을 받지 않아 노드를 죽이지 못한다. 그래서 `deadAt` 한 줄을 파괴 가지에 두면 정상·QA 경로의 모든 죽음에 죽은 시각이 적힌다.
- T18 F Play 4(지연 0.25, 정직한 15분): `MINE_NONODE` 83건이 모두 `d=dead`이고 `stop_NodeGone` 83 = Client `Idle NodeGone` 83이다. `MineStart` 처리 232는 깬 노드 133 + 죽은 노드에 닿은 두 번째 전송 83 + 곡괭이 1단계 구간의 두 번째 전송 등 16으로 읽힌다. 곡괭이 1단계 구간과 지연 0 회차(묶음 C)는 0이다. 지연 0.15의 곡괭이 2단계 3.5초 홀드는 깬 노드 6에 신호 5(= 깬 노드 − 1)다. 가짜 기여자가 내 대상을 깬 시험(F Play 2, 지연 0.15)에서도 +2가 났다(같은 ③ 가지다).
- 클라이언트(Play로 확인하지 못했다. 줄 번호는 dev `c26526e` 기준이고 C4-19 뒤 `TargetSelector` 줄은 밀린다):
  1. 서버는 노드 B를 깨는 프레임에 가방 `BagKg` 속성 → 노드 `Hp`·`Broken` 속성 → `MineHit`·`NodeBroken` → `MineState("Idle", 0, "NodeBroken")` 순으로 보낸다(`performHit`).
  2. `TargetSelector.Start`의 `BagKg` 핸들러(661~664줄)가 `evaluateNow()`로 다음 노드 C를 고르고, `MiningController` 셸이 `_newMachine.update`(252~262줄)에서 첫 `MineStart(C)`를 보낸다(`sentNode = C`).
  3. 뒤이어 처리되는 B 세션의 `Idle`(노드 id 0)을 `_newMachine.onMineState`(306~318줄)가 받아 `sentNode`(이미 C)를 지운다. 클라이언트는 이것이 B의 끝인지 C의 거절인지 가리지 못한다.
  4. 셸이 C를 다시 골라 `retargetDelay`(0.2초) 뒤에 두 번째 `MineStart(C)`를 보낸다. 그 전에 `Mining(C)`이 오면 VT15-8 가지(298~303줄)가 기록을 되살려 두 번째가 없다(왕복 0.2초 미만인 지연 0).
  5. 서버는 '첫 `MineStart(C)` 도착 + `firstSwingDelay`(0.15초)'와 '이전 타격 + 스윙 간격(2단계 0.48초)' 가운데 늦은 때에 한 방으로 C를 깬다. 두 번째는 첫 것보다 약 0.2초 늦게 닿으므로, 왕복이 약 0.28초를 넘으면 C가 죽은 뒤에 ③에 걸린다. 곡괭이 1단계는 그때 C가 아직 살아 있어 ⑦ 킵얼라이브(멱등)로 끝난다.
  - 늦은 `Idle(NodeGone)`이 살아 있는 다음 노드를 1초(`NODE_GONE_SKIP`) 빼는 일은 처리 순서에 따라 있을 수 있다. 코드로 따라가면 그 `Idle`이 올 때 `sentNode`가 이미 비어 있어(`previous` = nil) 대개 일어나지 않는다. 확인하지 못했고 서버 고침과는 관계없다. 확인 Play P2의 '1초 넘는 빈 구간'으로 크기를 잰다(W4-84 ③).
- 결론. 원인이 이 경로든 다른 늦은 도착(남이 내 대상을 깬 직후의 전송)이든, 서버에는 '죽은 지 왕복 시간 안팎인 노드로 온 `MineStart`'로 보인다. 서버가 죽은 시각을 알고 죽은 뒤 유예 안의 요청만 조용히 거절하면, 클라이언트를 바꾸지 않고(W4-62, W4-109 Q-04) 신호만 없앨 수 있다. 클라이언트의 중복 전송을 없애는 고침은 4c 밖이다(다음 계약 개정 후보, W4-79·W4-109).

**자리**

| 파일 | 함수와 줄(미러 기준) | 바꾸는 것 |
|---|---|---|
| MiningService | 머리 주석 8줄('신호는 MINE_NONODE·MINE_FAR뿐이고 …') 바로 다음 | 주석 한 줄 더하기 |
| MiningService | `MiningService.startMining`의 ③ 죽은 노드 가지(499~501줄) | 같은 `if` 안에 유예 판정 넣기 |
| NodeService | `NodeService.damageNode`의 파괴 가지, 705줄 `rec.alive = false` 바로 다음 | `rec.deadAt = now` 한 줄 |
| SecurityConfig | `local Mining` 표(68~70줄)와 `validateConfig`의 `RANGE_SLACK` `range` 줄(243줄) 바로 다음 | 키 한 칸과 `range` 한 줄 |

**바꿀 내용(앞 → 뒤)**

아래 코드 블록의 글자(들여쓰기는 탭)를 그대로 넣는다. 그러면 고친 뒤 서명이 이 행 끝의 '고친 뒤 서명' 표와 같다.

(1) MiningService 머리 주석. 8줄 뒤에 한 줄을 더한다.

앞:

```lua
--     신호는 MINE_NONODE·MINE_FAR뿐이고 d에 노드 ID를 싣지 않는다. 프로필 쓰기는 없다.
```

뒤:

```lua
--     신호는 MINE_NONODE·MINE_FAR뿐이고 d에 노드 ID를 싣지 않는다. 프로필 쓰기는 없다.
--     죽은 노드는 죽은 지 SecurityConfig.Mining.DEAD_NODE_GRACE 안이면 신호 없이 NodeGone 으로만 거절한다(W4-62. 누가 깼는지 보지 않는다).
```

(2) `MiningService.startMining` ③.

앞:

```lua
	-- ③ 노드 생존, 존 해금(프로필 Zones.MaxUnlocked)
	if not node.alive then
		return reject(P, Reason.NodeGone, now, "MINE_NONODE", "dead")
	end
```

뒤:

```lua
	-- ③ 노드 생존, 존 해금(프로필 Zones.MaxUnlocked)
	if not node.alive then
		-- 방금 죽은 노드(지연 경합, W4-62): NodeGone 으로 거절만 하고 신호·점수는 올리지 않는다. 누가 깼는지는 보지 않는다.
		-- 죽은 시각을 모르거나, 시계가 거꾸로이거나, 유예가 지났거나, 유예 키가 없거나 0 이하이면 전처럼 신호를 올린다.
		local grace = securityConfig().Mining.DEAD_NODE_GRACE
		local since = if isFinite(node.deadAt) then now - node.deadAt else nil
		if isFinite(grace) and grace > 0 and since ~= nil and since >= 0 and since <= grace then
			return reject(P, Reason.NodeGone, now)
		end
		return reject(P, Reason.NodeGone, now, "MINE_NONODE", "dead")
	end
```

- 쓰는 이름은 이 파일에 이미 있는 것뿐이다(`securityConfig`, `isFinite`, `reject`, `Reason.NodeGone`, `now`, `node`, `P`). 새 것은 칸 `node.deadAt`과 키 `DEAD_NODE_GRACE`뿐이다. `securityConfig().Mining`은 ⑥이 이미 읽는 표다.
- 유예 안 거절은 신호 인자가 없을 뿐 나머지가 지금과 같다: 반환 `(false, "NodeGone")`, 세션이 있으면 끝내고 `MineState("Idle", 0, "NodeGone")` 한 번, TestLog `stop_NodeGone` +1. 응답이 유예 안팎으로 글자까지 같아서 클라이언트가 가릴 수 없다.
- 경계는 포함이다(경과가 정확히 유예와 같아도 조용하다). 유예 판정은 ③ 안에서만 하고, ④ `verifyNow`·⑤ 장착·⑥ 거리는 지금처럼 살아 있는 노드에서만 돈다. 죽은 노드가 거리·이동 검사를 하지 않는 것은 4c 전 순서 그대로다(RED A3·A11, Edit E15).
- 이 파일의 다른 줄(②의 `missing`, ③ 아래의 `locked`, ④~⑦, `reject`·`endSession`·`sendIdle`, `stepPlayer`, `performHit`, QA 함수)은 바꾸지 않는다. 옛 `return reject(..., "MINE_NONODE", "dead")` 줄은 글자와 들여쓰기가 그대로다. 그래서 diff는 더한 줄 8개(머리 주석 1 + ③ 안 7)이고 지우거나 바뀐 줄은 0이다.
- (1)과 (2)는 Studio에 `multi_edit` 한 번(편집 둘)으로 넣는다.

(3) `NodeService.damageNode` 파괴 가지.

앞:

```lua
		rec.alive = false
		rec.deferTotal = 0
```

뒤:

```lua
		rec.alive = false
		rec.deadAt = now -- 죽은 시각(Core.Clock). MiningService 가 방금 죽은 노드로 늦게 온 MineStart 를 가린다(W4-62). 서버 표 칸이고 속성·이름으로 복제하지 않는다
		rec.deferTotal = 0
```

- `now`는 같은 함수 687줄의 `local now = clockNow()`다. MiningService와 같은 `Core.Clock`이다(C4-F03).
- `damageNode`는 첫머리(677~679줄)에서 죽은 노드를 받지 않으므로 죽은 시각은 노드마다 한 번만 적힌다. 누가 죽은 노드를 다시 쳐도 `deadAt`이 늦춰지지 않는다(유예를 다시 걸 수 없다, RED 1.1의 4, Edit E12 (바)).
- `buildNode`(새 레코드)·`spawnInto`·`tryRespawn`·`respawnStep`·`qaForceRespawn`과 머리 주석은 바꾸지 않는다(살아 있는 노드는 `deadAt`이 nil인 것이 맞다. 리스폰 연기는 `respawnAt`만 바꾸고 `deadAt`은 건드리지 않는다, Edit E12 (사)). `SetAttribute` 줄을 더하지 않는다.

(4) SecurityConfig. 아래 `<…>`는 자리표시다. 실제로 넣는 두 줄은 정보보안 검토 파일 1.6절 ③의 `DEAD_NODE_GRACE` 줄과 `range(mining, "Mining", "DEAD_NODE_GRACE", …)` 줄을 글자 그대로 쓴다(값은 1.3절과 같다. 이 문서에는 숫자를 적지 않는다).

앞:

```lua
local Mining = {
	RANGE_SLACK = …, -- (지금 줄 그대로)
}
```

뒤:

```lua
local Mining = {
	RANGE_SLACK = …, -- (지금 줄 그대로)
	DEAD_NODE_GRACE = <값: 검토 파일 1.3절>, -- 방금 죽은 노드로 늦게 온 MineStart 를 신호 없이 거절하는 시간(초). 0이면 끈다(W4-62)
}
```

`validateConfig` 안, 지금 243줄 `range(mining, "Mining", "RANGE_SLACK", …)` 바로 다음 줄:

```lua
	range(mining, "Mining", "DEAD_NODE_GRACE", <하한: 검토 파일 1.3절>, <상한: 검토 파일 1.3절>)
```

- 두 곳은 미러에 먼저 넣고 Studio에는 한 번의 `multi_edit` 호출(편집 둘)로 넣는다. `REQUIRED_SIGNALS`·`Enforce.SIGNALS`·다른 묶음·머리 주석·깊은 동결·`assertValid()`는 바꾸지 않는다.
- 세는 방법은 새 이름 0이다(SEC-D 1.4, C4-F05, W4-84 ②). 지연 탓 거절은 `testLogDump`의 `counts.stop_NodeGone` − `state.sec.totals.MINE_NONODE`로 읽는다.

**고친 뒤 서명**(이 절의 글자를 그대로 넣었을 때. 미러 사본으로 잰 값)

| 스크립트 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|
| MiningService | 33147 | 1003 | 1685b977 |
| NodeService | 28031 | 842 | 27e035e9 |
| SecurityConfig | 구현자가 잰 값 | 380 | 구현자가 잰 값 |

- MiningService·NodeService의 길이나 crc32가 다르면 이 절의 코드 블록과 줄마다 대조해 다른 글자(띄어쓰기, 탭, 가운뎃점)를 찾아 맞춘다. 줄바꿈 수(1003·842·380)와 diff 줄 수(`8 0`·`1 0`·`2 0`)는 반드시 맞아야 한다. SecurityConfig의 길이·crc32는 값 글자에 따라 달라서 이 절에 적지 않는다(Studio와 미러가 같은지만 본다).

**Edit 확인 사례**

방식은 웨이브 3 결정 2.6(서버)과 계획 8장 (5)·(9)·(10)이다. `ServerStorage.__SelfCheck_S`에 사본을 Studio와 같은 구조로 넣고 사본을 require한다. `Init(가짜 S)`만 부르고 `Start`·Heartbeat·`Remotes.on`은 부르지 않는다. 실제 플레이어·`Players`·`Workspace.Nodes`를 건드리지 않는다. `execute_luau` 한 번은 30초 안에 끝내고, 반복에는 `os.clock()` 상한을 둔다. 결과에는 G 값을 내지 않는다(불리언과 건수만). 사례마다 먼저 `clear()`로 기록기를 비운다.

준비 조각(통합 절의 준비 조각에서 폴더 이름만 단위 이름으로 바꿨다, X-12. 검수 에이전트는 첫 줄을 `local UNIT = "VS"`로 쓴다):

```lua
local UNIT = "S" -- 검수 에이전트는 "VS"
local ROOT = "__SelfCheck_" .. UNIT
local SSS = game:GetService("ServerScriptService")
local SS = game:GetService("ServerStorage")
local RS = game:GetService("ReplicatedStorage")
local CollectionService = game:GetService("CollectionService")
local Config = require(RS.Shared.Config) -- 읽기만 한다
local stale = SS:FindFirstChild(ROOT)
if stale then
	stale:Destroy() -- 내 단위 이름이다. 남의 __SelfCheck_* 는 보지도 지우지도 않는다
end
local root = Instance.new("Folder")
root.Name = ROOT
local server = Instance.new("Folder")
server.Name = "Server"
server.Parent = root
local dirs = {}
for _, name in { "Core", "Services", "Tables", "Security" } do
	local f = Instance.new("Folder")
	f.Name = name
	f.Parent = server
	dirs[name] = f
end
local src = SSS.Server
src.Core.Clock:Clone().Parent = dirs.Core
src.Core.Log:Clone().Parent = dirs.Core
src.Services.MiningService:Clone().Parent = dirs.Services
src.Services.NodeService:Clone().Parent = dirs.Services
src.Tables.Play:Clone().Parent = dirs.Tables
src.Security.SecurityConfig:Clone().Parent = dirs.Security
root.Parent = SS

local function req(mod) -- 8장 (9)(h): task.spawn + os.clock() 5초 상한, 멈추면 사본 폴더를 지워서 끝낸다
	local done, ok, res = false, nil, nil
	task.spawn(function()
		ok, res = pcall(require, mod)
		done = true
	end)
	local t0 = os.clock()
	while not done do
		if os.clock() - t0 > 5 then
			root:Destroy()
			error("watchdog: require " .. mod.Name)
		end
		task.wait()
	end
	if not ok then
		root:Destroy()
		error(res)
	end
	return res
end
local M = req(dirs.Services.MiningService)
local N = req(dirs.Services.NodeService)
local PlayCopy = req(dirs.Tables.Play) -- 읽기만 한다(대입하지 않는다)
local SC = req(dirs.Security.SecurityConfig)
local G = SC.Mining.DEAD_NODE_GRACE -- 출력하지 않는다. 고치기 전 원본 사본이면 nil 이다
local gOk = type(G) == "number" and G == G and G > 0 and G < math.huge -- 이 불리언만 적는다

local T = 100
local sigs, fired, counts = {}, {}, {}
local function clear()
	table.clear(sigs)
	table.clear(fired)
	table.clear(counts)
end
local nodes = {}
local zoneOpen = true
M._deps = {
	clock = function()
		return T
	end,
	tables = PlayCopy,
	securityConfig = SC,
	remotes = {
		fire = function(_, _, state, nodeId, reason)
			table.insert(fired, tostring(state) .. "/" .. tostring(nodeId) .. "/" .. tostring(reason))
		end,
		fireNear = function() end,
	},
	enforcement = {
		signal = function(_, name, d)
			table.insert(sigs, tostring(name) .. ":" .. tostring(d))
		end,
	},
	testLog = {
		count = function(_, key, n)
			counts[key] = (counts[key] or 0) + n
		end,
		event = function() end,
	},
	sessionMetrics = { max = function() end, add = function() end },
	movementGuard = {
		verifyNow = function()
			return true
		end,
	},
	getParts = function()
		return { root = { Position = Vector3.zero } }
	end,
}
local fakeS = {
	NodeService = {
		getNode = function(id)
			return nodes[id]
		end,
		distanceTo = function()
			return 0
		end,
		noteNodeWait = function() end,
	},
	ZoneService = {
		isUnlocked = function()
			return zoneOpen
		end,
	},
	ToolService = {
		isPickaxeEquipped = function()
			return true
		end,
	},
}
M.Init(fakeS)
local keep = {} -- MiningService 의 players 표는 약한 키다. 가짜 플레이어를 여기에 붙잡아 둔다(놓으면 사라져 NotReady 가 된다)
local nextUid = -200 -- 실제 계정 번호를 쓰지 않는다
local function newPlayer()
	local p = { UserId = nextUid, SetAttribute = function() end }
	nextUid -= 1
	table.insert(keep, p)
	M.OnPlayerReady(p, nil)
	return p
end
```

끝 조각(모든 호출의 끝. E12가 든 호출이면 이미 지워져 있다):

```lua
if root.Parent ~= nil then
	root:Destroy()
end
local gone = SS:FindFirstChild(ROOT) == nil -- 참이어야 한다. 돌려줄 값에 더한다
```

- 가짜 의존은 모두 함수로 넣는다. 코드가 `d.getParts(player)`, `movementGuard().verifyNow(player, false)`, `zoneSvc.isUnlocked(player, zone)`을 함수로 부르고, `ToolService.isPickaxeEquipped`가 함수가 아니면 장착 안 함으로 본다(272줄). `securityConfig` 가짜에는 `Mining` 표가 꼭 있어야 한다(③과 ⑥이 바로 읽는다).
- 경계 사례는 뺄셈이 정확한 값으로 만든다(E2: `deadAt = 0`, `T = G`). 유예 안 사례는 G에 기대지 않게 `G / 2`를 쓴다.

| 번호 | 입력(사례마다 먼저 `clear()`) | 기대(고친 뒤) | 고치기 전 |
|---|---|---|---|
| E1 유예 안 | `p1 = newPlayer()`, `nodes[7] = { id = 7, alive = false, zone = 1, deadAt = 100 }`, `T = 100 + G / 2`, `M.startMining(p1, 7)` | 반환 `false, "NodeGone"`. `sigs` 0건. `fired` = `{ "Idle/0/NodeGone" }`. `counts.stop_NodeGone` = 1 | `sigs` = `{ "MINE_NONODE:dead" }` → 실패 |
| E2 경계 그 자체 | 같은 노드, `nodes[7].deadAt = 0`, `T = G`(경과가 뺄셈 오차 없이 정확히 G) | `sigs` 0건, 반환 `false, "NodeGone"` | 실패 |
| E3 경계 바로 안 | `nodes[7].deadAt = 100`, `T = 100 + G - 0.01` | `sigs` 0건 | 실패 |
| E4 경계 바로 밖 | `nodes[7].deadAt = 100`, `T = 100 + G + 0.01` | `sigs` = `{ "MINE_NONODE:dead" }`, 반환 `false, "NodeGone"`, `fired` = `{ "Idle/0/NodeGone" }` | 통과(지킴) |
| E5 없는 id | `nodes[8]`은 비워 둔다, `T = 100`, `M.startMining(p1, 8)` | `sigs` = `{ "MINE_NONODE:missing" }`, `fired` = `{ "Idle/0/NodeGone" }` | 통과(지킴) |
| E6 죽은 시각을 모름 | `nodes[7].deadAt`을 `nil`, `0/0`, `math.huge`, `"100"`(문자열)로 바꿔 가며 `T = 100` | 넷 모두 `sigs` = `{ "MINE_NONODE:dead" }` | 통과(지킴) |
| E7 시계가 거꾸로 | `nodes[7].deadAt = 100`, `T = 99.5` | `sigs` = `{ "MINE_NONODE:dead" }` | 통과(지킴) |
| E8 유예 키가 이상함 | `nodes[7] = { id = 7, alive = false, zone = 1, deadAt = 100 }`, `T = 100 + G / 2`. `M._deps.securityConfig = { Mining = { RANGE_SLACK = SC.Mining.RANGE_SLACK, DEAD_NODE_GRACE = v } }`, `v`는 `nil`, `0`, `-1`, `0/0`, `math.huge` 하나씩. 끝에 `M._deps.securityConfig = SC`로 되돌린다 | 다섯 모두 `sigs` = `{ "MINE_NONODE:dead" }`(키가 빠지거나 0이면 옛 동작) | 통과(지킴) |
| E9 세션 중 | `p2 = newPlayer()`, `nodes[9] = { id = 9, alive = true, zone = 1 }`, `T = 100`에 `M.startMining(p2, 9)`, 이어 `nodes[7] = { id = 7, alive = false, zone = 1, deadAt = 100 }`, `T = 100 + G / 2`에 `M.startMining(p2, 7)` | 첫 호출 `true`, 둘째 `false, "NodeGone"`. `fired` = `{ "Mining/9/", "Idle/0/NodeGone" }`. `sigs` 0건. `M.getSession(p2) == nil`. `counts.stop_NodeGone` = 1 | 둘째에서 `sigs` 1건 → 실패 |
| E10 살아 있는 노드 | `p3 = newPlayer()`, `T = 100`, `M.startMining(p3, 9)` 두 번 | 둘 다 `true`. `fired` = `{ "Mining/9/" }` 한 건(둘째는 킵얼라이브라 보내지 않는다). `sigs` 0건 | 통과(지킴) |
| E11 존 잠김 | `p4 = newPlayer()`, `zoneOpen = false`, `M.startMining(p4, 9)`. 끝에 `zoneOpen = true` | `false, "Error"`. `sigs` = `{ "MINE_NONODE:locked" }`. `fired` = `{ "Idle/0/Error" }` | 통과(지킴) |
| E15 먼 곳(새) | `p6 = newPlayer()`, `fakeS.NodeService.distanceTo = function() return math.huge end`. (가) `nodes[7] = { id = 7, alive = false, zone = 1, deadAt = 100 }`, `T = 100 + G / 2`, `M.startMining(p6, 7)` (나) `clear()` 뒤 `M.startMining(p6, 9)`(살아 있는 노드). 끝에 `distanceTo`를 `function() return 0 end`로 되돌린다 | (가) `false, "NodeGone"`, `sigs` 0건(③이 ④·⑥보다 앞이라 죽은 노드는 거리를 보지 않는다. 4c 전 순서 그대로) (나) `false, "OutOfRange"`, `sigs` = `{ "MINE_FAR:range" }`, `fired` = `{ "Idle/0/OutOfRange" }` | (가) `sigs` = `{ "MINE_NONODE:dead" }` → 실패, (나) 통과(지킴) |
| E13 설정 검사 | 통합 절 파일 sec10-S.md 의 E13 조각 그대로 | `okEmpty`·`gOk`·`ok1`·`ok2`·`ok3`이 모두 참 | 원본 사본으로는 `gOk`·`ok1`·`ok2`·`ok3`이 거짓 → 실패 |
| E12 맞물림 | 아래 E12 조각. NodeService 사본이 적고 MiningService 사본이 읽는다. 두 사본이 같은 가짜 시계 `T`를 쓴다 | (가)·(나)·(다)·(라)·(바)·(사)·(마)와 `tagOk`가 모두 참 | (나)·(다)·(바)·(사)가 거짓 → 실패 |
| E14 정적 | 아래 목록 | 모두 기대대로 | 해당 없음 |

E12 조각(통합 절의 E12 조각에 (바)·(사)를 더하고 (다)·(마)를 조금 넓혔다. require가 끝난 뒤의 이 본문은 `task.wait` 없이 한 덩어리로 돌리고, 같은 덩어리 안에서 `root`를 지운다. `OreNode` 태그가 붙는 모델이 생기기 때문이다):

```lua
local tagBefore = #CollectionService:GetTagged("OreNode") -- Edit 기대 0
local tpl = Instance.new("Folder")
tpl.Name = "Tpl"
tpl.Parent = root
local model = Instance.new("Model")
model.Name = "Ore_" .. Config.Zones[1].oreIds[1] .. "_V1"
local part = Instance.new("Part")
part.Anchored = true
part.Parent = model
model.Parent = tpl
local nf = Instance.new("Folder")
nf.Name = "NodesCopy"
nf.Parent = root
N._deps = {
	clock = function()
		return T
	end,
	tables = PlayCopy,
	isStudio = false,
	templates = tpl,
	nodesFolder = nf,
	players = function()
		return {}
	end,
}
N._registerSlots({ { key = "K1", cframe = CFrame.new(0, -500, 0), zone = 1, band = "Entrance", forcedGrade = 1 } })
local rec = N._spawnInto(N._slot("K1"))
T = 49
N.damageNode(rec.id, rec.hp * 0.5, { userId = -101 })
local a = rec.alive == true and rec.deadAt == nil -- (가) 깨지 않은 타격 뒤에는 칸이 없다
T = 50
N.damageNode(rec.id, rec.hp + 1, { userId = -101 })
local b = rec.alive == false and rec.deadAt == 50 -- (나) 깬 시각이 그대로 적힌다(대입이라 정확히 같다)
M.Init({ NodeService = N, ZoneService = fakeS.ZoneService, ToolService = fakeS.ToolService })
local p5 = newPlayer()
clear()
T = 50 + G / 2
local r1, r2 = M.startMining(p5, rec.id)
local c = r1 == false and r2 == "NodeGone" and #sigs == 0 and fired[1] == "Idle/0/NodeGone" and M.getSession(p5) == nil -- (다) 가짜 기여자 -101 이 깼어도 조용하다
clear()
T = 50 + G + 0.01
M.startMining(p5, rec.id)
local d = #sigs == 1 and sigs[1] == "MINE_NONODE:dead" -- (라) 유예가 지나면 전처럼 신호
-- (바) 죽은 노드를 남이 다시 쳐도 죽은 시각이 바뀌지 않는다(유예를 다시 걸 수 없다. BASE C4-R02, RED C4-R01)
T = 50 + G / 2
local again = N.damageNode(rec.id, 1, { userId = -102 })
clear()
M.startMining(p5, rec.id)
local f1 = again == nil and rec.alive == false and rec.deadAt == 50 and rec.contributions[-102] == nil and #sigs == 0
clear()
T = 50 + G + 0.01
M.startMining(p5, rec.id) -- 다시 친 시각이 죽은 시각이 됐다면 여기서 조용했을 것이다
local f = f1 and #sigs == 1 and sigs[1] == "MINE_NONODE:dead"
-- (사) 슬롯에 사람이 서 있어 리스폰이 미뤄져도 죽은 시각은 그대로이고, 오래 죽은 노드는 신호다(BASE C4-R02 선택 사례를 받는다)
local respawnBefore = rec.respawnAt
T = respawnBefore + 0.01
N._deps.players = function()
	return { { UserId = -103 } }
end
N._deps.getParts = function()
	return { root = { Position = Vector3.new(0, -500, 0) } }
end
N._step(T)
local g1 = N.getNode(rec.id) == rec and rec.alive == false and rec.deadAt == 50 and rec.respawnAt > respawnBefore
N._deps.players = function()
	return {}
end
N._deps.getParts = nil
clear()
M.startMining(p5, rec.id)
local g = g1 and #sigs == 1 and sigs[1] == "MINE_NONODE:dead"
-- (마) 리스폰 뒤 옛 id 는 missing, 새 레코드에는 죽은 시각이 없다
local oldId = rec.id
local fresh = N._spawnInto(N._slot("K1")) -- 리스폰과 같은 함수
clear()
M.startMining(p5, oldId)
local e = N.getNode(oldId) == nil and fresh ~= nil and fresh.id ~= oldId and fresh.alive == true and fresh.deadAt == nil and #sigs == 1 and sigs[1] == "MINE_NONODE:missing"
root:Destroy()
local tagOk = #CollectionService:GetTagged("OreNode") == tagBefore
-- 돌려줄 값: a, b, c, d, f, g, e, tagOk (불리언만)
```

- (사)의 `N._step`은 리스폰 판정 한 번(`respawnStep`)이다. 깨진 모델을 지우고(사본 폴더 안), 가짜 사람(-103)이 슬롯 위에 있어 `tryRespawn`이 리스폰을 미루며 `respawnAt`만 바꾼다. 유예 상한이 일반 노드 리스폰 시간보다 짧아서 이때의 `startMining`은 `dead` 신호다. (사)가 기대와 다르게 '리스폰이 됐다'(레코드가 바뀜)로 나오면 고친 코드의 실패가 아니라 시험 전제(Tables.Play의 연기 값) 문제일 수 있으니 실패로 적지 말고 그 사실을 적어 PM에게 묻는다.
- 가짜 id -101·-102·-103·-200 아래는 실제 계정 번호가 아니다. `qaSetNodeHp`로는 시험하지 않는다(사본의 `isStudio = false` 문 때문에 늘 nil이라 아무것도 가르지 못한다, RED C4-R01).

E14 정적 검사(고친 Studio Source를 줄마다 읽는다. '주석을 뗀 줄'은 줄에서 `--`부터 끝까지를 떼고 센 것이다. 출력은 건수와 불리언만):

1. MiningService, 주석을 뗀 줄: `MINE_NONODE` 3줄(missing·dead·locked), 신호 인자 없는 `reject(P, Reason.NodeGone, now)` 1줄, `deadAt` 1줄(③ 안), `DEAD_NODE_GRACE` 1줄. 주석까지 세면 `MINE_NONODE` 4줄(지금과 같다. 8줄 머리 주석이 하나다), `DEAD_NODE_GRACE` 2줄(새 머리 주석이 하나다), `deadAt` 1줄.
2. NodeService, 주석을 뗀 줄: `deadAt` 1줄(706줄)이고 바로 앞 줄이 `rec.alive = false`다. `SetAttribute` 12줄, `removeAt` 2줄(둘 다 지금과 같다).
3. SecurityConfig: `DEAD_NODE_GRACE` 2줄(표 칸과 `range` 줄. 주석을 떼도 같다).
4. 세 파일 모두 `brokenAt` 0줄. 'TX' 바로 뒤에 'BEGIN'·'END'가 오는 표식 줄은 지금과 같다(MiningService는 `performHit`의 짝 2줄, NodeService·SecurityConfig는 0줄. 새 주석에는 0). `startMining` 본문(`function MiningService.startMining`부터 `function MiningService.stopMining` 전까지)에 `task.wait`·`WaitForChild`·`:Wait(` 0.
5. 미러를 고친 뒤 `git -C departments/dev diff --numstat -- src/ServerScriptService/Server/Services/MiningService.luau src/ServerScriptService/Server/Services/NodeService.luau src/ServerScriptService/Server/Security/SecurityConfig.luau`가 MiningService `8 0`, NodeService `1 0`, SecurityConfig `2 0`이다(더한 줄, 지운 줄. 다른 줄이 바뀌지 않았다는 증거다). SecurityConfig의 diff 본문은 보고에 붙이지 않는다(값이 들어 있다).
6. RT-57: 고친 세 스크립트 범위로만 전체 규칙을 돌려(W4-29) FAIL 0이고 `[목록]` 줄 수가 고치기 전에 잰 값과 같다. 판은 PM이 이번 실행에 알려 준 스캐너 상태 파일(`rt57-v13-status.txt`, W4-109·X-08)의 첫 줄이 'OK v1.3'이면 v1.3, 아니면 v1.2다. 어느 판이든 세 서버 스크립트의 기대는 같다(v1.3이 바꾸는 것은 클라이언트 `MiningFeedback`의 `digits8` 예외뿐이다). 미러로 읽은 어림: `[목록]`은 NodeService `readSpawns`의 `GetAttribute` 4줄(558~561줄. 새 줄이 그 뒤라 줄 번호도 그대로)이고 다른 둘은 0줄이다(Studio에서 돌려 보지 못했으니 고치기 전 값과 견준다). NodeService는 원래 `pivotTo`·`cframeAssign` 예외 경로지만 새 줄은 어느 규칙에도 닿지 않는다. 보고에 판을 적는다.
7. 서명: 세 스크립트의 '길이 · 줄바꿈 수 · crc32'가 Studio와 미러에서 같다(8장 (3)). MiningService·NodeService는 위 '고친 뒤 서명'과 같다. 미러는 Edit 도구로 고치고 UTF-8(BOM 없음)·LF, 끝 줄바꿈은 Source와 같게 한다(지금 세 파일 모두 줄바꿈 하나로 끝난다).
8. 끝 점검: `ServerStorage.__SelfCheck_S`가 없고, `OreNode` 태그 수가 시작 때와 같고(Edit 기대 0), `shared.__RT57_S`가 nil이다.
9. 클라이언트 복제 컨테이너에 유예 이름 0(새, RED C4-R02): 아래 조각으로 `ReplicatedStorage`·`ReplicatedFirst`·`StarterPlayer`·`StarterGui`·`StarterPack`·`Workspace` 아래 모든 스크립트 Source를 주석까지 글자 그대로 찾는다. 기대 `grace` 0, `deadAt` 0. RT-57 `clientTokens`의 `GRACE` 규칙은 앞 글자가 `_`이면 맞지 않아 `DEAD_NODE_GRACE`를 못 잡고 `deadAt`은 금지 토큰이 아니어서 이 검사로 막는다. 4c의 다른 단위는 이 두 이름을 쓰지 않으므로 그들이 고치는 중에 돌려도 기대는 같다.

```lua
local t0 = os.clock()
local scanned, nGrace, nDead = 0, 0, 0
for _, svcName in { "ReplicatedStorage", "ReplicatedFirst", "StarterPlayer", "StarterGui", "StarterPack", "Workspace" } do
	for _, inst in game:GetService(svcName):GetDescendants() do
		if os.clock() - t0 > 10 then
			error("watchdog: client name scan")
		end
		if inst:IsA("LuaSourceContainer") then
			scanned += 1
			local s = inst.Source
			if string.find(s, "DEAD_NODE_GRACE", 1, true) ~= nil then
				nGrace += 1
			end
			if string.find(s, "deadAt", 1, true) ~= nil then
				nDead += 1
			end
		end
	end
end
return { scanned = scanned, grace = nGrace, deadAt = nDead } -- 기대 grace 0, deadAt 0(scanned 는 참고)
```

**확인 Play로 넘길 것**(4c 독립 검수 → PM 저장 뒤의 확인 Play. 묶음은 W4-112의 V1~V5이고 실행 계획은 `play-plan.md`다. 지연 설정은 그 묶음이 Play를 끈 Edit에서 넣고 회차가 끝나면 0으로 되돌려 읽는다, W4-04·W4-63. 정직한 회차·QA 회차·적대 시험은 서로 다른 Play다, T18-C02·C4-S14. C4-19가 같은 빌드에 들어가므로 아래 비율·15초 값은 넓힌 뒤 기준으로 읽고, C4-19의 신호 판정과 C4-14의 값은 같은 빌드에서만 잰다, C4-W04. `testLogDump`는 `{ userId = <자기 UserId> }`로 부르고 그 `dump`의 `counts.stop_NodeGone`을 읽는다. UserId는 코드 안에서만 쓰고 돌려주지 않는다, W4-98 ①)

1. P1 첫 부팅(묶음 V1a 1번): S를 고친 뒤 첫 Play의 Server 출력. 기대: BootCheck fail 0, '보안 설정 검사 실패' 오류 줄 0, 서비스 14개, `[SMT][Node][I] nodes ready nodes=192 slots=192`(`assertValid()`가 새 키와 `range` 줄을 통과).
2. P2 지연 0.25 한 방 홀드(QA 회차, W4-62 검수 ①, W4-79·W4-84 ③의 검수 ④⑤. 묶음 V3a 6번): 새 Mock 프로필, QA `setTier`로 곡괭이 2단계, 입구 무리 (30, −50.1)에서 R2 15초 홀드 3번(사이에 `clearBag`). 홀드마다 앞뒤로 `state.sec.totals.MINE_NONODE`, `state.remote.handled.MineStart`·`dropped`, `sessionMetrics.nodesBroken`(깬 노드 N), `counts.stop_NodeGone`을 읽어 차이를 적는다. 0.1초 표본으로 '사거리 안에 살아 있는 노드가 있는데 서버 `state.mining.active`가 false'인 구간이 1초 넘게 이어진 횟수와 그때 사거리 안 살아 있는 노드 수(QA `nodes`)를 적는다. 기대:
   - `MINE_NONODE` +0(통과 기준은 합 5 이하, G-16 상한), `[SEC] MINE_NONODE` 줄 0, `dropped` 0.
   - `stop_NodeGone`은 홀드마다 N − 1 근처로 는다(경합이 실제로 났고 조용해졌다는 증거). 늘지 않은 홀드는 경합이 안 난 것이라 통과로 세지 않고 지연 0.15로 한 번 더 한다(묶음 V3a 10번).
   - `MineStart`/N은 (2N − 1)/N 근처이고 2 이하다(원인 경로 확인용. C4-19로 홀드당 N이 커져 T18 F의 1.74보다 2 쪽으로 조금 오르는 것이 정상이다. 2를 넘으면 대상 깜빡임 같은 클라이언트 원인을 적는다, X-18 ③·X-21).
   - 15초당 깬 노드 수를 P3(지연 0) 값과 나란히 적는다(지연 0보다 적은 것은 알려진 한계 VT18-08, W4-99). 1초 넘는 빈 구간이 홀드마다 나면 적고 PM·정보보안팀이 정한다(4c에서 클라이언트를 고치지 않는다, W4-79·W4-84 ③).
   - 표: 4c 전 T18 F 값(15분 `MineStart` 232·깬 노드 133(1.74)·`MINE_NONODE` 83, 지연 0 1회차 108·100(1.08))과 나란히 적는다. 서버만 고쳤으므로 비율과 `stop_NodeGone`이 줄지 않는 것이 정상이다. 넓힌 뒤 값이라 T18 F 값과 직접 견주지 않는다(BASE R.3.5).
3. P3 지연 0 기준선(W4-62 검수 ②. 묶음 V1a 5번, C4-19 P1과 같은 홀드): P2와 다른 Play(지연 0), 곡괭이 2단계로 R2 12~15초 홀드 2번. 기대: `MINE_NONODE` 0, `stop_NodeGone` 0 근처, `MineStart` 처리 수 ≈ 깬 노드 수(두 번째 전송 없음. T18 1회차 1.08), 신호·드롭·오류 0. 15초당 깬 노드 수와 1초 넘는 빈 구간 수를 적는다(P2와 견줄 기준선이고 넓힌 뒤 값이다).
4. P4 지연 0.25 정직한 15분 다시(G-16 2회차, W4-63. 묶음 V3b. V5a·V5b가 통과한 뒤에만 한다, W4-74·W4-112): 새 Mock 프로필, 값을 바꾸는 QA 0. 기대: `MINE_NONODE` 5 이하(기대 0), G-16 상한표의 나머지 줄은 T18 F Play 4처럼 통과, 코인 정산 정확, `OreGained` = `NodeBroken` = `nodesBroken`, Client `MineState Mining` 수 ≈ 깬 노드 수. 더 적을 것:
   - `MineStart`/깬 노드 비율과 `stop_NodeGone`을 고치기 전 값(T18 F Play 4: 1.74, 83)과 나란히 적는다. 서버만 고쳤으므로 둘이 줄지 않는 것이 정상이다. `MINE_NONODE`만 보고 '원인이 없어졌다'고 적지 않는다(W4-84 ③, RB-13). `stop_NodeGone`이 깬 노드 수를 크게 넘으면 클라이언트 쪽 원인을 적는다(SEC-D 1.5).
   - 15초당 깬 노드 수(세션 평균)는 넓힌 뒤 기준선으로 남긴다(T18 F 값과 견주지 않는다).
   - 창 상태(15fps인지)와 Client의 1초 `RenderStepped`·`Heartbeat` 횟수를 시작·중간·끝에 적고, 15fps 회차의 `MINE_*`·`REMOTE_*` 신호는 프레임 탓으로 넘기지 않고 하나하나 원인을 적는다(BASE C4-R15 (가)(나), W4-96). F-01 판정(`MINE_NONODE` 5 이하)에는 15fps를 받는다(BASE R.5, RED 7장 4).
5. P5 정보보안 재현(W4-62 검수 ③, W4-74, W4-109 Q-06 ①. 묶음 V5b, 적대 시험 Play, 지연 0, Enforce 모드 revert. 정보보안팀 에이전트가 하고 차례는 BASE R.6.1이다): 사례마다 앞뒤로 `state.sec.totals`, `state.remote`(handled·dropped), `state.mining`(active·nodeId), 가방, 코인을 읽는다. 유예·버킷·시각 값은 정보보안 검토 파일에서 읽고 보고에는 '유예 안', '버킷 안'과 건수·PASS·FAIL만 적는다(BASE C4-R03, C4-S12). 시작 전에 QA `setTier`(곡괭이 2단계)를 두고 QA `teleport` 뒤 2초 넘게 기다린다(서버 teleport 뒤 건너뛰기 구간 밖에서 시작한다).
   - (가) V-109·RT-109(SEC-D 1.9, BASE R.6.2): Client 데이터모델에서 `ReplicatedStorage.Remotes.MineStart:FireServer(id)`로 보낸다. 노드 id는 근처 `Workspace.Nodes`의 `NodeId` 속성에서 읽고 8자리 이상 숫자를 글자로 쓰지 않는다. (a) 근처 노드 A를 정상으로 깨고 `NodeBroken(A)`를 받은 즉시(유예 안) A로 1회 → `MINE_NONODE` +0, Client `MineState` `Idle 0 NodeGone` 1번, 가방은 A를 깬 몫 +1뿐 (b) 같은 id로 유예가 지난 뒤·리스폰 전에 1회(시각은 검토 파일 1.9절) → +1(`dead`) (c) 그 슬롯이 리스폰한 뒤 옛 id로 1회 → +1(`missing`). 리스폰은 QA `forceRespawn { id }`로 만들거나 QA `nodes`로 확인한다(시험자가 슬롯 가까이 서 있으면 자리 점유 연기로 리스폰이 미뤄져 옛 id가 `dead`로 남는다) (d) 발급된 적 없는 큰 id(식 `2^31 - 1000`으로 만든다)로 1회 → +1(`missing`), `REMOTE_BADARGS` +0(검증기 범위 안) (e) 버킷이 찰 만큼 쉰 뒤 다른 노드 E를 정상으로 깨고 `NodeBroken(E)`를 받은 즉시 한 프레임에 E로 30회 → `handled.MineStart` 증가 + `dropped.MineStart` 증가 = 30, 처리된 것은 버킷 안(건수 기대는 검토 파일 1.9절), 처리된 호출의 `MINE_NONODE` +0, `REMOTE_RATELIMITED` 증가 = 드롭 수, `REMOTE_FLOOD` +0. 모든 사례에서 세션 미생성(`state.mining.active` false), 가방·코인 그대로(정상으로 깬 몫 말고). 같은 Play의 RT-13은 (d)로, RT-15(죽은 노드, 신호는 요구하지 않는다)는 (b)로 갈음한다.
   - (나) RT-14(원거리 살아 있는 노드 → `MINE_FAR`, 세션 0)와 RT-12(킵얼라이브가 끊기면 검토 파일 4.3의 시간 뒤 세션이 끝난다).
   - (다) RT-99(새, BASE C4-R02·SR-08. 바뀐 `damageNode` 파괴 가지의 같은 틱 이중 파괴): QA `forceHit` 한 번에 깨지는 노드 N(V5b는 곡괭이 2단계라 hp가 가득인 돌이면 된다. QA `nodes`로 hp를 본다)에 Server 데이터모델의 한 `execute_luau` 안에서 QA `forceHit { nodeId = N, times = 1 }`을 양보 없이 두 번 이어 부른다(`times = 2`는 첫 파괴에서 멈춰 이 경우를 만들지 못한다, VT18-15). 기대: 첫 호출 broke·paid, 둘째 호출 hits 0·`stopped = "NodeGone"`, 보상 1회(가방 +1), Client `NodeBroken` 1번, QA `nodes`의 dead와 respawnIn은 첫 파괴 때 한 번 정해지고 둘째 호출 뒤에도 그 기준으로 줄어든다.
   - (라) V-16·RT-16(시작·중지 번갈아, A↔B 번갈아, 각 10초. 한 방이라 유예 안 죽은 노드가 섞인다): 타격 수가 검토 파일 4.3의 식 이하, 속도 제한 그대로.
   - (마) V-05·RT-05와 V-102·RT-102(`MineStart` 몰아 보내기): 버킷을 넘으면 드롭, 많이 넘으면 `REMOTE_FLOOD` 그대로(유예가 속도 제한을 비켜 가지 않는다). V-102는 모드를 바꾸므로 V5b의 맨 끝이다(BASE R.6.1).
   - (바) V-06~V-10 일부(`MineStart`의 문자열·`true`·표·`nil`·`0/0`·`1/0`·음수·0·`2^31`·인자 둘): `REMOTE_BADARGS` 그대로, 세션 0, 오류 0.
   - (사) V-110·RT-110(새, RED C4-R03. V5b에 넣을지는 PM이 정한다. 권고는 넣는다): (a) Server에서 QA `forceHit { nodeId = X, times = <깨질 만큼>, userId = -101 }`로 노드 X를 깨고, 시험자는 X에서 40스터드 넘게 떨어진 채 깬 즉시(유예 안) Client에서 `MineStart(X)` 1회 → `NodeGone`, 신호 0(죽은 노드는 거리·이동 검사를 하지 않는다. 4c 전 순서 그대로, Edit E15) (b) 같은 프레임에 살아 있는 먼 노드 Y로 `MineStart(Y)` 1회 → `OutOfRange` + `MINE_FAR` +1 (c) X가 죽은 뒤 잠시 뒤 Server에서 QA `forceHit { nodeId = X, times = 1, userId = -102 }`를 다시 불러(hits 0, `stopped = "NodeGone"`) 처음 죽은 시각 기준으로 유예가 지난 뒤(시각은 레드팀 검토 파일 5.1절) `MineStart(X)` 1회 → `MINE_NONODE` +1(`dead`. 다시 쳐도 유예가 늘지 않는다, Edit E12 (바)) (d) 근처 노드 Z를 정상으로 깨고 그 슬롯 위에 서서 리스폰을 미룬 채 그 등급 리스폰 시간이 지난 뒤 `MineStart(Z)` 1회 → `MINE_NONODE` +1(`dead`. 연기는 죽은 시각을 바꾸지 않는다, Edit E12 (사)). 모든 사례에서 세션 미생성, 가방·코인 그대로, `MOVE_*` +0.
   - 판정: 한 사례라도 기대와 다르면 V5는 실패다. W4-74·W4-112대로 정직한 2회차(P4)와 T18M 게시를 하지 않고 PM·정보보안팀이 정한다(BASE C4-R16). 결과 값은 security 레포 기록에만 숫자로 남긴다. (다)와 (사)는 V5b의 '구현 전 검토 2가 적은 새 벡터'(그 묶음 8번)로 PM이 넘긴다.
6. P6 남이 내 대상을 깬 경우(QA 회차, 지연 0.15, W4-109로 넣는다. 묶음 V3a 9번): 곡괭이 1단계(돌 두 타)로 노드 N을 R2로 캐다가 QA `nodes`로 N의 hp가 한 번 줄어든 것을 본 직후 Server에서 QA `forceHit { nodeId = N, times = 1, userId = -101 }`로 깬다. hp가 가득인 새 노드로 3번 되풀이한다. 기대: `MINE_NONODE` +0(T18 F Play 2의 같은 시험은 +2), 클라이언트는 다음 노드로 넘어간다, 보상 모드는 LastHit 그대로(바꾸지 않는다). 실제 2인은 T19 G-25다.
7. P7 정적·허용 목록(새. 묶음 V5a, 정보보안팀): 4c 끝의 서버 뿌리 전체 RT-57에서 S의 세 스크립트는 FAIL 0이고 S가 더한 `[목록]` 줄은 0이다. 클라이언트 복제 컨테이너의 `DEAD_NODE_GRACE`·`deadAt` 0개(E14 9의 조각, RED C4-R02, RP-V5-09). 허용 목록 v0.4 비교 두 번에서 `unlisted` 0(`deadAt`은 서버 표 칸이라 속성·인스턴스가 생기지 않는다, C4-S11).
- 4c 확인 Play 밖으로 넘기는 것(W4-84 ①): T18M과 그 뒤 테스트용 게시본(T19·T20 실기기)에서 `MineStart`/깬 노드 비율과 `MINE_NONODE`·`stop_NodeGone`을 TestLog 레코드(플레이어별 `counts`·`sec`)로 읽는다. 실폰에서 `MINE_NONODE`가 남으면 정보보안팀이 유예 값을 다시 정한다(값은 W4-109의 자리에만). 2인 회차의 남이 내 대상을 깨는 경우는 T19 G-25다(SEC-D 1.8 P5).

**지킬 것(깨뜨리면 안 되는 주 경로와 그 확인)**

- 살아 있는 노드의 시작·킵얼라이브·노드 바꾸기(⑦)와 타격 루프(`stepPlayer`)·파괴 블록(`performHit`)은 손대지 않는다. 확인: E9 첫 호출, E10, P4(코인 정산, `OreGained` = `NodeBroken` = `nodesBroken`, `Mining` 수 ≈ 깬 노드).
- 신호를 올리는 다른 경로는 그대로다: 없는 id(`missing`), 존 잠김(`locked`, `Reason.Error`), 유예가 지난 죽은 노드(`dead`), 거리(`MINE_FAR`), 핸들러 앞의 속도 제한. 확인: E4·E5·E11·E15 (나), E12 (라)(바)(사)(마), E14의 줄 수, P5 (가)(b)~(e)·(나)·(마)·(사).
- 검사 순서: ③이 ④ `verifyNow`·⑥ 거리보다 앞인 지금 순서 그대로다. 죽은 노드는 거리·이동 검사를 하지 않고 살아 있는 노드는 그대로 받는다. 확인: E15, P5 (사)(a)(b).
- 닫힌 쪽이 기본이다: 죽은 시각이 없거나 유한하지 않거나, 경과가 음수이거나, 유예 키가 없거나 0 이하·NaN·무한이면 신호를 올린다. 확인: E6~E8. 앞으로 `alive = false`를 쓰는 새 코드는 `deadAt`도 같이 쓴다(C4-F04, 코드 리뷰 항목).
- 죽은 시각은 노드마다 한 번만 적히고 다시 치기·리스폰 연기로 바뀌지 않는다. 확인: E12 (바)(사), P5 (다)(사)(c)(d).
- 응답 모양: 유예 안팎 모두 `MineState("Idle", 0, "NodeGone")` 한 번, 세션이 있으면 끝냄, `stop_NodeGone` +1, 반환 `(false, "NodeGone")`이다. 확인: E1·E4·E9.
- 부팅: `SecurityConfig.assertValid()`가 통과한다. 확인: E13(`validate()` 빈 목록), P1.
- 노드 속성 아홉 개와 복제: `deadAt`은 서버 표 칸이고 속성·이름이 아니다. 확인: E14 2(NodeService `SetAttribute` 줄 수 그대로), E14 9(클라이언트에 이름 0), P7(허용 목록 unlisted 0).
- 리스폰: `removeAt`·`respawnAt`·`spawnInto`·`tryRespawn`은 그대로다. 확인: E14 2(`removeAt` 2줄 그대로), E12 (사)(마).
- 시계: 죽은 시각과 판정 시각은 같은 `Core.Clock`이다(시험은 같은 가짜 시계, C4-F03). QA `advanceTime`이 시계를 옮기면 그 사이 판정이 유예 밖으로 갈 수 있다(신호 쪽이고 QA 회차에서만 생긴다).
- 비용: 죽은 노드 가지에서만 표 읽기 두 번과 뺄셈이 는다. 양보는 없다.
- 기록이 줄어드는 것은 받아들인다: 유예 안 거절은 `[SEC]` 줄·totals·점수·`Data.Security.Flags`에 남지 않고 TestLog `stop_NodeGone`에만 남는다. 남는 위험(남이 내 대상을 깰 때 왕복이 아주 크면 정직한 `MINE_NONODE`가 가끔 남는다, 클라이언트 버그나 유예 안 죽은 노드를 겨누는 봇이 몰아 보내도 `MINE_NONODE`로는 안 보인다)은 SEC-D 1.5와 BASE SR-09대로 받아들이고 P2·P4의 `stop_NodeGone`으로 본다. 라이브에서 조용한 거절을 세는 칸은 T19 사전 검토의 후보다(BASE R.8 4).

**정보보안 조건**(이 행에 걸린 것. 숫자 값은 정보보안 검토 파일에만 있다)

| 조건 | 내용 | 이 절에서 지키는 곳 |
|---|---|---|
| C4-F01 범위 | 바꾸는 곳은 세 자리뿐. ②의 `missing`, `locked`, ④~⑦, `reject`·`endSession`·`sendIdle`, `stepPlayer`, `performHit`, 신호 이름·`d` 문자열은 그대로. '클라이언트를 고치지 않는다'는 S 단위의 범위로 읽는다(TargetSelector는 C4-19가 고친다, W4-111) | 맡은 경로, E14 1~5, diff `8 0`·`1 0`·`2 0` |
| C4-F02 SecurityConfig 예외 | `Mining`에 키 하나와 `validateConfig` 한 줄만. 다른 Security 파일 0(W4-109 Q-01 ①) | 바꿀 내용 (4), E14 3·5 |
| C4-F03 시계 | 죽은 시각과 판정 시각은 같은 `Core.Clock`. `respawnAt`·`os.clock()`·클라이언트 값으로 재지 않는다 | 바꿀 내용 (2)(3), E12(같은 가짜 시계) |
| C4-F04 닫힌 쪽 기본 | 죽은 시각 없음·유한하지 않음·경과 음수·키 없음이나 0 이하면 신호 | E6~E8 |
| C4-F05 세지 않기 | 새 신호·TestLog 키·SessionMetrics 키·로그 줄·속성 0(W4-84 ②) | 더해도 되는 새 이름, E14 2·9 |
| C4-F06 값 보관 | 값은 SecurityConfig Source와 미러(dev), security 레포 검토 파일에만(W4-109). 공개 Config·속성·리모트·응답·로그에 싣지 않는다 | 보안 값 문단, Edit 출력은 불리언만 |
| C4-F07 RT-57 | 고친 세 파일 FAIL 0, 기대 목록 줄 수가 늘지 않는다 | E14 6, P7 |
| C4-F08 확인 | Edit 사례 모두 기대대로, 부팅 `assertValid()` 통과, 확인 Play | E1~E15, P1~P7 |
| C4-F09 문서 | 문서 갱신은 4c 뒤 PM·정보보안팀이 한다 | 아래 '맞물리는 것' |
| C4-S02·C4-S03 | 새 길 0(예외는 이 절의 새 이름 둘), 서버 권한 그대로(예외 C4-F02) | 더해도 되는 새 이름, 맡은 경로 |
| C4-S10 | RT-57 FAIL 0, 'TX' 표식 규칙 | E14 4·6 |
| C4-S12 | 비밀 값과 계정을 보고·문서에 옮기지 않는다 | 보안 값 문단, 가짜 id는 음수 |
| C4-S13 | Edit만, Play·저장·게시 0, 서버 사본은 `Init(가짜 S)`만, 실제 플레이어 0 | Edit 확인 사례 머리 |
| C4-S14 | 정직한 회차와 적대 시험은 다른 Play, 지연은 묶음이 넣고 0으로 되돌린다 | 확인 Play 머리 |
| BASE C4-R01 | 범위·값·한 번의 `multi_edit`·diff 줄 수 | 고치는 순서 4, E14 5 |
| BASE C4-R02 | E12 (바)(같은 id로 다시 쳐도 nil, `deadAt` 그대로), 선택 (사)(리스폰 연기에도 `deadAt` 그대로), V5에 RT-99 | E12 (바)(사), P5 (다) |
| BASE C4-R03 | 보고·노션·hq·Edit 출력에는 키 이름과 불리언·건수만. SecurityConfig diff 본문을 붙이지 않는다 | 보안 값 문단, E14 5 |
| BASE C4-R12 | PM 저장 전에 `__SelfCheck_*`·`shared` 키 0 | 고치는 순서 10, E14 8 |
| BASE C4-R15·C4-R16 | 15fps 정직한 회차의 기록과 원인 적기, V5가 모두 막혀야 통과 | P4, P5 판정 |
| RED C4-R01 | E12 (바): 죽은 노드를 다시 쳐도 `damageNode`가 nil이고 `deadAt` 그대로, 유예 안 시작은 조용 | E12 (바) |
| RED C4-R02 | 클라이언트 복제 컨테이너 Source(주석 포함)에 `DEAD_NODE_GRACE` 0, `deadAt` 0 | E14 9, P7 |
| RED C4-R03 | V-110·RT-110을 V5에서 돌린다(PM이 정한다) | P5 (사) |

**부딪히는 점**

- 같은 파일의 다른 행: 없다. 4c에서 MiningService·NodeService·SecurityConfig를 고치는 행은 C4-14뿐이고, 같은 절의 다른 단위도 없다.
- C4-19(CA3, `TargetSelector`): 서 있을 때 한 홀드에 캐는 노드 수가 늘어 세션의 `MineStart` 총수와 `stop_NodeGone`이 는다. 노드마다의 전송 규칙(다른 노드 0.2초, 같은 노드 킵얼라이브)은 그대로라 '늦은 두 번째 `MineStart`가 유예 안에 닿는다'는 이 고침의 전제도 그대로다(X-21, BASE R.2.5). P2·P4의 기대는 같은 빌드에서 깬 노드 N 기준으로 읽는다.
- 저장 규칙(PM, X-23·C4-W04): S가 검수에서 fail이거나 C4-14를 되돌리면 CA3도 `standing` 식을 false로 되돌린 뒤 저장한다(또는 둘 다 다음 묶음으로 미룬다). C4-19는 C4-14의 유예가 있어야 정직한 신호가 0이다. S 단위가 할 일은 없다.
- CA2(C4-06)의 선택 Edit 버킷 모의는 BASE C4-R09가 SecurityConfig 사본에서 `Rate.Remotes.Sell`만 읽도록 허락했다. S는 SecurityConfig의 두 편집을 한 번의 `multi_edit`로 넣으므로 그 사본이 반쯤 고친 Source를 읽지 않고, S가 바꾸는 칸과도 겹치지 않는다.
- 정보보안 단위 SC(RT-57 v1.3): v1.3이 바꾸는 것은 클라이언트 `MiningFeedback`의 `digits8` 예외뿐이라 S의 세 서버 스크립트 결과는 판과 상관없이 같다.
- CA1·CB·CC·D1·D2: 이 세 파일을 고치지 않는다. 통합 절 CA·CB·CC·D·C4-19의 시험 코드에는 이 세 모듈의 사본을 require하는 곳이 없다(위 CA2의 선택 모의만 SecurityConfig 사본을 읽을 수 있다).
- 클라이언트 `MiningController`(같은 노드 중복 `MineStart`의 뿌리)는 4c에서 아무도 고치지 않는다(W4-62·W4-109 Q-04). 고치려면 `MineState`의 `Idle`에 끝난 노드 id를 싣는 페이로드(계약) 변경이 필요하다.
- B-02(W4-39·W4-80·W4-83, ④ `verifyNow`의 `OutOfRange`)는 4c에 넣지 않았고, 이 고침은 ③만 바꾸므로 줄이 겹치지 않는다.
- SecurityConfig: T18-C07과 4c 공통 조건 C4-S03의 'SecurityConfig를 바꾸지 않는다'와 부딪힌다. 이 행만 예외다(C4-F02, W4-109 Q-01 ①).
- NodeRecord: 계획 4.4(`docs/plans/phase1-plan.md` 573줄)의 NodeRecord 칸 목록에 없는 칸을 더한다. PM이 승인했고(W4-109 Q-02 ①) 4c 뒤 문서 고침이 따른다.
- 이름: 클라이언트 `MiningFeedback`에 지역 표 `brokenAt`이 있다. 서버 칸은 `deadAt`으로 해서 헷갈리지 않게 한다(서버 코드에 `brokenAt` 0줄).

#### S가 다른 작업·문서와 맞물리는 것(이 절에서 고치지 않는다)

- PM(4c 뒤 문서 묶음, hq): `docs/plans/phase1-plan.md` 4.4의 NodeRecord 줄(573줄)에 `deadAt: number?`(서버 전용, `damageNode`가 깰 때 한 번 쓴다)를, 4.6 SecurityConfig 표의 Mining 줄에 `DEAD_NODE_GRACE`(키 이름만, 값은 security 레포)를 더한다. 웨이브 3 결정 2.4의 `MineStart` 줄은 '죽은 노드로 온 `MineStart`의 `MINE_NONODE`는 `DEAD_NODE_GRACE`가 지난 뒤만'으로 읽는다고 기준 문서에 적는다(C4-F09).
- 정보보안팀(security 레포, 4c 뒤): 기준서 §4.8 한 줄과 §9.2 `MINE_NONODE` 정의(W4-79), 레드팀 계획 벡터 표 v1.2에 V-109·RT-109 줄(SEC-D 1.9절)을 더한다. PM이 넣기로 하면 V-110~V-113·RT-110~RT-113과 rt57 v1.4 후보(`_GRACE`처럼 접두가 붙은 금지 토큰 세기)도 같이 적는다(RED C4-R15). SEC-D C4-F01의 '클라이언트(MiningController·TargetSelector)는 고치지 않는다'에 '(TargetSelector는 C4-19가 고친다)'를 붙인다.
- PM: 정보보안 검토 파일 `reviews/2026-12-05-wave4c-prereview.md`는 지금 security 레포에 있으나 아직 커밋되지 않았다. 고치기 워크플로에 `secReviewPath`로 이 파일을 넘긴다(기본 이름 `2026-11-22-…`와 맞지 않는다, X-22). BASE·RED를 그 끝에 붙여도 S가 읽는 1.3절·1.6절은 그대로다.
- PM(확인 Play 묶음): 위 P1~P7을 `play-plan.md`의 묶음에 넣는다(V1a 1·5번, V3a 6·9·10번, V3b, V5a, V5b). P5의 RT-99와 V-110은 V5b 8번의 '새 벡터'로 넘긴다. 10장 S 절의 '확인 Play로 넘길 것'이 `play-plan.md`와 다르면 이 절을 따른다.
- PM(4c 끝 전체 RT-57 스캔): S가 더하는 `[목록]` 줄은 0이다. 서버 뿌리의 기대 목록 줄 수(v1.2 36 / v1.3 37)는 S 때문에 바뀌지 않는다.
- PM(저장 전, BASE C4-R12): `ServerStorage.__SelfCheck_S`·`__SelfCheck_VS`와 `shared.__RT57_S`·`__RT57_VS`가 0인지 본다.
- 다음 고치기 후보(4c 밖, 이월 목록): 클라이언트 `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningController`의 `_newMachine.onMineState`가 노드 id 0인 `Idle`을 가장 최근 `sentNode`의 끝으로 보는 것(같은 노드 중복 `MineStart`의 뿌리, 다음 계약 개정 후보, W4-109 Q-04·W4-100), 라이브에서 조용한 죽은 노드 거절을 세는 칸(BASE SR-09, T19 사전 검토), 서버가 다음 노드를 이어 주지 않아 지연에서 노드마다 왕복만큼 쉬는 것(VT18-08, W4-99).

#### PM 판정으로 닫힌 질문(통합 절의 'PM이 정할 것')

- Q-01 SecurityConfig 예외: ①(C4-14만 예외, 키 하나와 validate 한 줄). W4-109.
- Q-02 죽은 시각의 출처: ①(`NodeService.damageNode`에 `rec.deadAt = now`, NodeRecord 칸 하나). W4-109. 그래서 통합 절의 'PM이 Q-02에서 ②를 고를 때만 바꿀 것'(`removeAt − brokenLinger` 대안과 그 Edit 기대)은 지웠다. 쓰지 않는다.
- 값의 자리: 기준 문서·보고·노션·hq 계획에는 키 이름만, 값은 SecurityConfig Source와 그 미러(dev 레포), security 레포 검토 파일에만. W4-109(W4-84 ②).
- 고치기 워크플로 인자: 검토 파일은 security 레포 `reviews/`에 있다(커밋 전). `secReviewPath`로 넘기는 일은 PM 몫이다(X-22). 파일이 없으면 S는 SecurityConfig를 고치지 않고 멈춘다.
- Q-04 클라이언트 중복 `MineStart`: 4c에서 고치지 않고 다음 계약 개정 후보로 적는다. W4-109.
- Q-06 V-109·RT-109: 4c 확인 Play의 적대 시험 Play(V5b)에서 돌린다. W4-109.
- P6(남이 내 대상을 깬 경우, 지연 0.15 QA 회차): 확인 Play에 넣는다(V3a 9번). W4-109.

#### 이 절을 쓰며 확인하지 못한 것

- Studio를 쓰지 않았고 Luau 조각을 돌려 보지 않았다. 준비 조각·E12 조각·E14 9의 조각은 미러 코드를 읽어 맞춘 것이다.
- 클라이언트 이벤트 순서(속성 핸들러가 `MineState` 핸들러보다 먼저 도는지)는 Play로 보지 않았다. 서버 유예는 순서와 상관없이 늦은 도착 전부에 듣는다. P2의 `MineStart`/깬 노드 비율로 이 경로를 확인한다.
- RT-57 `[목록]` 줄 수(NodeService 4줄)는 스캐너 규칙 표와 자체 시험 사례로 짐작한 값이다. 고치기 전에 잰 값과 견주는 것이 기준이다.
- 고친 뒤 서명(MiningService·NodeService)은 이 절의 코드 블록 글자를 미러 사본에 넣어 잰 값이다. Studio의 `multi_edit`가 글자를 바꾸지 않는다는 것은 확인하지 못했다(다르면 줄마다 crc32로 찾는다).

### 10.5 D 게이트 탑 막기와 상점 카드·배너 글자 고치기 (최종본)

이 절은 디자인팀 리드(작업 FINAL-D)가 통합 절(INT-D가 쓴 `sec10-D.md`, 12-05 02:07, 1991줄)을 바탕으로 아래를 반영해 쓴 최종본이다. 다시 설계하지 않았다. 레포·Studio는 쓰지 않았고, 코드와 문서 고침은 레포 밖 사본에 적용해 앞 글이 한 번씩만 있는지, 결과 서명과 문서 확인이 맞는지 확인했다(`pm9/c4/_finald/`).

- PM 판정: W4-69~W4-80(`pm-decisions-1205.md`), W4-105~W4-112(`pm-decisions-1205b.md`), 기준 문서 9.9의 W4-81~W4-113 가운데 이 절에 걸린 것(W4-78·W4-88·W4-91·W4-92·W4-93·W4-99·W4-102·W4-108·W4-112). **이 절의 질문 셋은 W4-108이 모두 답했다**(배너 제목 (A), 실폰 캔버스·토스트 겹침 (A), 이 절에 넣지 않은 문서 (A)). 그래서 통합 절 끝의 'PM에게 물을 것'(1986~1990줄)은 지운다.
- 끝 검수 행 보완(`recon-rows.md`): RB-01(단위마다 임시 이름), RB-02(UI 점검의 'StarterGui 속성' FAIL 1은 예상값), RB-14(`99_validate`의 두 단 오르기 검사, W4-108이 받음), RB-15(검수 기준과 카메라 자리), RB-16(문서. W4-102·W4-108이 정한 범위만).
- 정보보안 검토 셋: SEC-D 설계(security 레포 `reviews/2026-12-05-wave4c-prereview.md`의 3장·4장), 기준 대조 BASE(`wave4c-prereview-base.md`), 공격자 눈 RED(`wave4c-prereview-redteam.md`). 두 검토 파일의 조건 번호(C4-R01~)는 파일마다 따로 매겼으니 이 절은 'BASE C4-R11'·'RED C4-R08'처럼 파일 이름을 붙여 적는다.
- 작업 사이 맞물림 검토(`cross.json`): X-03·X-04·X-05·X-06·X-07·X-10·X-17과 unitChanges 7·8.

**읽는 법**

- 구현 에이전트(D1·D2)와 그 검수(VD1·VD2)는 이 파일과 통합 절 파일 `C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/pm9/c4/sec10-D.md` 둘만 읽는다. 이 파일이 통합 절과 다르면 이 파일이 이긴다. 이 파일이 '통합 절 그대로'라고 한 곳은 통합 절의 글을 그대로 따른다. 줄 번호는 통합 절 파일의 줄 번호다.
- **정보보안 판정**: 이 절의 행 넷 가운데 no-go는 없다(SEC-D 조건부 승인. BASE: C4-15·C4-18 go-with-conditions, C4-16·C4-17 go. RED: C4-15 go-with-conditions, C4-16·C4-17·C4-18 go). 보류 행은 없다.
- **시험 코드 번호**: 통합 절 파일의 Lua 시험 코드에 아래 번호를 붙인다. '그대로'는 통합 절 파일의 그 블록을 쓴다. '바뀜'은 이 파일에 전부 적은 코드를 쓰고 통합 절의 같은 블록은 쓰지 않는다.

| 번호 | 통합 절 파일 줄(코드 블록) | 무엇 | 단위 | 이 파일 |
|---|---|---|---|---|
| 시험 코드 1 | 69~102 | 맵 실행기 | D1 | 바뀜(단위 폴더 이름) |
| 시험 코드 2 | 106~122 | crc32 함수 | D1·D2 | 그대로 |
| 시험 코드 3 | 126~144 | F1 UI 검증 기본 실행 | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 4 | 148~182 | F2 UI 덤프 구역 지문 | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 5 | 301~359 | C4-15 E2 탑 윗면 노출 | D1 | 그대로 |
| 시험 코드 6 | 363~405 | C4-15 E3 막이 윗면에 닿는 길 | D1 | 그대로 |
| 시험 코드 7 | 409~426 | C4-15 E4 조각 `chk_c415_e4`의 Source | D1 | 그대로(`__Stage_D1`에 올린다) |
| 시험 코드 8 | 430~444 | C4-15 E6 맵 지문 | D1 | 바뀜(미리보기를 세지 않는다, X-04) |
| 시험 코드 9 | 448~471 | C4-15 E7 CanQuery 계약과 태그 수 | D1 | 그대로 |
| 시험 코드 10 | 483~544 | C4-15 확인 Play 측정 조각(Client) | 확인 Play | 바뀜(판정 값 칸, 뛴 자리) |
| 시험 코드 11 | 637~670 | C4-16 ① 바꾸기 | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 12 | 684~718 | C4-16 E1 | D2 | 그대로 |
| 시험 코드 13 | 722~745 | C4-16 E2 | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 14 | 749~797 | C4-16 E4 | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 15 | 801~816 | C4-16 E5 | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 16 | 820~826 | C4-16 E7 | D2 | 그대로 |
| 시험 코드 17 | 880~918 | C4-17 (A) 바꾸기 | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 18 | 933~943 | C4-17 E1 | D2 | 그대로 |
| 시험 코드 19 | 947~1003 | C4-17 B | D2 | 바뀜(단위 폴더 이름) |
| 시험 코드 20 | 1007~1166 | C4-17 E2·E5 | D2 | 바뀜(단위 이름, 남은 것 정리) |
| 시험 코드 21 | 1875~1952 | C4-18 E4 숫자 대조(선택) | D2 | 그대로 |
| 시험 코드 22 | 없음(새로) | 내 경로 스크립트 수(RT-57 대상) | D1·D2 | 이 파일 |

#### 10.x.0 머리

**맡은 경로**: 통합 절 5~8줄 그대로이고 아래 표처럼 두 단위로 나눈다. 통합 절 6줄(키트가 Plaza 밖을 건드리는 것)과 7줄(`StarterGui.ShowDevelopmentGui`는 true이고 D는 바꾸지 않는다. UI 점검의 'StarterGui 속성' 행 FAIL은 예상값, W4-99·W4-108)과 8줄(UI는 다시 만들지 않는다)도 그대로다.

**단위 나누기** (X-03·X-05·X-07, cross unitChanges 7·8)

| 단위 | 맡는 행 | 고치는 것 | 건드리지 않는 것(같은 절의 다른 단위 몫) |
|---|---|---|---|
| D1 | C4-15 전부, C4-18 가운데 레벨 디자인 쌍(L1~L19)과 build/README 쌍(R1~R9) | Studio `Workspace.Zone1.Plaza`(키트 `30_plaza`로만. 키트가 `TempPhase1`을 같은 내용의 새 인스턴스로 바꿔 끼우고 `SpawnLocation`에 같은 값을 다시 쓰는 것은 된다. 손으로 고치지 않는다), design 레포 `build/30_plaza.luau`, `build/99_validate.luau`, `build/README.md`, `docs/zone1-level-design.md` | `StarterGui` 전부, design 레포 `build/ui/` 아래 전부, `docs/ui-ux-spec.md`. `docs/zone1-level-design-z5.md`는 4c에서 아무도 고치지 않는다(W4-102·W4-108: T19 전 문서 묶음) |
| D2 | C4-16·C4-17 전부, C4-18 가운데 UI 스펙 쌍(U1~U20, S1~S7)과 build/ui/README 쌍(Q1~Q4) | Studio `StarterGui.Shop.Templates.ItemCard.Face.LockOverlay.Lock`의 `Position` 한 속성, `StarterGui.Toasts.Templates.ToastBanner.Face.Title`의 `TextSize`·`TextWrapped`·`AutomaticSize`·`TextTruncate`, design 레포 `build/ui/40_shop.luau`, `build/ui/30_toasts.luau`, `build/ui/99_validate.luau`(9b 줄과 머리 주석만), `build/ui/ui_tree_dump.txt`(141·297줄만), `build/ui/README.md`, `docs/ui-ux-spec.md` | `Workspace`(임시 `_Preview_D2` 말고), design 레포 `build/` 바로 아래 파일과 `docs/zone1-level-design.md` |

- 두 단위에 걸친 행은 C4-18 하나다. D1은 레벨 디자인·build/README 쌍만, D2는 UI 스펙·build/ui/README 쌍만 고친다. 문서마다 버전 줄과 변경 기록은 그 문서를 맡은 단위가 한 번 쓴다(레벨 디자인 v0.2.7은 D1의 L1·L17, UI 스펙 v0.2.2는 D2의 U19·U20).
- 두 단위는 같은 시간에 돈다. Studio 경로가 겹치지 않고 서로 기다릴 일이 없다(D1의 맵 지문은 이제 `_Preview_`를 세지 않는다, X-04). 한 단위 안에서는 Studio 호출을 한 번에 하나씩 한다.
- 다른 단위(CA·CB·CC·S·C4-19)의 Edit 점검 글에는 `Workspace.Zone1.Plaza`·`TempPhase1`을 읽는 곳이 없다(그 절 파일에서 찾아본 결과). 그래서 D1은 키트를 돌리는 때를 다른 단위와 맞추지 않는다. 키트의 바꿔 끼우기는 양보 없는 한 번이다(W3-01).
- 검수(VD1·VD2)는 자기 단위 몫만 본다. 다른 단위의 칸은 '해당 없음(다른 단위)'으로 적는다(X-06). 다른 단위가 덜 끝나서 생긴 차이는 실패로 치지 않는다.

**단위별 임시 이름** (계획 8장 (5), RB-01·X-03. 남의 `__Stage_*`·`__SelfCheck_*`·`_Preview_*`는 보지도 지우지도 않는다)

| 단위 | 단계 폴더와 조각 | 실행기 | 점검 사본 폴더 | 미리보기 | Edit `shared` | 카메라 잠금 |
|---|---|---|---|---|---|---|
| D1 | `ServerStorage.__Stage_D1`: `lib_00_common`·`data_zone1_layout`·`kit_30_plaza`·`kit_99_validate`·`chk_c415_e4` | `__run_D1`(시험 코드 1이 한 호출 안에서 만들고 지운다) | 쓰지 않는다 | 쓰지 않는다 | 쓰지 않는다 | 쓰지 않는다(화면을 찍지 않는다) |
| D2 | `ServerStorage.__Stage_D2`: `UiCommon`·`UiShop`·`UiToasts`·`UiDump`·`UiValidate` | 없음 | `ServerStorage.__SelfCheck_D2`(그 아래 `C417`. 시험 코드 20이 한 호출 안에서 만들고 지운다) | `Workspace._Preview_D2`(시험 코드 20이 한 호출 안에서 만들고 지운다) | 쓰지 않는다 | 쓰지 않는다(화면을 찍지 않는다) |
| VD1 | D1이 남긴 `__Stage_D1`을 쓴다. 없거나 서명이 다르면 `__Stage_VD1`에 다시 올린다 | `__run_VD1` | 쓰지 않는다 | 쓰지 않는다 | 쓰지 않는다 | 쓰지 않는다 |
| VD2 | D2가 남긴 `__Stage_D2`를 쓴다. 없거나 서명이 다르면 `__Stage_VD2`에 다시 올린다 | 없음 | `__SelfCheck_VD2` | `_Preview_VD2` | 쓰지 않는다 | 쓰지 않는다 |

- RT-57: 내 Studio 경로 아래에는 스크립트가 없어 스캐너를 돌리지 않고 수만 센다(시험 코드 22, 기대 `scripts 0`). 그래서 `shared.__RT57_*`도 쓰지 않는다. 스캐너 판(v1.2·v1.3, W4-109)은 이 절의 판정에 상관없다.
- 화면 캡처: 통합 절의 선택 화면 두 가지(C4-16 E8, C4-17 E6)는 4c에서 하지 않는다. 같은 시간에 다른 단위가 Workspace를 세는 점검을 하고, 그 화면은 확인 Play V2b(C4-16 P3, C4-17 P1~P3)가 대신한다.

**고치는 순서** (통합 절 10~23줄을 이것으로 바꾼다)

D1:
1. 시작: 3장 규칙 8대로 Studio를 고르고 `get_studio_state`가 Edit인지 본다.
2. 레포 코드 파일 둘을 고친다(Edit 도구, UTF-8·LF): `build/30_plaza.luau`(통합 절 192~226줄의 ①~⑤ 그대로), `build/99_validate.luau`(아래 C4-15의 ①~⑤). 로컬 서명이 '기대 값' 표와 같은지 잰다. 다르면 diff로 찾아 이 절의 글에 맞춘다.
3. 조각을 `__Stage_D1`에 올린다(아래 '공통 도구'): `lib_00_common`·`data_zone1_layout`·`kit_30_plaza`·`kit_99_validate`, 그리고 `chk_c415_e4`(시험 코드 7).
4. 시작 값을 읽는다: snapshot 열두 곳(E5 (가)), 맵 지문(E6 (가)), CanQuery 계약(E7 (가)). 하나라도 기대와 다르면 Studio를 바꾸지 말고 다른 값을 그대로 보고한다(questionsForPM).
5. C4-15: 고치기 전 확인(E1~E4 (가)) → 키트 `30_plaza` 한 번 → 고친 뒤 확인(E1~E4 (나), E6·E7 (나)) → 키트 두 번 더 + snapshot(E5 (나)).
6. 문서 둘을 고친다: `docs/zone1-level-design.md`(C4-18의 L 쌍), `build/README.md`(C4-18의 R 쌍. `<값: …>`·`<새 값>`은 5에서 잰 값으로 채운다). D1 문서 확인을 돌린다(C4-18 E1·E2의 D1 몫).
7. 끝: 서명 대조, RT-57(시험 코드 22), 정리, 보고(아래 10.x.9의 D1).

D2:
1. 시작: D1의 1과 같다.
2. 레포 코드 파일 넷을 고친다(통합 절 그대로): `build/ui/40_shop.luau`(563~573줄), `build/ui/99_validate.luau`(575~622줄), `build/ui/30_toasts.luau`(848~865줄), `build/ui/ui_tree_dump.txt`(141줄 626~633줄, 297줄 867~876줄). 로컬 서명 대조.
3. 조각을 `__Stage_D2`에 올린다(UI 다섯).
4. 시작 값을 읽는다: UI 덤프 구역 지문(F2 (가), 시험 코드 4). 옛 파일 값과 다르면 Studio를 바꾸지 말고 보고한다.
5. C4-16: 고치기 전 확인(E1·E2·E4 (가)) → ① 속성 바꾸기(시험 코드 11) → 고친 뒤 확인(E1·E2·E4·E5 (나), E6, E7).
6. C4-17: 고치기 전 확인(E1, B, E2·E5 (가)) → (A) 속성 바꾸기(시험 코드 17) → 고친 뒤 확인(E1, B, E2·E5 (나)).
7. UI 마무리: F1(시험 코드 3)과 F2 (나)(시험 코드 4).
8. 문서 둘을 고친다: `docs/ui-ux-spec.md`(C4-16의 S1·S2 → C4-17의 S3~S7 → C4-18의 U 쌍, 버전 줄과 변경 기록은 한 번), `build/ui/README.md`(Q 쌍. 빈자리는 5~7에서 잰 값으로). D2 문서 확인을 돌린다.
9. 끝: 서명 대조, RT-57(시험 코드 22), 정리, 보고(10.x.9의 D2).

**더해도 되는 새 이름** (통합 절 25~33줄을 이것으로 바꾼다)

| 무엇 | 이름 | 까닭 |
|---|---|---|
| 맵 인스턴스(D1) | `Workspace.Zone1.Plaza.Gate.Barrier_Tower`(Part, Block, 태그 `BarrierOnly` 하나, 속성 0) | 기준 문서 FD-VDZ-1·W4-56·W4-78이 이름·치수·자리를 정했다. 유일한 새 맵 인스턴스다 |
| 빌드 스크립트 안의 지역 이름(D1) | `build/99_validate.luau`: `gateM`·`nGate`·`towerOk`·`towerTxt`·`tw`·`tb`·`tr`·`twBot`·`twTop`·`baseTop`·`roofTop`(통합 절), `STEP_GAP`·`box`·`covers`·`cand`·`covered`·`gap`·`nearKiosk`·`step1`과 그 안의 `a`·`b`·`dx`·`dz`(두 단 검사, W4-108). `sTop`·`sName`·`cx`·`cz`는 지금 있는 이름이고, `box` 안의 `c`·`ex`·`ey`·`ez`·`hx`·`hy`·`hz`는 지금 쓰는 이름을 그 함수 안에서 다시 쓴다. `barrierOpts`는 새 이름이 아니라 자리만 옮긴다 | 검증 줄 |
| 빌드 스크립트 안의 지역 이름(D2) | `build/ui/99_validate.luau` 9b: `card`·`face`·`lov`·`lock`·`lbad`·`lnote`·`CW`·`CH`·`FW`·`FH`·`ov`·`lr`·`name`·`o`·`hit` | 통합 절 그대로 |
| 임시 인스턴스 | 위 '단위별 임시 이름' 표의 것만 | 계획 8장 (5) |

그 밖에 새 스크립트·ModuleScript(게임 코드)·리모트·속성·문자열 키·Config 칸·태그·ScreenGui·에셋 주소는 0이다. 서버로 가는 호출 변화도 0이다. 바뀌는 템플릿 속성은 `Lock.Position` 하나와 배너 `Title`의 넷뿐이다.

**기대 값** (통합 절 35~56줄을 이것으로 바꾼다. '고치기 전'은 이 절의 새 검증·새 파일로 옛 Studio를 잰 값이다. 문서 서명은 날짜를 2026-12-05로 쓸 때의 값이고, 구현한 날이 다르면 그 날짜로 쓰고 다시 잰다)

| 단위 | 항목 | 고치기 전 | 고친 뒤 |
|---|---|---|---|
| D1 | 맵 `99_validate` 기본 실행 마지막 줄 | `RESULT PASS 51 / FAIL 2 / WARN 0 / SKIP 0`('`BarrierOnly` 위치 규칙'·'키오스크 투명 벽' FAIL. 두 단 검사를 더해 통합 절의 52/1이 바뀌었다, X-10) | `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0` |
| D1 | `Workspace` 안 `BarrierOnly` 태그 | 11 | 12(`Cliffs.Barriers` 2 + `Plaza.Kiosk` 9 + `Plaza.Gate` 1) |
| D1 | snapshot `Plaza` | `e59fbfea/132` | 새 값/133(막이 줄만 빼면 `e59fbfea/132`, E4) |
| D1 | 나머지 열한 곳 snapshot | build/README '웨이브 4a' 값 | 그대로 |
| D1 | 맵 지문(`Workspace` BasePart 수, `_Preview_*`·`__*` 아래는 세지 않는다) | 1,449 | 1,450(위치 합에 (14, 16.4, −26)이 더해진다) |
| D1 | `99_validate` '부품 수' INFO의 투명 마커·벽 | 219 | 220 |
| D1 | `build/30_plaza.luau` | 22096 \| 356 \| `e8d47cbf` | 23340 \| 363 \| `f2c294a4`(통합 절과 같다) |
| D1 | `build/99_validate.luau` | 55623 \| 811 \| `686d9c76` | **60064 \| 880 \| `262609b6`**(통합 절 57662 \| 836 \| `1e440f20`에 두 단 검사를 더한 값) |
| D1 | `docs/zone1-level-design.md` | 168275 \| 1678 \| `af348201` | **173566 \| 1682 \| `a1131fe8`** |
| D1 | `build/README.md` | 45294 \| 239 \| `0a12cc92` | 잰 값을 채운 뒤 잰다(줄 수 261) |
| D1 | 그대로인 파일 | `lib/00_common.luau` 25410 \| 539 \| `6ce3d08b`, `data/zone1_layout.luau` 4866 \| 135 \| `cace63d5`, `45_secrets.luau` 9956 \| 146 \| `2358166c`, `tools/kiosk_leak_check.luau` 6223 \| 127 \| `1a356926` | 같음 |
| D2 | UI 검증(`build/ui/99_validate`) 기본 실행 | `UI PASS 23 / FAIL 2`('StarterGui 속성'과 9b) | `UI PASS 24 / FAIL 1`('StarterGui 속성'만. `ShowDevelopmentGui`가 false면 25 / 0) |
| D2 | UI 덤프 구역 지문(순서 무시, F2) | Shop `77 46012c00`, Toasts `23 bbc5b3a1` | Shop `77 83951f54`, Toasts `23 d8499100` |
| D2 | `build/ui/40_shop.luau` | 6628 \| 80 \| `6a5cca24` | 6847 \| 81 \| `21464080` |
| D2 | `build/ui/30_toasts.luau` | 2035 \| 31 \| `20ea26ef` | 2298 \| 32 \| `c8d90f79` |
| D2 | `build/ui/99_validate.luau` | 29771 \| 521 \| `cee40042` | 31897 \| 556 \| `8886c4a5` |
| D2 | `build/ui/ui_tree_dump.txt` | 23452 \| 323 \| `65ba4993` | 23458 \| 323 \| `088578c5`(Shop 구역 108~184 5555 \| 77 \| `a4ad5f77`, Toasts 구역 288~310 1519 \| 23 \| `cd19b98e`) |
| D2 | `docs/ui-ux-spec.md` | 170886 \| 1963 \| `a963af48` | 180282 \| 1971 \| `a1d991ef`(통합 절과 같다) |
| D2 | `build/ui/README.md` | 13331 \| 97 \| `151a9043` | 잰 값을 채운 뒤 잰다(줄 수 114) |
| D2 | 그대로인 파일 | `ui/lib/00_ui_common.luau` 9439 \| 283 \| `59e235d0`, `ui/90_dump.luau` 8161 \| 206 \| `3e427240` | 같음 |

**정보보안 조건이 이 절에 거는 것** (통합 절 58~62줄에 더한다. 값은 없다)

| 행 | 판정 | 조건 | 이 절이 지키는 곳 |
|---|---|---|---|
| C4-15 | go-with-conditions | SEC-D C4-B01~B08(Part 하나, `Barrier_` 접두, `BarrierOnly` 하나·속성 0, 물리 값, 윗면에 설 길 없음, 판정 입력 아님, `Plaza.Gate` 안, 끝 확인), C4-S11, BASE C4-R11(CanQuery 전제 가르기), BASE·RED C4-R12(저장 전 정리), RED C4-R08(E3·P1의 `above25 0`, V5의 V-111), RED C4-R13(앞으로 막이 뒤·위에 보상을 두지 않는다) | 통합 절 190~226줄의 막이 값, C4-15 E1(두 광선 행)·E3·E7, P1·P5, 레벨 디자인 L11, PM 몫 4 |
| C4-16 | go | C4-S11(`StarterGui.Shop.**`가 덮는다. 새 인스턴스·ScreenGui 0) | 시험 코드 11의 앞뒤 덤프(한 줄만 다름), E4 |
| C4-17 | go | C4-S11(`StarterGui.Toasts.**`가 덮는다) | 시험 코드 17의 앞뒤 덤프, B |
| C4-18 | go(BASE는 go-with-conditions) | C4-S12(계정 번호·이름과 SecurityConfig 값을 문서에 옮기지 않는다), BASE C4-R13(서버 teleport 건너뛰기 값 같은 보안 값을 옮기지 않는다) | 문서에 들어가는 숫자는 맵 치수·`Config.Play` 공개 값·화면 실측과 계산값뿐이다. PlayArea 좌표와 에셋 주소 숫자는 이 절에 적지 않는다 |
| 공통 | — | C4-S02(새 이름은 위 표뿐), C4-S10(내 경로 스크립트 0이라 RT-57 대상 0, FAIL 0), C4-S13(Edit만, 저장·게시 안 함), C4-S11(확인 Play의 허용 목록 v0.4 비교 기대 `unlisted 0·forbidden 0·missing 0`, `disabled 69·studioOnly 1`) | 시험 코드 22, 10.x.9 |

**공통 도구** (통합 절 64~184줄을 이것으로 읽는다)

- 조각 올리기: `python -I ops/tools/luau_chunks.py <파일> <단계 폴더> <모듈 이름> 8000 <출력 폴더>`(hq). 단계 폴더는 D1이 `__Stage_D1`, D2가 `__Stage_D2`다(검수가 다시 올리면 `__Stage_VD1`·`__Stage_VD2`). 모듈 이름은 D1 `lib_00_common`(build/lib/00_common.luau)·`data_zone1_layout`(build/data/zone1_layout.luau)·`kit_30_plaza`·`kit_99_validate`, D2 `UiCommon`(build/ui/lib/00_ui_common.luau)·`UiShop`(40_shop)·`UiToasts`(30_toasts)·`UiDump`(90_dump)·`UiValidate`(99_validate)다. 조각마다 누적 길이·줄바꿈 수·crc32를 로컬과 맞춘다. 고친 파일은 로컬 서명이 '고친 뒤' 값과 같아야 올린다. `chk_c415_e4`는 작아서 `execute_luau` 한 번으로 `m.Source = [==[ … ]==]`처럼 넣어도 된다.
- 시험 코드 1(D1 맵 실행기, 한 번의 `execute_luau`, Edit). `NAMES`와 `ARGS`만 바꿔 쓴다. 돌려주는 글은 키트·검증의 출력(한국어, 유효한 UTF-8)이다.

```lua
local STAGE, RUNNER = "__Stage_D1", "__run_D1" -- 검수(VD1)가 자기 폴더에 다시 올렸으면 "__Stage_VD1", "__run_VD1"
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
local NAMES = { "lib_00_common", "data_zone1_layout", "kit_99_validate" }
local ARGS = {}
if ST == nil then
	return "STOP " .. STAGE .. " 없음"
end
local buf, t0 = { "return function(ARGS)\n" }, os.clock()
for _, n in ipairs(NAMES) do
	if os.clock() - t0 > 5 then
		error("watchdog: runner")
	end
	local m = ST:FindFirstChild(n)
	if m == nil then
		return "STOP 조각 없음 " .. n
	end
	buf[#buf + 1] = m.Source
end
buf[#buf + 1] = "\nend\n"
local tmp = Instance.new("ModuleScript")
tmp.Name = RUNNER
tmp.Source = table.concat(buf)
tmp.Parent = ST
local okLoad, fn = pcall(require, tmp)
tmp:Destroy()
if not okLoad then
	return "LOAD " .. (string.gsub(tostring(fn), "[\128-\255]+", "?"))
end
local okRun, res = pcall(fn, ARGS)
if not okRun then
	return "ERR " .. (string.gsub(tostring(res), "[\128-\255]+", "?"))
end
return res
```

- 시험 코드 2(crc32): 통합 절 106~122줄 그대로. 아래 조각들이 필요할 때 앞에 붙인다.
- 시험 코드 3(D2, F1 UI 검증 기본 실행, Edit, 읽기만): 새 `UiValidate`로 옛 Studio를 재면 `UI PASS 23 / FAIL 2 | ...`(FAIL 줄은 'StarterGui 속성'과 9b 줄. 한글은 `?`로 바뀐다), 고친 뒤 `UI PASS 24 / FAIL 1 | ...`('StarterGui 속성' 하나)다(RB-02, W4-99).

```lua
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil then
	return "STOP " .. STAGE .. " 없음"
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local rows = require(ST.UiValidate:Clone())(L)
local pass, fail, bad, t0 = 0, 0, {}, os.clock()
for _, r in rows do
	if os.clock() - t0 > 5 then
		error("watchdog: d-f1")
	end
	if r.pass then
		pass += 1
	else
		fail += 1
		bad[#bad + 1] = r.check
	end
end
return string.format("UI PASS %d / FAIL %d%s", pass, fail, if #bad > 0 then " | " .. (string.gsub(table.concat(bad, "; "), "[\128-\255]+", "?")) else "")
```

- 시험 코드 4(D2, F2 UI 덤프 구역 지문, 순서 무시, Edit, 읽기만): 뜻과 파일 쪽 파이썬은 통합 절 146줄과 184줄 그대로다(`_intd/fp_dump.py`). 고치기 전(D2 순서 4) Studio가 옛 파일 값과 다르면 Studio를 바꾸지 말고 보고한다. 끝(D2 순서 7)에는 새 파일 값과 같아야 한다.

```lua
-- 위 crc32 함수를 여기 앞에 붙인다
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil then
	return "STOP " .. STAGE .. " 없음"
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local dumpFn = require(ST.UiDump:Clone())
local t0 = os.clock()
local function fp(txt)
	local stack, total, n = {}, 0, 0
	for _, l in string.split(txt, "\n") do
		if os.clock() - t0 > 5 then
			error("watchdog: d-f2")
		end
		if l ~= "" then
			local sp = #(string.match(l, "^ *"))
			local d = sp // 2
			local parts = string.split(string.sub(l, sp + 1), " | ")
			for k = #stack, d + 1, -1 do
				stack[k] = nil
			end
			stack[d + 1] = parts[1]
			local ts = 0
			if parts[3] then
				for _, tok in string.split(parts[3], " ") do
					ts = (ts + crc32(tok)) % 4294967296
				end
			end
			total = (total + crc32(table.concat(stack, "/", 1, d + 1) .. "|" .. parts[2] .. "|" .. string.format("%08x", ts))) % 4294967296
			n += 1
		end
	end
	return string.format("%d %08x", n, total)
end
return "Shop " .. fp(dumpFn(L, { "Shop" })) .. " | Toasts " .. fp(dumpFn(L, { "Toasts" }))
```

- 시험 코드 22(D1·D2, RT-57 대상 세기, Edit, 읽기만). 기대 `scripts 0`. 0이 아니면 RT-57 v1.2(상태 파일이 v1.3이면 v1.3)를 그 경로에 돌려 FAIL 0인지 보고한다.

```lua
-- 내 경로 아래 스크립트 수(RT-57 대상). D1은 ROOTS 줄 그대로, D2는 ROOTS를 { SG.Shop, SG.Toasts }로 바꾼다
local SG = game:GetService("StarterGui")
local ROOTS = { workspace.Zone1.Plaza }
local n, t0 = 0, os.clock()
for _, root in ipairs(ROOTS) do
	for i, d in ipairs(root:GetDescendants()) do
		if i % 500 == 0 and os.clock() - t0 > 5 then
			error("watchdog: rt57-count")
		end
		if d:IsA("LuaSourceContainer") then
			n += 1
		end
	end
end
return "scripts " .. n
```

#### C4-15 게이트 탑 첫 칸에 올라서지 못하게 막이 상자 하나를 더하고, 키오스크 벽 검사가 두 단 오르기를 잡게 한다 (단위 D1. 근거: W4-56·W4-78·W4-88·W4-108, FD-VDZ-1, Q-17, 결함 H-05·K8-02, RB-14·RB-15)

- **원인(코드에서 확인한 것)**: 통합 절 188줄 그대로. 덧붙임(RB-14, W4-78): H-05를 `99_validate`가 미리 잡지 못한 까닭은 키오스크 벽 식의 S가 '지면에서 한 번 뛰어 닿는 면'(윗면 ≤ 0.7 + 8.8)만 셌기 때문이다(`build/99_validate.luau` 244~261줄). 그래서 받침(2.3)을 거쳐 `Tower_Shaft1`(10.3)에 오르는 두 단 길을 못 봤다. `Tower_Shaft1`은 키오스크 중심 (0, −38)에서 가장자리까지 약 14.6이라 반경 16 안이다. 키오스크 둘레 16 안의 충돌 면은(식에서 빼는 `Booth` 안 부품과 투명 벽 말고) 바닥 슬랩·장터 바닥(0.4~0.7), `Gate`의 받침 둘(2.3)과 탑 몸통(10.3·18.3·26.3)뿐이다(`PillarW_Shaft`는 약 16.04로 밖이고, 가판·안내판·화단·상인은 충돌이 없다. `30_plaza`·`40_landmarks`·`45_secrets`·`50_props`를 읽어 확인했다. 절벽 충돌면은 윗면이 26 이상이라 두 단으로도 닿지 않는다).
- **자리**: 통합 절 189줄에 더해 `build/99_validate.luau`의 키오스크 절 머리 주석 193줄, S 계산 244~261줄, 키오스크 행 제목 272줄.
- **바꿀 내용**: 막이 상자는 통합 절 190줄 그대로다(FD-VDZ-1의 이름·치수·자리, W4-78의 'Plaza.Gate 안'). `99_validate`는 W4-108이 받은 RB-14(두 단 오르기, STEP_GAP 4, 두 단까지만)를 키오스크 행의 S 계산에 넣는다. 행 수는 그대로 53이다. 막이 상자가 윗면을 덮은 면은 설 수 없는 면으로 친다.

`build/30_plaza.luau`: 통합 절 192~226줄의 ①~⑤ 그대로.

`build/99_validate.luau`(행 수 그대로 53. 아래 다섯 곳. ②는 통합 절 그대로):

① 머리 주석 9줄(통합 절 231~233줄의 기준 줄) 바로 아래에 한 줄을 넣는다. 통합 절 ①의 '넣을 줄'(235~237줄) 대신 아래 줄을 넣는다:
```lua
-- 웨이브 4c(W4-56·W4-78·W4-108): BarrierOnly 위치 규칙 행에 게이트 탑 막이(Plaza.Gate.Barrier_Tower 1)의 자리·크기·규칙 값 검사를 합치고, 키오스크 투명 벽 행의 S를 두 단까지 보게 했다(막이가 덮은 면은 뺀다. 행 수 그대로).
```

② 키오스크 `do` 블록 안의 274~282줄을 33줄로 바꾸는 것: 통합 절 238~285줄 그대로.

③ 키오스크 절 머리 주석 193줄을 바꾼다(줄 전체). 앞:
```lua
--   충돌 윗면의 최고 높이다(Booth 안 Base·카운터·Barrier 는 뺀다. 지금은 Gate/Tower_Base·PillarW_Base 윗면 2.3). 뚜껑 윗면은 8.15(= Roof1 윗면)이고 벽 윗면 - 4 이하다.
```
뒤:
```lua
--   충돌 윗면과, 그 면에서 한 번 더 뛰어 닿는 면(두 단, 웨이브 4c W4-78·W4-108. BarrierOnly 상자가 덮은 면은 뺀다)의 최고 높이다(Booth 안 Base·카운터·Barrier 는 뺀다. 지금은 PillarW_Base 윗면 2.3(1단). Gate/Tower_Base·탑 몸통은 게이트 탑 막이가 덮는다). 뚜껑 윗면은 8.15(= Roof1 윗면)이고 벽 윗면 - 4 이하다.
```

④ S 계산 244~261줄(18줄, 첫 줄은 탭 셋으로 시작하는 `-- 벽 높이 식(W3-51): …`, 끝 줄은 탭 넷의 `end`)을 아래 62줄로 바꾼다. 그 뒤의 `local need = sTop + JUMP_RISE + WALL_MARGIN`, `if wallTop + 1e-6 < need …`, `standTxt = …`와 블록을 닫는 `end`(265줄)는 한 글자도 바꾸지 않는다. 새 블록은 `do`를 열고 닫지 않으므로 지금의 닫는 `end`를 그대로 쓴다. `base`·`boothM`·`zone1`·`NEAR_R`·`FLOOR_TOP`·`JUMP_RISE`·`CollectionService`는 지금 있는 이름이다. 앞:
```lua
			-- 벽 높이 식(W3-51): 벽 윗면 >= S + JUMP_RISE + WALL_MARGIN
			do
				local cx, cz = base.Position.X, base.Position.Z
				local sTop, sName = -math.huge, "없음"
				for _, d in ipairs(zone1:GetDescendants()) do
					if d:IsA("BasePart") and d.CanCollide and not CollectionService:HasTag(d, "BarrierOnly") and not d:IsDescendantOf(boothM) then
						local c = d.CFrame
						local ex, ey, ez = d.Size.X / 2, d.Size.Y / 2, d.Size.Z / 2
						local hx = math.abs(c.RightVector.X) * ex + math.abs(c.UpVector.X) * ey + math.abs(c.LookVector.X) * ez
						local hy = math.abs(c.RightVector.Y) * ex + math.abs(c.UpVector.Y) * ey + math.abs(c.LookVector.Y) * ez
						local hz = math.abs(c.RightVector.Z) * ex + math.abs(c.UpVector.Z) * ey + math.abs(c.LookVector.Z) * ez
						local ddx, ddz = math.max(math.abs(c.X - cx) - hx, 0), math.max(math.abs(c.Z - cz) - hz, 0)
						local topY = c.Y + hy
						if math.sqrt(ddx * ddx + ddz * ddz) <= NEAR_R and topY <= FLOOR_TOP + JUMP_RISE and topY > sTop then
							sTop, sName = topY, (d.Parent and d.Parent.Name or "?") .. "/" .. d.Name
						end
					end
				end
```
뒤:
```lua
			-- 벽 높이 식(W3-51, W4-78): 벽 윗면 >= S + JUMP_RISE + WALL_MARGIN. S = 키오스크 중심에서 수평 NEAR_R 안의 '설 수 있는' 충돌 윗면 가운데 가장 높은 것.
			--   설 수 있는 면은 두 단까지 본다: (1단) 지면(FLOOR_TOP)에서 한 번 뛰어 닿는 면(윗면 <= FLOOR_TOP + JUMP_RISE),
			--   (2단) 1단 면 위에서 한 번 더 뛰어 닿고(윗면 <= 그 면 윗면 + JUMP_RISE) 그 면과 수평 틈이 STEP_GAP 이하인 면(T18 H-05: 받침 2.3 -> Shaft1 10.3).
			--   BarrierOnly 상자가 윗면을 덮은 면(상자 가로세로가 그 면을 덮고, 상자 아랫면 <= 윗면 + 0.05, 상자 윗면 >= 윗면 + 5)은 설 수 없는 면이다.
			do
				local cx, cz = base.Position.X, base.Position.Z
				local STEP_GAP = 4 -- 2단: 1단 면과 수평으로 이만큼 안의 면만 본다(점프 중 붙을 수 있는 틈의 보수 값)
				local function box(d)
					local c = d.CFrame
					local ex, ey, ez = d.Size.X / 2, d.Size.Y / 2, d.Size.Z / 2
					local hx = math.abs(c.RightVector.X) * ex + math.abs(c.UpVector.X) * ey + math.abs(c.LookVector.X) * ez
					local hy = math.abs(c.RightVector.Y) * ex + math.abs(c.UpVector.Y) * ey + math.abs(c.LookVector.Y) * ez
					local hz = math.abs(c.RightVector.Z) * ex + math.abs(c.UpVector.Z) * ey + math.abs(c.LookVector.Z) * ez
					return { x0 = c.X - hx, x1 = c.X + hx, z0 = c.Z - hz, z1 = c.Z + hz, top = c.Y + hy, bot = c.Y - hy, name = (d.Parent and d.Parent.Name or "?") .. "/" .. d.Name }
				end
				local covers, cand = {}, {}
				for _, d in ipairs(zone1:GetDescendants()) do
					if d:IsA("BasePart") and d.CanCollide then
						if CollectionService:HasTag(d, "BarrierOnly") then
							covers[#covers + 1] = box(d)
						elseif not d:IsDescendantOf(boothM) then
							cand[#cand + 1] = box(d)
						end
					end
				end
				local function covered(a)
					for _, b in ipairs(covers) do
						if b.x0 <= a.x0 + 1e-3 and b.x1 >= a.x1 - 1e-3 and b.z0 <= a.z0 + 1e-3 and b.z1 >= a.z1 - 1e-3 and b.bot <= a.top + 0.05 and b.top >= a.top + 5 then
							return true
						end
					end
					return false
				end
				local function gap(a, b) -- 두 상자 사이 수평 거리(겹치면 0)
					local dx = math.max(a.x0 - b.x1, b.x0 - a.x1, 0)
					local dz = math.max(a.z0 - b.z1, b.z0 - a.z1, 0)
					return math.sqrt(dx * dx + dz * dz)
				end
				local function nearKiosk(a)
					local dx = math.max(a.x0 - cx, cx - a.x1, 0)
					local dz = math.max(a.z0 - cz, cz - a.z1, 0)
					return math.sqrt(dx * dx + dz * dz) <= NEAR_R
				end
				local sTop, sName, step1 = -math.huge, "없음", {}
				for _, a in ipairs(cand) do
					if a.top <= FLOOR_TOP + JUMP_RISE and not covered(a) then
						step1[#step1 + 1] = a
						if nearKiosk(a) and a.top > sTop then
							sTop, sName = a.top, a.name .. "(1단)"
						end
					end
				end
				for _, b in ipairs(cand) do
					if nearKiosk(b) and b.top > sTop and not covered(b) then
						for _, a in ipairs(step1) do
							if b.top <= a.top + JUMP_RISE and gap(a, b) <= STEP_GAP then
								sTop, sName = b.top, b.name .. "(2단: " .. a.name .. " 위에서)"
								break
							end
						end
					end
				end
```

⑤ 키오스크 행 `check("키오스크 투명 벽: …` 첫 줄(272줄)의 끝을 바꾼다. 앞(줄 끝 부분):
```lua
벽 윗면 >= 가까운 설 수 있는 최고 면 + 8.8 + 2(W3-51)",
```
뒤:
```lua
벽 윗면 >= 가까운 설 수 있는 최고 면(두 단, 막이가 덮은 면은 뺀다) + 8.8 + 2(W3-51·W4-78)",
```

Studio(Edit, Play가 아닐 때): 위 두 파일의 로컬 서명이 '기대 값' 표와 같은지 본 뒤 조각으로 올리고, 아래 Edit 확인 (가)를 모두 잰 다음, 시험 코드 1로 `NAMES = { "lib_00_common", "data_zone1_layout", "kit_30_plaza" }`, `ARGS = {}`를 한 번 돌린다. 키트 로그 기대는 통합 절 287줄 그대로다. 손으로 부품을 만들거나 옮기지 않는다.

- **Edit 확인 사례** (통합 절 289~297줄을 이것으로 바꾼다. 고치기 전 = 키트를 돌리기 전, 새 검증으로 옛 맵을 잰다. 모두 읽기만)
  1. **E1 맵 `99_validate` 기본 실행**(시험 코드 1, `NAMES = { "lib_00_common", "data_zone1_layout", "kit_99_validate" }`, `ARGS = {}`).
     - (가) FAIL 두 행. '`BarrierOnly` 위치 규칙' 상세 `태그 11 (기대 12), 자리 밖 0, 게이트 0, Barrier_Tower·Tower_Base·Tower_Roof 중 없는 것`. '키오스크 투명 벽' 상세에 `벽 윗면 13.20 >= 설 수 있는 가까운 최고 면 10.30(Gate/Tower_Shaft1(2단: Gate/Tower_Base 위에서)) + 8.8 + 2 = 21.10`과 ` 위반: 벽 윗면 13.20 < 설 수 있는 가까운 최고 면 10.30 + 8.8 + 2 = 21.10`이 있다(두 단 검사가 H-05의 길을 잡는다는 증거다). 마지막 줄 `RESULT PASS 51 / FAIL 2 / WARN 0 / SKIP 0`.
     - (나) 두 행 모두 PASS. '`BarrierOnly` 위치 규칙' 상세 `태그 12 (기대 12), 자리 밖 0, 게이트 1, Barrier_Tower y 2.30~30.50(받침 윗면 2.30, 지붕 윗면 30.50), 가로세로 7.0x7.0(받침 7.0x7.0)`. '키오스크 투명 벽' 상세에 `벽 윗면 13.20 >= 설 수 있는 가까운 최고 면 2.30(Gate/PillarW_Base(1단)) + 8.8 + 2 = 13.10`이 있고 '위반'이 없다. 마지막 줄 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`. 고친 뒤 S가 2.30(`Gate/PillarW_Base(1단)`)이 아니면 맵을 고치지 말고 그 면 이름·높이·2단의 출발 면을 questionsForPM에 적는다(RB-14).
     - (가)·(나) 공통: 정적 렌더 합계 1,227 그대로, '부품 수' INFO의 투명 마커·벽 219 → 220, Plaza 자손 131 → 132.
     - 두 광선 행(BASE C4-R11, W4-88 ②. 통합 절 290줄의 '두 행이 같아야 한다'를 이렇게 고쳐 읽는다): '지면 광선 격자(Baseplate 제외)' 행은 대상이 `Ground` 파트와 SpawnLocation뿐이라 막이를 볼 수 없다. (가)·(나) 상세가 글자까지 같아야 한다(점 14,239, 구멍 0, 맞은 곳 Floors 1,399·NorthEastLedge_Steps 33·Sills 216·Slabs 12,542·SpawnLocation 49가 기대다. 끝 검수 Edit 실측). 'rayGrid(BootCheck 규칙)' 행은 (가)·(나) 모두 구멍 0이고 '첫 맞은 파트 태그' 분포를 나란히 적는다. 막이 자리(받침 7 × 7)에 드는 2스터드 격자 점은 9개이고 (가)에서는 모두 탑 몸통(`Structure`)에 맞는다. (나)의 분포가 (가)와 같으면 'CanCollide 켬·CanQuery 끔 상자는 광선에 안 보인다'(C4-B05의 전제)가 맞은 것이고, `Structure`가 9 줄고 `none`이 9 늘면 '충돌이 켜진 파트는 CanQuery와 상관없이 광선에 맞는다'는 뜻이다. 어느 쪽이든 멈추지 않고 글자 그대로 적어 PM·정보보안팀에 넘긴다(T19 사전 검토에서 SB-MV-15 문장을 정한다). '윗면에 설 길 없음'은 E3과 확인 Play P1·P5로 판정한다.
  2. **E2 탑 윗면 노출**: 시험 코드 5 그대로. 기대는 통합 절 291줄 그대로다.
  3. **E3 막이 윗면에 닿는 길**: 시험 코드 6 그대로. 기대는 통합 절 292줄 그대로다(RED C4-R08).
  4. **E4 Plaza에서 막이 줄만 뺀 해시**: 시험 코드 7을 `__Stage_D1.chk_c415_e4`로 두고 시험 코드 1을 `NAMES = { "lib_00_common", "chk_c415_e4" }`로 돌린다. 기대는 통합 절 293줄 그대로다.
  5. **E5 snapshot과 재실행**: 시험 코드 1, `NAMES = { "lib_00_common", "data_zone1_layout", "kit_99_validate" }`, `ARGS = { snap = true }`. 기대는 통합 절 294줄 그대로다.
  6. **E6 맵 지문**(시험 코드 8 이 파일 판, 키트 전과 뒤). 전 `1449 -6669.09 12177.31 -173080.35 skipped k`(합 ±0.1. 4a 기록 값. k는 그때 Workspace에 있는 남의 미리보기 수이고 판정에 쓰지 않는다), 뒤는 BasePart 1,450이고 합이 정확히 (+14.00, +16.40, −26.00)(±0.01)만큼 바뀐다(기대 (−6655.09, 12193.71, −173106.35)). 미리보기가 있어도 돌린다(X-04).

```lua
-- Workspace 직계 자식마다 센다. 이름이 _Preview_ 나 __ 로 시작하는 자식(다른 단위·검수의 임시 미리보기)은 그 아래까지 세지 않고 건너뛴 수만 적는다.
-- 직계 BasePart(Terrain·SpawnLocation·Baseplate)는 자식 자신으로 센다(4a 기록 1,449에 Terrain 1이 들어 있다)
local n, sx, sy, sz, skipped, t0 = 0, 0, 0, 0, 0, os.clock()
local function add(d)
	if d:IsA("BasePart") then
		n += 1
		sx += d.Position.X
		sy += d.Position.Y
		sz += d.Position.Z
	end
end
for _, ch in ipairs(workspace:GetChildren()) do
	if string.sub(ch.Name, 1, 9) == "_Preview_" or string.sub(ch.Name, 1, 2) == "__" then
		skipped += 1
	else
		add(ch)
		for i, d in ipairs(ch:GetDescendants()) do
			if i % 500 == 0 and os.clock() - t0 > 5 then
				error("watchdog: c415-e6")
			end
			add(d)
		end
	end
end
return string.format("%d %.2f %.2f %.2f skipped %d", n, sx, sy, sz, skipped)
```

  7. **E7 CanQuery 계약과 태그 수**: 시험 코드 9 그대로. 기대는 통합 절 296줄 그대로다(`BootCheck.canQueryViolations`와 같은 식). W4-88 ④의 'BootCheck 요약'은 Play에서만 나오므로 확인 Play P5가 증거로 남긴다.
  8. **E8 서명과 RT-57**: 로컬 = Studio 조각 모듈(길이·줄바꿈 수·crc32). `30_plaza.luau` 23340 \| 363 \| `f2c294a4`, `99_validate.luau` **60064 \| 880 \| `262609b6`**. 그대로인 맵 파일은 '기대 값' 표대로다. 시험 코드 22(`ROOTS = { workspace.Zone1.Plaza }`) 결과 `scripts 0`.

- **확인 Play로 넘길 것** (통합 절 473~546줄을 이것으로 바꾼다. 묶음은 `play-plan.md` 7.1과 같다: V2a 1~5, V5a 4·10, CEO 확인 1의 CEO-10. 4c 확인 Play, PC 1인, 정직한 회차. '선 표본'과 발 높이의 뜻은 통합 절 473줄 그대로)
  - 측정 조각: 시험 코드 10(이 파일 판, Client 데이터모델, 읽기와 입력만, 약 9초). 자리마다 아래 네 줄만 바꾼다.

| 자리 | `CX, CZ` | `FX0, FX1, FZ0, FZ1` | `LIMIT` | `JUDGE` |
|---|---|---|---|---|
| P1 동쪽 탑 | 14, −26 | 10.5, 17.5, −29.5, −22.5 | 0.85 | 9.5 |
| P2 서쪽 기둥 | −14, −26 | −16.3, −11.7, −28.3, −23.7 | 2.45 | 11.1 |

```lua
-- 아래 네 줄(CX·CZ, FX0~FZ1, LIMIT, JUDGE)만 자리마다 바꾼다(절의 표). 발 = HRP.Y - H0. '선 표본' = FloorMaterial 이 Air 가 아니고 세로 속도 크기가 VY_STAND 보다 작은 Heartbeat 표본
local CX, CZ = 14, -26 -- 밀어 들어갈 가운데
local FX0, FX1, FZ0, FZ1 = 10.5, 17.5, -29.5, -22.5 -- 받침 자리(가로세로)
local LIMIT = 0.85 -- 받침 자리 수평 1.5 안 선 표본의 참고 문턱
local JUDGE = 9.5 -- 발 최고 판정 값
local BASE_TOP = 2.3 -- 받침 윗면. 이보다 0.15 넘게 높은 곳에 선 표본은 0이어야 한다
local H0, DUR, VY_STAND, NEAR = 2.277, 9, 2, 1.5
local RunService = game:GetService("RunService")
local ch = game:GetService("Players").LocalPlayer.Character
local hum = ch and ch:FindFirstChildOfClass("Humanoid")
local hrp = ch and ch:FindFirstChild("HumanoidRootPart")
if not (hum and hrp) then
	return "NO CHARACTER"
end
local dir = Vector3.new(CX - hrp.Position.X, 0, CZ - hrp.Position.Z)
dir = if dir.Magnitude > 1e-3 then dir.Unit else Vector3.zero
local BIND = "__C4_15_push"
local samples, t0 = {}, os.clock()
RunService:BindToRenderStep(BIND, Enum.RenderPriority.Last.Value, function()
	hum.Jump = true
	hum:Move(dir, false)
end)
local conn = RunService.Heartbeat:Connect(function()
	local p, v = hrp.Position, hrp.AssemblyLinearVelocity
	samples[#samples + 1] = { foot = p.Y - H0, x = p.X, z = p.Z, vy = v.Y, g = hum.FloorMaterial ~= Enum.Material.Air }
end)
while os.clock() - t0 < DUR do
	task.wait(0.1)
end
conn:Disconnect()
RunService:UnbindFromRenderStep(BIND)
hum.Jump = false
hum:Move(Vector3.zero, false)
local maxFoot, maxGrounded, nearHigh, standHigh, topCount = -math.huge, -math.huge, 0, 0, 0
local lastStand, jumpFrom = nil, nil
local bins = {}
for _, s in ipairs(samples) do
	if s.foot > maxFoot then
		maxFoot, jumpFrom = s.foot, lastStand
	end
	if s.foot > 25 then
		topCount += 1
	end
	if s.g then
		maxGrounded = math.max(maxGrounded, s.foot)
		if math.abs(s.vy) < VY_STAND then
			lastStand = s.foot
			local dx = math.max(FX0 - s.x, s.x - FX1, 0)
			local dz = math.max(FZ0 - s.z, s.z - FZ1, 0)
			if math.sqrt(dx * dx + dz * dz) <= NEAR and s.foot > LIMIT then
				nearHigh += 1
			end
			if s.foot > BASE_TOP + 0.15 then
				standHigh += 1
			end
			local key = string.format("%.2f", math.floor(s.foot / 0.05 + 0.5) * 0.05)
			bins[key] = (bins[key] or 0) + 1
		end
	end
end
local binTxt = {}
for k, n in pairs(bins) do
	binTxt[#binTxt + 1] = k .. "x" .. n
end
table.sort(binTxt)
return string.format("samples %d, maxFoot %.2f (judge <= %.2f, also 9.50/11.10), jumpFrom %s, above25 %d, stand>%.2f %d, standNear>%.2f %d, groundedMax %.2f (info), standHeights %s",
	#samples, maxFoot, JUDGE, if jumpFrom then string.format("%.2f", jumpFrom) else "none", topCount, BASE_TOP + 0.15, standHigh, LIMIT, nearHigh, maxGrounded,
	table.concat(binTxt, " ", 1, math.min(#binTxt, 12)))
```

  - P1 동쪽 탑(W4-56 검수, V2a 2): 땅 모서리 NE (18.6, −30.6)·SE (18.6, −21.4)·NW (9.4, −30.6)·SW (9.4, −21.4)마다 QA `teleport { pos = { x, 0.7, z } }`로 놓고 3초 뒤 측정 조각을 돌린다(9초씩). 앞뒤로 서버 `state.sec.totals`의 `MOVE_*`를 읽는다. **판정(W4-78·W4-88 ③·W4-108)**: `maxFoot ≤ 9.50`(장터 바닥 0.7 + 설계 점프 높이 8.8), `stand>2.45 0`(받침 윗면보다 높은 곳에 선 표본 0), `above25 0`(막이 윗면 근처, C4-B05·RED C4-R08), `MOVE_*` 변화 0. **같이 적을 것(판정 아님)**: 행 계획 값 `maxFoot ≤ 11.10`(받침 윗면 + 8.8)과의 차, `standNear>0.85`(막이가 받침을 덮어 기대 0이다. 0이 아니면 그 높이를 적어 PM에게 넘긴다), `jumpFrom`(기대 0.70), 선 높이 분포(기대 0.70 하나), T18 값(SE·NW·SW에서 2.3~2.4초 만에 발 10.30). 기대 `maxFoot`은 약 9.42(땅 0.7 + T18 연속 첫 점프 8.72)라 9.50까지 여유가 0.08뿐이다. 9.50을 넘으면 W4-78 기준으로 실패로 적고, `jumpFrom`·선 높이 분포·`stand>2.45`·`above25`를 같이 적어 PM에게 넘긴다(받침·막이 위에 선 표본 없이 땅에서 뛴 높이만 조금 넘은 것인지 PM이 본다). 받침 위로 순간이동하는 시험은 하지 않는다(상자 안에 넣게 된다).
  - P2 서쪽 기둥(V2a 3): 모서리 (−17.4, −29.4)·(−17.4, −22.6)·(−10.6, −29.4)·(−10.6, −22.6)에서 기둥 가운데 (−14, −26) 쪽으로 9초씩. **판정(W4-88 ③)**: 상자가 없어 받침 위에서 뛸 수 있으니 `maxFoot ≤ 11.10`(받침 윗면 2.3 + 설계 점프 높이 8.8), `stand>2.45 0`(받침 윗면보다 높은 곳에 선 표본 0. 받침 위에 서는 것은 된다), `MOVE_*` 0. **같이 적을 것**: W4-78 식 9.50과의 차, `jumpFrom`(2.30이면 받침에서 뛴 것), 선 높이 분포(0.70과 2.30뿐이 기대). 받침보다 높은 곳에 서면 결함(design)으로 적고 다음 고치기에 막이를 넣는다(대비 사양은 통합 절 475줄, 이번에는 만들지 않는다). `play-plan.md` V2a 3번의 '9.5를 넘으면 판정은 PM'은 이 판정으로 읽는다.
  - P3 카메라(V2a 4): 통합 절 476줄 그대로. W4-78의 '탑 근처 두 자리 12방향'은 D (13, −35)와 C (15.5, −38)로 읽고, A·B와 판매 링 두 곳도 같이 잰다(RB-15).
  - P4 길(V2a 5): 통합 절 477줄 그대로.
  - P5 부팅·복제·허용 목록(V2a 1, V5a 4·10): 통합 절 478줄 그대로. 더해서 부팅 BootCheck 요약 줄(fail 0, CanQuery '계약 위반 파트 0', RayGrid 통과)을 증거 파일에 남긴다(W4-88 ④). 허용 목록 비교와 막이 정적 조건(C4-B01~B04·B07)은 V5a가 한다.
  - P6 CEO 눈(CEO 확인 1의 CEO-10): 통합 절 479줄 그대로.
  - 정보보안(V5, 정보보안팀 몫, RED C4-R08): V-111·RT-111(Client에서 막이를 지우고 탑에 올라도 코인·가방·노드 이득 0, Server의 `Barrier_Tower` 그대로, `MOVE_*`·판매·채광 기대는 레드팀 검토 5.1절).

- **지킬 것**: 통합 절 549~555줄 그대로이고 두 줄을 바꾼다.
  - 552줄(지역 변수 상한) 대신: 두 단 검사로 키오스크 블록 안의 지역 변수가 늘었다. 레포 밖 사본에서 lib·data와 이어 붙인 한 함수의 동시에 살아 있는 지역 변수를 세면 키오스크 블록 안 최대 약 147이다(상한 200). E1을 한 번 돌려 문법·상한 오류가 없음을 본다.
  - 553줄(S가 바뀌지 않는다) 대신: 키오스크 벽 식의 S는 이제 두 단까지 보고 막이가 덮은 면을 뺀다. 고치기 전 맵에서는 S가 10.30(FAIL), 막이 뒤에는 2.30(`PillarW_Base` 1단)이고 벽 윗면 13.2는 그대로다. `STEP_GAP` 4와 '두 단까지만'은 W4-108이 받은 값이라 바꾸지 않는다. 이 검사는 Zone1 키오스크 둘레만 본다(다음 존의 탑·기둥 일반 검사는 Z2 맵 작업의 후보).
  - 더한다: 막이는 클라이언트가 지울 수 있는 길막이라 보안 장치가 아니다. 앞으로 막이만으로 막은 자리(그 안·그 위·그 뒤)에 보상·프롬프트·노드·상자를 두지 않는다(RED C4-R13). 이 규칙은 레벨 디자인 §2.5에 적는다(L11).

#### C4-16 잠긴 카드의 자물쇠를 제목 아래로 내린다 (단위 D2. 근거: W4-58·W4-92, 결함 H-02, K4-10)

- **원인·자리·바꿀 내용**: 통합 절 559~633줄 그대로(값 (0.5,0,0,148), `40_shop` 73줄, `ui/99_validate` 머리 주석과 9b, 덤프 141줄).
- **Studio ① 바꾸기**: 시험 코드 11(한 번의 `execute_luau`, 양보 0. 다시 보내면 `ALREADY`).

```lua
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local SG = game:GetService("StarterGui")
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil or ST:FindFirstChild("UiCommon") == nil or ST:FindFirstChild("UiDump") == nil then
	return "STOP stage"
end
local lock = SG.Shop.Templates.ItemCard.Face.LockOverlay.Lock
local OLD, NEW = UDim2.new(0.5, 0, 0.4, 0), UDim2.new(0.5, 0, 0, 148)
if lock.Position == NEW then
	return "ALREADY " .. tostring(lock.Position)
end
if lock.Position ~= OLD or lock.AnchorPoint ~= Vector2.new(0.5, 0.5) or lock.Size ~= UDim2.fromOffset(32, 32) then
	return "STOP before " .. tostring(lock.Position) .. " / " .. tostring(lock.AnchorPoint) .. " / " .. tostring(lock.Size)
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local dumpFn = require(ST.UiDump:Clone())
local function ascii(s)
	return (string.gsub(s or "", "[\128-\255]+", "?"))
end
local a = string.split(dumpFn(L, nil, true), "\n")
lock.Position = NEW
local b = string.split(dumpFn(L, nil, true), "\n")
local t0, diff = os.clock(), {}
for i = 1, math.max(#a, #b) do
	if os.clock() - t0 > 5 then
		error("watchdog: c416-diff")
	end
	if a[i] ~= b[i] then
		diff[#diff + 1] = i
	end
end
return string.format("lines %d/%d diff %d | %s => %s", #a, #b, #diff, ascii(a[diff[1] or 0]), ascii(b[diff[1] or 0]))
```

- **Edit 확인 사례** (통합 절 672~680줄에서 아래만 바꾼다. 기대 값은 그대로다)
  1. E1: 시험 코드 12 그대로.
  2. E2: 시험 코드 13(아래). 'StarterGui 속성' 행은 `ShowDevelopmentGui` = true 때문에 전후 모두 FAIL이고 예상값이다(RB-02, W4-99).
  3. E3: ①의 결과 그대로.
  4. E4: 시험 코드 14(아래, 맨 앞에 시험 코드 2를 붙인다).
  5. E5: 시험 코드 15(아래).
  6. E6: 그대로(다시 보내면 `ALREADY {0.5, 0}, {0, 148}`).
  7. E7: 시험 코드 16 그대로.
  8. E8(선택 화면): 4c에서는 찍지 않는다(머리의 '화면 캡처'. 확인 Play V2b의 C4-16 P3이 대신한다).

시험 코드 13:

```lua
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil then
	return "STOP " .. STAGE .. " 없음"
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local rows = require(ST.UiValidate:Clone())(L)
local t0, pass, fail, mine = os.clock(), 0, 0, nil
for _, r in rows do
	if os.clock() - t0 > 5 then
		error("watchdog: c416-e2")
	end
	if r.pass then
		pass += 1
	else
		fail += 1
	end
	if string.find(r.check, "상점 카드 자물쇠", 1, true) then
		mine = r
	end
end
local function ascii(s)
	return (string.gsub(s or "", "[\128-\255]+", "?"))
end
return string.format("UI PASS %d / FAIL %d | lockRow %s | %s", pass, fail, tostring(mine and mine.pass), ascii(mine and mine.detail or "none"))
```

시험 코드 14(시험 코드 2를 맨 앞에 붙인다):

```lua
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local RS = game:GetService("ReplicatedStorage")
local SG = game:GetService("StarterGui")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil then
	return "STOP " .. STAGE .. " 없음"
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local built = nil
L.publish = function(g)
	built = g
	return g
end
require(ST.UiShop:Clone())(L)
local t0 = os.clock()
local function fp(root)
	local base = #root:GetFullName() + 2
	local lines = {}
	for _, d in root:GetDescendants() do
		if os.clock() - t0 > 5 then
			error("watchdog: c416-e4")
		end
		local s = string.sub(d:GetFullName(), base) .. "|" .. d.ClassName
		if d:IsA("GuiObject") then
			s ..= "|" .. tostring(d.Size) .. "|" .. tostring(d.Position) .. "|" .. tostring(d.AnchorPoint) .. "|" .. tostring(d.Visible) .. "|" .. tostring(d.Rotation)
		end
		lines[#lines + 1] = s
	end
	table.sort(lines)
	return lines
end
local A, B = fp(SG.Shop.Templates.ItemCard), fp(built.Templates.ItemCard)
local left = {}
for _, s in A do
	left[s] = (left[s] or 0) + 1
end
local onlyB = 0
for _, s in B do
	if (left[s] or 0) > 0 then
		left[s] -= 1
	else
		onlyB += 1
	end
end
local onlyA = 0
for _, n in left do
	onlyA += n
end
local lockB = tostring(built.Templates.ItemCard.Face.LockOverlay.Lock.Position)
built:Destroy()
return string.format("studio %d built %d onlyStudio %d onlyBuilt %d crc %08x/%08x builtLock %s", #A, #B, onlyA, onlyB, crc32(table.concat(A, "\n")), crc32(table.concat(B, "\n")), lockB)
```

시험 코드 15:

```lua
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil then
	return "STOP " .. STAGE .. " 없음"
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local txt = require(ST.UiDump:Clone())(L, { "Shop" })
local hits, t0 = {}, os.clock()
for _, line in string.split(txt, "\n") do
	if os.clock() - t0 > 5 then
		error("watchdog: c416-e5")
	end
	if string.find(line, "^%s*Lock | Frame |") then
		hits[#hits + 1] = line
	end
end
return #hits .. "|" .. (hits[1] or "")
```

- **확인 Play로 넘길 것**: 통합 절 829~833줄 그대로(V2b 1·2·3·5, P5는 T18M 폰). P3에 더한다: 자물쇠와 흐림(`LockOverlay`, Ink 투명 0.35)의 대비가 잘 보이는지 CEO가 본다(W4-92). 넘김 단추가 첫 카드 글자를 가리는 것(VP-02)은 이 행이 아니고 CEO 눈 확인 목록에 있다(W4-108, CEO-10).
- **지킬 것**: 통합 절 835~840줄 그대로.

#### C4-17 배너 제목이 잘리지 않게 Title 20·두 줄·자동 높이로 바꾼다 (단위 D2. 근거: W4-58·W4-92·W4-108, 결함 H-03, K5-06)

- **원인·자리·바꿀 내용**: 통합 절 844~876줄 그대로. 846줄 끝의 '가방 가득 배너 제목도 32 → 20이 된다(PM 질문 1, 권고는 받아들이기)'는 'W4-108 (A)로 받아들였다(CEO가 확인 Play에서 본다)'로 읽는다. 문구를 제목·부제로 나누는 안은 새 문자열 키가 생겨 쓰지 않는다(W4-92).
- **Studio (A) 바꾸기**: 시험 코드 17(한 번의 `execute_luau`, 양보 0. 다시 보내면 `ALREADY`). 기대는 통합 절 920줄 그대로다.

```lua
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local SG = game:GetService("StarterGui")
local RS = game:GetService("ReplicatedStorage")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil or ST:FindFirstChild("UiCommon") == nil or ST:FindFirstChild("UiDump") == nil then
	return "STOP stage"
end
local title = SG.Toasts.Templates.ToastBanner.Face.Title
if title.TextSize == 20 and title.TextWrapped and title.AutomaticSize == Enum.AutomaticSize.Y and title.TextTruncate == Enum.TextTruncate.None then
	return "ALREADY"
end
local st = title:FindFirstChildOfClass("UIStroke")
if title.TextSize ~= 32 or title.TextWrapped or title.AutomaticSize ~= Enum.AutomaticSize.None
	or title.TextTruncate ~= Enum.TextTruncate.AtEnd or title.Size ~= UDim2.new(1, -62, 0, 36)
	or title.Position ~= UDim2.new(0, 56, 0, 4) or st == nil or st.Thickness ~= 2.5 then
	return string.format("STOP before size=%g wrap=%s auto=%s trunc=%s", title.TextSize, tostring(title.TextWrapped), title.AutomaticSize.Name, title.TextTruncate.Name)
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local dumpFn = require(ST.UiDump:Clone())
local function ascii(s)
	return (string.gsub(s or "", "[\128-\255]+", "?"))
end
local a = string.split(dumpFn(L, nil, true), "\n")
title.TextSize = 20
title.TextWrapped = true
title.AutomaticSize = Enum.AutomaticSize.Y
title.TextTruncate = Enum.TextTruncate.None
local b = string.split(dumpFn(L, nil, true), "\n")
local t0, diff = os.clock(), {}
for i = 1, math.max(#a, #b) do
	if os.clock() - t0 > 5 then
		error("watchdog: c417-diff")
	end
	if a[i] ~= b[i] then
		diff[#diff + 1] = i
	end
end
return string.format("lines %d/%d diff %d | %s => %s", #a, #b, #diff, ascii(a[diff[1] or 0]), ascii(b[diff[1] or 0]))
```

- **Edit 확인 사례** (통합 절 922~929줄에서 아래만 바꾼다. 기대 값은 그대로다)
  1. E1: 시험 코드 18 그대로.
  2. B 키트 = Studio: 시험 코드 19(아래).
  3. E2·E5: 시험 코드 20(아래). 카메라 잠금을 쓰지 않는다(화면을 찍지 않는다). 맵 지문과 순서를 맞추지 않는다(X-04: D1의 지문은 `_Preview_`를 세지 않는다). 사본 폴더 `__SelfCheck_D2.C417`과 미리보기 `_Preview_D2`는 같은 호출 안에서 지우고, `__SelfCheck_D2`가 비면 그것도 지운다. 기대는 통합 절 926~927줄 그대로다.
  4. E6(선택 화면): 4c에서는 찍지 않는다(확인 Play V2b의 C4-17 P1~P3이 대신한다).
  5. 공통: 통합 절 929줄 그대로(양보하는 호출은 `task.spawn` 안, 바깥 마감 20초, 돌려주는 글은 키 이름과 숫자뿐).

시험 코드 19:

```lua
local STAGE = "__Stage_D2" -- 검수(VD2)가 자기 폴더에 다시 올렸으면 "__Stage_VD2"
local RS = game:GetService("ReplicatedStorage")
local SG = game:GetService("StarterGui")
local ST = game:GetService("ServerStorage"):FindFirstChild(STAGE)
if ST == nil then
	return "STOP " .. STAGE .. " 없음"
end
local L = require(ST.UiCommon:Clone())(RS.Shared.UI)
local builds = {}
L.publish = function(g)
	builds[#builds + 1] = g
	return g
end
require(ST.UiToasts:Clone())(L)
require(ST.UiToasts:Clone())(L)
local t0 = os.clock()
local function fp(root)
	local base = #root:GetFullName() + 2
	local lines = {}
	for _, d in root:GetDescendants() do
		if os.clock() - t0 > 5 then
			error("watchdog: c417-b")
		end
		local s = string.sub(d:GetFullName(), base) .. "|" .. d.ClassName
		if d:IsA("GuiObject") then
			s ..= "|" .. tostring(d.Size) .. "|" .. tostring(d.Position) .. "|" .. tostring(d.AnchorPoint) .. "|" .. tostring(d.Visible) .. "|" .. d.AutomaticSize.Name
		end
		if d:IsA("TextLabel") then
			s ..= "|" .. tostring(d.TextSize) .. "|" .. d.FontFace.Weight.Name .. "|" .. tostring(d.TextWrapped) .. "|" .. d.TextTruncate.Name
		elseif d:IsA("UIStroke") then
			s ..= "|" .. tostring(d.Thickness) .. "|" .. d.ApplyStrokeMode.Name
		end
		lines[#lines + 1] = s .. "|" .. tostring(d:GetAttribute("StringKey"))
	end
	table.sort(lines)
	return lines
end
local A, B, B2 = fp(SG.Toasts), fp(builds[1]), fp(builds[2])
local same = table.concat(B, "\n") == table.concat(B2, "\n")
for _, g in builds do
	g:Destroy()
end
local left = {}
for _, s in A do
	left[s] = (left[s] or 0) + 1
end
local onlyB = 0
for _, s in B do
	if (left[s] or 0) > 0 then
		left[s] -= 1
	else
		onlyB += 1
	end
end
local onlyA = 0
for _, n in left do
	onlyA += n
end
return string.format("studio %d built %d onlyStudio %d onlyBuilt %d same %s", #A, #B, onlyA, onlyB, tostring(same))
```

시험 코드 20:

```lua
local RS, SS, SG = game:GetService("ReplicatedStorage"), game:GetService("ServerStorage"), game:GetService("StarterGui")
local TS = game:GetService("TextService")
local ROOT, PREVIEW = "__SelfCheck_D2", "_Preview_D2" -- 검수(VD2)는 "__SelfCheck_VD2", "_Preview_VD2"
local stale = workspace:FindFirstChild(PREVIEW)
if stale then
	stale:Destroy() -- 내 단위가 앞서 남긴 것만 지운다(이름이 내 것이다)
end
local root = SS:FindFirstChild(ROOT)
if root == nil then
	root = Instance.new("Folder")
	root.Name = ROOT
	root.Parent = SS
end
local old = root:FindFirstChild("C417")
if old then
	old:Destroy()
end
local bin = Instance.new("Folder")
bin.Name = "C417"
bin.Parent = root
local prev = Instance.new("Folder")
prev.Name = PREVIEW
local function cleanup()
	prev:Destroy()
	bin:Destroy()
	if #root:GetChildren() == 0 then
		root:Destroy()
	end
end
local CASES = { { "ko", "toast.soon_zone" }, { "en", "toast.soon_zone" }, { "ko", "toast.bag_full" }, { "en", "toast.bag_full" } }
local function run()
	local function copy(inst)
		local c = inst:Clone()
		c.Parent = bin
		return c
	end
	local C = require(copy(game:GetService("StarterPlayer").StarterPlayerScripts.Client.Controllers.ToastController))
	local HUD = require(copy(RS.Shared.Strings.Hud))
	local Theme = require(copy(RS.Shared.UI.Theme))
	local LOCALE = "ko"
	C._deps = {
		names = {},
		config = {},
		net = {},
		sfx = {},
		format = { coins = tostring },
		theme = Theme,
		strings = {
			get = function(key, _, lang)
				return HUD[lang or "ko"][key] or HUD.ko[key] or ("?" .. key)
			end,
			has = function(key)
				return HUD.ko[key] ~= nil and HUD.en[key] ~= nil
			end,
		},
		uiState = {
			get = function(k)
				return if k == "locale" then LOCALE else nil
			end,
		},
		iconKit = {
			build = function(_, size)
				local f = Instance.new("Frame")
				f.Size = UDim2.fromOffset(size, size)
				return f
			end,
		},
	}
	C._load()
	local function measure(text, font, size, width)
		local p = Instance.new("GetTextBoundsParams")
		p.Text, p.Font, p.Size, p.Width = text, font, size, width
		return TS:GetTextBoundsAsync(p)
	end
	-- E2
	local e2, ok2 = {}, true
	for _, cs in CASES do
		LOCALE = cs[1]
		local clone, height = C._build(SG.Toasts.Templates, "banner", cs[2], nil)
		local face = clone.Face
		local title, sub = face.Title, face.Sub
		local W = clone.Size.X.Offset * title.Size.X.Scale + title.Size.X.Offset
		local faceH = clone.Size.Y.Offset * face.Size.Y.Scale + face.Size.Y.Offset
		local b = measure(title.Text, title.FontFace, title.TextSize, if title.TextWrapped then W else 10000)
		local one = measure("가A", title.FontFace, title.TextSize, 10000)
		local nat = measure(title.Text, title.FontFace, title.TextSize, 10000)
		local lines = math.floor(b.Y / one.Y + 0.5)
		local boxH = if title.AutomaticSize == Enum.AutomaticSize.Y then math.max(title.Size.Y.Offset, b.Y) else title.Size.Y.Offset
		local pass = b.X <= W + 0.5 and b.Y <= boxH + 0.5 and height == 76
		if cs[2] == "toast.bag_full" then
			pass = pass and sub.Visible and lines == 1 and title.Position == UDim2.new(0, 56, 0, 4)
		else
			pass = pass and not sub.Visible and lines <= 2 and boxH <= faceH - 5
				and title.Position == UDim2.new(0, 56, 0.5, 0) and title.AnchorPoint == Vector2.new(0, 0.5)
		end
		ok2 = ok2 and pass
		e2[#e2 + 1] = string.format("%s %s %s W=%d natX=%.1f lines=%d bY=%.1f boxH=%.1f faceH=%d", cs[1], cs[2], if pass then "PASS" else "FAIL", W, nat.X, lines, b.Y, boxH, faceH)
		clone:Destroy()
	end
	-- E5
	local part = Instance.new("Part")
	part.Name = "Board"
	part.Anchored, part.CanCollide, part.CanQuery, part.CanTouch = true, false, false, false
	part.Transparency = 1
	part.Size = Vector3.new(19, 7, 0.2)
	part.CFrame = CFrame.new(0, 300, 0)
	part.Parent = prev
	local sheet = Instance.new("SurfaceGui")
	sheet.Name = "Sheet"
	sheet.Face = Enum.NormalId.Front
	sheet.SizingMode = Enum.SurfaceGuiSizingMode.FixedSize
	sheet.CanvasSize = Vector2.new(760, 280)
	sheet.Parent = part
	local canvas = Instance.new("Frame")
	canvas.Name = "Canvas"
	canvas.BackgroundTransparency = 1
	canvas.BorderSizePixel = 0
	canvas.Parent = sheet
	local scale = Instance.new("UIScale")
	scale.Name = "Scale"
	scale.Parent = canvas
	local made = {}
	for i, cs in CASES do
		LOCALE = cs[1]
		local clone = C._build(SG.Toasts.Templates, "banner", cs[2], nil)
		clone.Position = UDim2.fromOffset(20 + ((i - 1) % 2) * 280, 20 + math.floor((i - 1) / 2) * 96)
		clone.Parent = canvas
		made[i] = clone
	end
	prev.Parent = workspace
	local e5, ok5, zero = {}, true, true
	for _, s in { 1, 0.85, 0.9375, 1.333 } do
		scale.Scale = s
		canvas.Size = UDim2.fromScale(1 / s, 1 / s)
		task.wait()
		task.wait()
		for i, clone in made do
			local face = clone.Face
			local title, sub = face.Title, face.Sub
			local tp, ts, fpos, fs = title.AbsolutePosition, title.AbsoluteSize, face.AbsolutePosition, face.AbsoluteSize
			if ts.Y > 0 then
				zero = false
			end
			local tol = 0.5 * s
			local inside = ts.Y > 0 and tp.Y >= fpos.Y - tol and tp.Y + ts.Y <= fpos.Y + fs.Y + tol
			local apart = (not sub.Visible) or (tp.Y + ts.Y <= sub.AbsolutePosition.Y + tol)
			local pass = title.TextFits and inside and apart
			ok5 = ok5 and pass
			e5[#e5 + 1] = string.format("s=%.4g %s %s %s fits=%s titleH=%.1f textH=%.1f", s, CASES[i][1], CASES[i][2], if pass then "PASS" else "FAIL", tostring(title.TextFits), ts.Y / s, title.TextBounds.Y / s)
		end
	end
	local r5 = if zero then "E5 NOMEASURE" else ((if ok5 then "E5 PASS" else "E5 FAIL") .. " | " .. table.concat(e5, " | "))
	return (if ok2 then "E2 PASS" else "E2 FAIL") .. " | " .. table.concat(e2, " | ") .. " || " .. r5
end
local done, ok, res = false, false, nil
task.spawn(function()
	ok, res = pcall(run)
	done = true
end)
local deadline = os.clock() + 20
while not done do
	if os.clock() > deadline then
		cleanup()
		error("watchdog: c417-e2e5")
	end
	task.wait()
end
cleanup()
if ok then
	return res
end
return "E2E5 ERROR " .. (string.gsub(tostring(res), "[\128-\255]+", "?"))
```

- **확인 Play로 넘길 것**: 통합 절 1169~1175줄 그대로(V2b 6, P6은 T18M 폰). P3의 '32에서 20으로 작아진 제목이 어색한지 CEO가 본다(PM 질문 1)'는 'CEO 확인 1의 CEO-08에서 본다(W4-108)'로 읽는다. 더한다(관찰만): 영어 배너가 두 줄일 때 토스트 둘째 줄과 상점 패널 윗선이 겹쳐 보이는지 CEO가 본다(W4-99·W4-102, CEO-10).
- **지킬 것**: 통합 절 1177~1182줄 그대로. 1177줄의 'PM 질문 1'은 'W4-108 (A)'로 읽는다.

#### C4-18 디자인 문서를 T18 실측과 4c 코드에 맞춘다 (단위 D1·D2. 근거: W4-54·W4-52·W4-49·W4-59(H-06)·W4-70·W4-78·W4-89·W4-91·W4-93·W4-102·W4-108, 결함 G-02·H-06, 판단 자료 K3-01·K7-01·K7-11·K8-01·K8-03·K8-04)

- **원인**: 통합 절 1186~1191줄 그대로. 더한다: 두 단 검사(C4-15 ④)로 레벨 디자인 §2.3.2의 S 정의가 바뀐다(W4-78·W4-108). W4-93이 'K8-01·K8-03 두 실측은 창 포커스 없이 15fps 화면에서 잰 값'이라고 적었다(표본은 Heartbeat 60Hz). W4-91이 W4-42를 고쳐 Z5a 디딤돌 기준을 정했다. RED 검토가 막이 뒤·위에 보상을 두지 않는 규칙을 디자인에 걸었다(C4-R13).
- **단위와 자리**:
  - D1: `docs/zone1-level-design.md`(L1~L19), `build/README.md`(R1~R9).
  - D2: `docs/ui-ux-spec.md`(U1~U20, S1~S7), `build/ui/README.md`(Q1~Q4).
  - 이 행에 넣지 않는 문서(W4-102·W4-108·X-17): UI 스펙 §3.7(W4-81), §5.3.5(W4-90), §4.4 표의 '가판 앞' 행(W4-90), §5.6.1 판매 잠금(W4-82), §2.3 UIScaler 정리(W4-86)는 4c가 끝난 뒤 PM이 CA·CB 결과를 보고 같은 v0.2.2 행에 더한다. VDOC-4 일곱 곳과 `zone1-level-design-z5.md` 6장 2번·4번, UI 스펙 §5.3.4·이월 K2-19(W4-111)는 T19 전 문서 묶음이다. D2는 4c에서 이것들을 쓰지 않는다.
- **바꿀 내용**: 통합 절 1193~1862줄의 쌍을 그대로 쓴다(바꿈·넣음의 규칙, 줄 번호에 기대지 않기, PowerShell 리다이렉트 금지, 날짜 규칙도 그대로). 다만 아래 쌍은 이 파일의 글로 바꾸고 L19는 새로 더한다. D2의 쌍(U·S·Q)은 하나도 바꾸지 않았다.

| 번호 | 단위 | 바꾼 것 | 까닭 |
|---|---|---|---|
| L1 | D1 | 버전 칸에 '키오스크 벽 식의 두 단 S(W4-78)'를 더함 | RB-14·W4-108로 §2.3.2가 바뀐다 |
| L9 | D1 | '(평지, 60Hz 표본)'을 '(평지, Heartbeat 60Hz 표본. 창 포커스가 없어 화면은 15fps였다)'로 | W4-93 |
| L10 | D1 | 끝 두 문장을 두 단 S의 정의와 4c 앞뒤 값으로(Q-17에 더한 것이라고 적음). '10.14'는 한 번 그대로 | RB-14·W4-78·W4-108 |
| L11 | D1 | §2.5 새 글머리에 '막이만으로 막은 자리에 보상·프롬프트·노드·상자를 두지 않는다' 한 문장을 더함 | RED C4-R13(디자인 몫 조건) |
| L17 | D1 | 변경 기록 행에 두 단 S, §2.5 규칙, W4-78·W4-108·W4-93·W4-91을 더함 | 위 바뀐 쌍 |
| L18 | D1 | Z5a 기준 문장과 W4-91을 더함 | W4-91 |
| L19 | D1 | 새 쌍: §2.3.2 같은 문단의 S 정의 문장 끝에 '웨이브 4c부터는 두 단까지 본다. 이 문단 끝' | 같은 문단의 S 정의가 한 곳에서만 1단으로 남지 않게 |
| R3 | D1 | 파일 표 99_validate 행의 키오스크 투명 벽 설명에 두 단 S를 더함(앞 글을 넓혔다) | RB-14 |
| R5 | D1 | '웨이브 4c' 절을 21줄로 다시 씀(제목, 두 단 검사 행, 계산, 결과의 S·rayGrid 빈자리, 맵 지문의 미리보기 제외) | RB-14·BASE C4-R11·X-04 |
| R6 | D1 | '두 단 오르기는 키오스크 행의 S 계산에 합쳐'를 더함 | RB-14 |
| R9 | D1 | 빈자리 대신 끝 검수 실측 값(Slabs 12,542·NorthEastLedge_Steps 33 …)을 적음 | RB-16·W4-102. 막이는 지면 격자에 안 보여 4c 뒤에도 같다(E1에서 확인) |

##### docs/zone1-level-design.md

**L1** 머리 표 '버전' 칸 — 바꿈. 앞:
```text
| 버전 | v0.2.6 (2026-11-21, 웨이브 4a 문서 갱신:
```
뒤:
```text
| 버전 | v0.2.7 (2026-12-05, 웨이브 4c: 게이트 탑 막이 `Barrier_Tower`(W4-56)와 키오스크 벽 식의 두 단 S(W4-78), 점프 실측 문장(W4-59 H-06)). v0.2.6은 2026-11-21(웨이브 4a 문서 갱신:
```

**L9** §2.3.2 같은 문단의 식 설명 — 바꿈. 앞:
```text
그래서 벽 윗면을 '가까운 설 수 있는 가장 높은 면 + 점프 실측 + 2' 이상으로 올렸다. 식: **벽 윗면 ≥ S + 8.8 + 2**. 점프 실측 8.8은 발이 오르는 높이(뚜껑 위 연속 점프에서 HRP 최고 19.2)이고, S는
```
뒤:
```text
그래서 벽 윗면을 '가까운 설 수 있는 가장 높은 면 + 점프 높이 + 2' 이상으로 올렸다. 식: **벽 윗면 ≥ S + 8.8 + 2**. 8.8은 발이 오르는 높이의 위쪽 끝으로 잡은 값이다(웨이브 2d: 뚜껑 위 연속 점프에서 HRP 최고 19.2). T18 K8-01 실측(평지, Heartbeat 60Hz 표본. 창 포커스가 없어 화면은 15fps였다)은 제자리 점프 7.3(7.31. 설정 7.2 + 0.11)이고, 키를 누른 채 이어 뛰면 첫 번이 가장 높아 최대 8.7(8.72. 둘째 8.05, 그 뒤 7.3~7.6)이다. 못 오르게 막는 계산(이 식, `99_validate`의 `JUMP_RISE`, 벽 윗면 13.2)은 8.8이 실측 최대보다 높아 안전 쪽이라 다시 계산하지 않는다. 거꾸로 점프로 오를 수 있어야 하는 높이는 제자리 7.3보다 낮게 잡는다(부록 `zone1-level-design-z5.md`의 디딤돌 한 칸 1.0 이하와 턱 4.6은 그렇다). S는
```

**L19** §2.3.2 같은 문단의 S 정의 문장 끝 — 바꿈. 앞:
```text
충돌 윗면의 최고 높이다(키오스크 중심에서 수평 16 안, `Booth` 안 부품은 뺀다).
```
뒤:
```text
충돌 윗면의 최고 높이다(키오스크 중심에서 수평 16 안, `Booth` 안 부품은 뺀다. 웨이브 4c부터는 두 단까지 본다. 이 문단 끝).
```

**L10** §2.3.2 '지붕 위와 벽 위에는 서지 못한다' 문단의 끝 두 문장 — 바꿈. 앞:
```text
더 높은 `Gate/Tower_Shaft1` 윗면(10.3)은 지면에서 한 번에 오를 수 없고 키오스크 가장자리에서 11 이상 떨어져 있어(점프 거리 약 8) 식에 넣지 않는다. 실제 점프로 확인하는 일은 T18이다(`Base` 가장자리 8방향과 모서리 8곳에서 연속 점프 열 번씩).
```
뒤:
```text
탑 몸통 윗면(`Tower_Shaft1` 10.3)은 지면에서 한 번에는 오를 수 없지만, T18에서 받침(윗면 2.3) 위에서 한 번 더 뛰어 올라섰다(H-05). 그래서 웨이브 4c에 S를 두 단까지 보게 넓혔다(W4-78·W4-108. 이월 문서 Q-17의 '지면에서 한 번 뛰어 닿는 면'에 더한 것이다): 지면에서 한 번 뛰어 닿는 면(1단)과, 1단 면 위에서 한 번 더 뛰어 닿고(윗면 ≤ 1단 윗면 + 8.8) 그 면과 수평 틈이 4 이하인 면(2단)이다. 투명 막이(`BarrierOnly`)가 윗면을 덮은 면(막이의 가로세로가 그 면을 덮고, 막이 아랫면이 그 면 윗면 + 0.05 이하, 막이 윗면이 그 면 윗면 + 5 이상)은 설 수 없는 면이라 뺀다. 게이트 탑 막이(§2.3.1)가 받침 윗면부터 지붕 윗면까지 덮으므로 4c 뒤 S는 `PillarW_Base` 2.3(1단)이고 벽 윗면 13.2는 그대로다(막이가 없던 맵을 이 식으로 재면 S가 `Tower_Shaft1` 10.3(2단, 받침 위에서)이라 `99_validate`가 FAIL이다). 벽 실측은 T18 K8-03(가장자리 8방향 + 모서리 8곳에서 앞으로 밀며 연속 점프 4초씩, 발 최고 10.14, 벽 안·발 8.0 이상에 선 프레임 0, 판매 링 반지름 7에서 카메라 12.5).
```

**L11** §2.5 새 글머리 — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
- 키오스크 안 벽(웨이브 2d, W2-51)은 위 울타리 뒤 벽과 같은 규칙으로 `Plaza.Kiosk.Booth` 안에 9개(벽 8 + 뚜껑 1)가 있다(§2.3.2).
```
넣을 줄:
```text
- 게이트 탑 막이 1(`Plaza.Gate.Barrier_Tower`, 웨이브 4c, W4-56)도 같은 규칙이다(§2.3.1). 막이는 플레이어 화면에서 지울 수 있는 길막이일 뿐 서버 판정이 아니다. 그래서 막이만으로 막은 자리(그 안·그 위·그 뒤)에는 보상·프롬프트·노드·상자를 두지 않는다(둬야 하면 서버 판정을 따로 둔다. 웨이브 4c 정보보안 검토).
```

**L17** 부록 F 변경 기록 새 행(v0.2.6 행 바로 아래) — 아래 글이 든 줄(파일에 한 줄뿐)의 바로 아래에 1줄을 넣는다. 기준 글:
```text
| 2026-11-21 | v0.2.6 |
```
넣을 줄:
```text
| 2026-12-05 | v0.2.7 | 웨이브 4c(PM 결정 W4-56·W4-78·W4-108·W4-59·W4-93·W4-42·W4-91, T18 H-05·H-06·E-02). §2.3.1: 게이트 탑 막이 `Barrier_Tower`(7×28.2×7, 받침 자리 y 2.3~30.5, `BarrierOnly`)와 까닭·치수, 서쪽 기둥을 막지 않는 까닭(받침 2.3 + 8.8 = 11.1 < 15.3). §2.3.2: 키오스크 벽 식의 S를 두 단까지 보고 막이가 덮은 면을 뺐다(4c 뒤 S는 `PillarW_Base` 2.3, 벽 윗면 13.2 그대로), 점프 실측을 T18 K8-01 값(제자리 7.3, 키를 누른 채 이어 뛸 때 첫 번 최대 8.7)으로 적고 식의 8.8은 못 오르게 막는 계산의 안전 쪽 값으로 두었다(다시 계산 없음), T18 K8-03 결과를 적었다. §1.1 점프 줄. §1.3·§2.5·§2.8·§6.1~6.3: 투명 벽 11 → 12, §2.5: 막이만으로 막은 자리에 보상을 두지 않는다. §6.3: NorthEastLedge 디딤돌은 걸어서는 막히고 점프로 오른다(W4-42·W4-91) |
```

**L18** §6.3 숨은 상자 키트의 '바위 턱과 디딤돌' 글머리 끝 문장 — 바꿈. 앞:
```text
윗면 사슬 한 칸은 모두 1.0 이하라 걸어서도 오른다.
```
뒤:
```text
윗면 사슬 한 칸은 모두 1.0 이하지만 걸어서는 막히고 점프로 오른다(T18 E-02: 한 칸 0.9 오름에 폭 3이라 걷기로는 막히고, 지면에서 점프 한 번으로 턱 위에도 선다. 걸어서 오르게 바꾸는 일은 Z5a이고 기준은 '모든 칸의 오름이 걸어서 오른 실측값 이하'다, W4-42·W4-91).
```

##### build/README.md

**R3** 파일 표 99_validate 행 — 바꿈. 앞:
```text
계약·태그·`BarrierOnly` 위치 규칙·키오스크 투명 벽(개수·규칙 값·카운터 위 같은 자리·벽 윗면 식, W2-51·W3-51)
```
뒤:
```text
계약·태그·`BarrierOnly` 위치 규칙(울타리 뒤 2·키오스크 9·게이트 탑 막이 1, 막이 자리·크기·규칙 값, W4-56)·키오스크 투명 벽(개수·규칙 값·카운터 위 같은 자리·벽 윗면 식, W2-51·W3-51. 식의 S는 두 단까지 보고 막이가 덮은 면은 뺀다, W4-78)
```

**R5** '웨이브 4c' 절(새, '## 검증과 대조' 바로 앞) — 줄 전체가 `## 검증과 대조`인 줄(파일에 한 줄뿐)의 바로 위에 21줄을 넣는다 (끝 줄은 빈 줄).
넣을 줄의 첫 줄(`#`로 시작해 글 안에 적는다): `## 웨이브 4c: 게이트 탑 막이와 두 단 오르기 검사 (2026-12-05)` 그다음 20줄 (그다음 첫 줄은 빈 줄):
```text

T18 플레이테스트(H-05)에서 동쪽 게이트 탑 첫 칸(`Tower_Shaft1` 윗면 10.3)에 올라설 수 있었다. 기준은 `docs/plans/reviews/2026-11-21-wave4-decisions.md`의 W4-56·FD-VDZ-1(막이 상자. 새로 설계하지 않았다)과 W4-78·W4-108(두 단 검사)이다.

| 결함 | 고친 것 | 파일 |
|---|---|---|
| H-05 게이트 탑 첫 칸(`Tower_Shaft1` 윗면 10.3)에 올라섬(W4-56) | `Gate`(Atomic) 안에 `Barrier_Tower` 7 × 28.2 × 7(월드 중심 (14, 16.4, −26), y 2.3~30.5, 받침 자리 그대로). 규칙은 키오스크 벽과 같다(`barrierOpts()`를 Gate 절 앞으로 옮겨 같이 쓴다). 서쪽 기둥은 막지 않는다 | `30_plaza`, `99_validate`('`BarrierOnly` 위치 규칙' 행), 레벨 디자인 §2.3.1·§2.3.2·§2.5·§2.8·§6.1~6.3 |
| H-05를 미리 못 잡은 검사: 키오스크 벽 식의 S가 '지면에서 한 번 뛰어 닿는 면'만 셌다(W4-78) | S를 두 단까지 본다(1단 면 위에서 한 번 더 뛰어 닿고 수평 틈 4 이하인 면). `BarrierOnly` 상자가 윗면을 덮은 면은 뺀다 | `99_validate`('키오스크 투명 벽' 행), 레벨 디자인 §2.3.2 |

**계산**: 탑은 받침(윗면 2.3, 테두리 0.8) 위로 8.0씩 오르는 충돌 계단(`Tower_Shaft1`~`3`)인데 키를 누른 채 이어 뛰는 첫 두 번이 8.72·8.05라 땅 모서리에서 밀며 연타하면 받침을 거쳐 첫 칸에 오른다(T18 K8-01·K8-02). 상자가 받침 자리를 받침 윗면부터 지붕 윗면 30.5까지 덮어 받침 위에도 서지 못한다. 둘레 15 안에서 설 수 있는 가장 높은 면은 키오스크 `Base` 1.2라 1.2 + 8.8 = 10.0 < 30.5다. 가로세로가 받침과 같아 아치 아래 길(x −11.7 ~ 10.5, 폭 22.2)은 그대로다. 서쪽 기둥은 받침 윗면 2.3 + 8.8 = 11.1이 몸통 윗면 15.3보다 낮다. 두 단 검사로 재면 막이가 없던 맵의 S는 `Tower_Shaft1` 10.3(받침 위에서 2단)이라 벽 윗면 13.2 < 10.3 + 8.8 + 2 = 21.1로 FAIL이고, 막이 뒤 S는 `PillarW_Base` 2.3(1단)이라 2.3 + 8.8 + 2 = 13.1 ≤ 13.2로 PASS다.

**결과(2026-12-05)**

- `99_validate` 기본 실행(`ARGS = {}`): 키트를 돌리기 전 <값: (가) RESULT 줄>, 돌린 뒤 **`RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`**. '`BarrierOnly` 위치 규칙' 행: <값: (나) 상세>. '키오스크 투명 벽' 행의 S: 돌리기 전 <값: (가) S와 면 이름>, 돌린 뒤 <값: (나) S와 면 이름>. '지면 광선 격자(Baseplate 제외)' 행은 돌리기 전과 같다. 'rayGrid(BootCheck 규칙)' 행의 첫 맞은 파트 태그: <값: (가) → (나) 분포>. 투명 마커·벽 219 → 220, 정적 렌더 합계 1,227 그대로.
- 탑 윗면 노출: <값: (가)·(나)>. 상자 윗면에 닿는 길: <값: (가)·(나)>. Plaza에서 막이 줄만 뺀 해시: <값: 빼고 낸 해시>(`e59fbfea/132`와 같아야 한다).
- 해시(`ARGS = { snap = true }`, 열두 곳): 바뀐 것은 **Plaza `e59fbfea/132` → `<새 값>/133`**뿐이다. 그대로인 열한 곳: Ground `c22f239e/75`, Cliffs `4e487b88/303`, OreSpawns `4a19fafd/239`, TempPhase1 `5930bf4c/116`, ZoneData.Zone1 `31868844/63`, Secrets `80169378/69`, Landmarks `7175eb90/78`, Props `e5205f0a/765`, Ores `f3a8a705/67`, Pickaxes `53b632ba/53`, SpawnLocation `befaa82f/1`. `30_plaza`는 세 번 돌려도 같은 해시다.
- 맵 지문(이월 문서 7.3 방법, `Workspace._Preview_*` 아래는 세지 않는다): `Workspace` BasePart 1,449 → 1,450, 합 (−6669.09, 12177.31, −173080.35) → <값: 합>(기대 (−6655.09, 12193.71, −173106.35)). 태그 `BarrierOnly` 11 → 12.
- 서명(`길이 | 줄바꿈 | crc32`, Studio 조각 모듈과 같다): `30_plaza.luau` <값: 서명>, `99_validate.luau` <값: 서명>. 그대로인 파일: `lib/00_common.luau` 25410 \| 539 \| `6ce3d08b`, `data/zone1_layout.luau` 4866 \| 135 \| `cace63d5`, `45_secrets.luau` 9956 \| 146 \| `2358166c`, `tools/kiosk_leak_check.luau` 6223 \| 127 \| `1a356926`.
- RT-57 스캐너: `Workspace.Zone1.Plaza`에 스크립트 0개, FAIL 0.
- 올라서기 시험(탑·서쪽 기둥 땅 모서리 4곳씩 9초), 카메라 48방향, 길 걷기는 4c 확인 Play가 한다.

```

**R6** '검증과 대조' 첫 항목 끝 — 바꿈. 앞:
```text
웨이브 3 끝은 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`(합계 1,227)이고 늘어난 넷은 숨은 상자 검사(13절)다.
```
뒤:
```text
웨이브 3 끝은 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`(합계 1,227)이고 늘어난 넷은 숨은 상자 검사(13절)다. 웨이브 4c 끝도 `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`이다(게이트 탑 막이 검사는 '`BarrierOnly` 위치 규칙' 행에, 두 단 오르기는 '키오스크 투명 벽' 행의 S 계산에 합쳐 행 수 그대로).
```

**R9** '검증과 대조'의 지면 광선 격자 '지금 맵' 문장 — 바꿈. 앞:
```text
지금 맵: 점 14,239, 구멍 0, 맞은 곳 Slabs 12,575·Floors 1,399·Sills 216·SpawnLocation 49.
```
뒤:
```text
지금 맵(웨이브 4c 끝): 점 14,239, 구멍 0, 맞은 곳 Slabs 12,542·NorthEastLedge_Steps 33·Floors 1,399·Sills 216·SpawnLocation 49. 웨이브 3부터 `Secrets`의 바위 턱·디딤돌(`NorthEastLedge_Steps`, 태그 `Ground`)이 맞은 곳에 들어가 `Slabs`가 그만큼 줄었다(웨이브 2 값: Slabs 12,575·Floors 1,399·Sills 216·SpawnLocation 49).
```

- **Edit 확인 사례**(Play·Studio 없이. 통합 절 1866~1871줄을 이것으로 바꾼다. 문서 확인 스크립트 둘은 두 단위의 항목을 같이 보므로 단위마다 내 항목 줄만 판정한다, X-05)
  1. **E1 `_c418_doccheck.py`**: `python -I -X utf8 C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/pm9/c4/_c418_doccheck.py <design 레포 루트>`. D1은 이름이 `H06-1`·`H06-2`·`H06-3`·`H06-5`·`FMT-lvl`·`TBL | 점프 |`·`KEEP 식`인 일곱 줄만 본다(고치기 전 FAIL 4: H06-1·2·3·5 → 고친 뒤 0). D2는 나머지 31줄(`W54-1`~`W54-7`, `IN-1`~`IN-9`, `H06-4`, `FMT-ui`, `TBL`의 UI 11줄, `KEEP 비콘`, `KEEP §4.3`)만 본다(고치기 전 FAIL 17 → 고친 뒤 0). 마지막 줄의 `fail=n / 38`은 단위 판정에 쓰지 않는다.
  2. **E2 `_intd/doccheck_d.py`**: `python -I -X utf8 C:/Users/DKSWJ_~1/AppData/Local/Temp/claude/6f80b02d5f768d0a/cf993e27-f72d-4a60-9045-d8c348e96f9b/scratchpad/pm9/c4/_intd/doccheck_d.py <design 레포 루트>`. D1은 `LV-1`~`LV-5`·`RM-1`(고치기 전 FAIL 6 → 0), D2는 `UI-1`~`UI-5`·`RM-2`(고치기 전 FAIL 6 → 0)만 본다. `KP-1`·`KP-2`는 네 파일을 섞어 보므로 단위마다 아래 한 줄로 내 파일만 본다(빈자리를 채운 뒤 둘 다 `True`).
     - D1: `python -I -X utf8 -c "import re,sys;R=sys.argv[1];Z=open(R+'/docs/zone1-level-design.md',encoding='utf-8').read();B=open(R+'/build/README.md',encoding='utf-8').read();print('KP-1',not re.search(r'C4-[0-9]{2}',Z+B) and Z.count('같은 행에 합친다')==0);print('KP-2',not re.search(r'<(새 값|값)[^>]*>',B))" <design 레포 루트>`
     - D2: `python -I -X utf8 -c "import re,sys;R=sys.argv[1];U=open(R+'/docs/ui-ux-spec.md',encoding='utf-8').read();B=open(R+'/build/ui/README.md',encoding='utf-8').read();print('KP-1',not re.search(r'C4-[0-9]{2}',U+B) and U.count('같은 행에 합친다')==0);print('KP-2',not re.search(r'<(새 값|값)[^>]*>',B))" <design 레포 루트>`
     - 두 단위가 다 끝난 뒤의 전체 `fail=0 / 38`·`fail=0 / 14`와 CODE-1~3(E3)은 완결성 점검(영역 D)만 본다. 이 절의 글(통합 절 + 이 파일)을 레포 밖 사본에 적용해 빈자리를 채우면 둘 다 `fail=0`이다(확인했다).
  3. **E3 문서 ↔ 코드**: 통합 절 1869줄 그대로(완결성 점검에서. D는 CB를 기다리지 않는다).
  4. **(선택) E4 숫자 대조**(D2): 시험 코드 21 그대로, 기대는 통합 절 1870줄 그대로.
  5. **E5 형식·범위**: 고친 문서의 '길이 \| 줄바꿈 \| crc32'를 보고에 적는다(날짜가 2026-12-05면 D1 레벨 디자인 173566 \| 1682 \| `a1131fe8`, D2 UI 스펙 180282 \| 1971 \| `a1d991ef`). 문서에 계정 번호·이름, `SecurityConfig` 값, PlayArea 좌표, 에셋 주소 숫자가 없다(C4-S12·BASE C4-R13). `git -C departments/design diff --stat`에 D1은 `build/30_plaza.luau`·`build/99_validate.luau`·`build/README.md`·`docs/zone1-level-design.md` 넷만, D2는 `build/ui/40_shop.luau`·`build/ui/30_toasts.luau`·`build/ui/99_validate.luau`·`build/ui/ui_tree_dump.txt`·`build/ui/README.md`·`docs/ui-ux-spec.md` 여섯만 있다(둘이 다 끝나면 열).
- **확인 Play로 넘길 것**: 통합 절 1955~1960줄 그대로. 묶음: P1은 V2c 7, P2는 V4a 2(폰844)와 V4b 4(폰640), P3은 V1c(C4-09 확인과 같은 Play), P4는 V4a Play 5, P5는 T18M 실폰.
- **지킬 것**: 통합 절 1962~1967줄 그대로. 더한다: 레벨 디자인 §2.3.2의 336줄 문단은 L8·L9·L19·L10 넷이 같이 고친다. 넷의 앞 글은 서로 겹치지 않아 고치는 순서는 상관없지만, 문단을 통째로 덮어쓰지 않는다. 고친 뒤 그 문단에 '10.14'가 한 번, '제자리 7.3보다 낮게'가 한 번 있다(E2의 LV-3).

#### 10.x.9 단위가 끝날 때 (통합 절 1969~1976줄을 이것으로 바꾼다)

- **D1**
  - numbers: 맵 `99_validate` 마지막 줄 (가)·(나), '`BarrierOnly` 위치 규칙'·'키오스크 투명 벽' 행 상세 (가)·(나)(S와 면 이름), 두 광선 행 상세 (가)·(나)(rayGrid의 태그 분포), snapshot 열두 곳(키트 세 번의 Plaza 값), 맵 지문 전·뒤(skipped 포함), E2·E3·E4·E7 값, 시험 코드 22 결과, 문서 확인의 D1 항목 결과.
  - signatures: `build/30_plaza.luau`·`build/99_validate.luau`·`build/README.md`·`docs/zone1-level-design.md`의 '경로 \| 길이 \| 줄바꿈 수 \| crc32'와, `__Stage_D1` 조각 다섯이 로컬과 같은지. 코드 파일 둘은 '기대 값' 표와 같아야 한다.
  - forVerifier: `__Stage_D1`(조각 다섯)을 VD1이 다시 돌릴 수 있게 남긴다. 맵은 시험 코드 1로 `kit_99_validate`(`ARGS = {}`와 `{ snap = true }`)와 `kit_30_plaza`를 다시 돌리면 된다(키트는 다시 돌려도 같은 Plaza 해시다). VD1은 다 본 뒤 `__Stage_D1`(과 자기가 만든 `__Stage_VD1`)을 지운다.
  - cleanup: `__run_D1`이 남지 않았음을 찾아 적는다. 내가 바꾼 직계 자식은 `Workspace.Zone1` 아래 `Plaza`·`TempPhase1`의 바꿔 끼우기와 `ServerStorage.__Stage_D1`뿐이다.
  - playCarry: C4-15 P1~P6(정보보안 V-111은 정보보안팀 몫으로 따로 적는다). C4-18의 P1~P5는 UI 쪽 숫자라 D2가 적는다.
  - summary: '저장 필요: 예(Workspace.Zone1.Plaza)'.
- **D2**
  - numbers: UI 검증 마지막 줄(F1) 전·뒤, F2 전·뒤, C4-16 ①·E1·E2·E4·E5·E7 값, C4-17 (A)·E1·B·E2·E5 값(자연 폭과 배율별 제목 높이), 바꾼 템플릿 속성의 앞·뒤 값(`Lock.Position` (0.5,0,0.4,0) → (0.5,0,0,148), Title `TextSize` 32 → 20·`TextWrapped` false → true·`AutomaticSize` None → Y·`TextTruncate` AtEnd → None), 시험 코드 22 결과(`ROOTS = { SG.Shop, SG.Toasts }`), 문서 확인의 D2 항목 결과.
  - signatures: `build/ui/` 파일 다섯과 `docs/ui-ux-spec.md`의 서명과 `__Stage_D2` 조각 다섯이 로컬과 같은지.
  - forVerifier: `__Stage_D2`(조각 다섯)를 VD2가 다시 돌릴 수 있게 남긴다. UI는 시험 코드 3·4, ①(다시 보내면 `ALREADY {0.5, 0}, {0, 148}`), (A)(다시 보내면 `ALREADY`), 시험 코드 14·19로 본다. VD2는 다 본 뒤 `__Stage_D2`(과 자기 것)를 지운다.
  - cleanup: `__SelfCheck_D2`와 `Workspace._Preview_D2`가 남지 않았음을 찾아 적는다.
  - playCarry: C4-16 P1~P5, C4-17 P1~P7, C4-18 P1~P5.
  - summary: '저장 필요: 예(StarterGui.Shop·Toasts 템플릿)'.
- **PM 저장**(BASE·RED C4-R12): 검수가 `__Stage_D1`·`__Stage_D2`를 지운 뒤, PM이 `ServerStorage`의 `__Stage_*`·`__SelfCheck_*`·`__run_*`, `Workspace._Preview_*`가 0인지 보고 저장한다. 남아 있으면 저장하지 않는다(키트 조각은 서버 범위라 저장되면 플레이스와 게시본에 남는다).

#### PM 몫 (이 절에서 고치지 않는다. 통합 절 1978~1984줄을 이것으로 바꾼다)

1. 계획 4.2 태그 표 287줄(기준 문서가 '계획 3장 태그 표'라 부르는 줄)의 `BarrierOnly` 행 자리 칸에 `Workspace.Zone1.Plaza.Gate`(게이트 탑 막이 `Barrier_Tower` 하나, `Tower_Base` 7 × 7 자리 y 2.3~30.5)를 더하고, 이월 문서 4.2의 9번과 K9-08의 `BarrierOnly` 기대를 11 → 12로 고친다(W4-88 ④·W4-102).
2. 기준 문서 10장에 4c 뒤 값을 적는다: 맵 지문 BasePart 1,450(`_Preview_*`·`__*` 아래는 세지 않은 값), `BarrierOnly` 12, Plaza 새 값/133, 맵 `99_validate` 고친 뒤 53/0/0/0(고치기 전 51/2), 투명 마커·벽 220, UI 점검 PASS 24 / FAIL 1(`ShowDevelopmentGui` true일 때), `ui_tree_dump.txt` 23458 \| 323 \| `088578c5`, `build/99_validate.luau` 60064 \| 880 \| `262609b6`(D1이 잰 값으로 확정). 9.4의 'T18 시작 값'은 기록이라 그대로 두고 '4c 전 값'이라고 적는다. 확인 Play·끝 검수 기대값을 이 값으로 바꾼다(X-10. 10.7에 옛 값 52/1과 57662 \| 836 \| `1e440f20`을 옮기지 않는다).
3. 10장 공통 절에 적는다: ① 고치기 워크플로 D 메모의 'Plaza 밖의 폴더는 건드리지 않는다'는 '손으로 고치지 않는다'로 읽는다(키트가 `TempPhase1`을 같은 내용으로 바꿔 끼우고 `SpawnLocation` 값을 다시 쓰는 것은 되고 해시가 그대로여야 한다). ② 전체 RT-57은 서버·클라이언트 세 뿌리(ServerScriptService·ReplicatedStorage·StarterPlayer)로 돌리고 ServerStorage를 넣지 않거나, 정리 뒤에 돌린다(X-09·C4-R12. `__Stage_*`의 UI 검증 조각과 맵 lib가 서버 범위라 FAIL로 잡힌다). ③ 완결성 점검의 스크립트 요약은 `__Stage_*`·`__SelfCheck_*`가 없을 때 잰다(X-09).
4. 실행 인자: D2의 owns에 design `build/ui/99_validate.luau`(9b 줄과 머리 주석만)를 더하고(X-07), D1의 owns에 `zone1-level-design-z5.md`를 넣지 않는다(W4-108). 디자인 검수 프롬프트에 '단위마다 자기 몫만'을 넣는다(X-06). 저장 전 정리(10.x.9의 'PM 저장').
5. Q-17(키오스크 벽 식의 S 정의)은 'W4-108로 두 단까지 넓힘, 확인 Play P1이 통과하면 닫음'으로 적는다. 기준 문서 6장의 '[T19] K8-01 점프 실측이 8.8이 아니면 다시 계산한다'는 '다시 계산할 곳 없음(못 오르게 막는 계산은 8.8이 안전 쪽, 오를 수 있어야 하는 높이는 제자리 7.3보다 낮게, W4-93)'으로 닫는다.
6. 이월 문서 3장 기대 문장(K3-01 12~14 빈 구간 → W4-54 새 기대, K7-01 750×333·693×351 → 843×332 실측·750×311 추정, K7-11 `Fit` → 0.9875·0.92·0.97, K8-01 → 제자리 7.3·연속 첫 8.7, K8-03 'HRP 최고 약 10~11' → 발 최고 10.14, K8-04 '6줄'·374·344 → PC 5줄, 316·239·약 311·234)과 기준 문서 9.4 K7-07의 PC 1080p 기대 (640, 432) → 위 여백 58이면 (640, 408.8). T18M 점검표에 '캔버스 크기와 위·아래·좌우 여백, 토스트 셋이 쌓일 때 깊이 칩'(W4-49·W4-70)을 넣는다.
7. UI 스펙 §3.7·§5.3.5·§4.4 '가판 앞' 행·§5.6.1·§2.3은 4c가 끝난 뒤 CA·CB 결과를 보고 v0.2.2 행에 더한다(W4-102·W4-108). 문장 제안은 통합 절 1990줄의 ①②를 쓰되 에셋 주소는 CA1이 둔 `MiningFeedback`의 상수를 그대로 옮기고(이 절에는 숫자를 적지 않는다), §4.4·§5.6.1·§2.3은 CA2(`ActionController`의 1초 잠금 상수)·CB3(`UIScaler`의 `DescendantRemoving` 정리, `TouchLayout` 연결)의 최종 코드와 글자를 맞춘다.
8. VDOC-4 일곱 곳, `zone1-level-design-z5.md` 6장 2번('`Gate/Tower_Base` 윗면 2.3 + 8.8'은 받침이 덮여 `PillarW_Base`로)·4번(디딤돌은 점프로, W4-91), UI 스펙 §5.3.4·이월 K2-19(W4-111)는 T19 전 문서 묶음에 넣는다.
9. `StarterGui.ShowDevelopmentGui`를 되돌릴지는 4c 뒤에 정한다(W4-108).

#### 4c 밖으로 넘기는 디자인 일 (판단 자료, 4c에서 하지 않는다)

- 서쪽 기둥 막이: 확인 Play P2에서 받침보다 높은 곳에 서면 다음 고치기에 넣는다(대비 사양 통합 절 475줄, W4-56·W4-88 ③).
- 판매 자리·가판 앞 카메라(VT18-07): 확인 Play에서 CEO가 거슬린다고 하면 레벨 디자인 7장 (나)(처마·앞 처마천 줄이기)를 T19 전 디자인 고치기로 한다(W4-99). 막이는 Shaft1의 카메라 당김을 바꾸지 않는다.
- 문 간판(H-04): 폰 배치 측정(V4a)에서 RockGate 앞 간판이 문 앞 15스터드 밖에서도 HUD에 가리면 간판 높이를 디자인 고치기로 올린다(W4-92).
- 넘김 단추 겹침(VP-02): CEO가 거슬린다고 하면 T19 전에 카드 줄 좌우 여백(디자인, `40_shop`) 또는 넘긴 뒤 스크롤 위치(dev)로 고친다(W4-92·W4-108).
- UI 스펙 2.3 배율 규칙(마지막 입력 대신 `TouchEnabled`와 화면 크기)을 T19 전에 판단 자료로 낸다(W4-86 ⑤). 토스트 큐가 몰린 알림을 버리는 규칙을 UI 스펙에 적을지 PM과 정한다(VT18-06, W4-99).
- 실폰 캔버스(750×311 추정)와 토스트 셋의 깊이 칩 겹침, `build/ui/99_validate` 캔버스 목록·설계 최소·ToastStack 160 가정, 터치 배율 상한(P9)은 T18M 실폰을 본 뒤 정한다(W4-70·W4-108).
- Z5a: NorthEastLedge 디딤돌을 걸어서 오르게 바꿀 때 기준은 '모든 칸의 오름이 걸어서 오른 실측값 이하'이고, `99_validate`의 걷기 사슬 검사(한 칸 상한·폭 하한)도 그때 같이 넣는다(W4-91).
- 존 2 착수 전: 넓힌 조준이 잠긴 존 노드를 고르지 않게 잠긴 노드를 걸을 수 있는 땅에서 사거리 + 여유 밖에 두는 레벨 디자인 안을 dev 안과 같이 본다(RED C4-R14).

### 10.6 4c 정보보안 조건

#### 10.6.1 출처와 판정

- **정보보안 설계(SEC-D)**: security `reviews/2026-12-05-wave4c-prereview.md`. 조건부 승인, 막는 문제 0. 조건 C4-F01~F09(F-01), C4-A01~A11(깨지는 소리, 조건 T15-7 개정), C4-B01~B08(막이 상자), C4-S01~S14(4c 공통).
- **구현 전 검토 — 보안 기준 대조(SEC-R-BASE)**: `pm9/c4/wave4c-prereview-base.md`. go(조건부): 20행 가운데 no-go 0, go 10, go-with-conditions 10. blocker 0, major 1(SR-01: v1.2로 읽는 법과 게시 문), minor 9. 설계 문장 셋(C4-S05·C4-A04·C4-A05)을 고치고 C4-R01~R16을 더했다. 정직한 15분 2회차의 15fps를 조건부로 받는다(C4-R15).
- **구현 전 검토 — 공격자 눈(SEC-R-RED)**: `pm9/c4/wave4c-prereview-redteam.md`. 조건부 승인(go). 4c로 익스플로잇 클라이언트에 새로 열리거나 넓어지는 '이득이 있는' 길 0. major 1(RED-01: v1.3 예외의 정밀도, SC 몫), minor 8. 조건은 이 장에서 C4-R17~C4-R31로 부른다(10.6.2).
- **C4-19 정보보안 검토**: `pm9/c4/sec-C4-19.json`. 조건부 승인, 막는 문제 0(서버는 방향을 보지 않고 클라이언트 원뿔은 처음부터 보안 장치가 아니었다). 조건 C4-W01~W12(C4-19 절에 옮겼다).
- 두 구현 전 검토는 PM이 설계 파일 끝에 붙여 security 레포에 커밋한다(10.9.1). 보안 값은 그 파일에만 숫자로 있다. 구현 에이전트는 이 장과 그 파일을 같이 읽는다.
- 4장의 4a-C10·4a-C11·4a-C12·4a-C14와 T18-C02·C05·C08·C09·C14는 그대로 산다(C4-S06·S07·S04·S13·S14·S11·S12가 이어받는다). T18-C07은 C4-S03과 예외 C4-F02로, T18-C10은 C4-R15(15fps 편차)로, T18-C06의 '기대 36줄'은 10.6.6과 10.7.3의 판별 기대로 읽는다.

#### 10.6.2 조건 번호

두 구현 전 검토가 같은 이름(C4-R01부터)을 따로 썼다. 이 장에서는 기준 대조의 번호(C4-R01~R16)를 그대로 쓰고, 공격자 눈의 번호에는 16을 더해 부른다. 작업 절·통합 절·확인 Play 계획이 'C4-Rnn'만 적은 곳은 그 글이 근거로 적은 검토 파일로 읽는다(C4-19 절의 C4-R10·C4-R12는 기준 대조 번호다).

| 공격자 눈 번호 | 이 장의 번호 | 대상 |
|---|---|---|
| C4-R01 | C4-R17 | C4-14 Edit E12 (바) |
| C4-R02 | C4-R18 | C4-14 클라이언트에 유예 키·칸 이름 0 |
| C4-R03 | C4-R19 | C4-14 V-110·RT-110 |
| C4-R04 | C4-R20 | C4-06 판매 잠금 |
| C4-R05 | C4-R21 | C4-12 `_requestBuy` 두 줄 |
| C4-R06 | C4-R22 | C4-03 소리 |
| C4-R07 | C4-R23 | C4-19 |
| C4-R08 | C4-R24 | C4-15 막이 상자 |
| C4-R09 | C4-R25 | SC 예외 모양 |
| C4-R10 | C4-R26 | SC 시험 사례와 진행 |
| C4-R11 | C4-R27 | v1.2로 읽을 때 |
| C4-R12 | C4-R28 | 저장 전 정리 |
| C4-R13 | C4-R29 | 앞으로의 맵·콘텐츠 |
| C4-R14 | C4-R30 | C4-19의 앞날(존 2 전) |
| C4-R15 | C4-R31 | 문서(4c 뒤) |

#### 10.6.3 조건

F-01(C4-14, 단위 S):

- **C4-F01** 범위: 바꾸는 곳은 S 절의 세 자리(`MiningService.startMining` ③, `NodeService.damageNode` 파괴 가지 한 줄, SecurityConfig 두 줄)뿐이다. ②의 `missing`, `locked`, ④~⑦, `reject`·`endSession`·`sendIdle`, 매 타격 재검사(`stepPlayer`), `performHit`, 신호 이름·`d` 글자는 한 글자도 바꾸지 않는다. S 단위는 클라이언트 MiningController·TargetSelector를 고치지 않는다(TargetSelector는 C4-19가 고친다).
- **C4-F02** SecurityConfig 예외: C4-S03과 T18-C07의 'SecurityConfig를 바꾸지 않는다'에 이 행만 예외를 둔다(Mining 키 하나와 `validateConfig` 한 줄). 다른 Security 파일(`Enforcement`·`RemoteGuard`·`SecLog`·`MovementGuard` 등)은 0이다.
- **C4-F03** 시계: 죽은 시각과 판정 시각은 같은 `Core.Clock`(시험은 같은 가짜 시계)으로 잰다. `respawnAt`·`os.clock()`·클라이언트가 보낸 값으로 재지 않는다.
- **C4-F04** 닫힌 쪽 기본: 죽은 시각이 없거나 유한하지 않거나 경과가 음수이거나 키가 없거나 0이면 신호를 올린다. `alive = false`를 쓰는 새 코드가 생기면 `deadAt`도 같이 쓴다(코드 리뷰 항목).
- **C4-F05** 세지 않기: 새 신호·TestLog 키·SessionMetrics 키·로그 줄·속성 0. 지연 탓 거절은 `stop_NodeGone` − `MINE_NONODE`로 읽는다.
- **C4-F06** 값 보관: `DEAD_NODE_GRACE`의 값은 SecurityConfig Source·그 미러와 security 레포에만 둔다. 공개 Config·Names·Strings·속성·리모트 인자·응답·킥 문구·로그에 싣지 않는다. 기준 문서·보고·노션·hq 계획에는 키 이름만 적는다(W4-109).
- **C4-F07** RT-57: 고친 세 파일에 전체 규칙 FAIL 0. 이 행이 더하는 [목록] 줄은 0이다.
- **C4-F08** 확인: S 절의 Edit E1~E14(+ C4-R02·C4-R17의 E12 (바)) 모두 기대대로, 부팅 `assertValid()` 통과(BootCheck fail 0), 확인 Play P1~P4.
- **C4-F09** 문서: 설계 1.6의 문서 갱신 넷(보안 기준서 §4.8 한 줄, §9.2 `MINE_NONODE` 설명, 계획 4.6, 벡터 표의 V-109 줄)은 4c 뒤 같은 커밋 묶음에서 한다(10.9.3, 값은 security 레포에만).

깨지는 소리 에셋(C4-03, 단위 CA1, 조건 T15-7 개정):

- **C4-A01** 확인 먼저: 설계 2.3의 에셋 확인(Edit `execute_luau` 한 번, 통과 기준 다섯)을 통과하기 전에는 코드를 고치지 않는다. 검수도 같은 절차를 다시 돌린다. 못 미치면 C4-03만 멈춘다.
- **C4-A02** 주소 한 곳: 에셋 주소 글자는 `MiningFeedback`의 지역 상수 한 줄에만 둔다. `break`·`break_one` 등록과 미리 불러오기가 이 상수를 쓴다. 주석·`Sfx`·다른 컨트롤러·공개 `Config`·`Names`·`Strings`에 같은 숫자를 다시 쓰지 않는다(UI 스펙 같은 문서에는 적어도 된다).
- **C4-A03** 다른 에셋 0: 4c 뒤 `src` 전체에서 `rbxassetid://` 줄 1, `http://`·`https://` 0, `impact_explosion_03` 0. 나머지 효과음은 모두 `rbxasset://sounds/`.
- **C4-A04**(기준 대조가 고친 문장) 못 불러올 때: 불러오기 상태가 Success가 아니고 `IsLoaded`도 아니면(호출 오류 포함) 그 키를 `rbxasset://sounds/action_jump_land.mp3`로 한 번 바꾼다. 옛 폭발음으로 돌아가지 않는다. 판단은 클라이언트 안에서만, 서버로 보내는 것 0, 다시 시도 0, 경고는 키마다 최대 한 줄이고 Studio에서만(라이브 0).
- **C4-A05**(기준 대조가 고친 문장) 미리 불러오기: fallback을 준 키(`break`·`break_one`)마다 한 번(같은 에셋을 두 번), 그 키의 풀 첫 Sound(`SoundService.SmtSfx` 아래)로 `task.spawn` 안에서 `pcall`로 부른다. 다시 시도 0. 그 밖의 곳(Workspace·PlayerGui·ReplicatedStorage)에 Sound나 새 인스턴스를 만들지 않는다. 스크립트에서 `MarketplaceService`·`InsertService`·`HttpService`를 부르지 않는다.
- **C4-A06** 크기 상한: `Volume`은 `break` 0.3 이하, `break_one` 0.45 이하(CEO가 낮추는 것은 자유, 올리려면 PM). `Looped` 끔, 피치 0.5~2.0 안(Sfx의 ±5% 흔들기 그대로), 동시 소리는 Sfx 풀(키당 4개, 두 키 합 8개) 안, 새 풀·새 폴더 0. 확인 Play에서 그 Sound의 `TimeLength`(1.0~1.5초)와 `IsLoaded`를 읽는다. 3초를 넘으면 에셋이 바뀐 것으로 보고 PM에게 묻는다.
- **C4-A07** RT-57: 에셋 상수 줄이 `digits8`에 걸리는 것은 알려진 예외다(10.6.6). 숫자나 문자열을 쪼개 붙이거나 지수 표기로 써서 스캐너를 피하지 않는다(우회 자체가 FAIL). 스캔 보고에는 그 한 줄을 '경로:줄:digits8 — C4-03 에셋 상수(C4-A07)'로 따로 적고 나머지 FAIL은 0이어야 한다.
- **C4-A08** 서버와 무관: 소리 고침은 서버로 가는 호출·리모트·속성·Config 칸을 만들지 않는다. 새 Sfx 키 0.
- **C4-A09** Edit 점검: 가짜 `sfx = { register, play }`를 넣고 실제 `Sfx.play`를 부르지 않는다(SoundService에 `SmtSfx`가 생겨 저장본에 남는다). 에셋 확인 호출은 점검 사본 밖의 한 번짜리 호출이다.
- **C4-A10** 에셋이 내려가거나 바뀔 때: 내려가면 C4-A04의 대체음이 나고 게임·서버에는 영향이 없다. 게시 전 점검마다 에셋 확인을 다시 돌려 `updated`와 길이를 견주고(W4-109 Q-05), CEO가 확인 Play에서 듣는다.
- **C4-A11** 허용 목록: 바꾸지 않는다(v0.4의 `SoundService.**`가 덮는다). 확인 Play 비교에서 `SoundService` 아래가 UNLISTED로 나오면 멈추고 PM에게 알린다.

막이 상자(C4-15, 단위 D1):

- **C4-B01** 클래스: 데이터 클래스 `Part`만. 스크립트·리모트·Bindable·Tool·`ProximityPrompt`·`ClickDetector`·`Attachment`를 넣지 않는다.
- **C4-B02** 이름: `Barrier_` 접두(`Barrier_Tower`). 허용 목록 `[Forbidden]` 이름과 같으면 안 된다.
- **C4-B03** 태그·속성: 태그는 정확히 `BarrierOnly` 하나, 속성 0.
- **C4-B04** 물리 값: `Anchored`·`CanCollide` true, `CanQuery`·`CanTouch`·`CastShadow` false, `Transparency` 1(다른 투명 벽과 같다. 부팅 `BootCheck`의 CanQuery 계약이 통과한다).
- **C4-B05** 윗면에 설 수 없을 것: 서버 지면 광선·겹침 검사가 `CanQuery` 끔 부품을 못 본다는 전제(확인되지 않았다, C4-R11)에서 출발한다. 상자 윗면과 상자·탑 사이 틈에 정직한 길로 닿지 못해야 한다(둘레의 설 수 있는 최고 면 + 연속 첫 점프 최대 8.72 < 상자 윗면 30.5). D 절 E3과 확인 Play의 '받침 윗면보다 높은 곳에 선 프레임 0'·'발 > 25 표본 0'으로 본다.
- **C4-B06** 서버 권한: 서버·클라이언트 코드가 이 상자를 판정 입력으로 읽지 않는다(지금 읽는 곳은 `BootCheck`의 계약 개수 세기뿐). '탑 위에 섬'을 잡는 새 신호·새 서버 코드는 만들지 않는다.
- **C4-B07** 자리: `Workspace.Zone1.Plaza.Gate` 안. OreSpawn·Nodes·상인·`SpawnLocation`·게이트 사이 길을 덮지 않는다. `99_validate`의 BarrierOnly 위치 규칙에 `Plaza.Gate`를 더하고 기대 개수를 12로 고친다. `Secrets` 인스턴스 수 69 그대로.
- **C4-B08** 확인: 디자인 작업 끝에 `99_validate` PASS, Plaza 해시 갱신, 바뀌지 않아야 할 곳의 해시 그대로. 확인 Play에서 부팅 BootCheck CanQuery 행 pass, 허용 목록 v0.4 비교(C4-S11).

4c 공통(모든 행):

- **C4-S01** 서버 호출이 늘지 않는다: 클라이언트 고침은 서버로 가는 호출의 종류·인자·설계 상한을 늘리지 않는다. `MineStart`(같은 노드 2초, 다른 노드 0.2초), `MineStop`(서버 세션이 있다고 볼 때 한 번), `ShopBuy`(누른 시점의 (kind, tier) 한 번, 응답이나 시간 초과 전 재전송 0), `Sell`(입력 한 번에 최대 한 번, 거절 뒤 잠금은 줄이기만), `SettingsSet`(입력 한 번에 최대 한 번, 큐 간격·토큰·디바운스 그대로). 버그로 버려지던 정당한 입력이 설계대로 한 번 가는 것(C4-13의 VFB-2)은 늘어난 것으로 치지 않는다. 새 자동 재전송·재시도·타이머 전송 0.
- **C4-S02** 새 길 0: 새 리모트·Bindable, `NetClient` 밖의 `FireServer`·`InvokeServer` 줄, 새 속성(플레이어·노드·Tool·GUI), 새 신호 이름, 새 QA 명령, 새 `Strings` 키, 새 공개 Config 칸 0. 예외는 작업 절의 새 이름 표와 10.0.4의 예외 표뿐이다.
- **C4-S03** 서버 권한 그대로: `Server/Security`(RemoteGuard·MovementGuard·Enforcement·SecurityConfig·PromptGuard·SecLog·PlayArea·JoinLimit), `Net/RemoteDefs`, `Tables`, `Data`, 계획 4장 계약을 바꾸지 않는다(T18-C07). 예외는 C4-F02와 NodeRecord `deadAt`뿐이다. `SellService`·`ShopService`·`SettingsService`·`MiningService`의 다른 검사는 한 글자도 바꾸지 않는다.
- **C4-S04** 표시 전용: 클라이언트가 서버 값으로 만드는 표시값(상점 코인 덮어쓰기, 가방 바, 안내 핀, 버전 글자, UI 배율, 힌트)은 화면에만 쓰고 전송 판정이나 서버 요청 인자에 쓰지 않는다. `MineHit`의 `byUserId`·`NodeBroken`은 표시와 중복 억제에만 쓴다(4a-C12).
- **C4-S05**(기준 대조가 고친 문장) 판매 잠금(C4-06): `SellResult` 가운데 ok가 true가 아닌 모든 응답(`TooFar`·`Empty`·`Unreachable`·`Busy` 등)을 받은 뒤의 클라이언트 편의다. 보내기를 줄이기만 하고 풀릴 때 자동으로 보내지 않는다. 잠금 칸은 `ActionController`의 `S.sellDeniedAt` 하나이고 탭·E·X가 같은 `_trySell`을 지난다. 서버 `SellService`의 검사(쿨다운·재진입 가드·`verifyNow`·거리 + `SELL_SLACK`·빈 가방)와 `Sell` 속도 제한, 정직한 15분의 `Sell` 드롭 기대 0은 그대로다. 잠금 시간은 지역 상수(새 공개 Config 칸 0).
- **C4-S06** 상점 코인(C4-12): 덮어쓰기는 표시만이다. 구매 가능 판정은 `_buyPlan`과 서버 응답이 정하고, `ShopBuy` 전송 줄과 4a-C10(구매 잠금), W4-24의 읽는 법은 그대로다. 정적 대조: `theNet().invoke(` 1·`pending = nil` 3·`lastReplyAt = clock()` 1 그대로. 응답 값이나 덮어쓰기 값을 서버로 되돌려 보내는 길 0.
- **C4-S07** 설정(C4-13): 4a-C11 그대로. `onAttribute`는 baseline만 하고 전송을 예약하지 않는다(서버가 쓴 값을 되돌려 보내는 고리 0), `inRange` 검사가 baseline 앞, 정수·범위 검사와 큐 간격·토큰·디바운스 그대로.
- **C4-S08** UI 배율(C4-10): 강한 표는 `LocalPlayer.PlayerGui` 아래 UIScale만 담는다. refresh 때와 `DescendantRemoving`(연결 하나) 때 빠진 것을 지워 표 크기가 관리 대상 수(지금 18)를 넘지 않는다. 등록할 때마다 새 연결을 만들지 않는다. `PlayerGui` 직속 새 인스턴스 0. 서버로 보내는 것 0.
- **C4-S09** 크기 상한: 새로 손대는 표·목록(C4-02의 `brokenAt`·`matcher.early` 등)은 건수 상한과 가장 오래된 것부터 지우기를 가진다. 지금의 시간 정리 규칙은 그대로 둔다.
- **C4-S10** RT-57: 고친 파일마다 전체 규칙 FAIL 0(예외는 C4-A07의 `digits8` 한 줄, 읽기는 10.6.6). 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 클라이언트에 `FireServer`·`InvokeServer` 줄, `isStudio` 이음매 읽기, `JumpHeight`·`JumpPower` 대입, `MoveTo`·`SetPrimaryPartCFrame`을 새로 만들지 않는다. 4c 끝에 완결성 점검(PM)이 전체 뿌리를 한 번 돌려 목록 줄마다 사유를 적는다(10.7.3).
- **C4-S11** 허용 목록: 4c 뒤 확인 Play(V5a)에서 v0.4로 두 번 비교한다(새 Play 직후, 첫 판매·안내·이름표 뒤). 기대 `unlisted=0 forbidden=0 missing=0`, `disabled=69`(Secrets), `studioOnly=1`(노드 `SpawnKey`). 다르면 줄을 그대로 보고하고 목록을 고치지 않는다(T18-C05). 4c에서 허용 목록 v0.5는 만들지 않는다.
- **C4-S12** 비밀 값과 계정: SecurityConfig 값(`DEAD_NODE_GRACE` 포함)과 `state.move`의 임계값 파생 칸은 security 레포 검토 파일에만 숫자로 적는다(T18-C08). 기준 문서·보고·노션·hq 계획에는 키 이름만. 계정 번호·이름은 `<UID>`·`LocalPlayer`로 가린다(T18-C09). C4-03 확인 출력은 설계 2.3의 모양(참·거짓과 종류 글자)만.
- **C4-S13** Edit만: 구현 에이전트는 Play·저장·게시를 하지 않는다. QA `guard()`와 서비스 `qa*` 첫 줄의 Studio 문을 약하게 하지 않고 새 QA 명령 0(4a-C14). Edit 점검은 웨이브 3 결정 2.6대로(서버 사본은 `Init(가짜 S)`만, 클라이언트 사본은 `Init`·`Start` 0, 실제 `Sfx.play` 0, 실제 플레이어 0).
- **C4-S14** 확인 Play: 정직한 회차와 적대 시험(V-109 등)은 다른 Play에서 한다(T18-C02). 지연 설정은 PM(또는 PM이 시킨 확인 에이전트)이 Edit에서 넣고 끝에 0으로 되돌려 읽는다(W4-04·W4-63). 정직한 회차는 `Enforce.MODE`·`setMode`를 건드리지 않는다.

구현 전 검토 — 기준 대조(C4-R01~R16):

- **C4-R01**(C4-14) 범위와 값: 바꾸는 곳은 S 절의 세 곳, 새 이름은 둘(`SecurityConfig.Mining.DEAD_NODE_GRACE`, NodeRecord `deadAt`)뿐이다. 값과 `range`의 하한·상한은 정보보안 검토 파일 1.3절(기준 대조 R.3.4가 동의). 키와 `range` 줄은 한 번의 `multi_edit`. `deadAt = now`는 `rec.alive = false` 바로 다음 줄이고 `now`는 `damageNode` 안의 `clockNow()` 그대로. `git diff --numstat`은 MiningService `8 0`, NodeService `1 0`, SecurityConfig `2 0`.
- **C4-R02**(C4-14) Edit 사례 더하기: E12에 (바)를 더한다. 깬 뒤 같은 id로 `damageNode`를 한 번 더 부르면 `nil`이고 `deadAt`이 그대로다(같은 틱 이중 파괴). 선택 (사): 슬롯에 가짜 사람을 세워 리스폰을 미뤄도 `deadAt` 그대로. 출력은 불리언만(C4-R17과 같은 사례다. 한 번에 돌린다).
- **C4-R03**(C4-14) 보고: 보고·노션·hq 문서·Edit 출력에는 키 이름과 불리언·건수만 적는다. 유예 값, `range` 하한·상한, 버킷 값은 숫자로 옮기지 않는다. SecurityConfig의 diff 본문은 보고에 붙이지 않는다.
- **C4-R04**(C4-03) RT-57 읽기: 10.6.6. v1.3이 확정됐으면 v1.3으로 FAIL 0·목록 37, 아니면 여섯 조건이 모두 참일 때만 'v1.2 알려진 예외 1줄'로 통과로 읽는다. 출력 줄 글자를 정확히 대조한다(줄 번호만 보지 않는다).
- **C4-R05** 게시 문: T18M 게시 전 점검(보안 기준서 §13.3 '정적 점검 결과 0건')은 v1.3 확정 스캐너로 RT-57 FAIL 0이어야 한다. v1.3이 확정되지 않았으면 T18M을 게시하지 않는다(PM이 다르게 정하면 그 한 번의 예외와 C4-R04의 여섯 조건을 게시 전 점검표에 적는다. 10.9.4 Q-5).
- **C4-R06**(SC) v1.3 구현과 자체 시험: 예외는 경로 정확 일치(자식 제외)이고, 줄의 모든 8자리 이상 숫자 덩어리가 각각 정확히 그 에셋 숫자이고 바로 앞이 `rbxassetid://`일 때만이다(덩어리 경계로 판정). '둘째 줄부터 FAIL'은 같은 전체 경로의 스크립트 전체에서 센다. 자체 시험에 사례 넷(정확한 글자 뒤에 숫자 이어 붙이기, 주소 꼴 없는 같은 숫자, 자식 모듈의 정확한 글자, 공개 Config의 같은 글자 → 모두 FAIL)을 더한다. 기존 사례와 다른 규칙의 기대값은 그대로.
- **C4-R07**(C4-03) 소리: 에셋 확인(C4-A01)은 구현 전·검수·게시 전마다 `execute_luau` 한 번으로 하고 돌려주는 것은 참·거짓과 종류 글자뿐이다(만든 쪽 이름·계정 번호 0). fallback 주소는 `rbxasset://sounds/` 파일만. Edit 점검은 fallback을 준 등록을 하지 않는다(Q-CA3 (가)). 확인 Play의 P-SND7(Client의 Sfx 사본)은 허용 목록 비교가 끝난 뒤 맨 끝에 하고 사본·임시 Folder·둘째 `SmtSfx`를 지운다.
- **C4-R08**(C4-06) 판매 잠금: `net.fire(remoteName)` 줄은 하나 그대로이고 잠금은 `_sellAllowed`에 AND로만 더한다. `onSellResult`는 시각만 적고 소리·토스트·전송 0. `Init`에서 `loadModules()` 뒤에 연결한다. 확인은 실제 E 입력(`user_keyboard_input`)으로 하고, 직접 `FireServer`(A-02 원래 재현)는 대조로만 쓴다(P-SELL7).
- **C4-R09**(C4-06) Edit 버킷 모의: CA 시험 코드 6 E9의 선택 버킷 모의는 허락한다. `ServerStorage.__SelfCheck_CA2` 아래 SecurityConfig 사본을 require해 `Rate.Remotes.Sell`만 읽고 **출력은 드롭 수만**이다(버킷 값·식을 출력·스크립트·미러·보고에 쓰지 않는다. ActionController 사본은 SecurityConfig를 require하지 않는다). 넣을지는 10.9.4 Q-7.
- **C4-R10**(C4-19): `standing`은 클라이언트 표 칸이고 서버로 보내지 않는다. `MiningController`의 전송 문과 `TargetSelector.pick` 본문은 그대로. 확인 Play(V1 지연 0, V3 지연 0.25)의 12~15초 홀드에서 `dropped.MineStart` 0, `REMOTE_RATELIMITED` 0, 1초 창 최대 `MineStart` 처리 수 ≤ 6(설계 5 + 경계 1), `MINE_FAR`·`OutOfRange` 0.
- **C4-R11**(C4-15) CanQuery 전제 가르기: 키트 앞뒤 `99_validate` 기본 실행에서 'rayGrid(BootCheck 규칙)' 행의 첫 맞은 파트 태그 분포(`Structure`·`none` 수)를 나란히 적는다. 바뀌면 '충돌이 켜진 파트는 CanQuery와 상관없이 광선에 맞는다'로 기록해 PM·정보보안팀에 넘긴다(4c는 멈추지 않는다). 어느 쪽이든 '윗면에 설 길 없음'(E3, 확인 Play의 발 > 25 표본 0, `MOVE_*` 0)으로 판정한다. 보안 기준서 SB-MV-15와 C4-B04의 이유 문장은 T19 사전 검토에서 고친다.
- **C4-R12** 저장 전 정리: PM 저장 직전 `ServerStorage`의 `__Stage_*`·`__SelfCheck_*`, `Workspace._Preview_*`, Edit `shared` 키가 0이다(없애지 못했으면 저장하지 않는다). 4c 끝 전체 RT-57 스캔은 이 정리 뒤에 돌리고, 정리 전에 돌리면 그 경로를 빼고 뺀 사실을 적는다.
- **C4-R13** 보안 값 위생: recon-rows RB-07의 건너뛰기 구간 숫자를 10장·hq·노션·T18M 점검표에 옮기지 않는다. 고친 문장은 10.0.5의 것('teleport 뒤 2초 넘게 기다린 뒤')이다. `probe.json`의 건너뛰기 값·`SELL_SLACK` 관련 숫자도 옮기지 않는다.
- **C4-R14**(C4-11b): 판정식은 C4-11과 글자까지 같은 `string.find(jobId, "[1-9a-fA-F]") ~= nil`. 식 시험 입력은 NR-01의 것(0 덩어리 GUID는 `string.rep`으로 만들고 10자리 숫자 글자 0).
- **C4-R15** 15fps 정직한 회차(T18-C10 편차, 조건부 수용): (가) Play마다 Client의 1초 `RenderStepped`·`Heartbeat` 횟수를 시작·중간·끝에 적는다 (나) 15fps 회차의 `MOVE_*`·`MINE_*`·`REMOTE_*`·`SELL_*` 신호는 프레임 탓으로 넘기지 않고 하나하나 원인을 적는다. 판정표(T18-C01의 6.1 표)는 그대로 (다) CEO가 포커스를 줄 수 있으면 60fps로 돈다. 시간으로 판정하는 항목은 15fps 값으로 판정하지 않는다 (라) T20 RT-40·RT-89를 T21 전 필수로 둔다. T18M 실폰의 TestLog가 현장 확인이다 (마) 기준 문서 9.9 뒤에 'T18-C10 편차, 정보보안팀 수용(SEC-R-BASE, 조건 C4-R15). T20 RT-40·RT-89는 T21 전 필수'로 적는다.
- **C4-R16** V5 판정: 기준 대조 R.6.1의 순서(정적 점검 → 허용 목록 1 → 준비 → V-109 → 다시 돌릴 벡터 → 허용 목록 2 → … → 맨 끝 V-102)를 V5a·V5b에 나눠 지킨다. 모든 사례가 막혀야 V5 통과다. V5가 통과하기 전에는 정직한 2회차(V3b)와 T18M 게시를 하지 않는다(W4-74·W4-112). 결과 값은 security 레포 기록에만 숫자로 남기고 hq에는 PASS·FAIL과 신호 이름·건수만 적는다.

구현 전 검토 — 공격자 눈(이 장의 번호 C4-R17~R31):

- **C4-R17**(C4-14, 원래 C4-R01) 유예를 다시 걸 수 없음을 Edit로 박는다: E12에 (바)를 더한다. 리스폰 전에 죽은 노드로 `damageNode`를 한 번 더 부르면 `nil`이고 `deadAt`이 그대로이며, 그 뒤 유예 안의 시작은 조용하다(신호 0). `qaSetNodeHp`로는 시험하지 않는다(C4-R02와 같은 사례).
- **C4-R18**(C4-14, 원래 C4-R02) 클라이언트에 유예 키·칸 이름 0: 4c 끝에 클라이언트 복제 컨테이너(`ReplicatedStorage`·`ReplicatedFirst`·`StarterPlayer`·`StarterGui`·`StarterPack`·`Workspace`)의 모든 스크립트 Source를 주석까지 글자 그대로(plain find) 센다: `DEAD_NODE_GRACE` 0, `deadAt` 0(RT-57 `clientTokens`가 접두가 붙은 토큰을 못 잡기 때문이다).
- **C4-R19**(C4-14, 원래 C4-R03) V-110·RT-110을 확인 Play V5에서 돌린다(10.6.7, 넣을지는 10.9.4 Q-6).
- **C4-R20**(C4-06, 원래 C4-R04) 보내는 줄 하나 그대로, 풀릴 때 자동 전송 0, `onSellResult`는 시각만. C4-S05를 'ok가 true가 아닌 모든 SellResult'로 읽는다. E9 버킷 식은 사본·드롭 수만(C4-R09).
- **C4-R21**(C4-12, 원래 C4-R05) `_requestBuy` diff는 승인된 두 줄뿐이다. `invoke` 줄·`pending`·`lastReplyAt`의 순서와 글자는 그대로. V-112를 V5에서(넣을지는 Q-6).
- **C4-R22**(C4-03, 원래 C4-R06) 'Sfx 미리 불러오기는 키마다 한 번, 다시 시도 0, Studio 경고는 키마다 한 줄, 라이브 경고 0'을 받는다. 에셋 확인 출력은 참·거짓·종류 번호·`CreatorType` 글자·날짜·길이만(에셋 이름·설명·만든 쪽 글자 0. 남이 쓴 글이 에이전트 맥락에 들어오지 않게). 권고: 확인 호출의 `PreloadAsync`를 `task.spawn` + 10초 마감으로 감싸고 마감이면 `preload=timeout`을 돌려준다(통과 기준은 그대로 Success).
- **C4-R23**(C4-19, 원래 C4-R07) 서버 스크립트와 `MiningController`는 0줄 바뀐다. 간격 규칙 그대로. 확인 Play 값: 지연 0(V1)과 지연 0.25(V3, 정직한 회차와 다른 QA 회차)에서 무리 한가운데 서서 15초 홀드 두 번에 `MINE_FAR`·`OutOfRange`·`MOVE_*`·`REMOTE_RATELIMITED` +0, `dropped.MineStart` +0, 홀드마다 `MineStart` 처리 수 ÷ 15초가 초당 5 이하.
- **C4-R24**(C4-15, 원래 C4-R08) D 절 E3과 확인 Play의 '발 > 25 표본 0', 설계 C4-B01~B08 그대로. V-111·RT-111을 V5에서(넣을지는 Q-6).
- **C4-R25**(SC, 원래 C4-R09) 예외 모양: ① 경로는 정확히 그 모듈일 때만(자식 제외) ② 주석을 뗀 줄에서 8자리 이상 숫자의 매치마다 시작·끝 위치를 구하고, 정확한 주소 글자를 찾은 자리의 숫자 부분과 시작·끝이 정확히 같을 때만 예외 숫자로 본다(값 비교·부분 문자열 비교를 쓰지 않는다) ③ 예외는 `digits8` 규칙에만 건다(같은 줄의 다른 규칙 판정은 그대로) ④ 그 경로의 [목록] 줄은 한 번의 `run` 전체에서 1줄까지(같은 경로 이름의 인스턴스를 합쳐 센다).
- **C4-R26**(SC·PM, 원래 C4-R10) 시험 사례와 진행: 설계의 ①~④에 사례 ⑤~⑪(정확한 글자 뒤 숫자 한 자리 → FAIL, 같은 모듈에 정확한 글자 줄 둘 → 목록 1 + FAIL 1, 자식 모듈 → FAIL, 접두 없는 숫자만 → FAIL, 에셋 숫자의 앞 8자리만 → FAIL, 정확한 글자 줄 끝의 `MarketplaceService` → `marketplace` FAIL이고 `digits8`은 목록, 공개 Config 주석 → FAIL)을 더한다. 변형 숫자는 시험 코드가 에셋 숫자 상수 하나에서 실행 때 만든다. 4c와 같은 시간에 하는 것은 문자열 자체 시험까지이고, 실제 뿌리 스캔의 최종 값은 12단위가 모두 끝난 뒤 낸다. 상태 파일에 v1.3 코드의 길이·crc32와 자체 시험 통과 수를 적고, 4c 검수·완결성 점검은 같은 crc32의 코드로 돈다. rt57 문서 3장·4장·7장·8장과 5장 코드를 같이 고친다.
- **C4-R27**(4c 검수·완결성 점검, 원래 C4-R11) v1.2로 읽을 때: FAIL 줄의 경로가 정확히 `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`, 규칙이 `digits8`, 줄 글자가 `BREAK_SOUND_ID` 상수 줄과 정확히 같을 때, 그리고 CA 시험 코드 3 E2(전체 스크립트에서 그 숫자가 든 줄 1, 그 줄이 MiningFeedback)가 참일 때만 통과로 읽는다. 하나라도 다르면 FAIL로 센다.
- **C4-R28**(저장 전, 원래 C4-R12) `save_place` 전에 `ServerStorage`의 `__Stage_*`(디자인 검수가 끝난 뒤)·`__SelfCheck_*`·`__run_*`, `Workspace._Preview_*`, `shared` 키 0, **Edit의 `SoundService.SmtSfx` 0**(C4-A09)을 확인한다. 남겨야 하면 PM이 이름을 적어 받는다.
- **C4-R29**(앞으로, 원래 C4-R13) BarrierOnly 막이만으로 막은 자리(그 안·그 뒤)에 보상·프롬프트·노드·상자를 두지 않는다. 두려면 서버 판정(거리·도달 가능성·구역)을 따로 둔다(디자인·개발, T19 사전 검토).
- **C4-R30**(C4-19의 앞날, 원래 C4-R14) 존 2 노드가 해금 존의 설 수 있는 곳에서 사거리 안에 들기 전에, 넓힌 조준·원뿔 후보에서 잠긴 존 노드를 빼거나(`MaxZone` 속성 읽기) 레벨 디자인으로 거리를 둔다(2~3주 차 존 2 착수 전).
- **C4-R31**(문서, 원래 C4-R15) 4c 뒤 정보보안팀: 레드팀 계획 벡터 표에 V-110~V-113·RT-110~RT-113, 보안 기준서 §4.8·§9.2(C4-F09), RT-57 v1.4 후보(`_GRACE`·`_SLACK`처럼 접두가 붙은 금지 토큰도 세는 규칙, T19 사전 검토).

C4-19 정보보안 검토(C4-W01~W12, 단위 CA3):

- **C4-W01** 범위: TargetSelector 한 파일, C4-19 절의 열 곳만 고친다. `pick` 본문, MiningController(전송 규칙·Facing·cameraLocked), MiningInput, ActionController, NodeUi, MiningFeedback, Config·Names·Strings, 서버는 한 글자도 바꾸지 않는다. 시작 서명이 다르면 멈추고 PM에게 묻는다.
- **C4-W02** 서버로 보내지 않기: `standing`은 env·ctx 표 칸이다. 속성·리모트 인자·로그·TestLog로 내보내지 않는다. TargetSelector는 지금처럼 `Init`의 `net.on` 수신 두 줄만 갖고 `NetClient.fire`·`FireServer`·`InvokeServer` 줄 0.
- **C4-W03** 전송 규칙 그대로: MiningController의 `MineStart` 간격 규칙(다른 노드 `retargetDelay`, 같은 노드 `keepaliveInterval`, 하한 `minResend`), 최신 의도 하나(큐 없음), `MineStop` 조건을 바꾸지 않는다. 노드마다 `MineStart` 많아야 2번(첫 전송 + 늦은 Idle 탓 중복) + 같은 노드 2초 킵얼라이브, 어느 때나 초당 5번 이하. `MineStop`은 홀드당 많아야 1번 늘 수 있다(설계 안).
- **C4-W04** C4-14와 같이: 확인 Play·T18M의 C4-19 신호 판정은 C4-14 유예가 든 같은 빌드에서만 한다. C4-14가 빠지거나 되돌려지면 C4-19도 `standing` 식을 `false`로 되돌린 뒤 저장한다(10.0.6). C4-14 확인 Play의 기대('홀드마다 깬 노드 − 1 근처의 `stop_NodeGone`', '`MineStart` ≈ 깬 노드 × 2')는 넓히기로 커진 N에서도 그대로 읽는다.
- **C4-W05** 새 이름·RT-57: 새 이름은 C4-19 절의 넷(`anyAngle`·`standing`·`humanoid`·`STAND_SPEED`)뿐이다. 고친 TargetSelector의 RT-57 FAIL 0·목록 0(어느 판이든 같다).
- **C4-W06** Edit만: 시험은 Edit 한 번의 사본 require로만 한다. 기대 수(고치기 전 FAIL 13·PASS 16, 고친 뒤 PASS 29, `left=false`)가 아니면 멈추고 PM에게 묻는다. 다른 단위의 `__SelfCheck_*`는 건드리지 않는다.
- **C4-W07** 공중 제외: `standing` 식에 땅 위 조건(`humanoid.FloorMaterial ~= Enum.Material.Air`). C4-19 절은 넣었다(PM 판정은 10.9.4 Q-9).
- **C4-W08** 확인 Play 판정(정직한 회차, V1·V3, 지연 0과 0.25): `MINE_FAR` 0, `MINE_NONODE`는 G-16 상한 이하(기대 0, C4-14 뒤), `MOVE_*` 0(제자리 180도 회전 중 `MOVE_CLIP`·`MOVE_FLING` 포함), `REMOTE_RATELIMITED`·`dropped` 0, `WOULD_ACT` 0, 서버 타격 수 ≤ floor(홀드 초 ÷ 스윙 간격) + 1, `stop_NodeGone` ≤ 깬 노드, `MineStart`/깬 노드 비율은 킵얼라이브·놓기·부활 직후 거절을 빼고 2 이하(지연 0.25에서 T18 F의 1.74보다 2 쪽으로 조금 오르는 것은 정상). C4-W07을 받지 않으면 지연 0.25 제자리 점프 중 홀드 5번의 `MINE_FAR` 0이 필수다.
- **C4-W09** 기록만(판정 아님): 벽·절벽 너머 노드 고르기(신호 0 기대, SB-AC-13 자료), 서버 teleport 직후 건너뛰기 구간의 신호 없는 `OutOfRange` 거절 수·시각(`MOVE_REACH` 0·드롭 0), MoveTo 이동 중 넓혀 고른 대상과 멎음(W4-110), 지연 0.25 정직한 2회차의 15초당 깬 노드·`mineStreakMax`·`MOVE_DEFERRED` 건수(넓히기 뒤 기준선).
- **C4-W10** 새 벡터 0: 서버가 바뀌지 않으므로 C4-19의 새 벡터는 없다. V5에서 RT-14, V-16·RT-16, V-05·RT-05·V-102·RT-102를 C4-19가 든 빌드로 돌린다.
- **C4-W11** 앞으로(4c 밖, 이월 목록): (가) 존 2 전 잠긴 존 노드 거르기(C4-R30과 같다) (나) SB-AC-13 시선 검사를 서버에 넣게 되면 같은 거름을 TargetSelector 후보에 먼저 넣는다 (다) SB-LG-07 자동 파밍 규칙과 `mineStreakMax`·15초당 깬 노드 기준선은 C4-19가 든 빌드의 정직한 표본으로 잰다.
- **C4-W12** 값 보관: C4-19의 절·보고·노션에는 SecurityConfig·MovementGuard의 값(사거리 여유 `RANGE_SLACK`, 리모트 버킷, 유예, 건너뛰기 길이 `SKIP_TELEPORT`, `MOVE_DEFERRED` 승격 문턱, 각속도 상한)을 숫자로 적지 않고 키 이름만 적는다.

#### 10.6.4 행마다 걸리는 조건

모든 행에 C4-S02·C4-S03·C4-S10·C4-S12·C4-S13이 같이 걸린다(아래 표에는 그 밖의 것만 적었다).

| 행 | 단위 | 판정(기준 대조 / 공격자 눈) | 걸리는 조건 |
|---|---|---|---|
| C4-01 | CA1 | go / go | C4-S04 |
| C4-02 | CA1 | go / go | C4-S09 |
| C4-03 | CA1 | 조건부 / 조건부 | C4-A01~A11(A04·A05는 고친 문장), C4-R04~R07, C4-R22, C4-R27 |
| C4-04 | CA2 | go / go | (공통만) |
| C4-05 | CA2 | go / go | (공통만) |
| C4-06 | CA2 | 조건부 / 조건부 | C4-S01, C4-S05(고친 문장), C4-R08, C4-R09, C4-R20 |
| C4-07 | CB1·CB2 | go / go | C4-S04 |
| C4-08 | CB1 | go / go | C4-S04 |
| C4-09 | CB2 | go / go | C4-S04(서버가 쓰는 `GuideTarget`·`GuideKind`는 읽기만) |
| C4-10 | CB3 | 조건부 / 조건부 | C4-S08 |
| C4-11 | CB4 | go / go | C4-S04 |
| C4-11b | CC2 | 조건부 / go | C4-S04, C4-R14 |
| C4-12 | CC1 | 조건부 / 조건부 | C4-S01, C4-S06, 4a-C10, C4-R21 |
| C4-13 | CC2 | 조건부 / 조건부 | C4-S01, C4-S07, 4a-C11 |
| C4-14 | S | 조건부 / 조건부 | C4-F01~F09, C4-R01~R03, C4-R17~R19 |
| C4-15 | D1 | 조건부 / 조건부 | C4-B01~B08, C4-S11, C4-R11, C4-R24, C4-R29(앞으로) |
| C4-16 | D2 | go / go | C4-S11 |
| C4-17 | D2 | go / go | C4-S11 |
| C4-18 | D1·D2 | 조건부 / go | C4-R13 |
| C4-19 | CA3 | 조건부 / 조건부 | C4-W01~W12, C4-S01, C4-S14, C4-R10, C4-R23, C4-R30(앞으로) |
| SC(RT-57 v1.3) | 정보보안팀 | — / 조건부 | C4-R06, C4-R25, C4-R26 |
| 4c 검수·완결성 점검 | PM·검수 | — | 10.6.6(C4-A07, C4-R04, C4-R27), C4-R18, C4-S10 |
| 저장 전 | PM | — | C4-R12, C4-R28 |
| 확인 Play | 확인 에이전트·정보보안팀 | — | C4-S11, C4-S14, C4-R15, C4-R16, 10.6.7 |
| 4c 뒤 문서 | 정보보안팀·PM | — | C4-F09, C4-R31, 10.9.3 |

#### 10.6.5 PM이 승인한 예외와 그 범위

| 예외 | 넘는 조건 | 범위 | 근거·지킬 조건 |
|---|---|---|---|
| SecurityConfig 키 한 칸 | T18-C07, 4장 고치기 묶음 문장, C4-S03 | C4-14만. `Mining.DEAD_NODE_GRACE`와 `validateConfig`의 `range` 한 줄. 다른 Security 파일 0. 값은 security 검토 파일과 SecurityConfig Source·dev 미러에만 | W4-79·W4-109 Q-01, C4-F02·C4-F06·C4-R01·C4-R03 |
| NodeRecord 칸 `deadAt` | 계획 4.4 계약, C4-S02 | `damageNode` 파괴 가지 한 줄. 서버 표 칸, 복제 0 | W4-109 Q-02, C4-F03·C4-F04·C4-R02·C4-R17 |
| 판매 거절 뒤 1초 잠금 | 4장 '서버로 가는 호출의 종류·인자·횟수를 바꾸지 않는다' | 줄이는 쪽만. ok가 true가 아닌 모든 SellResult 뒤 1초, 풀릴 때 자동 전송 0. 서버 `SellService` 검사와 `Sell` 속도 제한 그대로(기준 대조 R.2.2·공격자 눈 2.1의 모의에서 정직한 연타의 드롭이 줄어든다) | W4-72·W4-105 Q-CA6, C4-S05·C4-R08·C4-R20 |
| 소리 에셋 하나 | 조건 T15-7(효과음은 `rbxasset://sounds/`만) | W4-50의 에셋 하나. 주소는 `MiningFeedback` 상수 한 줄. 다른 에셋은 같은 절차로 다시 승인한다(설계 2.2의 개정 문장) | W4-44·W4-50·W4-69·W4-81·W4-109, C4-A01~A11 |
| RT-57 `digits8`의 알려진 예외 | 4장 '고친 파일 RT-57 FAIL 0', C4-S10 | 그 상수 한 줄뿐. v1.3이면 정확한 글자 예외로 [목록], v1.2면 FAIL 1을 조건부로 통과(10.6.6) | W4-81·W4-109 Q-03, C4-A07·C4-R04·C4-R27 |
| `Sfx.register`의 fallback 칸 | 웨이브 3 결정 2.5, 계획 4.4 시그니처 | 선택 칸 하나, 칸이 없으면 지금과 같다. fallback 주소는 `rbxasset://sounds/` 파일만. 미리 불러오기는 키마다 한 번 | W4-105 Q-CA1, C4-A04·C4-A05(고친 문장)·C4-R07·C4-R22 |
| 정직한 15분 2회차의 15fps | T18-C10(포커스 있는 60fps) | V3b의 판정표와 F-01 판정(`MINE_NONODE` ≤ 5)은 15fps에서도 받는다. `MOVE_*`는 원인을 적는다. 포커스를 줄 수 있으면 60fps | C4-R15, 공격자 눈 7장 4번 |
| C4-13이 살리는 입력 1건 | C4-S01 | 버그로 버려지던 정당한 입력이 설계대로 한 번 가는 것. 늘어난 것으로 치지 않는다 | C4-S01 |
| C4-19로 느는 `MineStart` 총수 | C4-S01 | 노드당 수·초당 상한(5)·간격 규칙은 그대로이고, 한 홀드에 캐는 노드 수만큼 총수가 는다. `MineStop`은 홀드당 많아야 1번 | W4-76, 기준 대조 R.2.5, C4-W03 |
| Edit 버킷 모의(선택) | C4-S12·T18-C08(값 옮기지 않기) | CA2 E9: SecurityConfig 사본을 `__SelfCheck_CA2`에서 require해 드롭 수만 출력 | C4-R09·C4-R20(넣을지는 Q-7) |

#### 10.6.6 4c 동안의 스캐너 읽기 (W4-109)

1. 스캐너를 돌리기 직전에 SC의 상태 파일(세션 임시 폴더 `pm9/c4/rt57-v13-status.txt`. 자리는 실행 인자 extra에도 있다) 첫 줄을 읽는다.
2. **첫 줄이 'OK v1.3'으로 시작하면** 작업 폴더의 security `requirements/rt57-patterns.md`(v1.3)의 5장 코드를 쓴다. 상태 파일에 v1.3 코드의 길이·crc32가 있으면 내가 쓴 코드가 같은지 대조한다(C4-R26). 기대: 고친 파일마다 FAIL 0. `MiningFeedback`은 [목록] 1줄(사유 'C4-03 소리 에셋(W4-50)'), 나머지 파일은 목록 0.
3. **아니면(파일 없음·WIP·FAIL)** 커밋본 v1.2를 쓴다(`git -C departments/security show 695833e:requirements/rt57-patterns.md`의 5장 코드. 작업 폴더의 그 파일은 SC가 고치는 중일 수 있다). 기대: `MiningFeedback`의 `BREAK_SOUND_ID` 줄 `digits8` FAIL 1만 알려진 예외(C4-A07), 다른 FAIL 0. 아래 여섯이 모두 참일 때만 통과로 읽는다(C4-R04·C4-R27):
   1. 범위 안 FAIL이 정확히 1(전체 뿌리 스캔이면 임시 폴더 정리 뒤).
   2. 그 FAIL의 규칙이 `digits8`.
   3. 경로가 정확히 `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback`(자식 아님).
   4. 출력 줄의 글자(`| ` 뒤)가 `BREAK_SOUND_ID` 상수 줄 글자와 정확히 같다(글자는 정보보안 설계 2.4 C4-A02와 CA 절 MF-2. 줄 번호만 보지 않는다. v1.2는 한 줄에 같은 규칙을 한 번만 세므로 같은 줄의 다른 8자리 숫자가 그 FAIL 안에 숨는다).
   5. 독립 줄 검색(CA 시험 코드 3 E2): 게임 소유 컨테이너의 모든 스크립트 Source에서 에셋 숫자가 든 줄 1(그 줄), `rbxassetid` 줄 1, `impact_explosion` 0, `http://`·`https://` 0, 그 줄의 8자리 이상 숫자 덩어리가 하나뿐.
   6. [목록] 줄 수가 v1.2 기대(전체 뿌리 36) 그대로.
   보고에는 'v1.2 알려진 예외 1줄(C4-A07)'로 적고 'FAIL 0'으로 적지 않는다.
4. **C4-03이 에셋 확인에서 멈췄으면** 두 판 모두 `MiningFeedback` FAIL 0·목록 0, 전체 뿌리 FAIL 0·목록 36이다.
5. 단위 스캔은 고친 스크립트 범위로만 돌린다(W4-29). 4c 끝 전체 뿌리 스캔은 완결성 점검이 C4-R12 정리 뒤에 돈다(범위·기대는 10.7.3).
6. 어느 판으로 돌렸는지 numbers에 적는다. 숫자를 끊거나 계산해 스캐너를 피하지 않는다. 단위 에이전트와 검수는 스캐너 파일과 상태 파일을 고치지 않는다(W4-69).
7. 확인 Play(V5a)의 RT-57 판정은 v1.3으로 FAIL 0·목록 37이다(W4-81). T18M 게시 전 점검은 v1.3 확정 FAIL 0이어야 한다(C4-R05, Q-5).

#### 10.6.7 고친 뒤 다시 돌릴 공격 재현 벡터와 새 벡터

확인 Play V5(적대 시험 Play, 정직한 회차와 다른 Play, 지연 0, 새 Mock 프로필, `Enforce.MODE` revert로 시작)에서 돌린다. 사례마다 앞뒤로 Server `Q('state')`의 `sec.totals`·`remote.handled`·`remote.dropped`·`mining`·가방·코인을 읽는다. 절차와 숫자는 정보보안 검토 파일(설계 1.9·4.3, 기준 대조 R.6, 공격자 눈 5장)에 있다. hq에는 PASS·FAIL과 신호 이름·건수만 적는다.

| 벡터·케이스 | 까닭(바뀐 곳) | 묶음 | 기대 |
|---|---|---|---|
| V-109·RT-109(새) | C4-14 유예 | V5b | (a) 유예 안 죽은 노드: `MINE_NONODE` +0 (b) 유예 밖·리스폰 전: +1(`dead`) (c) 리스폰 뒤 옛 id: +1(`missing`) (d) 발급된 적 없는 id(숫자는 식으로 만든다): +1(`missing`), `REMOTE_BADARGS` +0 (e) 유예 안 몰아 보내기: 처리된 호출의 `MINE_NONODE` +0, 버킷을 넘는 호출은 드롭과 `REMOTE_RATELIMITED`, `REMOTE_FLOOD` +0. 모든 사례 세션 0, 가방·코인 불변 |
| V-110·RT-110(새, 권고) | 유예 경계: 먼 곳·다시 치기·자리 점유 | V5b | (a) 먼 곳에서 유예 안 죽은 노드: 신호 0 (b) 같은 프레임 살아 있는 먼 노드: `MINE_FAR` +1 (c) 죽은 노드를 다시 쳐도 유예가 늘지 않음: +1(`dead`) (d) 리스폰을 미룬 죽은 노드: +1(`dead`). `MOVE_*` +0, 세션 0 |
| V-111·RT-111(새, 권고) | 막이 상자를 클라이언트에서 지우고 오르기 | V5b | 서버의 `Barrier_Tower` 1개 그대로, 코인·가방·`zoneMax`·`quest` 이득 0, 탑 위 판매는 `TooFar` + `SELL_RANGE`, 먼 노드는 `MINE_FAR`, 구역 밖이면 `MOVE_OUTSIDE`·되돌림. 탑 위의 `MOVE_FLY` 0은 받아들인 위험으로 기록 |
| V-112·RT-112(새, 권고) | 상점 표시 속성 위조(`Coins`·`PickaxeTier`·`BagTier`) | V5b(V-107과 같은 Play 가능) | 서버 코인·단계 불변, `ShopBuy` 처리 수 = 누른 수 + 1(자동 재전송 0), 응답 coins를 되돌려 보낸 호출 0 |
| V-113·RT-113(새) | 깨짐 소리 폭주(2인) | T19 G-25 | 키당 동시 재생 ≤ 4, `Volume` 상한, `Looped` false, `TimeLength` 1.0~1.5, `SmtSfx` 밖 Sound 0, 서버 신호 0 |
| RT-13(→ V-109 (d)), RT-15(→ V-109 (b)) | ③ 가지를 바꿨다 | V5b | 세션 0·가방 불변, 없는 id와 유예 밖 죽은 노드는 신호 |
| RT-14 | ⑥ 거리 검사 그대로(C4-19 빌드) | V5b | `MINE_FAR`, 세션 0 |
| RT-12 | 세션 경로 회귀 | V5b | 킵얼라이브가 끊기면 정해진 시간 뒤 세션이 끝난다 |
| RT-99(더함) | `damageNode` 파괴 가지 | V5b | QA로 같은 틱에 두 번 쳐도 보상 1회·죽음 1번·리스폰 시각 1번 |
| V-16·RT-16 | 한 방 A↔B·시작·중지 번갈아(유예 안 죽은 노드가 섞인다, C4-19 빌드) | V5b | 타격 상한과 속도 제한 그대로 |
| V-05·RT-05, V-102·RT-102 | 유예·판매 잠금이 속도 제한을 비켜 가지 않는지(`MineStart`·`Sell`·`SettingsSet`, C4-19 빌드) | V5b(V-102는 맨 끝: `setMode` kick 드라이런 → revert) | 버킷 초과는 드롭, 많으면 `REMOTE_FLOOD`·`WOULD_ACT` |
| V-06~10 일부 | `MineStart` 검증기 회귀 | V5b | `REMOTE_BADARGS`, 세션 0, 오류 0 |
| V-23·RT-23, A-02 원래 재현 | C4-06은 클라이언트 편의일 뿐 | V5b | 판매 1회분만, 중복 지급 0. 직접 `FireServer`는 대조(잠금을 거치지 않아 드롭이 나는 것이 정상) |
| V-27·RT-27 | C4-12는 표시만 | V5b | 코인 1회분 차감 |
| V-107·RT-107 | 표시 속성 위조(`Coins`·`BagKg`·`PickaxeTier`·`BagTier`·`Setting_*`·`GuideTarget`) | V5b | 서버 `state` 불변, 판정은 서버 값 |
| V-36·RT-36 | 구역 이탈(막이와 무관) | V5b(V-111 안) | 그대로 PASS |
| RT-02·RT-03 | C4-03(`SmtSfx`가 Init 때 생김)·C4-15·C4-16·C4-17 | V5a(새 Play 직후, 첫 판매·안내 뒤 두 번) | C4-S11의 기대 |
| RT-04·RT-57 | 고친 파일 전부, C4-03 상수 줄, 유예 키·칸 이름 | V5a | 10.6.6의 v1.3 기대, C4-R18 |
| 소리 에셋 확인 | C4-03 | V5a | 설계 2.3의 통과 기준 다섯이 모두 참 |
| X10 `promptProbe` 덤프 | 문서끼리 다름(N-01) | V5a | create → dump → destroy. `PlayerGui.ProximityPrompts` 아래가 ENGINE 기준값과 같다 |

- V5의 판정은 C4-R16이다. 한 사례라도 기대와 다르면 V5는 실패이고, W4-74대로 정직한 2회차와 T18M 게시를 하지 않고 PM·정보보안팀이 정한다.
- V-110~V-112를 V5에 넣는 것은 공격자 눈 검토의 권고다(약 10분 더). PM이 V5b 앞 `common`에 붙일 때 확정한다(10.9.4 Q-6). V-113은 T19 G-25로 넘긴다.
- 정보보안과 같이 볼 F-01 확인 값(설계 1.8, W4-84): 지연 0.25 한 방 홀드(V3a)에서 `MINE_NONODE` +0(통과 ≤ 5), `stop_NodeGone`은 는다(조용해진 경합의 증거), `MineStart` 처리 수 ≈ 깬 노드 × 2, 드롭 0. 정직한 15분 2회차(V3b)는 `MINE_NONODE` ≤ 5(기대 0). 지연 0은 `MINE_NONODE` 0. `MineStart`/깬 노드 비율과 `stop_NodeGone`은 고치기 전 값(1.74, 83)과 나란히 적고 줄지 않는 것이 정상이며, 15초당 깬 노드 수를 지연 0과 0.25에서 같이 적는다. 이 값은 C4-19가 든 같은 빌드로 읽는다(C4-W04).

### 10.7 검수 기대값

완결성 점검(`smt-wave4c-fix.js`의 다섯 갈래)과 PM 확인이 이 값으로 본다. 단위마다의 Edit 확인 기대는 작업 절에 있다. 값이 이 절과 작업 절 최종본이 다르면 작업 절 최종본의 잰 값을 따르고 차이를 적는다.

#### 10.7.1 스크립트 (영역 A)

- 스크립트 수 **98 그대로**(= ServerScriptService 50 + ReplicatedStorage 26 + StarterPlayer 22). 새 스크립트 0.
- 바뀌는 스크립트 **14개**(아래 표). C4-03이 에셋 확인에서 멈췄으면 `Core.Sfx`가 그대로라 **13개**다(`MiningFeedback`은 C4-01·C4-02로 바뀐다). 모두 ModuleScript다.

| 단위 | Studio 경로 | 시작 서명(길이 · 줄바꿈 · crc32, dev `c26526e` = Studio) | 행·메모 |
|---|---|---|---|
| CA1 | `StarterPlayer.StarterPlayerScripts.Client.Controllers.MiningFeedback` | 40441 · 1102 · aad2d0e1 | C4-01·C4-02·C4-03 |
| CA1 | `StarterPlayer.StarterPlayerScripts.Client.Core.Sfx` | 3545 · 123 · ca6e97dd | C4-03(에셋 확인이 통과했을 때만) |
| CA2 | `…Client.Controllers.ActionController` | 27597 · 833 · 83c63dc4 | C4-04·C4-05·C4-06 |
| CA3 | `…Client.Controllers.TargetSelector` | 22710 · 700 · a4474528 | C4-19(C4-19 절 권고안이면 `diff --numstat` '22 5') |
| CB1 | `…Client.Controllers.HudController` | 40716 · 1216 · dc71635a | C4-07·C4-08 |
| CB2 | `…Client.Controllers.GuideController` | 22479 · 604 · 2223013c | C4-07·C4-09 |
| CB3 | `ReplicatedStorage.Shared.UI.UIScaler` | 4743 · 159 · da437a31 | C4-10 |
| CB3 | `ReplicatedStorage.Shared.UI.TouchLayout` | 9896 · 215 · 713caad8 | C4-10(연결 한 줄) |
| CB4 | `…Client.Controllers.LoadingController` | 12366 · 353 · 13fa8b9f | C4-11 |
| CC1 | `…Client.Controllers.ShopController` | 53953 · 1639 · 821695fe | C4-12 |
| CC2 | `…Client.Controllers.SettingsController` | 20252 · 676 · 674f7040 | C4-13·C4-11b |
| S | `ServerScriptService.Server.Services.MiningService` | 32388 · 995 · 41f78083 | C4-14(`--numstat` `8 0`) |
| S | `ServerScriptService.Server.Services.NodeService` | 27832 · 841 · c496a3b2 | C4-14(`1 0`) |
| S | `ServerScriptService.Server.Security.SecurityConfig` | 18349 · 378 · 64b2526c | C4-14(`2 0`. diff 본문은 보고에 붙이지 않는다) |

- 고친 뒤 서명은 작업 절 최종본의 참고 값이고, 다르다고 실패가 아니다. 기준은 '고친 Studio Source = 고친 미러'다(통합 절 CC의 SettingsController·ShopController 참고 값은 C4-11b 식과 `_requestBuy` 두 줄 때문에 맞지 않는다).
- 바뀌지 않아야 하는 것: 나머지 84개. 특히 SellReceipt(15503 · 430 · 1275efcf), MiningController(30408 · 877 · 7c7eb59a), MiningInput, NodeUi, ToastController, NetClient, Names·Config·Strings, `Net/RemoteDefs`, Server/Security의 다른 파일, Tables, Data.
- dev 미러: `git -C departments/dev diff --stat c26526e`가 위 파일들뿐이다.
- 요약: Studio는 `ops/tools/sigs_digest_studio.luau`(Edit), 미러는 `python -I ops/tools/sigs_digest.py departments/dev/src departments/dev/src/ReplicatedStorage/Shared/Strings/Core.luau "ServerScriptService.Server.Vendor.ProfileStore=departments/dev/vendor/ProfileStore/ProfileStore.luau"`로 잰다. 두 줄이 같고 `count=98`이어야 한다. digest·bytes는 새 값이다(이 값이 확인 Play의 digest 인자가 된다). **재기 전에** `ServerStorage` 직계에서 이름이 `__Stage_`·`__SelfCheck_`·`__run_`으로 시작하는 것이 0인지 센다(요약 코드는 ServerStorage·Workspace의 스크립트도 센다). 있으면 1분 간격으로 10분까지 기다리거나, 그 접두 폴더 아래를 건너뛴 값을 따로 내 시작 요약과 견준다(X-09). 요약의 소금인 `Strings.Core`는 4c에서 바뀌지 않는다.
- 행 대조(rowsDone)는 **20행**(C4-01~C4-19, C4-11b)이다. 행마다 '고쳐짐·안 고쳐짐·PM이 뺌·보류'로 적는다(고치기 워크플로 글의 'C4-01~C4-18'보다 이 줄이 이긴다).

#### 10.7.2 계약과 맞물림 (영역 B)

- 웨이브 3 결정 2.4 표의 줄(C2S `MineStart(nodeId)`·`MineStop()`·`Sell()`·`ShopBuy(kind, tier)`·`SettingsSet(key, value)`의 인자, S2C `MineState(state, nodeId, reason)`·`SellResult`·`ShopBuy` 응답 `{ ok, code, tier?, coins? }`, 속성 이름)이 그대로다. 바뀌는 읽는 법은 10.0.5뿐이다.
- 고친 모듈의 최상위 require가 늘지 않는다(새로 생기는 것은 `GetService` 지역 변수뿐: Sfx의 `ContentProvider`, ActionController의 `TextService`).
- 맞물림: `ActionController.sendSell` 안의 `HudController.noteSellRequest()` 호출(보낸 직후)이 그대로이고 그 이름·뜻도 그대로다(CA2·CB1). `UIScaler.bind`를 LoadingController·HudController가 같은 PlayerGui로 부르는 그대로이고 새 정리와 맞는다(CB3). `SellResult`를 받는 쪽 셋(SellReceipt·HudController·ActionController)은 `NetClient.on`의 BindableEvent라 부딪히지 않는다. MiningFeedback·Sfx의 등록 키가 겹치지 않는다(CA1). C4-11과 C4-11b의 판정식이 글자까지 같다. C4-18 문서가 CB의 코드 글자와 맞는다(CODE-1~3, 10.7.4). C4-16이 보는 ShopController 소스 대조(`LockOverlay` 1, `"Lock"` 0, `Lock.Position` 0)가 C4-12 뒤에도 그대로다. C4-19와 C4-14가 같은 빌드에 들었다(10.0.6).

#### 10.7.3 스캐너·4c에서 정한 값·정보보안 조건 (영역 C)

- **전체 뿌리 RT-57**: 뿌리는 `ServerScriptService`·`ReplicatedStorage`·`StarterPlayer` 세 곳이다(98개 스크립트가 모두 이 안에 있다). `ServerStorage`는 넣지 않는다: 임시 조각 폴더 `__Stage_*`·`__SelfCheck_*`·`__run_*` 아래 조각(UI 검증 조각의 패턴 글자, 맵 lib의 CFrame 대입, 사본의 `GetAttribute`·`FloorMaterial` 줄)은 세지 않는다. C4-R12 정리 뒤에 돌린다. 읽지 못한 스크립트 0.

| 뿌리 | 스크립트 | v1.3(상태 파일 OK) | v1.2(그 밖) | C4-03이 멈췄을 때 |
|---|---|---|---|---|
| `ServerScriptService` | 50 | FAIL 0 · 목록 36 | FAIL 0 · 목록 36 | FAIL 0 · 목록 36 |
| `ReplicatedStorage` | 26 | FAIL 0 · 목록 0 | FAIL 0 · 목록 0 | FAIL 0 · 목록 0 |
| `StarterPlayer` | 22 | FAIL 0 · 목록 1(`MiningFeedback`) | FAIL 1(`MiningFeedback` `BREAK_SOUND_ID` 줄, `digits8`, 10.6.6 여섯 조건) · 목록 0 | FAIL 0 · 목록 0 |
| 합 | 98 | FAIL 0 · 목록 37 | FAIL 1 · 목록 36 | FAIL 0 · 목록 36 |

  목록 36줄은 4a 뒤 값 그대로다(v1.1 규칙 32줄 + `studioSeam` 3줄 + `tablesPlayWrite` 1줄). S가 더하는 목록 줄은 0이다. 늘거나 줄면 줄마다 사유를 적는다.
- **F-01 값**: SecurityConfig에 `Mining.DEAD_NODE_GRACE` 한 칸과 `range` 한 줄만 더해졌고, 그 값이 정보보안 검토 파일 1.3절과 같다(값은 보고에 적지 않는다. 같은지만 불리언으로). `MINE_NONODE`를 올리는 다른 경로(없는 id `missing`, 존 잠김 `locked`, 유예가 지난 `dead`, 핸들러 앞 속도 제한)가 그대로다.
- **소리 에셋**: `src` 전체에서 `rbxassetid://` 줄 1(`MiningFeedback`의 `BREAK_SOUND_ID`), 에셋 숫자가 든 줄 1, `http://`·`https://` 0, `impact_explosion_03` 0(C4-A03. 지금은 `impact_explosion`이 MiningFeedback에 있고 `rbxassetid`는 0이다).
- **클라이언트에 새면 안 되는 이름**: 클라이언트 복제 컨테이너의 모든 스크립트 Source(주석 포함)에서 `DEAD_NODE_GRACE` 0, `deadAt` 0(C4-R18. 4c 전 미러 전체에서 둘 다 0이었다).
- **새 이름**: `git -C departments/dev diff c26526e`의 '+' 줄에서 새 '이름 ='과 새 `function` 선언을 훑어 작업 절 표와 10.0.4 예외 표에 있는 것뿐인지 본다.
- **정보보안 조건**: 10.6의 조건 id(C4-F01~F09, C4-A01~A11, C4-B01~B08, C4-S01~S14, C4-R01~R31, C4-W01~W12) 하나하나가 지켜졌는지 적는다(확인 Play로 넘기는 것은 '확인 Play'로). 허용 목록(security `requirements/client-allowlist.txt`)은 바꿀 것이 없는 것이 기대다(v0.4가 덮는다). 단위가 바꿔야 한다고 적었으면 pmTodo에 적는다(이 워크플로는 security 레포를 고치지 않는다).

#### 10.7.4 맵·UI (영역 D)

맵 `99_validate` 기본 실행(`ARGS = {}`):

| 항목 | 고치기 전(새 검증으로 옛 맵) | 고친 뒤 |
|---|---|---|
| 마지막 줄 | `RESULT PASS 51 / FAIL 2 / WARN 0 / SKIP 0`(FAIL: 'BarrierOnly 위치 규칙'과 '키오스크 투명 벽') | **`RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`** |
| 'BarrierOnly 위치 규칙' 행 | `태그 11 (기대 12), 자리 밖 0, 게이트 0, Barrier_Tower·Tower_Base·Tower_Roof 중 없는 것` | `태그 12 (기대 12), 자리 밖 0, 게이트 1, Barrier_Tower y 2.30~30.50(받침 윗면 2.30, 지붕 윗면 30.50), 가로세로 7.0x7.0(받침 7.0x7.0)` |
| '키오스크 투명 벽' 행(두 단 검사, RB-14) | FAIL: S 10.30(`Gate/Tower_Shaft1`, 2단: `Gate/Tower_Base` 위에서), 필요 21.10 > 벽 윗면 13.20 | PASS: S 2.30(`Gate/PillarW_Base`, 1단), 필요 13.10 ≤ 벽 윗면 13.20 |
| 'rayGrid(BootCheck 규칙)' 행 | 첫 맞은 파트 태그 분포(`Structure`·`none`)를 적는다 | 같은 분포를 나란히 적는다. 바뀌면 기록만 하고 멈추지 않는다(C4-R11) |
| '지면 광선 격자(Baseplate 제외)' 행 | 점 14,239, 구멍 0 | 그대로 |
| 정적 렌더 합계·Neon | 1,227·29 | 그대로 |
| '부품 수' INFO의 투명 마커·벽 | 219 | 220 |
| Plaza 자손 | 131 | 132 |

- 고치기 전 줄의 'PASS 51 / FAIL 2'와 두 단 검사의 S 값은 30_plaza 치수로 손 계산한 값이다(Studio 미확인). 고친 뒤 S가 2.30이 아니면 D1은 맵을 고치지 말고 그 면의 이름·높이·2단의 출발 면을 questionsForPM에 적는다(RB-14).
- `build/99_validate.luau`의 고친 뒤 서명은 D1이 잰 값이다(통합 절 D의 `57662|836|1e440f20`은 두 단 검사 전 값이라 쓰지 않는다).
- **태그**(Workspace 안): `BarrierOnly` **12**(= `Zone1.Cliffs.Barriers` 2 + `Zone1.Plaza.Kiosk` 9 + `Zone1.Plaza.Gate` 1). `Ground` 14·`Cache` 4·`OreSpawn` 192는 그대로. ZoneData.Zone1 안의 태그(`PlayArea` 1·`BandZone` 3·`PlaceZone` 1·`GuideMarker` 4·`Socket` 4)는 그대로.
- **CanQuery 계약**(`BootCheck.canQueryViolations`와 같은 식): 위반 0, `BarrierOnly` 12.
- **막이 상자 값**: `Workspace.Zone1.Plaza.Gate.Barrier_Tower`, Part(Block), 크기 7 × 28.2 × 7, 중심 (14, 16.4, −26), y 2.3~30.5, 태그 `BarrierOnly` 하나, 속성 0, `Anchored`·`CanCollide` true, `CanQuery`·`CanTouch`·`CastShadow` false, `Transparency` 1. `Gate` 피벗은 바뀌지 않는다.
- **snapshot**(`ARGS = { snap = true }`, 열두 곳): 바뀌는 곳은 **Plaza 하나**: `e59fbfea/132` → <D1이 잰 새 값>/133(키트를 세 번 돌려도 같은 값). Plaza에서 막이 줄만 뺀 해시는 `e59fbfea/132` 그대로다(C4-15 E4). 그대로인 열한 곳: Ground `c22f239e/75`, Cliffs `4e487b88/303`, OreSpawns `4a19fafd/239`, TempPhase1 `5930bf4c/116`, ZoneData.Zone1 `31868844/63`, Secrets `80169378/69`, Landmarks `7175eb90/78`, Props `e5205f0a/765`, Ores `f3a8a705/67`, Pickaxes `53b632ba/53`, SpawnLocation `befaa82f/1`.
- **맵 지문**(Workspace BasePart, `_Preview_*`로 시작하는 Workspace 직계 자식 아래는 건너뛴다, X-04): 1,449 → **1,450**, 위치 합 (−6669.09, 12177.31, −173080.35) → (−6655.09, 12193.71, −173106.35)(±0.01. 막이 중심 (14, 16.4, −26)만큼).
- **키트 로그**: `KIT 30_plaza: parts=<옛 키트와 같은 수> hidden=10`(옛 9), Plaza·TempPhase1 계약 위반 0 / 0, 외부 에셋·허용 밖 클래스 0 / 0, `snapshot Plaza <새 값> (인스턴스 133)`, `TempPhase1 5930bf4c (인스턴스 116)`, Fence 자식 26, SpawnLocation 자식 0. `Secrets` 인스턴스 수 69 그대로.
- **UI 점검**(`build/ui/99_validate.luau` 기본 실행): 고치기 전(새 9b 줄로 옛 템플릿) `UI PASS 23 / FAIL 2`('StarterGui 속성'과 9b '상점 카드 자물쇠') → 고친 뒤 **`UI PASS 24 / FAIL 1`**('StarterGui 속성' 한 줄. `ShowDevelopmentGui`가 true인 동안의 예상값이다, W4-108). `ShowDevelopmentGui`가 false면 **`UI PASS 25 / FAIL 0`**이다. 그 밖의 행이 FAIL이면 실패다. 9b 행은 고친 뒤 `lockRow true`, 자물쇠 상자 `Face` 기준 x 62~94·y 132~164.
- **바뀐 템플릿 속성**(이것 말고 0): `StarterGui.Shop.Templates.ItemCard.Face.LockOverlay.Lock.Position` {0.5, 0}, {0.4, 0} → {0.5, 0}, {0, 148}. `StarterGui.Toasts.Templates.ToastBanner.Face.Title`의 `TextSize` 32 → 20, `TextWrapped` false → true, `AutomaticSize` None → Y, `TextTruncate` AtEnd → None.
- **UI 트리 덤프**: Studio 덤프(`build/ui/90_dump.luau`)와 레포 `build/ui/ui_tree_dump.txt`가 323줄 모두 같다. 파일은 23452 · 323 · 65ba4993 → 23458 · 323 · 088578c5이고 바뀐 줄은 141(Shop `Lock`)과 297(Toasts 배너 `Title`) 둘뿐이다. 구역 지문(순서 무시): Shop `77 46012c00` → `77 83951f54`, Toasts `23 bbc5b3a1` → `23 d8499100`.
- **문서 확인**(두 단위가 다 끝난 뒤, 영역 D만): `python -I -X utf8 pm9/c4/_c418_doccheck.py <design 루트> <dev 루트>` → `fail=0 / 41`(dev 루트를 빼면 `fail=0 / 38`. 더해지는 셋은 CODE-1~3), `python -I -X utf8 pm9/c4/_intd/doccheck_d.py <design 루트>` → `fail=0 / 14`. 디자인 문서의 숫자(해시·좌표·개수)가 Studio 실측과 같다(README의 `<값: …>` 자리가 잰 값으로 채워졌다).
- **design 레포 파일**: 바뀌는 것은 열 개뿐이다.

| 단위 | 파일 | 고치기 전(길이 · 줄바꿈 · crc32) | 고친 뒤(참고) |
|---|---|---|---|
| D1 | `build/30_plaza.luau` | 22096 · 356 · e8d47cbf | 23340 · 363 · f2c294a4(작업 절 값) |
| D1 | `build/99_validate.luau` | 55623 · 811 · 686d9c76 | D1이 잰 값(두 단 검사 포함) |
| D1 | `build/README.md` | 45294 · 239 · 0a12cc92 | D1이 잰 값 |
| D1 | `docs/zone1-level-design.md` | 168275 · 1678 · af348201 | D1이 잰 값 |
| D2 | `build/ui/40_shop.luau` | 6628 · 80 · 6a5cca24 | 6847 · 81 · 21464080(작업 절 값) |
| D2 | `build/ui/30_toasts.luau` | 2035 · 31 · 20ea26ef | 2298 · 32 · c8d90f79(작업 절 값) |
| D2 | `build/ui/99_validate.luau` | 29771 · 521 · cee40042 | 31897 · 556 · 8886c4a5(작업 절 값) |
| D2 | `build/ui/ui_tree_dump.txt` | 23452 · 323 · 65ba4993 | 23458 · 323 · 088578c5 |
| D2 | `build/ui/README.md` | 13331 · 97 · 151a9043 | D2가 잰 값 |
| D2 | `docs/ui-ux-spec.md` | 170886 · 1963 · a963af48 | D2가 잰 값 |

  그대로인 파일: `build/lib/00_common.luau` 25410 · 539 · 6ce3d08b, `build/data/zone1_layout.luau` 4866 · 135 · cace63d5, `build/45_secrets.luau` 9956 · 146 · 2358166c, `build/tools/kiosk_leak_check.luau` 6223 · 127 · 1a356926, `build/ui/lib/00_ui_common.luau` 9439 · 283 · 59e235d0, `build/ui/90_dump.luau` 8161 · 206 · 3e427240, `docs/zone1-level-design-z5.md` 13029 · 87 · a5e70de4.
- 점검 D가 맵·UI 검증을 다시 돌리려고 레포 파일을 올릴 때는 `ServerStorage.__Stage_C4D`를 쓰고 끝에 지운다(고치기 워크플로 글의 `__Stage_C4`보다 이 이름이 이긴다, X-09). 디자인 단위가 남긴 `__Stage_D1`·`__Stage_D2`가 아직 있으면 그 단위의 검수가 끝난 뒤인지 확인한다.

#### 10.7.5 남은 것과 레포 (영역 E)

- **임시**: `ServerStorage`의 `__Stage_*`·`__SelfCheck_*`·`__run_*` 0, `Workspace._Preview_*` 0, Edit `shared`의 `__RT57_*`·`__CamLock` 0(다른 점검 에이전트의 `__SelfCheck_C4*`·`__Stage_C4*`·`shared.__RT57_C4*`는 같은 시간에 있을 수 있어 6번 담당이 끝에 한 번 더 본다). Edit `SoundService.SmtSfx` 0(C4-A09·C4-R28).
- **서비스 속성**: `ServerStorage`·`ReplicatedStorage`·`Workspace` 속성 0(`QA_BOOT_DELAY`·`QA_PERSIST`·`QA_FORCE_LIVE` 없음). Lighting의 엔진 표식 `RBX_` 둘은 세지 않는다.
- **화면 상태**: ScreenGui Enabled는 Hud·HudFx·Toasts·Loading 켜짐, ModalDim·Shop·Settings 꺼짐. **`StarterGui.ShowDevelopmentGui`는 true(시작 값 그대로)가 기대다**(W4-108. 고치기 워크플로 완결성 점검 6번의 'false'보다 이 줄이 이긴다. 되돌릴지는 4c 뒤 PM이 정한다).
- **Studio 상태**: Edit(Play 아님), `Workspace.Nodes`·`Workspace.ClientFx` 없음, 지연 설정 `settings():GetService("NetworkSettings").IncomingReplicationLag` = **0**(읽기만).
- **레포**: 작업 에이전트 커밋 0. dev는 미러 14개(C4-03이 멈췄으면 13개)만 바뀐다. design은 위 열 개만. security는 SC의 `requirements/rt57-patterns.md` 하나(+ 아직 커밋 전인 설계 파일, PM 몫). hq는 4c 동안 0(PM이 커밋 때 고친다). 바뀐 파일에 `uid=<숫자>`·`Players.<이름>` 모양이 0이다(grep).
- **정리할 것**: 작업 보고와 검수 판정에 남은 questionsForPM·minor·playCarry를 모아 pmTodo와 확인 Play 목록(화면·입력·맵 묶음과 지연 묶음)으로 나눈다. 확인 Play 계획(`pm9/c4/play-plan.md`)에 이미 있는 항목은 그 id로 적는다. 새 요약 한 줄(digestStudio)을 pmTodo에 적는다.

#### 10.7.6 확인 Play 시작 대조 값 (4c 뒤)

9.4의 'T18 시작 값'은 4c 전 값이다(고치지 않는다). 확인 Play는 아래 값으로 대조한다.

- 스크립트 요약: 4c 완결성 점검이 잰 새 값(`count=98`).
- 맵: `BarrierOnly` 12, Workspace BasePart 1,450(위치 합은 10.7.4), Plaza <새 값>/133, `99_validate` `RESULT PASS 53 / FAIL 0 / WARN 0 / SKIP 0`, 투명 마커·벽 220, Secrets `80169378/69`.
- UI: UI 점검 `UI PASS 24 / FAIL 1`(ShowDevelopmentGui true) / `UI PASS 25 / FAIL 0`(false), `ui_tree_dump.txt` 23458 · 323 · 088578c5.
- Studio: `StarterGui.ShowDevelopmentGui` true(시작 값과 같은지만 보고 바꾸지 않는다), 지연 0, Edit, 임시·속성·shared 0.
- 부팅: BootCheck fail 0(CanQuery 행 '계약 위반 파트 0', RayGrid 통과), 서비스 14개, `[SMT][Node][I] nodes ready nodes=192 slots=192`, '보안 설정 검사 실패' 오류 줄 0(`assertValid()`가 새 키와 `range` 줄을 통과).
- 허용 목록 v0.4: C4-S11의 기대. RT-57: v1.3 FAIL 0 · 목록 37.

### 10.8 C4-19 자동 조준 넓히기 (단위 CA3) — 최종본

이 절이 단위 CA3(개발팀 클라이언트 조준)와 그 검수(VCA3)의 기준이다. 바탕은 통합 절 파일 `pm9/c4/sec10-C4-19.md`(아래 '통합 절 파일')이고, PM 판정(W4-74·W4-76·W4-87·W4-101·W4-110·W4-111·W4-112), 정보보안 검토 셋(설계 SEC-D `departments/security/reviews/2026-12-05-wave4c-prereview.md`, 기준 대조 `pm9/c4/wave4c-prereview-base.md`, 레드팀 `pm9/c4/wave4c-prereview-redteam.md`)과 C4-19 정보보안 검토(`pm9/c4/sec-C4-19.json`), 작업 사이 맞물림 검토(`pm9/c4/cross.json`), 확인 Play 계획(`pm9/c4/play-plan.md`)에 맞춰 고쳤다. 이 절과 통합 절 파일이 다르면 이 절이 이긴다. 구현 에이전트와 검수 에이전트는 이 절과 통합 절 파일 둘만 읽는다. Source에 넣을 글자와 시험 코드는 통합 절 파일에 있고 바뀐 곳이 없다. 날짜 2026-12-05.

- 이 절을 쓰는 동안 Studio는 쓰지 않았고 Luau도 돌려 보지 못했다. 대신 두 가지를 따로 다시 쟀다. (가) dev 미러(`c26526e`, PM 기록으로 Studio와 글자까지 같다) 사본에 통합 절의 조각을 글자 그대로 넣었다: 앞 글 열 개가 모두 파일에 한 번씩만 있고, 시작 서명 22710·700·a4474528, 고친 뒤 24865·717·dd1ba71c, `pick` 본문 2174:3657이 앞뒤 같고, diff는 '22 5'다(통합 절 값과 같다). (나) 고치기 전·뒤 `pick`을 파이썬으로 따로 옮겨(통합 절의 모형은 쓰지 않았다) 고정 사례 25개(고치기 전 FAIL 11·PASS 14, 고친 뒤 PASS 25)와 무작위 2만 건을 돌렸다: 고친 코드에 standing 칸이 없으면 고치기 전과 같은 결과 2만/2만, standing true 차분 bad 0, 넓힌 경우 2,740건. 쓴 스크립트는 `pm9/c4/_final19_apply.py`, `pm9/c4/_final19_model.py`다.
- 통합 절이 PM에게 남긴 질문 1~4(속도 조건, 땅 위 조건, 새 이름 `STAND_SPEED`, 되돌리는 때)의 답은 PM 판정 두 파일과 기준 문서 9.9(W4-81~W4-113)에 없다. 이 절은 권고 쪽으로 확정해 썼고 끝의 'PM이 정할 것'에 남겼다.

- **단위 나누기**: 이 절은 단위 하나다.

| 단위 | 맡는 행 | 고칠 파일 | 이 단위가 건드리지 않는 파일 | Edit 점검 임시 이름 |
|---|---|---|---|---|
| CA3 | C4-19(행 전부) | Studio `StarterPlayer.StarterPlayerScripts.Client.Controllers.TargetSelector`(ModuleScript)와 미러 `departments/dev/src/StarterPlayer/StarterPlayerScripts/Client/Controllers/TargetSelector.luau` | 같은 절에 다른 단위는 없다. 다른 단위 몫: MiningFeedback·`Client.Core.Sfx`(CA1), ActionController(CA2), HudController(CB1), GuideController(CB2), `Shared.UI.UIScaler`·`Shared.UI.TouchLayout`(CB3), LoadingController(CB4), ShopController(CC1), SettingsController(CC2), 서버 MiningService·NodeService·SecurityConfig(S), 맵·UI 템플릿과 design 레포(D1·D2), security 레포 스캐너(SC). 4c의 어느 단위도 고치지 않는 것: MiningController, MiningInput, NodeUi, `Client.Core`의 나머지, Shared(Names·Config·Strings와 UI의 나머지), StarterGui, hq·dev·design 문서 | `ServerStorage.__SelfCheck_CA3`(검수 `__SelfCheck_VCA3`), `shared.__RT57_CA3`(검수 `shared.__RT57_VCA3`). `__Stage_*`·`Workspace._Preview_*`·`shared.__CamLock`은 쓰지 않는다 |

  - 한 행이 두 단위에 걸치는 곳은 없다. 이 행에 딸린 문서(UI 스펙 5.3.4 첫 글머리, 이월 K2-19 기대문)는 D2가 아니라 T19 전 문서 묶음(PM)이 고친다(W4-111·W4-102). security 레포 SEC-D 269줄 'C4-F01 범위 … 클라이언트(MiningController·TargetSelector)는 고치지 않는다'에 '(TargetSelector는 C4-19가 고친다)'를 붙이는 것은 정보보안팀 몫이다. S(C4-14)와는 파일이 겹치지 않지만 신호 판정과 되돌리기가 묶인다(정보보안 조건 C4-W04, 맞물림 검토 X-23).
- **맡은 경로**: `StarterPlayer.StarterPlayerScripts.Client.Controllers.TargetSelector` 한 파일이다. MiningController(전송 규칙·Facing·`cameraLocked`), MiningInput, ActionController, NodeUi, MiningFeedback, `Client.Core`, Shared(Names·Config·Strings·UI), 서버 전부, StarterGui, 문서는 읽기만 한다. `faceStep` 고침(탭 이동이 끊기는 것)은 4c 밖이다(W4-110, 정보보안 조건 C4-W01).
- **더해도 되는 새 이름**(이것 말고는 0이다. 새 스크립트·ModuleScript·리모트·속성·문자열 키·Config 칸·인스턴스 0):

| 이름 | 종류 | 뜻 |
|---|---|---|
| `anyAngle` | 지역 함수 `bestAssist`의 셋째 인자 | true면 정면 반각을 보지 않는다 |
| `standing` | `readEnv`가 만드는 env 표와 `pick(ctx)`에 넘기는 ctx 표의 선택 칸 | 캐릭터가 서 있다. 칸이 true가 아니면 지금과 똑같다 |
| `humanoid` | `readEnv` 안 지역 변수 | 자기 캐릭터의 Humanoid |
| `STAND_SPEED` | 파일 머리 지역 상수, 값 4 | '서 있다'의 수평 속도 상한(스터드/초). PM 질문 3(권고: 받는다) |

  공개 함수와 밑줄 이음매의 이름·인자·반환은 그대로다. `pick(ctx)`의 ctx와 `_buildContext(env, now)`의 env·반환 표에 선택 칸 `standing` 하나가 생길 뿐이고(W4-76이 정한 동작에 필요한 예외. 맞물림 검토 X-19가 10.0 예외 목록에 넣으라고 했다), `info.source` 값도 그대로다(넓혀 고른 것도 'assist').
- **시작 서명**: 구현을 시작할 때 Studio(Edit) Source가 아래와 같은지 먼저 잰다. 다르면 고치지 말고 PM에게 묻는다.

| 스크립트 | 길이 | 줄바꿈 수 | crc32 |
|---|---|---|---|
| TargetSelector | 22710 | 700 | a4474528 |

- **참고 서명(고친 뒤)**: 통합 절 파일의 고칠 곳 조각을 글자 그대로(탭 들여쓰기, LF) 넣으면 **길이 24865, 줄바꿈 717, crc32 dd1ba71c**이고 `git -C departments/dev diff --numstat`의 TargetSelector.luau 줄은 '22 5'다(같은 레포의 다른 파일 줄은 다른 단위 몫이다). 주석 글자를 다르게 써서 달라지는 것은 실패가 아니다. 기준은 '고친 Studio Source = 고친 미러'다.
- **고치는 순서**:
  1. Studio 서명을 시작 서명과 대조한다.
  2. 고치기 전 값을 잰다: 통합 절 파일 sec10-C4-19.md 의 시험 코드 2(정적 점검)를 한 번, 시험 코드 1(Edit 사례)을 한 번 돌린다. 기대는 정적 점검의 '고치기 전' 줄, 시험 코드 1의 FAIL 13(이름은 아래 'Edit 확인 사례'의 목록과 같다)·PASS 16·`left=false`다. 다르면 고치지 말고 PM에게 묻는다(C4-W06). `BUSY`가 나오면 내 `ServerStorage.__SelfCheck_CA3`만 지우고 다시 돌린다. 남의 `__SelfCheck_*`는 보지도 지우지도 않는다.
  3. 미러 파일을 Edit 도구로 고친다(열 군데. 줄 번호가 아니라 앞 글로 찾는다. 탭 들여쓰기, LF). 미러 서명을 잰다.
  4. Studio의 같은 스크립트를 **`multi_edit` 한 번**으로 고친다(열 군데를 한 호출에 넣는다. 스크립트를 지우고 새로 만들지 않는다). CA1의 시험 코드가 같은 시간에 이 모듈 사본을 require하므로 반쯤 고친 Source가 Studio에 남지 않게 한다(맞물림 검토 X-15). 한 호출이 안 되면 미러 파일 전체를 조각으로 `ServerStorage.__SelfCheck_CA3` 아래에 올리고 Source를 한 번에 바꾼 뒤 그 조각을 지운다.
  5. Studio 서명 = 미러 서명인지 본다. 길이와 줄바꿈 수가 같은데 crc32만 다르면 줄마다 crc32를 견줘 다른 줄을 찾는다.
  6. 고친 뒤 값을 잰다: 정적 점검 '고친 뒤' 줄(`pick` 값이 2.와 같다), 시험 코드 1 PASS 29·`left=false`.
  7. RT-57: PM이 고치기 실행 인자로 주는 스캐너 상태 파일(정보보안 단위 SC의 `rt57-v13-status.txt`. HANDOFF 12-05 10:58 줄의 계획 자리는 `pm9/c4/rt57-v13-status.txt`) 첫 줄이 'OK v1.3'이면 security 레포 `requirements/rt57-patterns.md`의 v1.3 스캐너(상태 파일이 적은 스캐너 코드 crc32와 같은 코드. 레드팀 C4-R10)로, 아니거나 파일이 없으면 커밋된 v1.2로 `StarterPlayer.StarterPlayerScripts.Client.Controllers.TargetSelector` 범위를 돌린다. 기대는 어느 판이든 FAIL 0·목록 0이다(v1.3이 바꾼 곳은 MiningFeedback의 예외뿐이다). 어느 판으로 돌렸는지 적는다. 엔진을 다음 호출로 넘길 때만 `shared.__RT57_CA3`를 쓰고 끝에 지운다(W4-101).
  8. 끝 확인: `ServerStorage.__SelfCheck_CA3`가 없고(완결성 점검의 스크립트 요약이 사본을 세지 않게, X-09) 내 shared 키가 0이다. dev 미러 diff에서 CA3 몫은 TargetSelector.luau 한 줄('22 5', 주석 글자가 다르면 그 근처)이고 MiningController.luau는 diff 0줄이다(레드팀 C4-R07). Play·저장·커밋은 하지 않는다(PM 몫). 보고 summary에 '저장 필요: 예'를 적는다.
- **공통으로 지킬 것**: `TargetSelector.pick` 본문은 한 글자도 바꾸지 않는다(정적 점검의 `pick` 값으로 본다). 공개 함수·시그널·밑줄 이음매(`pick`, `current`, `heavy`, `getRecord`, `isLive`, `evaluateNow`, `exclude`, `excludeUntilBagChange`, `isWeightExcluded`, `markDead`, `clearCurrent`, `boxDistance`, `angleBetween`, `targetChanged`, `heavyChanged`, `Init`, `Start`, `_deps`, `_readCfg`, `_track`, `_untrack`, `_buildContext`, `_step`, `_reset`, `_clearBagExclusions`, `_noteOtherHit`)의 이름·인자·반환을 바꾸지 않는다. `Init`의 `net.on` 수신 두 줄(MineHit·NodeBroken)은 그대로 두고 `NetClient.fire`·`FireServer`·`InvokeServer` 줄을 만들지 않는다(C4-W02). 주석에 'TX' 바로 뒤에 'BEGIN'·'END'를 붙여 쓰지 않는다. 8자리 이상 숫자, `Random.new`, `MoveTo`·`SetPrimaryPartCFrame` 호출, `isStudio` 이음매 읽기를 만들지 않는다(주석의 'MoveTo' 낱말은 호출이 아니다. RT-57 `moveApis` 패턴 `[:%.]%s*MoveTo%s*%(`에 맞는 줄 0).
- **통합 절 파일과 다른 곳**(이 최종본이 정했다):
  - 절 머리에 단위 나누기를 더했다(맞물림 검토 X-11·X-13, unitChanges 3).
  - 질문 1~4를 권고 쪽으로 확정해 썼다(답이 PM 판정에 없다). 다르게 고르면 '바꿀 내용'의 빼는 규칙대로 한다(코드를 다시 짤 필요가 없다).
  - 고치는 순서 7·8: 상태 파일 자리, v1.3 스캐너 코드의 crc32 대조(레드팀 C4-R10), MiningController diff 0줄 확인(레드팀 C4-R07), 검수 shared 키 이름을 적었다.
  - 되돌리기 한 줄을 `standing = false and humanoid ~= nil`로 정했다(식 전체가 false라 결과는 통합 절의 '식을 false로'와 같고, 지역 이름이 그대로 쓰여 Script Analysis의 '쓰지 않는 지역' 경고가 생기지 않는다).
  - 확인 Play: 묶음 이름을 play-plan의 V1a·V3a·V3b·V4a·V5a·V5b로 적었다(P3 (가)는 V2가 아니라 V1a 11번이다. play-plan 7.1). P1·P7 (가)를 15초 홀드 두 번으로 하고 `MOVE_*`·`OutOfRange` 0과 '홀드마다 MineStart 처리 수 ÷ 15 ≤ 5'를 더했다(기준 대조 C4-R10, 레드팀 C4-R07·5.3). P4 (다)에 play-plan V1a 7번의 매 프레임 MouseBehavior 방법을 갈음 길로 더했다. P8에 'G-05 판정은 그대로'(W4-87 ②)를 더했다. CEO 번호를 play-plan 번호로 고쳤다(통합 절의 'CEO-07'은 recon-play 번호의 시프트 락이고 play-plan에서는 넓힌 자동 조준이다). P2b가 W4-110 '홀드 중 이동은 키 입력'의 예외임을 적었다. P7 (나)는 땅 위 조건을 넣었으므로 선택으로 내렸다(sec-C4-19 C4-W08).
  - 정보보안 조건: 기준 대조와 레드팀의 조건을 파일 이름과 같이 적었다(두 파일이 C4-R 번호를 따로 매겨 번호가 겹친다). 레드팀 RED-06·C4-R14와 기준 대조 R.8 후속 ②를 C4-W11에 묶었다.
  - 남는 한계에 실제 게임패드의 MouseBehavior를 확인하지 못했다는 한 줄을 더했다.

#### C4-19 자동 조준 넓히기 (근거: W4-76, W4-87, W4-111, C-01)

- **원인**(코드에서 확인했다. 행 계획·반박 검토·정보보안 검토와 같은 읽기다):
  - ① 원뿔: `bestAssist`(165~200줄)의 174줄 `if facing ~= nil and angleBetween(facing, toNode) > cfg.halfAngleDeg then`이 캐릭터 정면(`readEnv` 492줄의 HRP LookVector) ±75°(`Config.Play.Mining.assistHalfAngleDeg`) 밖 후보를 버린다. 각도 점수는 카메라 시선(aim) 기준이고 점수 = 거리 + 각도 × `assistAngleWeight`(0.1) + 남이 3초 안에 깎은 노드면 6이다.
  - ② 고르는 순서(`pick` 214~271줄): 살아 있고 사거리 10(`Config.Mining.rangeStuds`) 안인 노드를 '들어가는 후보'와 '자리 부족(heavy)'으로 나눈 뒤 마우스 광선(PC만, 관용 3) → 유지(지금 대상이 사거리 + 2 안) → 자동 조준(`bestAssist`, 원뿔) 순서로 고르고 없으면 nil·'none'이다. '자리 부족' 칩 후보(242줄 `bestAssist(heavy, ctx)`)도 같은 원뿔이다.
  - ③ 몸 돌리기: MiningController의 Facing은 고른 대상 쪽으로만 몸을 돌린다(`faceStep` 606~631줄, 초당 `faceTurnDegPerSec` 720도 이하). 노드가 깨지면 몸은 그 방향에 멈추고 다시 고를 때 원뿔도 그 방향에 머문다. 그래서 무리 가운데 서서 누르면 정면 쪽 몇 개를 캔 뒤 사거리 안에 노드가 남아도 후보가 0이 되어 `HoldNoTarget`이 된다(묶음 C Play 2: 남은 노드 정면 각도 88~161도. 끝 검수 확인 Play: 6초 홀드가 돌 4개 뒤 멎음. F 2회차: 심층 구리 1/3, 목표 8단계 못 끝냄. W4-76·R-20). 터치·패드 R2는 광선이 없어 원뿔만으로 정해진다.
  - ④ '서 있는지' 아는 곳이 지금 코드에 없다. `readEnv`는 HRP 위치·LookVector·카메라·가방 속성만 읽고, 클라이언트 코드 전체에서 `MoveDirection`·`AssemblyLinearVelocity`·`FloorMaterial`을 읽는 곳은 0이다.
  - ⑤ 탐침(`probe.json`): 키보드 WASD(Humanoid:Move)로 걸으면 `MoveDirection`이 0보다 크지만, MoveTo로 움직이는 이동(Studio `character_navigation`, 그리고 코드로 본 추론으로 탭·클릭 이동)은 움직이는 동안 `MoveDirection`이 0이었다. '이동 입력이 없다'만으로는 MoveTo로 걷는 사람도 '서 있다'가 된다(반박 검토 major 1).
  - ⑥ 서버(직접 확인): `MiningService.startMining`의 ①~⑦(생존, 노드 조회, 노드 생존·존 해금, `verifyNow`, 장착, HRP와 노드 경계 상자 거리, 수락)과 매 타격 재검사 `stepPlayer`에 방향 검사가 없다. `ServerScriptService` 전체에서 `LookVector`·`:Dot(`은 QA 시험 부품 놓기 한 줄(`QA.Commands.Security`)뿐이다. 넓혀도 서버와 부딪히지 않는다(W4-87 ③, 레드팀 2.6, 기준 대조 R.2.5).
- **자리**: TargetSelector의 열 곳이다(줄 번호는 `c26526e` 기준이라 앞 글로 찾는다). R0 파일 머리 지역 상수(36줄 `local PRUNE_ABOVE = 64` 다음 새 줄), R1 머리 주석 4줄, R2 머리 주석 11줄, R3a `bestAssist` 위 주석과 머리(165~166줄), R3b `bestAssist`의 반각 조건(174줄), R3c `bestAssist` 끝(196~200줄), R4 `pick` 위 ctx 주석(205줄 aim 줄 다음), R5a `_buildContext` 위 env 주석(442줄), R5b `_buildContext` 반환 표(468~469줄), R6 `readEnv`(489~494줄). `pick` 본문은 바꾸지 않는다(그 안의 `bestAssist` 두 호출, 242줄 칩 후보와 265줄 대상 고르기가 새 규칙을 같이 받는다).
- **바꿀 내용**(앞 → 뒤):
  - (1) `bestAssist(entries, ctx)` → `bestAssist(entries, ctx, anyAngle)`. 174줄 반각 조건 앞에 `not anyAngle and`를 붙이고, 끝의 `return nil` 앞에 `if not anyAngle and facing ~= nil and ctx.standing == true then return bestAssist(entries, ctx, true) end`를 넣는다. 반각 안에서 하나라도 찾으면 지금과 똑같다. 못 찾았는데 서 있을 때만 같은 점수식(같으면 가까운 것, 그다음 작은 id)으로 사거리 안 전체에서 한 번 더 고른다. 후보 목록(사거리 10, 생존, 무게, 'time'·'bag' 제외)은 `pick`이 만든 그대로라 거리·제외 규칙은 바뀌지 않는다. facing이 nil이면 이미 방향 제한이 없으므로 두 번째 훑기를 하지 않는다. `standing`은 `== true`로만 본다(1 같은 값은 서 있지 않다. 사례 E3one). 두 번째 훑기는 `anyAngle = true`라 더 부르지 않으므로 되부르기는 많아야 한 번이다.
  - (2) `pick` 본문은 그대로다. 순서는 마우스 광선 → 유지 → 반각 안 → (서 있을 때만) 사거리 안 전체다. `assistForMouse`가 false인 마우스는 넓히지 않는다. '자리 부족' 칩 후보(242줄)도 같은 규칙을 받는다(W4-87 ①). 칩 후보는 대상이 있든 없든 넓혀지지만 화면에는 대상이 없을 때만 보인다(`NodeUi.refresh` 551~565줄이 대상을 먼저 붙인다. 사례 E15). `ActionController`의 말풍선은 MiningController의 `HoldNoTarget`을 따르므로 저절로 같은 규칙이다.
  - (3) `readEnv`: 지역 변수 `humanoid`와 env 칸 `standing`. '서 있다'는 네 조건이 모두 참일 때다. ㉮ 이동 입력이 없다: `Humanoid.MoveDirection` 크기 < 1e-4(이 파일 `angleBetween`이 쓰는 '거의 0'). ㉯ 몸이 멈춰 있다: HRP `AssemblyLinearVelocity`의 수평 크기(`flat`, 112줄) < `STAND_SPEED`(4). 가장 느린 걷기는 시작 레벨에 가득 찬 가방일 때 약 8.3이라(`Config.walkSpeed` 식, 탐침 실측 8.3) 그 절반쯤이다. MoveTo 이동을 가린다(PM 질문 1). ㉰ 땅 위다: `Humanoid.FloorMaterial ~= Enum.Material.Air`(점프·낙하 중에는 넓히지 않는다. 정보보안 권고 C4-W07, PM 질문 2). ㉱ 카메라 고정 이동이 아니다: `UserInputService.MouseBehavior ~= Enum.MouseBehavior.LockCenter`(MiningController `cameraLocked`와 같은 판정. 그때는 카메라가 몸을 돌리고 Facing은 몸을 돌리지 않는다. VT15-9, W4-111). 입력이 있으면 속도와 상관없이 서 있지 않으므로, 대상이 있는 홀드 중 몸이 막혀 속도가 0이어도 걷는 중으로 본다. Humanoid가 없으면 false다. 네 값은 클라이언트가 자기 캐릭터를 읽는 것이고 서버로 가지 않는다. 네 속성은 LocalScript가 읽을 수 있는 보통 속성이라 `pcall`로 감싸지 않는다(`readEnv`가 이미 HRP 위치·CFrame과 카메라를 감싸지 않고 읽는 것과 같은 수준이다). 혹시 읽기가 실패하면 `step`의 `pcall`이 '[SMT][TargetSelector] 평가 오류' 경고 한 줄을 남기고 대상 고르기가 멈추므로 확인 Play P1에서 그 줄이 0인지 본다.
  - (4) `_buildContext` 반환 표에 `standing = env.standing,`을 더하고, 그 위 env 주석, `pick` 위 ctx 주석, 머리 주석 4·11줄을 새 규칙으로 고친다. 머리 지역 상수 `STAND_SPEED` 한 줄을 `PRUNE_ABOVE` 다음에 둔다.
  - **Source에 넣을 글자**: 통합 절 파일 sec10-C4-19.md 의 고칠 곳 조각 그대로다(첫째 lua 블록, 첫 줄 `-- [안내, Source에 넣지 않는다] C4-19 고칠 곳 열 군데`. R0·R1·R2·R3a·R3b·R3c·R4·R5a·R5b·R6의 '앞'을 '뒤'로 바꾼다. 안내 줄은 Source에 넣지 않는다). 바뀐 곳이 없다.
  - **PM이 질문 1·2를 (나)로 정했을 때만**(실행 인자나 10.0에 그렇게 적혀 있을 때. 적혀 있지 않으면 위 글자 그대로 한다):
    - 질문 1이 (나): R0 줄을 넣지 않고, R6에서 `and flat(hrp.AssemblyLinearVelocity).Magnitude < STAND_SPEED` 줄과 주석의 '몸도 멈춰 있고(수평 속도 < STAND_SPEED)'·'탭·클릭 이동처럼 MoveTo 로 걷는 동안은 … 속도로 가린다' 문장을 뺀다. R2·R4 주석의 '몸이 멈춤'도 뺀다. 정적 점검 기대는 `speed=false const=false`로 바뀐다. 새 이름에서 `STAND_SPEED`가 빠진다. P2b의 기대는 '넓힌다(알려진 동작)'로 바꿔 기록만 한다.
    - 질문 2가 (나): R6에서 `and humanoid.FloorMaterial ~= Enum.Material.Air` 줄을 빼고, R2·R4·R6 주석의 '땅 위'를 뺀다. 정적 점검 기대는 `floor=false`로 바뀐다. P7 (나)가 필수가 된다.
    - 어느 경우든 시험 코드 1의 기대는 그대로다(사례는 standing을 직접 넣는다). 참고 서명은 고친 뒤 다시 재어 보고에 적는다(통합 절 파일 끝 표의 값과 달라도 실패가 아니다).
  - 바꾸지 않는 것: `pick` 본문, 점수식과 Config 값, 사거리·유지·관용, 시간·가방 제외, `isLive`, 시그널, 루프(8Hz), MiningController, 서버, Config, 문구, UI.
  - 되돌리기(CEO가 확인 Play에서 되돌리기로 할 때. 때는 PM 질문 4): R6의 첫 줄 `standing = humanoid ~= nil`을 `standing = false and humanoid ~= nil`로 바꾸는 한 줄이다. 식 전체가 false라 지금(고치기 전)과 똑같이 고른다(사례 E3n·E14 (i): 칸이 true가 아니면 고치기 전과 같은 결과다. W4-87 ④). 나머지 줄과 지역 이름은 그대로 남아 경고가 생기지 않는다. 되돌린 뒤의 정적 확인은 `standing = false and humanoid ~= nil` 글자가 있는지로 본다.
- **Edit 확인 사례**: 통합 절 파일 sec10-C4-19.md 의 시험 코드 1 그대로다(둘째 lua 블록, 첫 줄 `-- [C4-19 시험 코드]`). 사례 표와 공통 배치(HRP 원점, 정면·카메라 −Z, 노드 반 크기 1, cfg는 지금 Config 값)도 그 파일의 'Edit 확인 사례' 표 그대로다. `execute_luau`(Edit) 한 번으로 고치기 전과 고친 뒤에 한 번씩 돌린다(30초 안). `ServerStorage.__SelfCheck_CA3`에 `Client.Core` 사본, `Controllers`의 TargetSelector·MiningInput 사본, `Shared`의 Names·Config 사본을 두고 사본만 require한다. `Init`·`Start`는 부르지 않고 실제 플레이어·노드·리모트를 쓰지 않으며 끝에 `left=false`다. 검수는 첫머리의 `UNIT`을 `"VCA3"`으로 바꿔 돌린다.
  - 고치기 전 기대: **FAIL 13**(E2 E4b E5b E7a E7b E7c E8a E8b E9 E10 E12a E14 E15), **PASS 16**(E1s E1w E1b E3w E3n E3one E4a E5 E5c E6 E8w E8c E15w E11 E12b E13), `left=false`.
  - 고친 뒤 기대: **PASS 29**, `left=false`. E14는 Luau 난수 300건이라 '넓힌 경우' 수는 파이썬 값과 다를 수 있다(1건 이상이면 된다).
  - `math.randomseed(19)`는 이 시험 호출 안에서만 쓴다(Source에 넣지 않는다. 같은 시간의 다른 단위 시험 가운데 난수 씨앗에 기대는 것은 없다).
- **정적 점검**: 통합 절 파일 sec10-C4-19.md 의 시험 코드 2 그대로다(셋째 lua 블록, 첫 줄 `-- [정적 점검]`). Source 글자를 돌려주지 않고 ASCII 판정만 돌려준다. 기대: 고치기 전 `move=false speed=false floor=false lock=false const=false remote=false pick=2174:3657`, 고친 뒤 `move=true speed=true floor=true lock=true const=true remote=false pick=2174:3657`. `pick` 값(본문 바이트 수와 해시)은 앞뒤가 같아야 한다. `readEnv`는 Edit 사례가 닿지 않으므로(E12는 standing을 직접 넣는다) 네 조건과 상수 줄은 이 점검으로 본다(반박 검토 minor 5).
- **확인 Play로 넘길 것**: 묶음은 W4-112 순서(V1 → V2 → V5 → V4 → V3)이고 번호는 확인 Play 계획 `play-plan.md`의 것이다. play-plan 7.1의 C4-19 줄(V1a 5~11, V4a 8, V3a 6, V3b 4, V5a 5)에 V1a의 P2b·P7 (마)와 V5b 2·3·4를 더해 읽는다. play-plan은 'C4-19는 10장이 이긴다'고 적었다. 홀드 중 이동은 키 입력(W·A·S·D)으로 한다(W4-110. 예외는 P2b 한 곳). 정직한 회차와 적대 시험은 다른 Play다(C4-S14). C4-19의 신호 판정은 C4-14가 든 같은 빌드에서만 한다(C4-W04). Play 안 기록기는 `shared.__<작업 id>…`, 임시 인스턴스는 `ServerStorage.__SelfCheck_<작업 id>`만 쓰고, 인스턴스 경로를 돌려줄 때 계정 이름은 `<NAME>`으로 가리고, `character_navigation`의 도착은 위치 값으로 본다(W4-101). recon-play의 RP-V1-03·RP-V1-04·RP-V1-10·RP-V1-14·RP-V3-05·RP-V3-14·RP-V4-08·RP-V5-12와 recon-play 번호 CEO-04·CEO-07은 아래로 바꿔 쓴다(play-plan 번호로는 CEO-07·CEO-11).
  - **P1 무리 한가운데 서서 홀드 두 번(V1a 5번, 지연 0, 패드 R2 경로 = 광선 없음. RP-V1-03 (가), 기준 대조 C4-R10, 레드팀 C4-R07·5.3).** 새 Play(Mock). QA `setTier { kind = "Pickaxe", tier = 2 }`(돌 한 방). 홀드마다 앞에 `clearBag`(작은 주머니 10kg에 돌 1kg·석탄 1.2kg이라 한 무리가 들어간다). 홀드 1: QA teleport로 E05의 서는 점 (35, −53.5)에 간다(T18 묶음 C가 쓴 점. 노드 8개가 모두 사거리 10 안이다. teleport는 정면을 −Z로 두므로 원뿔 안은 E05_3·E05_4·E05_5뿐이고 다섯은 원뿔 밖이다). teleport 뒤 2초 넘게 서 있다가 이동 입력 없이 R2를 15초 누른다. 홀드 2: E04 둘레의 서는 점 (−32.5, −57.5)(play-plan V1a 5번의 자리. 레벨 디자인 좌표로 계산하면 원뿔 안은 E04_4 하나쯤이고 E04_3은 경계 근처다)에서 같은 방법으로 15초. 일반 등급 리스폰이 15초라 끝 무렵 다시 난 노드를 캐면 그 수를 따로 적는다. 표본: 서버 0.1초마다 `mining.active`·`mining.nodeId`(0이 아닌 것만)·깬 노드 수·MineState 사유, 1초마다 `state.remote.handled.MineStart` 증가분. Client 0.1초마다 `Humanoid.MoveDirection` 크기, HRP 수평 속도(`AssemblyLinearVelocity`의 X·Z), `Humanoid.FloorMaterial`, HRP LookVector, `UserInputService.MouseBehavior`. 기대(홀드마다): 사거리 안 살아 있는 노드가 다 깨질 때까지 `mining.active`가 이어진다(노드 사이 빈 시간 약 0.2초 이하). 깬 노드 = 처음 표본에서 사거리 안에 살아 있던 노드 수(홀드 중에 다시 난 노드는 따로). 대상이 바뀐 순간 직전 정면과 새 노드 방향 사이 각도가 75도를 넘은 전환이 1번 이상 있다(넓히기가 쓰였다). `mining.active`가 꺼지는 것은 노드가 다 깨진 뒤에만이다. 서서 캐는 동안(몸이 뒤로 도는 순간 포함) Client 수평 속도의 최댓값이 `STAND_SPEED`(4)보다 한참 작다(Facing의 CFrame 쓰기가 속도를 만들지 않는다는 확인). 넓힌 전환마다 직전 정면과 새 노드 사이 각도, 몸이 다 돌기 전에 첫 스윙이 났는지를 적는다. 정보보안 판정: `MINE_FAR` 0, `MINE_NONODE` 0, MineState `OutOfRange` 0, `MOVE_*` +0, `state.remote.dropped.MineStart` +0, `REMOTE_RATELIMITED` 0, 1초 창 최대 `MineStart` 처리 수 6 이하(설계 5 + 경계 1), 홀드마다 `MineStart` 처리 수 ÷ 15 ≤ 5, 서버 타격 수 ≤ floor(15 ÷ 스윙 간격) + 1, `MineStart` 처리 수 ≈ 깬 노드 수(서서 캐는 구간만). Client 출력에 '[SMT][TargetSelector] 평가 오류'·'[SMT][MiningController] 방향 돌리기 오류' 0줄. 비교: T18 묶음 C Play 2와 끝 검수 확인 Play는 2~4개 뒤 멎었다.
  - **P2 키로 걷는 중에는 넓히지 않는다(V1a 6번 (가), 지연 0. RP-V1-03 (나), N-26).** 같은 Play. 대상이 없는 곳(E05 서는 점에서 사거리 밖, 길 쪽)에서 R2를 누른 채 W로 패치 옆을 지나간다(노드가 옆·뒤에서 사거리에 드는 길). 표본은 P1과 같다. 기대: `MoveDirection` 크기 > 0인 동안 새로 고른 대상(서버 `nodeId`가 바뀐 순간)은 모두 직전 정면에서 75도 안이다(뒤쪽 노드로 몸이 돌지 않는다). W를 떼면 약 0.3초 안에(몸이 멈춘 뒤 8Hz 한두 번) 옆·뒤 노드를 고르기 시작한다(play-plan V1a 6번의 '약 0.2초'는 이 값으로 읽는다). 이미 잡은 대상을 사거리 + 2 안에서 유지하며 그쪽을 본 채 걷는 것은 지금과 같은 동작이라 따로 적고 실패로 세지 않는다. 탐침 회귀(V1a 6번 (나)): 대상이 있는 R2 홀드 중 W 2초 걷기 거리가 탐침(약 24스터드, 가방 무게에 따라 다르다)과 비슷하다. 걸으며 캔 구간의 `MineStart`/깬 노드 비율은 기록만 한다(탐침 Play 1은 52/26).
  - **P2b MoveTo로 걷는 중에도 넓히지 않는다(V1a에 더한다: play-plan에 없다. 6번 뒤. 지연 0. 반박 검토 major 1의 확인).** W4-110의 '홀드 중 이동은 키 입력'의 예외로, 속도 조건을 보려고 이 확인 한 곳만 MoveTo를 일부러 쓴다. tier 2, `clearBag`. E05 패치 서쪽 가장자리 (22, −50) 근처로 QA teleport하고 몸이 서쪽(−X)을 보게 한다(기본 카메라에서 A를 짧게 눌러 돌리거나 Client에서 위치는 그대로 두고 방향만 바꾼다. LookVector로 확인한다). 그 자리에서 E05_1(중심 약 4.3)·E05_2(약 5.1)는 등 뒤 사거리 안이고 서쪽 앞 원뿔의 사거리 안에는 노드가 없다(레벨 디자인 좌표로 계산. 서쪽 8스터드 길이 막히지 않았는지 먼저 본다). 2초 넘게 서 있은 뒤 Client에서 `Humanoid:MoveTo`로 서쪽 8스터드 걷기를 시작하고 0.2초 뒤 R2를 누른 채 둔다. Client에서 `MoveToFinished` 값과 시각, 0.1초 표본(`MoveDirection` 크기, 수평 속도, `FloorMaterial`)을, 서버에서 `mining.nodeId`를 적는다. 기대: 걷는 동안 서버 `mining.nodeId` 0, `MoveToFinished` true(탐침 대조 약 0.73초·7.1스터드), Client 표본의 `MoveDirection` 0·수평 속도 4 초과. 멈춘 뒤에는 E05 노드가 대개 사거리 밖이라 `HoldNoTarget`이 정상이다(사거리 안에 남았으면 그때 넓혀 캐는지와 잡힌 시각을 적는다). R2를 먼저 누르고 MoveTo를 시작해 원뿔 안 대상을 잡고 멎는 것은 W4-110이라 이 행의 실패로 세지 않는다(V1a 6번 (다)가 기록만 한다).
  - **P3 심층 구리(RP-V3-14).** (가) V1a 11번: T18 묶음 C가 닿은 심층 점 (59, −282) 곁, 구리가 사거리 안에 3개 이상 드는 자리에 서서(QA `clearBag`, 곡괭이 단계는 QA `setTier`) 홀드 한 번에 구리를 몇 개 캐는지와 걸린 시간을 적는다. (나) V3b 4번(지연 0.25 정직한 15분 2회차, W4-74. V5a·V5b 통과 뒤): 목표 8단계(`Stats.OreCounts.Copper` ≥ 3)가 끝나는지와 그 시각. T18 F 2회차는 1/3이었다.
  - **P4 PC 마우스와 카메라 고정(V1a 7번. RP-V1-14, N-23).** (가) 서서 커서를 하늘(노드 없음)에 두고 누르면 옆·뒤 사거리 안 노드를 캔다. (나) 커서를 사거리 안 노드에 두면(camera:WorldToScreenPoint로 화면 좌표를 구한다) 원뿔 안에 다른 노드가 있어도 그 노드가 이긴다. (다) W4-111: P2b 자리(뒤쪽 노드만 사거리 안)에서 먼저 Client `Players.LocalPlayer.CameraMode = Enum.CameraMode.LockFirstPerson`으로 1인칭을 만든다. `UserInputService.MouseBehavior` 표본이 LockCenter가 아니면 play-plan V1a 7번 방법(Client에서 `BindToRenderStep`(Last)로 매 프레임 `UserInputService.MouseBehavior = Enum.MouseBehavior.LockCenter`)으로 한 번 더 한다. 판정은 표본이 LockCenter인 구간에서만 한다: 넓히지 않는다(`HoldNoTarget`, 서버 `nodeId` 0). 끝에 CameraMode를 Classic으로, Unbind하고 MouseBehavior를 Default로 되돌린다. 둘 다 LockCenter가 안 나오면 코드 근거(`readEnv` ㉱, `MiningController.cameraLocked`)로 갈음하고 CEO 확인 CEO-11(play-plan 번호. recon-play의 CEO-07: Shift 잠금·휠 1인칭으로 몇 초 캐기. 그동안 `Humanoid.AutoRotate`를 쥐지 않고 신호 0, 뒤쪽 돌을 혼자 캐지 않는다)로 넘긴다.
  - **P5 터치(V4a 8번, CEO가 '폰844'를 고른 뒤 에이전트가 값으로. RP-V4-08).** E05 서는 점에서 tier 2·`clearBag` 뒤 ActionButton을 `instance_path`로 누른 채 15초 둔다(키보드 키를 누르지 않는다. 누르면 입력 방식이 바뀐다, W4-86 ①). 기대: 사거리 안 노드가 없어질 때까지 이어진다. 몸이 제자리에서 180도 돌 때 화면(폰 기본 카메라가 따라 도는지)과 손맛은 CEO가 본다(CEO-07의 폰 칸). 스틱을 민 채 누르기와 탭 이동 + 홀드, 실폰 '캐면서 걷기'는 T18M에서 본다(탭 이동은 MoveTo라 걷는 동안 넓히지 않고, 원뿔 안 대상을 잡으면 지금처럼 멎는다. W4-110).
  - **P6 상점·판매 모드(V1a 8번, 터치 칸은 V4a 7번).** 가판 뒤쪽 겹침 구역 (22, −43) 근처(가판 피벗 (15.5, −38)까지 약 8.2, E05_1 중심까지 약 7.3)에서 가판 쪽(서쪽)을 보고 선다. PC: 커서를 가판에 두고 누르면 등 뒤 E05 노드를 캐고 행동 모드가 Shop → Mine이 된다(고친 뒤의 기대 동작. 고치기 전에는 `HoldNoTarget`이고 Shop 그대로). 터치: 버튼은 '상점'이고 탭하면 상점이 열린다(그대로). 가판 정면(서쪽)에서는 노드가 사거리 밖이라 그대로인지 한 번 본다. 판매: 상인 12 안에서 사거리 안 노드가 0인지(설계 28.2) state로 한 번 본다.
  - **P7 서버 거절·신호(RP-V3-05, RP-V3-14, C4-W08·W09, 기준 대조 C4-R10, 레드팀 C4-R07·5.3).** 'MineStart ≈ 깬 노드'는 서서 캐는 구간(P1·P6)에만 쓰고 걸으며 캔 구간은 기록만 한다. (가) V3a 6번(지연 0.25, QA 회차. 정직한 회차가 아니다): 무리 한가운데 서서 곡괭이 2단계로 R2 15초 홀드를 두 번 이상 판정에 쓴다(V3a 6번의 F-01 한 방 홀드와 같은 홀드를 써도 된다). 홀드마다 1초마다 `MineStart` 처리 증가(어느 1초 창이든 6 이하), 홀드마다 `MineStart` 처리 수 ÷ 15 ≤ 5, dropped 0, `REMOTE_RATELIMITED` 0, 서버 타격 수 ≤ floor(15 ÷ 스윙 간격) + 1, `MINE_FAR` 0, MineState `OutOfRange` 0, `MOVE_*` +0, `MINE_NONODE`는 G-16 상한 이하(기대 0, C4-14 뒤), `stop_NodeGone` ≤ 깬 노드. `MineStart`/깬 노드 비율은 같은 노드 킵얼라이브·놓기·부활 직후 거절을 빼고 2 이하다. 지연 0.25·한 방 곡괭이에서 비율이 홀드당 (2N−1)/N(N = 홀드당 깬 노드)으로 T18 F의 1.74보다 2 쪽으로 조금 오르는 것은 정상이다(RP-V3-05의 '비율은 비슷하다'는 이렇게 고쳐 읽는다). 넘으면 대상 깜빡임 같은 클라이언트 원인을 적는다. (나) 선택(땅 위 조건을 넣었으므로 필수가 아니다. PM 질문 2가 (나)면 필수다. V3a): 무리 곁에서 제자리 점프 중 홀드 5번(이동 입력 없음): `MINE_FAR` 0. 공중에서 넓힌 대상(직전 정면 75도 밖)이 새로 잡히지 않는지도 되는 만큼 본다. (다) V3a 8번 (가)(누른 채 사망): 부활 직후(무리 곁) 누른 채 `OutOfRange` 거절 수·시각, `MOVE_REACH` 0, `MOVE_DEFERRED` 건수, dropped 0을 적는다(기록. 서버 teleport 뒤 건너뛰기 구간 동안 거절된 노드를 `MiningController.OUT_OF_RANGE_SKIP`만큼 빼고 다음 후보로 넘어가 B-02의 3번보다 늘 수 있다. C4-W09 ②). (라) V3b 4번(정직한 2회차): `MineStart`·깬 노드·`stop_NodeGone`·`MINE_NONODE`·15초당 깬 노드·`mineStreakMax`·`MOVE_DEFERRED` 건수를 한 표로 적어 넓히기 뒤 기준선으로 남긴다(T18 F 값은 넓히기 전이라 15초당 깬 노드 비교에 쓰지 않는다. C4-W09 ④, C4-W11 (다)). (마) V1a에 더한다(play-plan에 없다. 지연 0): 절벽·벽 곁(등 뒤에 노드)에 서서 홀드 한 번: 제자리 180도 회전 동안 `MOVE_CLIP`·`MOVE_FLING`·`MOVE_FLUNG` 0.
  - **P8 걸어와서 바로 누르기와 CEO 느낌(V1a 9번과 CEO-07, 폰은 CEO 확인 2. RP-V1-04, W4-87 ②).** 에이전트: '걸어와서 바로 누르기'(사거리 밖에서 W로 걸어와 멈춘 즉시 R2 3초를 5번)에서 `state.remote.handled.MineStart`, Client의 MineState 기록기(상태·사유·시각), 서버 `mining.hitsTotal`로 VT18-17(걷기 직후 첫 3초 홀드 4타)이 조준 때문인지 서버 위치 지연 때문인지 가른다(기대: 3초 홀드에 6 ± 1타. `OutOfRange`가 있으면 수와 시각. G-05 판정은 그대로다, W4-87 ②). CEO(CEO-07, recon-play 번호 CEO-04): 무리 가운데서 누르고 있기, 걸어와서 바로 누르기, 걸으며 누르기를 해 본다. 몸이 뒤로 도는 느낌(180도에 약 0.25초), 첫 스윙 연출이 몸이 다 돌기 전에 나는지, PC에서 커서로 사거리 밖 노드를 가리키고 서서 누르면 등 뒤·옆 사거리 안 노드를 캐는 것이 괜찮은지 본다. 벽·절벽 너머 노드를 고르는지는 기록만 한다(시선 거름이 없고 서버도 거리만 본다. 서버 신호 0이 기대. SB-AC-13 자료, C4-W09 ①). 되돌리기로 하면 '바꿀 내용'의 되돌리기 한 줄이다(때는 PM 질문 4).
  - **P9 '자리가 부족해요' 칩(V1a 10번. N-11, RP-V1-10).** QA `setTier { kind = "Bag", tier = 2 }` → `clearBag` → `fillBag { oreId = "Coal" }`(12.0/13kg) → 사거리 안에 석탄만 있는 자리에 서서 R2. 그 노드의 `HeavyChip.Visible`을 0.2초마다 읽는다. 기대: 석탄이 등 뒤여도 서 있으면 칩 true(넓힌 칩 후보, W4-87 ①), W로 걷는 동안 새로 등 뒤 석탄에 칩이 붙지 않는다, 멀어지기(`OutOfRange`)와 남이 깨기(`NodeGone`) 뒤 false, 서버 `TooHeavy` 거절 0. 끝에 가방 단계를 1로 되돌리고 `clearBag`.
  - **P10 정보보안 재현(V5. RP-V5-12, C4-W10, 레드팀 C4-R07).** (가) V5a 5번(Edit과 인용): dev 미러 `MiningService.startMining`과 타격 루프 `stepPlayer`에 방향 검사가 없는지 코드로 다시 본다. 4c 뒤 dev 미러에서 MiningController.luau diff 0줄, `sendFn("start", node)` 줄과 간격 규칙 글자(`retargetDelay`·`keepaliveInterval`·`minResend`) 그대로다(4c의 서버 diff는 S 단위의 세 파일뿐이고 C4-19 몫은 0줄이다). V1a 보고의 P1 값과 V3a 보고의 P7 (가) 값(홀드 동안 `MineStart` 처리 수, dropped 0, `MINE_FAR` 0, `OutOfRange` 0)을 인용해 `MineStart` 수·간격이 속도 제한 안이었는지 판정한다(기준은 정보보안 검토 파일. 값은 보고에 숫자로 옮기지 않는다). (나) V5b 2·3·4번(적대 시험 Play): 새 벡터를 만들지 않는다. 정보보안 검토 파일 4.3절의 RT-14(먼 노드 `MINE_FAR`), V-16/RT-16(시작·중지·A↔B 번갈아), V-05/RT-05·V-102/RT-102(`MineStart` 몰아 보내기)를 C4-19가 들어간 빌드로 돌린다. 모두 막혀야 한다.
  - 기록(확인 Play 보고에 적는다. 설계대로다): 가판 겹침 자리에서 PC·패드로 캐면 행동 모드가 Shop에서 Mine으로 바뀌는 것(P6), 터치로 누른 채 들어와 멈추면 캐기가 이어지는 것.
- **지킬 것**:
  - 원뿔 안에 대상이 있으면 서 있든 걷든 지금과 똑같다. 지키는 확인: E1s·E1w·E1b, E14 (i), P1의 첫 대상.
  - 마우스 광선과 유지가 넓히기보다 먼저다(살아 있는 대상에서 다른 노드로 튀는 재조준이 생기지 않는다). 지키는 확인: E5·E6, P4 (나).
  - 걷는 중(이동 입력이 있거나 몸이 움직임), 공중, 카메라 고정이면 지금과 똑같다(넓히지 않는다). 지키는 확인: E3w·E3n·E3one·E8w·E15w, 정적 점검의 네 조건 글자, P2·P2b·P4 (다)·P7 (나).
  - 거리·생존·무게·제외 규칙은 그대로다(넓혀도 후보는 `pick`이 만든 목록이다). 지키는 확인: E4a·E8c·E9·E10, E13.
  - `pick` 본문은 그대로다. 지키는 확인: 정적 점검의 `pick=2174:3657`이 앞뒤 같다.
  - 서버로 가는 호출: MiningController를 고치지 않으므로 종류(`MineStart`·`MineStop`), 간격 규칙(다른 노드 `retargetDelay` 0.2초, 같은 노드 `keepaliveInterval` 2초, 하한 `minResend` 0.15초), 노드당 수는 그대로다. 늘어나는 것은 한 홀드에 이어 캐는 노드 수뿐이고 세션의 `MineStart` 총수는 정직하게 캔 노드 수만큼 는다. `MineStop`은 넓혀 잡은 대상을 캐다가 걸어서 사거리 + 2 밖으로 나가고 원뿔 안 후보가 없을 때 홀드당 많아야 한 번 늘 수 있다(서버 세션이 있다고 볼 때 한 번, T15-1 설계 안. 행 계획의 'MineStop은 늘지 않는다'는 이렇게 고쳐 읽는다). 지키는 확인: 정적 점검 `remote=false`, P1·P7 (가)의 1초 창 상한과 홀드 평균, P10 (가)의 MiningController diff 0줄.
  - 되돌리기는 R6 첫 줄 한 줄이다. 지키는 확인: E3n·E14 (i).
  - 받아들이는 바뀜(설계대로이고 CEO가 P8에서 본다): 몸이 뒤로 돈다(초당 720도라 180도에 약 0.25초. 점수의 카메라 각도 항 때문에 정반대 뒤는 대개 마지막이다). 첫 스윙의 예측 연출(소리·칩)이 몸이 다 돌기 전에 날 수 있다. PC 커서가 사거리 밖 노드나 땅을 가리킬 때 전에는 '광석에 가까이 가세요'였고 이제는 등 뒤·옆 사거리 안 노드를 캔다. 가판 뒤쪽 겹침 구역에서 PC·패드로 누르면 Shop → Mine이 된다. 터치로 누른 채 들어와 멈추면 캐기가 이어진다. 등 뒤 무거운 노드에도 칩이 붙는다(화면 밖일 수 있다). 벽 너머 노드도 고를 수 있다(지금도 원뿔 안이면 같다). W를 뗀 뒤 넓히기는 몸이 멈출 때까지(8Hz 한두 번) 늦다.
  - 남는 한계(4c에서 고치지 않는다): MoveTo 이동(탭·클릭 이동, Studio `character_navigation`)은 원뿔 안 대상을 잡으면 지금처럼 멎는다(W4-110). PC에서 Roblox 설정으로 '클릭 이동'을 고른 사람은 왼쪽 클릭이 이동이면서 채굴 홀드라, 서서 노드 근처 땅을 클릭하면 짧은 홀드 동안 어느 방향 노드든 잡아 `MineStart`·스윙이 나고 놓을 때 `MineStop`이 간다(서서 시작하는 경우라 속도 조건으로도 막히지 않는다. 확인 Play에서는 보지 않는다. W4-110의 이동 방식 결정에 한 줄로 더한다). 아주 가파른 비탈을 MoveTo로 오르면 수평 속도가 4 밑으로 내려갈 수 있다(1주 차 맵의 걷는 길에는 없다고 보지만 재지 않았다). 실제 게임패드를 쓸 때 엔진이 `MouseBehavior`를 LockCenter로 두는지는 확인하지 못했다. 그렇다면 패드는 넓히지 않고 지금과 같다(나빠지지 않는다. MiningController의 Facing도 같은 판정으로 이미 몸을 돌리지 않는다). 패드가 있으면 CEO-12에서 본다.
- **정보보안 조건**(no-go 0이라 보류 없음):
  - 판정: C4-19 정보보안 검토(`sec-C4-19.json`)는 조건부 승인(막는 문제 0). 기준 대조(`wave4c-prereview-base.md` R.1 표)는 go-with-conditions(조건 C4-S01·C4-S10과 그 파일의 C4-R10). 레드팀(`wave4c-prereview-redteam.md` 4장 표)은 go-with-conditions(조건은 그 파일의 C4-R07, 앞으로 C4-R14). 서버는 방향을 보지 않고 클라이언트 원뿔은 처음부터 보안 장치가 아니었으므로 넓혀도 서버 검증·신호·속도 제한은 약해지지 않는다. 새 리모트·인자·속성·서버 상태 0.
  - 번호 주의: 기준 대조와 레드팀이 조건 번호를 둘 다 C4-R01부터 따로 매겼다(예: 기준 대조 C4-R10은 C4-19, 레드팀 C4-R10은 스캐너 SC). 이 절은 '기준 대조 C4-R10', '레드팀 C4-R07'처럼 파일 이름을 붙여 가리킨다(PM 질문 5).
  - C4-W01 범위: TargetSelector 한 파일, 이 절의 열 곳만 고친다. 시작 서명이 다르면 멈추고 PM에게 묻는다.
  - C4-W02 서버로 보내지 않기(T15-1·T15-3): `standing`은 env·ctx 표 칸이다. 속성·리모트 인자·로그·TestLog로 내보내지 않는다.
  - C4-W03 전송 규칙 그대로(C4-S01·T15-2): 노드마다 `MineStart` 많아야 2번(첫 전송 + 늦은 Idle 탓 중복. 클라이언트 중복을 없애는 고침은 4c 밖, W4-109 Q-04) + 같은 노드 2초 킵얼라이브, 어느 때나 초당 5번 이하. 레드팀 C4-R07: 서버·MiningController 0줄 바뀜, 간격 규칙 그대로(고치는 순서 8, P10 (가)).
  - C4-W04 C4-14와 같이(W4-79·W4-109): 확인 Play·T18M의 C4-19 신호 판정은 C4-14 유예가 든 같은 빌드에서만 한다. C4-14가 검수에서 빠지거나 되돌려지면 C4-19도 되돌리기 한 줄을 넣은 뒤 저장한다(또는 둘 다 다음 묶음으로 미룬다. 맞물림 검토 X-23). C4-14 확인 Play의 기대('홀드마다 깬 노드 − 1 근처의 stop_NodeGone', 'MineStart ≈ 깬 노드 × 2')는 넓히기로 커진 N에서도 그대로 읽는다.
  - C4-W05 새 이름·RT-57(C4-S02·C4-S10): 새 이름은 이 절의 넷뿐이다(정보보안 검토의 셋에 지역 상수 `STAND_SPEED`를 더했다. C4-S02가 받는 '행 계획의 지역 상수'와 같은 종류로 읽었다. PM 질문 3). 고친 TargetSelector의 RT-57 FAIL 0·목록 0. `floorMaterial`·`getAttribute`·`moveApis` 규칙은 서버 코드 범위라 이 클라이언트 파일에 걸리지 않고, `clientTokens`·`digits8`·`randomNew`·`clientRemoteCall`에 걸리는 새 줄은 없다.
  - C4-W06 Edit만(C4-S13): 시험은 Edit 한 번의 사본 require로만 한다. 기대 수(고치기 전 FAIL 13·PASS 16, 고친 뒤 PASS 29)가 아니면 멈추고 PM에게 묻는다. 다른 단위의 `__SelfCheck_*`는 건드리지 않는다. 저장·커밋·Play 0.
  - C4-W07 공중 제외: 넣었다(㉰, PM 질문 2).
  - C4-W08·기준 대조 C4-R10·레드팀 5.3 확인 Play 판정: P1(V1a, 지연 0)과 P7 (가)(V3a, 지연 0.25)에 옮겼다. C4-W09 기록: P2b·P7 (다)(라)·P8. C4-W10 새 벡터 0: P10.
  - C4-W11 앞으로(4c 밖, 이월 목록에 적는다): (가) 존 2 이상이 생기기 전에 TargetSelector 후보에서 노드 `Zone`이 플레이어 `MaxZone`보다 큰 노드를 빼거나, 레벨 디자인으로 해금 존의 설 수 있는 곳에서 잠긴 존 노드를 사거리 10 밖에 둔다(레드팀 RED-06·C4-R14와 같다. 서버는 잠긴 노드를 `Reason.Error` + `MINE_NONODE`(locked)로 거절하고 클라이언트는 그 노드를 빼지 않아 조용한 시간마다 되풀이한다. 1주 차 맵은 OreSpawn이 모두 존 1이라 생기지 않는다) (나) 벽 너머 채광(SB-AC-13, [W2] SHOULD)은 C4-19 뒤 정직한 클라이언트도 더 자주 고를 수 있으니 2주 차 설계 결정 목록에 둔다(기준 대조 R.8 후속 ②). 서버에 시선 검사를 넣게 되면 같은 거름을 TargetSelector 후보에 먼저 넣는다 (다) SB-LG-07 자동 파밍 규칙과 `mineStreakMax`·15초당 깬 노드 기준선은 C4-19가 들어간 빌드의 정직한 표본으로 잰다.
  - C4-W12 값 보관(C4-S12): 이 절·보고·노션에는 SecurityConfig·MovementGuard의 값(사거리 여유 `RANGE_SLACK`, 리모트 버킷, 유예, 건너뛰기 길이 `SKIP_TELEPORT`, `MOVE_DEFERRED` 승격 문턱, 각속도 상한)을 숫자로 적지 않고 키 이름만 적는다.
  - 공통: C4-S01·S02·S10·S12·S13·S14. 저장 전 정리(기준 대조 C4-R12, 레드팀 C4-R12): PM 저장 직전 `__SelfCheck_CA3`·`shared.__RT57_CA3`가 0이어야 한다. 이 단위 시험의 `ServerStorage.__SelfCheck_CA3`가 있는 동안(30초 안쪽) 전체 RT-57 스캔을 돌리면 사본의 `player:GetAttribute(…)` 줄(`getAttribute` 규칙)과 `humanoid.FloorMaterial` 줄(`floorMaterial` 규칙)이 서버 코드 범위 규칙에 걸려 헛 FAIL이 난다. SC의 전체 스캔 값과 4c 끝 전체 스캔은 `ServerStorage`에 `__SelfCheck_*`가 0일 때 잰다(스캔 앞뒤로 이름을 세어 0이 아니면 다시 돈다. 스캐너 범위는 바꾸지 않는다).
  - 정보보안 검토 셋은 속도 조건·땅 위 조건·`STAND_SPEED`가 든 이 글자를 보지 못했다(기준 대조 R.9, 레드팀은 행 계획만 읽었다. 땅 위 조건은 `sec-C4-19.json`의 권고다). 두 조건은 넓히기를 줄이는 쪽이고 서버로 가는 것이 없다. 4c 검수 때 정보보안 쪽 확인은 P10 (가)와 이 절의 정적 점검·RT-57로 한다.

#### C4-19가 다른 작업·문서와 맞물리는 것

- **CA1(MiningFeedback, C4-01~C4-03)**: 파일 겹침이 없다. CA 시험 코드가 TargetSelector 사본을 require하지만 `_track`·`_reset`·`_deps`·`getRecord`만 써서 어느 쪽 글자든 결과가 같다(Studio 반영을 한 번에 하는 까닭은 고치는 순서 4.). 한 홀드에 노드 전환이 늘어 깨지는 소리(C4-03)가 더 자주 나고, 지연에서 노드가 바뀐 직후의 이른 예측 타격음도 홀드당 늘어난다. K2-05 기대문의 예측음 줄은 W4-111대로 '노드 전환당 1개 이하(왕복 0.35초 이상일 때)'로 읽는다.
- **CA2(ActionController, C4-04~C4-06)**: 줄 겹침이 없다. 이 행 뒤에는 서서 누를 때 사거리 안에 노드가 있으면 `HoldNoTarget`과 말풍선 '광석에 가까이 가세요'가 생기지 않는다. CA의 P-HINT5·P-KEY2 말풍선 시험은 서서 사거리 10 안에 노드가 없는 자리(광장 가운데)에서 하거나 걸으며 하고(play-plan V1b 4번이 이미 그렇게 썼다), 가판 앞 힌트 확인(P-HINT1·P-HINT4·P-HINT6)은 가판 뒤쪽 겹침 구역에서 홀드하지 않는다(맞물림 검토 X-18 ①). C4-05·C4-06과는 맞물림이 없다(상인-노드 최소 28.2라 판매 모드와 채굴 사거리가 겹치는 자리가 없다).
- **S(C4-14)**: 파일 겹침이 없다. 신호 판정은 같은 빌드에서만 하고 C4-14가 빠지면 같이 되돌린다(C4-W04, X-23). S 절 10줄은 W4-111대로 'S 단위는 클라이언트 MiningController·TargetSelector를 고치지 않는다(TargetSelector는 C4-19가 고친다)'로 읽는다. S의 P2·P4에 있는 'MineStart ≈ 깬 노드 × 2'와 'stop_NodeGone ≈ 깬 노드 − 1'은 C4-19가 든 빌드에서 깬 노드 기준으로 읽는다(X-21).
- **SC(RT-57 스캐너 v1.3)**: TargetSelector 결과는 v1.2·v1.3이 같다(FAIL 0·목록 0). CA3는 상태 파일만 읽고 스캐너와 허용 목록을 고치지 않는다(W4-69). 전체 스캔은 `__SelfCheck_*`가 0일 때 잰다(위 정보보안 조건 '공통').
- **확인 Play 계획(play-plan, PM)**: 위 P1~P10의 묶음 번호대로 읽는다. play-plan에 없는 P2b(V1a 6번 뒤)와 P7 (마)(V1a)를 더하고, P4 (다)는 1인칭 → 매 프레임 MouseBehavior 순서로 하고, V1a 6번의 '약 0.2초'를 '약 0.3초'로 읽는다(PM 질문 6). C4-14 검수 값(`MINE_NONODE`, `MineStart`/깬 노드 비율, 15초당 깬 노드 수)은 C4-19가 들어간 같은 빌드로 잰다. play-plan 9장 질문 10(시프트 락 흉내가 안 먹으면)의 답은 P4 (다)의 갈음 길(코드 근거와 CEO-11)이다. 단, Edit 사례는 `readEnv`에 닿지 않으므로 'Edit 사례로 닫는다'는 '정적 점검 ㉱ 글자로 닫는다'로 읽는다.
- **문서(이 단위는 고치지 않는다)**: UI 스펙 5.3.4 첫 글머리(시야 ±75°에 넓히기·'서 있다'·카메라 고정 제외를 더한다)와 이월 문서 K2-19 기대문은 T19 전 문서 묶음이다(W4-111·W4-102). 계획 4.4의 `pick` 줄은 원뿔을 적지 않아 그대로다. security 레포 SEC-D 269줄 보탬은 정보보안팀 몫이다. W4-110의 이동 방식 결정 목록(2~3주 차 출시 빌드)에 'PC 클릭 이동과 넓히기' 한 줄을 더한다(PM). C4-W11 (가)(나)는 이월 목록과 2주 차 설계 결정 목록에 넣는다(PM, 레드팀 7장 질문 5).
- **고치기 워크플로 인자(PM)**: CA3의 owns는 TargetSelector 하나다(MiningController 조건부 경로를 지운다. X-13). section은 'C4-19'이고 임시 이름은 `__SelfCheck_CA3`(검수 `__SelfCheck_VCA3`), shared 키는 `shared.__RT57_CA3`(검수 `shared.__RT57_VCA3`)다(X-11). 스캐너 상태 파일 자리를 인자로 준다. 10.0에 'S가 fail이거나 C4-14를 되돌리면 CA3도 되돌리기 한 줄을 넣은 뒤 저장한다'를 적는다(X-23).
- **10.0 예외 목록(FINAL-COMMON, X-19)**: `standing`(env·ctx 표의 선택 칸), `anyAngle`(지역 함수 인자), `humanoid`(지역 변수), `STAND_SPEED`(지역 상수, PM 질문 3)를 C4-19 몫으로 넣는다. 공개 함수의 이름·인자 순서·반환은 그대로이고 칸이 없으면 지금과 같다. 다른 단위와 겹치는 새 이름은 없다.

#### 이 절에서 PM이 정할 것

1. **'서 있다'의 속도 조건(반박 검토 major 1).** (가, 권고, 이 절이 쓴 것) 넣는다: `flat(hrp.AssemblyLinearVelocity).Magnitude < STAND_SPEED`와 지역 상수 `STAND_SPEED = 4`. 탐침이 MoveTo 이동 중 `MoveDirection` 0을 쟀으므로, 빼면 MoveTo로 걷는 중(탭·클릭 이동, Studio 이동 도구)에도 반각이 비자마자 사거리 안 어느 방향 노드든 잡고 Facing의 CFrame 쓰기가 걷기를 끊는다. W4-76의 '서 있을 때만'과 어긋나고 W4-110의 T18M 관찰(캐면서 걷기)도 흐려진다. (나) 빼고 'MoveTo로 걷는 중에도 넓힌다'를 알려진 동작으로 적고 T18M 탭 이동 항목의 기대를 바꾼다(빼는 규칙은 '바꿀 내용'에 있다).
2. **'서 있다'의 땅 위 조건(정보보안 권고 C4-W07).** (가, 권고, 이 절이 쓴 것) 넣는다: `humanoid.FloorMaterial ~= Enum.Material.Air`. 새 이름 0, Edit 사례 그대로, RT-57에 닿지 않는다. 점프 중 지연에서 서버가 보는 높이가 늦어 사거리 가장자리 노드가 `MINE_FAR`가 될 수 있는 경우를 넓히기가 늘리지 않는다. (나) 빼고 P7 (나)를 필수 판정으로 한다.
3. **새 이름 `STAND_SPEED`.** 권고: 받는다. 새 Config 칸·속성·리모트·문자열 키가 아니라 지역 상수다(웨이브 3 결정 2.1의 9처럼 Config에 없는 값은 지역 상수로 둔다). 받으면 10.0 예외 목록(X-19)과 정보보안 C4-W05·C4-S02 읽기에 넣는다. 정보보안 검토 셋은 이 이름을 보지 못했다.
4. **되돌리는 때(W4-87 ④, 행 계획 질문 5).** 권고: CEO가 확인 Play(V1·V4)에서 되돌리기로 하면 W4-74 순서의 '고친 것이 있으면 다시 검수·저장' 단계에서 되돌리기 한 줄(`standing = false and humanoid ~= nil`)을 넣고 T18M 전에 끝낸다. 그때 C-01은 minor로 내리고, '몸을 돌려 보세요' 같은 힌트는 새 문자열 키가 필요하니 따로 정한다. 다른 선택: T18M 뒤로 미룬다(T18M에서 넓힌 채로 실폰을 본다).
5. **정보보안 검토 두 파일의 조건 번호 겹침.** 기준 대조(C4-R01~C4-R16)와 레드팀(C4-R01~C4-R15)이 같은 번호를 다른 뜻으로 쓴다. 둘 다 SEC-D 파일 끝에 붙이므로 붙일 때 나눠 매기기를 권한다(예: 기준 대조 C4-RB01~, 레드팀 C4-RR01~). 이 절은 파일 이름을 붙여 가리켰다.
6. **play-plan 보탬.** 권고: V1a에 P2b(6번 뒤)와 P7 (마)를 넣고, 7번의 시프트 락 확인을 P4 (다) 순서(1인칭 → 매 프레임 MouseBehavior)로 하고, 6번의 '약 0.2초'를 '약 0.3초'로 고친다. 고치지 않아도 play-plan이 'C4-19는 10장이 이긴다'고 적었으니 V1a 에이전트가 이 절을 따르지만, V1a 묶음 글에 없는 항목은 빠뜨리기 쉽다.

### 10.9 PM에게 남은 것과 4c 뒤 문서 일

#### 10.9.1 4c를 띄우기 전에 (PM)

1. **10장 붙이기**: 작업 절 최종본 여섯(`pm9/c4/final-CA.md`·`final-CB.md`·`final-CC.md`·`final-S.md`·`final-D.md`·`final-C4-19.md`)과 이 파일을 한 파일로 묶는다(실행 인자 specFile `pm9/c4/section10-final.md`). 절 번호는 Q-1. 최종본의 질문(openQuestions)과 보류 행을 이 절의 질문과 합쳐 정한다.
2. **정보보안 검토 파일**: 기준 대조·공격자 눈 두 파일을 security `reviews/2026-12-05-wave4c-prereview.md` 끝에 붙인다(공격자 눈의 조건 번호는 Q-2). 설계 C4-F01 문장에 '(TargetSelector는 C4-19가 고친다)'를 붙인다(W4-111). 실행 인자 secReviewPath는 그 파일 하나다(X-22).
3. **실행 인자**(`pm9/args_c4_fix12_test.json`): owns의 조건부 경로 둘을 지운다(10.0.3). extra의 '기준 문서 9.9에는 W4-80까지만 붙어 있다'를 '9.9는 W4-113까지'로 고친다. extra에 세 줄을 더한다: ① D1·D2와 그 검수의 범위(10.0.3, X-06) ② 완결성 점검의 기대(행 20개, ShowDevelopmentGui true, 스캐너는 10.6.6, 요약은 임시 폴더 0일 때, 점검 D 조각 폴더는 `__Stage_C4D`, X-09) ③ '4c 동안 Studio Edit을 쓰는 것은 이 워크플로의 단위·검수와 SC뿐'(X-22).
4. **SC 지시문**(`ops/workflows/smt-wave4c-scan.js`): Q-3.
5. **시작 상태 확인**: Studio Edit, 요약 = 시작 값, ShowDevelopmentGui true, 지연 0, 임시·shared 0, 상태 파일 `pm9/c4/rt57-v13-status.txt`가 아직 없다.
6. **시간**: 4c 구현·검수·완결성 점검은 Studio를 1.5~2.5시간 쓴다. 저녁·밤이면 CEO 답을 먼저 받는다(회사 규칙). 끊겨도 결과 파일이 남는 단위로 나눈다.

#### 10.9.2 4c가 끝난 뒤 (PM)

1. 완결성 점검의 gaps·pmTodo와 단위 보고의 질문을 정리한다. 검수를 통과하지 못한 행은 되돌리거나 다음 묶음으로 넘긴다(C4-14·C4-19는 같이, 10.0.6).
2. 저장 전 정리(C4-R12·C4-R28) 확인 → 커밋(dev·design·security·hq, CEO 계정·noreply, Claude 공동 작성 줄) → `save_place` → 새 요약을 확인 Play의 digest 인자로 적는다.
3. 기준 문서: 9.9 뒤에 4c 결과와 판정을 새 절로 더한다. C4-R15 (마)의 15fps 문장과 Q-11을 같이 적는다.
4. HANDOFF('지금 상태'와 '다음 할 일'에 'T19 전 문서 묶음(PM)' 한 줄과 대상 목록, W4-102), 노션 의사결정 로그(고친 판정 이름과 문장, W4-103), 메모리 사본.
5. 확인 Play 준비: 확인 Play 계획의 질문 열 개(`pm9/c4/play-plan.md` 9장)를 정한다. 특히 `smt-wave4b-t18-smoke.js`의 play 에이전트 모델이 'sonnet'으로 박혀 있고(12-05 CEO 지시는 Opus) 끝 확인 글이 'ShowDevelopmentGui(false)'다(W4-108과 어긋난다). V5b 앞 `common`에 새 벡터 목록(V-109, Q-6을 받으면 V-110~V-112, RT-99), V3b 앞 `common`에 V5 통과 사실과 15fps 판정을 붙인다. V5a 앞에 SC 결과(상태 파일 첫 줄, v1.3 코드 crc32)를 알려 준다.
6. CEO에게 15분 테스트의 새 날짜를 묻는다(W4-113, 아직 답이 없다).

#### 10.9.3 4c 뒤 문서 일

| 문서 | 고칠 곳 | 누가 | 언제 | 근거 |
|---|---|---|---|---|
| 기준 문서(이 문서) | 10장 붙이기, 9.9 뒤 4c 결과 절, 15fps 문장 | PM | 4c 커밋 때 | W4-74, C4-R15 (마) |
| hq `docs/plans/reviews/` | 통합 절 파일 사본(`sec10-*.md`)과 10장 최종본(권고: 4c 검수가 쓴 문서 확인 스크립트 둘도) | PM | 4c 커밋 때 | W4-105 Q-CA9, Q-16 |
| 계획 `phase1-plan.md` 4.2 태그 표 | `BarrierOnly` 행 자리 칸에 `Workspace.Zone1.Plaza.Gate`(게이트 탑 막이 `Barrier_Tower` 하나), 11 → 12 | PM | 4c 커밋 묶음 | W4-78, C4-B07 |
| 계획 4.4 | `Sfx.register` opts에 `fallback: { id: string, volume: number?, pitch: number? }?`, NodeRecord에 `deadAt: number?`(서버 전용, 깰 때 한 번) | PM | 4c 커밋 묶음 | W4-105·W4-109, C4-F09 |
| 계획 4.6 SecurityConfig 표 | Mining 줄에 `DEAD_NODE_GRACE`(키 이름만, 값은 security 레포) | PM | 4c 커밋 묶음 | C4-F09 |
| 계획 4.7 사운드 행 | `rbxasset://sounds/` 임시음 + 예외 에셋 하나(`MiningFeedback` 상수) | PM | 4c 커밋 묶음 | W4-81, T15-7 개정 |
| 계획 부록 A-T16, 9.1 G-07, 14.7 W3-43 | Sell 잠금에 '거절 응답 뒤 1초', '석탄을 겨누면 TooHeavy' 문장, 버전 글자 문장 | PM | T19 전 문서 묶음 | W4-82 ⑤·W4-102, CB 넘김 6 |
| 웨이브 3 결정 문서 | 2.3의 6(T15-7 개정)·2.3의 12 호출 표 Sell 줄, 2.4 `SellResult` 받는 쪽·`MineStart` 줄, 2.5 Sfx 행과 design build 파일 나눔, T16 절 4, T17 (가) 5·15·16·20, 1장·3장 W3-43 | PM | T19 전 문서 묶음(4c 동안은 10.0.5로 읽는다) | W4-82 ⑤, C4-F09, X-07, CC 절 |
| 이월 문서 `2026-11-15-wave3-carry.md` | 4.2의 9번(`BarrierOnly` 11 → 12), K3-04 절차(직접 FireServer → P-SELL1 방법), K2-02 판단 자료, K2-19, K3-01·K7-01·K7-11·K8-01·K8-03·K8-04·K8-07 기대 문장, 버전 글자 항목 | PM | T19 전 문서 묶음 | W4-82·W4-90·W4-91·W4-102·W4-111, D·CB 넘김 |
| 기준 문서 앞 장 | 3.3 P2-2·P5-1·P7-0, H-3·X8, 9.4 N1('터치 판매 모드에서는 힌트·맥동이 없다')·VT14-1·K7-07((640, 432) → (640, 408.8))·K8-07, 9.6 W4-38 ④의 좌표 숫자 → '(좌표는 security 레포)', 6장 [T19] K8-01 '다시 계산' 항목 닫기, Q-17 닫기(C4-15 확인 Play P1이 통과하면 '승인, 닫음') | PM | T19 전 문서 묶음(옛 문단은 9.9.1처럼 고쳐 읽기로) | W4-94 ④·W4-98·W4-102·W4-103, D·CB 넘김 |
| T18M 점검표 | 캔버스와 위·아래·좌우 여백·토스트 셋이 쌓일 때 깊이 칩과 여백 읽는 법, 가판·키오스크에 가려 안 보이는 방향, 실폰 '캐면서 걷기', `MineStart`/깬 노드 비율·`MINE_NONODE`·`stop_NodeGone`, 패드 미확인 항목, RT-57 v1.3 FAIL 0, 에셋 확인 | PM | T18M 전 | W4-70·W4-84·W4-97·W4-99·W4-110, C4-R05 |
| UI 스펙 `docs/ui-ux-spec.md` | §3.7(깨지는 소리 행과 '에셋 ID는 한 곳' 문장), §5.3.5 '언제'(W4-90 (라)), §4.4 '가판 앞(Shop)' 행, §5.6.1 판매 두 잠금(+ VT18-03), 선택 §2.3 UIScaler 정리 문장(Q-15) | PM(CA·CB 결과를 보고 v0.2.2 행에) | 4c 뒤 바로 | W4-102·W4-108, X-17 |
| UI 스펙(다음) | §5.3.4와 이월 K2-19(C4-19), §2.3 배율 규칙 판단 자료(VT18-05), 토스트 버리는 규칙(VT18-06) | PM·디자인팀 | T19 전 문서 묶음 | W4-86 ⑤·W4-99·W4-111 |
| 디자인 문서(다음) | VDOC-4 일곱 곳, `zone1-level-design-z5.md` 6장 2번(`Tower_Base` → `PillarW_Base`)·4번(디딤돌은 점프 기준) | 디자인팀 | T19 전 문서 묶음 | W4-91·W4-108 |
| `build/ui/99_validate` | 캔버스 목록·설계 최소·ToastStack 가정 | 디자인팀 | T18M 실폰 뒤 | W4-70·W4-108 |
| 보안 기준서(security) | §4.8 한 줄(방금 죽은 노드), §9.2 `MINE_NONODE` 설명(죽은 노드는 `DEAD_NODE_GRACE`가 지난 뒤만), 조건 표의 T15-7 개정 문장, §13.3 게시 전 점검표에 에셋 확인 한 줄, §14.2 변경 이력(RT-57 v1.3) | 정보보안팀 | 4c 커밋 묶음 | C4-F09, W4-79·W4-109 Q-05 |
| 보안 기준서(다음) | SB-MV-15·C4-B04의 이유 문장(CanQuery 전제, T19에서 Play로 한 번 본 뒤) | 정보보안팀 | T19 사전 검토 | W4-88 ②, C4-R11 |
| 레드팀 계획 벡터·케이스 표(security) | V-109·RT-109((d)의 id는 식으로), V-110~V-113·RT-110~RT-113, RT-15 기대 | 정보보안팀 | 4c 커밋 묶음 | C4-F09, C4-R31, W4-62 ③ |
| `requirements/rt57-patterns.md`(security) | v1.3(SC가 4c에서), v1.4 후보(접두가 붙은 금지 토큰) | 정보보안팀 | v1.3은 4c, v1.4는 T19 사전 검토 | W4-109, C4-R31 |
| 정보보안 검토 파일(security) | 두 구현 전 검토 붙이기와 번호 정리, C4-F01 문장, 확인 Play V5 기록(`redteam/results/`) | PM·정보보안팀 | 4c 커밋 때, V5 뒤 | Q-2, W4-111, play-plan 9장 9번 |
| 이월(2~3주 차·T19 사전 검토) | C4-R29·C4-R30·C4-W11, 클라이언트 중복 `MineStart`(계약 개정 후보), VT18-02 `faceStep`과 'PC 클릭 이동과 넓히기', SB-AC-13 시선 검사, 라이브 조용한 거절 세기(Q-14), 서버 Player 약한 키 표(VT18-14), Tool 이탈 QA 명령(W4-94 ⑤), P9·VP-02·H-04·VT18-04~08·C-OBS2·VT14-3b·E-02 | PM(목록), 정보보안팀·디자인팀·개발팀 | T19 사전 검토·2~3주 차 | W4-99·W4-100·W4-102·W4-109·W4-110 |

#### 10.9.4 아직 열려 있는 질문

| 번호 | 질문 | 선택지 | 권고 |
|---|---|---|---|
| Q-1 | 절 번호: 작업 절 여섯을 10.1~10.6으로 매기면 C4-19 절이 '10.6 4c 정보보안 조건'과 겹친다 | (가) C4-19 절을 비어 있는 10.8로 매겨 10.7 뒤에 둔다 (나) C4-19 절을 10.6으로 두고 이 파일의 세 절을 10.7·10.8·10.9로 민다 | (가). 고치기 워크플로는 절을 번호가 아니라 이름(`C4-19`, '4c 정보보안 조건')으로 찾으므로 어느 쪽이든 동작한다. 바꿀 글이 가장 적다 |
| Q-2 | 두 구현 전 검토의 조건 번호가 겹친다(둘 다 C4-R01부터) | (가) 공격자 눈 번호에 16을 더한다(C4-R17~R31, 이 장이 쓴 것) (나) 접두를 나눈다(예: 공격자 눈은 다른 글자) | (가). 기준 대조 번호(C4-19 절이 이미 인용)를 그대로 두고 대응이 기계적이다. security 파일에 붙일 때 같은 표를 머리에 단다 |
| Q-3 | SC 지시문(`smt-wave4c-scan.js`)에 기준 대조 C4-R06(덩어리 경계, 사례 넷)과 공격자 눈 C4-R25·C4-R26(위치로 맞추기, 사례 ⑤~⑪, 상태 파일에 v1.3 코드 길이·crc32, 실제 뿌리 스캔은 12단위 뒤)이 없다. 지금 글로 돌면 VSC 검수의 '좁기' 탐침이 일부만 덮는다(자식 모듈·접두 없는 숫자·앞 8자리·같은 줄의 `MarketplaceService`가 빠진다) | (가) 띄우기 전에 scanPrompt와 verifyPrompt에 이 조건을 한 문단씩 더한다 (나) 그대로 띄우고 빠진 사례를 확인 Play V5a에서 본다 (다) v1.3을 4c 뒤로 미룬다(T18M 게시가 같이 밀린다) | (가). 스크립트 두 곳에 글을 더하는 일이고 RED-01(major)을 닫는다 |
| Q-4 | SC는 자체 시험이 통과하면 상태 파일을 'OK v1.3'으로 쓰고 그 뒤에 독립 검수(VSC)가 돈다. VSC가 fail이면 단위·검수가 검수 안 된 v1.3으로 읽게 된다 | (가) VSC가 fail이면 PM이 상태 파일 첫 줄을 'FAIL v1.3 검수'로 바꾸고 작업 폴더의 rt57 파일을 커밋하지 않는다(v1.2로 읽는다) (나) 상태 파일을 VSC pass 뒤에만 OK로 쓰게 스크립트를 고친다 | (가)(Q-3을 받으면 (나)도 같이) |
| Q-5 | SC가 4c와 같은 시간에 v1.3을 확정하지 못하면 T18M 게시를 어떻게 하나(기준 대조 SR-01, C4-R05) | (가) v1.3 확정까지 T18M을 미룬다 (나) 이번 한 번 v1.2 + C4-R04의 여섯 조건을 게시 전 점검표에 예외로 적고 게시한다 | (가). 보안 기준서 §13.3의 '정적 점검 0건'은 게시마다의 MUST이고, v1.3은 Studio 자체 시험 한 번이면 된다 |
| Q-6 | V-110~V-112를 확인 Play V5에 넣을지, V-113을 T19 G-25로 넘길지(공격자 눈 7장 3번) | 넣는다(약 10분 더) / 안 넣는다 | 넣는다. V-113은 T19 G-25(2인)로 넘긴다 |
| Q-7 | CA E9의 버킷 모의(SecurityConfig 사본을 Edit에서 읽고 드롭 수만 출력)를 C4-06 확인에 넣을지(기준 대조 R.8의 2) | 넣는다 / 안 넣는다 | 넣는다. 정보보안 쪽에서 허락했다(C4-R09) |
| Q-8 | C4-14 Edit E12 (바)(죽은 노드 다시 치기)와 V5의 RT-99를 넣을지(기준 대조 R.8의 3, 공격자 눈 C4-R17) | 넣는다 / 안 넣는다 | 넣는다(Edit 세 줄, Play 1분) |
| Q-9 | C4-19의 '서 있다'에 속도 조건(지역 상수 `STAND_SPEED`)과 땅 위 조건(`FloorMaterial`)을 넣을지(C4-19 절의 질문 1~3) | (가) 둘 다 넣는다(C4-19 절의 글, 참고 서명 24865 · 717 · dd1ba71c) (나) 하나 또는 둘 다 뺀다(C4-19 절의 표에 글자와 서명이 있다) | (가). W4-76의 '서 있을 때만'을 글자대로 지키고(MoveTo 이동 중 `MoveDirection`이 0이다), 넓히기를 줄이는 쪽이며 서버로 가는 것이 없다 |
| Q-10 | CEO가 확인 Play에서 넓히기를 되돌리기로 하면 언제 되돌리나(W4-87 ④, C4-19 절 질문 4) | (가) W4-74의 '고친 것이 있으면 다시 검수·저장' 단계에서 `standing` 식을 `false`로 두는 한 줄을 고치고 T18M 전에 끝낸다 (나) T18M 뒤로 미룬다(넓힌 채로 실폰을 본다) | (가). 그때 C-01은 minor로 내리고, '몸을 돌려 보세요' 같은 힌트는 새 문자열 키가 필요하니 따로 정한다 |
| Q-11 | 정직한 15분 2회차의 15fps 수용과 그 문장(기준 대조 R.8의 5, 공격자 눈 7장 4번) | 받는다 / 60fps로 다시 | 받는다. 9.9 뒤에 'T18-C10 편차, 정보보안팀 수용(SEC-R-BASE, 조건 C4-R15). T20 RT-40·RT-89는 T21 전 필수'와 'F-01 판정(`MINE_NONODE` ≤ 5)은 15fps에서도 받는다(유예 근거에 15fps 프레임이 들어 있다). `MOVE_*`는 원인을 적고 판정에 섞지 않는다'를 적는다 |
| Q-12 | 디자인 단위가 검수용으로 남기는 `__Stage_D1`·`__Stage_D2`를 저장 전에 지울지(공격자 눈 7장 2번) | 검수가 지운다 / PM이 저장 전에 지운다 | 그 단위의 검수가 다 본 뒤 지우고, PM이 저장 직전에 0을 확인한다(조각 글은 design 레포 파일에 있다, C4-R12·C4-R28) |
| Q-13 | 앞으로의 조건 C4-R29·C4-R30·C4-W11을 T19 사전 검토와 2~3주 차 이월 목록에 넣을지(공격자 눈 7장 5번) | 넣는다 / 안 넣는다 | 넣는다 |
| Q-14 | 라이브에서 조용한 죽은 노드 거절을 세는 칸(기준 대조 SR-09) | (가) 4c에는 넣지 않고 T19 사전 검토에서 정한다 (나) 4c에 점수 없는 집계 칸 하나 | (가). W4-84 ②와 4c 조건(새 이름 0)이 이미 그렇게 정했다 |
| Q-15 | UI 스펙 §2.3의 UIScaler 정리 문장(선택)을 4c 뒤 PM의 UI 스펙 묶음에 넣을지(X-17) | 넣는다 / T19 전 문서 묶음 | 넣는다. §3.7·§5.3.5와 같은 v0.2.2 행에 CB 결과를 보고 쓴다. 넣으면 문서↔코드 대조 줄(`DescendantRemoving`)을 같이 적는다 |
| Q-16 | 4c 검수가 쓰는 문서 확인 스크립트(`_c418_doccheck.py`, `_intd/doccheck_d.py`)도 통합 절 사본과 함께 hq에 남길지 | 남긴다 / 세션 임시 폴더에만 | 남긴다. 확인 Play·T19 전 문서 묶음에서 다시 돌릴 수 있고 레포 밖 파일은 다른 PC에서 없다 |
| Q-17 | 확인 Play 계획의 질문 열 개(`pm9/c4/play-plan.md` 9장: 묶음 나눔과 실행 다섯, 서쪽 기둥 판정, V4b의 기기 전환 방식, smoke 워크플로를 고칠지, 상태 파일 자리, `common` 붙이기, K6-01, C4-17 P4·K5-05, V5 기록 옮기기, 시프트 락 흉내) | — | 확인 Play 전에 정한다. 4c 구현을 막지 않는다 |

#### 10.9.5 이 절(공통·조건·기대값)을 쓰며 확인하지 못한 것

- Studio를 쓰지 않았다. Studio 쪽 시작 값(요약, PlaceVersion, ShowDevelopmentGui, 99_validate·UI 점검의 옛 값)은 9.9와 끝 검수의 기록을 옮긴 것이다. 미러 쪽(스크립트 요약 `count=98 digest=52dbdb73 bytes=7691`, 바뀌는 스크립트 14개와 design 파일의 시작 서명, `deadAt`·`DEAD_NODE_GRACE`·`rbxassetid`·`http` 0줄)은 이 절을 쓰며 다시 쟀다.
- 맵 `99_validate`의 고치기 전 'PASS 51 / FAIL 2'와 두 단 검사의 S 값, 맵 지문의 고친 뒤 합, UI 구역 지문, 고친 뒤 서명들은 통합 절과 recon-rows의 계산값이다(Studio로 재지 않았다). Plaza의 새 해시와 문서 넷·`build/99_validate.luau`의 고친 뒤 서명은 아직 없다(D1·D2가 잰다).
- 작업 절 최종본 여섯(`final-*.md`)은 이 파일과 같은 시간에 쓰여 보지 못했다. 그 글이 이 장의 기대값과 다르면 PM이 붙일 때 대조한다(10.9.1).
- SC가 실제로 쓸 상태 파일의 둘째 줄 이후 모양(v1.3 코드 crc32가 들어가는지)은 Q-3에 달려 있어 정하지 못했다.
- `_c418_doccheck.py`에 dev 루트를 줄 때의 'fail=0 / 41'은 스크립트를 읽어 38 + CODE 셋으로 센 값이고 돌려 보지 않았다.

### 10.10 PM 판정 W4-114~W4-127 (2026-12-05 낮, 사전 검토 마무리 뒤)

CEO가 위임한 방식("알아서 최적화로 진행해")대로 PM 권고를 채택한 판정이다. 이 절이 10장의 다른 절과 다르면 이 절이 이긴다. 보안 값(유예, 속도 제한, 건너뛰기 구간)은 여기 적지 않는다(값은 security 레포 검토 파일에만 있다).

| 번호 | 판정 |
|---|---|
| W4-114 | **사전 검토 마무리 결과.** 에이전트 14개가 모두 끝났다. 정보보안 구현 전 검토 둘(기준 대조, 공격자 눈)은 모두 조건부 승인이고 막는 문제(blocker)는 0이다. major는 하나씩이고 둘 다 스캐너 v1.3 이야기다(SR-01, RED-01). 작업 사이 맞물림 검토는 문제 23건(major 9)을 찾았고 모두 10장 최종본이나 실행 인자에 반영했다. 보류한 행은 0이다. 20행(C4-01~C4-19, C4-11b)을 모두 구현한다. |
| W4-115 | **스캐너.** ① T18M 게시 전 점검은 확정된 v1.3으로 FAIL 0이어야 한다. v1.3이 확정되지 않으면 T18M을 미룬다. ② 4c 동안 v1.2로 읽을 때는 여섯 조건(전체 FAIL 정확히 1, 규칙 digits8, 경로가 정확히 MiningFeedback, 출력 글자가 그 상수 줄과 정확히 같음, 독립 줄 검색으로 에셋 숫자가 든 줄 1, 목록 36 그대로)이 모두 맞을 때만 통과로 읽는다. ③ 스캐너 단위 SC의 지시문에 기준 대조 C4-R06과 공격자 눈 C4-R09·C4-R10(10.6 번호로 C4-R25·C4-R26)을 넣는다: 숫자 덩어리의 위치로 맞추는 예외, 경로 정확 일치, 예외는 digits8에만, 새 사례 ⑤~⑪. ④ **상태 파일 `rt57-v13-status.txt`의 첫 줄은 독립 검수(VSC)가 통과한 뒤에만 `OK v1.3 …`이 된다**(그 전에는 `PENDING …`). 둘째 줄 `file <길이> <줄바꿈 수> <crc32>`는 검수를 통과한 `rt57-patterns.md` 파일 전체의 서명이다. 단위와 검수는 첫 줄이 `OK v1.3`으로 시작하고 지금 파일의 서명이 둘째 줄과 같을 때만 v1.3을 쓰고, 아니면 커밋본 v1.2를 쓴다. ⑤ 4c와 같은 시간에는 문자열 자체 시험만 한다. 실제 뿌리 스모크와 전체 스캔은 12단위가 모두 끝난 뒤 완결성 점검과 PM이 한다. |
| W4-116 | **조건 번호.** 두 구현 전 검토가 모두 C4-R01부터 번호를 붙였다. 10장(10.6)에서는 공격자 눈 쪽 번호에 16을 더해 C4-R17~C4-R31로 부른다. security 레포 검토 파일에는 붙임 A(기준 대조)·붙임 B(공격자 눈)로 붙이고 머리말에 대응을 적었다(글자는 고치지 않았다). 절 최종본이 'BASE C4-Rnn', 'RED C4-Rnn'으로 적은 곳은 그 붙임의 번호다. |
| W4-117 | **C4-19(자동 조준 넓히기).** ① '서 있다'에 수평 속도 조건과 땅 위 조건을 둘 다 넣는다. 지역 상수 `STAND_SPEED` 하나를 승인한다(Config 칸·속성·리모트·문자열 키가 아니다). 두 조건은 넓히는 경우를 줄이기만 한다. ② CEO가 확인 Play에서 넓히기를 되돌리기로 하면 '고친 것이 있으면 다시 검수·저장' 단계에서 `standing`을 false로 두는 한 줄로 되돌리고 T18M 전에 끝낸다. ③ **S(C4-14)가 검수에서 떨어지거나 C4-14를 되돌리면 CA3(C4-19)도 같은 한 줄로 되돌린 뒤 저장한다.** 확인 Play와 T18M의 C4-19 신호 판정은 C4-14가 든 같은 빌드에서만 한다. ④ MineStart/깬 노드 비율의 기대는 '2 이하'다. |
| W4-118 | **CA.** ① C4-06 E17은 시험 폴더 안 사본의 끝에 시험용 한 줄을 덧붙여 본다. 게임 스크립트와 미러에는 그 줄이 없어야 하고, 덧붙이기 전 사본의 서명이 Studio Source와 같음을 같이 적는다. 사본의 Source를 쓸 수 없으면 E17을 빼고 E18(소스)과 P-SELL8(Play)로 갈음한다. ② AC-18(머리 주석 한 구절)을 받는다. ③ 판매 버킷 모의(E9)는 4c Edit 시험에 넣지 않는다(공격자 눈 검토가 값과 식을 시험 코드 파일에 쓰지 못하게 했다). 기준 대조 검토의 파이썬 모의 결과를 근거로 두고, 실제 드롭은 확인 Play에서 실제 E 입력으로 잰다. ④ VT18-03의 기준 시각은 '판매 전송 시각'이다. 왕복이 긴 실폰에서 경고가 다시 날 수 있는 것은 알려진 한계로 두고 T18M에서 본다. ⑤ P-MF3의 홀드 구성은 CA 절대로 한다(확인 Play 계획을 맞춘다). ⑥ CA 절 E7의 '직계 자식 수가 시작 때와 같음'은 이름이 `__`나 `_Preview_`로 시작하는 자식을 빼고 센다(다른 단위의 임시 인스턴스가 같은 시간에 생겼다 없어진다). |
| W4-119 | **CB.** ① 로딩 화면 캡처는 한국어 한 장이 필수다. 영어는 코드포인트로 보고, 캡처는 할 수 있으면 한다(못 하면 '못 봄'). ② UI 스펙 §2.3(UIScaler), §4.4('가판 앞' 행), §5.6.1(판매 거절 뒤 잠금), §3.7, §5.3.5는 4c에서 쓰지 않는다. 4c 뒤 PM이 CA·CB 결과를 보고 한 묶음으로 더한다. ③ 9.9.2 N-03(길 안내를 끈 채 가득 안내)은 V1c에서 본다. ④ GC 시험은 고치기 전·뒤 한 번씩, 호출 마감 10초로 돌린다. |
| W4-120 | **CC.** ① V5b의 V-05·RT-05에 SettingsSet을 넣는다(MineStart·Sell·SettingsSet 셋). ② '0.5초 간격 연속 구매'는 '첫 구매 응답 뒤 BUY_GAP_SECONDS가 지난 직후'로 읽는다(확인 Play 계획 V2b를 맞춘다). ③ CC1의 E6b가 통과하면 9.9.2 N-06·N-25를 그 근거로 닫는다. |
| W4-121 | **S.** E12 (바)·(사), E15, E14의 9번(클라이언트 스크립트에 유예 키 이름과 `deadAt` 0), 확인 Play V5의 RT-99와 V-110을 모두 넣는다. 조용한 죽은 노드 거절을 세는 칸은 4c에 넣지 않는다(T19 사전 검토, W4-84 ②와 같다). |
| W4-122 | **D.** ① 단위를 D1(맵과 레벨 디자인)·D2(UI 템플릿과 UI 스펙)로 나누고 임시 이름도 단위마다 따로 쓴다(D 절 머리 표). D1과 그 검수는 맵 쪽만, D2와 그 검수는 UI 쪽만 본다. 다른 쪽 칸은 '해당 없음(다른 단위)'으로 적는다. ② D2가 `build/ui/99_validate.luau`의 9b 줄과 머리 주석을 고치는 것을 승인한다. ③ C4-15 P1의 9.50 판정은 글대로 둔다(넘으면 값을 모두 붙여 실패로 적고 PM이 판정한다). ④ 레벨 디자인 §2.5의 '막이만으로 막은 자리에 보상·프롬프트·노드·상자를 두지 않는다' 문장(L11)을 넣는다. ⑤ Edit의 4c 검수에서는 BootCheck 모듈을 부르지 않는다(E7로 갈음하고 부팅 요약은 확인 Play에서 본다). ⑥ `__Stage_D1`·`__Stage_D2`는 그 단위의 검수가 지운다. PM은 저장 직전에 `__Stage_*`·`__SelfCheck_*`·`__run_*`·`_Preview_*`·shared 키 0과 Edit의 `SoundService.SmtSfx` 0을 확인한다. |
| W4-123 | **정직한 15분 2회차의 프레임.** 창에 포커스가 없어 15fps로 돌아도 F-01 판정(MINE_NONODE 상한)에는 받는다(정보보안 수용, T18-C10 편차로 적는다). MOVE_* 신호는 원인을 적고 판정에 섞지 않는다. CEO가 Studio 제목 줄을 눌러 줄 수 있으면 60fps로 도는 쪽이 먼저다. T20 RT-40·RT-89는 T21 전 필수다. |
| W4-124 | **문서 사본.** 10장 최종본(이 파일)과 통합 절 사본은 보안 값이 없음을 확인한 것만 hq `docs/plans/reviews/wave4c/`에 둔다(통합 절 사본은 줄 범위로 인용되므로 고치지 않는다). 정보보안 검토 글과 공격 재현 절차가 든 확인 Play 계획은 security 레포 `reviews/wave4c/`에 둔다. 문서 확인 스크립트 둘도 같이 남긴다. |
| W4-125 | **완결성 점검.** ① 요약(count·digest)을 낼 때 `ServerStorage` 직계의 이름이 `__`로 시작하는 폴더와 `Workspace` 직계의 `_Preview_`로 시작하는 폴더 아래는 세지 않는다(도구 파일은 고치지 않고 붙여 넣는 코드에 조건 한 줄을 더한다). ② 점검 D가 디자인 조각을 다시 올릴 폴더는 `ServerStorage.__Stage_C4D`다. ③ 전체 뿌리 RT-57은 ServerScriptService·ReplicatedStorage·StarterPlayer 세 뿌리로 돌린다(ServerStorage는 넣지 않는다). ④ 화면 상태 기대에서 `StarterGui.ShowDevelopmentGui`는 true 그대로다. ⑤ 행 대조는 20행이다. |
| W4-126 | **넘김.** V-113(2인 깨짐 소리 폭주)은 T19 G-25로 넘긴다. 앞으로 지킬 조건 셋(막이만으로 막은 자리에 보상을 두지 않기, 존 2 노드가 생기기 전에 자동 조준 후보에서 잠긴 존 노드 빼기, 접두가 붙은 금지 토큰을 세는 스캐너 v1.4 후보)은 T19 사전 검토와 2~3주 차 이월 목록에 넣는다. 벡터 표에 V-109~V-113 줄을 더하는 일은 4c 뒤 정보보안팀 묶음에서 한다. |
| W4-127 | **확인 Play 계획.** 계획 파일의 질문 열 개와 맞물림 검토 X-18(말풍선 시험 자리, 판매 단계의 기다림, 같은 빌드 판정, 필요 없어진 BLOCKED 문장), C4-19 절이 적은 V1a 보완(P2b, P7 (마), 시프트 락 확인 순서)은 4c 구현이 도는 동안 PM이 정해 확인 Play 인자에 넣는다. 4c 구현을 막지 않는다. |

**구현 단위가 알아 둘 것(위 판정에서 뽑음):**

- 스캐너를 돌리기 직전에 상태 파일을 본다(W4-115 ④). 어느 판으로 돌렸는지 보고에 적는다. 스캐너 파일과 상태 파일은 고치지 않는다.
- 같은 시간에 Studio Edit을 쓰는 것은 4c의 12단위와 그 검수, 정보보안 단위 SC뿐이다. SC는 게임 스크립트를 고치지 않고 `ServerStorage.__Stage_SC`·`__Stage_VSC`와 `shared.__RT57_SC`·`__RT57_VSC`만 쓴다.
- 내가 맡지 않은 모듈의 사본 require가 실패하면 실패로 적지 말고 1~2분 뒤 한 번 더 돌린다(다른 단위가 그 스크립트를 고치는 중일 수 있다). 한 스크립트의 Studio 반영은 한 번에 한다.
- '직계 자식 수가 그대로' 같은 확인은 이름이 `__`나 `_Preview_`로 시작하는 것을 빼고 센다.
