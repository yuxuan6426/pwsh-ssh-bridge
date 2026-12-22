# pwsh-ssh-bridge · Lookup and reuse

[简体中文](agent.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/pwsh-ssh-bridge/?lang=en) · [JSON](../agent.json)

Five examples came from local PowerShell 7.7.0 processes on Windows. The demo alias labels the results. The source checkout contains the skill and both languages.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.10+

```sh
python dev/reuse.py list
python dev/reuse.py search preview
python dev/reuse.py show preview
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## preview · Preview a two-line sample

Run only the built-in preview. Inspect the first line ending, the last line and Chinese text. Explain the equal byte counts.

```sh
python dev/reuse.py show preview
```

Preview and execution share the same script normalization. [`scripts/Show-BridgeInput.ps1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Show-BridgeInput.ps1#L23)

41 bytes in and out, two LF characters. Both networkTested and executed are false.

Verify at the root

```sh
pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText
```


## encoding · Check encoding and line endings

Read the two script text functions. Explain CRLF, CR, trailing blank lines and invalid encoding.

```sh
python dev/reuse.py show encoding
```

Script files use strict UTF-8. A leading UTF-8 BOM is removed before newline handling. [`scripts/Bridge.Common.psm1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L50)

Describe the script normalization and the separate path for file transfer.


## outcome · Identify an uncertain result

Collect the five local examples. Compare exit 255 with a timeout. Identify the missing evidence for the next decision.

```sh
python dev/reuse.py show outcome
```

Both timeout and exit code 255 produce unknown. [`scripts/Bridge.Common.psm1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L154)

Neither retries. timedOut separates the causes. Verify the actual outcome independently.

Verify at the root

```sh
pwsh -NoProfile -File ./dev/Show-LocalExamples.ps1
```


## cutoff · Preserve Unicode at the cap

Use the 1024-unit test to explain a total of 1026 with a captured length of 1023.

```sh
python dev/reuse.py show cutoff
```

Each stream is counted independently. At a split pair, only a complete prefix is kept. [`scripts/Bridge.Common.psm1`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/scripts/Bridge.Common.psm1#L105)

Identify the counting unit and explain outputTruncated.


## scope · Separate local and live evidence

List what the local checks establish and which checks would need separately authorized access.

```sh
python dev/reuse.py show scope
```

The source version has local checks. Earlier Linux tests have their own scope. [`references/verification.md`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/references/verification.md#L5)

Attribute live evidence to its original version.


## package · Check package contents

Validate the inventories and links without writing a package. Explain which to use.

```sh
python dev/reuse.py show package
```

The runtime contains helpers and guides. The workspace adds tests and offline discovery. [`dev/build.py`](https://github.com/yuxuan6426/pwsh-ssh-bridge/blob/main/dev/build.py#L20)

Both inventories pass. The runtime includes preview. Collection and lookup are workspace-only.

Verify at the root

```sh
python dev/build.py --check
```

## Scope and maintenance

Use public samples and temporary folders. Preserve configuration. Leave credentials untouched and avoid any connection or replay. The local preview checks text only. Verify syntax, permissions, remote execution and outcomes separately. Historical Linux checks are documented for the earlier version.

Check both file inventories before packaging. Keep fresh destinations, host verification, stream caps and the no-retry rule.

MIT for this project. OpenSSH, PowerShell and referenced projects retain their licenses.
