import { useFinanceStore } from '../store/useFinanceStore';
import { WalletMascot } from './WalletMascot';

export function Header() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);
  const darkMode = useFinanceStore((s) => s.darkMode);
  const setDarkMode = useFinanceStore((s) => s.setDarkMode);
  const restartOnboarding = useFinanceStore((s) => s.restartOnboarding);

  return (
    <header className="sticky top-0 z-40 border-b border-violet-500/20 bg-[#0a0a0f] pt-[env(safe-area-inset-top,0)] shadow-[0_8px_32px_-12px_rgba(0,0,0,0.85)]">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-500/35 to-transparent"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-3 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:px-10 xl:max-w-7xl xl:px-12 2xl:max-w-[1360px]">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/35 bg-zinc-950 font-display text-sm font-bold text-amber-400 shadow-[0_0_24px_-8px_rgba(212,168,83,0.45)] ring-1 ring-violet-500/20">
            W
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <p className="font-display text-lg font-semibold tracking-tight text-zinc-50">Wallet</p>
              <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-500">
                Finance
              </span>
            </div>
            <p className="truncate text-xs text-zinc-500">Local demo · premium layout</p>
          </div>
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
          {role !== 'admin' ? (
            <button
              type="button"
              onClick={() => restartOnboarding()}
              className="tap-target inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700/90 bg-zinc-900/80 px-2 shadow-inner transition hover:border-violet-500/40 hover:bg-zinc-800/90 sm:min-h-[44px] sm:px-2.5 sm:py-2"
              title="Show the guided tour again"
              aria-label="Replay guided tour"
            >
              <WalletMascot className="h-9 w-10 shrink-0 sm:h-9 sm:w-10" expressive />
              <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-400/95 sm:inline">
                Guide
              </span>
            </button>
          ) : null}

          <label className="flex min-w-0 flex-1 items-center gap-2 sm:flex-initial">
            <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-widest text-zinc-500 sm:inline">
              Role
            </span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              aria-label="Role: Viewer or Admin"
              className="min-h-[44px] min-w-0 flex-1 cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 py-2 pl-3 pr-10 text-sm font-medium text-zinc-100 shadow-inner outline-none transition hover:border-violet-500/35 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25 sm:min-w-[8.5rem] sm:flex-initial"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="tap-target shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-zinc-300 shadow-inner transition hover:-translate-y-0.5 hover:border-amber-500/30 hover:text-amber-200"
            aria-pressed={darkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span aria-hidden className="text-base leading-none">
              {darkMode ? '◐' : '☀'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
