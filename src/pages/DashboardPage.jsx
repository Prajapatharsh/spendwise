import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import CategoryDonutChart from "../components/dashboard/CategoryDonutChart";
import RecentTransactionsTable from "../components/dashboard/RecentTransactionsTable";
import StatCards from "../components/dashboard/StatCards";
import { useAppContext } from "../context/AppContext";

function DashboardPage() {
  const { totalSpent, budget, remaining, exceeded, monthExpenses, categoryTotals } = useAppContext();

  return (
    <>
      <PageHeader
        title="Overview"
        actions={
          <Link className="btn btn-primary" to="/add">
            New Expense
          </Link>
        }
      />

      <StatCards totalSpent={totalSpent} budget={budget} remaining={remaining} exceeded={exceeded} />

      <div className="dashboard-grid dashboard-bottom-grid">
        <RecentTransactionsTable expenses={monthExpenses.slice(0, 5)} />
        <CategoryDonutChart data={categoryTotals} />
      </div>
    </>
  );
}

export default DashboardPage;
