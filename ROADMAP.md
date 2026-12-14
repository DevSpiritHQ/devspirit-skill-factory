# Roadmap

## Phase 0 — Foundation
- [x] Public MIT repository, catalog and standalone skill folders.
- [x] Context Audit beta and draft Decision Architect / Focus Guard instructions.
- [x] Minimal validation and a public contribution/security policy.
- [ ] Run user acceptance test of Context Audit against a fresh Claude Code session.
- [ ] Run behavioral tests for Decision Architect and Focus Guard.

## Phase 1 — CLI installer (planned; not released)
- [ ] Decide official npm package name after verifying availability.
- [ ] Build TypeScript CLI with `list`, `detect`, `install`, `update`, `remove`, `doctor` and `config`.
- [ ] Interactive onboarding and non-interactive machine-readable execution.
- [ ] Detect supported agent clients, allow explicit paths and per-project/global scopes.
- [ ] Security checks: manifest integrity, preview changes, backups, safe updates and rollbacks.
- [ ] Platform adapters for Claude Code, Codex, Gemini CLI and other hosts as supported.
- [ ] Installation compatibility tests on macOS, Linux and Windows.
- [ ] Only publish verified packages and documentation after testing.

## Phase 2 — Shared memory (separate project)
- [ ] Specify external knowledge API and lightweight agent integration.
- [ ] Provide offline-first memory caching and selective retrieval.
- [ ] Validate cross-provider handoff with measured token limits.

**Main objective reminder:** shared cross-agent memory is a separate project; do not let Skill Factory implementation replace that original objective.
