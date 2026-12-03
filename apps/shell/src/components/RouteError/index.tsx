import { Alert, Box, Button, Typography } from "@mui/material";
import { isRouteErrorResponse, useRouteError } from "react-router";

export default function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "Erro inesperado.";

  return (
    <Box sx={{ p: 4, maxWidth: 560, mx: "auto" }}>
      <Typography variant="h5" gutterBottom>
        Algo deu errado
      </Typography>
      <Alert severity="error" sx={{ mb: 2 }}>
        {message}
      </Alert>
      <Button variant="contained" onClick={() => window.location.assign("/")}>
        Voltar ao início
      </Button>
    </Box>
  );
}
