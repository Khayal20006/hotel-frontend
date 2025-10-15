import { useState } from "react";
import { Container, TextField, Button, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/api/auth/register", {
        fullName,
        email,
        password,
      });

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/available-rooms");
    } catch (err) {
      console.error(err);
      alert("Qeydiyyat uğursuz oldu");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={2} textAlign="center">
          Qeydiyyat
        </Typography>
        <form onSubmit={handleRegister}>
          <TextField fullWidth label="Ad Soyad" margin="normal" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <TextField fullWidth label="Email" type="email" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField fullWidth label="Şifrə" type="password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Qeydiyyat</Button>
        </form>
      </Paper>
    </Container>
  );
}
