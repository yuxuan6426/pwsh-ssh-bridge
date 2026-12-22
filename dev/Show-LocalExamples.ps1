#Requires -Version 7.2
<#
.SYNOPSIS
Collect result examples from fixed local PowerShell children. No SSH, profile or network.
.DESCRIPTION
Output is a JSON array of examples for documentation. Timings and the platform's
exit status after termination may differ. No child evaluates caller-provided input.
#>
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot '../scripts/Bridge.Common.psm1') -Force
$pwsh = (Get-Process -Id $PID).Path
function Get-LocalBridgeExample {
    param([string]$Id, [string]$Code, [int]$Timeout=15)
    $cmd = '[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false); ' + $Code
    $process = Invoke-BridgeProcess -Executable $pwsh -Arguments @('-NoProfile','-NonInteractive','-Command',$cmd) -TimeoutSeconds $Timeout -MaxOutputChars 1024
    [ordered]@{
        id=$Id
        result=(ConvertTo-BridgeResult $process 'exec' 'demo-local')
    }
}
$examples = @(
    Get-LocalBridgeExample -Id 'ok' -Code '[Console]::Out.WriteLine("report 01")'
    Get-LocalBridgeExample -Id 'failure' -Code '[Console]::Error.WriteLine("missing example input"); exit 7'
    Get-LocalBridgeExample -Id 'unknown' -Code 'exit 255'
    Get-LocalBridgeExample -Id 'timeout' -Code 'Start-Sleep -Seconds 8' -Timeout 1
    Get-LocalBridgeExample -Id 'long' -Code '[Console]::Out.Write(("a" * 1023) + [char]::ConvertFromUtf32(128512) + "z")'
)
if (($examples.result.outcome -join ',') -ne 'completed,failed,unknown,unknown,completed' -or
    -not $examples[3].result.timedOut -or $examples[4].result.stdout.Length -ne 1023 -or
    $examples[4].result.stdoutChars -ne 1026 -or -not $examples[4].result.outputTruncated -or
    $examples.result.automaticRetry -contains $true) {
    throw 'Unexpected local result. Inspect the fixture and process runner.'
}
$examples | ConvertTo-Json -Depth 5
