# Run from PowerShell with the restored Flutter 3.24.5 toolchain.
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$aliasPath = 'F:/teeth_total/lan-build'
if (!(Test-Path $aliasPath) -or (Get-Item $aliasPath).Target -ne $repo) {
    throw 'Expected lan-build to be a junction to the active 01 repository.'
}
Push-Location $aliasPath
try {
    $env:JAVA_HOME = 'D:/AndroidStudio/build-tools/jdk-17.0.21.1+2'
    $env:ANDROID_HOME = 'D:/AndroidStudio/SDK'
    $env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
    $env:FLUTTER_ROOT = "$aliasPath/output/sdk/flutter"
    $env:PUB_CACHE = "$aliasPath/output/sdk/pub-cache"
    $env:Path = "$env:JAVA_HOME/bin;$env:FLUTTER_ROOT/bin;$env:Path"
    $dart = "$env:FLUTTER_ROOT/bin/cache/dart-sdk/bin/dart.exe"
    $tool = "$env:FLUTTER_ROOT/bin/cache/flutter_tools.snapshot"
    $py = 'D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe'
    & $py -B server/lan_start.py --prepare
    if ($LASTEXITCODE) {throw 'Certificate preparation failed'}
    & $dart $tool --no-version-check pub get --offline
    if ($LASTEXITCODE) {throw 'Flutter dependencies missing'}
    $hostIp = (Get-NetIPAddress -InterfaceAlias WLAN -AddressFamily IPv4 | Where-Object AddressState -eq Preferred | Select-Object -First 1).IPAddress
    if (!$hostIp) {throw 'No WLAN IPv4'}
    $cert = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path 'output/lan-runtime/pin.der')))
    $defines = (@("ELF_CERT=$cert","ELF_HOST=$hostIp") | ForEach-Object {
        [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($_))
    }) -join ','
    $version = (Select-String '^version: ([0-9.]+)\+(\d+)' pubspec.yaml).Matches[0].Groups
    $name = $version[1].Value
    $code = $version[2].Value
    @("sdk.dir=$env:ANDROID_HOME","flutter.sdk=$env:FLUTTER_ROOT",'flutter.buildMode=release',"flutter.versionName=$name","flutter.versionCode=$code") | Set-Content -Encoding ascii android/local.properties
    Push-Location android
    try {
        & ./gradlew.bat "-Dorg.gradle.java.home=$env:JAVA_HOME" "-Pdart-defines=$defines" '-Ptarget-platform=android-arm64' '-Ptarget=lib/main.dart' assembleRelease
        if ($LASTEXITCODE) {throw 'Build failed'}
    } finally {Pop-Location}
    $source = 'build/app/outputs/flutter-apk/app-release.apk'
    & "$env:ANDROID_HOME/build-tools/36.0.0/apksigner.bat" verify $source
    if ($LASTEXITCODE) {throw 'Signature verification failed'}
    $target = "output/lan-runtime/Tooth-Elf-LAN-$name-arm64.apk"
    Copy-Item -LiteralPath $source -Destination $target
    ((Get-FileHash $target).Hash + '  ' + (Split-Path -Leaf $target)) | Set-Content -Encoding ascii "$target.sha256"
    Write-Output $target
} finally {Pop-Location}
