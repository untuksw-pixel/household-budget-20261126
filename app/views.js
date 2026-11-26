// The five pages of the book. Each view renders from the shared state in
// store.js and binds its own controls; every control changes the state
// and re-renders, so the figures agree across pages. main.js owns the
// routing and calls render + bind for the page named by the hash.

import { BOOK } from './data.js';
import { calendarGrid, donutChart } from './charts.js';
import { dayLabel, esc, money, monthsAheadLabel, percent } from './format.js';
import * as store from './store.js';

function pageHead(title, sub) {
  return `<div class="page-head"><p class="kicker">${esc(BOOK.household)} · ${esc(BOOK.monthLabel)}</p><h1>${title}</h1><p class="sub">${sub}</p></div>`;
}

function barRow(row) {
  const width = Math.min(Math.round(row.share * 100), 100);
  const pill = row.status === 'over' ? 'Over budget' : row.status === 'near' ? 'Nearly full' : 'On track';
  return (
    `<div class="bar-row"><div class="bar-top"><span class="bar-name"><span class="swatch" style="background:${row.color}"></span>${esc(row.name)}</span>` +
    `<span class="bar-figs">${money(row.spent)} of ${money(row.limit)}</span>` +
    `<span class="pill pill-${row.status}">${pill}</span></div>` +
    `<div class="bar-track"><div class="bar-fill fill-${row.status}" style="width:${width}%"></div></div>` +
    `<p class="bar-left">${row.left >= 0 ? `${money(row.left)} left` : `${money(-row.left)} over the line`}</p></div>`
  );
}

// --- Overview ---------------------------------------------------------------

export function renderOverview() {
  const rows = store.categoryRows();
  const income = store.totalIncome();
  const spent = store.totalSpent();
  const budgeted = store.totalBudgeted();
  const goals = store.goalTotals();
  const rule = store.ruleSplit();
  const bills = store.billTotals();
  const next = store.nextOpenBill();
  const openBills = store.state.bills.filter((bill) => !bill.paid).sort((a, b) => a.day - b.day).slice(0, 3);
  const ruleBars = rule.rows
    .map((row) => {
      const width = Math.min(Math.round(row.share), 100);
      const mark = row.target;
      return (
        `<div class="rule-row"><div class="rule-top"><strong>${row.name}</strong><span>${money(row.amount)} · ${row.share.toFixed(0)}% of income (guide ${row.target}%)</span></div>` +
        `<div class="bar-track rule-track"><div class="bar-fill fill-rule" style="width:${width}%"></div><span class="rule-mark" style="left:${mark}%"></span></div>` +
        `<p class="bar-left">${row.hint}</p></div>`
      );
    })
    .join('');
  const billItems = openBills.length
    ? openBills
        .map((bill) => `<li><span>${esc(bill.name)} — due ${dayLabel(bill.day)}${bill.day < BOOK.today ? ' <em class="overdue-text">(overdue)</em>' : ''}</span><strong>${money(bill.amount)}</strong></li>`)
        .join('')
    : '<li><span>Every bill is paid.</span><strong>—</strong></li>';
  const goalItems = store.state.goals
    .map((goal) => {
      const progress = store.goalProgress(goal);
      return `<li><span>${esc(goal.name)}</span><strong>${percent(goal.saved, goal.target)}%</strong></li>`;
    })
    .join('');

  return (
    pageHead('The month at a glance', 'Everything the Hartleys earn, plan, spend and owe in November, added up in one place. Figures come from the planner, the spending log, the bills and the goals — change any of them and this page moves.') +
    `<section class="stat-grid">
      <div class="stat"><span class="stat-label">Income this month</span><strong>${money(income)}</strong><small>${store.state.income.length} sources, plus anything logged as income</small></div>
      <div class="stat"><span class="stat-label">Spent so far</span><strong>${money(spent)}</strong><small>${store.state.transactions.filter((row) => row.kind === 'expense').length} entries in the spending log</small></div>
      <div class="stat"><span class="stat-label">Left in the plan</span><strong>${money(budgeted - spent)}</strong><small>of ${money(budgeted)} budgeted across ${rows.length} categories</small></div>
      <div class="stat"><span class="stat-label">Set aside for goals</span><strong>${money(goals.monthly)}<span class="stat-per"> / month</span></strong><small>${percent(goals.monthly, income)}% of income, toward ${money(goals.target)} of goals</small></div>
    </section>
    <section class="cols">
      <div class="card">
        <h2>Spending by category</h2>
        ${donutChart(rows, spent)}
      </div>
      <div class="card">
        <h2>Budget health</h2>
        ${rows.map(barRow).join('')}
      </div>
    </section>
    <section class="cols">
      <div class="card">
        <h2>The 50 / 30 / 20 guide</h2>
        <p class="card-note">A common rule of thumb: about half of income on needs, a third at most on wants, a fifth into savings. Here is this month against the guide, from the same figures.</p>
        ${ruleBars}
      </div>
      <div class="card">
        <h2>Still to pay &amp; goals</h2>
        <p class="card-note">Bills: ${money(bills.paid)} paid of ${money(bills.due)} due this month${next ? `; next is ${esc(next.name)} on ${dayLabel(next.day)}` : ''}.</p>
        <ul class="mini-list">${billItems}</ul>
        <h3 class="mini-head">Goal progress</h3>
        <ul class="mini-list">${goalItems}</ul>
        <p class="card-note">${money(goals.saved)} saved of ${money(goals.target)} in total. <a href="#/goals">Open the goals page</a> to add to a goal.</p>
      </div>
    </section>`
  );
}

