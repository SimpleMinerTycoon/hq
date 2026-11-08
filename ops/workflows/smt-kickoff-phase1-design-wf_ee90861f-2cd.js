export const meta = {
  name: 'smt-kickoff-phase1-design',
  description: 'SimpleMinerTycoon 킥오프: 노션 본사 세팅, 부서 킥오프 보고서, 1주차 프로토타입 설계 2안 비교, PM 통합 계획과 독립 검토',
  phases: [
    { title: 'Setup', detail: '노션 본사 페이지와 작업 보드' },
    { title: 'Design', detail: '아키텍처 2안, Config, 존1 레벨 디자인, UI/UX 스펙' },
    { title: 'Departments', detail: '법무, 재무, 마케팅, 소셜미디어, 영업·비즈니스 킥오프 보고서' },
    { title: 'Plan', detail: 'PM 통합 계획, 독립 검토, 수정', model: 'opus' },
  ],
}

const ROOT = 'C:\\Users\\dkswj_j1dfctx\\Desktop\\SimpleMinerTycoon'
const DEV = ROOT + '\\departments\\dev'
const DESIGN = ROOT + '\\departments\\design'
const DOC = ROOT + '\\docs\\SimpleMinerTycoon_기획안.md'
const FILES = {
  archA: DEV + '\\docs\\architecture-A.md',
  archB: DEV + '\\docs\\architecture-B.md',
  config: DEV + '\\src\\ReplicatedStorage\\Shared\\Config.luau',
  configNotes: DEV + '\\docs\\config-notes.md',
  level: DESIGN + '\\docs\\zone1-level-design.md',
  ui: DESIGN + '\\docs\\ui-ux-spec.md',
  plan: ROOT + '\\docs\\plans\\phase1-plan.md',
}
const DEV_OPTS = { model: 'sonnet', effort: 'max' }
const LIGHT_OPTS = { model: 'sonnet', effort: 'medium' }
const PM_OPTS = { model: 'opus', effort: 'max' }

const CTX = `Company context: SimpleMinerTycoon is a Roblox mining-tycoon game run like a company (CLAUDE.md, section '회사 운영 방식', is already in your context). The CEO's design doc is the single source of truth: ${DOC} — read it fully before working (figures: ${ROOT}\\docs\\images\\*.png). Balance simulators: ${ROOT}\\sim\\balance.py, rebirth.py, stepup.py. Draft scripts from the CEO: ${ROOT}\\scripts\\RebirthStars.server.lua and RebirthChatTag.client.lua (a phase-2 feature).

Current phase = week-1 prototype (roadmap box 1): Zone 1 '초원 채석장' with hold-to-mine mining, the kg bag with weight slowdown, selling at the zone-entrance merchant, zone-1 upgrades (pickaxes 1-2, bags 1-3), and saving with ProfileStore (use the official MadStudioRoblox/ProfileStore, Apache-2.0; the doc links a fork). The gate after it is '15분 테스트': five testers play the first 15 minutes and nobody drops off. Phase-2+ systems (house, training machines and STR/SPD stats, pets and camps, portals 2-8, rebirth, gacha, passes, analytics, leaderboards) are out of scope now, but the design must leave clean hooks so they plug in later without rewrites or data migrations.

Art direction (decided): low-poly + cartoon mix — terrain, rocks and ores are angular low-poly with big facets; characters, pets and effects are exaggerated cartoon; high-saturation palette per zone; everything is built from basic Parts by re-runnable Luau build scripts (no meshes, no AI generation). Reference samples live in Studio ServerStorage.ArtReference (PickaxeSamples: block-built pickaxes at 2x display scale; StyleSamples: LowPoly / Mixed / Cartoon scenes — 'Mixed' is closest to the target).

Roblox Studio: a single instance shared by all agents (Roblox_Studio MCP tools — load them with ToolSearch; call list_roblox_studios first for the studio_id). Today the place has only Terrain, Baseplate (2048x16x2048, top surface y=0) and SpawnLocation at (0, 0.5, 0) in Workspace, ServerStorage.ArtReference, and no scripts. About 80% of Roblox players are on mobile; the audience is teens. Write all documents in Korean.`

