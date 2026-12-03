import { useState } from "react";
import { useClientStore } from "@adops/shared";
import {
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";

export default function ApprovalsPage() {
  const [pause, setPause] = useState(false);
  const [count, setCount] = useState(0);
  const [approvals, setApprovals] = useState<string[]>([]);
  const clientId = useClientStore((s) => s.clientId);

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Contador
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Contador: {count}
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" onClick={() => setPause(!pause)}>
              {pause ? "Retomar" : "Pausar"}
            </Button>
            <Button
              variant="contained"
              disabled={pause}
              onClick={() => setCount(count + 1)}
            >
              Incrementar contador
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Aprovações
          </Typography>
          <List dense>
            {approvals.map((approval, index) => (
              <ListItem key={index}>
                <ListItemText primary={approval} />
              </ListItem>
            ))}
          </List>
          <Button
            variant="outlined"
            onClick={() =>
              setApprovals((prev) => [...prev, `Aprovação ${prev.length + 1}`])
            }
          >
            Adicionar aprovação
          </Button>
        </CardContent>
      </Card>

      <Typography variant="body2" color="text.secondary">
        Cliente: {clientId ?? "nenhum"}
      </Typography>
    </Stack>
  );
}
