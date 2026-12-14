$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$taskOut=Join-Path $taskRoot 'output/stage5_v1.3'
$taskBuild=Join-Path $taskRoot 'build/app/outputs/apk/release/app-release.apk'
$taskPrevious=Join-Path $taskRoot 'deliveries/stage3D_v1.1/AI-Tooth-Elf-stage3D_v1.1-release.apk'
$taskDelivery=Join-Path $taskRoot 'deliveries/stage5_v1.3'
$taskName='AI-Tooth-Elf-stage5_v1.3-release.apk'
$taskTarget=Join-Path $taskDelivery $taskName
if(Test-Path -LiteralPath $taskTarget){throw 'Frozen APK delivery exists; refusing overwrite'}
$taskTools='D:/AndroidStudio/SDK/build-tools/34.0.0'
$taskJava='D:/AndroidStudio/build-tools/jdk-17.0.21.1+2/bin/java.exe'
& "$taskTools/aapt.exe" dump badging $taskBuild *> "$taskOut/apk-badging.txt"
if($LASTEXITCODE){throw 'APK metadata inspection failed'}
$taskBadging=Get-Content "$taskOut/apk-badging.txt" -Raw
if($taskBadging -notmatch "versionCode='15'" -or $taskBadging -notmatch "versionName='0.4.2'"){throw 'New APK version mismatch'}
& $taskJava -jar "$taskTools/lib/apksigner.jar" verify --verbose --print-certs $taskBuild *> "$taskOut/apk-signature.txt"
if($LASTEXITCODE){throw 'New APK signature invalid'}
& $taskJava -jar "$taskTools/lib/apksigner.jar" verify --print-certs $taskPrevious *> "$taskOut/previous-apk-signature.txt"
if($LASTEXITCODE){throw 'Previous APK signature invalid'}
$taskCertPattern='certificate SHA-256 digest: ([a-f0-9]+)'
$taskCert=[regex]::Match((Get-Content "$taskOut/apk-signature.txt" -Raw),$taskCertPattern).Groups[1].Value
$taskOldCert=[regex]::Match((Get-Content "$taskOut/previous-apk-signature.txt" -Raw),$taskCertPattern).Groups[1].Value
if(!$taskCert -or $taskCert -ne $taskOldCert){throw 'Signing certificate changed; cannot claim in-place upgrade'}
$taskZip=[IO.Compression.ZipFile]::OpenRead($taskBuild)
$taskChecks=@()
try {
  foreach($taskRelative in @('assets/icons/dental/capture.svg','assets/icons/dental/clear.svg','assets/icons/dental/restore.svg','assets/icons/dental/release-info.json','assets/web/dental/牙齿乳牙_精简交互预览.html','assets/web/dental/牙齿牙龈_精简交互预览.html','assets/web/dental/care-bridge.js','assets/web/toothbrush/index.html','assets/web/toothbrush/viewer.js','assets/models/toothbrush/assembled-runtime.glb','assets/licenses/DentalVista-LICENSE.txt','assets/licenses/Threejs-LICENSE.txt')){
    $taskEntry=@($taskZip.Entries | Where-Object {[Uri]::UnescapeDataString($_.FullName) -eq "assets/flutter_assets/$taskRelative"})
    if($taskEntry.Count -ne 1){throw "Missing or duplicate asset $taskRelative"}
    $taskStream=$taskEntry[0].Open()
    try {$taskSha=[Security.Cryptography.SHA256]::Create();$taskHash=[Convert]::ToHexString($taskSha.ComputeHash($taskStream));$taskSha.Dispose()}finally{$taskStream.Dispose()}
    if($taskHash -ne (Get-FileHash -LiteralPath (Join-Path $taskRoot $taskRelative)).Hash){throw "Packaged asset mismatch: $taskRelative"}
    $taskChecks+=@{file=$taskRelative;sha256=$taskHash;bytes=$taskEntry[0].Length;pass=$true}
  }
}finally{$taskZip.Dispose()}
$taskManifest=Get-Content (Join-Path $taskRoot 'assets/icons/dental/release-info.json') -Raw | ConvertFrom-Json
if($taskManifest.htmlVersion -ne 'stage5_v1.3' -or $taskManifest.appVersion -ne '0.4.2+15' -or $taskManifest.iconSize -ne 22 -or $taskManifest.touchTarget -ne 44){throw 'Web/APK release manifest mismatch'}
New-Item -ItemType Directory -Path $taskDelivery -Force | Out-Null
Copy-Item -LiteralPath $taskBuild -Destination $taskTarget
$taskFinalHash=(Get-FileHash -LiteralPath $taskTarget).Hash
if($taskFinalHash -ne (Get-FileHash -LiteralPath $taskBuild).Hash){throw 'Delivery copy mismatch'}
"$taskFinalHash  $taskName" | Set-Content -LiteralPath "$taskTarget.sha256" -Encoding ascii
@{executedAt=[DateTime]::UtcNow.ToString('o');apk=$taskTarget;bytes=(Get-Item -LiteralPath $taskTarget).Length;sha256=$taskFinalHash;versionName='0.4.2';versionCode=15;htmlVersion='stage5_v1.3';syncScope='dental-model-toolbar';signatureVerified=$true;previousSignatureMatched=$true;certificateSha256=$taskCert;assets=$taskChecks;deviceTest='Not executed: no installation or target-device performance validation in this task.'} | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath "$taskOut/apk-integrity.json" -Encoding utf8
Write-Output "Frozen APK ready: $taskTarget"
Write-Output "Version, same signing certificate, and $($taskChecks.Count) packaged asset SHA checks passed."
