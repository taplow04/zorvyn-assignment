import { useState } from "react";
import { useContext } from "react";
import { AppStateContext } from "../../context/appStateContext.js";
import "./TransactionModal.css";

const emptyForm = {
  date: "",
  amount: "",
  category: "",
  type: "expense",
  note: "",
};

function initialForm(categories, editing) {
  if (editing) {
    return {
      date: editing.date,
      amount: String(editing.amount),
      category: editing.category,
      type: editing.type,
      note: editing.note || "",
    };
  }
  const d = new Date();
  return {
    ...emptyForm,
    date: d.toISOString().slice(0, 10),
    category: categories[0] || "",
  };
}

export function TransactionModal({ open, onClose, editing }) {
  if (!open) return null;
  return (
    <TransactionModalForm
      key={editing?.id ?? "new"}
      editing={editing}
      onClose={onClose}
    />
  );
}

function TransactionModalForm({ editing, onClose }) {
  const { categories, addTransaction, updateTransaction, deleteTransaction } =
    useContext(AppStateContext);
  const [form, setForm] = useState(() => initialForm(categories, editing));

  function handleSubmit(e) {
    e.preventDefault();
    const amount = Number.parseFloat(form.amount);
    if (!form.date || !form.category || Number.isNaN(amount) || amount <= 0) {
      return;
    }
    const payload = {
      date: form.date,
      amount,
      category: form.category,
      type: form.type,
      note: form.note.trim(),
    };
    if (editing) {
      updateTransaction({ ...payload, id: editing.id });
    } else {
      addTransaction(payload);
    }
    onClose();
  }

  function handleDelete() {
    if (editing && window.confirm("Delete this transaction?")) {
      deleteTransaction(editing.id);
      onClose();
    }
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tx-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          <h2 id="tx-modal-title" className="modal__title">
            {editing ? "Edit transaction" : "Add transaction"}
          </h2>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <form className="modal__body" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="tx-date">Date</label>
            <input
              id="tx-date"
              type="date"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="tx-type">Type</label>
              <select
                id="tx-type"
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({ ...f, type: e.target.value }))
                }
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="tx-amount">Amount</label>
              <input
                id="tx-amount"
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={(e) =>
                  setForm((f) => ({ ...f, amount: e.target.value }))
                }
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="tx-cat">Category</label>
            <select
              id="tx-cat"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value }))
              }
              required
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="tx-note">Note</label>
            <textarea
              id="tx-note"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="Optional description"
            />
          </div>
          <div className="modal__actions">
            {editing && (
              <button
                type="button"
                className="btn btn--danger"
                onClick={handleDelete}
              >
                Delete
              </button>
            )}
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {editing ? "Save" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
