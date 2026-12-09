@echo off
cd /d "%~dp0"
if not exist node_modules\.bin\ng.cmd (
  call npm.cmd install
  if errorlevel 1 exit /b 1
)
call npm.cmd start -- --open
