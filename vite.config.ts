import path from "node:path";
import react from "@vitejs/plugin-react-swc";
import { componentTagger } from "lovable-tagger";
import { defineConfig } from "vite";
import { markdownPlugin } from "./markdown-plugin";

export default defineConfig(({ mode }) => ({
  server: { host: "::", port: 8080, hmr: { overlay: false } },
  plugins: [markdownPlugin(), react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  // One stylesheet, inlined into each prerendered page by scripts/postbuild.mjs. The manifest is read there too.
  build: { cssCodeSplit: false, manifest: true },
}));
