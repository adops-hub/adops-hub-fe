import { CircularProgress, Stack } from "@mui/material";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "@adops/shared";

/** Protege as rotas filhas; guarda a página de origem em ?voltar=. */
export default function RequireAuth() {
  const status = useAuthStore((s) => s.status);
  const location = useLocation();

  if (status === "loading") {
    return (
      <Stack sx={{ minHeight: "100vh", alignItems: "center", justifyContent: "center" }}>
        <CircularProgress size={28} />
      </Stack>
    );
  }
  if (status === "anonymous") {
    const voltar = location.pathname + location.search;
    return <Navigate to={`/login?voltar=${encodeURIComponent(voltar)}`} replace />;
  }
  return <Outlet />;
}
