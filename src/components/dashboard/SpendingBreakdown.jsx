import { useContext, useMemo } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import { getExpenseByCategory } from "../../utils/financeMetrics.js";
import "./SpendingBreakdown.css";

const BAR_COLORS = [
  "#3d9cf5",
  "#6366f1",
  "#a78bfa",
  "#34d399",
  "#fbbf24",
  "#f87171",
  "#fb923c",
  "#94a3b8",
];

function fmt(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function SpendingBreakdown() {
  const { transactions } = useContext(AppStateContext);
  const { entries, total } = useMemo(
    () => getExpenseByCategory(transactions),
    [transactions],
  );

  return (
    <div className="chart-card">
      <h2 className="chart-card__title">Spending by category</h2>
      <p className="chart-card__subtitle">
        Expense allocation across categories
      </p>
      {entries.length === 0 ? (
        <p className="breakdown-empty">No expenses recorded yet.</p>
      ) : (
        <div className="breakdown-list">
          {entries.map(([cat, amt], i) => {
            const pct = total ? Math.round((amt / total) * 100) : 0;
            const color = BAR_COLORS[i % BAR_COLORS.length];
            return (
              <div key={cat} className="breakdown-row">
                <div className="breakdown-row__meta">
                  <span className="breakdown-row__cat">{cat}</span>
                  <span className="breakdown-row__pct">{pct}%</span>
                </div>
                <span className="breakdown-row__amt">{fmt(amt)}</span>
                <div className="breakdown-row__bar-wrap">
                  <div
                    className="breakdown-row__bar"
                    style={{
                      width: `${pct}%`,
                      background: color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
