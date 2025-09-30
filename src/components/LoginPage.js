import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { useNavigate, Link } from "react-router-dom";
import './LoginPage.css';

const LoginPage = ({ users }) => {
  const [role, setRole] = useState("farmer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    const user = users[email.toLowerCase()];
    if (!user) {
      setError("Email is not registered.");
      return;
    }
    if (user.role !== role) {
      setError(`This email is registered as '${user.role}'. Please select the correct role.`);
      return;
    }
    if (user.password !== password) {
      setError("Incorrect password.");
      return;
    }

    login({ role, email });

    if (rememberMe) {
      localStorage.setItem("rememberedEmail", email);
      localStorage.setItem("rememberedRole", role);
    } else {
      localStorage.removeItem("rememberedEmail");
      localStorage.removeItem("rememberedRole");
    }

    navigate(`/${role}-dashboard`);
  };

  React.useEffect(() => {
    const rememberedEmail = localStorage.getItem("rememberedEmail") || "";
    const rememberedRole = localStorage.getItem("rememberedRole") || "farmer";
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRole(rememberedRole);
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="login-bg">
      <div className="login-container-glass">
        <form className="login-form-modern" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <div className="input-wrapper">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <span className="icon">&#9993;</span>
          </div>

          <div className="input-wrapper">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <span className="icon">&#128274;</span>
          </div>

          <div className="extras-row">
            <label>
              <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} />
              Remember me
            </label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <label>
            Role:
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="farmer">Farmer</option>
              <option value="distributor">Distributor</option>
              <option value="retailer">Retailer</option>
            </select>
          </label>

          {error && <div style={{ color: "red", marginTop: "12px" }}>{error}</div>}

          <button type="submit">Login</button>

          <div className="register-row">
            Don't have an account? <Link to="/register">Register</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
