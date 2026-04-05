import { useMemo } from "react";
import { useAppState } from "../context/useAppState.js";

function normalizeSearch(s) {
  return (s || "").trim().toLowerCase();
}

export function useFilteredTransactions() {
  const { transactions, filters } = useAppState();

  return useMemo(() => {
    const q = normalizeSearch(filters.search);
    let list = transactions.filter((t) => {
      if (filters.category !== "all" && t.category !== filters.category)
        return false;
      if (filters.type !== "all" && t.type !== filters.type) return false;
      if (q) {
        const hay = `${t.category} ${t.note || ""} ${t.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === "amount") {
        cmp = a.amount - b.amount;
      } else {
        cmp = new Date(a.date) - new Date(b.date);
      }
      return filters.sortDesc ? -cmp : cmp;
    });

    return list;
  }, [transactions, filters]);
}

export function useSummaryMetrics() {
  const { transactions } = useAppState();

  return useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const t of transactions) {
      if (t.type === "income") income += t.amount;
      else expense += t.amount;
    }
    const balance = income - expense;
    return { income, expense, balance, count: transactions.length };
  }, [transactions]);
}

/** Last N months balance trend (cumulative net up to end of month) */
export function useBalanceTrend(months = 6) {
  const { transactions } = useAppState();

  return useMemo(() => {
    const now = new Date();
    const labels = [];
    const points = [];
    for (let i = months - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString("en", { month: "short", year: "2-digit" });
      labels.push(label);
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      let net = 0;
      for (const t of transactions) {
        const td = new Date(t.date);
        if (td <= end) {
          net += t.type === "income" ? t.amount : -t.amount;
        }
      }
      points.push(net);
    }
    return { labels, values: points };
  }, [transactions, months]);
}

export function useExpenseByCategory() {
  const { transactions } = useAppState();

  return useMemo(() => {
    const map = new Map();
    for (const t of transactions) {
      if (t.type !== "expense") continue;
      map.set(t.category, (map.get(t.category) || 0) + t.amount);
    }
    const entries = [...map.entries()].sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((s, [, v]) => s + v, 0);
    return { entries, total };
  }, [transactions]);
}

export function useInsights() {
  const { transactions } = useAppState();

  return useMemo(() => {
    const byMonth = new Map();
    const expenseByCat = new Map();

    for (const t of transactions) {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const cur = byMonth.get(key) || { income: 0, expense: 0 };
      if (t.type === "income") cur.income += t.amount;
      else cur.expense += t.amount;
      byMonth.set(key, cur);

      if (t.type === "expense") {
        expenseByCat.set(
          t.category,
          (expenseByCat.get(t.category) || 0) + t.amount,
        );
      }
    }

    let topCat = null;
    let topAmt = 0;
    for (const [cat, amt] of expenseByCat) {
      if (amt > topAmt) {
        topAmt = amt;
        topCat = cat;
      }
    }

    const monthKeys = [...byMonth.keys()].sort();
    const lastTwo = monthKeys.slice(-2);
    let monthCompare = null;
    if (lastTwo.length === 2) {
      const [a, b] = lastTwo;
      const ea = byMonth.get(a).expense;
      const eb = byMonth.get(b).expense;
      const diff = eb - ea;
      const pct = ea ? Math.round((diff / ea) * 100) : null;
      monthCompare = {
        prevLabel: a,
        currLabel: b,
        prevExpense: ea,
        currExpense: eb,
        diff,
        pct,
      };
    }

    const avgExpense =
      monthKeys.length > 0
        ? monthKeys.reduce((s, k) => s + byMonth.get(k).expense, 0) /
          monthKeys.length
        : 0;

    return {
      topCategory: topCat,
      topCategoryAmount: topAmt,
      monthCompare,
      avgMonthlyExpense: avgExpense,
      monthCount: monthKeys.length,
    };
  }, [transactions]);
}
