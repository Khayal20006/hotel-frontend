import React, { useState, useEffect } from "react";
import {
  Box, Typography, Paper, Table, TableHead, TableBody, TableRow, TableCell,
  Button, CircularProgress, TextField, MenuItem, Select, FormControl, InputLabel,
  Dialog, DialogTitle, DialogContent, DialogActions
} from "@mui/material";
import { Add } from "@mui/icons-material";
import reservationApi from "../../api/reservationApi";

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterUser, setFilterUser] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [statusReservationId, setStatusReservationId] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteReservationId, setDeleteReservationId] = useState(null);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const data = await reservationApi.getAll();
      setReservations(data);
    } catch (err) {
      console.error(err);
      setError("Rezervasiyaları gətirmək mümkün olmadı");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const filteredReservations = reservations.filter(r => {
    return (!filterUser || r.userId.toString() === filterUser)
      && (!filterStatus || r.status === filterStatus);
  });

  if (loading) return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
      <CircularProgress color="primary" />
    </Box>
  );

  if (error) return (
    <Typography color="error" align="center" sx={{ mt: 4 }}>
      {error}
    </Typography>
  );

  return (
    <Box sx={{ p: 4, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 4, textAlign: "center", color: "#1976d2" }}>
        📋 Rezervasiyalar Paneli
      </Typography>

      {/* Filters */}
      <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
          <TextField
            label="User ID ilə axtar"
            value={filterUser}
            onChange={(e) => setFilterUser(e.target.value)}
            sx={{ width: 150 }}
          />
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              label="Status"
            >
              <MenuItem value="">Bütün statuslar</MenuItem>
              <MenuItem value="PENDING">Gözləyir</MenuItem>
              <MenuItem value="CONFIRMED">Təsdiqlənib</MenuItem>
              <MenuItem value="CANCELLED">Ləğv edilib</MenuItem>
            </Select>
          </FormControl>
          <Button variant="contained" color="primary" onClick={fetchReservations}>
            Yenilə
          </Button>
          <Button
            variant="outlined"
            color="success"
            startIcon={<Add />}
            onClick={() => {
              const roomId = prompt("Room ID:");
              const checkInDate = prompt("Check-in (YYYY-MM-DD):");
              const checkOutDate = prompt("Check-out  (YYYY-MM-DD):");
              if (roomId && checkInDate && checkOutDate) {
                reservationApi.create({
                  roomId: Number(roomId),
                  checkInDate,
                  checkOutDate
                }).then(() => fetchReservations());
              }
            }}
          >
            Yeni Rezervasiya
          </Button>
        </Box>
      </Paper>

      {/* Reservations Table */}
      <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>ID</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>User ID</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Room ID</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Check-in</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Check-out</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Status</TableCell>
              <TableCell align="right" sx={{ color: "#fff", fontWeight: "bold" }}>Əməliyyatlar</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredReservations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  Heç bir rezervasiya tapılmadı
                </TableCell>
              </TableRow>
            ) : (
              filteredReservations.map(r => (
                <TableRow key={r.id} hover>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.userId}</TableCell>
                  <TableCell>{r.roomId}</TableCell>
                  <TableCell>{r.checkInDate}</TableCell>
                  <TableCell>{r.checkOutDate}</TableCell>
                  <TableCell>{r.status}</TableCell>
                  <TableCell align="right">
                    {/* Update Status Button */}
                    <Button
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ mr: 1 }}
                      onClick={() => {
                        setStatusReservationId(r.id);
                        setSelectedStatus(r.status);
                        setStatusDialogOpen(true);
                      }}
                    >
                      Yenilə
                    </Button>

                    {/* Delete Button */}
                    <Button
                      size="small"
                      color="error"
                      variant="outlined"
                      onClick={() => {
                        setDeleteReservationId(r.id);
                        setDeleteDialogOpen(true);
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

      {/* Status Dialog */}
      <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)}>
        <DialogTitle>Statusu dəyiş</DialogTitle>
        <DialogContent sx={{ mt: 1 }}>
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              label="Status"
            >
              <MenuItem value="PENDING">Gözləyir</MenuItem>
              <MenuItem value="CONFIRMED">Təsdiqlənib</MenuItem>
              <MenuItem value="CANCELLED">Ləğv edilib</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStatusDialogOpen(false)}>Ləğv et</Button>
          <Button
            variant="contained"
            onClick={async () => {
              try {
                await reservationApi.updateStatus(statusReservationId, selectedStatus);
                fetchReservations();
                setStatusDialogOpen(false);
                alert("Status uğurla dəyişdirildi!");
              } catch (err) {
                console.error(err);
                alert("Status dəyişdirilərkən xəta baş verdi!");
              }
            }}
          >
            Təsdiqlə
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Rezervasiyanı silmək</DialogTitle>
        <DialogContent>
          <Typography>Bu rezervasiyanı silmək istədiyinizə əminsiniz?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Ləğv et</Button>
          <Button
            color="error"
            variant="contained"
            onClick={async () => {
              try {
                await reservationApi.delete(deleteReservationId);
                fetchReservations();
                setDeleteDialogOpen(false);
                alert("Rezervasiya uğurla silindi!");
              } catch (err) {
                console.error(err);
                alert("Rezervasiya silinərkən xəta baş verdi!");
              }
            }}
          >
            Sil
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
