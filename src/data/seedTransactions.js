/** Initial mock dataset — edit freely for demos */
export function seedTransactions() {
  const base = new Date();
  const d = (daysAgo) => {
    const x = new Date(base);
    x.setDate(x.getDate() - daysAgo);
    return x.toISOString().slice(0, 10);
  };
  return [
    { id: '1', date: d(2), amount: 4200, category: 'Salary', type: 'income', note: 'Monthly payroll' },
    { id: '2', date: d(3), amount: 89.5, category: 'Groceries', type: 'expense', note: 'Weekly shop' },
    { id: '3', date: d(5), amount: 45, category: 'Transport', type: 'expense', note: 'Transit pass' },
    { id: '4', date: d(7), amount: 1200, category: 'Housing', type: 'expense', note: 'Rent share' },
    { id: '5', date: d(10), amount: 350, category: 'Utilities', type: 'expense', note: 'Electric' },
    { id: '6', date: d(12), amount: 180, category: 'Dining', type: 'expense', note: 'Dinner out' },
    { id: '7', date: d(14), amount: 65, category: 'Subscriptions', type: 'expense', note: 'Streaming' },
    { id: '8', date: d(18), amount: 800, category: 'Freelance', type: 'income', note: 'Client invoice' },
    { id: '9', date: d(20), amount: 42, category: 'Groceries', type: 'expense', note: 'Corner store' },
    { id: '10', date: d(22), amount: 95, category: 'Health', type: 'expense', note: 'Pharmacy' },
    { id: '11', date: d(25), amount: 210, category: 'Shopping', type: 'expense', note: 'Clothes' },
    { id: '12', date: d(28), amount: 150, category: 'Dining', type: 'expense', note: 'Brunch' },
    { id: '13', date: d(35), amount: 4100, category: 'Salary', type: 'income', note: 'Payroll' },
    { id: '14', date: d(40), amount: 1180, category: 'Housing', type: 'expense', note: 'Rent' },
    { id: '15', date: d(42), amount: 55, category: 'Transport', type: 'expense', note: 'Fuel' },
  ];
}
