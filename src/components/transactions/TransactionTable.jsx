import { useContext, useMemo } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import { getFilteredTransactions } from "../../utils/financeMetrics.js";
import "./TransactionTable.css";

function fmt(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TransactionTable({ onEdit }) {
  const { role, transactions, filters } = useContext(AppStateContext);
  const rows = useMemo(
    () => getFilteredTransactions(transactions, filters),
    [transactions, filters],
  );
  const isAdmin = role === "admin";

  if (rows.length === 0) {
    return (
      <div className="tx-empty">
        <p className="tx-empty__title">No transactions match your filters</p>
        <p className="tx-empty__hint">
          Try clearing search or filters, or add data if you are an admin.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="tx-table">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Category</th>
            <th scope="col">Note</th>
            <th scope="col">Type</th>
            <th scope="col" className="tx-table__amount">
              Amount
            </th>
            {isAdmin && <th scope="col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id}>
              <td className="tx-table__date">{fmtDate(t.date)}</td>
              <td className="tx-table__cat">{t.category}</td>
              <td className="tx-table__note" title={t.note || ""}>
                {t.note || "—"}
              </td>
              <td>
                <span className={`tx-table__type tx-table__type--${t.type}`}>
                  {t.type}
                </span>
              </td>
              <td className={`tx-table__amount tx-table__amount--${t.type}`}>
                {t.type === "expense" ? "−" : "+"}
                {fmt(t.amount)}
              </td>
              {isAdmin && (
                <td className="tx-table__actions">
                  <button
                    type="button"
                    className="tx-table__link"
                    onClick={() => onEdit(t)}
                  >
                    Edit
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
