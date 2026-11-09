export const meta = {
  name: 'smt-phase1-final-check',
  description: '1주 차 계획 최종 검수: 검토 반영 확인, 문서 간 일관성, 기획안 대비 차이, 웨이브 1 착수 준비(개발·디자인), 노션 점검 → PM 종합·수정·CEO 결정표',
  phases: [
    { title: 'Verify', detail: '감사 7개 병렬: 검토 반영(중대·사소), 문서 일관성, 기획안 대비 차이, 웨이브 1 준비(개발·디자인), 노션 점검' },
    { title: 'Synthesize', detail: 'PM이 지적을 파일로 다시 확인하고 PM 문서만 고친 뒤 최종 검수 보고와 CEO 결정표를 쓴다' },
    { title: 'Notion', detail: '노션 CEO 승인 요청 페이지 바로잡기(고칠 것이 있을 때만)' },
  ],
}

const ROOT = 'C:\\Users\\dkswj_j1dfctx\\Desktop\\SimpleMinerTycoon'
const SCR = 'C:\\Users\\DKSWJ_~1\\AppData\\Local\\Temp\\claude\\6f80b02d5f768d0a\\cf993e27-f72d-4a60-9045-d8c348e96f9b\\scratchpad'
const F = {
  doc: ROOT + '\\docs\\SimpleMinerTycoon_기획안.md',
  gd: ROOT + '\\docs\\GAME_DESIGN.md',
  plan: ROOT + '\\docs\\plans\\phase1-plan.md',
  tasks: ROOT + '\\docs\\plans\\phase1-tasks.json',
  zone1: ROOT + '\\docs\\proposals\\2026-11-09-zone1-ideas.md',
  first15: ROOT + '\\sim\\first15.py',
  config: ROOT + '\\departments\\dev\\src\\ReplicatedStorage\\Shared\\Config.luau',
  secConfig: ROOT + '\\departments\\dev\\src\\ServerScriptService\\Server\\Core\\SecurityConfig.luau',
  configNotes: ROOT + '\\departments\\dev\\docs\\config-notes.md',
  psSource: ROOT + '\\departments\\dev\\vendor\\ProfileStore\\SOURCE.md',
  psLua: ROOT + '\\departments\\dev\\vendor\\ProfileStore\\ProfileStore.luau',
  level: ROOT + '\\departments\\design\\docs\\zone1-level-design.md',
  ui: ROOT + '\\departments\\design\\docs\\ui-ux-spec.md',
  designBuild: ROOT + '\\departments\\design\\build',
  baseline: ROOT + '\\departments\\security\\requirements\\security-baseline.md',
  redteam: ROOT + '\\departments\\security\\redteam\\phase1-redteam-plan.md',
  planReview: ROOT + '\\departments\\security\\reviews\\2026-11-09-phase1-plan-review.md',
  inputs: SCR + '\\finalize-review-inputs.json',
  report: ROOT + '\\docs\\plans\\phase1-final-check.md',
}
const NOTION = {
  ceoBrief: 'https://app.notion.com/p/413c7ff542c481179301d4ed00441530',
  secReport: 'https://app.notion.com/p/413c7ff542c481729125cc71685b9e8c',
  decisionLog: 'https://app.notion.com/p/412c7ff542c481a69a73edb87216a01d',
  taskBoard: 'https://app.notion.com/p/6f27ec11b8924c198ef40c58c9d5f9ad',
}
const PM = { model: 'opus', effort: 'max' }
const MAX = { model: 'sonnet', effort: 'max' }
const MED = { model: 'sonnet', effort: 'medium' }

