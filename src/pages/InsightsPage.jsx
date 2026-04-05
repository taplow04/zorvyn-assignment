import { useContext, useMemo } from "react";
import { InsightsSection } from "../components/dashboard/InsightsSection";
import { AppStateContext } from "../context/appStateContext.js";
import {
  getExpenseByCategory,
  getSummaryMetrics,
} from "../utils/financeMetrics.js";
import "./InsightsPage.css";

function fmt(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function InsightsPage() {
  const { transactions, role, resetToSeed } = useContext(AppStateContext);
  const { income, expense, balance } = useMemo(
    () => getSummaryMetrics(transactions),
    [transactions],
  );
  const { entries, total } = useMemo(
    () => getExpenseByCategory(transactions),
    [transactions],
  );
  const isAdmin = role === "admin";

  const savingsRate =
    income > 0 ? Math.round(((income - expense) / income) * 100) : null;

  return (
    <>
      <p className="insights-page__intro">
        Automated observations from your current dataset. All figures update
        when you add or edit transactions (admin role).
      </p>
      <InsightsSection />
      <div className="insights-page__panel">
        <h3>Portfolio snapshot</h3>
        <p>
          Net position is <strong>{fmt(balance)}</strong> with {fmt(income)}{" "}
          total inflows and {fmt(expense)} outflows across all recorded
          activity.
        </p>
        {savingsRate !== null && (
          <p>
            Rough savings rate (net ÷ income): <strong>{savingsRate}%</strong>
            {savingsRate < 0 && " — expenses exceed income in this demo set."}
          </p>
        )}
        {entries.length > 0 && (
          <p>
            Your top expense category represents{" "}
            <strong>{Math.round((entries[0][1] / total) * 100)}%</strong> of all
            spending ({fmt(entries[0][1])} in {entries[0][0]}).
          </p>
        )}
        {isAdmin && (
          <p>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={resetToSeed}
            >
              Reset to seed data
            </button>{" "}
            <span
              style={{
                fontSize: "0.8125rem",
                color: "var(--color-text-muted)",
              }}
            >
              Restores the original mock dataset and clears local overrides.
            </span>
          </p>
        )}
      </div>
    </>
  );
}
