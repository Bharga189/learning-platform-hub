import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works from any sub-path (GitHub Pages, forks, previews).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
