export const meta = {
  name: 'smt-zone1-ideas',
  description: '존 1 아이디어: 5개 관점에서 아이디어 생성, PM·경제·개발보안·법무 심사, PM 종합으로 1주 차 채택안과 첫 15분 타임라인 작성',
  phases: [
    { title: 'Ideate', detail: '핵심 손맛, 첫 15분 페이싱, 월드 탐험, 5인 소셜, 가벼운 수익화' },
    { title: 'Judge', detail: 'PM, 경제, 개발·보안, 법무 심사' },
    { title: 'Synthesize', detail: 'PM 종합과 제안서', model: 'opus' },
  ],
}

const ROOT = 'C:\\Users\\dkswj_j1dfctx\\Desktop\\SimpleMinerTycoon'
const DOC = ROOT + '\\docs\\SimpleMinerTycoon_기획안.md'
const LEVEL = ROOT + '\\departments\\design\\docs\\zone1-level-design.md'
const UI = ROOT + '\\departments\\design\\docs\\ui-ux-spec.md'
const CFGNOTES = ROOT + '\\departments\\dev\\docs\\config-notes.md'
const PLAN = ROOT + '\\docs\\plans\\phase1-plan.md'
const OUT = ROOT + '\\docs\\proposals\\2026-11-09-zone1-ideas.md'
const MAX = { model: 'sonnet', effort: 'max' }
const MED = { model: 'sonnet', effort: 'medium' }
const PM = { model: 'opus', effort: 'max' }

const CTX = `Company context: SimpleMinerTycoon, a Roblox mining tycoon run like a company (CLAUDE.md '회사 운영 방식' is in your context). Source of truth: the CEO's design doc ${DOC} (v0.3) — read at least '핵심 요약', '코어 루프와 첫 15분', '월드·포탈 구조', '곡괭이', '가방과 무게', '근력·스피드와 훈련 기구', '집', '펫', '리텐션 장치', '기술 구조', '개발 로드맵'. Supporting specs (skim the parts you need): Zone 1 level design ${LEVEL}, UI/UX spec ${UI}, config notes ${CFGNOTES}, balance simulator ${ROOT}\\sim\\balance.py.
The CEO's request today: "서버 인원 5인으로 줄이고 존 1 부분에 아이디어를 추가해봐" — servers are now 5 players (was 8), and we must add ideas to Zone 1 '초원 채석장'.
The problem behind it: the week-1 prototype covers only Zone 1 — hold-to-mine (no click spam), the kg bag with weight slowdown, selling at the entrance merchant, pickaxes 1-2 (낡은 곡괭이 → 돌 곡괭이 25 coins), bags 1-3 (천 가방 15, 가죽 가방 80), a tutorial worth about 100 coins, ProfileStore saving. A player buys all of that within about 3-4 minutes, leaving 10+ empty minutes before the '15분 테스트' gate (5 testers play the first 15 minutes and nobody may drop off). In the full design those minutes are filled by the house training machines (minute 5), coin eggs (30 coins) and pets, house Lv2 (400) and the Zone 2 portal (400 coins + total Lv 10 at minute 15), which are scheduled for weeks 2-3.
Constraints: hold-to-mine stays; the server decides everything (no client trust); mobile first (80% of players); teen audience; art is low-poly + cartoon mix built from basic parts; Roblox policy (no rewards for likes, paid random items rules, no ads in the launch build); the doc's pacing targets must hold (first portal around 15 minutes, first rebirth about 3.4 h, zone 8 about 22 h) unless you explicitly budget a change; the economy must not inflate. Prefer ideas that reuse planned systems or the zone kit, and say honestly whether each fits the week-1 build. Write in Korean.`