const ARCH = (variant, emphasis, file) => `${CTX}

Role: 개발팀 lead architect, proposal ${variant}. Emphasis: ${emphasis}
Produce a complete technical architecture for the week-1 prototype that several agents can implement in parallel inside one Studio instance. Be concrete — exact names, paths and function signatures:
1. Studio hierarchy: every Folder / Script / LocalScript / ModuleScript with its path and purpose (ServerScriptService, ServerStorage, ReplicatedStorage, StarterPlayer.StarterPlayerScripts, StarterGui, Workspace map folders, asset templates). Group paths into ownership areas so parallel implementers never edit the same script.
2. Data: ProfileStore integration (store name and key format, a profile template that already holds every field listed in the doc's '기술 구조 > 저장' so later phases need no migration, session locking, autosave, release on leave, game:BindToClose, how to behave and log when Studio has API access disabled — ProfileStore mock mode), and how live state reaches clients (player attributes, leaderstats, replicated snapshots).
3. Remotes: every RemoteEvent / RemoteFunction / UnreliableRemoteEvent with direction, payload, server validation and rate limits.
4. Mining: hold-to-mine on mouse (left button), touch and gamepad R2; how the client chooses and keeps a target node; the server loop that lands hits at the pickaxe swing interval with damage = pickaxe damage (+ a hook for the STR damage bonus); shared node HP; break -> ore weight and value go into the bag; respawn 15 / 30 / 60 s by grade; a full bag stops mining; one-hit-break feedback; server checks for distance (10 studs) and cadence; behaviour on death, unequip and leaving.
5. Ore nodes: spawn points provided by the map (CollectionService tag + attributes), band composition (입구 / 중층 / 심층 shares from the doc), node templates in ReplicatedStorage, replicating HP for client HP bars.
6. Bag and movement: capacity in kg (bag tier x bonus hooks), load, the doc's exact WalkSpeed formula with STR = SPD = 0 for now, server-owned WalkSpeed, the 1-second anti-speed check with 120% tolerance (falling, respawn and teleports must not false-positive).
7. Selling at the merchant (ProximityPrompt) with hooks for the later sell multipliers (house bonus, VIP, 2x coins pass, rebirth multiplier, boosts).
8. Shop for pickaxe and bag tiers with coins (order rules, zone unlock check, equip rules), the Tool for each pickaxe tier built from asset templates, and the starting state (낡은 곡괭이, 작은 주머니 10 kg, coins).
9. First 15 minutes: a minimal objective/quest + arrow system covering the doc's early steps that exist in week 1 (first rock, first sale, 천 가방, 돌 곡괭이, 가죽 가방, copper in the deep band), tutorial rewards about 100 coins in total.
10. Analytics hooks as no-op stubs named after the doc's AnalyticsService events, plus logging conventions.
11. Conventions: Luau type annotations (--!strict where practical), module patterns, naming, a Strings module (Korean and English), no magic numbers (everything from a Config module at ReplicatedStorage.Shared.Config).
12. Test plan for the QA agent: what to verify in a playtest, debug/self-test entry points that can be driven with execute_luau in the Server datamodel, and how to test saving in Studio.
Write the document to ${file} (create folders as needed). This is a design step: use Studio tools read-only, do not change Studio, do not commit. Return the file path, a short Korean summary and open questions.`

const CONFIG = `${CTX}

Role: 개발팀 balance/config engineer. Build the single source-of-truth Config module.
1. Read the whole design doc and ${ROOT}\\sim\\balance.py (also rebirth.py and stepup.py). Run them if useful with: python -I "<file>" (they are our own files).
2. Write a Luau ModuleScript to ${FILES.config} (create folders) containing every number and table in the doc, not only zone 1: zones (8, Korean names + English ids), portal cost and required total Lv, ores (24: value / HP / weight) and grade multipliers, depth bands (distance and grade shares), respawn times, mining range 10 studs, pickaxes (16: name, damage, swing interval, price, unlock zone), rare pickaxe grades (damage multiplier, double-drop chance, effects, duplicate +5% up to 5), bags (14), the movement formula constants, stats (XP curve, STR damage bonus), training machines (XP rate and cost per level, growth factors, max level by house level), machine speed multipliers (8 tiers), house levels (8), pets (grades, bag bonus, auto-mine power, zone scaling, premium rule), coin egg prices per zone and rates, camp rules, step-up gacha for both banners (steps, prices, guarantees, rates, pity 50), game passes and developer products (names, prices, effects; asset IDs as 0 placeholders), rebirth (stars 1-10 plus the 11+ rule) and token tree, endless abyss rules, retention rewards, tutorial reward total, server size 8, anti-speed tolerance 1.2, first-15-minutes targets.
   Use exported Luau types, Korean display names plus English ids, comments that cite the doc section. Add Config.validate(): returns a list of problems — every probability table must sum to exactly 100%, tiers must be monotonic, required fields present.
3. Cross-check the doc's tables against sim/balance.py (rounding, formulas). List every mismatch with both values and the one you used (default: the doc's table). Write the notes in Korean to ${FILES.configNotes}.
Design step: do not change Studio, do not commit. Return the paths, the mismatches and a short summary.`

