export const meta = {
  name: 'smt-phase1-plan-finalize',
  description: '1주 차 설계 마무리: 정보보안 독립 검토·수정, 존 1 아이디어 완성·심사·종합, Config v0.3 동기화, PM 통합 계획과 독립·보안 게이트 검토, 노션 CEO 승인 요청',
  whenToUse: '중단된 1주 차 킥오프·정보보안·존 1 아이디어 워크플로의 남은 단계를 한 번에 끝낼 때',
  phases: [
    { title: 'Security', detail: '정보보안 독립 검토 → 수정 → 노션 보고서' },
    { title: 'Zone 1', detail: '손맛 관점 아이디어 → 4명 심사 → PM 종합' },
    { title: 'Config', detail: 'Config를 기획안 v0.3에 맞추고 보안 임계값을 서버 전용으로 분리' },
    { title: 'Plan', detail: 'PM 통합 계획 → 독립 검토·보안 게이트 검토 → 수정', model: 'opus' },
    { title: 'Notion', detail: '정보보안 보고서, CEO 승인 요청 페이지, 의사결정 로그, 작업 보드' },
  ],
}

const ROOT = 'C:\\Users\\dkswj_j1dfctx\\Desktop\\SimpleMinerTycoon'
const DEV = ROOT + '\\departments\\dev'
const DESIGN = ROOT + '\\departments\\design'
const SEC = ROOT + '\\departments\\security'
const DOC = ROOT + '\\docs\\SimpleMinerTycoon_기획안.md'
const F = {
  archA: DEV + '\\docs\\architecture-A.md',
  archB: DEV + '\\docs\\architecture-B.md',
  config: DEV + '\\src\\ReplicatedStorage\\Shared\\Config.luau',
  configNotes: DEV + '\\docs\\config-notes.md',
  secConfig: DEV + '\\src\\ServerScriptService\\Server\\Core\\SecurityConfig.luau',
  level: DESIGN + '\\docs\\zone1-level-design.md',
  ui: DESIGN + '\\docs\\ui-ux-spec.md',
  secReadme: SEC + '\\README.md',
  threat: SEC + '\\threat-model\\phase1-threat-model.md',
  baseline: SEC + '\\requirements\\security-baseline.md',
  redteam: SEC + '\\redteam\\phase1-redteam-plan.md',
  cfgReview: SEC + '\\reviews\\2026-11-09-config-review.md',
  secCritique: SEC + '\\reviews\\2026-11-09-threat-model-critique.md',
  planReview: SEC + '\\reviews\\2026-11-09-phase1-plan-review.md',
  ideasPartial: ROOT + '\\docs\\proposals\\2026-11-09-zone1-ideas-partial.json',
  zone1: ROOT + '\\docs\\proposals\\2026-11-09-zone1-ideas.md',
  plan: ROOT + '\\docs\\plans\\phase1-plan.md',
  tasks: ROOT + '\\docs\\plans\\phase1-tasks.json',
  decisions: ROOT + '\\docs\\GAME_DESIGN.md',
}
const MAX = { model: 'sonnet', effort: 'max' }
const MED = { model: 'sonnet', effort: 'medium' }
const PM = { model: 'opus', effort: 'max' }
const NOTION_HQ = 'https://app.notion.com/p/412c7ff542c48196b119ead7c4e48f85'

