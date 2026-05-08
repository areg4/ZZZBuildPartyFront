import { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  MenuItem,
  Button,
  Chip,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddAgent() {
  const [name, setName] = useState("");
  const [rol, setRol] = useState("");
  const [element, setElement] = useState("");
  const [rank, setRank] = useState("");
  const [tier, setTier] = useState<number | "">("");

  const [pasiveInput, setPasiveInput] = useState("");
  const [pasiveConditions, setPasiveConditions] = useState<string[]>([]);

  const [faction, setFaction] = useState("");
  const navigate = useNavigate();

  const handleAddPasive = () => {
    if (!pasiveInput.trim()) return;
    setPasiveConditions([...pasiveConditions, pasiveInput.trim()]);
    setPasiveInput("");
  };

  const handleDeletePasive = (index: number) => {
    setPasiveConditions(pasiveConditions.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    const data = {
      name,
      rol,
      element,
      rank,
      tier,
      pasive_conditions: pasiveConditions,
      faction,
    };

    console.log("DATA LISTA PARA ENVIAR:", data);
    

  try {
    const API_URL = import.meta.env.VITE_API_URL;
    const AGENT_ENDPOINT = import.meta.env.VITE_AGENT_ROUTE;
    
    const res = await axios.post(`${API_URL}`+ `${AGENT_ENDPOINT}`, {
      name,
      rol,
      element,
      rank,
      tier,
      pasive_conditions: pasiveConditions,
      faction,
    });

    console.log(res.data);
    alert("Agente guardado!");
  } catch (err) {
    console.error(err);
    alert("Error al guardar");
  }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Button variant="outlined" onClick={() => navigate('/')} sx={{ position: "absolute", top: 16, left: 16 }}>
        Volver
      </Button>
      <Card sx={{ width: "100%", maxWidth: 600, p: 1 }}>
        <CardContent>
          <Typography
            variant="h4"
            color="primary"
            gutterBottom
            textAlign="center"
            sx={{ mb: 3 }}
          >
            Agregar Agente
          </Typography>

          <Stack spacing={3}>
            <TextField
              label="Nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <TextField
              select
              label="Rol"
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              fullWidth
            >
              {[
                "Atacante",
                "Ruptura",
                "Anomalia",
                "Soporte",
                "Aturdidor",
                "Defensivo",
              ].map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Elemento"
              value={element}
              onChange={(e) => setElement(e.target.value)}
              fullWidth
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
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              fullWidth
            >
              {["S", "A"].map((rk) => (
                <MenuItem key={rk} value={rk}>
                  {rk}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Tier"
              value={tier}
              onChange={(e) => setTier(Number(e.target.value))}
              fullWidth
            >
              {[0, 1, 2, 3, 4].map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Facción"
              value={faction}
              onChange={(e) => setFaction(e.target.value)}
              fullWidth
            />

            {/* PASIVAS DINÁMICAS */}
            <Box>
              <Typography variant="subtitle1" color="primary" sx={{ mb: 1 }}>
                Pasivas
              </Typography>

              <Stack direction="row" spacing={2}>
                <TextField
                  label="Agregar pasiva"
                  value={pasiveInput}
                  onChange={(e) => setPasiveInput(e.target.value)}
                  fullWidth
                />
                <Button variant="contained" onClick={handleAddPasive}>
                  Agregar
                </Button>
              </Stack>

              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
                {pasiveConditions.map((p, idx) => (
                  <Chip
                    key={idx}
                    label={p}
                    onDelete={() => handleDeletePasive(idx)}
                    color="primary"
                    sx={{ mb: 1 }}
                  />
                ))}
              </Stack>
            </Box>

            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              size="large"
            >
              Guardar Agente
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}