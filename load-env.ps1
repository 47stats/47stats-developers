$envFile = Join-Path $PSScriptRoot '.env'
if (-not (Test-Path $envFile)) {
  throw ".env file not found at $envFile. Copy .env.example to .env and set your API key."
}

Get-Content $envFile | ForEach-Object {
  if ($_ -match '^\s*#' -or $_ -match '^\s*$') { return }

  $parts = $_ -split '=', 2
  if ($parts.Count -lt 2) { return }

  $key = $parts[0].Trim()
  $value = $parts[1].Trim().Trim('"')
  [System.Environment]::SetEnvironmentVariable($key, $value, 'Process')
}

Write-Host "Loaded environment variables from $envFile"
