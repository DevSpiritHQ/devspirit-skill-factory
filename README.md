# DevSpirit Skill Factory

Open-source, context-efficient skills for AI assistants and coding agents.

> Maintained by DevSpirit. MIT licensed. Skills are prompt-based workflows, not autonomous guarantees.

## Catalog

| Skill | Status | Purpose |
| --- | --- | --- |
| [Context Audit](skills/context-audit/) | Beta / unverified on target installations | Read-only audit of Claude Code context startup costs, MCP tools, skills and hooks. |
| [Decision Architect](skills/decision-architect/) | Experimental | Research-first, non-sycophantic, domain-adaptive planning and decision making. |
| [Focus Guard](skills/focus-guard/) | Experimental | Keep the primary task visible, park diversions and support approved session handoffs where available. |

## Installation

Clone the repository and copy the desired skill folder into your agent's supported skills directory. For Claude Code, a common user-level location is `~/.claude/skills/<skill-name>/SKILL.md`; support varies by client/version. See each skill's README. The planned CLI is **not yet implemented or published**; do not run or trust a similarly named npm package as official.

## Principles

1. Minimal always-loaded instructions; load supporting documents only as needed.
2. No unauthorized changes, tool disabling or session creation.
3. Keep reports separate from prompts, preserve provenance and never publish user data.
4. Prefer portable Markdown; use platform adapters only where needed.
5. Test and version each skill independently.

See [ROADMAP](ROADMAP.md), [contributing](CONTRIBUTING.md), and [security](SECURITY.md).

Copyright (c) 2026 DevSpirit / Idan Levian. Licensed under MIT.
