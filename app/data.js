// HearthLedger seed data: one worked example month for the Hartley
// household, November 2026. Every figure on every page is computed from
// these lists, so editing any of them in the tools recalculates the whole
// book. The "today" the book plans around is 24 November 2026.

export const BOOK = {
  household: 'The Hartley Household',
  monthLabel: 'November 2026',
  year: 2026,
  month: 10, // November, zero-based
  today: 24, // day of the month the book treats as today
  currency: '$',
};

export const INCOME_SOURCES = [
  { id: 'inc-1', name: 'Maya — nursing, monthly pay', amount: 3400 },
  { id: 'inc-2', name: 'Daniel — teaching, monthly pay', amount: 2350 },
  { id: 'inc-3', name: 'Weekend tutoring', amount: 280 },
];

// kind drives the 50/30/20 split on the overview: needs, wants, or neither
// (savings come from the goals page, not from a spending category).
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', limit: 1850, kind: 'needs', color: '#33691e' },
  { id: 'groceries', name: 'Groceries', limit: 780, kind: 'needs', color: '#558b2f' },
  { id: 'transport', name: 'Transport', limit: 420, kind: 'needs', color: '#6d4c41' },
  { id: 'utilities', name: 'Utilities', limit: 310, kind: 'needs', color: '#00838f' },
  { id: 'dining', name: 'Dining out', limit: 240, kind: 'wants', color: '#c62828' },
  { id: 'health', name: 'Health', limit: 180, kind: 'needs', color: '#1565c0' },
  { id: 'kids', name: 'Kids & school', limit: 350, kind: 'needs', color: '#7b1fa2' },
  { id: 'fun', name: 'Fun & streaming', limit: 120, kind: 'wants', color: '#ef6c00' },
  { id: 'clothing', name: 'Clothing', limit: 150, kind: 'wants', color: '#ad1457' },
  { id: 'homecare', name: 'Home care', limit: 140, kind: 'needs', color: '#4e342e' },
  { id: 'personal', name: 'Personal', limit: 200, kind: 'wants', color: '#4527a0' },
];

