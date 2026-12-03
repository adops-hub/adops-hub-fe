import { lazy } from "react";

// Em arquivo separado para o react-refresh (só exporta componentes).
export const DashboardPage = lazy(() => import("dashboard/DashboardPage"));
export const ApprovalsPage = lazy(() => import("approvals/ApprovalsPage"));
