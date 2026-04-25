# Clearwave — check clearance tracker

A small full-stack app that lets you check whether a written check has cleared your bank. The design goal was a polished fintech feel (Mercury / Stripe-inspired) with clear status signals.

- **Backend**: Node 18+ / Express — in-memory mock bank data.
- **Frontend**: React 18 + Vite — zero CSS framework, custom design tokens.

> The data is fake — there's no real bank connection. If you want to wire it to a real account, the obvious integration points are in `backend/data/checks.js` (data source) and `backend/server.js` (routes). Plaid's `/transactions` and `/accounts/balance/get` endpoints map 1:1 to the mock schema here.

## Quick look without installing

Open `preview.html` in your browser to see the same UI with mock data baked in — no npm install, no backend required. Great for a design review.

## Run locally (full stack)

You'll need two terminals.

### 1) Backend

```
cd backend
npm install
npm start
```

The API starts on <http://localhost:4000>.

Useful endpoints:

- `GET /api/account` — account summary + rolled-up stats.
- `GET /api/checks?status=pending&q=gas&from=2026-04-01` — filtered list.
- `GET /api/checks/lookup/1044` — look up by check number.
- `POST /api/checks/CHK-1044/simulate-clear` — demo: flip a check to cleared.

### 2) Frontend

```
cd frontend
npm install
npm run dev
```

Vite starts on <http://localhost:5173> and proxies `/api` to the backend.

## Features

- **Dashboard** with account header, balance, and rolled-up stats (cleared / pending / returned).
- **Check list** with search across payee, memo, check number, and category.
- **Status chips** to filter by all / cleared / processing / in the mail / returned / void.
- **Check detail modal** with a 3-step timeline (written → received by bank → cleared), delivery method, and return reason if it bounced.
- **Check lookup by number** — enter `1044` and hit Enter to jump straight to its status.
- **Toast notifications** fire on lookups and when a check transitions to cleared.
- **Keyboard friendly** — Esc closes the modal, Enter/Space selects a row.
- **Responsive** — collapses cleanly on narrow viewports.

## Project structure

```
check-clearance-app/
├── backend/
│   ├── server.js              # Express API
│   ├── data/checks.js         # Mock data + stat helpers
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx            # Top-level state + views
│       ├── index.css          # Design tokens + all styles
│       └── components/
│           ├── Sidebar.jsx
│           ├── AccountCard.jsx
│           ├── StatsRow.jsx
│           ├── Toolbar.jsx
│           ├── CheckList.jsx
│           ├── CheckDetail.jsx
│           ├── LookupHero.jsx
│           └── Toasts.jsx
├── preview.html               # Single-file visual preview
└── README.md
```

## Wiring to a real bank

Bank data is never scraped — real integrations run through a provider:

1. Add Plaid (or your preferred provider) credentials as environment variables on the backend.
2. Replace `data/checks.js` with a module that calls the provider's transaction endpoint and normalizes each transaction to the shape this app expects (`id`, `number`, `payee`, `amount`, `issuedOn`, `postedOn`, `clearedOn`, `status`).
3. Keep the existing Express routes — the frontend won't notice the change.

Never hard-code bank credentials, account numbers, or tokens in the repo.
