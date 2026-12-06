import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "opulence" must match your GitHub repository name
export default defineConfig({
  base: "/opulence/",
  plugins: [react()],
});
