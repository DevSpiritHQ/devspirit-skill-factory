# DevSpirit Skills CLI — specification (not implemented)

A future TypeScript-based, interactive or scriptable installer. Potential package name `@devspirit/skills` is **not verified or registered**.

## Human workflow
Welcome screen → local compatible-agent detection → select category/skills → choose target hosts → select project/global install → preview file changes → confirm → verify results.

## Commands
`list`, `detect`, `install`, `update`, `remove`, `doctor`, `config`.

## Technical requirements
- Modular host adapters, capability matrix, explicit path overrides.
- No silent changes to `CLAUDE.md`, `AGENTS.md`, or other global instruction files.
- Noninteractive flags and JSON output for automation; clear errors and exit codes.
- Verify sources and checksums where applicable; do not blindly run repository scripts.
- Atomic writes, backups, conflict resolution, rollback and offline handling.
- Test macOS/Linux/Windows, multiple host versions and a clean uninstall.

Do not advertise NPX installation until a package has actually been published.
