import { Drawer, List, ListItemButton, ListItemText, Typography, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { text: "Dashboard", path: "/admin/dashboard" },
    { text: "Users", path: "/admin/users" },
    { text: "Hotels", path: "/admin/hotels" },
    { text: "Rooms", path: "/admin/rooms" },
    { text: "Reservations", path: "/admin/reservations" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 220,
        [`& .MuiDrawer-paper`]: {
          width: 220,
          backgroundColor: "#111",
          color: "#fff",
          borderRight: "1px solid #222",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          pt: 2,
        },
      }}
    >
      <Box sx={{ mb: 3, px: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: 1,
            color: "#0f62fe",
            textAlign: "center",
          }}
        >
          Admin Panel
        </Typography>
      </Box>

      <List>
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.text}
              onClick={() => navigate(item.path)}
              sx={{
                mb: 1,
                borderRadius: 1,
                backgroundColor: isActive ? "#0f62fe" : "transparent",
                color: isActive ? "#fff" : "#ccc",
                "&:hover": {
                  backgroundColor: "#0f62fe",
                  color: "#fff",
                  transform: "scale(1.02)",
                },
                transition: "0.3s",
              }}
            >
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 14,
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
}