const LEVEL = `${CTX}

Role: 디자인팀 level designer. Design the Zone 1 '초원 채석장' prototype map so the week-1 build can be implemented exactly from your spec. Use stud coordinates relative to the existing SpawnLocation (0, 0.5, 0) and Baseplate top y = 0. Cover:
1. Layout: entrance plaza (spawn, sell merchant stall + NPC, a temporary pickaxe/bag shop stall because the player house only arrives in phase 2, zone sign), the quarry extending away from the entrance with the three depth bands around 50 / 130 / 240 studs walking distance (the doc gives average distance from the entrance), paths, natural boundaries (cliffs, fences) that keep players in bounds, landmarks for orientation, and where the locked Zone-2 portal placeholder and the future central plaza with 8 house plots will attach in phase 2 without rebuilding.
2. Ore nodes: number of spawn points per band for an 8-player server with respawn 15 / 30 / 60 s (justify with a rough supply/demand estimate from the doc's numbers), spacing, and the CollectionService contract — propose tag 'OreSpawn' with attributes Band = 'Entrance' | 'Middle' | 'Deep' and state the final contract clearly. Visual spec of the node model per ore (돌 / 석탄 / 구리: low-poly faceted chunk, colour, glow for rare, size by grade), HP bar placement, cartoon break effects (popping numbers, squash, debris) and the one-hit-break emphasis.
3. Pickaxe Tools for tier 1 낡은 곡괭이 and tier 2 돌 곡괭이 at hand scale (Tool with Handle, block-built, part list with sizes and colours; ServerStorage.ArtReference.PickaxeSamples.Sample1_BlockPickaxe is a 2x display model you can inspect), plus the visual progression rule for later tiers (gold trim -> glow -> particles).
4. Palette for zone 1 (high saturation, low-poly + cartoon mix), lighting / atmosphere / sky settings.
5. Mobile performance budget (part counts, CastShadow off for small parts, everything anchored, no unions or meshes) and how the build is scripted: one re-runnable Luau build script per kit, to be stored in the design repo under build/.
6. A top-down ASCII map or coordinate table.
Write it to ${FILES.level} (create folders). Design step: Studio read-only (you may inspect ServerStorage.ArtReference), do not commit. Return the file path, a short Korean summary and open questions.`

const UI = `${CTX}

Role: 디자인팀 UI/UX designer, mobile first. Specify the week-1 UI so implementers can build it in StarterGui without guessing: HUD layout for phone landscape (safe areas, thumb zones) and PC; coin counter; bag bar (kg / capacity, colour states, full state); hold-to-mine control (PC left-button hold; for mobile choose between hold-anywhere and a big mine button and justify; gamepad R2); on-node HP bar; the '가방 가득' toast plus a guidance arrow or beam to the merchant; sell feedback (+coins, count-up); shop UI for pickaxes and bags (cards with name, damage / interval or capacity, price, buy / equipped / locked states, next-upgrade highlight); first-15-minutes objective tracker for the doc's early steps that exist in week 1, with an arrow to the first rock; settings with a low-effects toggle placeholder. Visual style: cartoon UI that matches the low-poly + cartoon art (rounded panels, bold outlines, high contrast), Hangul-capable fonts, sizes in scale + offset with UIScale / UIAspectRatioConstraint. Provide a Strings table (key -> Korean, English). Name every ScreenGui / Frame and give the hierarchy, which client controller owns it and what state it reads (attributes or remotes).
Write it to ${FILES.ui} (create folders). Design step: do not change Studio, do not commit. Return the file path, a short Korean summary and open questions.`

