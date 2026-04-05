import { useMemo, useState } from 'react';
import { providerLabel } from '../data/syncProviders';
import {
  CATEGORIES,
  useFilteredTransactions,
  useFinanceStore,
} from '../store/useFinanceStore';
import { downloadJson, downloadTransactionsCsv } from '../utils/exportCsv';
import { formatFeedDate, formatMoney, formatShortDate } from '../utils/format';
import { EmptyState } from './EmptyState';
import { Money } from './Money';
import { TransactionFormModal } from './TransactionFormModal';

function categoryInitial(cat) {
  return (cat && cat[0] ? cat[0] : '?').toUpperCase();
}

const inputClass =
  'mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15 hover:border-slate-300 dark:border-white/10 dark:bg-zinc-950/40 dark:text-zinc-100 dark:shadow-inner dark:placeholder:text-zinc-500 dark:focus:border-violet-500/60 dark:focus:ring-violet-500/20 dark:hover:border-white/15 sm:min-h-0 sm:py-2 sm:text-sm';

const btnSecondary =
  'inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50/70 active:translate-y-0 disabled:pointer-events-none disabled:opacity-40 dark:border-white/10 dark:bg-zinc-950/40 dark:text-zinc-200 dark:hover:border-violet-500/30 dark:hover:bg-zinc-900/70 sm:min-h-[40px]';

const btnPrimary =
  'inline-flex min-h-[44px] items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-500 hover:shadow-md active:translate-y-0 dark:bg-indigo-600 dark:shadow-[0_0_24px_-8px_rgba(79,70,229,0.5)] dark:hover:shadow-[0_0_32px_-6px_rgba(79,70,229,0.6)] sm:min-h-[40px]';

