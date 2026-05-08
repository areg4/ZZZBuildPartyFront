import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AddAgent from "./pages/Agents/AddAgentPage.tsx";
import AgentsPage from "./pages/Agents/ListAgentsPage.tsx";
import EditAgentPage from "./pages/Agents/EditAgentPage.tsx";
import BuildTeam from "./pages/Teams/BuildTeam.tsx";
import TeamResults from "./pages/Teams/TeamsResults.tsx";
import Home from "./pages/Home.tsx";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// 🎨 Tema negro / naranja / blanco
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#ff6a00",
    },
    background: {
      default: "#0d0d0d",
      paper: "#1a1a1a",
    },
    text: {
      primary: "#ffffff",
      secondary: "#ff6a00",
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/AddAgent" element={<AddAgent />} />
          <Route path="/Agents" element={<AgentsPage />} />
          <Route path="/agents/:name/edit" element={<EditAgentPage />} />
          <Route path="/BuildTeam" element={<BuildTeam />} />
          <Route path="/team-results" element={<TeamResults />} />
          {/* Si quieres usar App como layout puedo moverlo */}
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);