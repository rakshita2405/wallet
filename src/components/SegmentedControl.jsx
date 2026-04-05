/**
 * Linear-style segmented control — scrolls horizontally on narrow screens if needed.
 */
export function SegmentedControl({ value, onChange, options, size = 'default', className = '' }) {
  const isSm = size === 'sm';
  return (
    <div
      className={`-mx-1 w-full max-w-full overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:w-auto sm:overflow-visible sm:px-0 sm:pb-0 ${className}`}
    >
      <div
        className="inline-flex min-w-max flex-wrap gap-0.5 rounded-lg border border-zinc-200/90 bg-zinc-100/90 p-0.5 shadow-inner transition duration-300 hover:border-violet-300/80 dark:border-white/10 dark:bg-zinc-950/60 dark:hover:border-violet-500/25 dark:hover:shadow-[0_0_24px_-8px_rgba(124,58,237,0.2)]"
        role="tablist"
        aria-label="Chart view"
      >
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.value)}
              className={`touch-manipulation rounded-md font-medium transition-all duration-200 hover:-translate-y-px active:scale-[0.98] ${
                isSm ? 'min-h-[40px] px-2.5 py-2 text-[11px] sm:min-h-0 sm:py-1.5' : 'min-h-[44px] px-3 py-2.5 text-xs sm:min-h-0 sm:px-4 sm:py-2 sm:text-sm'
              } ${
                active
                  ? 'bg-white text-violet-800 shadow-sm ring-1 ring-violet-200 dark:bg-violet-500/20 dark:text-violet-100 dark:ring-violet-500/35'
                  : 'text-zinc-600 hover:bg-white/80 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-white/[0.04] dark:hover:text-zinc-200'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