const CTX = `Company context: SimpleMinerTycoon is a Roblox mining-tycoon game run like a company (CLAUDE.md '회사 운영 방식' is in your context). Source of truth: the CEO's design doc ${DOC}, now v0.3 — read it fully, including its '변경 기록'. Company decision log: ${F.decisions}.
Changes since v0.1 that older documents may not reflect yet:
(a) v0.2 legal wording: paid random items are called '랜덤 상자' (the step-up banner is '스텝업 랜덤 상자'; the doc section is '랜덤 상자(유료 랜덤 아이템)와 수익화'); likes earn no reward (group-join reward only); rewarded video ads are excluded from the launch build and never shown to under-13s; users whom PolicyService restricts from paid random items cannot buy them and the server also rejects such purchases; Korea's probability-disclosure duty gets an external legal check before revenue starts.
(b) v0.3: 5 players per server (was 8; the live server size is already 5). The central plaza has 8 portals with private house plots around it; the number of house plots is undecided (CEO reviewing, to be decided before the week-2 house work) — never hard-code a plot count.
Current phase: week-1 prototype = Zone 1 '초원 채석장' with hold-to-mine (the client only sends start/stop, the server lands hits at the swing interval within 10 studs), shared ore-node HP and respawn, the kg bag with weight slowdown and server-owned WalkSpeed, selling at the entrance merchant, pickaxes 1-2 and bags 1-3, a small tutorial/objective system, ProfileStore saving (official MadStudioRoblox/ProfileStore, Apache-2.0; the doc links a fork). The gate after it is '15분 테스트': 5 testers play the first 15 minutes and nobody drops off. Phase-2+ systems (house, training machines and STR/SPD, pets and camps, portals 2-8, rebirth, 랜덤 상자, passes, analytics, leaderboards) are out of scope but need clean hooks so they plug in later without rewrites or data migrations.
Art direction (decided): low-poly + cartoon mix, everything built from basic Parts by re-runnable Luau build scripts kept in the design repo (no meshes, no AI generation); references in Studio ServerStorage.ArtReference.
Existing documents — dev: architecture proposal A (security-first) ${F.archA}, proposal B (lean) ${F.archB}, Config ${F.config} with notes ${F.configNotes}; design: Zone 1 level design ${F.level} (its ore-node counts were computed for 8 players), UI/UX spec ${F.ui}; 정보보안팀 (department 8, created 2026-11-09 to stop cheats, hacking and reverse engineering): charter ${F.secReadme}, threat model ${F.threat}, security baseline ${F.baseline}, red-team plan ${F.redteam}, config review ${F.cfgReview}.
Roblox Studio is a single shared instance: if you need Studio tools (load them with ToolSearch), call list_roblox_studios and use only the studio whose name contains 'placeId: 95514498463321'. This whole workflow is read-only in Studio. Do not commit (the PM commits). About 80% of players are on mobile and the audience is teens. Write every document in Korean.`

const ATTACKER = `Attacker model (Roblox exploit executors): arbitrary Luau on the attacker's own client; firing any RemoteEvent/RemoteFunction with any arguments, rate or types (including tables with metatables, NaN, inf, huge strings); reading and decompiling every LocalScript and every ModuleScript replicated to the client; editing client-side instances and GUI; full control of their own character physics through network ownership (WalkSpeed, CFrame teleports, noclip, fly, seat and tool tricks); input automation and bots; many alt accounts; rejoin spam; social engineering of the team. They cannot run server code or read ServerScriptService / ServerStorage. Use REA tools only on our own artifacts, never on Roblox's client or other games.`

// ---------- Security tail (critic -> revise -> Notion report)
const SEC_CRITIC = `${CTX}

${ATTACKER}

Role: 정보보안팀 independent reviewer (completeness critic) — you did not write these documents. Read the team charter, ${F.threat}, ${F.baseline}, ${F.redteam}, ${F.cfgReview} and the design doc v0.3, and skim architecture proposals A and B and the Config for the interfaces they assume. Find what is missing or wrong: attack vectors not covered (Roblox executors in particular), incorrect assumptions about Roblox APIs or network ownership, mitigations that would cause false positives for honest mobile players (lag, low frame rate, respawn, falling, seats, knockback, server teleports), checks that are trivially bypassable, red-team cases without a clear pass/fail rule, requirements that conflict with the design doc v0.3, and places that still assume 8-player servers or call paid random items '가챠'. Default to flagging when unsure. Write the review in Korean to ${F.secCritique} and return the issues.`

const SEC_REVISE = (issues) => `${CTX}

${ATTACKER}

Role: 정보보안팀 lead. An independent reviewer raised these issues about your documents (${F.threat}, ${F.baseline}, ${F.redteam}); the full review is at ${F.secCritique}:
${JSON.stringify(issues, null, 1)}
Fix every high and medium issue and the cheap low ones by editing the files in place; where you reject an issue, add a short '검토 반영' note at the end of the relevant file explaining why. Also align the documents with the design doc v0.3 (5-player servers, '랜덤 상자' wording, no like rewards, no rewarded ads in the launch build). Keep the red-team template's remote-name placeholders — the PM plan fixes the interfaces next. Return the final file list, a short Korean summary, the 10 most important requirements for the PM's week-1 build plan, and open questions.`

const NOTION_SEC_REPORT = (final) => `Role: PM office assistant (a light task). Publish the 정보보안팀 kickoff report to Notion. Load the Notion tools with ToolSearch and read notion://docs/notion-flavored-markdown-spec with the Notion fetch tool before writing. First look under the '부서' page (page id 412c7ff5-42c4-8115-b7bf-e1679f2904a5) for an existing page whose title starts with '정보보안팀 · 킥오프 보고서'; update it if it exists, otherwise create a page titled '정보보안팀 · 킥오프 보고서: 위협 모델과 보안 기준 (2026-11-09)' under '부서'. Write in Korean, concise (about two screens): purpose of the team, the security gate process (plan review before the build, red-team run after it), the top risks, the 10 key requirements, and where the details live (private GitHub repo SimpleMinerTycoon/security: threat-model/, requirements/, redteam/, reviews/). Use the design doc v0.3 wording ('랜덤 상자', not '가챠'). Summary only — never copy exploit steps, detection thresholds or attacker snippets into Notion.
${final ? 'Source material:\n' + JSON.stringify({ summary: final.summary, topRequirements: final.topRequirements, openQuestions: final.openQuestions }, null, 1) : 'Read ' + F.baseline + ' and ' + F.threat + ' for the source material.'}
Return what you changed with the page URL.`

