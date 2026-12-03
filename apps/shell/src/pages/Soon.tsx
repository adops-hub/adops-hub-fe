import { Stack, Typography } from "@mui/material";
import ConstructionOutlined from "@mui/icons-material/ConstructionOutlined";

export default function Soon() {
  return (
    <Stack spacing={1} sx={{ py: 10, alignItems: "center", color: "text.secondary" }}>
      <ConstructionOutlined sx={{ fontSize: 40 }} />
      <Typography variant="h6" color="text.primary">
        Em breve
      </Typography>
      <Typography variant="body2">Este módulo ainda está em construção.</Typography>
    </Stack>
  );
}
