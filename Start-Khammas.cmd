@echo off
setlocal
pushd "%~dp0apps\desktop" || (
  echo Could not find apps\desktop.
  pause
  exit /b 1
)
call Start-Khammas.cmd
set "RESULT=%ERRORLEVEL%"
popd
exit /b %RESULT%
