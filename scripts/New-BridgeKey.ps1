#Requires -Version 7.2
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Path,
    [switch]$Unattended
)
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'Bridge.Common.psm1') -Force
try {
    $key = [IO.Path]::GetFullPath($Path)
    if ((Test-Path -LiteralPath $key) -or (Test-Path -LiteralPath "$key.pub")) { throw 'A key or public key already exists at this path. Reuse it or select a new path.' }
    $parent = Split-Path -Parent $key
    if (-not (Test-Path -LiteralPath $parent -PathType Container)) { throw 'Create a private credential directory first, outside the repository and deliverable folder.' }
    $keygen = Resolve-BridgeTool ssh-keygen
    $argv = @('-t','ed25519','-f',$key,'-C','pwsh-ssh-bridge')
    if ($Unattended) {
        # Explicit opt-in: empty passphrase for unattended work, protected by OS file permissions.
        $argv += @('-N','')
        $result = Invoke-BridgeProcess $keygen $argv -TimeoutSeconds 30
        if ($result.ExitCode -ne 0) { throw "Key generation failed: $($result.Err.Text)" }
    } else {
        # Human-owned terminal only: passphrase stays in ssh-keygen's prompt.
        & $keygen @argv
        if ($LASTEXITCODE -ne 0) { throw 'Interactive key generation failed.' }
    }
    if ($IsWindows) {
        $sid = [Security.Principal.WindowsIdentity]::GetCurrent().User
        # Set only the access rules and, if needed, ownership on the newly
        # created file. Audit policies are outside the scope of this tool.
        $file = [IO.FileInfo]::new($key)
        $sections = [Security.AccessControl.AccessControlSections]'Access,Owner'
        $acl = [IO.FileSystemAclExtensions]::GetAccessControl($file, $sections)
        $acl.SetAccessRuleProtection($true, $false)
        $sidType = [Security.Principal.SecurityIdentifier]
        foreach ($rule in $acl.GetAccessRules($true, $false, $sidType)) {
            $acl.RemoveAccessRuleSpecific($rule)
        }
        if (-not $acl.GetOwner($sidType).Equals($sid)) { $acl.SetOwner($sid) }
        $acl.AddAccessRule([Security.AccessControl.FileSystemAccessRule]::new($sid,'FullControl','Allow'))
        [IO.FileSystemAclExtensions]::SetAccessControl($file, $acl)
        $actual = [IO.FileSystemAclExtensions]::GetAccessControl($file, $sections)
        $rules = @($actual.GetAccessRules($true, $true, $sidType))
        if (-not $actual.AreAccessRulesProtected -or -not $actual.GetOwner($sidType).Equals($sid) -or
            $rules.Count -ne 1 -or -not $rules[0].IdentityReference.Equals($sid) -or
            $rules[0].AccessControlType -ne 'Allow' -or $rules[0].FileSystemRights -ne 'FullControl') {
            throw 'Could not verify the new private key permissions. Keep the file private and review its ACL before use.'
        }
    } else {
        & chmod 600 $key
        if ($LASTEXITCODE -ne 0) { throw 'Could not restrict private-key permissions.' }
    }
    [ordered]@{schemaVersion=1; operation='keygen'; outcome='created'; privateKeyPath=$key; publicKeyPath="$key.pub"; passphraseProtected=(-not $Unattended)} | ConvertTo-Json -Compress
} catch {
    Write-BridgeFailure 'keygen' $_.Exception.Message
    exit 2
}
