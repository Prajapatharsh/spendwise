import { Link, useNavigate, useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import PageHeader from "../components/common/PageHeader";
import ExpenseForm from "../components/forms/ExpenseForm";
import { useAppContext } from "../context/AppContext";

function ExpenseFormPage({ mode }) {
  const { expenses, setExpenses } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams();

  const targetExpense = useMemo(() => expenses.find((item) => item.id === id), [expenses, id]);

  const [form, setForm] = useState(() => {
    if (mode === "edit" && targetExpense) {
      return {
        date: targetExpense.date,
        category: targetExpense.category,
        amount: String(targetExpense.amount),
        description: targetExpense.description
      };
    }

    return {
      date: new Date().toISOString().slice(0, 10),
      category: "Food",
      amount: "",
      description: ""
    };
  });

  if (mode === "edit" && !targetExpense) {
    return <div className="modern-card">Expense not found.</div>;
  }

  const isEdit = mode === "edit";

  return (
    <>
      <PageHeader
        title={isEdit ? "Edit Transaction" : "New Transaction"}
        actions={
          <Link to="/expenses" className="btn btn-outline btn-sm">
            Back to list
          </Link>
        }
      />

      <div className="form-layout">
        <div className="modern-card">
          <ExpenseForm
            value={form}
            onChange={(key, value) => setForm((prev) => ({ ...prev, [key]: value }))}
            submitLabel={isEdit ? "Save Changes" : "Save Transaction"}
            onSubmit={(e) => {
              e.preventDefault();

              const payload = {
                id: isEdit ? targetExpense.id : Date.now().toString(),
                date: form.date,
                category: form.category,
                amount: Number(form.amount),
                description: form.description
              };

              if (isEdit) {
                setExpenses((prev) => prev.map((item) => (item.id === payload.id ? payload : item)));
              } else {
                setExpenses((prev) => [payload, ...prev]);
              }

              navigate("/expenses");
            }}
          />

          {isEdit ? (
            <div className="danger-action">
              <button
                type="button"
                className="btn btn-danger-outline"
                onClick={() => {
                  setExpenses((prev) => prev.filter((item) => item.id !== targetExpense.id));
                  navigate("/expenses");
                }}
              >
                Delete this transaction
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}

export default ExpenseFormPage;
