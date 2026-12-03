import { createBrowserRouter, Navigate } from "react-router";
import AppShell from "../components/AppShell";
import RemotePage from "../components/RemotePage";
import RouteError from "../components/RouteError";
import { SOON_ROUTES } from "../components/AppShell/nav";
import { ApprovalsPage, DashboardPage } from "./remotes";


export const router = createBrowserRouter([
  {
    element: <AppShell />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      {
        path: "dashboard",
        element: (
          <RemotePage>
            <DashboardPage />
          </RemotePage>
        ),
      },
      {
        path: "approvals",
        element: (
          <RemotePage>
            <ApprovalsPage />
          </RemotePage>
        ),
      },
      ...SOON_ROUTES.map((path) => ({
        path,
        lazy: async () => ({
          Component: (await import("../pages/Soon")).default,
        }),
      })),
      {
        path: "*",
        lazy: async () => ({
          Component: (await import("../pages/NotFound")).default,
        }),
      },
    ],
  },
]);
