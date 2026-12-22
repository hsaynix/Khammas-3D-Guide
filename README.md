# Khammas

Khammas is a digital companion delivered as two independently buildable applications:

- **Web** — React 19, Vite, Tailwind CSS v4, Framer Motion and Lucide React.
- **Windows Desktop** — C# and WPF targeting .NET Framework 4.8.

This repository uses a lightweight monorepo structure. The web and desktop applications have separate runtimes and build processes; only the source artwork is shared.

## Repository structure

```text
KhammasDesktop/
├── .github/workflows/       # CI checks for Web and Windows Desktop
├── .vscode/                 # Shared VS Code recommendations and settings
├── apps/
│   ├── desktop/             # C# / WPF Windows application
│   │   ├── Khammas.cs
│   │   ├── Khammas.csproj
│   │   ├── Start-Khammas.cmd
│   │   └── README.md
│   └── web/                 # React + Vite website
│       ├── public/
│       ├── src/
│       ├── package.json
│       └── vite.config.js
├── docs/                    # Architecture and maintenance documentation
├── shared/assets/           # Canonical artwork shared by applications
├── .editorconfig
├── .gitignore
├── package.json             # Root npm workspace and web commands
├── package-lock.json        # Single lockfile for the npm workspace
└── KhammasDesktop.code-workspace
```

## Requirements

### Web
- Node.js 22.18+
- npm 10+

### Windows Desktop
- Windows 10 or 11
- .NET 8 SDK (or later) to build the SDK-style project
- .NET Framework 4.8 runtime to run the desktop application

## Web development

Run these commands from the repository root:

```powershell
npm ci
npm run dev
```

Vite prints the local development URL (normally `http://localhost:5173`).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the web development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the production website into `apps/web/dist` |
| `npm run check` | Run lint and production build |
| `npm run preview` | Preview the production build |

The web app can also be worked on directly from `apps/web`, but use the root lockfile and prefer running npm installation commands from the repository root.

## Windows Desktop development

Build from the repository root:

```powershell
npm run desktop:build
```

Or open `apps/desktop/Khammas.csproj` in Visual Studio / build it with the .NET SDK.

To build and launch using the Windows helper script, run:

```powershell
.\Start-Khammas.cmd
```

The desktop project links `shared/assets/Khammas.png` into its output as `Khammas.png`. This is the single source artwork file; do not add duplicate copies under application folders.

## VS Code

Open `KhammasDesktop.code-workspace`. Install the recommended extensions when VS Code prompts you.

## Architecture rules

- Keep Web and Windows Desktop independently buildable.
- Keep web dependencies in `apps/web/package.json`; the root package only orchestrates workspace scripts.
- Keep one npm lockfile at the repository root.
- Keep shared source artwork in `shared/assets/`; reference it from application projects instead of copying it.
- Do not commit generated folders such as `node_modules`, `dist`, `bin` or `obj`.
- Keep application-specific documentation next to each application.

## Quality checks

Before opening a pull request:

```powershell
npm ci
npm run check
npm run desktop:build
```

The desktop build requires Windows and the .NET Framework 4.8 targeting pack. The GitHub Actions workflows run the web checks and Windows desktop build independently.
