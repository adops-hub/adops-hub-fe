import { Button, Card, CardContent, Typography } from "@mui/material";

export default function DashboardPage() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          Visão consolidada
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Isto vem do remote dashboard (porta 3001).
        </Typography>
        <Button variant="contained">Button</Button>
      </CardContent>
    </Card>
  );
}
