import { Button, Typography } from "@mui/material";
import "./index.css";

export default function DashboardPage() {
  return (
    <section className="rounded-xl bg-emerald-100 p-6 text-emerald-900">
      <h2 className="text-lg font-semibold">Visão consolidada</h2>
      <p className="text-sm">Isto vem do remote dashboard (porta 3001).</p>
      <Typography variant="h6" component="h3">
        Teste de integração com MUI
      </Typography>
      <Button variant="contained">Button</Button>
    </section>
  );
}
