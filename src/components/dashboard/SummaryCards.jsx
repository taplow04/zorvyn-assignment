import { useContext, useMemo } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import { getSummaryMetrics } from "../../utils/financeMetrics.js";
import "./SummaryCards.css";

function fmt(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function SummaryCards() {
  const { transactions } = useContext(AppStateContext);
  const { balance, income, expense } = useMemo(
    () => getSummaryMetrics(transactions),
    [transactions],
  );

  return (
    <div className="summary-grid">
      <article className="summary-card summary-card--balance">
        <p className="summary-card__label">Total balance</p>
        <p className="summary-card__value">{fmt(balance)}</p>
      </article>
      <article className="summary-card summary-card--income">
        <p className="summary-card__label">Income</p>
        <p className="summary-card__value">{fmt(income)}</p>
      </article>
      <article className="summary-card summary-card--expense">
        <p className="summary-card__label">Expenses</p>
        <p className="summary-card__value">{fmt(expense)}</p>
      </article>
    </div>
  );
}