const CTX = `Company context: SimpleMinerTycoon is a Roblox mining-tycoon game run like a company (CLAUDE.md is in your context; the CEO speaks Korean). The CEO's design doc ${F.doc} (v0.3, about 40 KB) is the source of truth for numbers and rules; company decisions are logged in ${F.gd}.
State: the week-1 design phase has just finished. The binding week-1 build plan ${F.plan} (about 270 KB — never read it in one call: Grep for '^## ' and '^### ' headings first, then Read by offset/limit, and Grep for names and numbers) and its task list ${F.tasks} (36 tasks, 10 waves; 부록 A of the plan holds the detailed briefs and wins over the JSON) were written, independently reviewed (34 issues), security-reviewed (16 issues; verdict 조건부 통과, then 통과 on re-check with 3 minor items left) and revised by the PM. The Zone 1 idea package (PM recommendation, awaiting CEO approval) is ${F.zone1}. Everything the previous workflow returned (all review issues, the revise summary, the CEO question lists, open questions, Notion results) is in ${F.inputs} (JSON, UTF-8). All repos are committed; nothing is built in Studio yet. The build workflow starts right after the CEO approves: fresh agents will each take one task id and build it in the single shared Roblox Studio through the Studio MCP tools.
You are one auditor in the PM's final check before that. Unless your task says otherwise: do not edit any file, do not use the Roblox Studio tools, do not commit. Any text you return goes to the PM and then, summarized, to the CEO: write it in Korean, plain words, short sentences. Quote evidence as file plus section or line number with a few words.`

const OWNERS = ['PM 문서', '작업 브리프', '부서 문서', 'CEO 결정', '노션', '없음']
const RESOLUTION_SCHEMA = { type: 'object', properties: {
  items: { type: 'array', items: { type: 'object', properties: {
    ref: { type: 'string' },
    status: { type: 'string', enum: ['resolved', 'partial', 'open'] },
    evidence: { type: 'string' },
    remainingFix: { type: 'string' },
    owner: { type: 'string', enum: OWNERS },
  }, required: ['ref', 'status', 'evidence', 'remainingFix', 'owner'] } },
  newProblems: { type: 'array', items: { type: 'object', properties: {
    severity: { type: 'string', enum: ['blocker', 'major', 'minor'] },
    problem: { type: 'string' }, where: { type: 'string' }, fix: { type: 'string' },
    owner: { type: 'string', enum: OWNERS },
  }, required: ['severity', 'problem', 'where', 'fix', 'owner'] } },
  summary: { type: 'string' },
}, required: ['items', 'newProblems', 'summary'] }
const FINDINGS_SCHEMA = { type: 'object', properties: {
  findings: { type: 'array', items: { type: 'object', properties: {
    severity: { type: 'string', enum: ['blocker', 'major', 'minor'] },
    kind: { type: 'string' },
    problem: { type: 'string' },
    evidence: { type: 'string' },
    fix: { type: 'string' },
    owner: { type: 'string', enum: OWNERS },
    blocksWave: { type: 'string' },
  }, required: ['severity', 'kind', 'problem', 'evidence', 'fix', 'owner', 'blocksWave'] } },
  ceoQuestionsToAdd: { type: 'array', items: { type: 'string' } },
  summary: { type: 'string' },
}, required: ['findings', 'ceoQuestionsToAdd', 'summary'] }
const SYNTH_SCHEMA = { type: 'object', properties: {
  readiness: { type: 'string', enum: ['착수 가능', '조건부 착수 가능', '착수 불가'] },
  readinessReason: { type: 'string' },
  appliedFixes: { type: 'array', items: { type: 'string' } },
  deferredFixes: { type: 'array', items: { type: 'object', properties: { fix: { type: 'string' }, owner: { type: 'string' }, when: { type: 'string' } }, required: ['fix', 'owner', 'when'] } },
  rejectedFindings: { type: 'array', items: { type: 'string' } },
  ceoDecisions: { type: 'array', items: { type: 'object', properties: {
    id: { type: 'string' },
    when: { type: 'string', enum: ['빌드 시작 전', '웨이브 3 전', '15분 테스트 전', '나중'] },
    question: { type: 'string' }, recommendation: { type: 'string' }, ifOtherwise: { type: 'string' },
  }, required: ['id', 'when', 'question', 'recommendation', 'ifOtherwise'] } },
  ceoTodos: { type: 'array', items: { type: 'string' } },
  notionFixes: { type: 'array', items: { type: 'string' } },
  report: { type: 'string' },
  summary: { type: 'string' },
}, required: ['readiness', 'readinessReason', 'appliedFixes', 'deferredFixes', 'rejectedFindings', 'ceoDecisions', 'ceoTodos', 'notionFixes', 'report', 'summary'] }
const NOTE_SCHEMA = { type: 'object', properties: { changes: { type: 'array', items: { type: 'string' } }, urls: { type: 'array', items: { type: 'string' } } }, required: ['changes', 'urls'] }