const LENSES = [
  { key: 'C', label: 'core-loop', opts: MAX, lens: 'core-loop feel and depth inside hold-to-mine: what makes each swing, break and full bag satisfying and gives small decisions (ore events like rich veins, geodes, combo or streak rewards for continuous mining, one-hit moments, bag-content choices), without adding click spam.' },
  { key: 'P', label: 'pacing', opts: MAX, lens: 'pacing and onboarding for minutes 0-15: a goal always on screen; which planned systems (training machine, coin egg + first pet, house, portal-2 tease) could be pulled into week 1 in a simplified form; quest chains, a Zone-1 mineral codex, milestones; build a minute-by-minute timeline that leaves no empty stretch.' },
  { key: 'W', label: 'world', opts: MAX, lens: 'world and exploration in the Zone 1 valley (use the level design): secrets, treasure chests, hidden pockets, shortcuts that unlock, mine-cart rides, landmarks, NPC personalities and dialogue, ambient life, environmental storytelling — cheap to build from the zone kit.' },
  { key: 'S', label: 'social-5p', opts: MAX, lens: 'social play for 5-player servers: cooperative server events (e.g. a giant boulder everyone mines together with shared rewards), helping newcomers, cheers/emotes, session milestones, light friendly competition, friend-join features that respect Roblox policy.' },
  { key: 'M', label: 'light-monetization', opts: MED, lens: 'ethical early retention and light monetization touchpoints that fit the doc (5-Robux first purchases, cosmetic-only items, attendance and playtime rewards, codes) — only what makes the first session better, never pay-to-win; respect the legal team rules (no like rewards, no ads at launch, paid random item disclosure).' },
]
const IDEATE = (l) => `${CTX}

Role: 기획 아이디어 담당, lens ${l.key} = ${l.lens}
Propose 5-8 distinct ideas for Zone 1 through this lens. Give each a unique id ${l.key}1, ${l.key}2, ... and fill every field concretely: what the player sees and does, which minutes of the first 15 it fills, the economy impact in coins and minutes (and how you keep the pacing targets), implementation (systems, scripts, parts; effort S/M/L; fits week 1 or not), art needs from the zone kit, security risks with the mitigation, legal/policy flags, dependencies on planned systems. Do not change Studio or any file; return the ideas per the schema.`

const IDEAS_SCHEMA = { type: 'object', properties: { ideas: { type: 'array', items: { type: 'object', properties: {
  id: { type: 'string' }, title: { type: 'string' }, oneLiner: { type: 'string' }, experience: { type: 'string' }, minutes: { type: 'string' },
  economy: { type: 'string' }, implementation: { type: 'string' }, effort: { type: 'string', enum: ['S', 'M', 'L'] }, week1Feasible: { type: 'boolean' },
  art: { type: 'string' }, security: { type: 'string' }, legal: { type: 'string' }, dependsOn: { type: 'string' } },
  required: ['id', 'title', 'oneLiner', 'experience', 'minutes', 'economy', 'implementation', 'effort', 'week1Feasible', 'art', 'security', 'legal', 'dependsOn'] } } }, required: ['ideas'] }

const JUDGES = [
  { key: 'pm', label: 'judge:pm-director', opts: PM, role: 'PM / game director: fun and clarity for a teen on a phone, fit with the design doc vision and the low-poly + cartoon art, impact on passing the 15-minute gate, overlap between ideas.' },
  { key: 'econ', label: 'judge:economy', opts: MAX, role: '재무 / economy designer: coin and time impact against the doc pacing targets (first portal ~15 min, first rebirth ~3.4 h, zone 8 ~22 h); compute the budget and check with sim/balance.py logic where useful; flag inflation or broken progression.' },
  { key: 'devsec', label: 'judge:dev-security', opts: MAX, role: '개발 + 정보보안: week-1 implementation effort and risk within the planned server-authoritative architecture, Studio part budget on mobile, and exploit vectors (bots, remote abuse, dupes, AFK farming) with whether the mitigation is cheap.' },
  { key: 'legal', label: 'judge:legal', opts: MED, role: '법무: Roblox policy (rewards for likes or favourites, paid random items, ads to under-13s, social features and chat, friend invites) and anything risky for a teen audience.' },
]
const JUDGE = (j, ideas) => `${CTX}

Role: judge — ${j.role}
Score every idea below from your lens only: score 1-5, verdict 'adopt' (week 1), 'later' (good but not week 1) or 'reject', plus a one-to-three sentence note with the concrete reason or required change. Then give an overall comment (what the best package looks like from your lens). Do not change any file.
IDEAS:
${JSON.stringify(ideas, null, 1)}`
const JUDGE_SCHEMA = { type: 'object', properties: { scores: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, score: { type: 'integer' }, verdict: { type: 'string', enum: ['adopt', 'later', 'reject'] }, note: { type: 'string' } }, required: ['id', 'score', 'verdict', 'note'] } }, overall: { type: 'string' } }, required: ['scores', 'overall'] }

