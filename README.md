# Project Attack

A Windows desktop virtual-cat companion built with **Electron**, **React**, **JavaScript**, and **SQLite**.

## Day 1 Status

- Project initialized with Electron + React + Vite
- Secure preload bridge (`contextIsolation: true`, `nodeIntegration: false`)
- Transparent, frameless character window
- Modular folder structure ready for Day 2 (SQLite & core services)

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

## Project Structure

```text
├── electron/
│   ├── main.js          # Electron main process entry
│   ├── preload.js       # Secure IPC bridge
│   ├── windows/         # Window factory modules
│   ├── services/        # Main-process services (Day 2+)
│   └── database/        # SQLite connection & schema (Day 2+)
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Application pages/views
│   ├── assets/          # Character sprites & assets (Day 3+)
│   ├── animations/      # Animation helpers (Day 3+)
│   ├── styles/          # CSS styles
│   ├── App.jsx          # Root React component
│   └── main.jsx         # React entry point
├── public/              # Static assets
├── Docx/                # Project documentation
├── package.json
└── README.md
```
