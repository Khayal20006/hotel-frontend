import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "@fontsource/roboto"; // Defaults to weight 400

import "@fontsource/roboto"; // Material UI üçün Roboto fontu
import CssBaseline from "@mui/material/CssBaseline";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CssBaseline /> {/* Material UI-nin əsas stil reseti */}
    <App />
  </React.StrictMode>
);
