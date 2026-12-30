# Changelog

## 0.3.0 - 2026-12-30

### Added

- Linux support. Orca uses `~/.config/orca` unless `XDG_CONFIG_HOME` is an absolute path.
  Tab discovery checks process names in batches and reads environments only for exact `claude` matches.
  Move matches the full `ORCA_TERMINAL_HANDLE` entry. Windows remains unsupported. [PR #6][pr-6]

### Fixed

- Keep the accounts panel usable when two Claude processes share a terminal.
  The panel shows one row and explains why Move is unavailable.
  [PR #3][pr-3]

### Changed

- Warn in assigned workspaces that Chat and Chat workers use Orca's account setting.
  Document how to reuse a verified terminal for orchestration. [Issue #5][issue-5], [PR #7][pr-7]
- Added regression coverage for Claude-only process environment reads,
  including when no Claude process is running. [PR #4][pr-4]

## 0.2.1 - 2026-11-16

### Fixed

- Limit process environment reads to Claude PIDs discovered by name.
  [Issue #1][issue-1]

[pr-3]: https://github.com/AnhVanGiang/orca-agent-accounts/pull/3
[pr-4]: https://github.com/AnhVanGiang/orca-agent-accounts/pull/4
[pr-6]: https://github.com/AnhVanGiang/orca-agent-accounts/pull/6
[pr-7]: https://github.com/AnhVanGiang/orca-agent-accounts/pull/7
[issue-1]: https://github.com/AnhVanGiang/orca-agent-accounts/issues/1
[issue-5]: https://github.com/AnhVanGiang/orca-agent-accounts/issues/5
