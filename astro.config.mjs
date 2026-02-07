// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// 1. Import thư viện vừa cài
import relativeLinks from "astro-relative-links";

// https://astro.build/config
export default defineConfig({
  build: {
    format: "file",
  },

  // 2. Thêm relativeLinks() vào danh sách integrations
  integrations: [react(), relativeLinks()],

  vite: {
    build: {
      rollupOptions: {
        output: {
          entryFileNames: "entry.[name].js",
          chunkFileNames: "chunks/chunk.[name].js",
          assetFileNames: "assets/[name][extname]",
        },
      },
    },
  },
});
