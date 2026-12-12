import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          "three-core": ["three", "@react-three/fiber", "@react-three/drei"],
          "physics-rapier": ["@react-three/rapier"],
          "physics-cannon": ["cannon-es"],
          ui: ["lucide-react", "@tanstack/react-query"],
        },
      },
    },
  },
}));
