# Project Attack

A cozy Windows desktop virtual-cat companion built with **Electron**, **React**, **JavaScript**, and **SQLite** (`sql.js`).

## Completed Features (Days 01–10)

- **Day 01 — Project Initialization:** Electron + React + Vite setup, secure preload bridge (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`), transparent frameless character window.
- **Day 02 — Database & Core Architecture:** Local SQLite database (`attack.db` in Electron `userData`), 4 tables (`app_settings`, `preset_reminders`, `custom_reminders`, `reminder_executions`), indexes, default seeding, and validated IPC services.
- **Day 03 — Character Assets & Animation:** 16-bit pixel-art tabby cat renderer (`AttackSprite.jsx`) with 9 animation states (`idle`, `walking`, `sitting`, `sleeping`, `stretching`, `playing`, `watching`, `climbing`, `following`), transparent background, and horizontal flipping.
- **Day 04 — Autonomous Behaviour System:** Weighted random behaviour engine with cooldowns, lock support for interactions, and pause/resume.
- **Day 05 — Desktop Movement & Integration:** Multi-display boundary-clamped window roaming, facing-direction sync, and documented boundary-roaming fallback.
- **Day 06 — Cat Interactions & Context Menu:** Single-click random speech bubble, double-click 45–60s cursor-follow mode with click disambiguation, and native right-click context menu.
- **Day 07 — Preset Reminder System:** Background Electron `Notification` scheduler for **Drink Water** and **Stretch** reminders with deduplicated execution records and missed-reminder recovery.
- **Day 08 — Settings & Custom Reminders:** Separate 7-section Settings window (Overview, General, Cat Behaviour, Preset Reminders, Custom Reminders CRUD with recurrence, Startup Settings, About).
- **Day 09 — Integration & Testing:** Syntax checks across all Electron modules and end-to-end SQLite/service integration tests passing.
- **Day 10 — Packaging & Release:** Configured `electron-builder` for Windows x64 NSIS installer with `deleteAppDataOnUninstall: false` to preserve user data.

## Development

```bash
npm install
npm run dev
```

## Production Build & Run

```bash
npm run build
npm start
```

## Windows Packaging (Installer)

Install `electron-builder` (if not already installed) and generate the Windows NSIS installer in `release/`:

```bash
npm install --save-dev electron-builder
npm run dist:win
```

## Project Structure

```text
├── electron/
│   ├── main.js          # Electron main process, IPC, context menu
│   ├── preload.js       # Secure IPC bridge
│   ├── windows/         # Character & Settings window factories
│   ├── services/        # State, settings, movement, reminders, scheduler
│   └── database/        # SQLite schema, migrations, persistence
├── src/
│   ├── components/      # AttackSprite pixel-art renderer
│   ├── pages/           # SettingsWindow (7 sections)
│   ├── assets/          # Attack color palette
│   ├── animations/      # Animation configs & behaviour engine
│   ├── styles/          # Global & Settings CSS
│   ├── App.jsx          # Root view router (Companion / Settings)
│   └── main.jsx         # React entry point
├── Docx/                # Approved project documentation
├── package.json
└── README.md
```
