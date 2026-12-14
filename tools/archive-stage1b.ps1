$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$target = Join-Path $root 'archive/project_v1.1'
if (Test-Path -LiteralPath $target) { throw 'Archive exists; never overwrite history.' }
$paths = @('lib','test','android','web','assets','design_preview','docs','tools','deliveries','output/web-versions/stage1A-2_v1.5')
$files = @()
foreach ($p in $paths) {
  $full = Join-Path $root $p
  if (Test-Path -LiteralPath $full) {
    $files += Get-ChildItem -LiteralPath $full -File -Recurse | Where-Object { $_.FullName -notmatch '[\\/](node_modules|\.gradle|build|\.dart_tool)[\\/]' }
  }
}
$files += Get-ChildItem -LiteralPath $root -File -Force
New-Item -ItemType Directory -Path $target | Out-Null
$hashes = @()
foreach ($file in $files) {
  $relative = $file.FullName.Substring($root.Length + 1)
  $dest = Join-Path $target $relative
  New-Item -ItemType Directory -Path (Split-Path $dest) -Force | Out-Null
  Copy-Item -LiteralPath $file.FullName -Destination $dest
  $before = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash
  $after = (Get-FileHash -LiteralPath $dest -Algorithm SHA256).Hash
  if ($before -ne $after) { throw "Archive verification failed: $relative" }
  $hashes += "$after  $relative"
}
$nav = Join-Path (Split-Path $root) 'PROJECT_CONTEXT.md'
Copy-Item -LiteralPath $nav -Destination (Join-Path $target 'WORKSPACE_PROJECT_CONTEXT.md')
if ((Get-FileHash $nav).Hash -ne (Get-FileHash (Join-Path $target 'WORKSPACE_PROJECT_CONTEXT.md')).Hash) { throw 'Navigation archive mismatch' }
$hashes | Set-Content -LiteralPath (Join-Path $target 'SHA256SUMS.txt') -Encoding utf8
@"
# Archive manifest
- Version: project_v1.1 (HTML stage1A-2_v1.5 + project_v1.1 handoff + Stage 0 Flutter)
- Archived: $([DateTimeOffset]::Now.ToString('yyyy-MM-dd HH:mm:ss zzz'))
- Stage: before Stage 1B; user explicitly accepted HTML/Design System on 2026-12-04.
- Purpose: preserve the complete usable source, local assets, licenses, current delivery and evidence before Flutter UI migration.
- Files: $($files.Count) project files and workspace navigation; see SHA256SUMS.txt. All copied files read and SHA-256 verified.
- Excluded: .git, dependency/build caches, previous archives, older regenerable evidence. Original external model resources untouched.
- This directory is immutable. New Stage 1B files belong only to the working copy.
"@ | Set-Content -LiteralPath (Join-Path $target 'ARCHIVE_MANIFEST.md') -Encoding utf8
Write-Output "Verified $($files.Count + 1) files at $target"