const P_SERIOUS = `${CTX}

Task — audit the resolution of the SERIOUS independent-review issues (role: PM office auditor, independent of the PM who revised the plan).
1. Read ${F.inputs}. 'pmReviewIssues' is an array of 34 issues {severity, issue, fix}. Number them PM-01 … PM-34 in array order (the first element is PM-01; another auditor uses the same numbers). Your scope: the 17 whose severity is 'blocker' or 'major'.
2. The PM's own account of the changes is 'planReviseSummary' in that file and section 14 of the plan (14.1 반영 위치, 14.2 제안과 다르게 반영한 것). Do not trust it — verify every claim in the actual text: sections 3–4, 6, 7, 8 and 8.1, 9 (checklists and 9.4 test operation), 12 (CEO questions and 승인 상태 표), the 부록 A briefs, and the matching entries of ${F.tasks} (brief, acceptance, dependsOn, dependsOnIfApproved, approval, runIf). Run python -I -X utf8 ${F.first15} (see its options) when an issue is about the first-15-minutes model.
3. Judge each: 'resolved' only if the fix is concrete enough for an implementing agent (names, contract, acceptance check) and consistent everywhere it appears (plan sections, 부록 A, JSON); 'partial' if only mentioned, inconsistent between places, or without an acceptance check; 'open' if not addressed. Where the plan chose a different fix (14.2), judge whether that fix really removes the problem.
4. Also list new problems the revision itself introduced (a new rule contradicting another section, dependencies or waves that no longer fit, a schedule in 8.1 that no longer adds up, a CEO question whose default contradicts the plan body).
Return per the schema: ref = 'PM-NN blocker' or 'PM-NN major'; owner = who must fix what remains ('없음' when resolved).`

const P_MINOR = `${CTX}

Task — audit the resolution of the MINOR independent-review issues and of the 3 items left open by the security re-check (role: PM office auditor).
1. Read ${F.inputs}. 'pmReviewIssues' has 34 issues; number them PM-01 … PM-34 in array order (the first element is PM-01) and take the 17 with severity 'minor'. Also take 'securityRecheck.issues' (3 minor items; ref them SEC-R1, SEC-R2, SEC-R3 in array order).
2. For each, find the actual text in the plan (Grep first) and in ${F.tasks}, and judge resolved / partial / open. Do not trust the plan's section 14 claims — verify them. For the SEC-R items: 'resolved' only if the plan body or the task's brief and acceptance already contain the fix; otherwise put in remainingFix exactly which task id, which brief sentence and which acceptance line to add, in Korean, ready to paste.
3. Also list any new problem you notice in the parts you read.
Return per the schema: ref = 'PM-NN minor' or 'SEC-Rn'; owner '없음' when resolved.`

