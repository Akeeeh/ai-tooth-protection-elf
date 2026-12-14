$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$taskResults=[Collections.Generic.List[object]]::new()
function Check-Task($name,$pass,$detail) { $taskResults.Add(@{name=$name;pass=[bool]$pass;details=$detail}) }
function Stream-TaskHash($entry) {
  $stream=$entry.Open()
  try { return [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($stream)) }
  finally { $stream.Dispose() }
}
$taskArchive=Join-Path $taskRoot 'archive/project_v1.4'
$taskLines=Get-Content -LiteralPath (Join-Path $taskArchive 'SHA256SUMS.txt')
foreach($line in $taskLines) {
  $hash=$line.Substring(0,64);$relative=$line.Substring(66)
  Check-Task "archive $relative" ((Get-FileHash -LiteralPath (Join-Path $taskArchive $relative)).Hash -eq $hash) $null
}
Check-Task 'archived workspace navigation exists' (Test-Path -LiteralPath (Join-Path $taskArchive 'WORKSPACE_PROJECT_CONTEXT.md')) $null
$taskArchiveZip=Join-Path $taskRoot 'archives/project_v1.4-before-stage3C_v1.0.zip'
$taskZip=[IO.Compression.ZipFile]::OpenRead($taskArchiveZip)
try {
 foreach($file in Get-ChildItem -LiteralPath $taskArchive -File -Recurse -Force) {
  $relative=$file.FullName.Substring($taskArchive.Length+1).Replace('\','/')
  $entry=$taskZip.GetEntry('project_v1.4/'+$relative)
  Check-Task "archive ZIP $relative" ($null -ne $entry -and (Stream-TaskHash $entry) -eq (Get-FileHash -LiteralPath $file.FullName).Hash) $null
 }
} finally {$taskZip.Dispose()}
$taskOriginal='F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集'
$taskAsset=Join-Path $taskRoot 'assets/web/dental/牙齿牙龈_精简交互预览.html'
$taskModelHash=(Get-FileHash -LiteralPath $taskAsset).Hash
Check-Task 'original standalone HTML unchanged and identical to app asset' ($taskModelHash -eq (Get-FileHash -LiteralPath (Join-Path $taskOriginal '牙齿牙龈_精简交互预览.html')).Hash) $taskModelHash
$taskLicense=Join-Path $taskOriginal 'DentalVista/LICENSE'
foreach($relative in @('third_party_licenses/DentalVista_LICENSE.txt','assets/licenses/DentalVista-LICENSE.txt')) {
 Check-Task "original MIT license $relative" ((Get-FileHash -LiteralPath (Join-Path $taskRoot $relative)).Hash -eq (Get-FileHash -LiteralPath $taskLicense).Hash) $null
}
$taskApkPath=Join-Path $taskRoot 'deliveries/stage3C_v1.0/AI-Tooth-Elf-stage3C_v1.0-debug.apk'
$taskApk=[IO.Compression.ZipFile]::OpenRead($taskApkPath)
try {
 foreach($relative in @('assets/web/dental/牙齿牙龈_精简交互预览.html','assets/web/dental/care-bridge.js','assets/licenses/DentalVista-LICENSE.txt','assets/licenses/THIRD_PARTY.md')) {
  $entry=$taskApk.Entries | Where-Object {[Uri]::UnescapeDataString($_.FullName) -eq "assets/flutter_assets/$relative"} | Select-Object -First 1
  Check-Task "APK asset $relative" ($null -ne $entry -and (Stream-TaskHash $entry) -eq (Get-FileHash -LiteralPath (Join-Path $taskRoot $relative)).Hash) $null
 }
 foreach($abi in @('armeabi-v7a','arm64-v8a','x86_64')) { Check-Task "APK $abi library" ($null -ne $taskApk.GetEntry("lib/$abi/libflutter.so")) $null }
} finally {$taskApk.Dispose()}
$taskResult=@{version='stage3C_v1.0';passed=@($taskResults | Where-Object pass).Count;failed=@($taskResults | Where-Object {-not $_.pass}).Count;checks=$taskResults;apkSha256=(Get-FileHash -LiteralPath $taskApkPath).Hash;archiveZipSha256=(Get-FileHash -LiteralPath $taskArchiveZip).Hash}
$taskResult | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $taskRoot 'output/stage3C_v1.0/integrity.json') -Encoding utf8
$taskResult.archiveZipSha256 | Set-Content -LiteralPath "$taskArchiveZip.sha256"
Write-Output "Integrity: $($taskResult.passed) passed / $($taskResult.failed) failed"
if($taskResult.failed -gt 0) { $taskResults | Where-Object {-not $_.pass} | ConvertTo-Json -Depth 4; exit 1 }
