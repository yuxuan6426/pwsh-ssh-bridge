# Working on PowerShell SSH Bridge

This checkout is the complete development workspace. Runtime helpers live in
`scripts/`; agent guidance lives in `SKILL.md` and `references/`. Read
`docs/development.md` (or `docs/development.zh-CN.md`) before changing behavior.

- Check the actual shell, PowerShell, Python and OpenSSH available on this machine.
  Use explicit executable arguments at shell boundaries. Run remote shell text via stdin.
- Keep public docs in English and Chinese synchronized. Preserve the distinction
  between verified behavior and adaptation guidance for other harnesses.
- Run `python dev/build.py --check`, `python -m unittest discover -s dev -p 'test_*.py'`,
  then the local PowerShell suite for runtime changes. A build-only change requires
  packaging/install tests. Record versions and results rather than claiming universal support.
- Live tests require a user-approved target and reviewed SSH profile. Read
  `tests/Test-Live.ps1` first. Do not run them automatically from CI or build steps.
- Keep credentials, target addresses, private connection notes and test captures
  outside this checkout. Use temporary fixture keys only in private scratch space.
- Retain strict host verification, bounded process output, explicit file destinations
  and no automatic replay of remote mutations. Test any change to these invariants.
- Build releases from this source with `python dev/build.py`. Update `VERSION` and
  release notes for a new release. Build and install are local operations; publishing
  to a repository or release follows the user's task authorization.

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/pwsh-ssh-bridge/)

在 Windows 保留你的开发助手，用 PowerShell 和 OpenSSH 把已授权的任务交给 Linux。先在本机看清脚本的换行与编码，再从结构化回执判断操作是否需要复核。 只用公开样例和隔离目录。保留现有配置，不读取凭据、不发起连接、不重放操作。

- Work from the repository root. Use `python dev/reuse.py list` or `python dev/reuse.py search preview`. Lookup requires Python 3.10+ only.
- Run `python dev/reuse.py show preview` for the task “Preview a two-line sample”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Use public samples and temporary folders. Preserve configuration. Leave credentials untouched and avoid any connection or replay. The local preview checks text only. Verify syntax, permissions, remote execution and outcomes separately. Historical Linux checks are documented for the earlier version.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Check both file inventories before packaging. Keep fresh destinations, host verification, stream caps and the no-retry rule.

MIT for this project. OpenSSH, PowerShell and referenced projects retain their licenses.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/pwsh-ssh-bridge/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