const DEPT_SKILLS = `개발팀: Superpowers(설계·구현·검증), Context7(최신 공식 문서), MCP Builder(외부 툴 연결), Skill Creator(반복 업무화), Webapp Testing(화면 자동 검수), Claude-Mem(장기 기억)
디자인팀: UI UX Pro Max(화면 설계), Taste(취향 교정), Frontend Design(UI 구현), Transitions(모션), Web Artifacts(프로토타입), Brand Guidelines(브랜드 통일)
마케팅팀: Copywriting(고전환 카피), AI SEO(검색 노출), CRO(전환율 개선), Ad Creative(광고 소재), Customer Research(고객 분석), Lead Magnets(무료 자료집)
소셜미디어: Post Writer(채널별 원고), Profile Optimizer(프로필 개편), Reels Scripting(릴스 대본), Hook Generator(첫 줄 생성), Voice Builder(말투 유지), YouTube Thumbnail(썸네일 점검)
재무팀: Financial Statements(손익 정리), Journal Entry(장부 분개), Reconciliation(정산 대조), Variance Analysis(변동 원인), Audit Support(증빙 점검), Close Management(월말 마감)
영업·비즈니스: Cash Flow Snapshot(현금 스냅샷), Invoice Chase(미수금 안내), Plan Payroll(지출 계획), Margin Analyzer(마진 계산), Tax Prep(세무 준비), Run Campaign(캠페인 실행)
법무팀: Review Contract(계약서 검토), Triage NDA(NDA 점검), Compliance Check(규정 체크), Legal Risk Assessment(위험도 분류), Vendor Check(거래처 검증), Signature Request(서명 안내)`

const NOTION = `Role: PM office assistant (a light task). Set up the company's Notion HQ for SimpleMinerTycoon in the connected Notion workspace. Load the Notion MCP tools with ToolSearch (notion-search, notion-fetch, notion-create-pages, notion-create-database, notion-update-page). Before writing any page content, read notion://docs/notion-flavored-markdown-spec with the Notion fetch tool. Write everything in Korean.
1. Search for an existing page titled 'SimpleMinerTycoon 본사'; reuse it if found.
2. Otherwise create a private top-level page (creation_mode 'draft') titled 'SimpleMinerTycoon 본사' with icon ⛏️ and a short intro: CEO 안정민, PM·총괄 Claude (Opus 5.5 최대 추론), GitHub org https://github.com/SimpleMinerTycoon with private repos hq / dev / design, current phase = 1주차 프로토타입 (2026-11-09 시작), the design doc lives in the hq repo (docs/SimpleMinerTycoon_기획안.md).
3. Under it create pages:
   - '조직도와 역할': a table of PM + 7 departments with role, the 6 core skills below, and model (PM: Opus 5.5 최대 추론; 개발·디자인 제작: Sonnet 5.5 최대 추론; 마케팅·소셜미디어·재무·영업/비즈니스·법무 and light document work: Sonnet 5.5 보통 추론).
   - '로드맵': the 5 phases and 4 gates from the design doc (${DOC}, section '개발 로드맵과 리스크'); mark 1주차 프로토타입 as current.
   - '의사결정 로그': dated entries — 2026-11-08 곡괭이 등 아이템은 블록 조립으로 제작(AI 메시 생성은 모양 제어가 어려워 제외) / 2026-11-09 CEO 기획안 v0.1을 기획 원본으로 채택 / 2026-11-09 아트 스타일 로우폴리·카툰 믹스 확정 / 2026-11-09 회사 운영 체계 시작(부서 7개 + PM, 모델 배정, GitHub 비공개 레포, 노션 본사) / 2026-11-09 저장 라이브러리는 공식 ProfileStore(MadStudioRoblox, Apache-2.0) 사용(기획안 링크는 포크).
   - '부서': a container page for department reports (leave a one-line intro).
4. Under HQ create a database '작업 보드' with properties: 이름 (title), 부서 (select: PM, 개발, 디자인, 마케팅, 소셜미디어, 재무, 영업·비즈니스, 법무, CEO), 상태 (status: 할 일 / 진행 중 / 검토 / 완료), 단계 (select: 1주차 프로토타입, 2~3주차 출시 빌드, 4주차 공개 출시, 5~7주차 업데이트, 8주차 v1.0), 우선순위 (select: 높음, 보통, 낮음), 메모 (text). Add these rows (all 단계 = 1주차 프로토타입): PM 1주차 기술 계획 확정 (진행 중, 높음) / 개발 Config 모듈: 기획안 수치 전체 (진행 중, 높음) / 개발 데이터 저장: ProfileStore (할 일, 높음) / 개발 채광: 홀드 방식, 서버 판정 (할 일, 높음) / 개발 가방·무게 감속·이동속도 검사 (할 일, 높음) / 개발 판매·상점: 존1 곡괭이 1~2, 가방 1~3 (할 일, 높음) / 디자인 존1 초원 채석장 맵 (진행 중, 높음) / 디자인 광석 노드·곡괭이 모델: 블록 조립 (할 일, 높음) / 디자인 HUD·상점 UI: 모바일 우선 (진행 중, 높음) / 개발 15분 테스트 준비: 플레이테스트 오류 0 (할 일, 높음) / 법무 출시 정책 체크리스트 초안 (진행 중, 보통) / 재무 수익 모델 검토 (진행 중, 보통) / 마케팅 포지셔닝·스토어 문구 초안 (진행 중, 보통) / 소셜미디어 개발 일지 콘텐츠 계획 (진행 중, 낮음) / 영업·비즈니스 4주 출시 캠페인 일정 (진행 중, 보통) / CEO Studio 'API 서비스 접근 허용' 켜기 (할 일, 높음, 메모: 게임 설정 > 보안, 데이터 저장 테스트에 필요).
Department skills (from the CEO's department images):
${DEPT_SKILLS}
Return the URLs and IDs per the schema (taskDataSourceId = the collection:// data source id of 작업 보드).`

