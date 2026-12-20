@echo off
rem Resolve deploy.sh's WSL path from this file's own location, so it works on any machine.
for /f "usebackq delims=" %%i in (`wsl -d Ubuntu wslpath -a "%~dp0deploy.sh" 2^>nul`) do set "WSL_SCRIPT=%%i"
if not defined WSL_SCRIPT (
  echo Could not resolve the WSL path for deploy.sh.
  exit /b 1
)
wsl -d Ubuntu bash -c "%WSL_SCRIPT%"