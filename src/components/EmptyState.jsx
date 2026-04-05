export function EmptyState({ title, description, icon = '—' }) {
  return (
    <div className="surface-muted flex flex-col items-center justify-center px-6 py-14 text-center transition duration-300 hover:border-violet-200 dark:hover:border-violet-500/15">
      <span
        className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white font-mono text-xs font-medium text-zinc-500 dark:border-white/10 dark:bg-zinc-950/50 dark:text-zinc-400"
        aria-hidden
      >
        {icon}
      </span>
      <p className="mt-4 font-display text-base font-semibold">
        <span className="heading-mark text-sm">{title}</span>
      </p>
      {description && (
        <p className="mt-2 max-w-sm text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">{description}</p>
      )}
    </div>
  );
}
