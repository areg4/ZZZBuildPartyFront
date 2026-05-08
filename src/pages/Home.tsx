import {
  Box,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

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
      <Card sx={{ width: "100%", maxWidth: 600, p: 1 }}>
        <CardContent>
          <Typography
            variant="h4"
            color="primary"
            gutterBottom
            textAlign="center"
            sx={{ mb: 3 }}
          >
            ZZZ Build Team APP
          </Typography>

          <Stack spacing={4}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate(`/AddAgent`)}
              size="large"
            >
              Add Agent
            </Button>

            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate(`/agents`)}
              size="large"
            >
              Agents
            </Button>

            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate(`/BuildTeam`)}
              size="large"
            >
              Build Team
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}