// --- Budget planner -----------------------------------------------------------

export function renderPlanner() {
  const incomeRows = store.state.income
    .map(
      (row) =>
        `<tr><td>${esc(row.name)}</td>` +
        `<td class="num"><label class="sr" for="inc-${row.id}">Amount for ${esc(row.name)}</label><input class="amount" id="inc-${row.id}" data-income="${row.id}" type="number" min="0" step="1" value="${row.amount}"></td>` +
        `<td class="act"><button type="button" class="btn-small" data-remove-income="${row.id}">Remove</button></td></tr>`,
    )
    .join('');
  const rows = store.categoryRows();
  const catRows = rows
    .map(
      (row) =>
        `<tr><td><span class="swatch" style="background:${row.color}"></span>${esc(row.name)}</td>` +
        `<td class="num"><label class="sr" for="lim-${row.id}">Monthly limit for ${esc(row.name)}</label><input class="amount" id="lim-${row.id}" data-limit="${row.id}" type="number" min="0" step="1" value="${row.limit}"></td>` +
        `<td class="num">${money(row.spent)}</td>` +
        `<td class="num ${row.left < 0 ? 'neg' : ''}">${money(row.left)}</td>` +
        `<td><span class="pill pill-${row.status}">${row.status === 'over' ? 'Over' : row.status === 'near' ? 'Nearly full' : 'On track'}</span></td>` +
        `<td class="act"><button type="button" class="btn-small" data-remove-category="${row.id}">Remove</button></td></tr>`,
    )
    .join('');
  const income = store.totalIncome();
  const budgeted = store.totalBudgeted();
  const goalsMonthly = store.goalTotals().monthly;
  const unallocated = income - budgeted - goalsMonthly;
  const catOptions = store.state.categories
    .map((cat) => `<option value="${cat.id}">${esc(cat.name)}</option>`)
    .join('');

  return (
    pageHead('Budget planner', 'The plan for the month: what comes in, what each category may spend, and what is left over. Edit any amount and the summary below is worked out again at once. Spent figures come from the spending log.') +
    `<section class="summary-strip">
      <div><span>Income</span><strong>${money(income)}</strong></div>
      <div><span>Budgeted</span><strong>${money(budgeted)}</strong></div>
      <div><span>Goal contributions</span><strong>${money(goalsMonthly)}</strong></div>
      <div><span>Not yet allocated</span><strong class="${unallocated < 0 ? 'neg' : ''}">${money(unallocated)}</strong></div>
    </section>
    <section class="card">
      <h2>Income</h2>
      <table class="ledger">
        <thead><tr><th>Source</th><th class="num">Per month</th><th></th></tr></thead>
        <tbody>${incomeRows}</tbody>
      </table>
      <form class="inline-form" id="add-income">
        <label>New source <input required name="name" type="text" placeholder="e.g. Rental from the spare room"></label>
        <label>Per month <input required name="amount" type="number" min="0" step="1" placeholder="0"></label>
        <button class="btn" type="submit">Add income</button>
      </form>
    </section>
    <section class="card">
      <h2>Category limits</h2>
      <table class="ledger">
        <thead><tr><th>Category</th><th class="num">Limit</th><th class="num">Spent</th><th class="num">Left</th><th>Status</th><th></th></tr></thead>
        <tbody>${catRows}</tbody>
      </table>
      <form class="inline-form" id="add-category">
        <label>New category <input required name="name" type="text" placeholder="e.g. Garden"></label>
        <label>Limit <input required name="limit" type="number" min="0" step="1" placeholder="0"></label>
        <label>Kind
          <select name="kind"><option value="needs">Needs</option><option value="wants">Wants</option></select>
        </label>
        <button class="btn" type="submit">Add category</button>
      </form>
      <p class="card-note">Removing a category also removes its entries from the spending log. The category list is shared with the log: ${catOptions ? 'new spending can be filed under any of them.' : ''}</p>
    </section>`
  );
}

