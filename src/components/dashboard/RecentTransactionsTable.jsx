import { Link } from "react-router-dom";
import { formatCurrency, shortDate } from "../../utils/format";

function RecentTransactionsTable({ expenses }) {
  return (
    <div className="modern-card">
      <div className="section-head">
        <h2>Recent Transactions</h2>
        <Link className="btn btn-outline btn-sm" to="/expenses">
          View all
        </Link>
      </div>

      <div className="table-responsive">
        {expenses.length ? (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((item) => (
                <tr key={item.id}>
                  <td>{shortDate(item.date)}</td>
                  <td>
                    <span className="badge">{item.category}</span>
                  </td>
                  <td>{item.description}</td>
                  <td className="text-right amount-cell">{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">No transactions this month.</div>
        )}
      </div>
    </div>
  );
}

export default RecentTransactionsTable;
