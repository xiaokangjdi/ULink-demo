import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The /api proxy is only used by the optional local inference service; the
// public demo runs entirely in the browser and never calls it.
//   default              -> http://127.0.0.1:8000
//   MTLINK_API_TARGET=... -> override the target for local development
const apiTarget = process.env.MTLINK_API_TARGET || "http://127.0.0.1:8000";

export default defineConfig({
  base: "/ULink-demo/",
  plugins: [react()],
  server: {
    port: 5183,
    proxy: {
      "/api": {
        target: apiTarget,
        changeOrigin: true,
      },
    },
  },
});
