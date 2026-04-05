/** App currency: Indian Rupee (all amounts displayed in ₹). */
const MONEY_LOCALE = 'en-IN';
const MONEY_CURRENCY = 'INR';

export function formatMoney(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return '—';
  return new Intl.NumberFormat(MONEY_LOCALE, {
    style: 'currency',
    currency: MONEY_CURRENCY,
  }).format(n);
}

/** Compact ₹ ticks for chart Y-axes (e.g. ₹12K, ₹1.2L). */
export function formatAxisMoneyCompact(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return '—';
  const formatted = new Intl.NumberFormat(MONEY_LOCALE, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(n);
  return `₹${formatted}`;
}

export function formatShortDate(iso) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${iso}T12:00:00`));
}

export function formatChartTick(iso) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(
    new Date(`${iso}T12:00:00`)
  );
}

/** Compact date for transaction feed (Simplifi-style density). */
export function formatFeedDate(iso) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(
    new Date(`${iso}T12:00:00`)
  );
}

/** Current calendar month label, e.g. "April 2026". */
export function formatCalendarMonth(d = new Date()) {
  return new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(d);
}
