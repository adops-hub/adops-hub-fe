import type { ReactNode } from "react";
import { Box, Stack } from "@mui/material";
import ShowcasePanel from "./ShowcasePanel";

/** Layout das telas de acesso (login, cadastro): formulário à esquerda, vitrine à direita. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
      }}
    >
      <Stack
        sx={{
          justifyContent: "center",
          alignItems: "center",
          p: 4,
          bgcolor: "background.paper",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 400 }}>
          <Box
            component="img"
            src="/assets/images/logo.png"
            alt="AdOps Hub"
            sx={{ width: 32, height: 32, borderRadius: 1, mb: 6 }}
          />
          {children}
        </Box>
      </Stack>
      <ShowcasePanel />
    </Box>
  );
}
