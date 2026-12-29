$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$archivePath = Join-Path $projectRoot 'QuoteRatePilot-source.zip'
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$archive = [System.IO.Compression.ZipFile]::Open($archivePath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  $rootFiles = Get-ChildItem -LiteralPath $projectRoot -File -Force
  $sourceFiles = foreach ($directory in @('src','content','public','scripts','tests','reports')) {
    $directoryPath = Join-Path $projectRoot $directory
    if (Test-Path -LiteralPath $directoryPath) { Get-ChildItem -LiteralPath $directoryPath -File -Recurse -Force }
  }
  @($rootFiles) + @($sourceFiles) | Where-Object {
    $relative = $_.FullName.Substring($projectRoot.Length + 1)
    $relative -notmatch '(^|\\)(node_modules|\.next|\.git|\.npm-cache|test-results|playwright-report)(\\|$)' -and
    $_.Extension -ne '.zip' -and $_.Name -ne 'tsconfig.tsbuildinfo' -and
    ($_.Name -notlike '.env*' -or $_.Name -eq '.env.example')
  } | ForEach-Object {
    $relative = $_.FullName.Substring($projectRoot.Length + 1).Replace('\','/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $relative, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
  }
} finally { $archive.Dispose() }
Write-Output $archivePath