const P_CROSSDOC = `${CTX}

Task — cross-document consistency (role: PM office auditor). The plan says its names and contracts bind everyone, but the build agents will also read department docs. Find every real disagreement (not wording) between documents an implementing agent may read, decide which one wins, and give the fix. Work by grepping key names and numbers across files rather than reading everything. Check at least:
- Plan (${F.plan}) vs task list (${F.tasks}): ids, titles, waves, dependsOn, studioPaths and repoPaths, approval keys, acceptance; the 8장 table vs the JSON; 부록 A vs the JSON briefs (부록 A wins, but flag contradictions that would mislead an agent).
- Plan vs Zone 1 proposal (${F.zone1}): ladder steps (13 in the proposal vs 14 in the plan) and rewards, question numbering (proposal Q1–Q9 vs plan Q1–Q20), the week-1 recommendation (proposal: all Z if T18 passes on day 4; plan: Z1–Z5 in week 1, Z6–Z9 in week 2), node counts, timeline numbers, coin totals, feature names and ids, '기획안에 넣을 문구'.
- Plan vs Config: ${F.config}, ${F.secConfig}, ${F.configNotes} (section 8). SecurityConfig path and key names (plan 4.6), Server.maxPlayers 5 and homePlots handling, tutorial and objective tables, node counts, the Config split in plan decision 9 / A-T01 vs the current single file, renamed keys (RandomBox…, groupJoin…).
- Plan vs security docs: ${F.baseline}, ${F.redteam}, ${F.planReview} (including its '재검토' section). Remote names and count (plan 4.1), rate limits, keepalive 2 s / 5 s, MineStart burst, selling through the Sell remote (plan decision 3) vs any prompt-based selling, RT ids the plan cites, QA bridge rules, DataStore names (SMT_Profiles_*, SMT_TestLog).
- Plan vs design docs: ${F.level}, ${F.ui}. Node counts 192 (entrance 80, E07/E10 reserve), the CanQuery contract, ZoneData in ServerStorage, the MapRoot tag, the ActionButton spec, keepalive, shop placement, StreamingEnabled / StreamingIntegrityMode.
- Plan vs ${F.psSource}: ProfileStore Studio path and commit.
- Leftover '8명' / 8 players, '가챠' / 'Gacha', '좋아요 보상' in any doc that a week-1 task tells an agent to read.
For each finding: severity (blocker = an agent would build the wrong thing in waves 1–3; major = the wrong thing later, or a gate check would fail; minor = confusing only), kind 'inconsistency', evidence (file + line on both sides), which doc wins, the fix, owner ('PM 문서' = plan, tasks JSON, proposal or other hq docs the PM edits now; '작업 브리프' = add to a task brief; '부서 문서' = a department doc that a planned task such as T01, T05, T06 or T07 will update — name that task in the fix), and blocksWave.`

const P_FIDELITY = `${CTX}

Task — fidelity to the CEO's design doc (role: PM office auditor). The CEO must see, and approve, every place where what we are about to build differs from ${F.doc}. Read the design doc fully first. Then read the plan's sections 0, 1, 6, 8.1, 9.3, 9.4, 12 and 13, the task briefs that set gameplay numbers or rules (Grep 부록 A), the Zone 1 proposal (${F.zone1}) and Config (${F.config}) where needed.
List every deviation or addition: numbers (prices, coin rewards, timings, node counts, respawn times, stats, starting values), rules (reset and respawn, node reward, the movement-check interpretation, selling, shop location, tutorial), features added that the doc lacks (Zone 1 package items, the objective ladder, TestLog, anything a player could notice), features the doc puts in week 1 or the first 15 minutes that the plan drops or postpones (for example the tutorial pet), UX (mobile mining button, shop access, streaming pause), schedule vs the doc's roadmap (week-1 prototype → 15-minute test gate → weeks 2–3 launch build), and terminology.
For each, say whether it is covered by a CEO question in plan 12장 (give the Q id), already recorded as a company decision in ${F.gd}, or silent. A silent one that changes what a player sees, earns or does is a finding with owner 'CEO 결정', and you add a ready-to-ask question to ceoQuestionsToAdd (one plain Korean sentence ending with the PM default in parentheses). Also check: nothing hard-codes the house plot count or 8 players; the '기획안에 넣을 문구' text (proposal) and Q12 match the plan's latest numbers (14 steps, rewards, the skipping rule); the 8.1 schedule does not silently move the doc's milestones.
Severity: blocker = building it would contradict the doc without CEO approval in waves 1–3; major = the same for later waves or the 15-minute test; minor = small or wording. kind = 'deviation'.`

