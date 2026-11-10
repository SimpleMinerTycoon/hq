export const meta = {
  name: 'smt-wave1-build',
  description: '1주 차 웨이브 1 구현: T01~T07 병렬(개발 4·디자인 2·보안 1) → 작업마다 PM 독립 검수 → 고치기(최대 2회)',
  phases: [
    { title: 'Build', detail: 'T01~T07 작업 에이전트(Sonnet 최대)' },
    { title: 'Verify', detail: '작업마다 PM 독립 검수(Opus 최대)' },
    { title: 'Fix', detail: '검수에서 나온 문제 고치기(최대 2회)' },
  ],
}

const A = args
const R = A.root
const PLAN = R + '/docs/plans/phase1-plan.md'
const TASKS = R + '/docs/plans/phase1-tasks.json'
const PROBES = R + '/docs/plans/reviews/2026-11-10-wave1-probes.md'
const NOTES = R + '/docs/plans/reviews/2026-11-10-wave1-preflight-result.json'

const CTX = `회사 맥락: SimpleMinerTycoon은 회사처럼 움직이는 Roblox 채굴 타이쿤 게임 프로젝트다(CLAUDE.md가 컨텍스트에 있다. CEO는 한국어를 쓴다). 숫자·규칙의 원본은 ${R}/docs/SimpleMinerTycoon_기획안.md(v0.3)이고, 1주 차 구현의 바인딩 계획은 ${PLAN}이다. 작업 목록은 ${TASKS}이며 부록 A 브리프가 JSON과 다르면 부록 A가 이긴다. 부서 레포: ${R}/departments/dev, ${R}/departments/design, ${R}/departments/security. 모든 보고 문장은 한국어로 쉽게 쓴다.`

const COMMON = (id) => `[먼저 읽을 것]
1. 계획 ${PLAN}: 부록 A의 'A-${id}' 브리프(기준), 8장의 '**모든 작업 공통.**' 문단 (0)~(8) 전부, 3장 규칙, 브리프가 인용하는 4장 계약과 다른 장. 계획은 약 340KB라 통째로 읽지 말고 제목(## , ### )과 id로 찾아 필요한 줄만 읽는다.
2. 작업 JSON의 ${id} 항목. acceptance가 승인 기준이다.
3. PM 실측과 공유 폴더 골격: ${PROBES}
4. 사전 점검의 작업별 메모: ${NOTES}의 result.synth.wave1PromptNotes 가운데 task가 '공통'과 '${id}'인 것. 아래 'PM 확정 사항'과 다르면 아래가 이긴다.

[8장 공통 (0) 그대로]
${A.rule0}
CLAUDE.md '작업 방식'의 일반 규칙 가운데 multi_edit로 새 스크립트 만들기, 고칠 때마다 커밋, 구현 뒤 플레이테스트, 작업마다 커밋·푸시·HANDOFF 갱신은 이 작업에 적용하지 않는다(CLAUDE.md 마지막 단락, CEO 승인 Q29).

[PM 확정 사항 (${A.date})]
- CEO 결정: Q2~Q12, Q15~Q19 승인. Q1(F1~F5와 Z1~Z5는 1주 차, Z6~Z9는 2주 차), Q13, Q14, Q20~Q29는 권고 기본값으로 확정(CEO가 PM에 위임). PF-52 확정: 구조 지점 = 길 위 약 20개 + 패치마다 길 쪽 가장자리 1개(24개), 활성 OreSpawn 192개 모두 반경 30 안에 1개 이상. L1~L4는 미정(getHomePlots는 error).
- Studio: list_roblox_studios에서 이름에 'placeId: 95514498463321'이 든 것만 쓴다. id는 바뀔 수 있으니 시작할 때와 오류가 나면 다시 받는다. 공유 폴더 골격 20개는 PM이 만들어 두었다(Workspace.Zone1 포함). StarterGui.ShowDevelopmentGui는 PM이 이미 false로 바꿨다.
- PM 실측: Source 대입과 ..= 이어 붙이기 정상, 코드 약 9KB 보내기와 30KB 반환 정상. Source를 고친 모듈을 다시 require하면 옛 값이 나오므로 Clone()한 사본으로 다시 require한다. StudioService:GetUserId() 정상(값은 어디에도 쓰지 않는다). Workspace 스트리밍 4개와 StarterGui 속성은 쓰기 가능. Lighting.Technology는 스크립트로 읽기·쓰기 불가(CEO 몫), LoadStringEnabled는 스크립트에서 안 보인다.
- 큰 소스(Config, ProfileStore 등)를 Studio에 넣을 때는 이스케이프 줄 표(${R}/ops/tools/luau_esc.py 방식: 줄마다 "..." 문자열, 탭·따옴표·역슬래시·줄 끝 공백만 이스케이프, table.concat(L, "\\n") .. "\\n")를 권한다. 계획의 [==[ ]==] 긴 문자열도 되지만 탭과 줄 끝 공백이 빠지기 쉽다. 어느 방식이든 조각마다 누적 길이·crc32를 로컬과 맞춘다.
- 다른 부서 문서는 웨이브 시작 커밋으로 읽는다: hq ${A.commits.hq}, dev ${A.commits.dev}, design ${A.commits.design}, security ${A.commits.security} (git -C <레포> show <커밋>:<경로>). 같은 웨이브의 다른 작업이 자기 문서를 고치는 중이다. 계획과 다르면 계획이 이긴다.
- 병렬: T01~T07이 지금 같은 Studio에서 동시에 일한다. 브리프가 정한 내 Studio 경로·레포 경로만 만들고 고친다. 남의 모듈이 아직 없으면 3장 규칙 7·8장의 스텁 점검과 'T10 이월'로 처리한다. 임시 인스턴스는 ServerStorage.__SelfCheck_${id}, ServerStorage.__Stage_${id}, Workspace._Preview_${id}에만 만들고 끝나면 지운다. 남의 임시 인스턴스는 건드리지 않는다. execute_luau 한 번이 Studio를 오래 멈추지 않게 작게 나누고, 많이 만들 때는 묶음마다 task.wait()를 한 번 둔다.
- 스크린샷(screen_capture)은 웨이브 1에서 T05만 찍는다. Play(start_stop_play)는 아무도 하지 않는다.
- 4장 계약과 다르게 해야 하거나 브리프끼리 모순이면 추측하지 말고 그 부분만 멈추고 questionsForPM에 적는다. 나머지는 계속한다.
- CEO에게 부탁할 일은 직접 하지 말고 ceoRequests에 정확한 화면 이름(한국어 Studio UI)과 값으로 적는다.
- git commit·push, 노션, HANDOFF는 하지 않는다. 미러 파일은 쓰기만 한다(PM이 커밋).`