const DEPTS = [
  { key: 'legal', name: '법무팀', title: '법무팀 · 킥오프 보고서: 출시 정책 체크리스트', ask: "a pre-launch policy and legal checklist with a risk level per item: Roblox Terms of Use and Community Standards, the paid random items policy and PolicyService handling, rewarded-video ad eligibility (13+), privacy (we collect no personal data), Korea's 게임산업법 probability disclosure, open-source licence duties (ProfileStore Apache-2.0 notice), and the risk of borrowing from the reference games (no copying of names, assets or UI). Point out any wording in the design doc that should change." },
  { key: 'finance', name: '재무팀', title: '재무팀 · 킥오프 보고서: 수익 모델 검토', ask: "a revenue model review: product structure, net revenue per payer after the 70% share and the DevEx rate quoted in the doc, three scenarios (conservative / base / optimistic) of concurrent players and payer conversion with monthly revenue estimates, costs (hosting is free; time), a break-even view, and numbers in the doc that need checking." },
  { key: 'marketing', name: '마케팅팀', title: '마케팅팀 · 킥오프 보고서: 포지셔닝과 스토어 문구', ask: "a one-line positioning, the target (teens, mobile), store page title and description drafts in Korean and English, three icon / thumbnail concepts, CRO checkpoints for the first 15 minutes (where players may drop off and what to fix), and pre-launch to-dos." },
  { key: 'social', name: '소셜미디어', title: '소셜미디어 · 킥오프 보고서: 개발 일지 콘텐츠 계획', ask: "a 4-week devlog content calendar (Shorts / TikTok / X etc., 2-3 posts a week), 10 hook lines, a list of in-game shots to capture, and a draft profile bio. Plan only — do not post anything anywhere." },
  { key: 'business', name: '영업·비즈니스', title: '영업·비즈니스 · 킥오프 보고서: 4주 출시 캠페인', ask: "a 4-week launch campaign timeline (to-dos per week), key metrics with targets (D1 / D7 retention, first-purchase conversion, zone arrival times vs the simulation), a post-launch ops calendar (events, seasons), and a spend plan that respects the doc's minimal-ads principle." },
]
const DEPT_PROMPT = (d, parentId) => `Role: ${d.name} of SimpleMinerTycoon (a light task; CLAUDE.md '회사 운영 방식' is in your context). Read the CEO's design doc ${DOC} and focus on the sections that matter to you. Your department's core skills: ${DEPT_SKILLS.split('\n').find(l => l.startsWith(d.name.replace('팀', ''))) || d.name}.
Deliverable for the current phase (week-1 prototype -> week-4 public launch): ${d.ask}
${parentId ? `Publish it as a Notion page titled '${d.title} (2026-11-09)' under the '부서' page (page id ${parentId}). Load the Notion tools with ToolSearch and read notion://docs/notion-flavored-markdown-spec with the Notion fetch tool before writing.` : `Notion is unavailable: write it as Markdown to ${ROOT}\\docs\\departments\\${d.key}.md instead.`}
Write in Korean, concise and actionable (about two screens). No external actions: no posting, no emails, no purchases, nothing published outside Notion. Return the page URL (or file path), a 3-line summary and any asks for the PM.`

const PM_SYNTH = `${CTX}

