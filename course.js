window.COURSE = {
  "title": [
    "让本地助手可靠地交接 Linux 任务",
    "Hand off Linux tasks from a local agent"
  ],
  "kicker": [
    "输入与结果",
    "Inputs and outcomes"
  ],
  "lead": [
    "在 Windows 保留你的开发助手，用 PowerShell 和 OpenSSH 把已授权的任务交给 Linux。先在本机看清脚本的换行与编码，再从结构化回执判断操作是否需要复核。",
    "Keep the assistant on Windows. PowerShell and OpenSSH carry approved tasks to Linux. Preview the script’s encoding and line endings locally and read the structured result before deciding what to verify."
  ],
  "heading": [
    "按现象找到要核对的地方",
    "Find the right check for a symptom"
  ],
  "search": [
    "选一个问题，拿到源文件位置、离线命令和给助手的任务说明。",
    "Get the source line, local command and a task brief for your assistant."
  ],
  "placeholder": [
    "如 中文、超时、输出截断",
    "Try UTF-8, timeout or truncation"
  ],
  "sourceTitle": [
    "这些结果来自哪里？",
    "Where did the examples come from?"
  ],
  "source": [
    "五组结果来自 Windows 上的本地 PowerShell 7.7.0 子进程。示例别名只用来标记回执。入口和两种语言的说明都在源码仓。",
    "Five examples came from local PowerShell 7.7.0 processes on Windows. The demo alias labels the results. The source checkout contains the skill and both languages."
  ],
  "rights": [
    "代码和文档采用 MIT 许可。OpenSSH、PowerShell 和引用资料沿用各自许可。",
    "MIT for this project. OpenSSH, PowerShell and referenced projects retain their licenses."
  ],
  "limits": [
    "离线预览只核对文本，无法断定语法、授权、远端是否执行或业务结果。旧版 Linux 测试另有记录。",
    "The local preview checks text only. Verify syntax, permissions, remote execution and outcomes separately. Historical Linux checks are documented for the earlier version."
  ],
  "guard": [
    "只用公开样例和隔离目录。保留现有配置，不读取凭据、不发起连接、不重放操作。",
    "Use public samples and temporary folders. Preserve configuration. Leave credentials untouched and avoid any connection or replay."
  ],
  "name": "PowerShell SSH Bridge",
  "repo": "https://github.com/yuxuan6426/pwsh-ssh-bridge",
  "drill": false,
  "first": "preview",
  "runtime": "Python 3.10+",
  "docs": [
    "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/README.zh-CN.md",
    "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/README.md"
  ],
  "maintain": "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/AGENTS.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "sample": {
    "schemaVersion": 1,
    "operation": "preview",
    "outcome": "previewed",
    "networkTested": false,
    "executed": false,
    "inputBytes": 41,
    "crlfCount": 1,
    "bareCRCount": 0,
    "finalLFAdded": true,
    "lineCount": 2,
    "utf8Bytes": 41,
    "scriptText": "title='报告 01'\nprintf '%s\\n' \"$title\"\n"
  },
  "runs": [
    {
      "id": "ok",
      "result": {
        "schemaVersion": 1,
        "operation": "exec",
        "targetAlias": "demo-local",
        "outcome": "completed",
        "transportExitCode": 0,
        "timedOut": false,
        "elapsedMs": 514,
        "stdout": "report 01\r\n",
        "stderr": "",
        "stdoutChars": 11,
        "stderrChars": 0,
        "outputTruncated": false,
        "automaticRetry": false
      }
    },
    {
      "id": "failure",
      "result": {
        "schemaVersion": 1,
        "operation": "exec",
        "targetAlias": "demo-local",
        "outcome": "failed",
        "transportExitCode": 7,
        "timedOut": false,
        "elapsedMs": 530,
        "stdout": "",
        "stderr": "missing example input\r\n",
        "stdoutChars": 0,
        "stderrChars": 23,
        "outputTruncated": false,
        "automaticRetry": false
      }
    },
    {
      "id": "unknown",
      "result": {
        "schemaVersion": 1,
        "operation": "exec",
        "targetAlias": "demo-local",
        "outcome": "unknown",
        "transportExitCode": 255,
        "timedOut": false,
        "elapsedMs": 509,
        "stdout": "",
        "stderr": "",
        "stdoutChars": 0,
        "stderrChars": 0,
        "outputTruncated": false,
        "automaticRetry": false
      }
    },
    {
      "id": "timeout",
      "result": {
        "schemaVersion": 1,
        "operation": "exec",
        "targetAlias": "demo-local",
        "outcome": "unknown",
        "transportExitCode": -1,
        "timedOut": true,
        "elapsedMs": 1055,
        "stdout": "",
        "stderr": "",
        "stdoutChars": 0,
        "stderrChars": 0,
        "outputTruncated": false,
        "automaticRetry": false
      }
    },
    {
      "id": "long",
      "result": {
        "schemaVersion": 1,
        "operation": "exec",
        "targetAlias": "demo-local",
        "outcome": "completed",
        "transportExitCode": 0,
        "timedOut": false,
        "elapsedMs": 513,
        "stdout": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "stderr": "",
        "stdoutChars": 1026,
        "stderrChars": 0,
        "outputTruncated": true,
        "automaticRetry": false
      }
    }
  ]
};
