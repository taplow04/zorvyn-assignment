import { useContext } from "react";
import { BalanceTrendChart } from "../components/dashboard/BalanceTrendChart";
import { InsightsSection } from "../components/dashboard/InsightsSection";
import { SpendingBreakdown } from "../components/dashboard/SpendingBreakdown";
import { SummaryCards } from "../components/dashboard/SummaryCards";
import { AppStateContext } from "../context/appStateContext.js";
import "./DashboardPage.css";

export function DashboardPage() {
  const { transactions } = useContext(AppStateContext);

  return (
    <>
      {transactions.length === 0 && (
        <p
          className="dashboard-empty-banner"
          style={{
            padding: "1rem 1.25rem",
            marginBottom: "1rem",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-border)",
            background: "var(--color-surface)",
            color: "var(--color-text-muted)",
            fontSize: "0.9rem",
          }}
        >
          No transactions yet. Switch to <strong>Admin</strong> in the header,
          open <strong>Transactions</strong>, and add your first entry.
        </p>
      )}
      <SummaryCards />
      <div className="dashboard-grid">
        <BalanceTrendChart />
        <SpendingBreakdown />
      </div>
      <div className="dashboard-insights-block">
        <InsightsSection compact />
      </div>
    </>
  );
}
