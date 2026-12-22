#Requires -Version 7.2
[CmdletBinding(DefaultParameterSetName='Probe')]
param(
    [Parameter(Mandatory)][string]$ConfigFile,
    [Parameter(Mandatory)][string]$Alias,
    [Parameter(ParameterSetName='Probe')][switch]$Probe,
    [Parameter(Mandatory,ParameterSetName='File')][string]$ScriptPath,
    [Parameter(Mandatory,ParameterSetName='Command')][string]$Command,
    [ValidateRange(1,86400)][int]$TimeoutSeconds=60,
    [ValidateRange(1024,1048576)][int]$MaxOutputChars=65536
)
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'Bridge.Common.psm1') -Force
$operation = if ($PSCmdlet.ParameterSetName -eq 'Probe') { 'probe' } else { 'exec' }
try {
    $inputText = switch ($PSCmdlet.ParameterSetName) {
        'File' { Read-BridgeScriptText -Path $ScriptPath }
        'Command' { $Command }
        default { "set -eu`nprintf 'bridge_probe=ok\n'`nid`nhostname`nuname -sr`n" }
    }
    # Only script input is normalized. File transfers are unchanged.
    $inputText = ConvertTo-BridgeScriptText -Text $inputText
    $argv = @(Get-BridgeSshArguments $ConfigFile $Alias) + @('sh','-s')
    $result = Invoke-BridgeProcess -Executable (Resolve-BridgeTool ssh) -Arguments $argv -InputText $inputText -TimeoutSeconds $TimeoutSeconds -MaxOutputChars $MaxOutputChars
    ConvertTo-BridgeResult $result $operation $Alias | ConvertTo-Json -Compress -Depth 5
    if ($result.TimedOut) { exit 124 }
    exit $result.ExitCode
} catch {
    Write-BridgeFailure $operation $_.Exception.Message
    exit 2
}