export function bindPlanner(root, rerender) {
  root.querySelector('#add-income').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    store.addIncome(String(form.get('name')).trim(), Number(form.get('amount')) || 0);
    rerender();
  });
  root.querySelector('#add-category').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    store.addCategory(String(form.get('name')).trim(), Number(form.get('limit')) || 0, String(form.get('kind')));
    rerender();
  });
  root.querySelectorAll('[data-income]').forEach((input) =>
    input.addEventListener('change', () => {
      const row = store.state.income.find((item) => item.id === input.dataset.income);
      if (row) row.amount = Number(input.value) || 0;
      rerender();
    }),
  );
  root.querySelectorAll('[data-limit]').forEach((input) =>
    input.addEventListener('change', () => {
      const row = store.categoryById(input.dataset.limit);
      if (row) row.limit = Number(input.value) || 0;
      rerender();
    }),
  );
  root.querySelectorAll('[data-remove-income]').forEach((button) =>
    button.addEventListener('click', () => { store.removeIncome(button.dataset.removeIncome); rerender(); }),
  );
  root.querySelectorAll('[data-remove-category]').forEach((button) =>
    button.addEventListener('click', () => { store.removeCategory(button.dataset.removeCategory); rerender(); }),
  );
}

// --- Spending log -------------------------------------------------------------

export function renderSpending() {
  const filter = store.state.logFilter;
  const shown = store.state.transactions
    .filter((row) => filter === 'all' || row.category === filter)
    .slice()
    .sort((a, b) => b.day - a.day || b.id.localeCompare(a.id));
  const shownSpent = shown.filter((row) => row.kind === 'expense').reduce((sum, row) => sum + row.amount, 0);
  const shownIncome = shown.filter((row) => row.kind === 'income').reduce((sum, row) => sum + row.amount, 0);
  const rowsHtml = shown
    .map((row) => {
      const cat = store.categoryById(row.category);
      return (
        `<tr><td>${dayLabel(row.day)}</td><td>${esc(row.text)}</td>` +
        `<td>${cat ? esc(cat.name) : '—'}</td>` +
        `<td class="num ${row.kind === 'income' ? 'pos' : ''}">${row.kind === 'income' ? '+' : '−'}${money(row.amount)}</td>` +
        `<td class="act"><button type="button" class="btn-small" data-remove-tx="${row.id}">Delete</button></td></tr>`
      );
    })
    .join('');
  const catOptions = store.state.categories.map((cat) => `<option value="${cat.id}">${esc(cat.name)}</option>`).join('');
  const filterOptions =
    `<option value="all"${filter === 'all' ? ' selected' : ''}>All categories</option>` +
    store.state.categories
      .map((cat) => `<option value="${cat.id}"${filter === cat.id ? ' selected' : ''}>${esc(cat.name)}</option>`)
      .join('');

  return (
    pageHead('Spending log', 'Every entry here feeds the overview charts and the planner’s spent column. Add what you spend as you go; delete a line to take it back out everywhere.') +
    `<section class="card">
      <h2>Add an entry</h2>
      <form class="inline-form" id="add-tx">
        <label>Day <input required name="day" type="number" min="1" max="30" value="${BOOK.today}"></label>
        <label class="grow">What for <input required name="text" type="text" placeholder="e.g. Weekly shop at the market"></label>
        <label>Category <select name="category">${catOptions}</select></label>
        <label>Amount <input required name="amount" type="number" min="0" step="0.01" placeholder="0.00"></label>
        <label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
        <button class="btn" type="submit">Add entry</button>
      </form>
    </section>
    <section class="card">
      <div class="card-head">
        <h2>November entries</h2>
        <label class="filter">Show <select id="log-filter">${filterOptions}</select></label>
      </div>
      <table class="ledger">
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>${rowsHtml || '<tr><td colspan="5">No entries under this filter yet.</td></tr>'}</tbody>
        <tfoot><tr><td colspan="3">${shown.length} entries shown — spent ${money(shownSpent)}${shownIncome ? `, income ${money(shownIncome)}` : ''}</td><td class="num">${money(shownSpent - shownIncome)}</td><td></td></tr></tfoot>
      </table>
    </section>`
  );
}