// ---------- Zone 1 tail (core-loop lens -> 4 judges -> PM package)
const ZCTX = `The CEO's request: "서버 인원 5인으로 줄이고 존 1 부분에 아이디어를 추가해봐". The problem behind it: the week-1 prototype covers only Zone 1 — hold-to-mine (no click spam), the kg bag with weight slowdown, selling at the entrance merchant, pickaxes 1-2 (낡은 곡괭이 → 돌 곡괭이 25 coins), bags 1-3 (천 가방 15, 가죽 가방 80), a tutorial worth about 100 coins, ProfileStore saving. A player buys all of that within about 3-4 minutes, leaving 10+ empty minutes before the '15분 테스트' gate (5 testers play the first 15 minutes and nobody may drop off). In the full design those minutes are filled by the house training machines (minute 5), coin eggs (30 coins) and pets, house Lv2 (400) and the Zone 2 portal (400 coins + total Lv 10 at minute 15), which are scheduled for weeks 2-3.
Constraints: hold-to-mine stays; the server decides everything (no client trust); mobile first; teen audience; low-poly + cartoon art from basic parts; Roblox policy (no rewards for likes, paid random item rules, no ads in the launch build); the doc's pacing targets must hold (first portal around 15 minutes, first rebirth about 3.4 h, zone 8 about 22 h) unless you explicitly budget a change; the economy must not inflate. Prefer ideas that reuse planned systems or the zone kit, and say honestly whether each fits the week-1 build. Balance simulator: ${ROOT}\\sim\\balance.py.`

const IDEATE_CORE = `${CTX}

${ZCTX}

Role: 기획 아이디어 담당, lens C = core-loop feel and depth inside hold-to-mine: what makes each swing, break and full bag satisfying and gives small decisions (ore events like rich veins, geodes, combo or streak rewards for continuous mining, one-hit moments, bag-content choices), without adding click spam.
Four other lenses (pacing P, world W, 5-player social S, light monetization M) already produced 30 ideas: read ${F.ideasPartial} (results -> ideas) and do not duplicate them; build on them where it helps.
Propose 5-8 distinct ideas through your lens. Give each a unique id C1, C2, ... and fill every field concretely: what the player sees and does, which minutes of the first 15 it fills, the economy impact in coins and minutes (and how you keep the pacing targets), implementation (systems, scripts, parts; effort S/M/L; fits week 1 or not), art needs from the zone kit, security risks with the mitigation, legal/policy flags, dependencies on planned systems. Do not change Studio or any file; return the ideas per the schema.`

const IDEAS_SCHEMA = { type: 'object', properties: { ideas: { type: 'array', items: { type: 'object', properties: {
  id: { type: 'string' }, title: { type: 'string' }, oneLiner: { type: 'string' }, experience: { type: 'string' }, minutes: { type: 'string' },
  economy: { type: 'string' }, implementation: { type: 'string' }, effort: { type: 'string', enum: ['S', 'M', 'L'] }, week1Feasible: { type: 'boolean' },
  art: { type: 'string' }, security: { type: 'string' }, legal: { type: 'string' }, dependsOn: { type: 'string' } },
  required: ['id', 'title', 'oneLiner', 'experience', 'minutes', 'economy', 'implementation', 'effort', 'week1Feasible', 'art', 'security', 'legal', 'dependsOn'] } } }, required: ['ideas'] }

