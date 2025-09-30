import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import FarmerDashboard from "./components/FarmerDashboard";
import DistributorDashboard from "./components/DistributorDashboard";
import RetailerDashboard from "./components/RetailerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import UsersList from "./components/UsersList"; // Import UsersList to display registrations
import React, { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : {};
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleRegister = (email, role, password) => {
    if (users[email]) {
      alert("Email already registered.");
      return;
    }
    setUsers(prev => ({
      ...prev,
      [email]: { role, password }
    }));
  };

  const handleDeleteUser = (email) => {
    setUsers(prev => {
      const newUsers = { ...prev };
      delete newUsers[email];
      return newUsers;
    });
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage users={users} />} />
          <Route path="/register" element={<RegisterPage onRegister={handleRegister} />} />
          <Route path="/users" element={<UsersList users={users} onDeleteUser={handleDeleteUser} />} />
          <Route path="/farmer-dashboard" element={
            <ProtectedRoute role="farmer"><FarmerDashboard /></ProtectedRoute>
          } />
          <Route path="/distributor-dashboard" element={
            <ProtectedRoute role="distributor"><DistributorDashboard /></ProtectedRoute>
          } />
          <Route path="/retailer-dashboard" element={
            <ProtectedRoute role="retailer"><RetailerDashboard /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
