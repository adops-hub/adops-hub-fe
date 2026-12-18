import { createBrowserRouter, Navigate } from "react-router";
import AppShell from "../components/AppShell";
import RemotePage from "../components/RemotePage";
import RouteError from "../components/RouteError";
import RequireAuth from "../components/RequireAuth";
import LoginPage from "../pages/Login";
import RegisterPage from "../pages/Register";
import { SOON_ROUTES } from "../components/AppShell/nav";
import { ApprovalsPage, DashboardPage } from "./remotes";


export const router = createBrowserRouter([
  { path: "login", element: <LoginPage />, errorElement: <RouteError /> },
  { path: "cadastro", element: <RegisterPage />, errorElement: <RouteError /> },
  {
    element: <RequireAuth />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AppShell />,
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
    ],
  },
]);