const P_DEVREADY = `${CTX}

Task — wave-1 readiness, development (role: 개발팀 lead). Fresh agents will each get one task id from ${F.tasks} and build it in Studio with execute_luau (datamodel_type Edit), multi_edit (creates or edits scripts) and script_read; there is no Rojo; every script is mirrored to departments/dev/src/ under its Studio path. Each agent reads only its JSON entry, its 부록 A brief in ${F.plan} and the plan sections the brief cites.
Check T01, T02, T03, T04, T07 and the smoke test T10 (and whatever they need from T05/T06):
1. Self-contained and unambiguous: exact Studio paths and classes (Script, LocalScript, ModuleScript, RunContext), the 4.4 module APIs to implement, what not to touch, mirror paths, and acceptance checks that really run in Edit mode via execute_luau (T10: in a playtest).
2. Parallel safety: do two wave-1 tasks create or edit the same Studio instance or repo file (shared parents such as ReplicatedStorage.Shared, ServerScriptService.Server, Remotes, StarterPlayerScripts)? Is it stated who creates shared parent folders and how others wait for them? Any top-level require cycle, or a task that needs another wave-1 task's module at edit time?
3. Practical limits: T03 puts ${F.psLua} (about 64 KB) into a ModuleScript — is the method stated, and does it keep the source byte-identical (LF, no BOM) to the vendored file? T01 splits ${F.config} (about 136 KB) into child modules — is the mapping of every top-level table to a child module fully specified, with the aggregate API unchanged? The mirror rule ('Studio Source equals the repo file character for character') vs the dev repo .gitattributes (eol=lf).
4. CEO decisions: which plan 12장 questions does each task depend on, and does the brief carry the plan default so the task can start before the CEO answers?
5. Conflicts with the static rules in ${F.baseline} §14 or the RT-57 pattern list (plan 8장 '모든 작업 공통' item 7).
kind = 'readiness'. blocker = the task cannot start or would build the wrong thing. Give the exact brief fix (Korean, ready to paste) and owner '작업 브리프' or 'PM 문서'.`

const P_DESIGNREADY = `${CTX}

Task — readiness of the design tasks (role: 디자인팀 lead): T05 (Zone 1 map kit), T06 (UI tree, Theme, IconKit, UI spec contract update), T08 (ore templates, pickaxe tools), T09 (landmarks, props, lighting) and the kits Z5b, Z6b, Z8b. Fresh agents will build them in Studio with execute_luau (Edit) build scripts that are also saved under ${F.designBuild} (see the existing style in build/reference and build/tools). The art reference (block-built pickaxes, style samples) lives in Studio ServerStorage.ArtReference and must stay there; Workspace holds only real game objects.
Read each task's JSON entry in ${F.tasks}, its 부록 A brief in ${F.plan}, the plan sections they cite (3, 4.2 tags and attributes, 4.7 asset names, 6.4 node counts, 9 checks) and the design docs ${F.level} and ${F.ui}.
Check: exact Studio paths and names the dev tasks expect (tags, attributes, asset names, ZoneData volumes in ServerStorage, the MapRoot tag, the CanQuery contract, BarrierOnly, spawn markers for the 192 nodes with E07/E10 as untagged reserve); coordinates and sizes given or derivable from the level design after the 5-player recount; part and render budgets (worst case about 2,200, target 2,300) and mobile limits; which Studio settings the plan reserves for the CEO (Q13, Q18) and whether T05 says what to ask; whether the level design and UI spec still hold the old 8-player node counts or other values the plan changed, and whether T05/T06 explicitly update them; whether two design tasks, or a design task and a dev task, write the same Studio instance; acceptance checks runnable via execute_luau.
kind = 'readiness'. Give exact brief fixes (Korean, ready to paste) with owner '작업 브리프', 'PM 문서' or '부서 문서'.`

const P_NOTION = `${CTX}

Task — check the Notion pages the previous workflow wrote (role: PM office assistant, a light task). Load the Notion tools with ToolSearch (you only need fetch and search; do not create or edit anything).
Fetch the CEO approval page ${NOTION.ceoBrief}, the security team report ${NOTION.secReport}, the decision log ${NOTION.decisionLog} (the three 2026-11-09 rows that were added) and the task board ${NOTION.taskBoard} (the rows for F1–F5 and Z1–Z5, and the status changes on 'PM 1주차 기술 계획 확정', 'Config 모듈: 기획안 수치 전체', '위협 모델·보안 기준 작성', '1주차 계획 보안 검토').
Check:
(1) Security — Notion is outside the private GitHub repos. It must not contain exploit procedures, detection thresholds or constants (stud values, seconds, burst or rate numbers, scores), remote names, QA owner or admin ids, DataStore key formats, or anything from the security repo beyond summary level.
(2) Accuracy against the final plan ${F.plan} (Grep and read sections 0, 7, 8.1 and 12): security verdict 통과 after re-check; 36 tasks in 10 waves; the Q1 recommendation (F1–F5 + Z1–Z5 in week 1, Z6–Z9 in week 2); the 14-step ladder; the 15-minute test target 11-18; the CEO question list Q1–Q20 with their defaults.
(3) Board hygiene: duplicate rows, wrong statuses, missing 'CEO 승인 대기' notes.
(4) Readability for the CEO: plain Korean, short.
kind = 'notion-leak', 'notion-accuracy' or 'notion-board'; owner = '노션'; fix = the exact text change (Korean).`

