// Drawings built from the book's figures: an SVG donut of spending by
// category and the month calendar for the bills page. Both are plain
// strings of markup the views drop into the page.

import { BOOK } from './data.js';
import { esc, money } from './format.js';

// Donut of expense totals per category. Segments are circles with a
// dashed stroke, rotated into place; the centre carries the total.
export function donutChart(rows, total) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const segments = [];
  for (const row of rows) {
    if (row.spent <= 0 || total <= 0) continue;
    const fraction = row.spent / total;
    const length = Math.max(fraction * circumference - 2, 0.5);
    segments.push(
      `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="${row.color}" stroke-width="26"` +
        ` stroke-dasharray="${length.toFixed(1)} ${(circumference - length).toFixed(1)}"` +
        ` stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 90 90)">` +
        `<title>${esc(row.name)}: ${money(row.spent)}</title></circle>`,
    );
    offset += fraction * circumference;
  }
  const legend = rows
    .filter((row) => row.spent > 0)
    .map(
      (row) =>
        `<li><span class="swatch" style="background:${row.color}"></span>${esc(row.name)}` +
        `<strong>${money(row.spent)}</strong></li>`,
    )
    .join('');
  return (
    `<div class="donut-wrap"><svg class="donut" viewBox="0 0 180 180" role="img" aria-label="Spending by category">` +
    segments.join('') +
    `<text x="90" y="84" class="donut-total">${money(total)}</text>` +
    `<text x="90" y="104" class="donut-label">spent so far</text></svg>` +
    `<ul class="donut-legend">${legend}</ul></div>`
  );
}

// A Monday-first calendar of the book's month. Days with bills carry a dot
// per bill and the day's total; paid bills are shown in a quieter colour.
export function calendarGrid(bills) {
  const first = new Date(BOOK.year, BOOK.month, 1);
  const daysInMonth = new Date(BOOK.year, BOOK.month + 1, 0).getDate();
  const leadBlanks = (first.getDay() + 6) % 7; // Monday is column 0
  const byDay = new Map();
  for (const bill of bills) {
    if (!byDay.has(bill.day)) byDay.set(bill.day, []);
    byDay.get(bill.day).push(bill);
  }
  const head = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    .map((name) => `<div class="cal-head">${name}</div>`)
    .join('');
  let cells = '';
  for (let i = 0; i < leadBlanks; i += 1) cells += '<div class="cal-cell cal-blank"></div>';
  for (let day = 1; day <= daysInMonth; day += 1) {
    const due = byDay.get(day) ?? [];
    const total = due.reduce((sum, bill) => sum + bill.amount, 0);
    const allPaid = due.length > 0 && due.every((bill) => bill.paid);
    const marks = due
      .map((bill) => `<span class="cal-dot${bill.paid ? ' is-paid' : ''}" title="${esc(bill.name)} — ${money(bill.amount)}"></span>`)
      .join('');
    const classes = ['cal-cell'];
    if (day === BOOK.today) classes.push('is-today');
    if (due.length && !allPaid && day < BOOK.today) classes.push('is-overdue');
    cells +=
      `<div class="${classes.join(' ')}"><span class="cal-day">${day}</span>` +
      (due.length ? `<span class="cal-marks">${marks}</span><span class="cal-amt">${money(total)}</span>` : '') +
      '</div>';
  }
  return `<div class="calendar" role="img" aria-label="Calendar of ${BOOK.monthLabel} with bill due days marked">${head}${cells}</div>`;
}
