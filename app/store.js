// The book's state and every figure the pages show. State starts as a copy
// of the seed month in data.js; the tools mutate it through the functions
// at the bottom, and each view reads the same computed totals, so a change
// on one page shows up on all the others.

import { BILLS, BOOK, CATEGORIES, GOALS, INCOME_SOURCES, TRANSACTIONS } from './data.js';

export const state = {
  income: INCOME_SOURCES.map((row) => ({ ...row })),
  categories: CATEGORIES.map((row) => ({ ...row })),
  transactions: TRANSACTIONS.map((row) => ({ ...row })),
  bills: BILLS.map((row) => ({ ...row })),
  goals: GOALS.map((row) => ({ ...row })),
  logFilter: 'all',
};

let counter = 100;
export function nextId(prefix) {
  counter += 1;
  return `${prefix}-${counter}`;
}

export function categoryById(id) {
  return state.categories.find((cat) => cat.id === id);
}

// --- Income and spending totals -------------------------------------------

export function incomeFromSources() {
  return state.income.reduce((sum, row) => sum + row.amount, 0);
}

export function incomeFromLog() {
  return state.transactions
    .filter((row) => row.kind === 'income')
    .reduce((sum, row) => sum + row.amount, 0);
}

export function totalIncome() {
  return incomeFromSources() + incomeFromLog();
}

export function totalSpent() {
  return state.transactions
    .filter((row) => row.kind === 'expense')
    .reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory() {
  const totals = new Map(state.categories.map((cat) => [cat.id, 0]));
  for (const row of state.transactions) {
    if (row.kind === 'expense' && totals.has(row.category)) {
      totals.set(row.category, totals.get(row.category) + row.amount);
    }
  }
  return totals;
}

export function totalBudgeted() {
  return state.categories.reduce((sum, cat) => sum + cat.limit, 0);
}

// One row per category: its limit, what the log says was spent, what is
// left, and how full the bar is. status is 'over', 'near' (85%+) or 'ok'.
export function categoryRows() {
  const spent = spentByCategory();
  return state.categories.map((cat) => {
    const used = spent.get(cat.id) ?? 0;
    const share = cat.limit > 0 ? used / cat.limit : 0;
    return {
      ...cat,
      spent: used,
      left: cat.limit - used,
      share,
      status: used > cat.limit ? 'over' : share >= 0.85 ? 'near' : 'ok',
    };
  });
}

// --- The 50/30/20 split ----------------------------------------------------

export function ruleSplit() {
  const spent = spentByCategory();
  let needs = 0;
  let wants = 0;
  for (const cat of state.categories) {
    if (cat.kind === 'needs') needs += spent.get(cat.id) ?? 0;
    if (cat.kind === 'wants') wants += spent.get(cat.id) ?? 0;
  }
  const savings = state.goals.reduce((sum, goal) => sum + goal.monthly, 0);
  const income = totalIncome();
  return {
    income,
    rows: [
      { name: 'Needs', target: 50, amount: needs, share: income ? (needs / income) * 100 : 0, hint: 'Rent, food, bills, transport, health — the must-pays.' },
      { name: 'Wants', target: 30, amount: wants, share: income ? (wants / income) * 100 : 0, hint: 'Eating out, fun, clothes and treats — the nice-to-haves.' },
      { name: 'Savings', target: 20, amount: savings, share: income ? (savings / income) * 100 : 0, hint: 'What the goals page sets aside each month.' },
    ],
  };
}

// --- Bills -----------------------------------------------------------------

export function billTotals() {
  const due = state.bills.reduce((sum, bill) => sum + bill.amount, 0);
  const paid = state.bills.filter((bill) => bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
  return { due, paid, open: due - paid, count: state.bills.length };
}

// The next bill that still needs paying, counting from the book's today.
// Bills whose day has passed unpaid come first, marked overdue.
export function nextOpenBill() {
  const open = state.bills.filter((bill) => !bill.paid).sort((a, b) => a.day - b.day);
  if (!open.length) return null;
  const bill = open[0];
  return { ...bill, days: bill.day - BOOK.today, overdue: bill.day < BOOK.today };
}

// --- Goals -----------------------------------------------------------------

export function goalProgress(goal) {
  const share = goal.target > 0 ? Math.min(goal.saved / goal.target, 1) : 0;
  const remaining = Math.max(goal.target - goal.saved, 0);
  const months = remaining === 0 ? 0 : goal.monthly > 0 ? Math.ceil(remaining / goal.monthly) : Infinity;
  return { share, remaining, months, done: remaining === 0 };
}

export function goalTotals() {
  return {
    saved: state.goals.reduce((sum, goal) => sum + goal.saved, 0),
    target: state.goals.reduce((sum, goal) => sum + goal.target, 0),
    monthly: state.goals.reduce((sum, goal) => sum + goal.monthly, 0),
  };
}

// --- Mutations (the tools) --------------------------------------------------

export function addIncome(name, amount) {
  state.income.push({ id: nextId('inc'), name, amount });
}

export function removeIncome(id) {
  state.income = state.income.filter((row) => row.id !== id);
}

export function addCategory(name, limit, kind) {
  const palette = ['#5d4037', '#00695c', '#283593', '#9e9d24', '#6a1b9a', '#bf360c'];
  const color = palette[state.categories.length % palette.length];
  state.categories.push({ id: nextId('cat'), name, limit, kind, color });
}

export function removeCategory(id) {
  state.categories = state.categories.filter((cat) => cat.id !== id);
  state.transactions = state.transactions.filter((row) => row.category !== id);
}

export function addTransaction(row) {
  state.transactions.push({ id: nextId('t'), ...row });
}

export function removeTransaction(id) {
  state.transactions = state.transactions.filter((row) => row.id !== id);
}

export function toggleBill(id) {
  const bill = state.bills.find((row) => row.id === id);
  if (bill) bill.paid = !bill.paid;
}

export function addGoal(name, target, saved, monthly, note) {
  state.goals.push({ id: nextId('g'), name, target, saved, monthly, note });
}

export function removeGoal(id) {
  state.goals = state.goals.filter((goal) => goal.id !== id);
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((row) => row.id === id);
  if (goal) goal.saved = Math.min(goal.saved + amount, goal.target);
}
