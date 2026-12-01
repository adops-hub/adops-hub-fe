import "./index.css";

import { useState } from "react";
import { useClientStore } from "@adops/shared";
import { Button } from "@mui/material";

export default function ApprovalsPage() {
  const [pause, setPause] = useState(false);
  const [count, setCount] = useState(0);
  const [approvals, setApprovals] = useState<string[]>([]);
  const clientId = useClientStore((s) => s.clientId);

  return (
    <section className="rounded-xl bg-amber-100 p-6">
      <h2 className="text-lg font-semibold text-brand-600">Contador</h2>
      <p className="text-sm">Pause</p>
      <button
        onClick={() => setPause(!pause)}
        className="rounded bg-slate-200 px-2 py-1 text-sm"
      >
        {pause ? "Retomar" : "Pausar"}
      </button>
      <p className="mt-2 text-sm">Contador: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        disabled={pause}
        className="mt-2 rounded bg-slate-200 px-2 py-1 text-sm disabled:opacity-50"
      >
        Incrementar contador
      </button>

      <section className="mt-6 rounded-xl bg-slate-100 p-6">
        <h2 className="text-lg font-semibold">Aprovações</h2>
        <p className="text-sm">Lista de aprovações</p>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {approvals.map((approval, index) => (
            <li key={index}>{approval}</li>
          ))}
        </ul>
        <Button
          variant="outlined"
          className="mt-2 rounded-full"
          onClick={() =>
            setApprovals((prev) => [...prev, `Aprovação ${prev.length + 1}`])
          }
        >
          Adicionar aprovação
        </Button>
      </section>
      <p className="text-sm">Cliente: {clientId ?? "nenhum"}</p>
    </section>
  );
}
