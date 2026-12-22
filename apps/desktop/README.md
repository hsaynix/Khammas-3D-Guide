# Khammas Desktop

Native Windows companion built with C# and WPF.

## Requirements

- Windows 10 or 11
- .NET 8 SDK (or later) to build
- .NET Framework 4.8 runtime to run
- .NET Framework 4.8 Developer Pack / targeting pack when building locally

## Build

From the repository root:

```powershell
npm run desktop:build
```

Or from this directory:

```powershell
dotnet build Khammas.csproj --configuration Release
```

## Run

Run `Start-Khammas.cmd` in this directory, or use the root-level `Start-Khammas.cmd`.

The executable is generated at:

```text
bin/Release/net48/Khammas.exe
```

Keep the generated `Khammas.png` beside the executable. The project copies it from the canonical source at `shared/assets/Khammas.png` during build.

## Controls

- Left-click: jump.
- Drag: move Khammas; he pauses briefly after being moved.
- Right-click: open the context menu.
- Follow mouse: follow the pointer from a distance.
- Walk around: wander near the bottom of the primary display.
- Stay here: stop automatic movement.
- Jump / Wave / Thumbs up / Sad / Think: play an animation.
- Change size: cycle through three sizes.
- Exit Khammas: close the app. Alt+F4 also works when its window is active.

The app uses the primary display work area. It does not record pointer movement or add itself to startup.
