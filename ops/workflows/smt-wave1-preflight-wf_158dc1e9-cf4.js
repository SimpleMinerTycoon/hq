export const meta = {
  name: 'smt-wave1-preflight',
  description: '웨이브 1 사전 점검: 최종 검수 수정분 검토(계약·규칙 / 나머지) + 웨이브 1 브리프 모의 실행(개발·디자인·보안) → PM 확인·수정',
  phases: [
    { title: 'Check', detail: '읽기 전용 점검 5개' },
    { title: 'Fix', detail: 'PM이 확인된 문제만 계획·작업 JSON에서 고침' },
  ],
}

const A = args
const R = A.root
const PLAN = R + '/docs/plans/phase1-plan.md'
const TASKS = R + '/docs/plans/phase1-tasks.json'

const CTX = `Company context: SimpleMinerTycoon is a Roblox mining-tycoon game run like a company (CLAUDE.md is in your context; the CEO speaks Korean). Source of truth for numbers and rules: ${R}/docs/SimpleMinerTycoon_기획안.md (v0.3). Company decisions: ${R}/docs/GAME_DESIGN.md.
The binding week-1 implementation plan is ${PLAN} (about 337 KB with very long lines). NEVER read it whole: grep the headings ('^## ', '^### ') and the ids you need, then read only those line ranges. Appendix A holds per-task briefs (A-T01 ...) and wins over the task list ${TASKS} when they differ. The final-check report is ${R}/docs/plans/phase1-final-check.md and its list of fixes is plan section 14.3 (FC-01 ~ FC-52).
What just happened: the final check (git ${A.base} -> ${A.head} in ${R}) rewrote large parts of the plan and task JSON (+381/-253 lines). Earlier revisions of this plan each introduced new contradictions, so this preflight checks the new text before wave 1 (tasks T01~T07, run in parallel by separate agents) starts building in Roblox Studio.
CEO decisions so far: approved as recommended = ${A.approved.join(', ')}. Still pending (assume the PM recommendation for now, and say which tasks would change if the CEO picks otherwise) = ${A.pending.join(', ')}.
Hard rules for you: do NOT modify any file in ${R} or its department repos, do NOT run git commands that change state, do NOT touch Notion. Put any scratch files only in your own scratchpad folder. In Roblox Studio you may use ONLY read-only tools (list_roblox_studios, get_studio_state, search_game_tree, inspect_instance, script_read, script_search); use only the studio whose name contains 'placeId: 95514498463321'; never call execute_luau, multi_edit, start_stop_play or any generate/insert tool. If you need a live probe, list it in your findings as a question for the PM.
Write every text field in Korean, plain words. Quote evidence with file and line numbers. Report only real problems; say so plainly if an area is clean.`

const SEV = `Severity: blocker = an agent that follows the documents literally in wave 1 would build the wrong thing, overwrite another task's work, or cannot proceed; major = contradictory or wrong for a later wave, or a wave-1 acceptance check that cannot be verified as written; minor = wording or small gaps.`

const FINDINGS = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['blocker', 'major', 'minor'] },
          task: { type: 'string', description: 'task id such as T03, or 공통' },
          where: { type: 'string' },
          problem: { type: 'string' },
          evidence: { type: 'string' },
          fix: { type: 'string', description: 'concrete fix: exact text to change, where' },
          needsCeo: { type: 'boolean' },
        },
        required: ['severity', 'task', 'where', 'problem', 'evidence', 'fix', 'needsCeo'],
      },
    },
  },
  required: ['summary', 'findings'],
}

const DIFF_HOWTO = `How to read the change: run git -C "${R}" diff --stat ${A.base} ${A.head}, then write the plan diff to a file in your scratchpad (git -C "${R}" diff -U0 ${A.base} ${A.head} -- docs/plans/phase1-plan.md > <scratch>/plan.diff, same for docs/plans/phase1-tasks.json) and read it in parts. Lines are long; a changed line shows the whole paragraph or table row.`

