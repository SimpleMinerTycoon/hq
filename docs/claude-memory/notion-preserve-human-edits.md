---
name: notion-preserve-human-edits
description: "Before an agent rewrites a Notion page, check its version history for the CEO's own edits (e.g. approval checkmarks) and keep them"
metadata:
  node_type: memory
  type: feedback
  originSessionId: cf993e27-f72d-4a60-9045-d8c348e96f9b
  modified: 2026-11-10T04:14:01.521Z
---

On 2026-11-10 a Notion-fix agent rewrote the CEO approval checklist. The CEO had checked 8 items themselves at 09:55, and the agent cleared those checks as "old checks". The PM found this with the Notion version history (`notion-get-version-changes`: CEO edits show a contributor with no `source: mcp`), restored the checks, and noted it on the page.

**Why:** Checkmarks and answers on approval pages are the CEO's decisions. Silently erasing them loses approvals and wastes the CEO's time.

**How to apply:**
- Every prompt that edits Notion must say: "Before editing, look at the page's recent version changes for direct human edits. Never remove or uncheck what a person wrote or checked. Rewrite around it, or report it."
- Before rewriting a checklist, carry the existing check states over to the matching new items.
- After any agent edits Notion, check the version history for human edits that came before it.

Related: [[ceo-delegates-decisions]].