const AUDITS = [
  { key: 'serious', label: 'pm-audit:resolution-serious', opts: PM, schema: RESOLUTION_SCHEMA, prompt: P_SERIOUS },
  { key: 'minor', label: 'pm-audit:resolution-minor', opts: MAX, schema: RESOLUTION_SCHEMA, prompt: P_MINOR },
  { key: 'crossdoc', label: 'pm-audit:cross-doc', opts: PM, schema: FINDINGS_SCHEMA, prompt: P_CROSSDOC },
  { key: 'fidelity', label: 'pm-audit:design-doc-fidelity', opts: PM, schema: FINDINGS_SCHEMA, prompt: P_FIDELITY },
  { key: 'devready', label: 'dev:wave1-readiness', opts: MAX, schema: FINDINGS_SCHEMA, prompt: P_DEVREADY },
  { key: 'designready', label: 'design:wave1-readiness', opts: MAX, schema: FINDINGS_SCHEMA, prompt: P_DESIGNREADY },
  { key: 'notion', label: 'pm-office:notion-check', opts: MED, schema: FINDINGS_SCHEMA, prompt: P_NOTION },
]

phase('Verify')
const raw = await parallel(AUDITS.map(a => () =>
  agent(a.prompt, { label: a.label, phase: 'Verify', schema: a.schema, ...a.opts }).then(r => (r ? { audit: a.key, ...r } : null))))
const reports = raw.filter(Boolean)
const missing = AUDITS.filter((a, i) => !raw[i]).map(a => a.label)
const counts = r => {
  const c = {}
  for (const it of (r.items || [])) c[it.status] = (c[it.status] || 0) + 1
  for (const p of (r.newProblems || [])) c['new-' + p.severity] = (c['new-' + p.severity] || 0) + 1
  for (const f of (r.findings || [])) c[f.severity] = (c[f.severity] || 0) + 1
  return c
}
for (const r of reports) log(`${r.audit}: ${JSON.stringify(counts(r))}`)
if (missing.length) log(`돌아오지 않은 감사: ${missing.join(', ')} (종합에서 '미검사'로 표시)`)

const forSynth = reports.map(r => (r.items
  ? { ...r, items: r.items.map(it => (it.status === 'resolved' ? { ref: it.ref, status: it.status, evidence: it.evidence } : it)) }
  : r))

