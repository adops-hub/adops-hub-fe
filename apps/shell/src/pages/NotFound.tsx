import { Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <Stack spacing={1} sx={{ py: 10, alignItems: "center" }}>
      <Typography variant="h1" color="text.secondary">
        404
      </Typography>
      <Typography variant="body1">Página não encontrada.</Typography>
      <Button component={Link} to="/dashboard" variant="contained" sx={{ mt: 1 }}>
        Ir para o dashboard
      </Button>
    </Stack>
  );
}
