import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // If the custom domain is removed, restore "/privatebrwv1/" and remove public/CNAME.
  base: "/",
  build: { sourcemap: false },
});
