import { useEffect, useRef, useState } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { GoldCoin } from './GoldCoin';
import { WalletMascot } from './WalletMascot';
import { PartyPopper } from './PartyPopper';

export function CelebrationToast() {
  const celebrationNonce = useFinanceStore((s) => s.celebrationNonce);
  const [active, setActive] = useState(false);
  const prev = useRef(0);

  useEffect(() => {
    if (celebrationNonce > 0 && celebrationNonce !== prev.current) {
      prev.current = celebrationNonce;
      setActive(true);
      const t = setTimeout(() => setActive(false), 3800);
      return () => clearTimeout(t);
    }
  }, [celebrationNonce]);

  if (!active) return null;

  return (
    <>
      <PartyPopper />
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[95] flex justify-center px-4 pb-6 pb-safe sm:pb-8"
        role="status"
        aria-live="polite"
      >
      <div className="animate-pop-in pointer-events-auto relative w-full max-w-md overflow-hidden rounded-2xl border border-violet-500/25 bg-white/95 px-4 py-4 shadow-[0_12px_40px_-12px_rgba(91,33,182,0.2)] backdrop-blur-xl dark:border-violet-500/30 dark:bg-zinc-900/95 dark:shadow-[0_0_40px_-10px_rgba(124,58,237,0.35)]">
        <span
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet-300/25 blur-2xl dark:bg-violet-600/20"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute -left-6 bottom-0 h-20 w-20 rounded-full bg-amber-200/40 blur-xl dark:bg-amber-400/15"
          aria-hidden
        />

        <div className="relative mb-3 overflow-hidden rounded-xl bg-gradient-to-r from-violet-50/90 via-amber-50/40 to-violet-50/80 py-3 dark:from-zinc-900/80 dark:via-zinc-800/60 dark:to-zinc-900/80">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-white/5 animate-shimmer" />
          <div className="relative flex flex-col items-center gap-1 px-2">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
              Payment-style tick
            </p>
            <GoldCoin size={40} className="mx-auto" />
          </div>
        </div>

        <div className="relative flex gap-3">
          <div className="relative shrink-0 animate-float-soft">
            <WalletMascot className="h-14 w-[4.5rem]" expressive />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-50">
              Expense logged
            </p>
            <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
              Your guide’s cheering — and the coin’s rolling. Line saved, same little wallet-app celebration
              vibe.
            </p>
          </div>
        </div>

        <span
          className="pointer-events-none absolute left-4 top-[4.5rem] h-2 w-2 rounded-full bg-amber-400 shadow-sm animate-ping [animation-duration:1.1s]"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute right-6 top-24 h-1.5 w-1.5 rounded-full bg-violet-400 [animation:ping_1.2s_ease-out_infinite] [animation-delay:0.2s]"
          aria-hidden
        />
      </div>
      </div>
    </>
  );
}
