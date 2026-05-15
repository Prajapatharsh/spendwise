import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import AuthLayout from "./components/layout/AuthLayout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import ExpenseFormPage from "./pages/ExpenseFormPage";
import BudgetPage from "./pages/BudgetPage";
import ImportPage from "./pages/ImportPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<AppShell />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/expenses" element={<TransactionsPage />} />
        <Route path="/add" element={<ExpenseFormPage mode="create" />} />
        <Route path="/edit/:id" element={<ExpenseFormPage mode="edit" />} />
        <Route path="/budget" element={<BudgetPage />} />
        <Route path="/import" element={<ImportPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
