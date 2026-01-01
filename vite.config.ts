import { defineConfig, splitVendorChunkPlugin } from "vite";
import react from "@vitejs/plugin-react";
import mkcert from "vite-plugin-mkcert";

// import viteCompression from "vite-plugin-compression";
// import { chunkSplitPlugin } from "vite-plugin-chunk-split";
// import { ViteMinifyPlugin } from "vite-plugin-minify";
// import preload from "vite-plugin-preload";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // viteCompression(),
    // chunkSplitPlugin(),
    // ViteMinifyPlugin({}),
    splitVendorChunkPlugin(),
    // mkcert(),
    // preload(),
  ],
  build: {
    cssCodeSplit: true,
    minify: true,
    modulePreload: true,
    rollupOptions: {
      output: {
        minifyInternalExports: true,
      },
    },
  },
  resolve: {
    alias: [
      { find: "@src", replacement: "/src" },
      { find: "@app", replacement: "/src/app" },
      { find: "@reducers", replacement: "/src/app/reducers" },
      { find: "@hooks", replacement: "/src/app/hooks" },
      { find: "@helpers", replacement: "/src/app/helpers" },
      { find: "@components", replacement: "/src/app/components" },
      { find: "@assets", replacement: "/src/app/assets" },
      { find: "@services", replacement: "/src/app/services" },
    ],
  },
  // server: {
  //   https: true,
  // },
});
