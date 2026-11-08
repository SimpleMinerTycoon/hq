---
name: visual-samples-before-decisions
description: User settles look/style questions by viewing concrete Studio samples sent as screenshots in chat
metadata:
  node_type: memory
  type: feedback
  originSessionId: cf993e27-f72d-4a60-9045-d8c348e96f9b
  modified: 2026-11-08T14:23:25.947Z
---

When a visual or style choice is open, build quick samples in Studio and send screenshots in chat; the user decides from those rather than from descriptions.

**Why:** on 2026-11-08 the user asked for a block-built vs AI-generated pickaxe comparison, then for more block variants (final tier, fire, dark-aura scythe), and approved the block style only after seeing them.
**How to apply:** offer a sample when describing options for how something should look. Put samples on labeled pedestals in a Workspace folder, capture with `screen_capture` (camera_position/look_at_position for close-ups), copy the image from the session's tool-results folder into the scratchpad and send it with SendUserFile. A blank white capture (only the view cube showing) means the Studio window is minimized; confirm with a PowerShell user32 IsIconic check on the RobloxStudioBeta process and ask the user to restore the window. Don't restore it yourself: stealing focus can send their keystrokes into Studio. Related: [[user-profile]], [[simpleminer-tycoon-project]].
