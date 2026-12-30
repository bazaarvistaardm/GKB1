import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Publish only the generated entry and hashed bundles at the existing preview URL.
export default defineConfig({
  root: "src",
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "../dist", emptyOutDir: true, assetsDir: "build" },
});
