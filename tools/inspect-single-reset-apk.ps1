$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$taskOut=Join-Path $taskRoot 'output/stage3C_v1.3'
$taskApk=Join-Path $taskRoot 'deliveries/stage3C_v1.3/AI-Tooth-Elf-stage3C_v1.3-release.apk'
$taskBuildTools='D:/AndroidStudio/SDK/build-tools/34.0.0'
& "$taskBuildTools/aapt.exe" dump badging $taskApk | Set-Content "$taskOut/apk-badging.txt"
if($LASTEXITCODE){throw 'aapt badging failed'}
& "$taskBuildTools/aapt.exe" dump permissions $taskApk | Set-Content "$taskOut/apk-permissions.txt"
& "$taskBuildTools/aapt.exe" dump xmltree $taskApk AndroidManifest.xml | Set-Content "$taskOut/apk-manifest.txt"
& 'D:/AndroidStudio/build-tools/jdk-17.0.21.1+2/bin/java.exe' -jar "$taskBuildTools/lib/apksigner.jar" verify --verbose --print-certs $taskApk 2>&1 | Set-Content "$taskOut/signature.txt"
if($LASTEXITCODE){throw 'signature verification failed'}
$taskZip=[IO.Compression.ZipFile]::OpenRead($taskApk)
try {
 foreach($taskEntry in $taskZip.Entries | Where-Object {$_.FullName -match '^classes\d*\.dex$'}){
  $taskDex=Join-Path $taskOut $taskEntry.FullName
  [IO.Compression.ZipFileExtensions]::ExtractToFile($taskEntry,$taskDex,$false)
  & "$taskBuildTools/dexdump.exe" -a $taskDex | Add-Content "$taskOut/dexdump.txt"
  if($LASTEXITCODE){throw 'DEX inspection failed'}
 }
}finally{$taskZip.Dispose()}
& "$PSScriptRoot/verify-single-reset-apk.ps1"
if($LASTEXITCODE){exit $LASTEXITCODE}
