import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  server: { port: 3002, strictPort: true, origin: "http://localhost:3002" },
  build: { target: "chrome89" },
  plugins: [
    react(),
    tailwindcss(),
    federation({
      dev: { remoteHmr: "full-reload" },
      name: "approvals",
      filename: "remoteEntry.js",
      exposes: { "./ApprovalsPage": "./src/ApprovalsPage.tsx" },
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