// The spending log. kind is 'expense' for everything seeded here; the log's
// form can also add 'income' entries, which count into the month's income.
export const TRANSACTIONS = [
  { id: 't01', day: 1, text: 'Rent for November', category: 'housing', amount: 1650, kind: 'expense' },
  { id: 't02', day: 2, text: 'Weekly shop at the market', category: 'groceries', amount: 132.40, kind: 'expense' },
  { id: 't03', day: 3, text: 'Fuel for the car', category: 'transport', amount: 52.00, kind: 'expense' },
  { id: 't04', day: 4, text: 'Renters insurance', category: 'housing', amount: 38, kind: 'expense' },
  { id: 't05', day: 4, text: 'Cleaning supplies', category: 'homecare', amount: 21.35, kind: 'expense' },
  { id: 't06', day: 5, text: 'Pizza night at home', category: 'dining', amount: 46.80, kind: 'expense' },
  { id: 't07', day: 6, text: 'Top-up groceries', category: 'groceries', amount: 58.20, kind: 'expense' },
  { id: 't08', day: 6, text: 'School lunch credit', category: 'kids', amount: 90, kind: 'expense' },
  { id: 't09', day: 7, text: 'Pharmacy — prescriptions', category: 'health', amount: 32.75, kind: 'expense' },
  { id: 't10', day: 8, text: 'Bus passes, two monthly', category: 'transport', amount: 60, kind: 'expense' },
  { id: 't11', day: 8, text: 'Haircut', category: 'personal', amount: 28, kind: 'expense' },
  { id: 't12', day: 9, text: 'Weekly shop at the market', category: 'groceries', amount: 141.75, kind: 'expense' },
  { id: 't13', day: 10, text: 'Coffee with friends', category: 'dining', amount: 18.50, kind: 'expense' },
  { id: 't14', day: 11, text: 'Fuel for the car', category: 'transport', amount: 48.50, kind: 'expense' },
  { id: 't15', day: 13, text: 'Bakery and dairy run', category: 'groceries', amount: 36.90, kind: 'expense' },
  { id: 't16', day: 13, text: 'New shoes for Ana', category: 'kids', amount: 54.99, kind: 'expense' },
  { id: 't17', day: 14, text: 'Family dinner out', category: 'dining', amount: 96.20, kind: 'expense' },
  { id: 't18', day: 15, text: 'Parking in town', category: 'transport', amount: 12, kind: 'expense' },
  { id: 't19', day: 16, text: 'Weekly shop at the market', category: 'groceries', amount: 128.30, kind: 'expense' },
  { id: 't20', day: 16, text: 'Winter jackets for the kids', category: 'clothing', amount: 88.40, kind: 'expense' },
  { id: 't21', day: 17, text: 'Lunch near work', category: 'dining', amount: 24.30, kind: 'expense' },
  { id: 't22', day: 18, text: 'Light bulbs and batteries', category: 'homecare', amount: 14.60, kind: 'expense' },
  { id: 't23', day: 19, text: 'Fuel for the car', category: 'transport', amount: 55.25, kind: 'expense' },
  { id: 't24', day: 19, text: 'Dentist check-up', category: 'health', amount: 85, kind: 'expense' },
  { id: 't25', day: 20, text: 'Pantry restock', category: 'groceries', amount: 74.55, kind: 'expense' },
  { id: 't26', day: 20, text: 'School field trip fee', category: 'kids', amount: 25, kind: 'expense' },
  { id: 't27', day: 21, text: 'Takeaway noodles', category: 'dining', amount: 38.60, kind: 'expense' },
  { id: 't28', day: 22, text: 'Tyre repair', category: 'transport', amount: 89, kind: 'expense' },
  { id: 't29', day: 22, text: 'Cinema tickets, family of four', category: 'fun', amount: 31.50, kind: 'expense' },
  { id: 't30', day: 23, text: 'Weekly shop at the market', category: 'groceries', amount: 119.60, kind: 'expense' },
  { id: 't31', day: 23, text: 'Two paperback books', category: 'personal', amount: 19.95, kind: 'expense' },
  { id: 't32', day: 24, text: 'Birthday cake and dinner', category: 'dining', amount: 44.10, kind: 'expense' },
  { id: 't33', day: 15, text: 'Streaming bundle', category: 'fun', amount: 24, kind: 'expense' },
  { id: 't35', day: 9, text: 'Internet bill', category: 'utilities', amount: 59, kind: 'expense' },
  { id: 't36', day: 12, text: 'Electricity bill', category: 'utilities', amount: 118.40, kind: 'expense' },
  { id: 't37', day: 18, text: 'Water bill', category: 'utilities', amount: 46.30, kind: 'expense' },
  { id: 't38', day: 21, text: 'Mobile phones, two lines', category: 'utilities', amount: 85, kind: 'expense' },
  { id: 't34', day: 22, text: 'Board game for the shelf', category: 'fun', amount: 27.99, kind: 'expense' },
];

// Fixed bills for the month, each with the day it falls due. Paid is the
// household's own record: ticking a bill off on the bills page flips it.
export const BILLS = [
  { id: 'b1', name: 'Rent', day: 1, amount: 1650, paid: true },
  { id: 'b2', name: 'Gym membership', day: 5, amount: 39, paid: false },
  { id: 'b3', name: 'Internet', day: 9, amount: 59, paid: true },
  { id: 'b4', name: 'Electricity', day: 12, amount: 118.40, paid: true },
  { id: 'b5', name: 'Streaming bundle', day: 15, amount: 24, paid: true },
  { id: 'b6', name: 'Water', day: 18, amount: 46.30, paid: true },
  { id: 'b7', name: 'Mobile phones (2 lines)', day: 21, amount: 85, paid: true },
  { id: 'b8', name: 'Car insurance', day: 25, amount: 142, paid: false },
  { id: 'b9', name: 'Council services', day: 28, amount: 96, paid: false },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 10000, saved: 6450, monthly: 400, note: 'Six months of core bills, held in a separate savings account.' },
  { id: 'g2', name: 'Family trip to the coast', target: 2400, saved: 1150, monthly: 250, note: 'Five days in April: cottage, fuel and food for four.' },
  { id: 'g3', name: 'New washing machine', target: 650, saved: 410, monthly: 80, note: 'The current one works, but the drum bearing is going.' },
  { id: 'g4', name: "Kids' school fund", target: 3000, saved: 900, monthly: 150, note: 'Next year’s fees, trips and instruments, spread across the year.' },
];
