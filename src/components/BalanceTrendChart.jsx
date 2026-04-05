import { useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  useBalanceTrendPoints,
  useCumulativeIncomeExpensePoints,
  useFinanceStore,
  useIncomeExpenseByDay,
} from '../store/useFinanceStore';
import { formatAxisMoneyCompact, formatChartTick, formatMoney } from '../utils/format';
import { EmptyState } from './EmptyState';
import { Money } from './Money';
import { SegmentedControl } from './SegmentedControl';

const ACCENT = '#7c3aed';
const ACCENT_SOFT = 'rgba(124, 58, 237, 0.28)';
const CHART_AXIS = '#a1a1aa';
const CHART_GRID = 'rgba(255, 255, 255, 0.07)';
/** Secondary series — expenses / contrast */
const CHART_MUTED = '#78716c';
const CHART_GOLD = '#d97706';

const TREND_TABS = [
  { value: 'balance', label: 'Net balance' },
  { value: 'daily', label: 'Daily in & out' },
  { value: 'cumulative', label: 'Cumulative flow' },
  { value: 'flow', label: 'Flow Stream' },
];

function BalanceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const v = payload[0].value;
  return (
    <div className="rounded-xl border border-zinc-200 bg-white/98 px-3 py-2 text-sm shadow-xl backdrop-blur-md dark:border-white/12 dark:bg-zinc-900/95">
      <p className="text-xs text-zinc-500">{formatChartTick(label)}</p>
      <Money className="text-sm font-semibold text-violet-600 dark:text-violet-300">{formatMoney(v)}</Money>
    </div>
  );
}

function DailyTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-zinc-200 bg-white/98 px-3 py-2 text-sm shadow-xl backdrop-blur-md dark:border-white/12 dark:bg-zinc-900/95">
      <p className="text-xs font-medium text-zinc-500">{formatChartTick(label)}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="tabular-nums text-zinc-900 dark:text-zinc-100">
          <span className="text-zinc-500">{p.name}:</span>{' '}
          <Money className="text-sm font-semibold">{formatMoney(p.value)}</Money>
        </p>
      ))}
    </div>
  );
}

function CumulativeTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-zinc-200 bg-white/98 px-3 py-2 text-sm shadow-xl backdrop-blur-md dark:border-white/12 dark:bg-zinc-900/95">
      <p className="text-xs font-medium text-zinc-500">{formatChartTick(label)}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="tabular-nums text-zinc-900 dark:text-zinc-100">
          <span style={{ color: p.color }}>{p.name}</span>:{' '}
          <Money className="text-sm font-semibold">{formatMoney(p.value)}</Money>
        </p>
      ))}
    </div>
  );
}

