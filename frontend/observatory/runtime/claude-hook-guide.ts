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
