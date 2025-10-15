// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ role, children }) => {
  const userStr = localStorage.getItem("user");
  const accessToken = localStorage.getItem("accessToken");
  
  // Debug üçün
  console.log("🔐 ProtectedRoute check:", {
    hasToken: !!accessToken,
    user: userStr ? JSON.parse(userStr) : null,
    requiredRole: role
  });

  // Token yoxdursa login-ə göndər
  if (!accessToken) {
    console.log("❌ No token found, redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // User məlumatı yoxdursa login-ə göndər
  if (!userStr) {
    console.log("❌ No user data found, redirecting to login");
    return <Navigate to="/login" replace />;
  }

  const user = JSON.parse(userStr);
  const userRole = user?.role;

  // User rol yoxdursa login-ə göndər
  if (!userRole) {
    console.log("❌ No user role found, redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // Əgər specific rol tələb olunursa və user-in rolu uyğun deyilsə
  if (role && userRole !== role) {
    console.log(`❌ Role mismatch: required ${role}, user has ${userRole}`);
    
    // ADMIN tələb olunur amma USER-dir → user dashboard-a göndər
    if (role === "ADMIN" && userRole === "USER") {
      return <Navigate to="/dashboard" replace />;
    }
    
    // USER tələb olunur amma ADMIN-dir → admin dashboard-a göndər
    if (role === "USER" && userRole === "ADMIN") {
      return <Navigate to="/admin/dashboard" replace />;
    }
    
    // Digər hallar üçün login-ə göndər
    return <Navigate to="/login" replace />;
  }

  console.log("✅ Access granted");
  return children;
};

export default ProtectedRoute;