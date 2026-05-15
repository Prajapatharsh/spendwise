import { Link } from "react-router-dom";
import { formatCurrency, shortDate } from "../../utils/format";

function TransactionsTable({ expenses, onDelete }) {
  return (
    <div className="modern-card no-padding">
      <div className="table-responsive">
        {expenses.length ? (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{shortDate(expense.date)}</td>
                  <td>
                    <span className="badge">{expense.category}</span>
                  </td>
                  <td>{expense.description}</td>
                  <td className="amount-cell">{formatCurrency(expense.amount)}</td>
                  <td className="text-right">
                    <div className="row-actions">
                      <Link className="btn btn-outline btn-sm" to={`/edit/${expense.id}`}>
                        Edit
                      </Link>
                      <button className="btn btn-danger-outline btn-sm" onClick={() => onDelete(expense.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty big">No results found</div>
        )}
      </div>
    </div>
  );
}

export default TransactionsTable;
