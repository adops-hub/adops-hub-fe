import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  server: { port: 3000, strictPort: true },
  build: { target: "chrome89" },
  plugins: [
    react(),
    tailwindcss(),
    federation({
      dev: { remoteHmr: "full-reload" },
      name: "shell",
      remotes: {
        dashboard: {
          type: "module",
          name: "dashboard",
          entry: "http://localhost:3001/remoteEntry.js",
          entryGlobalName: "dashboard",
          shareScope: "default",
        },
        approvals: {
          type: "module",
          name: "approvals",
          entry: "http://localhost:3002/remoteEntry.js",
          entryGlobalName: "approvals",
          shareScope: "default",
        },
      },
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
