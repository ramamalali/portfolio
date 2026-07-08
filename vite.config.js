import { defineConfig } from "vite";

export default defineConfig({
  base: "/portfolio/", 
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        index: "src/index.html",
      },
    },
  },
});