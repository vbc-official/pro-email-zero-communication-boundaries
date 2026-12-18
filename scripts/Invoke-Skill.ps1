<#
.SYNOPSIS
PowerShell runner for standalone skill repository pro-email-zero-communication-boundaries.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pro-email-zero-communication-boundaries'
)

$ErrorActionPreference = 'Stop'
$SkillId = '487'
$SkillSlug = 'pro-email-zero-communication-boundaries'
$RepoUrl = 'https://github.com/vbc-official/pro-email-zero-communication-boundaries.git'

$RequiredInputs = @(
    @{ Field = 'Inbox Volume & Tools'; Detail = 'Email/chat platforms (Gmail, Outlook, Slack, Teams) and current unread/inbox count.' },
    @{ Field = 'Role & Stakeholder Expectations'; Detail = 'Whether role involves customer support, leadership, engineering, or client-facing sales.' },
    @{ Field = 'Current Pain Points'; Detail = 'Main sources of clutter (newsletters, automated alerts, CC threads, after-hours pings).' },
    @{ Field = 'Desired Response Windows'; Detail = 'Target check-in times and acceptable response SLAs (e.g., 24 hours for email, 4 hours for Slack).' }
)
$Checklist = @(
    'Step-by-step Inbox Bankruptcy & Filter Setup guide.',
    'Daily 25-minute 4D Triage checklist.',
    '5 ready-to-use boundary and canned response templates.',
    'Notification & Async SLA configuration checklist.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Achieving Inbox Zero and Setting Healthy Async Response Boundaries'
            Category = 'Career, Productivity & Creator'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
