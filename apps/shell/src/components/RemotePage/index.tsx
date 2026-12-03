import { Suspense, type ReactNode } from "react";
import { Alert, Button, CircularProgress, Stack } from "@mui/material";
import { ErrorBoundary } from "react-error-boundary";

function RemoteError() {
  return (
    <Alert
      severity="error"
      action={
        <Button color="inherit" size="small" onClick={() => window.location.reload()}>
          Tentar novamente
        </Button>
      }
    >
      Não foi possível carregar este módulo.
    </Alert>
  );
}

export default function RemotePage({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary FallbackComponent={RemoteError}>
      <Suspense
        fallback={
          <Stack sx={{ py: 8, alignItems: "center" }}>
            <CircularProgress size={28} />
          </Stack>
        }
      >
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}