export function BalanceTrendChart() {
  const [tab, setTab] = useState('balance');
  const isNarrow = useMediaQuery('(max-width: 639px)');
  const chartMargin = isNarrow
    ? { top: 4, right: 4, left: 0, bottom: 4 }
    : { top: 8, right: 8, left: 0, bottom: 0 };
  const yAxisW = isNarrow ? 36 : 48;
  const tickGap = isNarrow ? 10 : 24;
  const count = useFinanceStore((s) => s.transactions.length);
  const balanceData = useBalanceTrendPoints();
  const dailyData = useIncomeExpenseByDay();
  const cumulativeData = useCumulativeIncomeExpensePoints();

  const descriptions = {
    balance: 'Running <strong>net after each line</strong> \u2014 \"where you stand\" over time.',
    daily: 'How much <strong>came in vs went out</strong> on each day (not netted).',
    cumulative: '<strong>Total income</strong> logged vs <strong>total expenses</strong> logged, both climbing over time.',
    flow: '<strong>Pipeline visualization</strong> \u2014 see money flowing: income stream vs spending stream, width shows magnitude.',
  };

  if (count === 0) {
    return (
      <section className="surface interactive-lift relative overflow-hidden p-5 sm:p-6">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent" />
        <p className="kicker">Time series</p>
        <h3 className="mt-2 font-display text-lg font-semibold">
          <span className="heading-mark text-base">Money over time</span>
        </h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Pick a view once you have data — balance, daily flow, or cumulative totals.
        </p>
        <div className="mt-4">
          <EmptyState title="Nothing to plot yet" description="Add transactions to unlock these views." />
        </div>
      </section>
    );
  }

  return (
    <section className="surface interactive-lift relative overflow-hidden p-5 sm:p-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="kicker">Time series</p>
          <h3 className="mt-2 font-display text-lg font-semibold">
            <span className="heading-mark text-base">Money over time</span>
          </h3>
          <p className="mt-1 max-w-md text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
            {descriptions[tab]}
          </p>
        </div>
        <SegmentedControl value={tab} onChange={setTab} options={TREND_TABS} className="sm:shrink-0" />
      </div>

      <div
        key={tab}
        className="relative mt-5 h-[min(280px,52svh)] min-h-[200px] w-full max-w-full animate-chart-in sm:h-64 sm:min-h-[16rem] md:min-h-[18rem]"
      >
        <ResponsiveContainer width="100%" height="100%" debounce={50}>
          {tab === 'balance' && (
            <AreaChart data={balanceData} margin={chartMargin}>
              <defs>
                <linearGradient id="fillBalanceAccent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={ACCENT_SOFT} />
                  <stop offset="100%" stopColor="rgba(124, 58, 237, 0)" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatChartTick}
                tick={{ fontSize: isNarrow ? 10 : 11, fill: CHART_AXIS }}
                minTickGap={tickGap}
              />
              <YAxis
                tickFormatter={(v) => formatAxisMoneyCompact(v)}
                tick={{ fontSize: isNarrow ? 10 : 11, fill: CHART_AXIS }}
                width={yAxisW}
              />
              <Tooltip content={<BalanceTooltip />} />
              <Area
                type="monotone"
                dataKey="balance"
                stroke={ACCENT}
                strokeWidth={2.5}
                fill="url(#fillBalanceAccent)"
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0, fill: ACCENT }}
              />
            </AreaChart>
          )}

          {tab === 'daily' && (
            <BarChart data={dailyData} margin={chartMargin}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatChartTick}
                tick={{ fontSize: isNarrow ? 10 : 11, fill: CHART_AXIS }}
                minTickGap={isNarrow ? 8 : 16}
              />
              <YAxis
                tickFormatter={(v) => formatAxisMoneyCompact(v)}
                tick={{ fontSize: isNarrow ? 10 : 11, fill: CHART_AXIS }}
                width={yAxisW}
              />
              <Tooltip content={<DailyTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12 }}
                formatter={(val) => <span className="text-zinc-600 dark:text-zinc-400">{val}</span>}
              />
              <Bar dataKey="income" name="Income" fill={ACCENT} radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="expense" name="Expenses" fill={CHART_MUTED} radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          )}

          {tab === 'cumulative' && (
            <LineChart data={cumulativeData} margin={chartMargin}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatChartTick}
                tick={{ fontSize: isNarrow ? 10 : 11, fill: CHART_AXIS }}
                minTickGap={tickGap}
              />
              <YAxis
                tickFormatter={(v) => formatAxisMoneyCompact(v)}
                tick={{ fontSize: isNarrow ? 10 : 11, fill: CHART_AXIS }}
                width={yAxisW}
              />
              <Tooltip content={<CumulativeTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12 }}
                formatter={(val) => <span className="text-zinc-600 dark:text-zinc-400">{val}</span>}
              />
              <Line
                type="monotone"
                dataKey="cumulativeIncome"
                name="Income (total)"
                stroke={ACCENT}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="cumulativeExpense"
                name="Expenses (total)"
                stroke={CHART_GOLD}
                strokeWidth={2}
                strokeDasharray="6 4"
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          )}

          {tab === 'flow' && (
            <svg width="100%" height="100%" viewBox="0 0 600 200" className="overflow-visible">
              <defs>
                <linearGradient id="incomeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={ACCENT} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={ACCENT} stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="expenseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={CHART_GOLD} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={CHART_GOLD} stopOpacity="0.8" />
                </linearGradient>
              </defs>
              
              {/* Timeline axis */}
              <line x1="20" y1="100" x2="580" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              
              {/* Income stream (top) */}
              <text x="10" y="40" fontSize="11" fill="rgba(124,58,237,0.7)" fontWeight="600">IN</text>
              <path
                d={`M 20 60 ${dailyData.map((d, i) => `L ${20 + (i / (dailyData.length - 1 || 1)) * 560} ${60 - Math.min((d.income / Math.max(...dailyData.map(x => x.income || 1))) * 35, 35)}`).join(' ')}`}
                fill="url(#incomeGradient)"
                stroke={ACCENT}
                strokeWidth="1.5"
                opacity="0.85"
              />
              
              {/* Expense stream (bottom) */}
              <text x="10" y="165" fontSize="11" fill={`rgba(${CHART_GOLD === '#d97706' ? '217,119,6' : '0,0,0'},0.7)`} fontWeight="600">OUT</text>
              <path
                d={`M 20 140 ${dailyData.map((d, i) => `L ${20 + (i / (dailyData.length - 1 || 1)) * 560} ${140 + Math.min((d.expense / Math.max(...dailyData.map(x => x.expense || 1))) * 35, 35)}`).join(' ')}`}
                fill="url(#expenseGradient)"
                stroke={CHART_GOLD}
                strokeWidth="1.5"
                opacity="0.85"
              />
              
              {/* Center balance indicator */}
              <line x1="20" y1="100" x2="580" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" strokeDasharray="4 4" />
              <text x="590" y="104" fontSize="10" fill="rgba(255,255,255,0.4)" textAnchor="start">Balance</text>
            </svg>
          )}
        </ResponsiveContainer>
      </div>
    </section>
  );
}
