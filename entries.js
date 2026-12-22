window.ENTRIES = [
  {
    "id": "preview",
    "title": "本地预览两行脚本",
    "en": "Preview a two-line sample",
    "path": "scripts/Show-BridgeInput.ps1",
    "anchor": "$normalized = ConvertTo-BridgeScriptText",
    "tags": [
      "中文",
      "换行",
      "预览",
      "UTF-8",
      "stdin",
      "preview"
    ],
    "evidence": [
      "预览与执行使用同一段脚本文本处理逻辑。",
      "Preview and execution share the same script normalization."
    ],
    "request": [
      "只运行内置的离线预览。核对首行末尾、最后一行和中文，解释两个字节数为什么一样。",
      "Run only the built-in preview. Inspect the first line ending, the last line and Chinese text. Explain the equal byte counts."
    ],
    "expected": [
      "41 字节输入，41 字节输出，两个 LF。networkTested 和 executed 均为 false。",
      "41 bytes in and out, two LF characters. Both networkTested and executed are false."
    ],
    "command": "pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText",
    "url": "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Show-BridgeInput.ps1#L23",
    "lookup": "python dev/reuse.py show preview"
  },
  {
    "id": "encoding",
    "title": "判断换行与编码",
    "en": "Check encoding and line endings",
    "path": "scripts/Bridge.Common.psm1",
    "anchor": "function Read-BridgeScriptText",
    "tags": [
      "编码",
      "换行",
      "BOM",
      "CRLF",
      "utf-8"
    ],
    "evidence": [
      "脚本文件只接受严格 UTF-8，移除可选 BOM 后再处理换行。",
      "Script files use strict UTF-8. A leading UTF-8 BOM is removed before newline handling."
    ],
    "request": [
      "阅读两个脚本文本函数，说明 CRLF、CR、末尾空行和非法编码的处理。",
      "Read the two script text functions. Explain CRLF, CR, trailing blank lines and invalid encoding."
    ],
    "expected": [
      "说明归一化只用于脚本，文件传输另有路径。",
      "Describe the script normalization and the separate path for file transfer."
    ],
    "url": "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L50",
    "lookup": "python dev/reuse.py show encoding",
    "command": "python dev/reuse.py show encoding"
  },
  {
    "id": "outcome",
    "title": "辨认未确定的结果",
    "en": "Identify an uncertain result",
    "path": "scripts/Bridge.Common.psm1",
    "anchor": "function ConvertTo-BridgeResult",
    "tags": [
      "超时",
      "回执",
      "255",
      "timeout",
      "unknown"
    ],
    "evidence": [
      "超时与退出码 255 都会返回 unknown。",
      "Both timeout and exit code 255 produce unknown."
    ],
    "request": [
      "采集五个本地进程案例，比较 255 和超时两个记录。说明下一次决策还缺哪些证据。",
      "Collect the five local examples. Compare exit 255 with a timeout. Identify the missing evidence for the next decision."
    ],
    "expected": [
      "两者都没有自动重试。timedOut 区分两种来源，实际结果需另行确认。",
      "Neither retries. timedOut separates the causes. Verify the actual outcome independently."
    ],
    "command": "pwsh -NoProfile -File ./dev/Show-LocalExamples.ps1",
    "url": "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L154",
    "lookup": "python dev/reuse.py show outcome"
  },
  {
    "id": "cutoff",
    "title": "在截断点保留完整字符",
    "en": "Preserve Unicode at the cap",
    "path": "scripts/Bridge.Common.psm1",
    "anchor": "char.IsHighSurrogate(",
    "tags": [
      "截断",
      "字符",
      "上限",
      "cap",
      "emoji"
    ],
    "evidence": [
      "两个输出流分别计数。上限落在字符对中间时，只保留完整前缀。",
      "Each stream is counted independently. At a split pair, only a complete prefix is kept."
    ],
    "request": [
      "读本地测试中的 1024 上限样例，解释总计数 1026 与返回长度 1023 的关系。",
      "Use the 1024-unit test to explain a total of 1026 with a captured length of 1023."
    ],
    "expected": [
      "指出计数单位和 outputTruncated 的含义。",
      "Identify the counting unit and explain outputTruncated."
    ],
    "url": "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L105",
    "lookup": "python dev/reuse.py show cutoff",
    "command": "python dev/reuse.py show cutoff"
  },
  {
    "id": "scope",
    "title": "区分本地和 Linux 验证",
    "en": "Separate local and live evidence",
    "path": "references/verification.md",
    "anchor": "## 0.1.1 source checks",
    "tags": [
      "环境",
      "验证",
      "范围",
      "Windows",
      "scope"
    ],
    "evidence": [
      "当前版本核对本机行为，历史记录另有实际 Linux 测试。",
      "The source version has local checks. Earlier Linux tests have their own scope."
    ],
    "request": [
      "读取两段测试范围，列出当前能确认的行为和仍需另行授权验证的项目。",
      "List what the local checks establish and which checks would need separately authorized access."
    ],
    "expected": [
      "不要把原版本的远端记录算作本次重测。",
      "Attribute live evidence to its original version."
    ],
    "url": "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/references/verification.md#L5",
    "lookup": "python dev/reuse.py show scope",
    "command": "python dev/reuse.py show scope"
  },
  {
    "id": "package",
    "title": "从源码核对交付范围",
    "en": "Check package contents",
    "path": "dev/build.py",
    "anchor": "def inventory(",
    "tags": [
      "构建",
      "工作区",
      "清单",
      "build",
      "workspace"
    ],
    "evidence": [
      "运行包包含脚本和说明，开发包增加测试、离线检索和工作区材料。",
      "The runtime contains helpers and guides. The workspace adds tests and offline discovery."
    ],
    "request": [
      "只读核对开发包与运行包的文件清单和链接，说明两者适用对象。",
      "Validate the inventories and links without writing a package. Explain which to use."
    ],
    "expected": [
      "两份清单通过。预览在运行包，采集案例和检索命令在开发包。",
      "Both inventories pass. The runtime includes preview. Collection and lookup are workspace-only."
    ],
    "command": "python dev/build.py --check",
    "url": "https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/dev/build.py#L20",
    "lookup": "python dev/reuse.py show package"
  }
];
