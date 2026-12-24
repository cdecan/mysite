import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Must match the repository name: the site is served from /mysite/
  base: "/mysite/",
});
