// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import UserDashboard from "./pages/User/UserDashboard";
import Users from "./pages/Admin/Users";
import Hotels from "./pages/Admin/Hotels";
import Rooms from "./pages/Admin/Rooms";
import Reservations from "./pages/Admin/Reservations";
import AvailableRooms from "./pages/User/AvailableRooms";
import MyReservations from "./pages/User/MyReservations";
import ProtectedRoute from "./Components/ProtectedRoute";

// Layout component - Navbar və Sidebar göstərir/gizlədir
function Layout({ children }) {
  const location = useLocation();
  const publicRoutes = ["/login", "/register"];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  return (
    <>
      {!isPublicRoute && <Navbar />}
      <div style={{ display: "flex" }}>
        {!isPublicRoute && <Sidebar />}
        <div style={{ flex: 1, padding: isPublicRoute ? 0 : 24 }}>
          {children}
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Default route */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Public routes - Login və Register */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin səhifələri - ADMIN role tələb olunur */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="ADMIN">
                <Users />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/hotels"
            element={
              <ProtectedRoute role="ADMIN">
                <Hotels />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rooms"
            element={
              <ProtectedRoute role="ADMIN">
                <Rooms />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reservations"
            element={
              <ProtectedRoute role="ADMIN">
                <Reservations />
              </ProtectedRoute>
            }
          />

          {/* User səhifələri - USER role tələb olunur */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="USER">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/available-rooms"
            element={
              <ProtectedRoute role="USER">
                <AvailableRooms />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-reservations"
            element={
              <ProtectedRoute role="USER">
                <MyReservations />
              </ProtectedRoute>
            }
          />

          {/* 404 - Bilinməyən route */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}