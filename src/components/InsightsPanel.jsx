import { useInsights } from '../store/useFinanceStore';
import { formatMoney } from '../utils/format';
import { Money } from './Money';

export function InsightsPanel() {
  const {
    topCategory,
    topAmount,
    expenseThisMonth,
    expenseLastMonth,
    expenseDelta,
    netThisMonth,
  } = useInsights();

  const rows = [
    {
      id: 'top',
      label: 'Largest category',
      value:
        topCategory != null ? (
          <>
            <span className="text-zinc-900 dark:text-zinc-100">{topCategory}</span>
            <span className="mx-1.5 text-zinc-600">·</span>
            <Money className="text-sm font-medium text-violet-600 dark:text-violet-300">
              {formatMoney(topAmount)}
            </Money>
          </>
        ) : (
          <span className="text-zinc-500">—</span>
        ),
    },
    {
      id: 'mom',
      label: 'Expense · this mo vs last',
      value: (
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Money className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {formatMoney(expenseThisMonth)}
          </Money>
          <span className="font-mono text-xs text-zinc-400">vs</span>
          <Money className="text-sm font-medium text-zinc-400">
            {formatMoney(expenseLastMonth)}
          </Money>
          {expenseDelta != null && Number.isFinite(expenseDelta) && (
            <span
              className={`font-mono text-[11px] font-semibold ${
                expenseDelta > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-zinc-500'
              }`}
            >
              {expenseDelta > 0 ? '+' : ''}
              {expenseDelta.toFixed(0)}% MoM
            </span>
          )}
        </span>
      ),
    },
    {
      id: 'net',
      label: 'Net · calendar month',
      value: (
        <Money
          className={`text-sm font-semibold ${
            netThisMonth >= 0 ? 'text-violet-600 dark:text-violet-300' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          {formatMoney(netThisMonth)}
        </Money>
      ),
    },
  ];

  return (
    <section className="surface interactive-lift relative overflow-hidden">
      <div className="border-b border-zinc-100 px-4 py-4 dark:border-white/[0.06] sm:px-6">
        <p className="kicker">Signals</p>
        <h3 className="mt-2 font-display text-lg font-semibold sm:text-xl">
          <span className="heading-mark text-base sm:text-lg">At-a-glance</span>
        </h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Short answers — where spend concentrates and how this month compares.
        </p>
      </div>
      <ul className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
        {rows.map((r) => (
          <li
            key={r.id}
            className="flex flex-col gap-2 px-4 py-4 transition duration-300 hover:bg-violet-50/90 dark:hover:bg-violet-500/[0.06] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
          >
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
              {r.label}
            </span>
            <div className="text-sm text-zinc-800 dark:text-zinc-200">{r.value}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
