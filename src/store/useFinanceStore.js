import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateSyncBatch, SYNC_PROVIDERS } from '../data/syncProviders';
import { seedTransactions } from '../data/seedTransactions';

const defaultConnectedProviders = Object.fromEntries(SYNC_PROVIDERS.map((p) => [p.id, false]));

/** One-time migration after rebranding persist key to `wallet-finance`. */
function migrateLegacyPersistKey() {
  if (typeof localStorage === 'undefined') return;
  try {
    const legacy = localStorage.getItem('zorvyn-finance');
    const current = localStorage.getItem('wallet-finance');
    if (legacy && !current) {
      localStorage.setItem('wallet-finance', legacy);
      localStorage.removeItem('zorvyn-finance');
    }
  } catch {
    /* ignore */
  }
}
migrateLegacyPersistKey();

const CATEGORIES = [
  'Salary',
  'Freelance',
  'Groceries',
  'Housing',
  'Utilities',
  'Dining',
  'Transport',
  'Shopping',
  'Health',
  'Subscriptions',
  'Other',
];

function sortTransactions(list, sortBy, sortDir) {
  const mul = sortDir === 'asc' ? 1 : -1;
  return [...list].sort((a, b) => {
    if (sortBy === 'amount') return (a.amount - b.amount) * mul;
    return (a.date < b.date ? -1 : 1) * mul;
  });
}

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: seedTransactions(),
      role: 'viewer',
      darkMode: true,
      onboardingCompleted: false,
      celebrationNonce: 0,
      connectedProviders: { ...defaultConnectedProviders },
      lastSyncAt: null,
      filterSearch: '',
      filterCategory: 'all',
      filterType: 'all',
      sortBy: 'date',
      sortDir: 'desc',

      setRole: (role) => set({ role }),
      setDarkMode: (darkMode) => {
        set({ darkMode });
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', darkMode);
        }
      },

      setFilterSearch: (filterSearch) => set({ filterSearch }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),
      setFilterType: (filterType) => set({ filterType }),
      setSort: (sortBy, sortDir) => set({ sortBy, sortDir }),

      resetFilters: () =>
        set({
          filterSearch: '',
          filterCategory: 'all',
          filterType: 'all',
          sortBy: 'date',
          sortDir: 'desc',
        }),

      resetDemoData: () =>
        set({
          transactions: seedTransactions(),
          connectedProviders: { ...defaultConnectedProviders },
          lastSyncAt: null,
        }),

      toggleProvider: (id) =>
        set((s) => ({
          connectedProviders: {
            ...defaultConnectedProviders,
            ...s.connectedProviders,
            [id]: !Boolean(s.connectedProviders[id]),
          },
        })),

      /** Demo: append mock imported expenses for each connected provider. */
      syncConnectedApps: () => {
        const s = get();
        const ids = SYNC_PROVIDERS.map((p) => p.id).filter((pid) => s.connectedProviders[pid]);
        if (!ids.length) return 0;
        const batch = generateSyncBatch(ids);
        set({
          transactions: [...batch, ...s.transactions],
          lastSyncAt: new Date().toISOString(),
        });
        return batch.length;
      },

      completeOnboarding: () => set({ onboardingCompleted: true }),
      restartOnboarding: () => set({ onboardingCompleted: false }),

      triggerCelebration: () =>
        set((s) => ({
          celebrationNonce: s.celebrationNonce + 1,
        })),

      addTransaction: (payload) => {
        const id =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `tx-${Date.now()}`;
        const row = {
          ...payload,
          id,
          source: payload.source ?? 'manual',
        };
        set((s) => ({
          transactions: [row, ...s.transactions],
        }));
      },

      updateTransaction: (id, patch) => {
        set((s) => ({
          transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        }));
      },

      deleteTransaction: (id) => {
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: 'wallet-finance',
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        darkMode: s.darkMode,
        onboardingCompleted: s.onboardingCompleted,
        connectedProviders: s.connectedProviders,
        lastSyncAt: s.lastSyncAt,
      }),
    }
  )
);

