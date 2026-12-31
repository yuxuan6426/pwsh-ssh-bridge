<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="PowerShell SSH Bridge — 从 Windows 本地助手经 PowerShell 7 与 OpenSSH 安全交接 Linux 任务" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/pwsh-ssh-bridge/">在线编码预检与回执台</a> · <a href="SKILL.md">技能入口 (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Windows -> Linux" src="https://img.shields.io/badge/Bridge-Windows%20PS7%20%E2%86%92%20OpenSSH%20%E2%86%92%20Linux-C2410C?style=flat-square" />
  <img alt="UTF-8 Stdin" src="https://img.shields.io/badge/Encoding-UTF--8%20%C2%B7%20CRLF%E2%86%92LF-1E3A5F?style=flat-square" />
  <img alt="Python Stdlib" src="https://img.shields.io/badge/Build-Python%203.10%2B%20Stdlib-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「把开发助手与凭据留在 Windows，经 PowerShell 7 与标准 OpenSSH 把已授权任务可靠交给 Linux。」**
>
> **跨 Windows → Linux 遥控执行命令，最容易在多层引号转义、UTF-8 中文乱码、CRLF 换行和网络超时后“不知道到底跑没跑成”这四件事上翻车。**

**PowerShell SSH Bridge（`pwsh-ssh-bridge`）** 无需在远端服务器常驻任何代理：发送前先在本机用 `Show-BridgeInput.ps1` 预检编码与换行，通过 `stdin` 传递脚本避免引号破坏，并返回有大小限制的 5 类结构化回执，明确区分成功、非零退出、超时与结果不确定。

## 为什么要用它？你能直接获得的 4 个好处

- **1. Windows 引号与 CRLF 把远端 Bash 搞崩 → 发送前本地 UTF-8 预检**
  通过标准输入传递远端脚本，自动规范 `CRLF → LF` 并保真中文与引号（离线样例 `41 B` 零联网可验）。
- **2. 超时或断线后分不清命令有没有生效 → 5 类显式结构化回执**
  有界输出明确标出超时与结果不确定，避免盲目重跑破坏状态。
- **3. 担心在生产服务器装重型 Agent 或传私钥 → 零远端常驻、凭据留本机**
  仅依赖标准 Windows OpenSSH 与 Linux `sshd`，可选本地回环 `-L` 隧道，凭据与权限审批全留 Windows 本机。
- **4. 换机器安装难验证来源完整性 → 独立发布 ZIP + SHA256SUMS**
  纯 Python 3.10+ 标准库构建与安装器，支持从源码或 [Releases](https://github.com/yuxuan6426/pwsh-ssh-bridge/releases) 核验安装至 `$HOME/.agents/skills`。

## AI-Native 一键接入（复制给任意 Coding Agent）

```text
请使用 https://github.com/yuxuan6426/pwsh-ssh-bridge 的本地副本完成离线编码预览复核或接入我的 Linux 连接。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/pwsh-ssh-bridge
- 代理约定：https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/AGENTS.md
- 技能入口：https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/SKILL.md
- 中文使用指引：https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/references/guide.zh-CN.md

【执行步骤】
1. 克隆仓库并阅读 AGENTS.md（保留现有配置，不读取凭据、不发起未授权连接）。
2. 先运行离线编码预检（无需服务器或密钥）：
   python dev/reuse.py show preview
   pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText
3. 核对首行换行、最后一行与中文内容，解释为何输入输出均为 41 字节（两个 LF，networkTested 与 executed 均为 false）。
4. 如需正式安装至宿主目录，运行 python dev/install.py --destination "$HOME/.agents/skills/pwsh-ssh-bridge"（确保目标为新目录，避免同名重复安装）。
```

## 它是怎么运转的？（编码预检、STDIN 传输与回执闭环）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="从本地 UTF-8 与换行预检、独立核验主机指纹、OpenSSH stdin 传输到 5 类结构化回执核验闭环" src="docs/assets/workflow-zh-light.svg" width="92%" />
  </picture>
</p>

1. **观察并预检本机输入**：核对当前账户、PowerShell 7.2+ 与 OpenSSH，必要时先用 [在线编码预检台](https://yuxuan6426.github.io/pwsh-ssh-bridge/) 或 `Show-BridgeInput.ps1` 核对字节。
2. **独立核验并按需建连**：通过可信渠道确认远端主机指纹，用 `stdin` 传递脚本文本并仅在需要时建立本地回环 `-L` 隧道（[双端配置](references/setup.zh-CN.md) · [操作指南](references/operations.zh-CN.md)）。
3. **读懂五类结构化结果**：每次远端调用返回有界结构化结果，遇到超时或不确定状态转入人工核查（[故障诊断](references/troubleshooting.zh-CN.md)）。

## 3 分钟亲自上手

```powershell
git clone https://github.com/yuxuan6426/pwsh-ssh-bridge.git
cd pwsh-ssh-bridge

# 1. 零网络离线预检脚本编码与换行（41 字节，双 LF）
pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText

# 2. 源码自检与单元测试（Python 3.10+ 仅标准库）
python dev/build.py --check
python -m unittest discover -s dev -p 'test_*.py' -v

# 3. 安装至新目标技能目录
python dev/install.py --destination "$HOME/.agents/skills/pwsh-ssh-bridge"
```

## 文档导航

- **[SKILL.md](SKILL.md)** · **[references/guide.zh-CN.md](references/guide.zh-CN.md)** — 技能入口与中文完整使用指引
- **[references/setup.zh-CN.md](references/setup.zh-CN.md)** · **[references/operations.zh-CN.md](references/operations.zh-CN.md)** · **[references/troubleshooting.zh-CN.md](references/troubleshooting.zh-CN.md)** — 双端配置、日常操作与排障
- **[references/verification.zh-CN.md](references/verification.zh-CN.md)** · **[references/case-study.zh-CN.md](references/case-study.zh-CN.md)** · **[references/research.zh-CN.md](references/research.zh-CN.md)** — 验证记录、脱敏实战案例与研究来源
- **[docs/development.zh-CN.md](docs/development.zh-CN.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — 开发构建指南与 Agent 机器索引
- **发布包与生态**：[GitHub Releases](https://github.com/yuxuan6426/pwsh-ssh-bridge/releases) · **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**

## 开源协议

基于 **[MIT License](LICENSE)** 开源。
