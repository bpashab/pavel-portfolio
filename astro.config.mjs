import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://basha-pasha.com",
  output: "static",
  build: {
    format: "directory",
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
