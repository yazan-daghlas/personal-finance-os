# Personal Finance OS — v0.1.4

Mobile-first, offline-capable static PWA for personal manual finance. Arabic RTL and English LTR, dark/light. No external JavaScript, data backend, or analytics. Data begins empty and is stored per origin in IndexedDB. HTTPS is required on iPhone for service workers and Web Crypto.

## Deploy / install on iPhone
1. Extract the ZIP. Upload contents of the project folder (not a nested folder) to a GitHub repository, or any static HTTPS host you control. Keep the same HTTPS origin/path for future updates. Never upload your financial exports/backups to the repository.
2. For GitHub Pages, enable Settings → Pages → Deploy from a branch → main / root (availability depends on account/repository plan). Open the resulting HTTPS URL in Safari. Share → Add to Home Screen (enable Open as Web App if offered).
3. Open the installed icon and allow initial assets to load online. Add your accounts, enter actual opening balances, verify manual exchange rates, and configure the language/theme. Test airplane mode after initial load.
4. Enable encrypted app lock (optional), export an encrypted backup to Files → On My iPhone, and test restoration with non-sensitive sample data before relying on the app. Do not change the origin or delete website data without a backup. The browser may evict storage; persistent storage is requested, not guaranteed.

## Local development
Use `python -m http.server 8000` from the project root and open `http://localhost:8000` on the development computer. Run `node test-core.cjs` for financial core assertions. There is no build step and no dependency installation.

## Implemented
- Accounts and opening balances, cash flow, transaction search, edits/deletion, transfers including multi-currency amounts, debt records and partial repayments, balance adjustments, income/expense/refund distinctions, integer minor units, FX snapshots and manual rates.
- Categories, manual quick templates, budgets by date range and category, savings reservations, emergency reserve, installment and recurring payment tracking, expected receipts/payments, forecast and purchase simulation, wishlist, assets/investments with manual valuation, project-linked income/expenses, document attachments (3 MB each), warranty dates, category and period reports, purchase price history, CSV export and browser print/PDF.
- Local app lock and encrypted backup using PBKDF2-SHA256 (310,000 iterations), AES-256-GCM, random salt and IV; optional encryption at rest. Without lock, local data is not additionally encrypted. No password recovery.

## Important limitations
This is a working source-code prototype, not a fully validated production finance system. Financial core assertions and JS syntax checks passed. Browser navigation was blocked in the build environment; the UI, offline cache behavior, encryption flow, installation, accessibility and iOS compatibility require real-device testing. No automatic bank imports, cloud sync, AI, native notifications, background reminders or Excel XLSX export. CSV and print-to-PDF are available. The engine models financial event effects and debt balances, not a full double-entry posting journal. Historical net worth and investment performance charts are not implemented. FX conversions and aggregate reporting use floating-point conversions from integer source amounts. Forecasts are simple estimates, not guaranteed balances; debt due dates and wishlist items are not automatically added to forecast, and overlapping plans can be double counted. Recurring payments are manually confirmed. Dates and user-entered data remain as entered, rather than automatically translated. No financial data is provided by default.

## Source
- index.html / style.css: mobile UI shell
- app.js: localized UI, IndexedDB, backup, encryption
- core.js: financial logic
- sw.js / manifest.webmanifest / icons: PWA offline/install configuration
- test-core.cjs: financial tests

## v0.1.1 deployment changes
Flat deployment layout, dedicated 180px iOS icon, and service worker cache scoped to this application path. Other websites under the same origin are not isolated by IndexedDB; use the encrypted lock and avoid untrusted apps on the same origin. Deploy only application code, never financial backups. Browser and physical iPhone tests remain outstanding.

## v0.1.2
Added EGP, per-currency balances and original-currency income/expenses, report period presets, surplus rate and six-month cash-flow bars. FX values are illustrative until manually confirmed. Existing saved data and backups receive the new currency on load without resetting existing transactions. New transactions retain FX snapshots. Nine additional multicurrency assertions pass. Real iPhone UI and offline tests remain required.

## v0.1.3
Quick transaction entry: amount first, single-select touch chips, optional details, remembered last successful new transaction selections (type, account, category, priority, project, destination/debt). Amount, date, notes and template checkbox are not reused. Merchant removed from entry; existing merchant history preserved.

## v0.1.4
One canonical launch URL (GitHub Pages root). Versioned app assets, service worker immediate activation and foreground update checks, visible app version and manual check button. User-requested one-time clean start: active data is now stored in finance-os-local-v2 and the previous finance-os-local database is deleted when the new app opens. Other open old tabs can delay deletion; close them. Subsequent releases must keep finance-os-local-v2 to preserve new data. Local databases remain separate between devices and potentially Safari versus installed iOS app. No server sync.
