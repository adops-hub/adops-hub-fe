import { lazy, Suspense, type ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Navigate, NavLink, Route, Routes } from "react-router";

import { useClientStore } from "@adops/shared";

const DashboardPage = lazy(() => import("dashboard/DashboardPage"));
const ApprovalsPage = lazy(() => import("approvals/ApprovalsPage"));

function RemoteError() {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <p>Não foi possível carregar este módulo.</p>
      <button
        onClick={() => window.location.reload()}
        className="mt-2 underline"
      >
        Tentar novamente
      </button>
    </div>
  );
}

function RemotePage({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <ErrorBoundary FallbackComponent={RemoteError}>
      <Suspense
        fallback={<p className="text-slate-500">Carregando {label}…</p>}
      >
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded px-3 py-2 text-sm ${
    isActive
      ? "bg-indigo-100 font-medium text-indigo-700"
      : "text-slate-600 hover:bg-slate-100"
  }`;

export default function App() {
  const { clientId, setClientId } = useClientStore();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-56 border-r border-slate-200 bg-white p-4">
        <h1 className="mb-6 text-lg font-semibold text-brand-600">AdOps Hub</h1>
        <select
          value={clientId ?? ""}
          onChange={(e) => setClientId(e.target.value || null)}
          className="mb-4 w-full rounded border border-slate-300 p-2 text-sm"
        >
          <option value="">Todos os clientes</option>
          <option value="aurora">Clínica Aurora</option>
          <option value="prisma">Contabilidade Prisma</option>
        </select>
        <nav className="space-y-1">
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/approvals" className={linkClass}>
            Aprovações
          </NavLink>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <RemotePage label="dashboard">
                <DashboardPage />
                <div>Test</div>
              </RemotePage>
            }
          />
          <Route
            path="/approvals"
            element={
              <RemotePage label="aprovações">
                <ApprovalsPage />
              </RemotePage>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
