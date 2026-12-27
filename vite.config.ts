import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const ALLOWED_HOSTS = ["localhost", "127.0.0.1", "[::1]"];

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5174,
    strictPort: true,
    allowedHosts: ALLOWED_HOSTS,
  },
  preview: {
    host: "127.0.0.1",
    port: 4174,
    strictPort: true,
    allowedHosts: ALLOWED_HOSTS,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "three-vendor": ["three"],
          "gsap-vendor": ["gsap"],
          icons: ["lucide-react"],
        },
      },
    },
  },
});
