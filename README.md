# Needle Window

A free, Windows-first desktop music and lyrics experience built with Tauri, React, and TypeScript. This repository starts an original implementation inspired by the general idea of a desktop record-player experience and animated lyric overlays; it does not use either product's code, branding, or artwork.

## Current status

The first commit on `initial-tauri-player` adds a runnable Tauri 2 + Vite + React shell and an interactive visual prototype. It includes a record-player-inspired home screen, a full-screen presentation toggle, playback controls using sample data, and a style picker with ten original CSS-based preview treatments:

- Ship
- Fisheye
- Visual
- Fisheye Visual
- Codestyle
- Codestyle Visual
- Branches
- Web
- Constellation
- Native Design

The prototype currently uses demo track/lyrics only. It does **not yet** connect to Spotify, Apple Music, Windows media sessions, or a lyrics provider. No subscription, license key, or paid feature is planned.

## Development

Prerequisites: Node.js 20+, Rust stable, and the Windows build tools required by Tauri 2.

```powershell
npm install
npm run tauri dev
```

Create a Windows installer:

```powershell
npm run tauri build
```

## Planned next steps

1. Improve and test each style against real per-word timing data.
2. Add playback/now-playing integration using supported Windows APIs and provider-authorized integrations.
3. Add lyric source adapters, timing adjustment, and missing-lyrics states.
4. Add persistent settings, multi-display selection, overlay behavior, and accessibility controls.
5. Package and test on Windows 10/11.

The ten style names and high-level descriptions are used as feature references; the visual implementation and assets are original. Integrations will respect provider terms and user privacy.