const ROLE = { 개발: '개발팀', 디자인: '디자인팀', 정보보안: '정보보안팀' }

const REPORT = {
  type: 'object',
  properties: {
    task: { type: 'string' },
    status: { type: 'string', enum: ['done', 'partial', 'blocked'] },
    summary: { type: 'string' },
    studioPaths: { type: 'array', items: { type: 'string' } },
    repoFiles: { type: 'array', items: { type: 'string' } },
    selfCheck: { type: 'array', items: { type: 'object', properties: { check: { type: 'string' }, pass: { type: 'boolean' }, detail: { type: 'string' } }, required: ['check', 'pass', 'detail'] } },
    signatures: { type: 'array', items: { type: 'object', properties: { path: { type: 'string' }, len: { type: 'number' }, newlines: { type: 'number' }, crc32: { type: 'string' }, match: { type: 'boolean' } }, required: ['path', 'match'] } },
    t10Carry: { type: 'array', items: { type: 'string' } },
    ceoRequests: { type: 'array', items: { type: 'string' } },
    questionsForPM: { type: 'array', items: { type: 'string' } },
    cleanup: { type: 'string' },
  },
  required: ['task', 'status', 'summary', 'studioPaths', 'repoFiles', 'selfCheck', 'signatures', 't10Carry', 'ceoRequests', 'questionsForPM', 'cleanup'],
}

const VERDICT = {
  type: 'object',
  properties: {
    task: { type: 'string' },
    pass: { type: 'boolean' },
    criteria: { type: 'array', items: { type: 'object', properties: { n: { type: 'string' }, pass: { type: 'boolean' }, evidence: { type: 'string' } }, required: ['n', 'pass', 'evidence'] } },
    problems: { type: 'array', items: { type: 'object', properties: { severity: { type: 'string', enum: ['blocker', 'major', 'minor'] }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'problem', 'fix'] } },
    summary: { type: 'string' },
  },
  required: ['task', 'pass', 'criteria', 'problems', 'summary'],
}

const buildPrompt = (t) => `${CTX}

당신은 SimpleMinerTycoon ${ROLE[t.dept] || t.dept}의 작업 에이전트다. 웨이브 1 작업 ${t.id}를 끝까지 수행한다.

${COMMON(t.id)}

[끝낼 때]
브리프의 자체 점검(8장 (5))을 돌리고 결과 표, 미러 서명 대조표(경로 | 길이 | 줄바꿈 수 | crc32 | 일치. QAOwners는 일치 여부만), 'T10 이월' 목록, 임시 인스턴스 정리 확인을 보고한다. 승인 기준 하나하나에 대해 어떻게 확인했는지 selfCheck에 적는다.`

