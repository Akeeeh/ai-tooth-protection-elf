@echo off
cd /d "%~dp0"
if exist "server\data\household\connection.txt" echo stop>"server\data\household\stop.request"
