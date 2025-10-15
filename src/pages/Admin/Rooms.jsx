import React, { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, Paper, Typography, Box, TextField, CircularProgress,
  Dialog, DialogTitle, DialogContent, DialogActions
} from "@mui/material";
import { Delete, Edit, Add } from "@mui/icons-material";
import axios from "../../api/axiosInstance";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentRoom, setCurrentRoom] = useState({
    id: null,
    roomNumber: "",
    capacity: "",
    price: "",
    hotelId: "",
    isAvailable: true
  });

  const API_URL = "/rooms";

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}`);
      setRooms(res.data);
    } catch (err) {
      console.error(err);
      setError("Otaqları gətirmək mümkün olmadı.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bu otağı silmək istədiyinizə əminsiniz?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchRooms();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Otağı silmək mümkün olmadı!");
    }
  };

  const handleDialogOpen = (room = null) => {
    if (room) {
      setCurrentRoom(room);
    } else {
      setCurrentRoom({
        id: null,
        roomNumber: "",
        capacity: "",
        price: "",
        hotelId: "",
        isAvailable: true
      });
    }
    setDialogOpen(true);
  };

  const handleDialogClose = () => setDialogOpen(false);

  const handleSaveRoom = async () => {
    try {
      const payload = {
        roomNumber: parseInt(currentRoom.roomNumber),
        capacity: parseInt(currentRoom.capacity),
        price: parseFloat(currentRoom.price),
        hotelId: parseInt(currentRoom.hotelId),
        isAvailable: currentRoom.isAvailable
      };

      if (currentRoom.id) {
        await axios.put(`${API_URL}/${currentRoom.id}`, payload);
      } else {
        await axios.post(`${API_URL}`, payload);
      }

      fetchRooms();
      handleDialogClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Əməliyyat uğursuz oldu!");
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const filteredRooms = rooms.filter(r =>
    r.roomNumber?.toString().includes(search) ||
    r.hotelId?.toString().includes(search)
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
    <Box sx={{ p: 4, background: "#1e1e1e", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight="bold" sx={{ color: "#fff", mb: 4, textAlign: "center" }}>
        🛏 Otaqlar Paneli
      </Typography>

      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", maxWidth: 900, mx: "auto" }}>
        <TextField
          placeholder="Axtar... (Otaq nömrəsi / Hotel ID)"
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
          onClick={() => handleDialogOpen()}
          sx={{
            background: "#333",
            color: "#fff",
            fontWeight: "bold",
            "&:hover": { background: "#444", boxShadow: "0 0 6px #0ff33" },
          }}
        >
          Yeni Otaq
        </Button>
      </Box>

      <Paper elevation={3} sx={{ p: 2, borderRadius: 2, maxWidth: "1200px", mx: "auto", background: "#2b2b2b" }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#333" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Otaq No</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Tutum</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Qiymət</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Hotel ID</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#fff" }}>Əməliyyatlar</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRooms.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4, color: "#fff" }}>
                  Heç bir otaq tapılmadı.
                </TableCell>
              </TableRow>
            ) : (
              filteredRooms.map(r => (
                <TableRow key={r.id} sx={{
                  transition: "0.3s",
                  "&:hover": {
                    background: "#3a3a3a",
                    "& td": { color: "#fff", fontWeight: "bold" }
                  }
                }}>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.roomNumber || "N/A"}</TableCell>
                  <TableCell>{r.capacity || "N/A"}</TableCell>
                  <TableCell>{r.price || "N/A"}</TableCell>
                  <TableCell>{r.hotelId || "N/A"}</TableCell>
                  <TableCell>
                    <Button
                      startIcon={<Edit />}
                      onClick={() => handleDialogOpen(r)}
                      sx={{ textTransform: "none", mr: 1, background: "#444", color: "#fff", "&:hover": { background: "#555", boxShadow: "0 0 6px #0ff33" } }}
                    >
                      Yenilə
                    </Button>
                    <Button
                      startIcon={<Delete />}
                      onClick={() => handleDelete(r.id)}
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

      {/* Dialog */}
      <Dialog open={dialogOpen} onClose={handleDialogClose}>
        <DialogTitle>{currentRoom.id ? "Otağı Yenilə" : "Yeni Otaq"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField
            label="Otaq Nömrəsi"
            type="number"
            value={currentRoom.roomNumber}
            onChange={e => setCurrentRoom({ ...currentRoom, roomNumber: e.target.value })}
          />
          <TextField
            label="Tutum"
            type="number"
            value={currentRoom.capacity}
            onChange={e => setCurrentRoom({ ...currentRoom, capacity: e.target.value })}
          />
          <TextField
            label="Qiymət"
            type="number"
            value={currentRoom.price}
            onChange={e => setCurrentRoom({ ...currentRoom, price: e.target.value })}
          />
          <TextField
            label="Hotel ID"
            type="number"
            value={currentRoom.hotelId}
            onChange={e => setCurrentRoom({ ...currentRoom, hotelId: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Ləğv et</Button>
          <Button variant="contained" onClick={handleSaveRoom}>
            {currentRoom.id ? "Yenilə" : "Yarat"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
