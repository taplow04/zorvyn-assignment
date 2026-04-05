import { useContext } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import { CATEGORIES } from "../../data/mockTransactions.js";
import "./TransactionsToolbar.css";

export function TransactionsToolbar({ onAddClick, onExport }) {
  const { role, filters, setFilters } = useContext(AppStateContext);
  const isAdmin = role === "admin";

  return (
    <div className="tx-toolbar">
      <div className="tx-toolbar__group tx-toolbar__search">
        <label htmlFor="tx-search">Search</label>
        <input
          id="tx-search"
          type="search"
          placeholder="Category, note, type…"
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />
      </div>
      <div className="tx-toolbar__group">
        <label htmlFor="tx-filter-cat">Category</label>
        <select
          id="tx-filter-cat"
          value={filters.category}
          onChange={(e) => setFilters({ category: e.target.value })}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="tx-toolbar__group">
        <label htmlFor="tx-filter-type">Type</label>
        <select
          id="tx-filter-type"
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value })}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div className="tx-toolbar__group">
        <label htmlFor="tx-sort">Sort</label>
        <select
          id="tx-sort"
          value={`${filters.sortBy}-${filters.sortDesc ? "desc" : "asc"}`}
          onChange={(e) => {
            const [sortBy, dir] = e.target.value.split("-");
            setFilters({ sortBy, sortDesc: dir === "desc" });
          }}
        >
          <option value="date-desc">Date (newest)</option>
          <option value="date-asc">Date (oldest)</option>
          <option value="amount-desc">Amount (high)</option>
          <option value="amount-asc">Amount (low)</option>
        </select>
      </div>
      <div className="tx-toolbar__actions">
        {!isAdmin && (
          <span
            className="viewer-badge"
            title="Switch to Admin in the header to edit"
          >
            View-only mode
          </span>
        )}
        <button type="button" className="btn btn--ghost" onClick={onExport}>
          Export CSV
        </button>
        {isAdmin && (
          <button
            type="button"
            className="btn btn--primary"
            onClick={onAddClick}
          >
            Add transaction
          </button>
        )}
      </div>
    </div>
  );
}
