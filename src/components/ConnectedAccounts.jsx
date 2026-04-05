import { useState } from 'react';
import { SYNC_PROVIDERS } from '../data/syncProviders';
import { useFinanceStore } from '../store/useFinanceStore';
export function ConnectedAccounts() {
  const connectedProviders = useFinanceStore((s) => s.connectedProviders);
  const toggleProvider = useFinanceStore((s) => s.toggleProvider);
  const syncConnectedApps = useFinanceStore((s) => s.syncConnectedApps);
  const lastSyncAt = useFinanceStore((s) => s.lastSyncAt);

  const [toast, setToast] = useState(null);
  const connectedCount = SYNC_PROVIDERS.filter((p) => connectedProviders[p.id]).length;

  function handleSync() {
    if (connectedCount === 0) {
      setToast({ type: 'hint', text: 'Connect at least one source, then sync.' });
      window.setTimeout(() => setToast(null), 4200);
      return;
    }
    const n = syncConnectedApps();
    setToast({
      type: 'ok',
      text: `Imported ${n} expense line${n === 1 ? '' : 's'} from connected sources.`,
    });
    window.setTimeout(() => setToast(null), 4200);
  }

  return (
    <section
      className="surface interactive-lift relative overflow-hidden"
      data-tour="connections"
      aria-labelledby="connected-heading"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent" />
      <div className="border-b border-zinc-200/80 px-4 py-4 dark:border-white/[0.06] sm:px-6">
        <p className="kicker">Linked sources</p>
        <h2 id="connected-heading" className="mt-2 font-display text-lg font-semibold sm:text-xl">
          <span className="heading-mark text-base sm:text-lg">Payments in, without the grind</span>
        </h2>
        <p className="mt-2 max-w-2xl text-pretty text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
          Inspired by apps that sit on top of UPI and cards: you consent once, then spends flow into your
          register. This build is <span className="font-semibold text-orange-600 dark:text-orange-400">demo-only</span>
          {' '} — <span className="font-semibold text-indigo-600 dark:text-indigo-300">toggles simulate</span> connections; <span className="font-semibold text-indigo-600 dark:text-indigo-300">Sync</span> adds sample lines so you can see the workflow.
        </p>
        {lastSyncAt ? (
          <p className="mt-2 font-mono text-[11px] text-zinc-500">
            Last sync ·{' '}
            {new Date(lastSyncAt).toLocaleString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        ) : (
          <p className="mt-2 font-mono text-[11px] text-zinc-500">No sync yet — connect sources, then pull.</p>
        )}
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-3 sm:gap-4 sm:p-6">
        {SYNC_PROVIDERS.map((p) => {
          const on = connectedProviders[p.id];
          return (
            <div
              key={p.id}
              className={`relative rounded-xl border px-4 py-4 transition duration-300 ${
                on
                  ? 'border-violet-500/35 bg-violet-500/[0.06] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] dark:border-violet-400/25 dark:bg-violet-500/[0.08]'
                  : 'border-zinc-200/90 bg-zinc-50/50 dark:border-white/[0.08] dark:bg-zinc-950/40'
              }`}
            >
              <div
                className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-md ${p.accent}`}
                aria-hidden
              >
                {on ? '✓' : '·'}
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{p.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>
              <label className="mt-4 flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-zinc-200/80 bg-white/80 px-3 py-2.5 dark:border-white/10 dark:bg-zinc-900/50">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  {on ? 'Connected' : 'Off'}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => toggleProvider(p.id)}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ${
                    on ? 'bg-violet-600 dark:bg-violet-500' : 'bg-zinc-300 dark:bg-zinc-600'
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                      on ? 'left-6' : 'left-1'
                    }`}
                  />
                </button>
              </label>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 border-t border-zinc-200/80 px-4 py-4 dark:border-white/[0.06] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <button
          type="button"
          onClick={handleSync}
          disabled={connectedCount === 0}
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-900/25 transition enabled:hover:-translate-y-0.5 enabled:hover:from-violet-500 enabled:hover:to-fuchsia-500 enabled:hover:shadow-violet-900/35 disabled:cursor-not-allowed disabled:opacity-40 dark:shadow-black/40"
        >
          Sync from connected apps
        </button>
        <p className="mt-2 max-w-md text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-300">
          Production apps use <span className="font-semibold text-orange-600 dark:text-orange-400">regulated consent</span> screens (NPCI / bank partners). Here, <span className="font-semibold text-indigo-600 dark:text-indigo-300">sync</span> only appends demo expenses tagged <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Synced</span> in the register.
        </p>
      </div>

      {toast ? (
        <div
          className="border-t border-zinc-200/80 px-4 py-3 dark:border-white/[0.06] sm:px-6"
          role="status"
        >
          <p
            className={`text-sm ${
              toast.type === 'ok' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {toast.text}
          </p>
        </div>
      ) : null}
    </section>
  );
}
