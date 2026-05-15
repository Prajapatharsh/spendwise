import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFormCard from "../components/forms/AuthFormCard";
import { useAppContext } from "../context/AppContext";

function LoginPage() {
  const { setIsAuthenticated, setUser } = useAppContext();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <AuthFormCard title="Log in" subtitle="Access your personal financials.">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const safeUsername = username.trim();

          if (safeUsername) {
            setUser((prev) => ({
              ...prev,
              username: safeUsername,
              imageUrl:
                prev.imageUrl ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  safeUsername
                )}&background=0284c7&color=fff&rounded=true&bold=true&size=128`
            }));
          }

          setIsAuthenticated(true);
          navigate("/");
        }}
      >
        <div className="form-group">
          <label>Username</label>
          <input
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            className="form-control"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary full-width">
          Sign in to your account
        </button>
      </form>

      <div className="auth-footer-text">
        New to SpendWise? <Link to="/register">Create an account</Link>
      </div>
    </AuthFormCard>
  );
}

export default LoginPage;
