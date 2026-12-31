<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="PowerShell SSH Bridge — Hand Off Linux Tasks From a Local Windows Agent Over PowerShell 7 and OpenSSH" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/pwsh-ssh-bridge/?lang=en">Interactive Preview &amp; Outcomes</a> · <a href="SKILL.md">Skill Entry (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Windows -> Linux" src="https://img.shields.io/badge/Bridge-Windows%20PS7%20%E2%86%92%20OpenSSH%20%E2%86%92%20Linux-C2410C?style=flat-square" />
  <img alt="UTF-8 Stdin" src="https://img.shields.io/badge/Encoding-UTF--8%20%C2%B7%20CRLF%E2%86%92LF-1E3A5F?style=flat-square" />
  <img alt="Python Stdlib" src="https://img.shields.io/badge/Build-Python%203.10%2B%20Stdlib-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Keep your coding agent and credentials on Windows; let PowerShell 7 and OpenSSH carry approved tasks cleanly to Linux."**
>
> **Remote Linux execution from Windows routinely breaks on nested shell quoting, UTF-8 corruption, CRLF line endings, and ambiguous timeouts.**

**PowerShell SSH Bridge (`pwsh-ssh-bridge`)** needs no remote daemon: preview UTF-8 and line endings locally with `Show-BridgeInput.ps1`, pipe scripts over `stdin` to avoid quoting failures, and inspect five explicit bounded outcomes before deciding what to verify.

## Why Use It? Four Concrete Benefits

- **1. Nested Windows quotes & CRLF break remote Bash → Local UTF-8 preview & stdin pipe**
  Normalizes `CRLF → LF` and preserves non-ASCII text and quotes over `stdin` (41-byte offline fixture verifiable with zero network).
- **2. Timeouts leave remote state ambiguous → Five explicit bounded outcomes**
  Distinguishes success, non-zero exit, auth/connect failure, timeout, and unknown outcomes cleanly.
- **3. Avoid installing agents or keys on servers → Zero remote daemon, local credentials**
  Uses standard Windows OpenSSH, Linux `sshd`, and optional loopback `-L` forwarding while keeping credentials and approvals strictly local.
- **4. Verifiable clean installs → Stdlib installer + SHA256SUMS releases**
  Built and tested with Python 3.10+ stdlib only; installs cleanly into `$HOME/.agents/skills/pwsh-ssh-bridge`.

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Use a local checkout of https://github.com/yuxuan6426/pwsh-ssh-bridge to run the offline preview check or bridge approved Linux tasks.

[Reference Paths]
- Repository: https://github.com/yuxuan6426/pwsh-ssh-bridge
- Agent Rules: https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/AGENTS.md
- Skill Entry: https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/SKILL.md
- Operations Guide: https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/references/operations.md

[Steps]
1. Read AGENTS.md, preserve local configs, and leave credentials untouched.
2. Run the offline preview check (zero network, no SSH profile required):
   python dev/reuse.py show preview
   pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText
3. Inspect the UTF-8 text and line endings (41 bytes in and out, two LF characters, networkTested: false, executed: false).
4. To install from source into a new skill directory, run: python dev/install.py --destination "$HOME/.agents/skills/pwsh-ssh-bridge".
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Preview script encoding locally, verify SSH host identity, pipe over OpenSSH stdin, and read bounded outcomes" src="docs/assets/workflow-en-light.svg" width="92%" />
  </picture>
</p>

1. **Observe & Preview**: Check local tools and preview script bytes locally or in the [interactive preview lab](https://yuxuan6426.github.io/pwsh-ssh-bridge/?lang=en).
2. **Verify & Transport**: Confirm host keys out-of-band and pipe scripts through `stdin` with optional loopback `-L` tunnels ([setup.md](references/setup.md) · [operations.md](references/operations.md)).
3. **Structured Receipts**: Inspect bounded results across five explicit outcomes and resolve errors via [troubleshooting.md](references/troubleshooting.md).

## 3-Minute Quickstart

```powershell
git clone https://github.com/yuxuan6426/pwsh-ssh-bridge.git
cd pwsh-ssh-bridge
pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText
python dev/build.py --check
python -m unittest discover -s dev -p 'test_*.py' -v
```

## Documentation & Ecosystem

- **[SKILL.md](SKILL.md)** · **[references/setup.md](references/setup.md)** · **[references/operations.md](references/operations.md)** · **[references/troubleshooting.md](references/troubleshooting.md)** — Skill entry, setup, operations & troubleshooting
- **[references/verification.md](references/verification.md)** · **[references/case-study.md](references/case-study.md)** · **[references/research.md](references/research.md)** — Tested scope, anonymized case & attribution
- **[docs/development.md](docs/development.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — Development build guide & machine lookup
- **Releases & Ecosystem**: [GitHub Releases](https://github.com/yuxuan6426/pwsh-ssh-bridge/releases) · **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**

## License

Released under the **[MIT License](LICENSE)**.
