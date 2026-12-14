param([string[]]$Coordinates=@(
 'io.flutter:armeabi_v7a_release:1.0.0-a18df97ca57a249df5d8d68cd0820600223ce262',
 'io.flutter:arm64_v8a_release:1.0.0-a18df97ca57a249df5d8d68cd0820600223ce262',
 'io.flutter:x86_64_release:1.0.0-a18df97ca57a249df5d8d68cd0820600223ce262',
 'io.flutter:flutter_embedding_release:1.0.0-a18df97ca57a249df5d8d68cd0820600223ce262',
 'androidx.annotation:annotation:1.7.1','androidx.core:core:1.1.0'))
$ErrorActionPreference='Stop'
$taskRoot=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$taskRepo=Join-Path $taskRoot 'output/stage3C_v1.2/maven'
$taskEvidence=Join-Path $taskRoot 'output/stage3C_v1.2/maven-downloads.json'
$taskRows=[Collections.Generic.List[object]]::new()
if(Test-Path -LiteralPath $taskEvidence){foreach($row in (Get-Content -LiteralPath $taskEvidence -Raw | ConvertFrom-Json)){$taskRows.Add($row)}}
function Get-TaskArtifact($url,$file){
 if(Test-Path -LiteralPath $file){return}
 New-Item -ItemType Directory -Path (Split-Path $file) -Force | Out-Null
 & curl.exe --fail --location --silent --show-error --max-time 45 --retry 3 --retry-all-errors --output "$file.part" $url
 if($LASTEXITCODE -ne 0){throw "Official artifact unavailable: $url"}
 Move-Item -LiteralPath "$file.part" -Destination $file
 $taskRows.Add(@{url=$url;file=$file.Substring($taskRoot.Length+1);bytes=(Get-Item -LiteralPath $file).Length;sha256=(Get-FileHash -LiteralPath $file).Hash})
 $taskRows | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $taskEvidence -Encoding utf8
}
foreach($coordinate in $Coordinates){
 $parts=$coordinate.Split(':');$group=$parts[0];$artifact=$parts[1];$version=$parts[2]
 $relative=$group.Replace('.','/')+"/$artifact/$version/$artifact-$version"
 $base=if($group -eq 'io.flutter'){'https://storage.googleapis.com/download.flutter.io/'}elseif($group.StartsWith('androidx.')){'https://dl.google.com/dl/android/maven2/'}else{'https://repo.maven.apache.org/maven2/'}
 $pom=Join-Path $taskRepo "$relative.pom"
 Get-TaskArtifact "$base$relative.pom" $pom
 [xml]$xml=Get-Content -LiteralPath $pom -Raw
 $packaging=[string]$xml.project.packaging
 if(-not $packaging){$packaging='jar'}
 if($packaging -ne 'pom'){Get-TaskArtifact "$base$relative.$packaging" (Join-Path $taskRepo "$relative.$packaging")}
 Write-Output "Fetched official $coordinate ($packaging)"
}
