// The page's made-up money, in cents of a euro, as Spend works it out.

export const people = ["Nora", "Sam", "Elif"] as const;

/** The trip's expenses, in the order they land; payer is an index of people, and each is for all three. */
export const expenses = [
  { key: "flat", icon: "house", colour: "#4f6bff", payer: 0, amount: 31200 },
  { key: "dinner", icon: "utensils", colour: "#ff9f1c", payer: 1, amount: 7860 },
  { key: "train", icon: "bus", colour: "#38bdf8", payer: 2, amount: 2730 },
  { key: "groceries", icon: "shopping-cart", colour: "#3dd6b0", payer: 1, amount: 4110 },
] as const;
export const tripTotal = 45900;
/** Everyone's balance after each expense: the last one is where they stand. */
export const steps = [
  [20800, -10400, -10400],
  [18180, -5160, -13020],
  [17270, -6070, -11200],
  [15900, -3330, -12570],
];
export const payments = [
  { from: "Elif", to: "Nora", amount: 12570 },
  { from: "Sam", to: "Nora", amount: 3330 },
];

export const rent = { amount: 120000, weights: [3, 2] };
export const rentParts = [72000, 48000];

/** Half of it up to the limit, all of it above. */
export const dentist = { amount: 6000, limit: 2500 };
export const dentistOwed = 4750;

export const month = {
  income: 265000,
  limit: 160000,
  categories: [
    { key: "housing", icon: "house", colour: "#4f6bff", spent: 72000, limit: 0 },
    { key: "groceries", icon: "shopping-cart", colour: "#3dd6b0", spent: 21435, limit: 25000 },
    { key: "food", icon: "utensils", colour: "#ff9f1c", spent: 9650, limit: 8000 },
    { key: "transport", icon: "bus", colour: "#38bdf8", spent: 6480, limit: 0 },
    { key: "bills", icon: "receipt", colour: "#f5c518", spent: 5890, limit: 0 },
    { key: "leisure", icon: "party-popper", colour: "#ff4fa3", spent: 4299, limit: 6000 },
  ],
};
export const monthSpent = 119754;

export const lines = [
  { key: "bakery", date: "11/05/2026", amount: 480, category: "food", again: true },
  { key: "market", date: "12/05/2026", amount: 3820, category: "groceries", again: false },
  { key: "metro", date: "13/05/2026", amount: 1735, category: "transport", again: false },
  { key: "cinema", date: "15/05/2026", amount: 950, category: "leisure", again: false },
];
