import { AuthContext } from "@/context/Auth/AuthProvider";
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";

export const PrivateRoute = ({ element }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  return user ? element : <Navigate to="/auth" />;
};