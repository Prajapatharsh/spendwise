import { CATEGORY_OPTIONS } from "../../data/mockData";

function ExpenseForm({ value, onChange, onSubmit, submitLabel }) {
  return (
    <form onSubmit={onSubmit}>
      <div className="row-grid">
        <div className="form-group no-margin">
          <label>Date</label>
          <input
            type="date"
            className="form-control"
            value={value.date}
            onChange={(e) => onChange("date", e.target.value)}
            required
          />
        </div>

        <div className="form-group no-margin">
          <label>Category</label>
          <select
            className="form-select"
            value={value.category}
            onChange={(e) => onChange("category", e.target.value)}
            required
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Amount (INR)</label>
        <input
          type="number"
          className="form-control"
          step="0.01"
          value={value.amount}
          onChange={(e) => onChange("amount", e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <input
          type="text"
          className="form-control"
          value={value.description}
          onChange={(e) => onChange("description", e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary full-width">
        {submitLabel}
      </button>
    </form>
  );
}

export default ExpenseForm;
