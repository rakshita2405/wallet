import { useState } from 'react';
import { CelebrationToast } from './components/CelebrationToast';
import { ConnectedAccounts } from './components/ConnectedAccounts';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { BalanceTrendChart } from './components/BalanceTrendChart';
import { SpendingBreakdown } from './components/SpendingBreakdown';
import { InsightsPanel } from './components/InsightsPanel';
import { OnboardingTour } from './components/OnboardingTour';
import { TransactionsSection } from './components/TransactionsSection';
import { SectionLabel } from './components/ui/SectionLabel';
import { WalletCashIllustration } from './components/WalletCashIllustration';
import { WalletMascot } from './components/WalletMascot';
import { Loader } from './components/Loader';

export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <>
      {showLoader && <Loader onComplete={() => setShowLoader(false)} />}
      <div className="flex min-h-[100dvh] min-h-screen flex-col pb-6 pb-safe sm:pb-8">
      <OnboardingTour />
      <CelebrationToast />
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-3 sm:px-6 lg:px-10 xl:max-w-7xl xl:px-12 2xl:max-w-[1360px]">
        <section
          className="mt-5 grid grid-cols-1 gap-4 sm:mt-7 lg:grid-cols-12 lg:gap-5 xl:gap-6"
          data-tour="welcome"
        >
          <div className="surface interactive-lift relative overflow-hidden p-5 sm:p-7 lg:col-span-7 xl:p-8 animate-section-reveal">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent dark:via-amber-500/25"
              aria-hidden
            />
            <div
              className="mb-2 flex justify-end sm:mb-3 lg:absolute lg:right-6 lg:top-6 lg:mb-0 lg:justify-start"
              aria-hidden
            >
              <div className="w-[4.75rem] shrink-0 animate-float-soft sm:w-[5.5rem] lg:w-[6.25rem]">
                <WalletMascot className="h-full w-full" expressive />
              </div>
            </div>
            <p className="kicker">Overview</p>
            <h1 className="mt-3 max-w-xl text-balance font-display text-2xl font-semibold leading-[1.2] tracking-tight sm:text-3xl sm:leading-tight xl:max-w-2xl xl:text-[2rem] xl:leading-snug">
              <span className="heading-mark">
                One calm view of cash flow — link apps, sync spends, stay audit-ready.
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-pretty text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300 xl:max-w-xl">
              Built like a serious money app: deep contrast, tight typography, and a path to{' '}
              <span className="font-semibold text-indigo-700 dark:text-indigo-300">automatic imports</span> from <span className="font-semibold text-indigo-700 dark:text-indigo-300">UPI and cards</span> (simulated here). You still get <span className="font-semibold">charts</span> and a <span className="font-semibold">full register</span> below.
            </p>
          </div>

          <figure className="surface-muted group interactive-lift relative flex min-h-[180px] flex-col overflow-hidden sm:min-h-[200px] lg:col-span-5 lg:min-h-[220px] xl:min-h-[240px] animate-section-reveal stagger-1">
            <div className="relative z-[1] flex flex-1 items-center justify-center px-4 pt-6 pb-2 sm:px-6">
              <WalletCashIllustration className="h-[min(200px,28vw)] w-full max-w-[340px] transition duration-500 ease-out group-hover:scale-[1.04]" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-t from-white via-white/90 to-transparent dark:from-zinc-950 dark:via-zinc-950/90 sm:h-24" />
            <figcaption className="relative z-[3] px-4 pb-4 pt-1 text-[11px] leading-snug text-slate-700 dark:text-slate-300 sm:px-5 sm:pb-5 sm:text-xs">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-indigo-700 dark:text-amber-400/90">
                Flow · control
              </span>
              <span className="mt-1 block text-balance font-medium text-slate-800 dark:text-slate-300">
                <strong>Visual balance</strong> between discipline and delight — fewer candy colours, more <strong>signal</strong>.
              </span>
            </figcaption>
          </figure>
        </section>

        <div className="mt-5 space-y-4 sm:mt-6 lg:space-y-5">
          <div className="animate-section-reveal stagger-1">
            <ConnectedAccounts />
          </div>
          <div className="animate-section-reveal stagger-2">
            <SummaryCards />
          </div>
        </div>

        <section
          className="mt-10 border-t border-zinc-200/90 pt-10 dark:border-white/[0.06] sm:mt-14 xl:mt-16 xl:pt-12"
          data-tour="charts"
        >
          <SectionLabel
            eyebrow="Analysis"
            title="Cash flow & categories"
            description="Three lenses — net balance trail, daily rhythm, cumulative in vs out — same data, sharper questions."
          />
          <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-5 xl:gap-6">
            <div className="min-w-0 animate-section-reveal lg:col-span-3 xl:col-span-3">
              <BalanceTrendChart />
            </div>
            <div className="min-w-0 animate-section-reveal stagger-1 lg:col-span-2 xl:col-span-2">
              <SpendingBreakdown />
            </div>
          </div>
        </section>

        <div className="mt-8 animate-section-reveal sm:mt-10 xl:mt-12" data-tour="insights">
          <InsightsPanel />
        </div>

        <section
          className="mt-10 border-t border-zinc-200/90 pt-10 dark:border-white/[0.06] sm:mt-14 sm:pt-12 xl:mt-16 xl:pt-14"
          data-tour="register"
        >
          <SectionLabel
            eyebrow="Register"
            title="All transactions"
            description="Manual lines and synced imports together — filter, export CSV, or edit as Admin."
          />
          <div className="mt-6 animate-section-reveal sm:mt-8">
            <TransactionsSection />
          </div>
        </section>
      </main>
      </div>
    </>
  );
}