const SYNTH = (ideas, judgments) => `${CTX}

Role: PM (총괄). Build the Zone 1 idea package for the CEO from the ideas and the four judges' verdicts below. If ${PLAN} exists, read it so the package fits the week-1 build plan.
Decide: (1) the week-1 package that fills the first 15 minutes with no empty stretch and passes the gate — merge overlapping ideas, keep the build small; (2) what comes in weeks 2-3; (3) what is rejected and why. For the week-1 package give exact numbers (prices, rewards, timers, counts, coordinates or areas in the Zone 1 level design), a minute-by-minute timeline of the first 15 minutes for a typical new player, the economy budget showing the doc pacing targets still hold, the changes it needs in the level design, UI spec and architecture, and the security mitigations. Also re-check Zone 1 ore-node supply for 5-player servers (the level design assumed 8) and recommend the node count.
Write the proposal in Korean to ${OUT} (create folders), with a section '기획안에 넣을 문구' that is ready to paste into the design doc under the Zone 1 / first-15-minutes part. Return per the schema.
IDEAS:
${JSON.stringify(ideas, null, 1)}
JUDGMENTS:
${JSON.stringify(judgments, null, 1)}`
const SYNTH_SCHEMA = { type: 'object', properties: { file: { type: 'string' }, week1: { type: 'array', items: { type: 'string' } }, later: { type: 'array', items: { type: 'string' } }, rejected: { type: 'array', items: { type: 'string' } }, timeline: { type: 'string' }, nodeRecommendation: { type: 'string' }, summary: { type: 'string' }, ceoQuestions: { type: 'array', items: { type: 'string' } } }, required: ['file', 'week1', 'later', 'rejected', 'timeline', 'nodeRecommendation', 'summary', 'ceoQuestions'] }

phase('Ideate')
const batches = await parallel(LENSES.map(l => () => agent(IDEATE(l), { label: 'ideas:' + l.label, phase: 'Ideate', schema: IDEAS_SCHEMA, ...l.opts })))
const ideas = batches.filter(Boolean).flatMap(b => b.ideas)
log(`아이디어 ${ideas.length}개 (관점 ${batches.filter(Boolean).length}/${LENSES.length})`)
if (!ideas.length) return { error: 'no ideas' }

phase('Judge')
const judged = await parallel(JUDGES.map(j => () => agent(JUDGE(j, ideas), { label: j.label, phase: 'Judge', schema: JUDGE_SCHEMA, ...j.opts }).then(r => (r ? { judge: j.key, ...r } : null))))
const judgments = judged.filter(Boolean)
log(`심사 ${judgments.length}/${JUDGES.length}명 완료`)

phase('Synthesize')
const synth = await agent(SYNTH(ideas, judgments), { label: 'pm:zone1-package', phase: 'Synthesize', schema: SYNTH_SCHEMA, ...PM })
return { ideaCount: ideas.length, ideas: ideas.map(i => ({ id: i.id, title: i.title, effort: i.effort, week1Feasible: i.week1Feasible })), judgments: judgments.map(j => ({ judge: j.judge, overall: j.overall })), synth }