export function TransactionsSection() {
  const role = useFinanceStore((s) => s.role);
  const transactions = useFinanceStore((s) => s.transactions);
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const updateTransaction = useFinanceStore((s) => s.updateTransaction);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);
  const resetFilters = useFinanceStore((s) => s.resetFilters);
  const resetDemoData = useFinanceStore((s) => s.resetDemoData);
  const triggerCelebration = useFinanceStore((s) => s.triggerCelebration);

  const filterSearch = useFinanceStore((s) => s.filterSearch);
  const setFilterSearch = useFinanceStore((s) => s.setFilterSearch);
  const filterCategory = useFinanceStore((s) => s.filterCategory);
  const setFilterCategory = useFinanceStore((s) => s.setFilterCategory);
  const filterType = useFinanceStore((s) => s.filterType);
  const setFilterType = useFinanceStore((s) => s.setFilterType);
  const sortBy = useFinanceStore((s) => s.sortBy);
  const sortDir = useFinanceStore((s) => s.sortDir);
  const setSort = useFinanceStore((s) => s.setSort);

  const filtered = useFilteredTransactions();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const isAdmin = role === 'admin';
  const hasAny = transactions.length > 0;
  const hasFiltered = filtered.length > 0;

  const categoryOptions = useMemo(() => {
    const set = new Set(CATEGORIES);
    for (const t of transactions) set.add(t.category);
    return Array.from(set).sort();
  }, [transactions]);

  function handleSave(payload) {
    if (editing) updateTransaction(editing.id, payload);
    else {
      addTransaction(payload);
      if (payload.type === 'expense') triggerCelebration();
    }
    setEditing(null);
  }

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(row) {
    setEditing(row);
    setModalOpen(true);
  }

  return (
    <div className="space-y-4">
      <div className="surface interactive-lift flex flex-col gap-4 p-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-3">
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block kicker">
            Search
            <input
              type="search"
              value={filterSearch}
              onChange={(e) => setFilterSearch(e.target.value)}
              placeholder="Category, note…"
              className={inputClass}
              enterKeyHint="search"
            />
          </label>
          <label className="block kicker">
            Category
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className={inputClass}
              aria-label="Filter by category"
            >
              <option value="all">All</option>
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block kicker">
            Type
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={inputClass}
              aria-label="Filter by transaction type"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="block kicker">
            Sort
            <div className="mt-1.5 flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSort(e.target.value, sortDir)}
                className={`${inputClass} min-w-0 flex-1`}
                aria-label="Sort by field"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
              </select>
              <button
                type="button"
                onClick={() => setSort(sortBy, sortDir === 'asc' ? 'desc' : 'asc')}
                className="tap-target shrink-0 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-sm font-semibold text-zinc-700 touch-manipulation transition hover:border-violet-300 hover:text-violet-700 dark:border-white/10 dark:bg-zinc-950/50 dark:text-zinc-300 dark:hover:border-violet-500/30 dark:hover:text-violet-200"
                title={`Sort ${sortDir === 'asc' ? 'ascending' : 'descending'} — tap to reverse`}
                aria-label={`Reverse sort order. Currently ${sortDir === 'asc' ? 'ascending' : 'descending'}`}
              >
                {sortDir === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </label>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-end">
          <button
            type="button"
            onClick={() => resetFilters()}
            className={`${btnSecondary} w-full sm:w-auto`}
          >
            Clear filters
          </button>
          {isAdmin && (
            <button type="button" onClick={openAdd} className={`${btnPrimary} w-full sm:w-auto`}>
              Add transaction
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-zinc-600 dark:text-zinc-400">
          Showing{' '}
          <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{filtered.length}</span>{' '}
          of{' '}
          <span className="font-mono">{transactions.length}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => downloadTransactionsCsv(filtered)}
            disabled={!hasFiltered}
            aria-disabled={!hasFiltered}
            title={!hasFiltered ? 'Nothing to export — adjust filters' : 'Download CSV file'}
            className={btnSecondary}
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => downloadJson({ exportedAt: new Date().toISOString(), rows: filtered })}
            disabled={!hasFiltered}
            aria-disabled={!hasFiltered}
            title={!hasFiltered ? 'Nothing to export — adjust filters' : 'Download JSON file'}
            className={btnSecondary}
          >
            Export JSON
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all transactions to the demo dataset?')) resetDemoData();
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-violet-200 px-4 text-sm font-medium text-violet-700 transition duration-300 hover:-translate-y-0.5 hover:bg-violet-50 hover:shadow-sm dark:border-violet-500/35 dark:text-violet-300 dark:hover:bg-violet-950/40 dark:hover:shadow-[0_0_20px_-8px_rgba(124,58,237,0.35)] sm:min-h-[40px]"
            >
              Reset demo
            </button>
          )}
        </div>
      </div>

      {!hasAny ? (
        <EmptyState
          title="No transactions yet"
          description={
            isAdmin
              ? 'Use “Add transaction” (Admin) to create your first line.'
              : 'Switch role to Admin in the header to add data.'
          }
        />
      ) : !hasFiltered ? (
        <EmptyState title="No matches" description="Clear search or filters to see more." icon="⌕" />
      ) : (
        <div className="surface interactive-lift overflow-hidden p-0">
          {/* Column headers — Simplifi / register clarity */}
          <div className="hidden grid-cols-[4.5rem_1fr_auto] gap-3 border-b border-zinc-100 px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:border-white/[0.06] sm:grid sm:px-5">
            <span>Date</span>
            <span>Payee / category</span>
            <span className="text-right">Amount</span>
          </div>
          <ul className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
            {filtered.map((row) => (
              <li
                key={row.id}
                className="group/row grid grid-cols-1 gap-2 px-4 py-4 transition duration-300 hover:-translate-y-px hover:bg-violet-50/90 hover:shadow-[inset_3px_0_0_rgba(124,58,237,0.3)] dark:hover:bg-violet-500/[0.06] dark:hover:shadow-[inset_3px_0_0_rgba(167,139,250,0.35)] sm:grid-cols-[4.5rem_1fr_auto] sm:items-start sm:gap-3 sm:px-5"
              >
                <div className="flex items-center justify-between gap-2 sm:block sm:text-right sm:pt-0.5">
                  <span className="font-mono text-[13px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                    {formatFeedDate(row.date)}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide sm:hidden ${
                      row.type === 'income'
                        ? 'bg-violet-100 text-violet-900 ring-1 ring-violet-200/80 dark:bg-violet-950/50 dark:text-violet-200 dark:ring-violet-500/25'
                        : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300'
                    }`}
                  >
                    {row.type}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-start gap-2">
                    <div
                      className="mt-0.5 hidden h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 font-mono text-[10px] font-bold text-zinc-500 transition group-hover/row:border-violet-300 dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-400 dark:group-hover/row:border-violet-500/25 sm:flex"
                      aria-hidden
                    >
                      {categoryInitial(row.category)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                        {row.category}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {row.note || '—'}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span
                          className={`hidden rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide sm:inline-flex ${
                            row.type === 'income'
                              ? 'bg-violet-100 text-violet-900 ring-1 ring-violet-200/80 dark:bg-violet-950/50 dark:text-violet-200 dark:ring-violet-500/25'
                              : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300'
                          }`}
                        >
                          {row.type}
                        </span>
                        {row.source === 'sync' && row.syncProvider ? (
                          <span className="inline-flex rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-amber-900 dark:border-amber-500/25 dark:bg-amber-500/15 dark:text-amber-200">
                            Synced · {providerLabel(row.syncProvider)}
                          </span>
                        ) : null}
                        <span className="font-mono text-[11px] text-zinc-500">
                          {formatShortDate(row.date)}
                        </span>
                        {isAdmin && (
                          <span className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => openEdit(row)}
                              className="touch-manipulation rounded-md px-2 py-1.5 text-sm font-medium text-violet-600 transition hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-950/40"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm('Remove this line?')) deleteTransaction(row.id);
                              }}
                              className="touch-manipulation rounded-md px-2 py-1.5 text-sm font-medium text-zinc-500 transition hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/[0.06]"
                            >
                              Delete
                            </button>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-2 sm:block sm:text-right">
                  <Money
                    className={`text-lg font-semibold sm:text-xl ${
                      row.type === 'income' ? 'text-violet-600 dark:text-violet-300' : 'text-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    {row.type === 'expense' ? '−' : '+'}
                    {formatMoney(row.amount)}
                  </Money>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {role === 'viewer' && (
        <p className="text-center text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-indigo-600 dark:text-indigo-300">Viewer</span> \u2014 <strong>read-only</strong>. Switch to <span className="font-semibold text-indigo-600 dark:text-indigo-300">Admin</span> in the header to <strong>edit</strong>.
        </p>
      )}

      <TransactionFormModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        initial={editing}
        onSave={handleSave}
      />
    </div>
  );
}
