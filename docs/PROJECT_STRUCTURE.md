# Project structure and responsibilities

## Applications

| Path | Responsibility |
| --- | --- |
| `apps/web/src/App.jsx` | Website page composition and content |
| `apps/web/src/index.css` | Tailwind entry point, typography and global styles |
| `apps/web/src/KhammasPet.jsx` | Browser companion behavior, animation, drag, menu and demo chat |
| `apps/web/src/KhammasPet.css` | Styles isolated to the floating browser companion |
| `apps/web/public/images/khammas-final.webp` | Static marketing artwork |
| `apps/web/public/images/khammas.webp` | Animated browser companion sprite atlas |
| `apps/desktop/Khammas.cs` | Windows WPF companion implementation |
| `apps/desktop/Khammas.csproj` | Windows desktop build configuration |
| `shared/assets/Khammas.png` | Canonical sprite artwork linked into the desktop build output |
| `package.json` | Root npm workspace and convenience scripts |
| `package-lock.json` | Reproducible dependency lock for the npm workspace |
| `.github/workflows/` | Automated web and desktop CI |

## Architecture decisions

- Web and Desktop are separate applications with independent build pipelines.
- The root npm workspace manages the Web app; it does not manage .NET dependencies.
- The desktop app targets .NET Framework 4.8 and uses an SDK-style WPF project.
- `shared/assets/Khammas.png` is the only source copy of the desktop sprite sheet. The desktop project links and copies it into the build output.
- Static web marketing artwork and the web animation sprite atlas remain separate because they have different purposes.
- Generated output (`node_modules`, `dist`, `bin`, `obj`) is excluded from Git.

## Development checks

From the repository root:

```powershell
npm ci
npm run check
npm run desktop:build
```

The Web checks can run on supported Node.js environments. The Desktop build requires Windows and the .NET Framework 4.8 targeting pack.
