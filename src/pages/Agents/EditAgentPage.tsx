import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Stack,
  Chip,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

interface Agent {
  name: string;
  rol: string;
  element: string;
  rank: string;
  tier: number;
  pasive_conditions: string[];
  faction: string;
}

export default function EditAgentPage() {
  const { name } = useParams();
  const navigate = useNavigate();

  const [agent, setAgent] = useState<Agent | null>(null);
  const [original, setOriginal] = useState<Agent | null>(null);

  const [newPassive, setNewPassive] = useState("");
  const API_URL = import.meta.env.VITE_API_URL;
  const AGENT_ENDPOINT = import.meta.env.VITE_AGENT_ROUTE;

  // Obtener datos actuales
  useEffect(() => {
    
    const fetchAgent = async () => {
      const res = await axios.get(
        `${API_URL}${AGENT_ENDPOINT}/${name}`
      );
      setAgent(res.data);
      setOriginal(res.data); // Para comparar después
    };
    fetchAgent();
  }, [name]);

  if (!agent) {
    return (
      <Box
        sx={{
          bgcolor: "#0d0d0d",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        Cargando agente...
      </Box>
    );
  }

  // Detectar cambios
  const getChanges = () => {
    if (!original || !agent) return {};

    const changes: any = {};

    for (const key of Object.keys(agent) as (keyof Agent)[]) {
      if (JSON.stringify(agent[key]) !== JSON.stringify(original[key])) {
        changes[key] = agent[key];
      }
    }

    return changes;
  };

  const handleSubmit = async () => {
    const changes = getChanges();
    if (Object.keys(changes).length === 0) {
      alert("No hay cambios por actualizar");
      return;
    }

    await axios.patch(
      `${API_URL}${AGENT_ENDPOINT}`+ `/${name}`,
      changes
    );

    navigate("/agents");
  };

  return (
    <Box
      sx={{
        bgcolor: "#0d0d0d",
        color: "white",
        display: "flex",
        justifyContent: "center",
        py: 8,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 600,
          bgcolor: "#1a1a1a",
          p: 4,
          borderRadius: 3,
          boxShadow: 4,
          border: "1px solid #2d2d2d",
        }}
      >
        <Typography
          variant="h5"
          sx={{ textAlign: "center", mb: 3, color: "#c7a9ff" }}
        >
          Editar Agente
        </Typography>

        {/* Campos */}
        <Stack spacing={2}>
          <TextField
            label="Nombre"
            value={agent.name}
            onChange={(e) => setAgent({ ...agent, name: e.target.value })}
            fullWidth
            InputLabelProps={{ style: { color: "#c7a9ff" } }}
            sx={{
              input: { color: "white" },
              "& .MuiOutlinedInput-root fieldset": { borderColor: "#6d4aff" },
              "& .MuiOutlinedInput-root:hover fieldset": {
                borderColor: "#b395ff",
              },
            }}
          />

          <TextField
            select
            label="Rol"
            value={agent.rol}
            onChange={(e) => setAgent({ ...agent, rol: e.target.value })}
            fullWidth
            InputLabelProps={{ style: { color: "#c7a9ff" } }}
            sx={{ color: "white" }}
          >
            {["Atacante", "Ruptura", "Anomalia", "Soporte", "Aturdidor", "Defensivo"].map(
              (r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              )
            )}
          </TextField>

          <TextField
            select
            label="Elemento"
            value={agent.element}
            onChange={(e) => setAgent({ ...agent, element: e.target.value })}
            fullWidth
            InputLabelProps={{ style: { color: "#c7a9ff" } }}
          >
            {["Electrico", "Eter", "Fuego", "Hielo", "Fisico"].map((el) => (
              <MenuItem key={el} value={el}>
                {el}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Rank"
            value={agent.rank}
            onChange={(e) => setAgent({ ...agent, rank: e.target.value })}
            fullWidth
            InputLabelProps={{ style: { color: "#c7a9ff" } }}
          >
            {["S", "A"].map((rank) => (
              <MenuItem key={rank} value={rank}>
                {rank}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            type="number"
            label="Tier"
            value={agent.tier}
            onChange={(e) =>
              setAgent({ ...agent, tier: parseInt(e.target.value) })
            }
            fullWidth
            InputLabelProps={{ style: { color: "#c7a9ff" } }}
          />

          {/* Pasivas */}
          <Typography sx={{ color: "#c7a9ff" }}>Pasivas</Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            {agent.pasive_conditions.map((p, i) => (
              <Chip
                key={i}
                label={p}
                onDelete={() =>
                  setAgent({
                    ...agent,
                    pasive_conditions: agent.pasive_conditions.filter(
                      (x) => x !== p
                    ),
                  })
                }
                sx={{ bgcolor: "#6d4aff", color: "white" }}
              />
            ))}
          </Stack>

          <Stack direction="row" spacing={2}>
            <TextField
              label="Agregar pasiva"
              value={newPassive}
              onChange={(e) => setNewPassive(e.target.value)}
              sx={{
                input: { color: "white" },
                flexGrow: 1,
                "& .MuiOutlinedInput-root fieldset": { borderColor: "#6d4aff" },
              }}
            />
            <Button
              variant="contained"
              sx={{
                bgcolor: "#6d4aff",
                "&:hover": { bgcolor: "#5e3bef" },
              }}
              onClick={() => {
                if (!newPassive.trim()) return;
                setAgent({
                  ...agent,
                  pasive_conditions: [
                    ...agent.pasive_conditions,
                    newPassive.trim(),
                  ],
                });
                setNewPassive("");
              }}
            >
              Agregar
            </Button>
          </Stack>

          <TextField
            label="Facción"
            value={agent.faction}
            onChange={(e) =>
              setAgent({ ...agent, faction: e.target.value })
            }
            fullWidth
            InputLabelProps={{ style: { color: "#c7a9ff" } }}
            sx={{
              input: { color: "white" },
            }}
          />

          {/* BOTÓN GUARDAR */}
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              bgcolor: "#b395ff",
              "&:hover": { bgcolor: "#a080ff" },
            }}
            onClick={handleSubmit}
          >
            Guardar Cambios
          </Button>

          <Button
            fullWidth
            variant="text"
            sx={{ color: "#b395ff" }}
            onClick={() => navigate("/agents")}
          >
            Cancelar
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}