# ADB Video Player – Complete Project

All three projects organized in one single GitHub-ready folder for future development:

```text
ADB-Video-Player-GitHub-Ready/
├── desktop/    # Windows & Ubuntu Electron + React + TypeScript + SQLite + FFmpeg app
├── android/    # Android 9+ Kotlin/Gradle app
└── web/        # Study Playlist Studio (HTML/CSS/JS web app)
```

## 1. Desktop (Windows & Ubuntu) — [`desktop/`](./desktop)
```bash
cd desktop
npm install
npm run build      # Build Vite renderer + Electron main process
npm test           # Type-check + run unit tests
npm run dist:win   # Build Windows Setup & Portable EXEs
npm run dist:deb   # Cross-build Ubuntu/Debian .deb package
```

## 2. Android (API 28+ / Android 9+) — [`android/`](./android)
Open `android/` in Android Studio or build with Gradle (`./gradlew assembleDebug` or configure your own signing keystore for release builds).

## 3. Web App (Study Playlist Studio) — [`web/`](./web)
Open `web/index.html` in a browser or run `web/start.bat` (uses `serve.ps1`).

---
> **Note:** Build caches, `node_modules/`, compiled outputs (`dist/`, `dist-electron/`, `release/`, `android/app/build/`), `local.properties`, `.sqlite` databases, and the private Android keystore (`adb-release.jks`) are excluded so this folder uploads cleanly to GitHub without hitting the 100 MB file limit or exposing private keys. Upload your `.exe`, `.deb`, and `.apk` installers via **GitHub Releases**.
