export const meta = {
  name: 'smt-security-kickoff',
  description: '정보보안팀 킥오프: 위협 모델, 보안 기준, 모의 해킹 계획 작성과 독립 검토, 노션 조직도·작업 보드·보고서 반영',
  phases: [
    { title: 'Threat model', detail: '위협 모델, 보안 기준, 모의 해킹 계획' },
    { title: 'Review', detail: '독립 완전성 검토 후 수정' },
    { title: 'Notion', detail: '조직도, 의사결정 로그, 작업 보드, 보고서' },
  ],
}

const ROOT = 'C:\\Users\\dkswj_j1dfctx\\Desktop\\SimpleMinerTycoon'
const SEC = ROOT + '\\departments\\security'
const DOC = ROOT + '\\docs\\SimpleMinerTycoon_기획안.md'
const F = {
  threat: SEC + '\\threat-model\\phase1-threat-model.md',
  baseline: SEC + '\\requirements\\security-baseline.md',
  redteam: SEC + '\\redteam\\phase1-redteam-plan.md',
  critique: SEC + '\\reviews\\2026-11-09-threat-model-critique.md',
}
const HEAVY = { model: 'sonnet', effort: 'max' }
const LIGHT = { model: 'sonnet', effort: 'medium' }

const CTX = `Company context: SimpleMinerTycoon is a Roblox mining-tycoon game run like a company (CLAUDE.md '회사 운영 방식' is in your context). You belong to 정보보안팀 (department 8, created 2026-11-09 by the CEO to stop cheats, hacking and reverse engineering such as decompiling client code with REA-style tools). Read your team charter first: ${SEC}\\README.md. The CEO's design doc is the source of truth: ${DOC} (read it fully; its '기술 구조' section already demands server-side judgement, a 1-second speed check with 120% tolerance, ProfileStore session locking, ProcessReceipt receipt IDs, server-held step-up state, a single probability module checked to sum to 100%, and PolicyService gating).
Current phase: week-1 prototype = Zone 1 with hold-to-mine (client only sends start(nodeId)/stop; the server applies hits at the pickaxe swing interval within 10 studs), shared ore-node HP and respawn, the kg bag with weight slowdown and server-owned WalkSpeed, selling at the entrance merchant, pickaxe/bag shop for zone-1 tiers, a small tutorial quest system, and ProfileStore saving. Phase 2+ adds Robux purchases, step-up gacha with pity, pets and camps with offline earnings, portals, rebirth, abyss, leaderboards, codes, group rewards, analytics.
In parallel the development team is designing the build: architecture proposals will appear at ${ROOT}\\departments\\dev\\docs\\architecture-A.md and architecture-B.md, the Config at ${ROOT}\\departments\\dev\\src\\ReplicatedStorage\\Shared\\Config.luau, the binding plan at ${ROOT}\\docs\\plans\\phase1-plan.md. Read whichever exist; if they are not there yet, work from the design doc and name your assumptions.
Attacker model to assume (Roblox exploit executors): arbitrary Luau on the attacker's own client; firing any RemoteEvent/RemoteFunction with any arguments, rate or types (including tables with metatables, NaN, inf, huge strings); reading and decompiling every LocalScript and every ModuleScript replicated to the client; editing client-side instances and GUI; full control of their own character physics because they own its network ownership (WalkSpeed, CFrame teleports, noclip, fly, seat and tool tricks); input automation and bots; many alt accounts; rejoin spam; social engineering of the team. They cannot run server code or read ServerScriptService / ServerStorage.
Roblox Studio is a single shared instance: call list_roblox_studios and use only the studio whose name contains 'placeId: 95514498463321' (a stray unsaved 'Place1' may also be open — never touch it). This task is read-only in Studio and must not commit. Use REA tools only on our own artifacts, never on Roblox's client or other games. Write everything in Korean.`

