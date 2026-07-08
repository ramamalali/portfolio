import { defineConfig } from "vite";

export default defineConfig({
  base: "/portfolio-global/", 
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        index: "src/index.html",
      },
    },
  },
});