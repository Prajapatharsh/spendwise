import { formatCurrency } from "../../utils/format";

function StatCards({ totalSpent, budget, remaining, exceeded }) {
  const utilization = budget > 0 ? Math.min(100, Math.round((totalSpent / budget) * 100)) : 0;

  return (
    <div className="dashboard-grid dashboard-top-cards">
      <div className="stat-card">
        <h3>Total Spent</h3>
        <div className="amount">{formatCurrency(totalSpent)}</div>
        <p>This Month</p>
      </div>

      <div className="stat-card">
        <h3>Remaining Budget</h3>
        <div className={`amount ${exceeded ? "danger" : "success"}`}>{formatCurrency(remaining)}</div>
        <p>of {formatCurrency(budget)} total</p>
      </div>

      <div className="stat-card">
        <h3>Budget Utilization</h3>
        <div className="amount">{utilization}%</div>
        <div className="progress">
          <span
            className="progress-fill"
            style={{
              width: `${utilization}%`,
              background: exceeded ? "var(--danger)" : "var(--success)"
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default StatCards;
