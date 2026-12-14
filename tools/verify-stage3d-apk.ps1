param([string]$ApkName='AI-Tooth-Elf-stage3D_v1.1-release.apk')
$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$taskOut=Join-Path $taskRoot 'output/stage3D_v1.1'
$taskDelivery=Join-Path $taskRoot 'deliveries/stage3D_v1.1'
$taskApk=Join-Path $taskDelivery $ApkName
if(Test-Path -LiteralPath $taskApk){throw 'Frozen delivery exists; never overwrite'}
New-Item -ItemType Directory -Path $taskDelivery -Force | Out-Null
Copy-Item -LiteralPath (Join-Path $taskRoot 'build/app/outputs/apk/release/app-release.apk') -Destination $taskApk
$taskBuildTools='D:/AndroidStudio/SDK/build-tools/34.0.0'
& "$taskBuildTools/aapt.exe" dump badging $taskApk | Set-Content "$taskOut/apk-badging.txt"
if($LASTEXITCODE){throw 'aapt failed'}
$taskBadging=Get-Content "$taskOut/apk-badging.txt" -Raw
if($taskBadging -notmatch "versionCode='14'" -or $taskBadging -notmatch "versionName='0.4.1'"){throw 'APK version mismatch'}
& 'D:/AndroidStudio/build-tools/jdk-17.0.21.1+2/bin/java.exe' -jar "$taskBuildTools/lib/apksigner.jar" verify --verbose --print-certs $taskApk *> "$taskOut/apk-signature.txt"
if($LASTEXITCODE){throw 'Signature verification failed'}
$taskZip=[IO.Compression.ZipFile]::OpenRead($taskApk)
$taskChecks=@()
try {
  foreach($taskRelative in @('assets/web/dental/牙齿乳牙_精简交互预览.html','assets/web/dental/牙齿牙龈_精简交互预览.html','assets/web/dental/care-bridge.js','assets/web/toothbrush/index.html','assets/web/toothbrush/viewer.js','assets/models/toothbrush/assembled-runtime.glb','assets/licenses/DentalVista-LICENSE.txt','assets/licenses/Threejs-LICENSE.txt')){
    $taskEntry=$taskZip.Entries | Where-Object {[Uri]::UnescapeDataString($_.FullName) -eq "assets/flutter_assets/$taskRelative"}
    if(@($taskEntry).Count -ne 1){throw "Missing or duplicate packaged asset: $taskRelative"}
    $taskStream=$taskEntry.Open()
    try {$taskSha=[Security.Cryptography.SHA256]::Create();$taskHash=[Convert]::ToHexString($taskSha.ComputeHash($taskStream));$taskSha.Dispose()}finally{$taskStream.Dispose()}
    $taskExpected=(Get-FileHash -LiteralPath (Join-Path $taskRoot $taskRelative)).Hash
    if($taskHash -ne $taskExpected){throw "Packaged asset mismatch: $taskRelative"}
    $taskChecks+=@{file=$taskRelative;entry=$taskEntry.FullName;bytes=$taskEntry.Length;sha256=$taskHash;pass=$true}
  }
}finally{$taskZip.Dispose()}
$taskHash=(Get-FileHash -LiteralPath $taskApk).Hash
"$taskHash  $ApkName" | Set-Content "$taskApk.sha256"
@{executedAt=[DateTime]::UtcNow.ToString('o');apk=$taskApk;bytes=(Get-Item -LiteralPath $taskApk).Length;sha256=$taskHash;versionName='0.4.1';versionCode=14;signatureVerified=$true;assets=$taskChecks;deviceTest='Not executed: adb has no connected devices; emulator -list-avds is empty.'} | ConvertTo-Json -Depth 8 | Set-Content "$taskOut/apk-integrity.json"
Write-Output "APK version/signature and $($taskChecks.Count) packaged asset SHA-256 checks passed."
