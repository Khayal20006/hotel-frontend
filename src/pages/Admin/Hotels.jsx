import React, { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, Paper, Typography, Box, TextField, CircularProgress
} from "@mui/material";
import { Delete, Edit, Add } from "@mui/icons-material";
import axiosInstance from "../../api/axiosInstance";

const axios = axiosInstance;

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const API_URL = "http://localhost:8080/hotel";

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/getAllHotels`);
      setHotels(res.data);
    } catch (err) {
      setError("Hotelləri gətirmək mümkün olmadı.");
    } finally {
      setLoading(false);
    }
  };

  const deleteHotel = async (id) => {
    if (!window.confirm("Bu hoteli silmək istədiyinizə əminsiniz?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/admin/deleteHotelById/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchHotels();
    } catch (err) {
      alert("Hoteli silmək mümkün olmadı!");
    }
  };

  const handleCreateOrUpdate = async (hotelDto, id = null) => {
    const token = localStorage.getItem("token");
    try {
      if (id) {
        await axios.put(`${API_URL}/admin/updateHotel/${id}`, hotelDto, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API_URL}/admin/createHotel`, hotelDto, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      fetchHotels();
    } catch {
      alert("Əməliyyat uğursuz oldu!");
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const filteredHotels = hotels.filter(h =>
    h.name?.toLowerCase().includes(search.toLowerCase()) ||
    h.address?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress color="secondary" />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" align="center" sx={{ mt: 4 }}>
        {error}
      </Typography>
    );

  return (
    <Box sx={{ p: 4, background: "#1b1b1b", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight="bold" sx={{ color: "#fff", mb: 4, textAlign: "center" }}>
        🏨 Hotellər Paneli
      </Typography>

      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", maxWidth: 900, mx: "auto" }}>
        <TextField
          placeholder="Axtar... (Ad / Ünvan)"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            input: { color: "#fff", fontWeight: "bold" },
            width: "500px",
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#555" },
              "&:hover fieldset": { borderColor: "#777" },
              "&.Mui-focused fieldset": { borderColor: "#999" },
            },
          }}
        />
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => {
            const name = prompt("Hotel adı daxil edin:");
            const stars = prompt("Ulduz sayı (1-5):");
            const address = prompt("Ünvan daxil edin:");
            if (name && address) {
              handleCreateOrUpdate({ name, stars: parseInt(stars), address });
            }
          }}
          sx={{
            background: "#333",
            color: "#fff",
            fontWeight: "bold",
            "&:hover": { background: "#444", boxShadow: "0 0 8px #0ff" },
          }}
        >
          Yeni Hotel
        </Button>
      </Box>

      <Paper elevation={3} sx={{ p: 2, borderRadius: 2, maxWidth: "1200px", mx: "auto", background: "#2a2a2a" }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#333" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Ad</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Ulduz</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Ünvan</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold", color: "#fff" }}>Əməliyyatlar</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredHotels.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4, color: "#fff" }}>
                  Heç bir hotel tapılmadı.
                </TableCell>
              </TableRow>
            ) : (
              filteredHotels.map(h => (
                <TableRow key={h.id} sx={{
                  transition: "0.3s",
                  "&:hover": {
                    background: "linear-gradient(90deg, #0ff3, #ff3c6b33, #3c6bff33)",
                    "& td": { color: "#fff", fontWeight: "bold" }
                  }
                }}>
                  <TableCell>{h.id}</TableCell>
                  <TableCell>{h.name || "N/A"}</TableCell>
                  <TableCell>{h.stars || "N/A"}</TableCell>
                  <TableCell>{h.address || "N/A"}</TableCell>
                  <TableCell align="right">
                    <Button
                      startIcon={<Edit />}
                      onClick={() => {
                        const name = prompt("Hotel adı daxil edin:", h.name);
                        const stars = prompt("Ulduz sayı (1-5):", h.stars);
                        const address = prompt("Ünvan daxil edin:", h.address);
                        if (name && address) {
                          handleCreateOrUpdate({ name, stars: parseInt(stars), address }, h.id);
                        }
                      }}
                      sx={{ textTransform: "none", mr: 1, background: "#444", color: "#fff", "&:hover": { background: "#555", boxShadow: "0 0 6px #0ff" } }}
                    >
                      Yenilə
                    </Button>
                    <Button
                      startIcon={<Delete />}
                      onClick={() => deleteHotel(h.id)}
                      sx={{ textTransform: "none", background: "#444", color: "#fff", "&:hover": { background: "#555", boxShadow: "0 0 6px red" } }}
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
    </Box>
  );
}
