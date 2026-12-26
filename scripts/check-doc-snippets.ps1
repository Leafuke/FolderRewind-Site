# Validate the syntax of copyable examples without running their commands.
[CmdletBinding()]
param([string] $Bash = 'bash')

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$inventory = Get-Content -LiteralPath (Join-Path $root 'audit/pages.json') -Raw | ConvertFrom-Json
$count = @{bash = 0; powershell = 0; json = 0}
$failures = 0
if ($IsWindows -and $Bash -eq 'bash') {
    $gitRoot = Split-Path (Split-Path (Get-Command git.exe).Source -Parent) -Parent
    $gitBash = Join-Path $gitRoot 'bin/bash.exe'
    if (Test-Path -LiteralPath $gitBash) { $Bash = $gitBash }
}
foreach ($item in ($inventory.pages + $inventory.blogs)) {
    foreach ($file in $item.path, $item.english) {
        $text = (Get-Content -LiteralPath (Join-Path $root $file) -Raw).Replace("`r`n", "`n")
        foreach ($block in [regex]::Matches($text, '(?ms)^```(bash|powershell|json)[ \t]*\n(.*?)^```[ \t]*$')) {
            $kind = $block.Groups[1].Value
            $source = $block.Groups[2].Value
            $count[$kind]++
            try {
                switch ($kind) {
                    'powershell' {
                        $parseErrors = $null
                        $null = [System.Management.Automation.Language.Parser]::ParseInput(
                            $source, [ref]$null, [ref]$parseErrors)
                        if ($parseErrors) { throw ($parseErrors.Message -join ' ') }
                    }
                    'bash' {
                        $message = $source | & $Bash --noprofile --norc -n -s 2>&1
                        if ($LASTEXITCODE) { throw ($message -join ' ') }
                    }
                    'json' {
                        $null = [System.Text.Json.JsonDocument]::Parse([string]$source).Dispose()
                    }
                }
            } catch {
                $line = 1 + [regex]::Matches($text.Substring(0, $block.Index), '\n').Count
                Write-Warning "${file}:$line ($kind) $_"
                $failures++
            }
        }
    }
}
if ($failures) { throw "$failures invalid example(s)." }
Write-Output "Syntax OK: $($count.bash) Bash, $($count.powershell) PowerShell, $($count.json) JSON."
