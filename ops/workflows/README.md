# 워크플로 스크립트

Claude Code의 Workflow 도구로 부서 에이전트를 함께 돌릴 때 쓴 스크립트 사본이다. 같은 단계를 다시 돌리거나, 다음 단계 워크플로의 틀로 쓴다. 파일 이름 끝의 `wf_...`는 원래 실행 ID다.

| 파일 | 하는 일 |
|---|---|
| `smt-kickoff-phase1-design-*.js` | 노션 본사 세팅, 부서 킥오프 보고서 5개, 1주 차 설계(아키텍처 2안, Config, 존 1 레벨, UI/UX), PM 통합 계획과 독립 검토 |
| `smt-security-kickoff-*.js` | 정보보안팀: 위협 모델, 보안 기준, 모의 해킹 계획, 독립 검토, 노션 반영 |
| `smt-zone1-ideas-*.js` | 존 1 아이디어: 5개 관점 아이디어, 4명 심사, PM 종합 |
| `smt-phase1-plan-finalize-*.js` | 위 세 워크플로가 중단된 뒤 남은 단계를 한 번에 마무리: 정보보안 독립 검토·수정·노션 보고서, 존 1 손맛 관점 + 저장된 30개 심사·PM 종합, Config를 기획안 v0.3에 맞춤, PM 통합 계획 → 독립 검토·보안 게이트 검토 → 수정 → 보안 재검토, 노션 CEO 승인 요청 |
| `smt-wave1-preflight-*.js` | 웨이브 1 사전 점검: 바뀐 부분 감사 2개(계약·규칙 / 나머지, JSON·부록 A 기계 대조)와 개발·디자인·보안 모의 실행(읽기 전용) → PM이 확인된 문제만 고침(계획 14.4) |
| `smt-wave1-build-*.js` | 웨이브 1 구현: T01~T07 병렬, 작업마다 작업 에이전트 → PM 독립 검수 → 고치기(최대 2회). 인자로 웨이브 시작 커밋, 8장 공통 (0) 원문, 작업 목록을 받는다. 다음 웨이브의 틀로 쓴다 |
| `smt-wave1-finish-*.js` | 웨이브 1 마무리(Studio 멈춤 뒤). 네 단계로 돈다. ① T04·T07 고치기 → 검수 ② T01~T03·T05·T06에 PM 결정·minor 반영 → 재검수(작업마다 최대 2회) ③ PM 기록 담당이 계약 동결(계획 14.5, 8장 (9), 4.4 등) ④ 완결성 점검. 기준 문서는 `docs/plans/reviews/2026-11-10-wave1-closeout-decisions.md`다. 인자의 `prevResults`는 PM 세션 임시 폴더의 지난 결과 원본을 가리킨다(커밋하지 않음). 다시 돌릴 때는 그 파일을 새로 만들어야 한다 |
| `smt-wave1-close2-*.js` | 웨이브 1 마무리 2차(2026-11-14). 개발·디자인 minor 고치기 → PM 독립 검수(최대 2회), 같은 시간에 기록 담당(2차 결정을 계획에 기록)과 웨이브 2 사전 점검 2개(T08·T09, T10. 읽기 전용), 끝에 완결성 점검. 에이전트 7~10개. 기준 문서는 `docs/plans/reviews/2026-11-14-wave1-closeout-2.md`다. PM급 에이전트는 모델을 적지 않아 PM 세션 모델을 따른다 |
| `smt-phase1-final-check-*.js` | 계획 최종 검수: 감사 7개(검토 반영 확인 중대·사소, 문서 간 일관성, 기획안 대비 차이, 웨이브 1 착수 준비 개발·디자인, 노션 점검) → PM 종합(확인된 문제만 고치고 `docs/plans/phase1-final-check.md`와 CEO 결정표 작성) → 노션 바로잡기. 입력 파일은 `docs/plans/reviews/2026-11-10-finalize-review-inputs.json`이다(스크립트의 `F.inputs`는 원래 PC의 세션 폴더를 가리키므로 다시 돌릴 때 이 파일로 바꾼다) |

스크립트 안의 경로는 원래 PC 기준(`C:\Users\dkswj_j1dfctx\Desktop\SimpleMinerTycoon`)이다. 다른 PC에서 다시 쓰려면 맨 위 `ROOT` 상수를 그 PC의 경로로 바꾼다. 모델 규칙은 `docs/ORG.md`를 따른다(PM은 Opus 최대, 개발·제작은 Sonnet 최대, 가벼운 일은 Sonnet 보통).
