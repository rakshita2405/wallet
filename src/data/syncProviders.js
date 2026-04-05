/** Demo-only: simulates pulls from UPI / card feeds (no real bank APIs). */
export const SYNC_PROVIDERS = [
  {
    id: 'primaryUpi',
    name: 'Primary UPI',
    shortLabel: 'UPI 1',
    description: 'Mirrors spends from your main wallet app — no retyping each payment.',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 'secondaryUpi',
    name: 'Second UPI ID',
    shortLabel: 'UPI 2',
    description: 'Adds another bank-linked handle so split accounts stay in one ledger.',
    accent: 'from-indigo-500 to-violet-500',
  },
  {
    id: 'cardFeed',
    name: 'Cards & alerts',
    shortLabel: 'Cards',
    description: 'Like statement parsers: card SMS / email digested into structured lines.',
    accent: 'from-amber-500 to-orange-500',
  },
];

const TEMPLATES = {
  primaryUpi: [
    { amount: 268, category: 'Dining', note: 'UPI — food delivery' },
    { amount: 149, category: 'Groceries', note: 'UPI — quick mart' },
    { amount: 79, category: 'Transport', note: 'UPI — metro top-up' },
  ],
  secondaryUpi: [
    { amount: 499, category: 'Shopping', note: 'UPI — online order' },
    { amount: 120, category: 'Subscriptions', note: 'UPI — app renewal' },
  ],
  cardFeed: [
    { amount: 1840, category: 'Housing', note: 'Card — rent autopay' },
    { amount: 650, category: 'Utilities', note: 'Card — broadband' },
    { amount: 215, category: 'Health', note: 'Card — pharmacy' },
  ],
};

function recentDate(offsetDays) {
  const x = new Date();
  x.setDate(x.getDate() - offsetDays);
  return x.toISOString().slice(0, 10);
}

/** Returns new transaction rows for each connected provider id. */
export function generateSyncBatch(connectedIds) {
  const out = [];
  const ts = Date.now();
  let i = 0;
  for (const pid of connectedIds) {
    const list = TEMPLATES[pid];
    if (!list) continue;
    list.forEach((t, j) => {
      out.push({
        id: `sync-${pid}-${ts}-${i}`,
        date: recentDate(1 + ((i + j) % 4)),
        amount: t.amount,
        category: t.category,
        type: 'expense',
        note: t.note,
        source: 'sync',
        syncProvider: pid,
      });
      i += 1;
    });
  }
  return out;
}

export function providerLabel(id) {
  return SYNC_PROVIDERS.find((p) => p.id === id)?.shortLabel ?? id;
}
