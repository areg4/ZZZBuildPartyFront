import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Stack,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface TeamFormData {
  bossWeaknesses: string[];
  bossResistances: string[];
  archetype: string | null;
}

const WEAKNESSES = ["Electrico", "Eter", "Fuego", "Hielo", "Fisico"];
const RESISTANCES = ["Electrico", "Eter", "Fuego", "Hielo", "Fisico"];
const ARCHETYPES = ["Atacante", "Ruptura", "Anomalia", "Soporte", "Aturdidor","Defensivo"];

export default function BuildTeam() {
    const navigate = useNavigate();
  const [formData, setFormData] = useState<TeamFormData>({
    bossWeaknesses: [],
    bossResistances: [],
    archetype: null,
  });

  const handleWeaknesseChange = (weakness: string) => {
    setFormData((prev) => ({
      ...prev,
      bossWeaknesses: prev.bossWeaknesses.includes(weakness)
        ? prev.bossWeaknesses.filter((w) => w !== weakness)
        : [...prev.bossWeaknesses, weakness],
    }));
  };

  const handleResistancesChange = (resistance: string) => {
    setFormData((prev) => ({
      ...prev,
      bossResistances: prev.bossResistances.includes(resistance)
        ? prev.bossResistances.filter((r) => r !== resistance)
        : [...prev.bossResistances, resistance],
    }));
  };

  const handleArchetypeChange = (archetype: string | null) => {
    setFormData((prev) => ({
      ...prev,
      archetype,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form data to POST:', formData);
    try {
        const API_URL = import.meta.env.VITE_API_URL;
        const BUILD_TEAM_ENDPOINT = import.meta.env.VITE_TEAM_ROUTE;
        
        const res = await axios.post(`${API_URL}${BUILD_TEAM_ENDPOINT}`, {
            weaknesses: formData.bossWeaknesses,
            resistances: formData.bossResistances || [],
            archetype: formData.archetype?.toLowerCase() || ""
        });

        console.log(res.data);
        navigate('/team-results', { state: res.data });
    } catch (err) {
        console.error(err);
        alert("Error al guardar");
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 2,
      }}
    >
      <Button variant="outlined" onClick={() => navigate('/')} sx={{ position: "absolute", top: 16, left: 16 }}>
        Volver
      </Button>
      <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', maxWidth: 600 }}>
        <Typography variant="h4" gutterBottom textAlign="center">
          Build Team
        </Typography>

        <Stack spacing={3}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 2,
            }}
          >
            <FormControl component="fieldset">
              <FormLabel component="legend">Boss Weaknesses *</FormLabel>
              <FormGroup>
                {WEAKNESSES.map((weakness) => (
                  <FormControlLabel
                    key={weakness}
                    control={
                      <Checkbox
                        checked={formData.bossWeaknesses.includes(weakness)}
                        onChange={() => handleWeaknesseChange(weakness)}
                      />
                    }
                    label={weakness}
                  />
                ))}
              </FormGroup>
            </FormControl>

            <FormControl component="fieldset">
              <FormLabel component="legend">Boss Resistances</FormLabel>
              <FormGroup>
                {RESISTANCES.map((resistance) => (
                  <FormControlLabel
                    key={resistance}
                    control={
                      <Checkbox
                        checked={formData.bossResistances.includes(resistance)}
                        onChange={() => handleResistancesChange(resistance)}
                      />
                    }
                    label={resistance}
                  />
                ))}
              </FormGroup>
            </FormControl>
          </Box>

          <FormControl fullWidth>
            <InputLabel id="archetype-label">Archetype</InputLabel>
            <Select
              labelId="archetype-label"
              value={formData.archetype ?? ''}
              label="Archetype"
              onChange={(e) => handleArchetypeChange(e.target.value || null)}
            >
              <MenuItem value="">None</MenuItem>
              {ARCHETYPES.map((archetype) => (
                <MenuItem key={archetype} value={archetype}>
                  {archetype}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button type="submit" variant="contained" color="primary" size="large">
            Send
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}