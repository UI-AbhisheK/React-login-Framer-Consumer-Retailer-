import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const FarmerDashboard = () => {
  const { auth } = useContext(AuthContext);
  return (
    <div>
      <h2>Welcome, Farmer!</h2>
      <p>Logged in as: {auth.email}</p>
    </div>
  );
};

export default FarmerDashboard;
