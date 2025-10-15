// src/pages/Login.jsx
import { useState } from "react";
import { Container, TextField, Button, Paper, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { data } = await axiosInstance.post("/api/auth/login", {
        email,
        password,
      });

      console.log("✅ Login response:", data); // Debug üçün

      // ⚠️ DÜZGÜN: accessToken və refreshToken saxla
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      console.log("✅ Token saved:", localStorage.getItem("accessToken"));

      // Roluna görə yönləndirmə
      if (data.user.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/available-rooms");
      }
    } catch (err) {
      console.error("❌ Login error:", err.response?.data || err);
      alert(err.response?.data?.message || "Login uğursuz oldu: Email və ya şifrə səhvdir");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={2} textAlign="center">
          Daxil ol
        </Typography>
        <form onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            fullWidth
            label="Şifrə"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
            <Button 
              type="submit" 
              variant="contained" 
              fullWidth
              disabled={loading}
            >
              {loading ? "Gözləyin..." : "Giriş"}
            </Button>
          </Box>
        </form>
        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography
            variant="body2"
            sx={{ cursor: "pointer", color: "primary.main" }}
            onClick={() => navigate("/register")}
          >
            Hesabınız yoxdur? Qeydiyyatdan keçin
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}