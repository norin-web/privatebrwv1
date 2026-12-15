import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // A custom domain requires "/" and a matching public/CNAME.
  base: "/privatebrwv1/",
  build: { sourcemap: false },
});
