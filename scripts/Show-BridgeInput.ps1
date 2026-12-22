#Requires -Version 7.2
<#
.SYNOPSIS
Inspect local UTF-8 script input without resolving a target, running a shell or opening a connection.
.DESCRIPTION
The default uses a public example. -ScriptPath accepts UTF-8 with an optional BOM.
Omit -IncludeText to emit only counts. Never include secrets in a command line or transcript.
#>
[CmdletBinding(DefaultParameterSetName='Sample')]
param(
    [Parameter(Mandatory,ParameterSetName='File')][string]$ScriptPath,
    [Parameter(Mandatory,ParameterSetName='Text')][AllowEmptyString()][string]$Text,
    [switch]$IncludeText
)
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'Bridge.Common.psm1') -Force
try {
    $raw = switch ($PSCmdlet.ParameterSetName) {
        'File' { Read-BridgeScriptText -Path $ScriptPath }
        'Text' { $Text }
        default { 'title=''报告 01''' + "`r`n" + 'printf ''%s\n'' "$title"' }
    }
    $normalized = ConvertTo-BridgeScriptText -Text $raw
    $crlf = [regex]::Matches($raw, "`r`n").Count
    $result = [ordered]@{
        schemaVersion = 1
        operation = 'preview'
        outcome = 'previewed'
        networkTested = $false
        executed = $false
        inputBytes = [Text.Encoding]::UTF8.GetByteCount($raw)
        crlfCount = $crlf
        bareCRCount = [regex]::Matches($raw, "`r").Count - $crlf
        finalLFAdded = -not ($raw.EndsWith("`r") -or $raw.EndsWith("`n"))
        lineCount = [regex]::Matches($normalized, "`n").Count
        utf8Bytes = [Text.Encoding]::UTF8.GetByteCount($normalized)
    }
    if ($IncludeText) { $result['scriptText'] = $normalized }
    $result | ConvertTo-Json -Compress
} catch {
    Write-BridgeFailure 'preview' $_.Exception.Message
    exit 2
}
