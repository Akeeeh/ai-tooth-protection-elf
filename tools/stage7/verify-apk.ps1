$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$taskOut=Join-Path $taskRoot 'output/stage7_v1.0'
$taskBuild=Join-Path $taskRoot 'build/app/outputs/apk/debug/app-debug.apk'
$taskPrevious=Join-Path $taskRoot 'deliveries/stage5_v2.3/AI-Tooth-Elf-stage5_v2.3-release.apk'
$taskDelivery=Join-Path $taskRoot 'deliveries/stage7_v1.0'
$taskTarget=Join-Path $taskDelivery 'AI-Tooth-Elf-stage7_v1.0-debug.apk'
if(Test-Path -LiteralPath $taskTarget){throw 'Frozen delivery exists; never overwrite'}
$taskTools='D:/AndroidStudio/SDK/build-tools/34.0.0'
$taskJava='D:/AndroidStudio/build-tools/jdk-17.0.21.1+2/bin/java.exe'
& "$taskTools/aapt.exe" dump badging $taskBuild *> "$taskOut/apk-badging.txt"
if($LASTEXITCODE){throw 'Badging check failed'}
$taskBadging=Get-Content "$taskOut/apk-badging.txt" -Raw
if($taskBadging -notmatch "versionCode='19'" -or $taskBadging -notmatch "versionName='0.5.3'" -or $taskBadging -notmatch "name='com.example.ai_tooth_protection_elf'"){throw 'Package/version mismatch'}
& $taskJava -jar "$taskTools/lib/apksigner.jar" verify --verbose --print-certs $taskBuild *> "$taskOut/apk-signature.txt"
if($LASTEXITCODE){throw 'Signature verification failed'}
& $taskJava -jar "$taskTools/lib/apksigner.jar" verify --print-certs $taskPrevious *> "$taskOut/previous-apk-signature.txt"
if($LASTEXITCODE){throw 'Previous signature verification failed'}
$taskPattern='certificate SHA-256 digest: ([a-f0-9]+)'
$taskCert=[regex]::Match((Get-Content "$taskOut/apk-signature.txt" -Raw),$taskPattern).Groups[1].Value
$taskOldCert=[regex]::Match((Get-Content "$taskOut/previous-apk-signature.txt" -Raw),$taskPattern).Groups[1].Value
if(!$taskCert -or $taskCert -ne $taskOldCert){throw 'Signing certificate differs'}
$taskZip=[IO.Compression.ZipFile]::OpenRead($taskBuild)
$taskChecks=@()
try {
  foreach($taskRelative in @('assets/icons/dental/fit.svg','assets/icons/dental/capture.svg','assets/icons/dental/clear.svg','assets/icons/dental/restore.svg','assets/icons/dental/release-info.json','assets/web/dental/牙齿乳牙_精简交互预览.html','assets/web/dental/牙齿牙龈_精简交互预览.html','assets/web/dental/care-bridge.js','assets/web/dental/report-capture.js','assets/web/toothbrush/index.html','assets/web/toothbrush/viewer.js','assets/models/toothbrush/assembled-runtime.glb','assets/licenses/DentalVista-LICENSE.txt','assets/licenses/Threejs-LICENSE.txt','assets/licenses/NotoSansSC-OFL.txt','assets/fonts/NotoSansSC-Regular.ttf')) {
    $taskEntry=@($taskZip.Entries | Where-Object {[Uri]::UnescapeDataString($_.FullName) -eq "assets/flutter_assets/$taskRelative"})
    if($taskEntry.Count -ne 1){throw "Missing/duplicate asset $taskRelative"}
    $taskStream=$taskEntry[0].Open()
    try {$taskSha=[Security.Cryptography.SHA256]::Create();$taskHash=[Convert]::ToHexString($taskSha.ComputeHash($taskStream));$taskSha.Dispose()}finally{$taskStream.Dispose()}
    if($taskHash -ne (Get-FileHash -LiteralPath (Join-Path $taskRoot $taskRelative)).Hash){throw "Asset mismatch $taskRelative"}
    $taskChecks+=@{file=$taskRelative;bytes=$taskEntry[0].Length;sha256=$taskHash;pass=$true}
  }
} finally {$taskZip.Dispose()}
New-Item -ItemType Directory -Path $taskDelivery -Force | Out-Null
Copy-Item -LiteralPath $taskBuild -Destination $taskTarget
$taskHash=(Get-FileHash -LiteralPath $taskBuild).Hash
if((Get-FileHash -LiteralPath $taskTarget).Hash -ne $taskHash){throw 'Delivery copy mismatch'}
$taskResult=@{executedAt=(Get-Date).ToUniversalTime().ToString('o');stage='stage7_v1.0';apk=$taskTarget;bytes=(Get-Item -LiteralPath $taskTarget).Length;sha256=$taskHash;versionName='0.5.3';versionCode=19;buildMode='debug';signatureVerified=$true;previousSignatureMatched=$true;certificateSha256=$taskCert;assets=$taskChecks;nativeDeviceTested=$false}
$taskResult | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath "$taskOut/apk-integrity.json" -Encoding utf8
"$taskHash  $([IO.Path]::GetFileName($taskTarget))" | Set-Content -LiteralPath "$taskTarget.sha256" -Encoding utf8
$taskResult | Select-Object stage,bytes,sha256,signatureVerified,previousSignatureMatched | ConvertTo-Json
