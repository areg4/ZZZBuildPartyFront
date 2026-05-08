import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Stack,
} from '@mui/material';

interface TeamMember {
  id: string;
  name: string;
  rol: string;
  element: string;
  rank: string;
  tier: number;
  pasive_conditions: string[];
  faction: string;
}

interface TeamData {
  team: TeamMember[];
  tier: number;
}

interface ResultsData {
  weakness: string[];
  resistances: string[];
  teams_data: TeamData[];
}

export default function TeamResults() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const data = state as ResultsData | null;

  if (!data) {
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
        <Card sx={{ width: '100%', maxWidth: 600, p: 2 }}>
          <CardContent>
            <Typography variant="h6" textAlign="center">
              No hay datos disponibles.
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/')}>
              Home
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', p: 2 }}>
      <Button variant="outlined" onClick={() => navigate('/')} sx={{ mb: 2 }}>
        Home
      </Button>

      <Typography variant="h2" gutterBottom textAlign="center">
        Team Results
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="flex-start"
            flexWrap="nowrap"
            gap={4}
            sx={{ width: '100%', overflowX: 'auto', py: 1 }}
          >
            <Box sx={{ minWidth: 240 }}>
              <Typography variant="subtitle1" gutterBottom textAlign="center">
                Weaknesses
              </Typography>
              <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                flexWrap="nowrap"
                gap={1}
                sx={{ overflowX: 'auto' }}
              >
                {data.weakness.map((item) => (
                  <Chip key={item} label={item} color="success" />
                ))}
              </Stack>
            </Box>

            <Box sx={{ minWidth: 240 }}>
              <Typography variant="subtitle1" gutterBottom textAlign="center">
                Resistances
              </Typography>
              <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                flexWrap="nowrap"
                gap={1}
                sx={{ overflowX: 'auto' }}
              >
                {data.resistances.map((item) => (
                  <Chip key={item} label={item} color="error" />
                ))}
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {Object.entries(
        data.teams_data.reduce((acc, teamData) => {
          if (!acc[teamData.tier]) acc[teamData.tier] = [];
          acc[teamData.tier].push(teamData);
          return acc;
        }, {} as Record<number, TeamData[]>)
      )
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([tier, teams]) => (
          <Box key={tier} sx={{ mb: 4 }}>
            <Typography variant="h4" gutterBottom textAlign={"center"} sx={{margin: 6}}>
              Tier {tier}
            </Typography>
            <Grid container spacing={2} justifyContent="center" columns={{ xs: 4, sm: 8, md: 12 }}>
              {teams.map((teamData, index) => (
                <Grid size={{ xs: 4, sm: 4, md: 3 }} key={index}>
                  <Card sx={{ width: 400, height: 'auto', m: 6 }}>
                    <CardContent>
                      <Typography variant="h5" gutterBottom textAlign={'center'}>
                        Team {index + 1}
                      </Typography>

                      <Stack spacing={2}>
                        {teamData.team.map((member) => (
                          <Card key={member.id} variant="outlined">
                            <CardContent sx={{ p: 2 }}>
                              <Typography variant="h5" textAlign={'center'}>{member.name}</Typography>
                              <Typography variant="body2">
                                Rol: {member.rol}
                              </Typography>
                              <Typography variant="body2">
                                Elemento: {member.element}
                              </Typography>
                              <Typography variant="body2">
                                Rank: {member.rank}
                              </Typography>
                              <Typography variant="body2">
                                Tier: {member.tier}
                              </Typography>
                              <Typography variant="body2">Faction: {member.faction}</Typography>
                              <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 1 }}>
                                {member.pasive_conditions.map((condition) => (
                                  <Chip key={condition} label={condition} size="small" />
                                ))}
                              </Stack>
                            </CardContent>
                          </Card>
                        ))}
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))}
    </Box>
  );
}