const THREAT = `${CTX}

Role: 정보보안팀 lead. Produce the team's first three deliverables (create folders as needed):
1. ${F.threat} — threat model: assets (economy and progression data, Robux purchases, fair leaderboards, player accounts, the company's repos / Notion / Roblox account), adversaries, trust boundaries (client vs server, Studio vs live servers, team tooling), and a threat table for every week-1 system in detail plus phase-2+ systems in outline. For each threat: description, impact, likelihood, risk level, mitigation, owner (개발 / 디자인 / 정보보안 / PM / CEO) and the red-team case id that verifies it.
2. ${F.baseline} — the security baseline developers must follow, with concrete Luau patterns: a remote guard (type and range checks, NaN/inf rejection, payload size limits, per-player token-bucket rate limits), which modules must live server-only, a list of values the server never accepts from clients, character movement validation (speed, teleport, noclip through map boundaries, fly) with tolerances and false-positive handling (respawn, falling, seats, knockback, server teleports), mining cadence / distance / full-bag checks, atomic and idempotent sell and shop updates, ProfileStore usage (session lock, sanitising and clamping loaded data, BindToClose), debug and QA commands (Studio-only via RunService:IsStudio() plus an owner allowlist, stripped or inert in live servers), logging format and log-spam limits, an enforcement ladder (revert -> kick -> Players:BanAsync with duration; never ban on a single signal), place settings (LoadStringEnabled off, HttpService off unless needed, no require(assetId), no free models), and for phase 2: ProcessReceipt idempotency, server-side RNG and pity, server-side PolicyService gating, code-redemption limits, TextService filtering for any player text. Add a 'Client exposure (REA) review' section: what will inevitably be visible to decompilers and is acceptable (Config values, UI, published odds), what must never be replicated (anti-cheat thresholds and logic, admin lists, secrets, server RNG state), and why obfuscation is not relied on.
3. ${F.redteam} — the red-team plan: a catalogue of test cases RT-01... to run during a Studio playtest by executing attacker code in the Client datamodel with execute_luau while observing the Server datamodel and console. Cover remote spam, forged and far-away node ids, mining faster than the swing interval, mining with a full bag, selling away from the merchant, negative / NaN / huge / wrong-type arguments, buying out of order or without coins, client-side WalkSpeed changes, CFrame teleports, noclip through boundaries, fly, tool and character tricks, GUI spoofing of coins, rejoin/dupe attempts against session locking, and phase-2 placeholders. For each case: steps, the exact attacker snippet shape, expected server behaviour, pass/fail rule. Include a reusable Luau template for the attacker scripts with placeholders for the remote names, to be filled once the PM plan fixes the interfaces.
Return the file paths, a short Korean summary, the 10 most important requirements the PM must put into the week-1 build plan, and open questions.`

const CRITIC = `${CTX}

Role: independent security reviewer (completeness critic) — you did not write these documents. Read ${F.threat}, ${F.baseline}, ${F.redteam}, the team charter and the design doc. Find what is missing or wrong: attack vectors not covered (for Roblox executors in particular), incorrect assumptions about Roblox APIs or network ownership, mitigations that would cause false positives for honest mobile players (lag, low frame rate, respawn, falling, seats), checks that are trivially bypassable, red-team cases without a clear pass/fail rule, requirements that conflict with the design doc. Default to flagging when unsure. Write your review in Korean to ${F.critique} and return the issues.`

const REVISE = (issues) => `${CTX}

Role: 정보보안팀 lead. An independent reviewer raised these issues about your documents (${F.threat}, ${F.baseline}, ${F.redteam}):
${JSON.stringify(issues, null, 1)}
Fix every high and medium issue and the cheap low ones by editing the files in place; where you reject an issue, add a short '검토 반영' note at the end of the relevant file explaining why. Return the final summary, the 10 most important requirements for the PM's week-1 build plan, and open questions.`

