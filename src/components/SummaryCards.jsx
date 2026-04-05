import { useSummaryStats } from '../store/useFinanceStore';
import { formatMoney } from '../utils/format';
import { Money } from './Money';

export function SummaryCards() {
  const { totalBalance, income, expense, count } = useSummaryStats();

  return (
    <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12" data-tour="summary">
      {/* Primary metric — indigo rail with neon blue accent */}
      <div className="surface interactive-lift group relative overflow-hidden border-l-[5px] border-l-indigo-500 pl-4 pr-5 transition-[border-color] duration-300 hover:border-orange-500/60 sm:pl-5 sm:pr-6 lg:col-span-7 dark:border-l-violet-500">
        <p className="kicker">Net balance</p>
        <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">All activity to date</p>
        <p className="mt-3">
          <Money className="text-[1.75rem] font-semibold leading-none text-indigo-600 dark:text-indigo-400 sm:text-4xl">
            {formatMoney(totalBalance)}
          </Money>
        </p>
        <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200">
          Lead with the number that matters — then <span className="font-semibold text-indigo-600 dark:text-indigo-300">drill into flows</span>, categories, and synced lines.
        </p>
        <p className="mt-4 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          {count} line{count === 1 ? '' : 's'} in ledger
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-4">
        <div className="surface interactive-lift relative overflow-hidden p-5 before:absolute before:left-0 before:top-3 before:h-8 before:w-1 before:rounded-full before:bg-indigo-500/90 before:content-[''] sm:p-6 dark:before:bg-violet-500/90">
          <p className="pl-3 kicker">Total inflows</p>
          <p className="mt-2 pl-3">
            <Money className="text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">
              {formatMoney(income)}
            </Money>
          </p>
          <p className="mt-3 pl-3 text-xs text-slate-600 dark:text-slate-400">Income & credits</p>
        </div>
        <div className="surface interactive-lift relative overflow-hidden p-5 before:absolute before:left-0 before:top-3 before:h-8 before:w-1 before:rounded-full before:bg-orange-500/80 before:content-[''] sm:p-6 dark:before:bg-slate-500/80">
          <p className="pl-3 kicker">Total outflows</p>
          <p className="mt-2 pl-3">
            <Money className="text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">
              {formatMoney(expense)}
            </Money>
          </p>
          <p className="mt-3 pl-3 text-xs text-slate-600 dark:text-slate-400">Spending & transfers out</p>
        </div>
      </div>
    </div>
  );
}
