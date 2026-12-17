$ErrorActionPreference = 'Stop'
$taskRoot = Split-Path $PSScriptRoot -Parent
$taskUrl = 'http://127.0.0.1:4222/design_preview/index.html?rev=stage6_v1.4#health'
function Test-Preview {
    try {
        $taskRequest = [Net.HttpWebRequest]::Create('http://127.0.0.1:4222/design_preview/index.html')
        $taskRequest.Proxy = $null
        $taskRequest.Timeout = 2000
        $taskResponse = $taskRequest.GetResponse()
        $taskResponse.Close()
        return $true
    } catch { return $false }
}
if (!(Test-Preview)) {
    $taskNode = (Get-Command node -ErrorAction SilentlyContinue).Source
    if (!$taskNode -and (Test-Path 'C:\nvm4w\nodejs\node.exe')) { $taskNode = 'C:\nvm4w\nodejs\node.exe' }
    if (!$taskNode) { throw 'Node.js was not found. Install Node.js to run the local preview.' }
    $env:PREVIEW_PORT = '4222'
    Start-Process -FilePath $taskNode -ArgumentList 'design_preview/serve.cjs' -WorkingDirectory $taskRoot -WindowStyle Hidden -RedirectStandardOutput (Join-Path $env:TEMP 'tooth-elf-preview.log') -RedirectStandardError (Join-Path $env:TEMP 'tooth-elf-preview-error.log')
    for ($taskAttempt = 0; $taskAttempt -lt 20; $taskAttempt++) {
        Start-Sleep -Milliseconds 300
        if (Test-Preview) { break }
    }
}
if (!(Test-Preview)) { throw 'Local preview could not start. See server-error.log.' }
Start-Process $taskUrl
