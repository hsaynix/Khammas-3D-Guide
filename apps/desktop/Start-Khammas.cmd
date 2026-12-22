@echo off
setlocal
pushd "%~dp0" || exit /b 1
where dotnet >nul 2>nul
if errorlevel 1 (
  echo .NET SDK is required. Install the .NET 8 SDK or later.
  pause
  popd
  exit /b 1
)
dotnet build Khammas.csproj --configuration Release
if errorlevel 1 (
  pause
  popd
  exit /b 1
)
start "" "%~dp0bin\Release\net48\Khammas.exe"
popd
