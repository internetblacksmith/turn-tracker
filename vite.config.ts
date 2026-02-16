import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  // Set base path for GitHub Pages deployment
  // Change 'turn-tracker' to your repository name if different
  base: process.env.NODE_ENV === 'production' ? '/turn-tracker/' : '/',
  
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
