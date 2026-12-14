$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$taskChecks=[Collections.Generic.List[object]]::new()
function Check-Task($name,$pass) {$taskChecks.Add(@{name=$name;pass=[bool]$pass})}
function Hash-TaskEntry($entry) {$stream=$entry.Open();try{return [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($stream))}finally{$stream.Dispose()}}
$taskArchive=Join-Path $taskRoot 'archive/stage3C_v1.2'
foreach($line in Get-Content (Join-Path $taskArchive 'SHA256SUMS.txt')){
 Check-Task "frozen archive $($line.Substring(66))" ((Get-FileHash -LiteralPath (Join-Path $taskArchive $line.Substring(66))).Hash -eq $line.Substring(0,64))
}
$taskZip=[IO.Compression.ZipFile]::OpenRead((Join-Path $taskRoot 'archives/stage3C_v1.2-before-stage3C_v1.3.zip'))
try{foreach($file in Get-ChildItem $taskArchive -File -Recurse -Force){$relative=$file.FullName.Substring($taskArchive.Length+1).Replace('\','/');$entry=$taskZip.GetEntry('stage3C_v1.2/'+$relative);Check-Task "archive ZIP $relative" ($null -ne $entry -and (Hash-TaskEntry $entry) -eq (Get-FileHash -LiteralPath $file.FullName).Hash)}}finally{$taskZip.Dispose()}
$taskPackage=Join-Path $taskRoot 'deliveries/AI-Tooth-Elf-stage3C_v1.3'
$taskManifest=Get-Content (Join-Path $taskPackage 'MANIFEST.json') -Raw | ConvertFrom-Json
$taskPackageZip=[IO.Compression.ZipFile]::OpenRead((Join-Path $taskRoot 'deliveries/AI-Tooth-Elf-stage3C_v1.3.zip'))
try{
 foreach($item in $taskManifest.files){
  $hash=(Get-FileHash -LiteralPath (Join-Path $taskPackage $item.path)).Hash
  Check-Task "package $($item.path)" ($hash -eq $item.sha256)
  if($item.source){Check-Task "unchanged source $($item.path)" ($hash -eq (Get-FileHash -LiteralPath (Join-Path $taskRoot $item.source)).Hash)}
  $entry=$taskPackageZip.GetEntry('AI-Tooth-Elf-stage3C_v1.3/'+$item.path)
  Check-Task "delivery ZIP $($item.path)" ($null -ne $entry -and (Hash-TaskEntry $entry) -eq $hash)
 }
 $entry=$taskPackageZip.GetEntry('AI-Tooth-Elf-stage3C_v1.3/MANIFEST.json')
 Check-Task 'delivery ZIP MANIFEST' ((Hash-TaskEntry $entry) -eq (Get-FileHash (Join-Path $taskPackage 'MANIFEST.json')).Hash)
}finally{$taskPackageZip.Dispose()}
$taskModel='assets/web/dental/牙齿牙龈_精简交互预览.html'
$taskOriginal='F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\牙齿牙龈_精简交互预览.html'
Check-Task 'original __lite standalone model unchanged' ((Get-FileHash -LiteralPath $taskOriginal).Hash -eq (Get-FileHash -LiteralPath (Join-Path $taskRoot $taskModel)).Hash)
Check-Task 'legacy dental GLB omitted from new runtime package' (-not (Test-Path -LiteralPath (Join-Path $taskPackage 'design_preview/assets/dental/dentalvista.glb')))
$taskResult=@{version='stage3C_v1.3';passed=@($taskChecks|Where-Object pass).Count;failed=@($taskChecks|Where-Object {-not $_.pass}).Count;checks=$taskChecks;archiveZipSha256=(Get-FileHash (Join-Path $taskRoot 'archives/stage3C_v1.2-before-stage3C_v1.3.zip')).Hash;deliveryZipSha256=(Get-FileHash (Join-Path $taskRoot 'deliveries/AI-Tooth-Elf-stage3C_v1.3.zip')).Hash}
$taskResult|ConvertTo-Json -Depth 7|Set-Content -LiteralPath (Join-Path $taskRoot 'output/stage3C_v1.3/integrity.json') -Encoding utf8
Write-Output "Integrity: $($taskResult.passed) passed / $($taskResult.failed) failed"
if($taskResult.failed){$taskChecks|Where-Object {-not $_.pass}|ConvertTo-Json;exit 1}
