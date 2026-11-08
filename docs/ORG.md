# 조직도와 역할

SimpleMinerTycoon은 하나의 회사처럼 부서를 나눠 일한다. CEO는 안정민(GitHub `AhnJung-min`)이고, Claude가 PM(총괄)을 맡아 부서 에이전트에게 일을 나누고 결과를 검수한다.

부서 1~7은 CEO가 준 부서 이미지(외부 게시물 캡처, 원 저작자 저작물이라 레포에 넣지 않고 로컬 `부서 이미지/`에만 둔다)를 바탕으로 정리했다. 부서 8 정보보안팀은 2026-11-09 CEO 지시로 신설했다. 같은 내용이 노션 '조직도와 역할' 페이지에도 있다.

## 모델 규칙

- PM·총괄: Opus 5.5, 최대 추론
- 개발 작업과 무거운 제작(개발팀, 디자인팀 제작, 정보보안팀 검토·모의 해킹): Sonnet 5.5, 최대 추론
- 무거운 작업을 하지 않는 부서나 부분(마케팅, 소셜미디어, 재무, 영업·비즈니스, 법무, 문서 정리): Sonnet 5.5, 보통 추론

## 부서

| 부서 | 맡는 일 | 6개 핵심 스킬 | 산출물 위치 |
|---|---|---|---|
| PM·총괄 | 계획, 작업 분배, 추가 지시, 통합, 최종 검수 | – | `hq` 레포, 노션 본사 |
| 1 개발팀 | 외주 없이 설계부터 연결·검수·기억까지 혼자 처리. Studio 코드, 데이터 저장, 결제, 테스트 | Superpowers(설계·구현·검증 통합), Context7(최신 공식 문서 참조), MCP Builder(외부 도구 연결), Skill Creator(반복 업무를 명령어로), Webapp Testing(화면 자동 검수), Claude-Mem(작업 결정과 규칙을 오래 기억) | `dev` 레포 |
| 2 디자인팀 | 화면, 프로토타입, 브랜드 톤을 직접 완성. 맵·에셋 키트, UI | UI UX Pro Max(화면 설계), Taste(어색한 디자인 교정), Frontend Design(실제로 동작하는 UI), Transitions(화면 전환 연출), Web Artifacts(바로 눌러 보는 시안), Brand Guidelines(색·글꼴·로고 규칙 통일) | `design` 레포 |
| 3 마케팅팀 | 유입부터 전환, 광고 소재까지 매출 만들기 | Copywriting(전환이 잘 되는 문장), AI SEO(검색 노출), CRO(이탈 구간을 찾아 개선), Ad Creative(광고 제목과 이미지 기획), Customer Research(후기에서 구매 이유 찾기), Lead Magnets(체크리스트·자료집 기획) | 노션 |
| 4 소셜미디어 | 회사 말투로 게시글, 짧은 영상 대본, 썸네일 만들기 | Post Writer(채널별 원고), Profile Optimizer(프로필 소개), Reels Scripting(짧은 영상 대본), Hook Generator(첫 줄 문장), Voice Builder(말투 유지), YouTube Thumbnail(썸네일 점검) | 노션 |
| 5 재무팀 | 장부, 정산, 증빙 등 숫자 관리 | Financial Statements(월별 손익), Journal Entry(내역 분류), Reconciliation(정산 대조), Variance Analysis(변동 원인), Audit Support(증빙 점검), Close Management(월말 마감) | 노션 |
| 6 영업·비즈니스 | 현금 흐름, 순수익, 캠페인 실행 | Cash Flow Snapshot(가용 현금 요약), Invoice Chase(미수금 안내), Plan Payroll(지출 계획), Margin Analyzer(순수익 계산), Tax Prep(세무 자료 준비), Run Campaign(할인·런칭 일정과 채널별 할 일) | 노션 |
| 7 법무팀 | 계약, 규정, 정책 위험 막기 | Review Contract(계약서 독소조항 검토), Triage NDA(비밀유지계약 요약), Compliance Check(광고·개인정보 문구 점검), Legal Risk Assessment(위험도 분류), Vendor Check(거래처 확인), Signature Request(서명 요청 안내) | 노션 |
| 8 정보보안팀 | 치트, 해킹, 역공학(REA 같은 디컴파일·분석 도구) 방어 | Threat Modeling(위협 모델링), Client Exposure Review(클라이언트 노출 점검), Remote Hardening(리모트 방어), Anti-Cheat & Enforcement(치트 탐지·제재), Exploit Red Team(모의 해킹), Economy & Supply Chain(경제·공급망 무결성) | `security` 레포, 노션에는 요약만 |

## 일하는 방식

- 기획 원본은 `docs/SimpleMinerTycoon_기획안.md`, 회사 결정 기록은 `docs/GAME_DESIGN.md`다.
- 큰 일은 Claude Code 워크플로로 부서 에이전트를 함께 돌린다. 지금까지 쓴 워크플로 스크립트는 `ops/workflows/`에 있다.
- 단계마다 보안 게이트를 둔다(구현 전 보안 검토, 구현 후 모의 해킹).
- GitHub 레포는 모두 비공개다. 외부로 내보내는 문서(보고서, 작업 보드, 의사결정 로그)는 노션 'SimpleMinerTycoon 본사' 아래에 둔다.