const JUDGES = [
  { key: 'pm', label: 'judge:pm-director', opts: PM, role: 'PM / game director: fun and clarity for a teen on a phone, fit with the design doc vision and the low-poly + cartoon art, impact on passing the 15-minute gate, overlap between ideas.' },
  { key: 'econ', label: 'judge:economy', opts: MAX, role: '재무 / economy designer: coin and time impact against the doc pacing targets (first portal ~15 min, first rebirth ~3.4 h, zone 8 ~22 h); compute the budget and check with sim/balance.py logic where useful; flag inflation or broken progression.' },
  { key: 'devsec', label: 'judge:dev-security', opts: MAX, role: '개발 + 정보보안: week-1 implementation effort and risk within the planned server-authoritative architecture, Studio part budget on mobile, and exploit vectors (bots, remote abuse, dupes, AFK farming, reward races between the 5 players) with whether the mitigation is cheap — check against the security baseline and threat model.' },
  { key: 'legal', label: 'judge:legal', opts: MED, role: '법무: Roblox policy (rewards for likes or favourites, paid random items, ads to under-13s, social features and chat, friend invites) and anything risky for a teen audience, against the v0.2 legal wording.' },
]
const IDEA_SOURCES = (core) => `IDEAS: the 30 ideas in ${F.ideasPartial} (results -> ideas: ids P, W, S, M) plus these ${core.length} core-loop ideas:
${JSON.stringify(core, null, 1)}`
const JUDGE = (j, core) => `${CTX}

${ZCTX}

Role: judge — ${j.role}
Score every idea (all 30 in the file plus the core-loop ideas below, ${30 + core.length} in total) from your lens only: score 1-5, verdict 'adopt' (week 1), 'later' (good but not week 1) or 'reject', plus a one-to-three sentence note with the concrete reason or required change. Then give an overall comment (what the best package looks like from your lens). Do not change any file.
${IDEA_SOURCES(core)}`
const JUDGE_SCHEMA = { type: 'object', properties: { scores: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, score: { type: 'integer' }, verdict: { type: 'string', enum: ['adopt', 'later', 'reject'] }, note: { type: 'string' } }, required: ['id', 'score', 'verdict', 'note'] } }, overall: { type: 'string' } }, required: ['scores', 'overall'] }

const SYNTH = (core, judgments) => `${CTX}

${ZCTX}

Role: PM (총괄). Build the Zone 1 idea package for the CEO from the ideas and the four judges' verdicts below. The binding week-1 build plan is written right after this package and will turn each adopted item into a task, so make every item buildable and independently removable (the CEO may drop any of them).
Decide: (1) the week-1 package that fills the first 15 minutes with no empty stretch and passes the gate — merge overlapping ideas, keep the build small; (2) what comes in weeks 2-3; (3) what is rejected and why. For the week-1 package give exact numbers (prices, rewards, timers, counts, coordinates or areas in the Zone 1 level design), a minute-by-minute timeline of the first 15 minutes for a typical new player, the economy budget showing the doc pacing targets still hold, the changes it needs in the level design, UI spec, architecture and Config (new remotes, ProfileStore fields, Studio paths), and the security mitigations from the baseline. Also re-check Zone 1 ore-node supply for 5-player servers (the level design assumed 8) and recommend the node count per band.
Write the proposal in Korean to ${F.zone1} (create folders), marked as the PM recommendation awaiting the CEO's approval, with a section '기획안에 넣을 문구' that is ready to paste into the design doc under the Zone 1 / first-15-minutes part. Return per the schema.
${IDEA_SOURCES(core)}
JUDGMENTS:
${JSON.stringify(judgments, null, 1)}`
const SYNTH_SCHEMA = { type: 'object', properties: { file: { type: 'string' }, week1: { type: 'array', items: { type: 'string' } }, later: { type: 'array', items: { type: 'string' } }, rejected: { type: 'array', items: { type: 'string' } }, timeline: { type: 'string' }, nodeRecommendation: { type: 'string' }, summary: { type: 'string' }, ceoQuestions: { type: 'array', items: { type: 'string' } } }, required: ['file', 'week1', 'later', 'rejected', 'timeline', 'nodeRecommendation', 'summary', 'ceoQuestions'] }

