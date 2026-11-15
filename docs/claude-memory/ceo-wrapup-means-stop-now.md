---
name: ceo-wrapup-means-stop-now
description: "When the CEO says \"작업 마무리지어\", \"작업 중단해\" or \"다음에 이어서하자\", they are done for now (usually about to shut down the PC). Stop running work within minutes and back up; don't wait for workflows to finish."
metadata:
  node_type: memory
  type: feedback
  originSessionId: cf993e27-f72d-4a60-9045-d8c348e96f9b
  modified: 2026-11-10T08:35:25.309Z
---

The CEO's "작업 마무리지어" or "작업 중단해" means "I'm about to shut down or leave, so stop now". It does not mean "wait for the running workflow to finish, then commit".

**Why:** On 2026-11-10 around 17:12, the CEO said "복구 워크플로만 진행하고 깃에 올릴 거 있으면 올리고 작업 마무리지어". I read it as "let the workflow finish, then commit". About 20 minutes later the CEO said "컴퓨터 꺼야해서 마무리 지으라는 뜻이었는데 아직도 작업중이야?"

**How to apply:**
- First, say how long the remaining work will take.
- If it will take more than about 5 minutes:
  1. Stop the workflow.
  2. Commit the changed files in all four repos as an "interrupted snapshot" and push them.
  3. Write in HANDOFF where the work stopped and how to continue it.
- If Studio has unsaved work, deal with it before the PC goes off. Since 2026-11-14 the PM can save with the `save_place` tool (CEO approved). If the tool returns `NeedsUserAction`, ask the CEO to press Ctrl+S. If the work is unverified, say so and record it in HANDOFF.
- End by clearly telling the CEO they can turn off the PC.

- "다음에 이어서하자" is the same kind of signal (2026-11-15 16:49). I had asked whether to run a Studio-modifying fix step that evening; the CEO answered with this instead of picking an option. I stopped the read-only preflight that had been running for 11 minutes, confirmed the four repos and Studio had nothing unsaved, updated HANDOFF and ended the turn. That it means "done for the day" is my reading; the CEO did not say why.

Related: [[simpleminer-tycoon-project]], [[ceo-delegates-decisions]], [[evening-long-runs-ask-first]]
