import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const ProtectedRoute = ({ children, role }) => {
  const { auth } = useContext(AuthContext);
  return (auth.loggedIn && auth.role === role) ? children : <>Access Denied</>;
};
export default ProtectedRoute;
