// Small formatting helpers shared by every view: money, percentages and
// month arithmetic, kept free of any page logic.

import { BOOK } from './data.js';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// 1234.5 -> "$1,234.50"; whole dollars drop the cents: 1650 -> "$1,650".
export function money(amount) {
  const rounded = Math.round(amount * 100) / 100;
  const whole = Number.isInteger(rounded);
  const text = Math.abs(rounded).toLocaleString('en-US', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return (rounded < 0 ? '-' : '') + BOOK.currency + text;
}

// Share of a total as a whole-number percentage, guarded against /0.
export function percent(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 100);
}

// "24 Nov" style label for a day inside the book's month.
export function dayLabel(day) {
  return `${day} ${MONTH_NAMES[BOOK.month].slice(0, 3)}`;
}

// The month label n months after the book's month: monthsAheadLabel(5)
// for November 2026 -> "April 2027".
export function monthsAheadLabel(n) {
  const index = BOOK.month + n;
  const name = MONTH_NAMES[((index % 12) + 12) % 12];
  const year = BOOK.year + Math.floor(index / 12);
  return `${name} ${year}`;
}

// Escape text a visitor typed before it goes into the page.
export function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
