import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "esnext",
    minify: "esbuild",
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          router: ["react-router-dom"],
          "fontawesome-core": ["@fortawesome/fontawesome-svg-core"],
          "fontawesome-solid": ["@fortawesome/free-solid-svg-icons"],
          "fontawesome-brands": ["@fortawesome/free-brands-svg-icons"],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom"],
  },
});