const NOTION_ORG = `Role: PM office assistant (a light task). Update the company's Notion for the new 정보보안팀. Load the Notion tools with ToolSearch and read notion://docs/notion-flavored-markdown-spec with the Notion fetch tool before writing. Fetch each page before editing it and make the smallest edit. Write in Korean.
1. '조직도와 역할' page https://app.notion.com/p/412c7ff542c4811d8740d9387772d806 — add 정보보안팀 (부서 8, 2026-11-09 CEO 지시로 신설) with its role (치트·해킹·역공학(REA) 방어, 보안 검토, 모의 해킹), its 6 core skills (Threat Modeling 위협 모델링 / Client Exposure Review 클라이언트 노출 점검 / Remote Hardening 리모트 방어 / Anti-Cheat & Enforcement 치트 탐지·제재 / Exploit Red Team 모의 해킹 / Economy & Supply Chain 경제·공급망 무결성) and model (Sonnet 5.5 최대 추론, 가벼운 일은 보통 추론), matching the page's existing format.
2. '의사결정 로그' page (id 412c7ff5-42c4-81a6-9a73-edb87216a01d) — append: 2026-11-09 CEO 지시로 정보보안팀 신설. 비공개 레포 security. 단계마다 보안 게이트(구현 전 계획 검토, 구현 후 모의 해킹) 추가.
3. The HQ page https://app.notion.com/p/412c7ff542c48196b119ead7c4e48f85 — if it lists the GitHub repos, add security (private).
4. '작업 보드' (data source collection://3fdfd3af-180d-4407-bb62-685d2c729a1f): fetch its schema; if the 부서 select lacks '정보보안', add that option (notion-update-data-source), then add rows with 단계 = 1주차 프로토타입: '위협 모델·보안 기준 작성' (진행 중, 높음), '1주차 계획 보안 검토' (할 일, 높음), '모의 해킹 스크립트 작성·실행' (할 일, 높음), '1주차 보안 게이트 통과 확인' (할 일, 높음), all with 부서 = 정보보안.
Return what you changed with URLs.`

const NOTION_REPORT = (summary) => `Role: PM office assistant (a light task). Publish the 정보보안팀 kickoff report to Notion. Load the Notion tools with ToolSearch and read notion://docs/notion-flavored-markdown-spec with the Notion fetch tool before writing. Create a page titled '정보보안팀 · 킥오프 보고서: 위협 모델과 보안 기준 (2026-11-09)' under the '부서' page (page id 412c7ff5-42c4-8115-b7bf-e1679f2904a5), in Korean, concise (about two screens): purpose of the team, the security gate process, the top risks, the 10 key requirements, and where the details live (private GitHub repo SimpleMinerTycoon/security: threat-model/, requirements/, redteam/). Summary only — do not copy exploit steps or attacker snippets into Notion. Source material:
${summary}
Return the page URL.`

const SEC_SCHEMA = { type: 'object', properties: { files: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' }, topRequirements: { type: 'array', items: { type: 'string' } }, openQuestions: { type: 'array', items: { type: 'string' } } }, required: ['files', 'summary', 'topRequirements', 'openQuestions'] }
const CRITIC_SCHEMA = { type: 'object', properties: { issues: { type: 'array', items: { type: 'object', properties: { severity: { type: 'string', enum: ['high', 'medium', 'low'] }, issue: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'issue', 'fix'] } } }, required: ['issues'] }
const NOTE_SCHEMA = { type: 'object', properties: { changes: { type: 'array', items: { type: 'string' } }, urls: { type: 'array', items: { type: 'string' } } }, required: ['changes', 'urls'] }

const orgP = agent(NOTION_ORG, { label: 'pm-office:notion-security-org', phase: 'Notion', schema: NOTE_SCHEMA, ...LIGHT })

phase('Threat model')
const draft = await agent(THREAT, { label: 'security:threat-model', phase: 'Threat model', schema: SEC_SCHEMA, ...HEAVY })
let final = draft
let critique = null
if (draft) {
  phase('Review')
  critique = await agent(CRITIC, { label: 'security:independent-review', phase: 'Review', schema: CRITIC_SCHEMA, ...HEAVY })
  const serious = critique ? critique.issues.filter(i => i.severity !== 'low').length : 0
  log(`독립 검토 이슈 ${critique ? critique.issues.length : 0}개 (high/medium ${serious}개)`)
  if (critique && critique.issues.length) {
    const revised = await agent(REVISE(critique.issues), { label: 'security:revise', phase: 'Review', schema: SEC_SCHEMA, ...HEAVY })
    if (revised) final = revised
  }
}
const report = final
  ? await agent(NOTION_REPORT(JSON.stringify({ summary: final.summary, topRequirements: final.topRequirements, openQuestions: final.openQuestions }, null, 1)), { label: 'pm-office:notion-security-report', phase: 'Notion', schema: NOTE_SCHEMA, ...LIGHT })
  : null
const org = await orgP
return { security: final, critiqueCount: critique ? critique.issues.length : 0, notionOrg: org, notionReport: report }