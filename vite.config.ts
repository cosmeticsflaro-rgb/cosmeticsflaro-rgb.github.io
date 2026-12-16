import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { flaroImages } from "./plugins/flaro-images.ts";
import { seo } from "./plugins/seo.ts";

export default defineConfig({
  plugins: [react(), tailwindcss(), flaroImages(), seo()],
});