const CHECKS = [
  {
    key: 'diff-core', label: 'pm-check:diff-core', model: 'opus', effort: 'max',
    prompt: `${CTX}

Role: PM auditor. Scope: the final-check changes to plan sections 0, 1, 2, 3, 4 (all subsections: remotes, module APIs, ProfileStore template, Config/SecurityConfig, QA bridge, rules), 5, 7 and 8 (common rules (0)~(8), the task table and 8.1 schedule), the FC rows in 14.3 that touch these sections, and the JSON entries for T01~T07.
${DIFF_HOWTO}
For every changed hunk in scope: (1) compare it with the unchanged text elsewhere in the plan, appendix A and the JSON (names, paths, numbers, which task owns what, order of steps, tool usage) and report contradictions the edit created or left behind; (2) for each FC row in scope, confirm the fix is present everywhere its 'where' column says (body, appendix A, JSON) and report partial application. Pay special attention to: the wave-1 parallel rule and shared-folder skeleton (section 3 rule 7, section 7), stub checks and 'T10 이월', ServerStorage.__Stage_<ID> staging, ProfileStore SetConstant('AUTO_SAVE_PERIOD') exception vs any remaining 'SetConstant 금지' text, the 8-chunk input with length/crc32 table, DEV_STORE_ALLOWED, QA bridge args.target vs userId, BootCheck SKIP rule, Names.Package, NetClient buffering, the static scanner replacing script_grep, mirror verification (crc32, line endings), and section 8 common (0) (plan rules over CLAUDE.md).
${SEV}`,
  },
  {
    key: 'diff-rest', label: 'pm-check:diff-rest', model: 'opus', effort: 'max',
    prompt: `${CTX}

Role: PM auditor. Scope: the final-check changes to plan sections 6, 9, 10, 11, 12, 13, 14 and appendix A for every task except T01~T07 (T08~T21, T18M, T20F, T20R, Z tasks), the FC rows in 14.3 that touch these, and the JSON entries for those tasks.
${DIFF_HOWTO}
For every changed hunk in scope, report contradictions with unchanged text (plan body, appendix A, JSON) and FC rows that were only partly applied. Also run a full mechanical comparison of the task JSON against appendix A and the section 8 task table for all 36 tasks (id, title, wave, dependsOn and the conditional dependency fields, studioPaths, repoPaths, acceptance criteria, approval keys); write a small Python script in your scratchpad for this (run Python with -I and reconfigure stdout to UTF-8) and report every mismatch that is more than wording.
${SEV} For tasks in later waves, 'blocker' means the task cannot be done as written when its wave comes.`,
  },
  {
    key: 'dev-dryrun', label: 'dev:wave1-dryrun', model: 'sonnet', effort: 'max',
    prompt: `${CTX}

Role: development team build agent. In wave 1 you will run T01, T02, T03 and T04 (in parallel with the design tasks T05·T06 and the security task T07, each in its own agent, all writing into the same Roblox Studio place). Do a dry run now without changing anything: for each of T01~T04 read A-T0x, the JSON entry, section 8 common rules (0)~(8), section 3 rules, every contract the brief cites (section 4 subsections), and the department files it uses (${R}/departments/dev: src/ReplicatedStorage/Shared/Config.luau, src/ServerScriptService/Server/Core/SecurityConfig.luau, vendor/ProfileStore, docs/config-notes.md). Then walk through the work step by step as if executing it with the Studio MCP tools (execute_luau with Instance.new + Source + Parent last, multi_edit, script_read, the plan's own scanner for static checks) and the local tools (Write/Read, python -I).
At each step ask: do I know exactly what to create (Studio path, class, name, attributes, source), in what order; what to do when another wave-1 task's module does not exist yet (stub check / 'T10 이월' / staging); how to prove each acceptance criterion with the available tools; how to mirror into departments/dev/src and prove the mirror equals Studio (length, line count, crc32); whether the ProfileStore 64 KB source can be inserted in 8 chunks and verified exactly as described; whether any instruction contradicts another task's brief or ownership.
Report every place where you would have to guess, where two instructions conflict, or where a tool cannot do what the brief says.
${SEV}`,
  },
  {
    key: 'design-dryrun', label: 'design:wave1-dryrun', model: 'sonnet', effort: 'max',
    prompt: `${CTX}

Role: design team build agent. In wave 1 you will run T05 (zone 1 map base kit, ZoneData, level-design doc cleanup) and T06 (UI tree and UI spec cleanup), in parallel with dev tasks T01~T04 and security task T07 in the same Studio place. Do a dry run without changing anything: read A-T05 and A-T06, their JSON entries, section 8 common rules (0)~(8), section 3 rules (CanQuery contract, Anchored, no volumes or markers in Workspace, ArtReference read-only, no free models), sections 2, 4.7 and 6 as cited, and the department material: ${R}/departments/design/docs/zone1-level-design.md, ${R}/departments/design/docs/ui-ux-spec.md, ${R}/departments/design/build/ (existing build scripts and tools/zone1_layout_check.py). Check the current Studio tree read-only (Workspace, ServerStorage, StarterGui, ReplicatedStorage) to see what already exists.
Walk through each task step by step as if executing it with execute_luau and the build-script mirror in departments/design/build. At each step ask: do I know exactly what to build (names, positions or layout source, part counts within budget, tags/attributes, ownership of each folder), what the T05 switches are given the CEO answers (Q6 approved: 192 nodes; Q11 approved: construction fence visible; Q17 approved: HUD shop + kiosk button), how to prove every acceptance criterion (including the level-design and UI-spec 'Grep 잔존 0' checklists), and whether anything collides with the dev tasks' folders or with T07.
Report every place where you would have to guess, where instructions conflict, or where a tool cannot do what the brief says.
${SEV}`,
  },
  {
    key: 'sec-dryrun', label: 'security:wave1-dryrun', model: 'sonnet', effort: 'max',
    prompt: `${CTX}

Role: information security team agent. In wave 1 you will run T07 (bring the security baseline, threat model and red-team plan in line with the plan; create RT-103~108 and rt57-patterns.md with the Luau static-scan patterns; review ProfileStore use) in ${R}/departments/security, in parallel with the dev and design tasks. Do a dry run without changing anything: read A-T07 and its JSON entry, section 5, 4.1, 4.9, 4.10, 10, the FC rows about RT-57 and the scanner, and the security documents (baseline, threat model, red-team plan, reviews/2026-11-09-phase1-plan-review.md with its 재검토 section and NR-01~03).
Then also review the wave-1 dev briefs from the security side: A-T02 (SecurityConfig, RemoteGuard, MovementGuard pieces), A-T03 (ProfileStore, data template, DEV_STORE_ALLOWED), A-T04 (server skeleton, QA bridge args.target, TestLog, BootCheck) — would an attacker-facing gap remain if they are built exactly as written, and do they match what T07 will write into the baseline?
Report every place where you would have to guess, where the plan and the security documents disagree in a way T07's checklist does not cover, or where a security requirement is missing from a wave-1 brief.
${SEV}`,
  },
]