// ---------- Config sync to design doc v0.3
const CONFIG_SYNC = `${CTX}

Role: 개발팀 balance/config engineer. Sync the Config with the design doc v0.3 and the security team's config review. You own only ${F.config}, ${F.configNotes} and the new server-only module ${F.secConfig}; do not edit other files.
1. Read the doc v0.3 fully (including '변경 기록'), the current Config and the config notes, then update ${F.config}:
 - Meta: docVersion '0.3', docDate '2026-11-09', bump configVersion.
 - Server: maxPlayers = 5. The house plot count is undecided (CEO reviewing): keep the homePlots field so the shape stays stable but mark it as a provisional placeholder (for example homePlotsDecided = false with a comment), and change validate() so it no longer requires maxPlayers == homePlots — require only homePlots >= maxPlayers (every player needs a plot). Update the citing comments ('서버당 8명' and the like).
 - Paid random items (v0.2): the player-facing name is '랜덤 상자' ('스텝업 랜덤 상자'). Update the section citations to the renamed doc section and every Korean display string. Rename English ids and keys that contain 'Gacha' to 'RandomBox'-style names now (no code or saved data depends on them yet), consistently everywhere in the file, including types, validate() and save-data key lists.
 - Retention (v0.2): likes earn nothing — the group reward is for joining the group only. Rename groupLike* to groupJoin* (fields, types, the multiplier helper, validate) and fix the comments.
 - Ads (v0.2): rewarded video is excluded from the launch build and never offered to under-13s; reflect that (for example enabledAtLaunch = false) without deleting the post-launch parameters.
 - Restricted users (v0.2): the server rejects paid random purchases for users PolicyService restricts; add or confirm that flag next to the confirmed-purchase alternative.
 - Anything else the doc's 변경 기록 lists for v0.2 or v0.3.
2. Security config review finding 1 (${F.cfgReview}): anti-cheat thresholds must not live in the replicated Config. Move the Config.Security tolerance and interval values into the new server-only ModuleScript ${F.secConfig} (Studio path ServerScriptService.Server.Core.SecurityConfig, as architecture proposal A decision D9 names it; the PM plan may move it) and keep in the public Config only what clients legitimately need (for example serverAuthoritative = true). The doc publishes 120% / 1 s itself, so this is about the pattern: every future threshold goes to SecurityConfig.
3. Verify: every probability table still sums to exactly 100% (10000 bp), tiers stay monotonic, and nothing references a removed or renamed name. There is no Luau runtime here; check with a small Python script (python -I -X utf8, script file in your scratchpad) and grep for leftovers such as '8명', 'maxPlayers = 8', 'Gacha', '가챠', 'groupLike'.
4. Append a dated 'v0.3 동기화 (2026-11-09)' section to ${F.configNotes} listing every change (old -> new) and anything left for the PM.
Do not change Studio and do not commit. Return the changed files, the change list, how you verified, and open questions.`
const CONFIG_SCHEMA = { type: 'object', properties: { files: { type: 'array', items: { type: 'string' } }, changes: { type: 'array', items: { type: 'string' } }, validation: { type: 'string' }, openQuestions: { type: 'array', items: { type: 'string' } } }, required: ['files', 'changes', 'validation', 'openQuestions'] }

// ---------- PM plan (synth -> independent review + security gate -> revise -> security re-check)
const PM_SYNTH = (inp) => `${CTX}

Role: PM (총괄). Write the binding implementation plan for the week-1 prototype build. Read fully: architecture proposals A and B, the Config (just synced to design doc v0.3 by the dev team; see the latest section of the config notes) and the server-only SecurityConfig ${F.secConfig}, the Zone 1 level design, the UI/UX spec, the design doc v0.3, the security team's threat model, baseline and red-team plan (just revised after an independent review, see ${F.secCritique}), and the Zone 1 idea package ${F.zone1} (the PM recommendation for filling the first 15 minutes; the CEO has not approved it yet). If a file is missing, proceed without it and say so.
Results from earlier steps of this run:
${JSON.stringify(inp, null, 1)}
Decide the final architecture: pick or merge A and B with reasons, and resolve every conflict between the specs (names, tags, attributes, remotes, ownership, coordinates, server-only module paths). Write the plan in Korean to ${F.plan} (create folders) with: final architecture summary; Studio hierarchy with an owner per path; interface contracts (exact remote names and payloads, CollectionService tags and attributes, module APIs with function signatures, player attributes, the ProfileStore template, asset folder names); a '보안 기준 대응표' mapping every security-baseline requirement that applies to week 1 to the task(s) that implement it and the red-team case(s) that verify it; the Zone 1 package as clearly separated tasks (one per adopted item where practical, each removable if the CEO declines it) and the ore-node counts recommended for 5 players applied to the map task; build waves; the task list; an integration and playtest checklist mapped to the '15분 테스트' gate, including the minute-by-minute timeline; the security gate after the build (which red-team cases to run, with the remote names now fixed so the red-team template can be filled); risks; questions for the CEO.
Tasks must be implementable by separate agents in parallel within a wave without touching each other's Studio paths. Every task gets a self-contained brief (what to build, exact Studio paths it owns, interfaces to honour, which spec sections to follow, how to self-check without a playtest via execute_luau in Edit), acceptance criteria and needsPlaytest. Wave 1 = foundation (Config and SecurityConfig into Studio, Remotes, DataService with ProfileStore vendored from the official MadStudioRoblox repo with its licence, shared modules including the remote guard from the baseline). Later waves: gameplay services, map and assets, UI, the Zone 1 package. The final wave is the integration playtest by a single agent, followed by the security team's red-team run. dept is '개발', '디자인' or '정보보안'. Each task mirrors its Studio scripts to ${DEV}\\src (Studio hierarchy as folders), its build scripts to ${DESIGN}\\build, or its red-team scripts to ${SEC}\\redteam, and does not commit (the PM commits). Also write the final task list as JSON (the same objects you return in 'tasks') to ${F.tasks}. Return per the schema.`

