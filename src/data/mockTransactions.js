const today = new Date();
const y = (d) => d.getFullYear();
const m = (d) => d.getMonth();

function dateOffset(monthsBack, dayOfMonth = 15) {
  const d = new Date(y(today), m(today) - monthsBack, Math.min(dayOfMonth, 28));
  return d.toISOString().slice(0, 10);
}

export const seedTransactions = [
  {
    id: "1",
    date: dateOffset(0, 1),
    amount: 5200,
    category: "Salary",
    type: "income",
    note: "Monthly salary",
  },
  {
    id: "2",
    date: dateOffset(0, 3),
    amount: 89.5,
    category: "Food",
    type: "expense",
    note: "Groceries",
  },
  {
    id: "3",
    date: dateOffset(0, 5),
    amount: 45,
    category: "Transport",
    type: "expense",
    note: "Transit pass",
  },
  {
    id: "4",
    date: dateOffset(0, 7),
    amount: 120,
    category: "Utilities",
    type: "expense",
    note: "Electric",
  },
  {
    id: "5",
    date: dateOffset(0, 10),
    amount: 34.99,
    category: "Entertainment",
    type: "expense",
    note: "Streaming",
  },
  {
    id: "6",
    date: dateOffset(0, 12),
    amount: 210,
    category: "Shopping",
    type: "expense",
    note: "Clothing",
  },
  {
    id: "7",
    date: dateOffset(0, 14),
    amount: 65,
    category: "Health",
    type: "expense",
    note: "Pharmacy",
  },
  {
    id: "8",
    date: dateOffset(1, 1),
    amount: 5100,
    category: "Salary",
    type: "income",
    note: "Salary",
  },
  {
    id: "9",
    date: dateOffset(1, 4),
    amount: 320,
    category: "Food",
    type: "expense",
    note: "Dining out",
  },
  {
    id: "10",
    date: dateOffset(1, 8),
    amount: 55,
    category: "Transport",
    type: "expense",
    note: "Fuel",
  },
  {
    id: "11",
    date: dateOffset(1, 11),
    amount: 118,
    category: "Utilities",
    type: "expense",
    note: "Internet + utilities",
  },
  {
    id: "12",
    date: dateOffset(1, 18),
    amount: 180,
    category: "Shopping",
    type: "expense",
    note: "Electronics",
  },
  {
    id: "13",
    date: dateOffset(2, 2),
    amount: 5000,
    category: "Salary",
    type: "income",
    note: "Salary",
  },
  {
    id: "14",
    date: dateOffset(2, 6),
    amount: 95,
    category: "Food",
    type: "expense",
    note: "Groceries",
  },
  {
    id: "15",
    date: dateOffset(2, 20),
    amount: 42,
    category: "Other",
    type: "expense",
    note: "Misc",
  },
];

export const CATEGORIES = [
  "Salary",
  "Food",
  "Transport",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Health",
  "Other",
];

const STORAGE_KEY = "finance-dashboard-transactions";

export function loadStoredTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function persistTransactions(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}
