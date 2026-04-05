import { useEffect, useState } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { CATEGORIES } from '../store/useFinanceStore';

const emptyForm = {
  date: '',
  amount: '',
  category: 'Groceries',
  type: 'expense',
  note: '',
};

const fieldClass =
  'mt-1.5 min-h-[48px] w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-base text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 hover:border-slate-300 dark:border-white/10 dark:bg-zinc-950/50 dark:text-zinc-100 dark:shadow-inner dark:focus:border-violet-500/50 dark:focus:ring-violet-500/20 dark:hover:border-white/15 sm:min-h-0 sm:py-2.5 sm:text-sm';

export function TransactionFormModal({ open, onClose, onSave, initial }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setError('');
    if (initial) {
      setForm({
        date: initial.date,
        amount: String(initial.amount),
        category: initial.category,
        type: initial.type,
        note: initial.note || '',
      });
    } else {
      const today = new Date().toISOString().slice(0, 10);
      setForm({ ...emptyForm, date: today, category: 'Groceries' });
    }
  }, [open, initial]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!form.date || Number.isNaN(amount) || amount <= 0) {
      setError('Enter a valid date and a positive amount.');
      return;
    }
    onSave({
      date: form.date,
      amount,
      category: form.category,
      type: form.type,
      note: form.note.trim(),
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex h-screen items-center justify-center overflow-hidden bg-zinc-900/40 px-4 backdrop-blur-lg animate-fade-in dark:bg-zinc-950/50 sm:px-6 transition-all duration-300 ease-out"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
      onClick={onClose}
      style={{
        animation: 'backdropFadeIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      }}
    >
      <div
        className="surface w-full max-w-md max-h-[min(90vh,calc(100vh-3rem))] shrink-0 overflow-hidden rounded-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)] dark:shadow-[0_25px_70px_-20px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: 'modalPopIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        }}
      >
        <div className="flex max-h-[min(90vh,calc(100vh-3rem))] min-h-0 flex-col">
          <div className="shrink-0 border-b border-slate-200/60 px-4 py-4 dark:border-white/[0.06] sm:px-5">
            <p className="kicker">Entry</p>
            <h2
              id="tx-modal-title"
              className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50"
            >
              <span className="heading-mark text-lg sm:text-xl">
                {initial ? 'Edit transaction' : 'New transaction'}
              </span>
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              Fields <span className="font-semibold text-indigo-600 dark:text-indigo-300">validate on submit</span>. Tap outside or <span className="font-mono font-semibold">Escape</span> to cancel.
            </p>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 py-5 sm:px-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <p className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-900 dark:border-orange-500/30 dark:bg-orange-950/35 dark:text-orange-200\">
                  {error}
                </p>
              )}
              <div>
                <label className="kicker">Date</label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="kicker">Amount (₹)</label>
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  required
                  value={form.amount}
                  onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                  className={`${fieldClass} font-mono tabular-nums`}
                />
              </div>
              <div>
                <label className="kicker">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className={fieldClass}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="kicker">Type</label>
                <div className="mt-3 flex flex-wrap gap-4">
                  <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-zinc-300">
                    <input
                      type="radio"
                      name="type"
                      checked={form.type === 'income'}
                      onChange={() => setForm((f) => ({ ...f, type: 'income' }))}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 dark:text-violet-600 dark:focus:ring-violet-500"
                    />
                    Income
                  </label>
                  <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-zinc-300">
                    <input
                      type="radio"
                      name="type"
                      checked={form.type === 'expense'}
                      onChange={() => setForm((f) => ({ ...f, type: 'expense' }))}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 dark:text-violet-600 dark:focus:ring-violet-500"
                    />
                    Expense
                  </label>
                </div>
              </div>
              <div>
                <label className="kicker">Note</label>
                <input
                  type="text"
                  value={form.note}
                  onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                  className={fieldClass}
                  placeholder="Optional"
                />
              </div>
              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[48px] rounded-lg px-4 py-3 text-sm font-medium text-slate-600 touch-manipulation transition hover:bg-slate-100 active:bg-slate-200 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:active:bg-white/[0.08] sm:min-h-0 sm:py-2.5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[48px] rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm touch-manipulation transition hover:-translate-y-px hover:bg-indigo-500 dark:shadow-[0_0_20px_-6px_rgba(79,70,229,0.45)] sm:min-h-0 sm:py-2.5"
                >
                  {initial ? 'Save' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes backdropFadeIn {
          0% {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          100% {
            opacity: 1;
            backdrop-filter: blur(12px);
          }
        }

        @keyframes modalPopIn {
          0% {
            opacity: 0;
            transform: scale(0.85) translateY(20px);
          }
          60% {
            transform: scale(1.02);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
