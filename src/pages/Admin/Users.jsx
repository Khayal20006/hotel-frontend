// src/pages/Admin/Users.jsx
import React, { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, Paper, Typography, Box, TextField, CircularProgress
} from "@mui/material";
import { Delete, Edit, Add } from "@mui/icons-material";
import axiosInstance from "../../api/axiosInstance";

const axios = axiosInstance;

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const API_URL = "http://localhost:8080/hotel/users";

  // FETCH ALL USERS
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      setError("İstifadəçiləri gətirmək mümkün olmadı.");
    } finally {
      setLoading(false);
    }
  };

  // DELETE USER
  const deleteUser = async (id) => {
    if (!window.confirm("Bu istifadəçini silmək istədiyinizə əminsiniz?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // CREATE / UPDATE USER
  const handleCreateOrUpdate = async (userDto, id = null) => {
    const token = localStorage.getItem("token");
    try {
      if (id) {
        // UPDATE
        await axios.put(`${API_URL}/${id}`, userDto, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("User yeniləndi!");
      } else {
        // CREATE
        await axios.post(API_URL, userDto, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Yeni istifadəçi yaradıldı!");
      }
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Əməliyyat uğursuz oldu!");
    }
  };

  // GET USER BY ID
  const getUserById = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(`User məlumatı: \nAd: ${res.data.fullName}\nEmail: ${res.data.email}\nRole: ${res.data.role}`);
    } catch (err) {
      console.error(err);
      alert("User məlumatını gətirmək mümkün olmadı!");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u =>
    u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress color="primary" />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" align="center" sx={{ mt: 4 }}>
        {error}
      </Typography>
    );

  return (
    <Box sx={{ p: 4, background: "#1e1e2f", minHeight: "100vh" }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        sx={{ color: "#0ff", mb: 4, textAlign: "center", textShadow: "0 0 15px #0ff, 0 0 30px #f0f" }}
      >
        🌌 İstifadəçilər Paneli
      </Typography>

      {/* Search & Create */}
      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", maxWidth: 800, mx: "auto" }}>
        <TextField
          placeholder="Axtar..."
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            input: { color: "#0ff", fontWeight: "bold" },
            width: "400px",
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#0ff" },
              "&:hover fieldset": { borderColor: "#f0f" },
              "&.Mui-focused fieldset": { borderColor: "#ff0" },
            },
          }}
        />
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => {
            const fullName = prompt("Ad daxil edin:");
            const email = prompt("Email daxil edin:");
            const password = prompt("Password daxil edin (min 6 simvol):");
            if (fullName && email && password) {
              handleCreateOrUpdate({ fullName, email, password });
            }
          }}
          sx={{
            background: "linear-gradient(90deg, #0ff, #f0f, #ff0)",
            color: "#000",
            fontWeight: "bold",
            "&:hover": {
              boxShadow: "0 0 25px #0ff, 0 0 50px #f0f",
            },
          }}
        >
          Yeni İstifadəçi
        </Button>
      </Box>

      <Paper
        elevation={4}
        sx={{
          p: 2,
          borderRadius: 3,
          maxWidth: "1200px",
          mx: "auto",
          background: "#2a2a3c",
        }}
      >
        <Table sx={{ borderRadius: 2, overflow: "hidden" }}>
          <TableHead sx={{ backgroundColor: "#0ff" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", color: "#000" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Ad</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Email</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Role</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold", color: "#000" }}>Əməliyyatlar</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4, color: "#0ff" }}>
                  Heç bir istifadəçi tapılmadı.
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map(u => (
                <TableRow
                  key={u.id}
                  sx={{
                    transition: "0.3s",
                    "&:hover": {
                      background: "linear-gradient(90deg, #00fff7, #ff00ff, #ffea00)",
                      backgroundSize: "400% 400%",
                      animation: "neonGlow 4s ease infinite",
                      "& td": {
                        color: "#fff",
                        textShadow: "0 0 8px #0ff, 0 0 12px #ff0",
                      },
                    },
                  }}
                >
                  <TableCell>{u.id}</TableCell>
                  <TableCell onClick={() => getUserById(u.id)}>{u.fullName || "N/A"}</TableCell>
                  <TableCell>{u.email || "N/A"}</TableCell>
                  <TableCell>{u.role || "N/A"}</TableCell>
                  <TableCell align="right">
                    <Button
                      color="primary"
                      startIcon={<Edit />}
                      onClick={() => {
                        const fullName = prompt("Ad daxil edin:", u.fullName);
                        const email = prompt("Email daxil edin:", u.email);
                        const password = prompt("Password daxil edin (min 6 simvol, boş buraxa bilərsiniz):");

                        const userDto = { fullName, email };
                        if (password) userDto.password = password;

                        handleCreateOrUpdate(userDto, u.id);
                      }}
                      sx={{
                        textTransform: "none",
                        mr: 1,
                        transition: "0.3s",
                        "&:hover": {
                          transform: "scale(1.1)",
                          boxShadow: "0 0 25px #0ff, 0 0 50px #f0f",
                        },
                      }}
                    >
                      Yenilə
                    </Button>
                    <Button
                      color="error"
                      startIcon={<Delete />}
                      onClick={() => deleteUser(u.id)}
                      sx={{
                        textTransform: "none",
                        transition: "0.3s",
                        "&:hover": {
                          transform: "scale(1.1)",
                          boxShadow: "0 0 25px red, 0 0 50px orange",
                        },
                      }}
                    >
                      Sil
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>

      <style>
        {`
          @keyframes neonGlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </Box>
  );
}