const verifyPrompt = (t, report, round) => `${CTX}

역할: PM 검수(독립, ${round + 1}회차). 웨이브 1 작업 ${t.id}의 작업 에이전트가 끝났다고 보고했다(맨 아래). 보고를 믿지 말고 파일과 Studio에서 직접 확인한다.
확인할 것:
1. A-${t.id} 승인 기준과 JSON acceptance 하나하나(criteria에 번호별로 통과 여부와 근거).
2. 브리프가 정한 Studio 경로·레포 경로가 실제로 있고 내용이 계약(4장 이름·API·속성·태그)과 맞는지.
3. 미러 = Studio: 스크립트마다 길이·줄바꿈 수·crc32를 Studio(execute_luau)와 로컬(python -I)에서 직접 다시 계산해 맞춘다(8장 (3)의 crc32 함수). QAOwners는 값을 출력하지 말고 일치 여부만.
4. 8장 공통 규칙 위반: 남의 경로를 바꿈, 임시 인스턴스를 남김, 커밋함, Play함, 새 스크립트를 multi_edit로 만듦.
5. 보안 정적 규칙(4.10, 8장 (7)의 스캐너 규칙)을 이 작업의 경로에 대해 돌린다.
Studio는 읽기 위주로 쓴다. 점검에 require나 임시 인스턴스가 필요하면 ServerStorage.__SelfCheck_V${t.id}에만 만들고 끝나면 지운다. 다른 작업의 경로와 임시 인스턴스는 건드리지 않는다. 같은 웨이브의 다른 작업이 아직 진행 중일 수 있다. 남의 모듈이 없어서 정당하게 'T10 이월'로 넘긴 항목은 실패로 치지 않되, 이월 사유가 맞는지는 본다.
판정: blocker나 major가 하나라도 있으면 pass = false. problems에는 작업 에이전트가 바로 고칠 수 있게 정확한 위치와 고칠 내용을 적는다. 파일과 Studio는 고치지 않는다.

작업 보고(JSON):
${JSON.stringify(report)}`

const fixPrompt = (t, report, verdict, round) => `${CTX}

당신은 SimpleMinerTycoon ${ROLE[t.dept] || t.dept}의 작업 에이전트다. 웨이브 1 작업 ${t.id}를 PM 검수 결과에 따라 고친다(${round}회차).

${COMMON(t.id)}

[고칠 것]
아래 PM 검수의 problems를 내 경로 안에서 모두 고친다. 고친 뒤 자체 점검과 미러 서명 대조를 다시 돌리고, 처음과 같은 형식으로 전체 결과를 보고한다(고친 것만이 아니라 지금 상태 전체). 고칠 수 없거나 계획과 부딪히면 questionsForPM에 적는다.

직전 작업 보고(JSON):
${JSON.stringify(report)}

PM 검수 결과(JSON):
${JSON.stringify(verdict)}`

const results = await pipeline(
  A.tasks,
  (t) => agent(buildPrompt(t), { label: `build:${t.id}`, phase: 'Build', model: 'sonnet', effort: 'max', schema: REPORT }),
  async (rep, t) => {
    if (!rep) return { task: t.id, report: null, verdicts: [], final: 'no-report' }
    let report = rep
    const verdicts = []
    for (let round = 0; round < 3; round++) {
      const v = await agent(verifyPrompt(t, report, round), { label: `verify:${t.id}#${round + 1}`, phase: 'Verify', model: 'opus', effort: 'max', schema: VERDICT })
      verdicts.push(v)
      if (!v || v.pass || round === 2) break
      const fixed = await agent(fixPrompt(t, report, v, round + 1), { label: `fix:${t.id}#${round + 1}`, phase: 'Fix', model: 'sonnet', effort: 'max', schema: REPORT })
      if (fixed) report = fixed
    }
    const last = verdicts[verdicts.length - 1]
    const final = last ? (last.pass ? 'pass' : 'fail') : 'no-verdict'
    log(`${t.id}: ${final} (검수 ${verdicts.length}회)`)
    return { task: t.id, final, report, verdicts }
  },
)

return {
  summary: results.filter(Boolean).map((r) => ({ task: r.task, final: r.final, status: r.report ? r.report.status : null, verifies: r.verdicts.length })),
  results: results.filter(Boolean),
}
