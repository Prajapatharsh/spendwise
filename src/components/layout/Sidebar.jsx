import { NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { INITIAL_USER } from "../../data/mockData";

function Sidebar() {
  const { user, setIsAuthenticated, setUser, setExpenses, setBudget } = useAppContext();
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>
          <span className="logo-mark">⚡</span>
          <span>SpendWise</span>
        </h2>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/">Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="/add">Add Expense</NavLink>
        </li>
        <li>
          <NavLink to="/expenses">All Expenses</NavLink>
        </li>
        <li>
          <NavLink to="/budget">Monthly Budget</NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        <NavLink className="user-info" to="/profile">
          <img src={user.imageUrl} alt="Profile" />
          <span>{user.username}</span>
        </NavLink>

        <button
          type="button"
          className="logout-btn"
          onClick={() => {
            setUser(INITIAL_USER);
            setExpenses([]);
            setBudget(0);
            setIsAuthenticated(false);
            navigate("/login");
          }}
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
