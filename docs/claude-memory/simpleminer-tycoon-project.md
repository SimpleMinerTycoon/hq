---
name: simpleminer-tycoon-project
description: "SimpleMinerTycoon status (saved to Roblox 2026-11-08, PlaceId/GameId inside, art style decided, gameplay planning pending) and how setup problems were diagnosed"
metadata:
  node_type: memory
  type: project
  originSessionId: 0839f39f-b09d-483c-8d3b-d8f81e01f8b0
  modified: 2026-11-10T06:48:40.832Z
---

Status 2026-11-08: Claude Code ↔ Roblox Studio built-in MCP connection verified end-to-end (list_roblox_studios / get_studio_state / execute_luau / open_cloud_invoke all OK). The place is saved to Roblox under the user's own account (Roblox user shr_2w): experience and root place both named SimpleMinerTycoon, PRIVATE, PlaceId 95514498463321, GameId (universe) 10775352099 — the prerequisite for DataStore tests. Studio API access (게임 설정 > 보안) not checked yet. Design decisions accumulate in docs/GAME_DESIGN.md (first one, 2026-11-08: pickaxes are built from basic parts, tiers shown by material/color/effects; sample pickaxes sit in Workspace.PickaxeSamples). Gameplay planning not received yet; the user sends it piece by piece. Connection details live in the project CLAUDE.md. Related: [[user-profile]].

Studio work survives only if the user saves (Ctrl+S); on 2026-11-09 the place got closed unsaved and every sample built that day (block pickaxes, style scenes) vanished — keep every build/script in the dev/design repos so Studio can be rebuilt, and ask the user to save after each build wave. Watch for a stray unsaved 'Place1' (PlaceId 0) being the focused studio: check game.PlaceId before writing.

After saving, the `studio_id` changed, and the Studio-side name (list_roblox_studios `name`, MarketplaceService:GetProductInfo) kept showing the auto-generated "shr_2w의 장소: 11082026_1" although Roblox already had SimpleMinerTycoon — I wrongly told the user the save used the wrong name. Re-run list_roblox_studios instead of reusing an old id, and check real names with open_cloud_invoke GET /cloud/v2/universes/{id} (and …/places/{id}), which works with the universe:read scope.

2026-11-10 15:31: a wave-1 fix agent ran an execute_luau test with a fake clock and a fake wait that never yields, then waited on a write that really yields. The loop never ended. The Studio window still reported "Responding", but the ribbon, Explorer, Properties and viewport went blank. Every MCP call, even get_studio_state, timed out after 5 minutes. Nothing can stop such a loop, so Studio had to be force-closed. Auto-Recovery was on (5 min), but there was no recovery file under Documents\ROBLOX or %LOCALAPPDATA%\Roblox, so don't count on it. The CEO had not saved during the 2.5-hour wave, so wave 1 was rebuilt in Studio from the repo mirrors.
**How to spot and handle it:** blank Studio panels plus MCP timeouts mean a hung Luau thread. Read the last execute_luau in the newest agent transcripts. Stop the workflow before the CEO force-closes Studio (Task Manager), then rebuild from the mirrors. Every test loop needs a real os.clock() limit. Ask the CEO to save after each task passes review, not only once per wave.

**Why:** two setup pitfalls cost several round-trips. (1) Studio's login session had silently expired: the start page still greeted the user by name, but every Roblox API call returned 401 "User is not authenticated", so templates would not open and the Assistant/MCP menu was unreachable; log out → log in fixed it. (2) A running Claude desktop session does not hot-load MCP servers added with `claude mcp add`; the Studio tools only appear in a new session.
**How to apply:** when places won't open or Studio tools misbehave, grep the newest `%LOCALAPPDATA%\Roblox\logs\*Studio*_last.log` for `401` / `PlaceOpener` first. When `Roblox_Studio` tools are missing, check `claude mcp get Roblox_Studio`, then have the user open a place, turn on MCP, and start a new session.
