import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import PageHeader from "../components/common/PageHeader";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionsTable from "../components/transactions/TransactionsTable";
import { useAppContext } from "../context/AppContext";
import { CATEGORY_OPTIONS } from "../data/mockData";

function TransactionsPage() {
  const { expenses, setExpenses } = useAppContext();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const filtered = useMemo(() => {
    return expenses
      .filter((item) => {
        const queryMatch =
          !query ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase());

        const categoryMatch = !category || item.category === category;
        return queryMatch && categoryMatch;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses, query, category]);

  return (
    <>
      <PageHeader
        title="Transactions"
        actions={
          <>
            <Link to="/import" className="btn btn-outline btn-sm">
              Import
            </Link>
            <Link to="/add" className="btn btn-primary btn-sm">
              New
            </Link>
          </>
        }
      />

      <TransactionFilters
        query={query}
        onQuery={setQuery}
        category={category}
        onCategory={setCategory}
        categories={CATEGORY_OPTIONS}
      />

      <TransactionsTable
        expenses={filtered}
        onDelete={(id) => setExpenses((prev) => prev.filter((item) => item.id !== id))}
      />
    </>
  );
}

export default TransactionsPage;