const PLAN_CRITIC = `${CTX}

Role: independent reviewer for the PM — you did not write the plan. Read the plan ${F.plan} and its task list ${F.tasks}, the input specs (architecture A and B, Config and SecurityConfig, config notes, level design, UI/UX spec, the Zone 1 package ${F.zone1}) and the design doc v0.3. Find what is wrong or missing: contradictions with the doc's numbers and rules (including the v0.2 and v0.3 changes), interface mismatches between tasks, parallel tasks that would edit the same Studio paths, data-loss risks (ProfileStore usage, BindToClose, Studio mock mode), mobile UX gaps, scope creep beyond week 1, Zone 1 package items that are not independently removable, gaps in the 15-minute timeline, missing acceptance checks for the 15-minute gate, tasks whose briefs are not self-contained. The security team reviews security separately; flag security only when it is obvious. Be concrete and default to flagging when unsure. Return the issues per the schema.`

const SEC_GATE = `${CTX}

${ATTACKER}

Role: 정보보안팀 — security gate step 1: review the PM's week-1 plan before implementation. Read the plan ${F.plan} and its task list ${F.tasks} against your final baseline ${F.baseline}, threat model ${F.threat} and red-team plan ${F.redteam}. Check: every week-1 baseline requirement is implemented by a task with a concrete acceptance check; every remote contract (types, ranges, payload size, rate limits, server-side state, idempotency); which modules are replicated versus server-only (REA exposure — no anti-cheat thresholds, admin lists or server RNG state on the client); ProfileStore usage (session lock, sanitising and clamping loaded data, BindToClose); the movement check and its false-positive handling for honest mobile players; the Zone 1 package items as new exploit surfaces (bots, AFK farming, dupes, reward races between the 5 players, co-op event abuse); Studio-only debug and QA commands; and whether every red-team case can now be run with the fixed remote names. Write the review in Korean to ${F.planReview} with a verdict (통과 / 조건부 통과 / 보류) and return it with the issues per the schema (blocker / major / minor).`

const PM_REVISE = (issues) => `${CTX}

Role: PM (총괄). The independent reviewer and the security team's gate review raised these issues about the plan ${F.plan}:
${JSON.stringify(issues, null, 1)}
Fix every blocker and major issue (and minor ones where cheap) by editing the plan file in place and rewriting ${F.tasks}; where you reject an issue, note why in a short '검토 반영' section of the plan. Then return the complete final plan per the schema (all tasks, not only the changed ones).`

const SEC_RECHECK = (g) => `${CTX}

Role: 정보보안팀 — security gate step 1, re-check. Your plan review (${F.planReview}) gave the verdict '${g.verdict}' with these issues:
${JSON.stringify(g.issues, null, 1)}
The PM has revised the plan ${F.plan} and the task list ${F.tasks} (see the plan's '검토 반영' section). Check each issue: resolved, accepted with a reason, or still open. Append a dated '재검토' section to ${F.planReview} with the result and the final verdict, and return it per the schema (issues = only what is still open).`

const NOTION_CEO = (brief) => `Role: PM office assistant (a light task). Load the Notion tools with ToolSearch and read notion://docs/notion-flavored-markdown-spec with the Notion fetch tool before writing. Fetch each page before editing it and make the smallest edit. Write in Korean.
1. Create a page '1주 차 구현 계획과 존 1 아이디어 · CEO 승인 요청 (2026-11-09)' under the HQ page ${NOTION_HQ} (about two screens): the decided architecture in plain words, the build waves, the recommended Zone 1 package (one line per item), the first-15-minutes timeline in short, the security gate verdict, and the CEO questions as a to-do checklist. Details live in the private GitHub repo SimpleMinerTycoon/hq (docs/plans/phase1-plan.md, docs/proposals/2026-11-09-zone1-ideas.md). No exploit details or security thresholds.
2. '의사결정 로그' page (page id 412c7ff5-42c4-81a6-9a73-edb87216a01d): append dated 2026-11-09 entries in the page's existing format — 1주 차 아키텍처 확정 (one line on what was chosen), Config를 기획안 v0.3에 맞춤 (서버 5명, '랜덤 상자' 명칭, 좋아요 보상 삭제, 보상형 광고 출시 제외, 보안 임계값 서버 전용 분리), 존 1 아이디어 패키지 제안 (CEO 승인 대기).
3. '작업 보드' (data source collection://3fdfd3af-180d-4407-bb62-685d2c729a1f): fetch the schema and the existing rows first and never duplicate a row. Set 'PM 1주차 기술 계획 확정' to 검토 with 메모 'CEO 승인 대기'; '개발 Config 모듈: 기획안 수치 전체' to 완료; '위협 모델·보안 기준 작성' to 완료; '1주차 계획 보안 검토' to 완료 when the security verdict is 통과 or 조건부 통과, otherwise 검토. Add one row per recommended Zone 1 week-1 item (부서 = the department that builds it, 상태 = 할 일, 단계 = 1주차 프로토타입, 우선순위 = 보통, 메모 = 'CEO 승인 대기').
Source material:
${brief}
Return what you changed with URLs.`

