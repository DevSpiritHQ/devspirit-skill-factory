# Context Audit

**Status: Beta — not yet validated against every supported Claude Code environment.**

Read-only audit of startup context usage from MCP, skills, hooks, plugins and message overhead. Protects remote desktop/mobile continuity and requires approval before modifying settings.

## Use

Install this folder into `~/.claude/skills/context-audit/` when supported by your Claude Code version, start a fresh session, run `/context`, then invoke `/context-audit` and provide the diagnostic output. The slash-command invocation may vary by host/version.

The skill proposes actions; it cannot alter managed platform internals and cannot automatically execute `/context`.

## Outputs

`context-audit.md` and `context-audit.json`, stored locally, **never committed to this public repository**.
