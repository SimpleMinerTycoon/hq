# 워크플로 스크립트

Claude Code의 Workflow 도구로 부서 에이전트를 함께 돌릴 때 쓴 스크립트 사본이다. 같은 단계를 다시 돌리거나, 다음 단계 워크플로의 틀로 쓴다. 파일 이름 끝의 `wf_...`는 원래 실행 ID다.

| 파일 | 하는 일 |
|---|---|
| `smt-kickoff-phase1-design-*.js` | 노션 본사 세팅, 부서 킥오프 보고서 5개, 1주 차 설계(아키텍처 2안, Config, 존 1 레벨, UI/UX), PM 통합 계획과 독립 검토 |
| `smt-security-kickoff-*.js` | 정보보안팀: 위협 모델, 보안 기준, 모의 해킹 계획, 독립 검토, 노션 반영 |
| `smt-zone1-ideas-*.js` | 존 1 아이디어: 5개 관점 아이디어, 4명 심사, PM 종합 |
| `smt-phase1-plan-finalize-*.js` | 위 세 워크플로가 중단된 뒤 남은 단계를 한 번에 마무리: 정보보안 독립 검토·수정·노션 보고서, 존 1 손맛 관점 + 저장된 30개 심사·PM 종합, Config를 기획안 v0.3에 맞춤, PM 통합 계획 → 독립 검토·보안 게이트 검토 → 수정 → 보안 재검토, 노션 CEO 승인 요청 |
| `smt-phase1-final-check-*.js` | 계획 최종 검수: 감사 7개(검토 반영 확인 중대·사소, 문서 간 일관성, 기획안 대비 차이, 웨이브 1 착수 준비 개발·디자인, 노션 점검) → PM 종합(확인된 문제만 고치고 `docs/plans/phase1-final-check.md`와 CEO 결정표 작성) → 노션 바로잡기. 입력 파일은 `docs/plans/reviews/2026-11-10-finalize-review-inputs.json`이다(스크립트의 `F.inputs`는 원래 PC의 세션 폴더를 가리키므로 다시 돌릴 때 이 파일로 바꾼다) |

스크립트 안의 경로는 원래 PC 기준(`C:\Users\dkswj_j1dfctx\Desktop\SimpleMinerTycoon`)이다. 다른 PC에서 다시 쓰려면 맨 위 `ROOT` 상수를 그 PC의 경로로 바꾼다. 모델 규칙은 `docs/ORG.md`를 따른다(PM은 Opus 최대, 개발·제작은 Sonnet 최대, 가벼운 일은 Sonnet 보통).
