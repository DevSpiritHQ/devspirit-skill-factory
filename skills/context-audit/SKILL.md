---
name: context-audit
description: Read-only investigation of Claude Code startup context, MCP tools, skills, plugins, and hooks with measured optimization recommendations.
disable-model-invocation: true
---
# Context Audit
Copyright (c) 2026 DevSpirit / Idan Levian. MIT license.

This skill diagnoses context overhead. It does not automatically disable tools or change settings. Preserve desktop-to-mobile remote session continuity as a protected capability.

## Workflow
1. **Baseline**: Request a fresh session's interactive `/context` output and optionally `/mcp`. Do not claim a skill can invoke interactive slash commands automatically. Record window, tokens used, free tokens, compaction reserve, model, version, project and source. Never treat reserved or deferred tokens as currently consumed.
2. **Inventory**: Inspect available MCP metadata, scoped configuration, plugin manifests, agent/skill lists and startup hook outputs using bounded, read-only methods. Prefer provided diagnostics over scanning private folders. Do not execute each MCP tool merely to inventory tools. Protect keys, URLs containing secrets, customer data and other sensitive information.
3. **Attribution**: Separate startup schema from deferred schema, tool discovery overhead, skills, agents, hooks, instructions, and messages. Label evidence **M** measured, **E** estimated with disclosed methodology or **U** unavailable; do not double-count hook messages. Rank by *actual current-session overhead*, not theoretical total descriptions.
4. **Relevance**: Compare each component against the user's workflows. Classify KEEP, PROJECT_SCOPE, DEFER_IF_SUPPORTED, TRIM, DISABLE_CANDIDATE, INVESTIGATE. Never assume an unfamiliar tool is unused; ask when relevance cannot be established.
5. **Suggestions**: For each opportunity state expected saving (or unknown), evidence, compatibility prerequisites, risks, effort, rollback and a validation test. Protect remote/mobile continuity. Verify version-dependent steps against authoritative documentation when available. Do not promise that managed tools support per-tool deferral.
6. **Deliverables**: Save `context-audit.md` and `context-audit.json` to a safe writable location, avoiding overwrites. Keep chat output concise, ideally under 800 tokens. Use structured JSON keys `baseline`, `servers`, `skills`, `agents`, `hooks`, `recommendations`, `limitations`, `validation`. Ask which recommendation IDs to apply; nothing changes without approval.
7. **Apply only when authorized**: Back up editable settings, change one group at a time, re-measure with a fresh comparable session and test affected functionality. If savings cannot be measured, say so. Revert regressions using the approved backup.

## Efficiency constraints
No SessionStart hook, new MCP server or external model is required. Minimize tool usage and avoid loading irrelevant content. If data is inaccessible, report it rather than inventing metrics. Never export private reports into a public repo.