export function useFilteredTransactions() {
  const transactions = useFinanceStore((s) => s.transactions);
  const filterSearch = useFinanceStore((s) => s.filterSearch);
  const filterCategory = useFinanceStore((s) => s.filterCategory);
  const filterType = useFinanceStore((s) => s.filterType);
  const sortBy = useFinanceStore((s) => s.sortBy);
  const sortDir = useFinanceStore((s) => s.sortDir);

  const q = filterSearch.trim().toLowerCase();
  let list = transactions.filter((t) => {
    if (filterType !== 'all' && t.type !== filterType) return false;
    if (filterCategory !== 'all' && t.category !== filterCategory) return false;
    if (q) {
      const blob = `${t.category} ${t.note || ''} ${t.type}`.toLowerCase();
      if (!blob.includes(q)) return false;
    }
    return true;
  });
  list = sortTransactions(list, sortBy, sortDir);
  return list;
}

export function useSummaryStats() {
  const transactions = useFinanceStore((s) => s.transactions);
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  }
  return {
    totalBalance: income - expense,
    income,
    expense,
    count: transactions.length,
  };
}

/** Daily balance points for line chart (sorted by date, cumulative) */
export function useBalanceTrendPoints() {
  const transactions = useFinanceStore((s) => s.transactions);
  const sorted = [...transactions].sort((a, b) => (a.date < b.date ? -1 : 1));
  let running = 0;
  const byDay = new Map();
  for (const t of sorted) {
    if (t.type === 'income') running += t.amount;
    else running -= t.amount;
    byDay.set(t.date, running);
  }
  return Array.from(byDay.entries()).map(([date, balance]) => ({ date, balance }));
}

/** Per-day income and expense totals (for bar / flow charts) */
export function useIncomeExpenseByDay() {
  const transactions = useFinanceStore((s) => s.transactions);
  const byDay = new Map();
  for (const t of transactions) {
    if (!byDay.has(t.date)) {
      byDay.set(t.date, { date: t.date, income: 0, expense: 0 });
    }
    const row = byDay.get(t.date);
    if (t.type === 'income') row.income += t.amount;
    else row.expense += t.amount;
  }
  return Array.from(byDay.values()).sort((a, b) => (a.date < b.date ? -1 : 1));
}

/** Cumulative income vs cumulative expense after each calendar day */
export function useCumulativeIncomeExpensePoints() {
  const daily = useIncomeExpenseByDay();
  let ci = 0;
  let ce = 0;
  return daily.map((d) => {
    ci += d.income;
    ce += d.expense;
    return { date: d.date, cumulativeIncome: ci, cumulativeExpense: ce };
  });
}

/** Expense totals by category */
export function useSpendingByCategory() {
  const transactions = useFinanceStore((s) => s.transactions);
  const map = new Map();
  for (const t of transactions) {
    if (t.type !== 'expense') continue;
    map.set(t.category, (map.get(t.category) || 0) + t.amount);
  }
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function useInsights() {
  const transactions = useFinanceStore((s) => s.transactions);
  const byCat = new Map();
  let income = 0;
  let expense = 0;
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  let incomeThisMonth = 0;
  let expenseThisMonth = 0;
  let incomeLastMonth = 0;
  let expenseLastMonth = 0;
  const lastMonthDate = new Date(now);
  lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);

  for (const t of transactions) {
    const d = new Date(t.date + 'T12:00:00');
    if (t.type === 'income') {
      income += t.amount;
      if (d.getMonth() === thisMonth && d.getFullYear() === thisYear) incomeThisMonth += t.amount;
      if (
        d.getMonth() === lastMonthDate.getMonth() &&
        d.getFullYear() === lastMonthDate.getFullYear()
      ) {
        incomeLastMonth += t.amount;
      }
    } else {
      expense += t.amount;
      if (d.getMonth() === thisMonth && d.getFullYear() === thisYear) expenseThisMonth += t.amount;
      if (
        d.getMonth() === lastMonthDate.getMonth() &&
        d.getFullYear() === lastMonthDate.getFullYear()
      ) {
        expenseLastMonth += t.amount;
      }
      byCat.set(t.category, (byCat.get(t.category) || 0) + t.amount);
    }
  }

  let topCategory = null;
  let topAmount = 0;
  for (const [cat, amt] of byCat) {
    if (amt > topAmount) {
      topAmount = amt;
      topCategory = cat;
    }
  }

  const expenseDelta = expenseLastMonth
    ? ((expenseThisMonth - expenseLastMonth) / expenseLastMonth) * 100
    : null;

  return {
    topCategory,
    topAmount,
    incomeThisMonth,
    expenseThisMonth,
    incomeLastMonth,
    expenseLastMonth,
    expenseDelta,
    netThisMonth: incomeThisMonth - expenseThisMonth,
  };
}

export { CATEGORIES };
