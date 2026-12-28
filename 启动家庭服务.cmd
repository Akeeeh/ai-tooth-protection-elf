@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $ip=(Get-NetIPAddress -InterfaceAlias WLAN -AddressFamily IPv4 | Where-Object AddressState -eq Preferred | Select-Object -First 1).IPAddress; if(-not $ip){throw 'Connect WLAN first'}; $info='server/data/household/connection.txt'; if((Test-Path $info) -and (Get-NetTCPConnection -LocalAddress $ip -LocalPort 8743 -State Listen -ErrorAction SilentlyContinue)){Get-Content $info;exit}; & 'D:/develop/AI_smart_toothbrush_env/venv/Scripts/python.exe' -B server/lan_start.py $ip --display"
pause