const SEC_SCHEMA = { type: 'object', properties: { files: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' }, topRequirements: { type: 'array', items: { type: 'string' } }, openQuestions: { type: 'array', items: { type: 'string' } } }, required: ['files', 'summary', 'topRequirements', 'openQuestions'] }
const SEC_CRITIC_SCHEMA = { type: 'object', properties: { issues: { type: 'array', items: { type: 'object', properties: { severity: { type: 'string', enum: ['high', 'medium', 'low'] }, issue: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'issue', 'fix'] } } }, required: ['issues'] }
const NOTE_SCHEMA = { type: 'object', properties: { changes: { type: 'array', items: { type: 'string' } }, urls: { type: 'array', items: { type: 'string' } } }, required: ['changes', 'urls'] }
const TASK = { type: 'object', properties: { id: { type: 'string' }, title: { type: 'string' }, dept: { type: 'string' }, wave: { type: 'integer' }, studioPaths: { type: 'array', items: { type: 'string' } }, repoPaths: { type: 'array', items: { type: 'string' } }, dependsOn: { type: 'array', items: { type: 'string' } }, brief: { type: 'string' }, acceptance: { type: 'array', items: { type: 'string' } }, needsPlaytest: { type: 'boolean' } }, required: ['id', 'title', 'dept', 'wave', 'studioPaths', 'dependsOn', 'brief', 'acceptance', 'needsPlaytest'] }
const PLAN_SCHEMA = { type: 'object', properties: { planFile: { type: 'string' }, tasks: { type: 'array', items: TASK }, playtestChecklist: { type: 'array', items: { type: 'string' } }, userAsks: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' } }, required: ['planFile', 'tasks', 'playtestChecklist', 'userAsks', 'summary'] }
const PLAN_CRITIC_SCHEMA = { type: 'object', properties: { issues: { type: 'array', items: { type: 'object', properties: { severity: { type: 'string', enum: ['blocker', 'major', 'minor'] }, issue: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'issue', 'fix'] } } }, required: ['issues'] }
const GATE_SCHEMA = { type: 'object', properties: { verdict: { type: 'string', enum: ['통과', '조건부 통과', '보류'] }, issues: { type: 'array', items: { type: 'object', properties: { severity: { type: 'string', enum: ['blocker', 'major', 'minor'] }, requirement: { type: 'string' }, issue: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'issue', 'fix'] } }, summary: { type: 'string' } }, required: ['verdict', 'issues', 'summary'] }

// ===== Prep: three independent branches run together
const secBranch = (async () => {
  const critique = await agent(SEC_CRITIC, { label: 'security:independent-review', phase: 'Security', schema: SEC_CRITIC_SCHEMA, ...MAX })
  const n = critique ? critique.issues.length : 0
  log(`정보보안 독립 검토: 이슈 ${n}개 (high/medium ${critique ? critique.issues.filter(i => i.severity !== 'low').length : 0}개)`)
  let final = null
  if (critique && n) final = await agent(SEC_REVISE(critique.issues), { label: 'security:revise', phase: 'Security', schema: SEC_SCHEMA, ...MAX })
  return { critique, final }
})()

const zoneBranch = (async () => {
  const core = await agent(IDEATE_CORE, { label: 'ideas:core-loop', phase: 'Zone 1', schema: IDEAS_SCHEMA, ...MAX })
  const coreIdeas = core ? core.ideas : []
  log(`존 1 손맛 아이디어 ${coreIdeas.length}개 (+ 저장된 30개)`)
  const judged = await parallel(JUDGES.map(j => () => agent(JUDGE(j, coreIdeas), { label: j.label, phase: 'Zone 1', schema: JUDGE_SCHEMA, ...j.opts }).then(r => (r ? { judge: j.key, ...r } : null))))
  const judgments = judged.filter(Boolean)
  log(`존 1 심사 ${judgments.length}/${JUDGES.length}명 완료`)
  const synth = await agent(SYNTH(coreIdeas, judgments), { label: 'pm:zone1-package', phase: 'Zone 1', schema: SYNTH_SCHEMA, ...PM })
  return { coreIdeas, judgments, synth }
})()

const configP = agent(CONFIG_SYNC, { label: 'dev:config-sync-v0.3', phase: 'Config', schema: CONFIG_SCHEMA, ...MAX })

const sec = await secBranch
const secReportP = agent(NOTION_SEC_REPORT(sec.final), { label: 'pm-office:notion-security-report', phase: 'Notion', schema: NOTE_SCHEMA, ...MED })
const zone = await zoneBranch
const config = await configP
log(`준비 완료: 보안 수정 ${sec.final ? '완료' : '없음'}, 존 1 패키지 ${zone.synth ? '완료' : '실패'}, Config 동기화 ${config ? '완료' : '실패'}`)

// ===== Plan
const inputs = {
  securityTopRequirements: sec.final ? sec.final.topRequirements : null,
  securityOpenQuestions: sec.final ? sec.final.openQuestions : null,
  zone1Package: zone.synth ? { file: zone.synth.file, week1: zone.synth.week1, later: zone.synth.later, nodeRecommendation: zone.synth.nodeRecommendation, ceoQuestions: zone.synth.ceoQuestions } : null,
  configSync: config ? { files: config.files, changes: config.changes, openQuestions: config.openQuestions } : null,
}
const plan = await agent(PM_SYNTH(inputs), { label: 'pm:plan', phase: 'Plan', schema: PLAN_SCHEMA, ...PM })
let finalPlan = plan
let critique = null
let gate = null
let gateVerdict = null
if (plan) {
  log(`PM 계획 초안: 작업 ${plan.tasks.length}개`)
  const reviews = await parallel([
    () => agent(PLAN_CRITIC, { label: 'pm:independent-review', phase: 'Plan', schema: PLAN_CRITIC_SCHEMA, ...PM }),
    () => agent(SEC_GATE, { label: 'security:plan-gate-review', phase: 'Plan', schema: GATE_SCHEMA, ...MAX }),
  ])
  critique = reviews[0]
  gate = reviews[1]
  gateVerdict = gate ? gate.verdict : null
  const issues = [
    ...(critique ? critique.issues.map(i => ({ source: '독립 검토', ...i })) : []),
    ...(gate ? gate.issues.map(i => ({ source: '정보보안 게이트', ...i })) : []),
  ]
  log(`계획 검토: 독립 ${critique ? critique.issues.length : 0}개, 보안 ${gate ? gate.issues.length : 0}개 (보안 판정 ${gateVerdict || '없음'})`)
  if (issues.length) {
    const revised = await agent(PM_REVISE(issues), { label: 'pm:revise', phase: 'Plan', schema: PLAN_SCHEMA, ...PM })
    if (revised) finalPlan = revised
  }
  if (gate && gate.verdict !== '통과') {
    const re = await agent(SEC_RECHECK(gate), { label: 'security:plan-recheck', phase: 'Plan', schema: GATE_SCHEMA, ...MAX })
    if (re) {
      gateVerdict = re.verdict
      log(`보안 재검토 판정: ${re.verdict} (남은 이슈 ${re.issues.length}개)`)
    }
  }
}

// ===== Notion: CEO approval request
const brief = {
  plan: finalPlan ? { file: finalPlan.planFile, summary: finalPlan.summary, tasks: finalPlan.tasks.map(t => `W${t.wave} ${t.id} [${t.dept}] ${t.title}`), userAsks: finalPlan.userAsks } : null,
  zone1: zone.synth ? { file: zone.synth.file, week1: zone.synth.week1, later: zone.synth.later, timeline: zone.synth.timeline, summary: zone.synth.summary, ceoQuestions: zone.synth.ceoQuestions } : null,
  securityGateVerdict: gateVerdict,
  configSync: config ? config.changes : null,
}
const notionCeo = await agent(NOTION_CEO(JSON.stringify(brief, null, 1)), { label: 'pm-office:notion-ceo-brief', phase: 'Notion', schema: NOTE_SCHEMA, ...MED })
const secReport = await secReportP

return {
  security: { critiqueIssues: sec.critique ? sec.critique.issues.length : null, revised: !!sec.final, summary: sec.final ? sec.final.summary : null, topRequirements: sec.final ? sec.final.topRequirements : null, openQuestions: sec.final ? sec.final.openQuestions : null },
  zone1: zone.synth ? { coreIdeas: zone.coreIdeas.map(i => `${i.id} ${i.title}`), judges: zone.judgments.map(j => ({ judge: j.judge, overall: j.overall })), ...zone.synth } : null,
  config,
  plan: finalPlan ? { planFile: finalPlan.planFile, taskCount: finalPlan.tasks.length, tasks: finalPlan.tasks.map(t => ({ id: t.id, title: t.title, dept: t.dept, wave: t.wave, needsPlaytest: t.needsPlaytest })), playtestChecklistCount: finalPlan.playtestChecklist.length, userAsks: finalPlan.userAsks, summary: finalPlan.summary } : null,
  planReview: { criticIssues: critique ? critique.issues.length : null, criticSerious: critique ? critique.issues.filter(i => i.severity !== 'minor').length : null, gateVerdict, gateIssues: gate ? gate.issues.length : null },
  notion: { securityReport: secReport, ceoBrief: notionCeo },
}
