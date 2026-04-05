import { useContext, useMemo, useState } from "react";
import { TransactionModal } from "../components/transactions/TransactionModal";
import { TransactionsToolbar } from "../components/transactions/TransactionsToolbar";
import { TransactionTable } from "../components/transactions/TransactionTable";
import { AppStateContext } from "../context/appStateContext.js";
import { getFilteredTransactions } from "../utils/financeMetrics.js";
import { downloadTextFile, transactionsToCsv } from "../utils/exportCsv";

export function TransactionsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const { transactions, filters } = useContext(AppStateContext);
  const filtered = useMemo(
    () => getFilteredTransactions(transactions, filters),
    [transactions, filters],
  );

  function handleExport() {
    const rows = filtered.length ? filtered : transactions;
    const csv = transactionsToCsv(rows);
    downloadTextFile("transactions.csv", csv);
  }

  function handleAddClick() {
    setEditing(null);
    setModalOpen(true);
  }

  function handleEdit(t) {
    setEditing(t);
    setModalOpen(true);
  }

  function handleCloseModal() {
    setModalOpen(false);
    setEditing(null);
  }

  return (
    <>
      <TransactionsToolbar
        onAddClick={handleAddClick}
        onExport={handleExport}
      />
      <TransactionTable onEdit={handleEdit} />
      <TransactionModal
        open={modalOpen}
        onClose={handleCloseModal}
        editing={editing}
      />
    </>
  );
}