Role: PM (총괄). Write the binding implementation plan for the week-1 prototype build. Read fully: architecture proposal A ${FILES.archA}, proposal B ${FILES.archB}, Config ${FILES.config} and its notes ${FILES.configNotes}, the Zone 1 level design ${FILES.level}, the UI/UX spec ${FILES.ui}, and the design doc. If one of them is missing, proceed without it and say so.
Decide the final architecture: pick or merge A and B with reasons, and resolve every conflict between the specs (names, tags, attributes, remotes, ownership, coordinates). Write the plan in Korean to ${FILES.plan} (create folders) with: final architecture summary; Studio hierarchy with an owner per path; interface contracts (exact remote names and payloads, CollectionService tags and attributes, module APIs with function signatures, player attributes, asset folder names); build waves; the task list; an integration and playtest checklist mapped to the '15분 테스트' gate; risks; questions for the CEO.
Tasks must be implementable by separate agents in parallel within a wave without touching each other's Studio paths. Every task gets a self-contained brief (what to build, exact Studio paths it owns, interfaces to honour, which spec sections to follow, how to self-check without a playtest via execute_luau in Edit), acceptance criteria and needsPlaytest. Wave 1 = foundation (Config into Studio, Remotes, DataService with ProfileStore vendored from the official repo with its licence, shared modules). Later waves: gameplay services, map and assets, UI. The final wave is the integration playtest by a single agent. dept is '개발' or '디자인'. Each task also mirrors its Studio scripts to ${DEV}\\src (Studio hierarchy as folders) or its build scripts to ${DESIGN}\\build, and does not commit (the PM commits). Return per the schema.`

const CRITIC = `${CTX}

Role: independent reviewer for the PM. Read the plan ${FILES.plan}, the input specs (${FILES.archA}, ${FILES.archB}, ${FILES.config}, ${FILES.configNotes}, ${FILES.level}, ${FILES.ui}) and the design doc. Find what is wrong or missing: contradictions with the doc's numbers and rules, interface mismatches between tasks, parallel tasks that would edit the same Studio paths, security holes (client trust, remote abuse, speed-check false positives), data-loss risks (ProfileStore usage, BindToClose, Studio mock), mobile UX gaps, scope creep beyond week 1, missing acceptance checks for the 15-minute gate, tasks whose briefs are not self-contained. Be concrete and default to flagging when unsure. Return the issues per the schema.`

const PM_REVISE = (issues) => `${CTX}

Role: PM (총괄). An independent reviewer raised these issues about the plan ${FILES.plan}:
${JSON.stringify(issues, null, 1)}
Fix every blocker and major issue (and minor ones where cheap) by editing the plan file in place; where you reject an issue, note why in a short '검토 반영' section of the plan. Then return the complete final plan per the schema (all tasks, not only the changed ones).`