export function bindSpending(root, rerender) {
  root.querySelector('#add-tx').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    store.addTransaction({
      day: Math.min(Math.max(Number(form.get('day')) || BOOK.today, 1), 30),
      text: String(form.get('text')).trim(),
      category: String(form.get('category')),
      amount: Number(form.get('amount')) || 0,
      kind: String(form.get('kind')),
    });
    rerender();
  });
  root.querySelector('#log-filter').addEventListener('change', (event) => {
    store.state.logFilter = event.target.value;
    rerender();
  });
  root.querySelectorAll('[data-remove-tx]').forEach((button) =>
    button.addEventListener('click', () => { store.removeTransaction(button.dataset.removeTx); rerender(); }),
  );
}

// --- Bills & calendar -----------------------------------------------------------

function billStatus(bill) {
  if (bill.paid) return '<span class="pill pill-ok">Paid</span>';
  if (bill.day < BOOK.today) return `<span class="pill pill-over">Overdue by ${BOOK.today - bill.day}d</span>`;
  if (bill.day === BOOK.today) return '<span class="pill pill-near">Due today</span>';
  if (bill.day === BOOK.today + 1) return '<span class="pill pill-near">Due tomorrow</span>';
  return `<span class="pill pill-open">Due in ${bill.day - BOOK.today} days</span>`;
}

export function renderBills() {
  const totals = store.billTotals();
  const next = store.nextOpenBill();
  const rowsHtml = store.state.bills
    .slice()
    .sort((a, b) => a.day - b.day)
    .map(
      (bill) =>
        `<tr><td>${dayLabel(bill.day)}</td><td>${esc(bill.name)}</td>` +
        `<td class="num">${money(bill.amount)}</td><td>${billStatus(bill)}</td>` +
        `<td class="act"><label class="paid-toggle"><input type="checkbox" data-toggle-bill="${bill.id}"${bill.paid ? ' checked' : ''}> Paid</label></td></tr>`,
    )
    .join('');

  return (
    pageHead('Bills & calendar', 'The month’s fixed bills on one calendar. Tick a bill off when it is paid and the totals — here and on the overview — move with it.') +
    `<section class="summary-strip">
      <div><span>Due this month</span><strong>${money(totals.due)}</strong></div>
      <div><span>Paid</span><strong>${money(totals.paid)}</strong></div>
      <div><span>Still to pay</span><strong>${money(totals.open)}</strong></div>
      <div><span>Next bill</span><strong>${next ? `${esc(next.name)} · ${money(next.amount)}` : 'All paid'}</strong></div>
    </section>
    <section class="cols">
      <div class="card">
        <h2>${esc(BOOK.monthLabel)}</h2>
        ${calendarGrid(store.state.bills)}
        <p class="card-note">A dot marks a bill’s due day; the figure under it is that day’s total. Faded dots are paid, and a red frame means a bill is overdue. Today, ${dayLabel(BOOK.today)}, is outlined.</p>
      </div>
      <div class="card">
        <h2>The bills</h2>
        <table class="ledger">
          <thead><tr><th>Due</th><th>Bill</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </section>`
  );
}

