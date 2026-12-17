# EZ-POS

A personal point-of-sale frontend built with React, TypeScript, Vite, and SQLite.

## Getting started

Install dependencies with `npm install`, then run `npm run dev`. Open the URL printed by Vite and register a new local account. No backend server or `VITE_BACKEND` configuration is needed. Use `npm run build` to create a production build.

## Local data

SQLite runs in the browser through sql.js/WebAssembly. The SQLite database is stored in the browser's IndexedDB for the current origin; accounts, employees, categories, products, onboarding completion, and tax settings remain available after a reload or restart. The app must be served from localhost or HTTPS because password hashing uses the Web Crypto API.

- Data belongs to this browser profile and origin, not to the project folder. Another browser, device, port, or hostname has a separate database. Clearing site data, private browsing, or browser storage eviction can delete it. There is currently no built-in backup or restore feature.
- Existing backend accounts and data are **not** migrated automatically. Register again and recreate the data locally; keep the old database until any needed data is safely exported.
- Passwords are salted and hashed, but this is a local-only app: browser storage and employee PINs are accessible to anyone with access to the browser profile. Login is not a security boundary and there is no password recovery.
- Browsers supporting Web Locks coordinate database writes across tabs. On browsers without Web Locks, use a single tab to avoid conflicting writes.
- The app still needs its frontend assets to be served; it is not configured as an installable offline app.

The cart and payment screens remain simulations: orders are not saved, payments are not processed, and dashboard data is illustrative.
