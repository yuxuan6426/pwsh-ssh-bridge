# pwsh-ssh-bridge · 检索与复用

[English](agent.en.md) · [README](../README.zh-CN.md) · [Pages](https://yuxuan6426.github.io/pwsh-ssh-bridge/) · [JSON](../agent.json)

五组结果来自 Windows 上的本地 PowerShell 7.7.0 子进程。示例别名只用来标记回执。入口和两种语言的说明都在源码仓。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.10+

```sh
python dev/reuse.py list
python dev/reuse.py search preview
python dev/reuse.py show preview
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## preview · 本地预览两行脚本

只运行内置的离线预览。核对首行末尾、最后一行和中文，解释两个字节数为什么一样。

```sh
python dev/reuse.py show preview
```

预览与执行使用同一段脚本文本处理逻辑。 [`scripts/Show-BridgeInput.ps1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Show-BridgeInput.ps1#L23)

41 字节输入，41 字节输出，两个 LF。networkTested 和 executed 均为 false。

在根目录复核

```sh
pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText
```


## encoding · 判断换行与编码

阅读两个脚本文本函数，说明 CRLF、CR、末尾空行和非法编码的处理。

```sh
python dev/reuse.py show encoding
```

脚本文件只接受严格 UTF-8，移除可选 BOM 后再处理换行。 [`scripts/Bridge.Common.psm1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L50)

说明归一化只用于脚本，文件传输另有路径。


## outcome · 辨认未确定的结果

采集五个本地进程案例，比较 255 和超时两个记录。说明下一次决策还缺哪些证据。

```sh
python dev/reuse.py show outcome
```

超时与退出码 255 都会返回 unknown。 [`scripts/Bridge.Common.psm1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L154)

两者都没有自动重试。timedOut 区分两种来源，实际结果需另行确认。

在根目录复核

```sh
pwsh -NoProfile -File ./dev/Show-LocalExamples.ps1
```


## cutoff · 在截断点保留完整字符

读本地测试中的 1024 上限样例，解释总计数 1026 与返回长度 1023 的关系。

```sh
python dev/reuse.py show cutoff
```

两个输出流分别计数。上限落在字符对中间时，只保留完整前缀。 [`scripts/Bridge.Common.psm1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L105)

指出计数单位和 outputTruncated 的含义。


## scope · 区分本地和 Linux 验证

读取两段测试范围，列出当前能确认的行为和仍需另行授权验证的项目。

```sh
python dev/reuse.py show scope
```

当前版本核对本机行为，历史记录另有实际 Linux 测试。 [`references/verification.md`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/references/verification.md#L5)

不要把原版本的远端记录算作本次重测。


## package · 从源码核对交付范围

只读核对开发包与运行包的文件清单和链接，说明两者适用对象。

```sh
python dev/reuse.py show package
```

运行包包含脚本和说明，开发包增加测试、离线检索和工作区材料。 [`dev/build.py`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/dev/build.py#L20)

两份清单通过。预览在运行包，采集案例和检索命令在开发包。

在根目录复核

```sh
python dev/build.py --check
```

## 使用范围与维护

只用公开样例和隔离目录。保留现有配置，不读取凭据、不发起连接、不重放操作。 离线预览只核对文本，无法断定语法、授权、远端是否执行或业务结果。旧版 Linux 测试另有记录。

打包前核对两份清单，保留新目录安装、严格主机核验、独立输出上限和不自动重试规则。

代码和文档采用 MIT 许可。OpenSSH、PowerShell 和引用资料沿用各自许可。