export function bindBills(root, rerender) {
  root.querySelectorAll('[data-toggle-bill]').forEach((box) =>
    box.addEventListener('change', () => { store.toggleBill(box.dataset.toggleBill); rerender(); }),
  );
}

// --- Savings goals ---------------------------------------------------------------

export function renderGoals() {
  const totals = store.goalTotals();
  const cards = store.state.goals
    .map((goal) => {
      const progress = store.goalProgress(goal);
      const width = Math.round(progress.share * 100);
      const when = progress.done
        ? 'Fully funded — well done.'
        : progress.months === Infinity
          ? 'Set a monthly amount to see when this lands.'
          : `At ${money(goal.monthly)} a month it lands in ${monthsAheadLabel(progress.months)} (${progress.months} month${progress.months === 1 ? '' : 's'} to go).`;
      return (
        `<article class="goal-card">
          <div class="goal-top"><h3>${esc(goal.name)}</h3><span class="pill ${progress.done ? 'pill-ok' : 'pill-open'}">${width}% saved</span></div>
          <p class="goal-note">${esc(goal.note)}</p>
          <div class="bar-track"><div class="bar-fill fill-goal" style="width:${width}%"></div></div>
          <p class="goal-figs"><strong>${money(goal.saved)}</strong> of ${money(goal.target)} · ${money(progress.remaining)} to go</p>
          <p class="goal-when">${when}</p>
          <div class="goal-actions">
            <button type="button" class="btn-small" data-add-goal="${goal.id}" data-amount="25">+ $25</button>
            <button type="button" class="btn-small" data-add-goal="${goal.id}" data-amount="100">+ $100</button>
            <label class="goal-monthly">Per month <input class="amount" type="number" min="0" step="1" value="${goal.monthly}" data-monthly="${goal.id}"></label>
            <button type="button" class="btn-small danger" data-remove-goal="${goal.id}">Remove goal</button>
          </div>
        </article>`
      );
    })
    .join('');

  return (
    pageHead('Savings goals', 'What the household is putting money aside for. Add to a goal and its progress, its months-to-go and the overview all update; the monthly amounts are the savings line in the planner and the 50/30/20 guide.') +
    `<section class="summary-strip">
      <div><span>Saved so far</span><strong>${money(totals.saved)}</strong></div>
      <div><span>Across all goals</span><strong>${money(totals.target)}</strong></div>
      <div><span>Going in each month</span><strong>${money(totals.monthly)}</strong></div>
      <div><span>Goals on the go</span><strong>${store.state.goals.length}</strong></div>
    </section>
    <section class="goal-grid">${cards}</section>
    <section class="card">
      <h2>Start a new goal</h2>
      <form class="inline-form" id="add-goal">
        <label class="grow">Goal <input required name="name" type="text" placeholder="e.g. Replace the car"></label>
        <label>Target <input required name="target" type="number" min="1" step="1" placeholder="0"></label>
        <label>Already saved <input name="saved" type="number" min="0" step="1" value="0"></label>
        <label>Per month <input required name="monthly" type="number" min="0" step="1" placeholder="0"></label>
        <label class="grow">Note <input name="note" type="text" placeholder="What it is for, in a line"></label>
        <button class="btn" type="submit">Add goal</button>
      </form>
    </section>`
  );
}

export function bindGoals(root, rerender) {
  root.querySelector('#add-goal').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    store.addGoal(
      String(form.get('name')).trim(),
      Number(form.get('target')) || 0,
      Number(form.get('saved')) || 0,
      Number(form.get('monthly')) || 0,
      String(form.get('note')).trim(),
    );
    rerender();
  });
  root.querySelectorAll('[data-add-goal]').forEach((button) =>
    button.addEventListener('click', () => { store.addToGoal(button.dataset.addGoal, Number(button.dataset.amount)); rerender(); }),
  );
  root.querySelectorAll('[data-monthly]').forEach((input) =>
    input.addEventListener('change', () => {
      const goal = store.state.goals.find((item) => item.id === input.dataset.monthly);
      if (goal) goal.monthly = Number(input.value) || 0;
      rerender();
    }),
  );
  root.querySelectorAll('[data-remove-goal]').forEach((button) =>
    button.addEventListener('click', () => { store.removeGoal(button.dataset.removeGoal); rerender(); }),
  );
}
