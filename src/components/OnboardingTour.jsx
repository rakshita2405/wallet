import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useFinanceStore } from '../store/useFinanceStore';
import { WalletCashIllustration } from './WalletCashIllustration';
import { WalletMascot } from './WalletMascot';

const STEPS = [
  {
    key: 'welcome',
    selector: null,
    title: 'Welcome to Wallet',
    body: 'Wallet is a tight finance shell: dark-first layout, net balance up front, optional UPI/card sync (demo), charts, and a full register.',
    showHero: true,
    mascotExpressive: true,
  },
  {
    key: 'connections',
    selector: '[data-tour="connections"]',
    title: 'Link payment sources',
    body: 'Toggle UPI and card-style feeds (demo), then Sync — new spends appear in your register without retyping. Real apps use bank consent; this simulates the flow.',
    mascotExpressive: false,
  },
  {
    key: 'summary',
    selector: '[data-tour="summary"]',
    title: 'Net balance first',
    body: 'Income, spending, and what’s left land here so you always know where you stand before you drill in.',
    mascotExpressive: false,
  },
  {
    key: 'month',
    selector: '[data-tour="month"]',
    title: 'Month at a glance',
    body: 'The snapshot strip shows rhythm inside the month — useful on a laptop when you want context without scrolling.',
    mascotExpressive: false,
  },
  {
    key: 'charts',
    selector: '[data-tour="charts"]',
    title: 'Charts that switch',
    body: 'Trend lines, daily rhythm, and category views answer different questions. Toggle modes to explore.',
    mascotExpressive: false,
  },
  {
    key: 'insights',
    selector: '[data-tour="insights"]',
    title: 'Lightweight insights',
    body: 'Highlights like top category and month-over-month hints sit here — quick reads between charts and the register.',
    mascotExpressive: false,
  },
  {
    key: 'register',
    selector: '[data-tour="register"]',
    title: 'Your register',
    body: 'Filter, sort, and export. Switch to Admin to add or edit transactions — Viewer stays read-only.',
    mascotExpressive: true,
  },
  {
    key: 'done',
    selector: null,
    title: 'You’re ready',
    body: 'Explore at your own pace. Every expense you add can bubble up a little celebration — small wins matter.',
    showHero: true,
    mascotExpressive: true,
  },
];

export function OnboardingTour() {
  const onboardingCompleted = useFinanceStore((s) => s.onboardingCompleted);
  const completeOnboarding = useFinanceStore((s) => s.completeOnboarding);
  const [step, setStep] = useState(0);
  const prevOnboardingDone = useRef(onboardingCompleted);

  const open = !onboardingCompleted;
  useBodyScrollLock(open);

  /** Only reset step when replaying tour (was finished → Guide clicked), not every incomplete render. */
  useEffect(() => {
    if (prevOnboardingDone.current === true && onboardingCompleted === false) {
      setStep(0);
    }
    prevOnboardingDone.current = onboardingCompleted;
  }, [onboardingCompleted]);

  const total = STEPS.length;
  const current = STEPS[Math.min(step, total - 1)];

  const scrollTarget = useCallback(() => {
    if (!current.selector) return;
    const el = document.querySelector(current.selector);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
  }, [current.selector]);

  useEffect(() => {
    if (!open) return;
    const t = requestAnimationFrame(() => scrollTarget());
    return () => cancelAnimationFrame(t);
  }, [open, step, scrollTarget]);

  const progress = useMemo(() => `${step + 1} / ${total}`, [step, total]);

  if (!open) return null;

  function next() {
    if (step >= total - 1) completeOnboarding();
    else setStep((s) => s + 1);
  }

  function skip() {
    completeOnboarding();
  }

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      <button
        type="button"
        className="absolute inset-0 bg-zinc-900/40 backdrop-blur-md transition-opacity animate-fade-in dark:bg-zinc-950/50"
        aria-label="Dismiss tour backdrop"
        onClick={skip}
      />
      <div className="pointer-events-none absolute inset-0 flex min-h-0 items-center justify-center overflow-y-auto overflow-x-hidden p-4 pb-safe pt-[max(1rem,env(safe-area-inset-top))] sm:p-6">
        <div
          className="pointer-events-auto relative my-auto w-full max-w-md animate-pop-in rounded-2xl border border-zinc-200/90 bg-white/95 p-5 shadow-lift backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/95 sm:max-w-lg sm:p-6"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Instructor row — always visible (was hidden on small screens). */}
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-violet-200/80 bg-gradient-to-r from-violet-50/90 via-white to-amber-50/40 px-3 py-3 dark:border-violet-500/20 dark:from-violet-950/40 dark:via-zinc-900/80 dark:to-zinc-900/40">
            <div className="relative shrink-0">
              <WalletMascot className="h-16 w-20 sm:h-[4.5rem] sm:w-[5.5rem]" expressive={current.mascotExpressive} />
              <span className="absolute -bottom-1 -right-1 rounded-full bg-violet-600 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-white shadow-sm">
                Guide
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Instructor
              </p>
              <p className="mt-0.5 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                Follow the steps — I’ll point at each part of Wallet as we go.
              </p>
            </div>
          </div>

          <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-violet-700 dark:text-violet-300/90">
            Quick tour · {progress}
          </p>
          <h2
            id="tour-title"
            className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-2xl"
          >
            <span className="heading-mark">{current.title}</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{current.body}</p>

          {current.showHero ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200/80 bg-gradient-to-br from-violet-50/60 to-white p-4 dark:border-white/[0.08] dark:from-zinc-900/50 dark:to-zinc-900/20">
              <WalletCashIllustration className="mx-auto h-28 w-full max-w-[300px] sm:h-32" />
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4 dark:border-white/[0.06]">
            <button
              type="button"
              onClick={next}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-violet-500 sm:flex-initial sm:min-h-0 sm:py-2.5"
            >
              {step >= total - 1 ? 'Start using Wallet' : 'Next'}
            </button>
            <button
              type="button"
              onClick={skip}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-700 transition hover:border-violet-200 hover:bg-violet-50/40 dark:border-white/10 dark:bg-zinc-950/50 dark:text-zinc-200 dark:hover:border-violet-500/25 dark:hover:bg-zinc-900 sm:flex-initial sm:min-h-0 sm:py-2.5"
            >
              Skip tour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
