import { useContext, useMemo } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import { getInsights } from "../../utils/financeMetrics.js";
import "./InsightsSection.css";

function fmt(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatMonthKey(key) {
  if (!key) return "";
  const [y, m] = key.split("-");
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleString("en", { month: "long", year: "numeric" });
}

export function InsightsSection({ compact = false }) {
  const { transactions } = useContext(AppStateContext);
  const {
    topCategory,
    topCategoryAmount,
    monthCompare,
    avgMonthlyExpense,
    monthCount,
  } = useMemo(() => getInsights(transactions), [transactions]);

  const compareText =
    monthCompare && monthCompare.pct !== null
      ? `${monthCompare.diff >= 0 ? "Up" : "Down"} ${Math.abs(monthCompare.pct)}% vs prior month`
      : "Add more months of data to compare.";

  return (
    <section className="insights-section" aria-labelledby="insights-heading">
      <h2
        id="insights-heading"
        className="chart-card__title"
        style={{ marginBottom: "1rem" }}
      >
        {compact ? "Quick insights" : "Insights"}
      </h2>
      <div className="insights-grid">
        <article className="insight-tile insight-tile--highlight">
          <p className="insight-tile__label">Highest spending</p>
          <p className="insight-tile__value">
            {topCategory ? topCategory : "—"}
          </p>
          <p className="insight-tile__detail">
            {topCategory
              ? `${fmt(topCategoryAmount)} total in this category across all records.`
              : "No expense categories yet."}
          </p>
        </article>
        <article className="insight-tile">
          <p className="insight-tile__label">Month over month</p>
          <p className="insight-tile__value">
            {monthCompare ? `${fmt(monthCompare.currExpense)} spent` : "—"}
          </p>
          <p className="insight-tile__detail">
            {monthCompare
              ? `${formatMonthKey(monthCompare.currLabel)}. ${compareText}`
              : compareText}
          </p>
        </article>
        <article className="insight-tile">
          <p className="insight-tile__label">Average monthly spend</p>
          <p className="insight-tile__value">
            {monthCount ? fmt(avgMonthlyExpense) : "—"}
          </p>
          <p className="insight-tile__detail">
            {monthCount
              ? `Across ${monthCount} month${monthCount === 1 ? "" : "s"} with activity.`
              : "Record transactions to see averages."}
          </p>
        </article>
      </div>
    </section>
  );
}
