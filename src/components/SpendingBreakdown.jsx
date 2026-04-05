import { useMemo, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useSpendingByCategory } from '../store/useFinanceStore';
import { formatMoney, formatAxisMoneyCompact } from '../utils/format';
import { EmptyState } from './EmptyState';
import { Money } from './Money';
import { SegmentedControl } from './SegmentedControl';

const VIOLET_RAMP = [
  '#ddd6fe',
  '#c4b5fd',
  '#a78bfa',
  '#8b5cf6',
  '#7c3aed',
  '#6d28d9',
  '#5b21b6',
  '#4c1d95',
  '#2e1065',
];

const SPEND_TABS = [
  { value: 'donut', label: 'Donut' },
  { value: 'bars', label: 'Bars' },
  { value: 'split', label: 'Rank %' },
  { value: 'waterfall', label: 'Waterfall' },
];

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/98 px-3 py-2 text-sm shadow-xl backdrop-blur-md dark:border-white/12 dark:bg-zinc-900/95">
      <p className="font-semibold text-slate-900 dark:text-slate-100">{name}</p>
      <Money className="text-sm font-medium text-indigo-600 dark:text-indigo-300">{formatMoney(value)}</Money>
    </div>
  );
}

function BarTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/98 px-3 py-2 text-sm shadow-xl backdrop-blur-md dark:border-white/12 dark:bg-zinc-900/95">
      <p className="font-semibold text-slate-900 dark:text-slate-100">{name}</p>
      <Money className="text-sm font-medium text-indigo-600 dark:text-indigo-300">{formatMoney(value)}</Money>
    </div>
  );
}

