import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  server: { port: 3001, strictPort: true, origin: "http://localhost:3001" },
  build: { target: "chrome89" },
  plugins: [
    react(),
    tailwindcss(),
    federation({
      dev: { remoteHmr: "full-reload" },
      name: "dashboard",
      filename: "remoteEntry.js",
      exposes: { "./DashboardPage": "./src/DashboardPage.tsx" },
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "@adops/shared": { singleton: true },
        "@tanstack/react-query": { singleton: true },
        "@mui/material": { singleton: true },
        "@emotion/react": { singleton: true },
        "@emotion/styled": { singleton: true },
      },
    }),
  ],
});
