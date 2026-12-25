// Pasted folder paths are data passed to Read-Host, never interpolated into code.
export const claudeHookLaunchCommand = `$folder = Read-Host 'Paste the profile folder path (Enter to cancel)'
if (-not [string]::IsNullOrWhiteSpace($folder)) {
  $settings = [System.IO.Path]::Combine($folder, 'settings.json')
  if (Test-Path -LiteralPath $settings -PathType Leaf) {
    $previous = $env:CLAUDE_CODE_USE_POWERSHELL_TOOL
    $env:CLAUDE_CODE_USE_POWERSHELL_TOOL = '0'
    try { claude --settings $settings } finally { $env:CLAUDE_CODE_USE_POWERSHELL_TOOL = $previous }
  } else {
    Write-Error 'settings.json was not found in that folder.'
  }
}`;

/** Fixed examples of the built-in project policy; a test checks each one against the real evaluator. */
export const builtInPolicyExamples = [
  {
    decision: 'ask',
    label: 'Ask: passed to Claude, whose own settings decide whether you see a prompt.',
    commands: ['git status', 'cat README.md', 'npm test', 'git apply -- fix.patch'],
  },
  {
    decision: 'deny',
    label: 'Denied: sensitive file names and destructive commands.',
    commands: ['cat .env', 'rm test.txt', 'git reset --hard'],
  },
  {
    decision: 'deny',
    label: 'Denied: every command outside a short supported list, including command chains.',
    commands: ['git push', 'node build.js', 'git status && npm test'],
  },
] as const;