const P_SYNTH = `${CTX}

Task — final integration before the CEO approves the plan (role: PM 총괄; in this task you may edit PM-owned hq documents).
Auditors checked the revised plan; their reports are at the end (JSON).${missing.length ? ' These audits did not return and are NOT covered: ' + missing.join(', ') + '.' : ''} Auditors can be wrong. Before acting on any finding, confirm it in the files; drop what you cannot confirm and list it in rejectedFindings with one line why.

1. Fix now, in place, every confirmed problem whose owner is 'PM 문서' or '작업 브리프':
   - ${F.plan}: smallest edits, keep section numbers and names; add a subsection '14.3 최종 검수 반영 (2026-11-10)' listing each change in one line. Put the three open security re-check items (SEC-R1–R3) into the right 부록 A briefs and acceptance lines if they are not there yet.
   - ${F.tasks}: keep the same fields and valid JSON; check with: python -I -X utf8 -c "import json;json.load(open(r'${F.tasks}',encoding='utf-8'))". Keep the JSON briefs consistent with 부록 A.
   - ${F.zone1}: add at the very top a short Korean note: this is the PM recommendation as first written; the binding version of the package (14-step ladder, week-1 recommendation Z1–Z5, CEO questions Q1–Q20) is the plan's 6장 and 12장.
   - Do not edit the department repos (departments/dev, departments/design, departments/security). List those fixes in deferredFixes with the task that will do them (T01, T05, T06, T07 …) and make sure that task's brief in the plan and the JSON says so.
2. Build one CEO decision table. Start from plan 12장 Q1–Q20. Add the auditors' confirmed ceoQuestionsToAdd (number them Q21 onward; add them to 12장 and, if they gate tasks, to the 승인 상태 표). Add the earlier open items that 12장 lacks, marked '나중': the house plot count (before the week-2 house work); D1 — 곡괭이 상자 3단계 확정 칸 전설 24.5% in Config vs 24.4% in the design doc; launch date, official game name, whether to open SNS accounts; D-4·D-6 — a ban appeal channel and how to handle a restricted user who pays for a random box (not in week 1). For each: id, when (빌드 시작 전 / 웨이브 3 전 / 15분 테스트 전 / 나중 — use 8.1 and the task dependencies), the question in one plain Korean sentence, the PM recommendation, and what changes if the CEO picks otherwise (one line). If an auditor proved a default wrong, change it in 12장 too and say so. Put what the CEO must do personally (Studio settings Q13; saves, publishes and phone checks Q14; tester recruiting Q20) in ceoTodos as short Korean imperatives with the day.
3. Write ${F.report} in Korean (plain words, short sentences, tables where they help, at most about three screens): 검수 결론 (whether wave 1 can start and on what condition), 감사별 한 줄 요약, 고친 것, 미룬 것 (담당, 시점), 기각한 지적, CEO 결정표 (by when), CEO가 직접 할 일, 노션에서 고칠 것.
4. readiness: '착수 가능' if wave 1 can start as soon as the CEO answers the '빌드 시작 전' questions or accepts the defaults; '조건부 착수 가능' with the conditions; '착수 불가' only if a blocker remains that the PM cannot fix in the documents.
Do not touch Studio, Notion or git. Return per the schema: report = the report file path; notionFixes = exact Korean text changes for the Notion CEO page (accuracy or leak fixes, plus the final decision checklist if it differs from Q1–Q20), empty if none.

Auditor reports:
${JSON.stringify(forSynth, null, 1)}`

phase('Synthesize')
const synth = await agent(P_SYNTH, { label: 'pm:final-integration', phase: 'Synthesize', schema: SYNTH_SCHEMA, ...PM })
if (synth) log(`최종 검수: ${synth.readiness} · 고친 것 ${synth.appliedFixes.length} · 미룬 것 ${synth.deferredFixes.length} · 기각 ${synth.rejectedFindings.length} · CEO 결정 ${synth.ceoDecisions.length}`)

phase('Notion')
let notionFix = null
if (synth && (synth.notionFixes || []).length) {
  const P_NOTION_FIX = `Role: PM office assistant (a light task). Load the Notion tools with ToolSearch and read notion://docs/notion-flavored-markdown-spec with the Notion fetch tool before writing. Fetch each page before editing it and make the smallest edit. Write in Korean, plain words.
Apply these changes to the CEO approval page ${NOTION.ceoBrief} (and to the task board ${NOTION.taskBoard} or the decision log ${NOTION.decisionLog} only where a change says so):
${JSON.stringify(synth.notionFixes, null, 1)}
Then add one line at the top of the CEO page: '최종 검수(2026-11-10): ${synth.readiness} — 자세한 내용은 비공개 GitHub hq 레포 docs/plans/phase1-final-check.md'.
Never add exploit details, detection thresholds or constants, remote names or ids. Return what you changed and the URLs.`
  notionFix = await agent(P_NOTION_FIX, { label: 'pm-office:notion-fix', phase: 'Notion', schema: NOTE_SCHEMA, ...MED })
} else {
  log('노션: 고칠 것 없음')
}

return {
  audits: reports.map(r => ({ audit: r.audit, counts: counts(r), ceoQuestionsToAdd: r.ceoQuestionsToAdd || [], summary: r.summary })),
  missing,
  synth,
  notionFix,
}