phase('Check')
const results = await parallel(CHECKS.map(c => () =>
  agent(c.prompt, { label: c.label, phase: 'Check', model: c.model, effort: c.effort, schema: FINDINGS })
    .then(r => r ? { key: c.key, label: c.label, ...r } : null)))
const got = results.filter(Boolean)
const missing = CHECKS.filter(c => !got.find(g => g.key === c.key)).map(c => c.label)
if (missing.length) log('결과 없음: ' + missing.join(', '))
for (const g of got) {
  const n = { blocker: 0, major: 0, minor: 0 }
  g.findings.forEach(f => { n[f.severity] = (n[f.severity] || 0) + 1 })
  log(`${g.label}: blocker ${n.blocker}, major ${n.major}, minor ${n.minor}`)
}

const FIX = {
  type: 'object',
  properties: {
    readyForWave1: { type: 'boolean' },
    summary: { type: 'string' },
    fixed: { type: 'array', items: { type: 'string' } },
    rejected: { type: 'array', items: { type: 'string' } },
    deferred: { type: 'array', items: { type: 'object', properties: { fix: { type: 'string' }, owner: { type: 'string' }, when: { type: 'string' } }, required: ['fix', 'owner', 'when'] } },
    needsCeo: { type: 'array', items: { type: 'string' } },
    probes: { type: 'array', items: { type: 'string' }, description: 'live Studio probes the PM should run before wave 1' },
    wave1PromptNotes: { type: 'array', items: { type: 'object', properties: { task: { type: 'string' }, note: { type: 'string' } }, required: ['task', 'note'] } },
    studioSkeleton: { type: 'string', description: 'exact list of shared folders the PM creates before wave 1 (full path, class), per section 3 rule 7 and section 7' },
  },
  required: ['readyForWave1', 'summary', 'fixed', 'rejected', 'deferred', 'needsCeo', 'probes', 'wave1PromptNotes', 'studioSkeleton'],
}

phase('Fix')
const synth = await agent(`${CTX.replace('Hard rules for you: do NOT modify any file in ' + R + ' or its department repos', 'Hard rules for you: modify ONLY ' + PLAN + ' and ' + TASKS + ' (and nothing in the department repos)')}

Role: PM (final integration of the wave-1 preflight). Below are the findings of five read-only checks. Treat every finding as a claim: confirm it by reading the files yourself before acting, and reject it if it is wrong or already handled (say why).
Fix every confirmed problem in the plan and the task JSON with the Edit tool (never rewrite a whole file with Write). Keep appendix A and the JSON consistent (same acceptance text, ids, paths, dependencies) and keep the JSON valid (check with python -I and json.load after editing). Do not change any CEO default or approval status, do not add or remove tasks or waves, do not edit department documents (put department-doc work into the owning task's brief instead), and do not edit HANDOFF, GAME_DESIGN or CLAUDE.md (the PM does those). If a fix needs a player-visible decision nobody has made, do not decide it: list it in needsCeo with a recommended default.
Add a new subsection at the end of section 14 titled '### 14.4 웨이브 1 사전 점검 (${A.date})' with one table row per confirmed problem (PF-01, PF-02 …: 출처, 문제, 고친 곳) and a line for the rejected ones.
Also return: readyForWave1 (true only if no confirmed blocker remains); probes (live read-only Studio checks the PM should run before wave 1, if any); wave1PromptNotes (per task T01~T07: anything the PM must put into that task's prompt, including the T05 switch values implied by the CEO answers and the pending defaults); studioSkeleton (the exact shared folders, with full paths and classes, that the PM creates in one non-yielding execute_luau call before wave 1, taken from section 3 rule 7 and section 7).

Findings (JSON):
${JSON.stringify(got.map(g => ({ check: g.label, summary: g.summary, findings: g.findings })), null, 1)}`,
  { label: 'pm:preflight-fix', phase: 'Fix', model: 'opus', effort: 'max', schema: FIX })

return { checks: got.map(g => ({ check: g.label, summary: g.summary, counts: g.findings.reduce((m, f) => (m[f.severity] = (m[f.severity] || 0) + 1, m), {}) })), missing, synth }
