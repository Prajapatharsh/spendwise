import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import { useAppContext } from "../context/AppContext";

function BudgetPage() {
  const { budget, setBudget } = useAppContext();
  const [value, setValue] = useState(String(budget));

  return (
    <>
      <PageHeader title="Budget Configuration" />

      <div className="form-layout narrow">
        <div className="modern-card">
          <p className="muted-paragraph">
            Configure your maximum monthly spending threshold. This helps monitor and regulate your expenses on the
            dashboard.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setBudget(Number(value));
            }}
          >
            <div className="form-group">
              <label>Monthly Allowance (INR)</label>
              <input
                className="form-control"
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                step="0.01"
                required
              />
            </div>

            <button className="btn btn-primary full-width" type="submit">
              Save Configuration
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default BudgetPage;
