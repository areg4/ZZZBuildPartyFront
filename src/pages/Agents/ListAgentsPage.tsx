import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";

interface Agent {
  id: string;
  name: string;
  rol: string;
  element: string;
  rank: string;
  tier: number;
  pasive_conditions: string[];
  faction: string;
}

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const AGENT_ENDPOINT = import.meta.env.VITE_AGENT_ROUTE;
        const res = await axios.get(
          `${API_URL}`+`${AGENT_ENDPOINT}`
        );
        setAgents(res.data);
      } catch (error) {
        console.error("Error al obtener agentes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAgents();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#0d0d0d",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
        }}
      >
        Cargando agentes...
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#0d0d0d",
        color: "white",
        py: 6,
        px: 2,
      }}
    >
      <Button variant="outlined" onClick={() => navigate('/')} sx={{ position: "absolute", top: 16, left: 16 }}>
        Volver
      </Button>
      <Typography
        variant="h4"
        sx={{ textAlign: "center", mb: 5, color: "#b395ff", fontWeight: "bold" }}
      >
        Agentes
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {agents.map((agent) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={agent.id}>
            <Card
              sx={{
                backgroundColor: "#1a1a1a",
                border: "1px solid #2d2d2d",
                color: "white",
                boxShadow: 4,
                borderRadius: 3,
              }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{ mb: 1, color: "#c7a9ff", fontWeight: "600" }}
                >
                  {agent.name}
                </Typography>

                <Typography variant="body2" sx={{ color: "#8f8f8f" }}>
                  Rol: <span style={{ color: "white" }}>{agent.rol}</span>
                </Typography>
                <Typography variant="body2" sx={{ color: "#8f8f8f" }}>
                  Elemento: <span style={{ color: "white" }}>{agent.element}</span>
                </Typography>
                <Typography variant="body2" sx={{ color: "#8f8f8f" }}>
                  Rango: <span style={{ color: "white" }}>{agent.rank}</span>
                </Typography>
                <Typography variant="body2" sx={{ color: "#8f8f8f" }}>
                  Tier: <span style={{ color: "white" }}>{agent.tier}</span>
                </Typography>

                <Typography variant="body2" sx={{ color: "#8f8f8f" }}>
                  Condiciones:{" "}
                  <span style={{ color: "white" }}>
                    {agent.pasive_conditions.join(", ")}
                  </span>
                </Typography>

                <Typography variant="body2" sx={{ color: "#8f8f8f" }}>
                  Facción: <span style={{ color: "white" }}>{agent.faction}</span>
                </Typography>

                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                        bgcolor: "#6d4aff",
                        "&:hover": { bgcolor: "#5e3bef" },
                    }}
                    onClick={() => navigate(`/agents/${agent.name}/edit`)}
                    >
                    Actualizar
                  </Button>

                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      bgcolor: "#d32f2f",
                      "&:hover": { bgcolor: "#b71c1c" },
                    }}
                    onClick={() => console.log("Eliminar", agent.name)}
                  >
                    Eliminar
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}