export function SpendingBreakdown() {
  const [tab, setTab] = useState('donut');
  const isNarrow = useMediaQuery('(max-width: 639px)');
  const raw = useSpendingByCategory();

  const totalExpense = useMemo(() => raw.reduce((s, r) => s + r.value, 0), [raw]);

  const ranked = useMemo(() => {
    if (totalExpense <= 0) return [];
    return raw.map((r, i) => ({
      ...r,
      pct: (r.value / totalExpense) * 100,
      color: VIOLET_RAMP[i % VIOLET_RAMP.length],
    }));
  }, [raw, totalExpense]);

  const barData = useMemo(() => [...raw].sort((a, b) => b.value - a.value), [raw]);

  const descriptions = {
    donut: 'Each <strong>slice</strong> is that <strong>category\'s share</strong> of all spending.',
    bars: '<strong>Compare categories</strong> side by side \u2014 biggest spend at the top.',
    split: '<strong>Ranked with percent</strong> of total \u2014 useful when shares matter more than raw rupees.',
    waterfall: '<strong>See spending climb</strong> \u2014 each category adds to the total, stacked from bottom up.',
  };

  if (raw.length === 0) {
    return (
      <section className="surface interactive-lift relative overflow-hidden p-5 sm:p-6">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/35 to-transparent" />
        <p className="kicker">Distribution</p>
        <h3 className="mt-2 font-display text-lg font-semibold">
          <span className="heading-mark text-base">Spending shape</span>
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-indigo-600 dark:text-indigo-300">Donut</span>, <span className="font-semibold text-indigo-600 dark:text-indigo-300">bars</span>, or <span className="font-semibold text-indigo-600 dark:text-indigo-300">rank</span> \u2014 once expenses exist.
        </p>
        <div className="mt-4">
          <EmptyState title="No expenses yet" description="Expense lines will fill this section." icon="◷" />
        </div>
      </section>
    );
  }

  return (
    <section className="surface interactive-lift relative overflow-hidden p-5 sm:p-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/35 to-transparent" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="kicker">Distribution</p>
          <h3 className="mt-2 font-display text-lg font-semibold">
            <span className="heading-mark text-base">Spending shape</span>
          </h3>
          <p className="mt-1 max-w-sm text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
            {descriptions[tab]}
          </p>
        </div>
        <SegmentedControl value={tab} onChange={setTab} options={SPEND_TABS} size="sm" className="sm:shrink-0" />
      </div>

      <div key={tab} className="relative mt-5 animate-chart-in">
        {tab === 'donut' && (
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="mx-auto h-48 w-full min-h-[12rem] max-w-[280px] sm:h-52 sm:min-h-[13rem] sm:max-w-none sm:w-1/2">
              <ResponsiveContainer width="100%" height="100%" debounce={50}>
                <PieChart>
                  <Pie
                    data={raw}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={isNarrow ? 36 : 48}
                    outerRadius={isNarrow ? 68 : 80}
                    paddingAngle={2}
                  >
                    {raw.map((_, i) => (
                      <Cell key={i} fill={VIOLET_RAMP[i % VIOLET_RAMP.length]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="w-full flex-1 space-y-2.5 text-sm sm:pt-2">
              {raw.map((row, i) => (
                <li key={row.name} className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: VIOLET_RAMP[i % VIOLET_RAMP.length] }}
                      aria-hidden
                    />
                    <span className="truncate text-slate-800 dark:text-slate-200">{row.name}</span>
                  </span>
                  <Money className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {formatMoney(row.value)}
                  </Money>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'bars' && (
          <div className="h-64 min-h-[16rem] w-full min-w-0 overflow-x-auto sm:h-72 sm:min-h-[18rem]">
            <div className="h-full min-w-[280px]">
              <ResponsiveContainer width="100%" height="100%" debounce={50}>
                <BarChart
                  data={barData}
                  layout="vertical"
                  margin={{ top: 4, right: isNarrow ? 4 : 8, left: 4, bottom: 4 }}
                >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={isNarrow ? 92 : 100}
                  tick={{ fontSize: isNarrow ? 10 : 11, fill: '#a1a1aa' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(244, 114, 182, 0.08)' }} />
                <Bar dataKey="value" name="Spent" radius={[0, 6, 6, 0]} maxBarSize={22}>
                  {barData.map((_, i) => (
                    <Cell key={i} fill={VIOLET_RAMP[i % VIOLET_RAMP.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            </div>
          </div>
        )}

        {tab === 'split' && (
          <ul className="space-y-4">
            {ranked.map((row) => (
              <li key={row.name}>
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{row.name}</span>
                  <span className="shrink-0 text-zinc-600 dark:text-zinc-300">
                    <Money className="text-sm font-medium">{formatMoney(row.value)}</Money>{' '}
                    <span className="font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-300">
                      ({row.pct.toFixed(1)}%)
                    </span>
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800/90">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-600 to-violet-400 transition-all duration-500 dark:from-violet-500 dark:to-fuchsia-500"
                    style={{ width: `${Math.min(100, row.pct)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}

        {tab === 'waterfall' && (
          <div className="space-y-1 overflow-x-auto">
            {(() => {
              // Calculate cumulative amounts for waterfall effect
              let cumulative = 0;
              const waterfallData = ranked.map((row) => {
                const start = cumulative;
                cumulative += row.value;
                return { ...row, start, end: cumulative };
              });

              const maxValue = Math.max(...waterfallData.map(d => d.end));
              const chartHeight = 240;

              return (
                <svg width="100%" height={chartHeight} viewBox={`0 0 ${Math.max(400, ranked.length * 30)} ${chartHeight}`} className="min-w-full">
                  {/* Grid lines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
                    const y = chartHeight - chartHeight * pct - 30;
                    return (
                      <line
                        key={`grid-${pct}`}
                        x1="30"
                        y1={y}
                        x2={ranked.length * 30 + 10}
                        y2={y}
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Waterfall bars */}
                  {waterfallData.map((row, idx) => {
                    const barStart = 30 + idx * 30;
                    const barHeight = Math.max(2, (row.value / maxValue) * (chartHeight - 60));
                    const barBottomY = chartHeight - 30 - (row.start / maxValue) * (chartHeight - 60);
                    const barTopY = barBottomY - barHeight;

                    return (
                      <g key={row.name}>
                        {/* Connector line (except last) */}
                        {idx < waterfallData.length - 1 && (
                          <line
                            x1={barStart + 20}
                            y1={barTopY}
                            x2={barStart + 30}
                            y2={waterfallData[idx + 1]}
                            stroke="rgba(124,58,237,0.2)"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                          />
                        )}

                        {/* Bar */}
                        <rect
                          x={barStart}
                          y={barTopY}
                          width="20"
                          height={Math.max(1, barHeight)}
                          fill={VIOLET_RAMP[idx % VIOLET_RAMP.length]}
                          opacity="0.8"
                          rx="2"
                        />

                        {/* Label */}
                        <text
                          x={barStart + 10}
                          y={chartHeight - 8}
                          fontSize="9"
                          textAnchor="middle"
                          fill="rgba(255,255,255,0.6)"
                          className="truncate"
                        >
                          {row.name.slice(0, 3)}
                        </text>

                        {/* Value at top */}
                        <text
                          x={barStart + 10}
                          y={Math.max(15, barTopY - 5)}
                          fontSize="9"
                          textAnchor="middle"
                          fill="rgba(255,255,255,0.8)"
                          fontWeight="600"
                        >
                          {formatAxisMoneyCompact(row.value)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Total indicator */}
                  <line x1="30" y1={chartHeight - 30} x2={ranked.length * 30 + 10} y2={chartHeight - 30} stroke="rgba(124,58,237,0.5)" strokeWidth="2" />
                  <text x="10" y={chartHeight - 25} fontSize="10" fontWeight="600" fill="rgba(124,58,237,0.8)">
                    ₹
                  </text>
                </svg>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
}
