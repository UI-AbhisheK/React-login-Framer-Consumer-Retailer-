import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './LoginPage.css';

const RegisterPage = ({ onRegister }) => {
  const [role, setRole] = useState("farmer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!(email && password)) {
      alert("Please enter email and password");
      return;
    }
    onRegister(email.toLowerCase(), role, password);
    alert("Registration successful! Please log in.");
    navigate("/"); // redirect to login
  };

  return (
    <div className="login-bg">
      <div className="login-container-glass">
        <form className="login-form-modern" onSubmit={handleSubmit}>
          <h2>Create an Account</h2>
          <div className="input-wrapper">
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
            <span className="icon">&#9993;</span>
          </div>
          <div className="input-wrapper">
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
            <span className="icon">&#128274;</span>
          </div>
          <label>
            Role:
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="farmer">Farmer</option>
              <option value="distributor">Distributor</option>
              <option value="retailer">Retailer</option>
            </select>
          </label>
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
