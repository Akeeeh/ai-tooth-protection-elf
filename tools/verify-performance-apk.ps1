$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$taskOut=Join-Path $taskRoot 'output/stage3C_v1.4'
$taskArchive=Join-Path $taskRoot 'archive/stage3C_v1.3'
$taskApkPath=Join-Path $taskRoot 'deliveries/stage3C_v1.4/AI-Tooth-Elf-stage3C_v1.4-release.apk'
$taskResults=[Collections.Generic.List[object]]::new()
function Check-Task($name,$pass){$taskResults.Add(@{name=$name;pass=[bool]$pass})}
function Hash-TaskEntry($entry){$stream=$entry.Open();try{return [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($stream))}finally{$stream.Dispose()}}
foreach($line in Get-Content (Join-Path $taskArchive 'SHA256SUMS.txt')){Check-Task "archive $($line.Substring(66))" ((Get-FileHash -LiteralPath (Join-Path $taskArchive $line.Substring(66))).Hash -eq $line.Substring(0,64))}
$taskArchiveZip=Join-Path $taskRoot 'archives/stage3C_v1.3-before-stage3C_v1.4.zip'
$taskZip=[IO.Compression.ZipFile]::OpenRead($taskArchiveZip)
try{foreach($file in Get-ChildItem $taskArchive -File -Recurse -Force){$relative=$file.FullName.Substring($taskArchive.Length+1).Replace('\','/');$entry=$taskZip.GetEntry('stage3C_v1.3/'+$relative);Check-Task "archive ZIP $relative" ($null-ne$entry -and (Hash-TaskEntry $entry)-eq(Get-FileHash -LiteralPath $file.FullName).Hash)}}finally{$taskZip.Dispose()}
$taskApk=[IO.Compression.ZipFile]::OpenRead($taskApkPath)
try{
 foreach($relative in @('assets/web/dental/牙齿牙龈_精简交互预览.html','assets/web/dental/care-bridge.js','assets/web/toothbrush/index.html','assets/web/toothbrush/viewer.js','assets/models/toothbrush/assembled-runtime.glb','assets/licenses/DentalVista-LICENSE.txt','assets/licenses/THIRD_PARTY.md')){
  $entry=$taskApk.Entries|Where-Object {[Uri]::UnescapeDataString($_.FullName)-eq"assets/flutter_assets/$relative"}|Select-Object -First 1
  Check-Task "APK exact source asset $relative" ($null-ne$entry -and (Hash-TaskEntry $entry)-eq(Get-FileHash -LiteralPath (Join-Path $taskRoot $relative)).Hash)
 }
 foreach($abi in @('armeabi-v7a','arm64-v8a','x86_64')){foreach($library in @('libapp.so','libflutter.so')){Check-Task "AOT $abi $library" ($null-ne$taskApk.GetEntry("lib/$abi/$library"))}}
 Check-Task 'Release has no Dart debug kernel' ($null-eq$taskApk.GetEntry('assets/flutter_assets/kernel_blob.bin'))
 Check-Task 'Whole HTML platform not wrapped inside APK' (-not @($taskApk.Entries|Where-Object {$_.FullName -like '*design_preview/index.html'}).Count)
}finally{$taskApk.Dispose()}
$taskRaw=(Get-FileHash -LiteralPath (Join-Path $taskRoot 'assets/web/dental/牙齿牙龈_精简交互预览.html')).Hash
Check-Task 'original single dental HTML unchanged' ($taskRaw-eq(Get-FileHash -LiteralPath 'F:\WorkBuddy_workplace\AI_smart_toothbrush\智能牙刷牙齿模型搜集\牙齿牙龈_精简交互预览.html').Hash)
$taskBadging=Get-Content (Join-Path $taskOut 'apk-badging.txt') -Raw
Check-Task 'Package/versionCode12/versionName0.3.5' ($taskBadging -match "name='com.example.ai_tooth_protection_elf' versionCode='12' versionName='0.3.5'")
$taskManifest=Get-Content (Join-Path $taskOut 'apk-manifest.txt') -Raw
Check-Task 'Application is not debuggable' ($taskManifest -notmatch 'android:debuggable[^\r\n]*0xffffffff')
$taskPermissions=Get-Content (Join-Path $taskOut 'apk-permissions.txt') -Raw
Check-Task 'No camera/bluetooth/gallery/external storage permission' ($taskPermissions -notmatch 'android.permission.(CAMERA|BLUETOOTH|READ_EXTERNAL_STORAGE|WRITE_EXTERNAL_STORAGE|READ_MEDIA_)')
$taskSignature=Get-Content (Join-Path $taskOut 'signature.txt') -Raw
$taskOldSignature=Get-Content (Join-Path $taskOut 'previous-signature.txt') -Raw
$taskCert=[regex]::Match($taskSignature,'certificate SHA-256 digest: (\w+)').Groups[1].Value
$taskOldCert=[regex]::Match($taskOldSignature,'certificate SHA-256 digest: (\w+)').Groups[1].Value
Check-Task 'APK signature v1 and v2 verified' ($taskSignature -match 'v1 scheme[^\r\n]*true' -and $taskSignature -match 'v2 scheme[^\r\n]*true')
Check-Task 'Same signer as previous test APK' ($taskCert -and $taskCert-eq$taskOldCert)
$taskMapping=Get-Content -LiteralPath (Join-Path $taskRoot 'build/app/outputs/mapping/release/mapping.txt') -Raw
$taskMappedClass=[regex]::Match($taskMapping,'(?m)^io\.flutter\.plugins\.webviewflutter\.JavaScriptChannel -> ([^:]+):').Groups[1].Value.Replace('.','/')
$taskDex=Get-Content -LiteralPath (Join-Path $taskOut 'dexdump.txt') -Raw
$taskChannel=[regex]::Match($taskDex,"(?ms)Class descriptor  : 'L"+[regex]::Escape($taskMappedClass)+";'(.*?)(?=^Class #|\z)").Groups[1].Value
Check-Task 'Compiled DEX preserves public postMessage with runtime JavascriptInterface' ($taskChannel -match "name\s+: 'postMessage'" -and $taskChannel -match 'access\s+: 0x0001 \(PUBLIC\)' -and $taskDex -match "Annotations on method[^\r\n]*'postMessage'\r?\n\s+VISIBILITY_RUNTIME Landroid/webkit/JavascriptInterface;")
Check-Task 'Delivered APK matches completed Release build' ((Get-FileHash -LiteralPath $taskApkPath).Hash-eq(Get-FileHash -LiteralPath (Join-Path $taskRoot 'build/app/outputs/apk/release/app-release.apk')).Hash)
$taskResult=@{version='stage3C_v1.4';applicationVersion='0.3.5+12';passed=@($taskResults|Where-Object pass).Count;failed=@($taskResults|Where-Object {-not $_.pass}).Count;checks=$taskResults;apkBytes=(Get-Item -LiteralPath $taskApkPath).Length;apkSha256=(Get-FileHash -LiteralPath $taskApkPath).Hash;certificateSha256=$taskCert;archiveZipBytes=(Get-Item -LiteralPath $taskArchiveZip).Length;archiveZipSha256=(Get-FileHash -LiteralPath $taskArchiveZip).Hash}
$taskResult|ConvertTo-Json -Depth 7|Set-Content -LiteralPath (Join-Path $taskOut 'apk-integrity.json') -Encoding utf8
Write-Output "Acceptance APK: $($taskResult.passed) checks passed / $($taskResult.failed) failed; $($taskResult.apkBytes) bytes"
if($taskResult.failed){$taskResults|Where-Object {-not $_.pass}|ConvertTo-Json;exit 1}
