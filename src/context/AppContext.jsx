import { createContext, useContext, useMemo, useState } from "react";
import { INITIAL_EXPENSES, INITIAL_USER } from "../data/mockData";

const AppContext = createContext(null);

function sameMonth(dateValue, year, month) {
  const d = new Date(dateValue);
  return d.getFullYear() === year && d.getMonth() === month;
}

export function AppProvider({ children }) {
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [budget, setBudget] = useState(0);
  const [user, setUser] = useState(INITIAL_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const now = new Date();
  const monthExpenses = useMemo(
    () =>
      expenses
        .filter((item) => sameMonth(item.date, now.getFullYear(), now.getMonth()))
        .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [expenses, now]
  );

  const totalSpent = useMemo(
    () => monthExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [monthExpenses]
  );

  const categoryTotals = useMemo(() => {
    const map = new Map();
    monthExpenses.forEach((item) => {
      map.set(item.category, (map.get(item.category) || 0) + Number(item.amount || 0));
    });

    return [...map.entries()]
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  }, [monthExpenses]);

  const value = {
    expenses,
    setExpenses,
    monthExpenses,
    budget,
    setBudget,
    totalSpent,
    remaining: Math.max(budget - totalSpent, 0),
    exceeded: totalSpent > budget,
    categoryTotals,
    user,
    setUser,
    isAuthenticated,
    setIsAuthenticated
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
