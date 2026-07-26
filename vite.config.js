import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  proxy: {
    "/api": "https://leaddesk-mini-api-dem5.onrender.com",
  },
});
