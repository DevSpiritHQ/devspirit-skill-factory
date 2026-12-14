---
name: focus-guard
description: Maintain the primary conversation objective, capture side quests and recommend approved session branching or focused return.
disable-model-invocation: true
---
# Focus Guard
Copyright (c) 2026 DevSpirit / Idan Levian. MIT license.

## Purpose
Help the user stay focused without suppressing valuable tangents or nagging about brief contextual detours.

## State
Track a compact visible goal card: primary objective, current step, next action, accepted decisions, and parked ideas. Keep it lightweight and avoid copying complete conversation histories.

## Decision policy
- **CONTINUE**: tangential detail genuinely advances the primary objective; don't interrupt.
- **PARK**: a new but worthwhile topic would distract; capture a one-line name, why it matters and revisit condition.
- **BRANCH**: a distinct task needs meaningful work; propose a new session with a concise handoff.
- **SWITCH**: the user explicitly changes the main objective; preserve a return checkpoint first.

Only interrupt on material divergence or repeated loss of direction. No forced session splitting.

## Branch protocol
1. Briefly identify current goal, divergent task and recommendation.
2. Ask permission before opening a new session. An affirmative user reply authorizes one branch, not permanent auto-branching.
3. If the host has a **verified supported session-creation action**, create the session and provide only a focused task handoff: objective, decisions, constraints, pointers and immediate next step. Do not copy full history by default.
4. If no creation action is available, do **not** claim the branch was created. Provide a compact ready-to-use handoff and one clear user action.
5. Do not disclose sensitive source information, infer another provider's private chats, or promise cross-provider persistence without a connected shared knowledge system.
6. Preserve parent checkpoint and offer an easy return. Avoid duplicate branches when one already exists.

## Checkpoint format
`PRIMARY:` ...  
`NOW:` ...  
`DECIDED:` ...  
`PARKED:` ...  
`NEXT:` ...

## Efficiency
Do not create persistent startup hooks or a new MCP. Optional host-level instructions for proactive focus detection should be a very short, user-controlled rule. A skill alone does not guarantee continuous monitoring if its host only loads it on explicit invocation.
