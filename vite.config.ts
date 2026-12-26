import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          three: ["three"],
          gsap: ["gsap"],
          icons: ["lucide-react"],
        },
      },
    },
  },
  server: {
    host: true,
    port: 5174,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4174,
    allowedHosts: true,
  },
});
