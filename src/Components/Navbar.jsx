import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "#111",
          color: "#fff",
          height: 70,
          zIndex: 1300,
          boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            minHeight: 70,
            px: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              cursor: "pointer",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1,
            }}
            onClick={() =>
              navigate(user?.role === "ADMIN" ? "/admin/dashboard" : "/available-rooms")
            }
          >
            Hotel Management
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {user ? (
              <>
                <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                  {user.fullName || user.username} ({user.role})
                </Typography>
                <Button
                  onClick={handleLogout}
                  sx={{
                    backgroundColor: "#444",
                    color: "#fff",
                    fontSize: 13,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#0f62fe",
                      color: "#fff",
                      transform: "scale(1.05)",
                    },
                    transition: "0.3s",
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => navigate("/login")}
                  sx={{
                    backgroundColor: "#444",
                    color: "#fff",
                    fontSize: 13,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#0f62fe",
                      color: "#fff",
                      transform: "scale(1.05)",
                    },
                    transition: "0.3s",
                  }}
                >
                  Login
                </Button>
                <Button
                  onClick={() => navigate("/register")}
                  sx={{
                    backgroundColor: "#444",
                    color: "#fff",
                    fontSize: 13,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#0f62fe",
                      color: "#fff",
                      transform: "scale(1.05)",
                    },
                    transition: "0.3s",
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ mt: "70px" }} />
    </>
  );
}
