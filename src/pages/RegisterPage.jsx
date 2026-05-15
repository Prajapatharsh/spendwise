import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFormCard from "../components/forms/AuthFormCard";
import { useAppContext } from "../context/AppContext";

function RegisterPage() {
  const { setIsAuthenticated, setUser, setExpenses, setBudget } = useAppContext();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    setUsername("");
    setPassword("");
    setConfirmPassword("");
  }, []);

  return (
    <AuthFormCard title="Registration" subtitle="Set up an account to begin tracking.">
      <form
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();

          const safeUsername = username.trim();
          if (!safeUsername || password !== confirmPassword) {
            return;
          }

          setUser({
            username: safeUsername,
            email: "",
            firstName: "",
            lastName: "",
            joined: new Date().toISOString().slice(0, 10),
            imageUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(
              safeUsername
            )}&background=0284c7&color=fff&rounded=true&bold=true&size=128`
          });

          setExpenses([]);
          setBudget(0);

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
            autoComplete="off"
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
            autoComplete="new-password"
            required
          />
        </div>

        <div className="form-group">
          <label>Password confirmation</label>
          <input
            className="form-control"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary full-width">
          Complete setup
        </button>
      </form>

      <div className="auth-footer-text">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </AuthFormCard>
  );
}

export default RegisterPage;