const SPEC_SCHEMA = { type: 'object', properties: { file: { type: 'string' }, summary: { type: 'string' }, openQuestions: { type: 'array', items: { type: 'string' } } }, required: ['file', 'summary', 'openQuestions'] }
const CONFIG_SCHEMA = { type: 'object', properties: { configFile: { type: 'string' }, notesFile: { type: 'string' }, mismatches: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' } }, required: ['configFile', 'notesFile', 'mismatches', 'summary'] }
const NOTION_SCHEMA = { type: 'object', properties: { hqUrl: { type: 'string' }, hqPageId: { type: 'string' }, orgUrl: { type: 'string' }, roadmapUrl: { type: 'string' }, decisionsUrl: { type: 'string' }, decisionsPageId: { type: 'string' }, departmentsUrl: { type: 'string' }, departmentsPageId: { type: 'string' }, taskBoardUrl: { type: 'string' }, taskDataSourceId: { type: 'string' }, notes: { type: 'string' } }, required: ['hqUrl', 'hqPageId', 'departmentsPageId', 'taskBoardUrl', 'taskDataSourceId'] }
const DEPT_SCHEMA = { type: 'object', properties: { department: { type: 'string' }, url: { type: 'string' }, summary: { type: 'string' }, asksForPM: { type: 'array', items: { type: 'string' } } }, required: ['department', 'url', 'summary', 'asksForPM'] }
const TASK = { type: 'object', properties: { id: { type: 'string' }, title: { type: 'string' }, dept: { type: 'string' }, wave: { type: 'integer' }, studioPaths: { type: 'array', items: { type: 'string' } }, repoPaths: { type: 'array', items: { type: 'string' } }, dependsOn: { type: 'array', items: { type: 'string' } }, brief: { type: 'string' }, acceptance: { type: 'array', items: { type: 'string' } }, needsPlaytest: { type: 'boolean' } }, required: ['id', 'title', 'dept', 'wave', 'studioPaths', 'dependsOn', 'brief', 'acceptance', 'needsPlaytest'] }
const PLAN_SCHEMA = { type: 'object', properties: { planFile: { type: 'string' }, tasks: { type: 'array', items: TASK }, playtestChecklist: { type: 'array', items: { type: 'string' } }, userAsks: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' } }, required: ['planFile', 'tasks', 'playtestChecklist', 'userAsks', 'summary'] }
const CRITIC_SCHEMA = { type: 'object', properties: { issues: { type: 'array', items: { type: 'object', properties: { severity: { type: 'string', enum: ['blocker', 'major', 'minor'] }, issue: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'issue', 'fix'] } } }, required: ['issues'] }

phase('Setup')
const notionP = agent(NOTION, { label: 'pm-office:notion-hq', phase: 'Setup', schema: NOTION_SCHEMA, ...LIGHT_OPTS })

const SPEC_JOBS = [
  { key: 'archA', label: 'dev:architecture-A', schema: SPEC_SCHEMA, prompt: ARCH('A', 'security and robustness first — assume exploiters from day one; strict server authority, rate limits, sanity checks, clean service boundaries that will scale to 8 zones, pets and gacha.', FILES.archA) },
  { key: 'archB', label: 'dev:architecture-B', schema: SPEC_SCHEMA, prompt: ARCH('B', 'lean and fast to playable — the fewest scripts and remotes that still keep the server authoritative; simple, robust code a small team can change daily; no abstraction that week 1 does not need.', FILES.archB) },
  { key: 'config', label: 'dev:config', schema: CONFIG_SCHEMA, prompt: CONFIG },
  { key: 'level', label: 'design:zone1-level', schema: SPEC_SCHEMA, prompt: LEVEL },
  { key: 'ui', label: 'design:ui-ux', schema: SPEC_SCHEMA, prompt: UI },
]
const specsP = parallel(SPEC_JOBS.map(j => () =>
  agent(j.prompt, { label: j.label, phase: 'Design', schema: j.schema, ...DEV_OPTS }).then(r => (r ? { key: j.key, ...r } : null))))

const notion = await notionP
if (!notion) log('노션 본사 세팅 실패: 부서 보고서는 로컬 파일로 저장합니다')
const deptP = parallel(DEPTS.map(d => () =>
  agent(DEPT_PROMPT(d, notion ? notion.departmentsPageId : null), { label: 'dept:' + d.key, phase: 'Departments', schema: DEPT_SCHEMA, ...LIGHT_OPTS })))

const specs = (await specsP).filter(Boolean)
log(`설계 산출물 ${specs.length}/${SPEC_JOBS.length}개 완료: ${specs.map(s => s.key).join(', ')}`)

phase('Plan')
const plan = await agent(PM_SYNTH, { label: 'pm:plan', phase: 'Plan', schema: PLAN_SCHEMA, ...PM_OPTS })
let critique = null
let finalPlan = plan
if (plan) {
  critique = await agent(CRITIC, { label: 'pm:independent-review', phase: 'Plan', schema: CRITIC_SCHEMA, ...PM_OPTS })
  const serious = critique ? critique.issues.filter(i => i.severity !== 'minor') : []
  log(`독립 검토: 이슈 ${critique ? critique.issues.length : 0}개 (blocker/major ${serious.length}개)`)
  if (critique && critique.issues.length) {
    const revised = await agent(PM_REVISE(critique.issues), { label: 'pm:revise', phase: 'Plan', schema: PLAN_SCHEMA, ...PM_OPTS })
    if (revised) finalPlan = revised
  }
}
const depts = (await deptP).filter(Boolean)
return { notion, specs, depts, plan: finalPlan, critique }