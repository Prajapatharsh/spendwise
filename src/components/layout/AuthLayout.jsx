import { Navigate, Outlet } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

function AuthLayout() {
  const { isAuthenticated } = useAppContext();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="app-container">
      <main className="main-content full-width">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
