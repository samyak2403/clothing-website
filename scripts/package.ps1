$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$zipPath = Join-Path $root "fitflair-premium-site.zip"

if (Test-Path $zipPath) {
  Remove-Item -LiteralPath $zipPath -Force
}

$includeItems = @(
  ".editorconfig",
  ".gitignore",
  "package.json",
  "README.md",
  "scripts",
  "src"
) | ForEach-Object { Join-Path $root $_ }

Compress-Archive -Path $includeItems -DestinationPath $zipPath -CompressionLevel Optimal
Write-Output "Created package: $zipPath"

