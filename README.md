# Zorvyn — Finance Dashboard (frontend)

A small **React + JavaScript** dashboard for tracking balance, income, expenses, transactions, and simple insights. **No backend** — data is **mocked** and optionally **persisted in the browser** (localStorage) via Zustand.

## Stack

- **React 19** (JavaScript / JSX, not TypeScript)
- **Vite**
- **Tailwind CSS**
- **Zustand** (persist middleware for transactions, role, theme)
- **Recharts** (balance trend + spending breakdown)

## Design & UX

- **Typography:** **Fraunces** (headlines), **Plus Jakarta Sans** (UI), **IBM Plex Mono** (amounts and labels).
- **Inspiration:** **Monarch Money** — large net balance first, warm neutral canvas, soft elevated cards, left accent on the hero metric. **Quicken Simplifi** — **month-to-date snapshot** (`MonthSnapshotBar.jsx`: income, spending, net), **register-style** transaction rows (date · payee/category · amount), optional column headers on `sm+`.
- **Responsive:** Single-column layout on small phones; bento summary from `lg` up; charts adapt with `useMediaQuery`; **safe-area** support; horizontal overflow clipped on `html`/`body`.
- **Interactions:** Touch-friendly controls; scrollable monthly strip on narrow viewports; modal scroll lock + Escape; focus-visible rings.
- **Charts:** Net balance / daily flow / cumulative; spending donut, bars, rank %.

## Setup

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build
npm run preview
```

## Features (assignment mapping)

| Requirement | Implementation |
|-------------|------------------|
| Summary cards (balance, income, expenses) | `SummaryCards.jsx` |
| Time-based chart | Balance trend (area chart) in `BalanceTrendChart.jsx` |
| Categorical chart | Spending by category (donut) in `SpendingBreakdown.jsx` |
| Transactions list | Date, amount, category, type, note in `TransactionsSection.jsx` |
| Filter / sort / search | Search text, category, type filters; sort by date or amount + direction |
| Simulated roles | **Viewer** (read-only) vs **Admin** (add / edit / delete / reset demo) — header dropdown |
| Insights | Top category, month-over-month expenses, net this month — `InsightsPanel.jsx` |
| State | `useFinanceStore.js` — transactions, filters, sort, role, dark mode |
| UX | Responsive layout, empty states for no data / no filter matches |
| Optional | Dark mode toggle, localStorage persistence, CSV/JSON export |

## Project structure

- `src/store/useFinanceStore.js` — global state and derived helpers
- `src/data/seedTransactions.js` — initial mock rows
- `src/components/` — UI sections
- `src/utils/` — formatting and export helpers

## Approach

State is centralized in Zustand so filters, role, and transactions stay in sync across overview, charts, and the table. Charts read the same transaction list as the table. Role only changes **UI affordances** (no real auth). Persistence keeps your edits across reloads without a server.

## Resetting data

As **Admin**, use **Reset demo** to restore the seed dataset. You can also clear site data for this origin in the browser to drop localStorage.
