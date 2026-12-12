import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./", import.meta.url));
const demoRoot = fileURLToPath(new URL("./demo-poc/", import.meta.url));

export default defineConfig({
  root: demoRoot,
  base: "./",
  publicDir: false,
  define: {
    "process.env.LOCT_RELEASE_MODE": JSON.stringify("demo"),
    "process.env.NEXT_PUBLIC_TELEMETRY_ENABLED": JSON.stringify("false"),
    "process.env.NEXT_PUBLIC_FEEDBACK_URL": JSON.stringify(""),
    "process.env.NEXT_PUBLIC_DEMO_API_URL": JSON.stringify(process.env.NEXT_PUBLIC_DEMO_API_URL ?? "http://127.0.0.1:8002"),
  },
  resolve: {
    alias: [
      { find: "@/lib/publicApi", replacement: `${demoRoot}shims/demo-public-api.ts` },
      { find: "@", replacement: root },
      { find: "next/image", replacement: `${demoRoot}shims/next-image.tsx` },
      { find: "next/link", replacement: `${demoRoot}shims/next-link.tsx` },
      { find: "next/navigation", replacement: `${demoRoot}shims/next-navigation.ts` },
    ],
  },
  plugins: [react()],
  build: {
    outDir: fileURLToPath(new URL("./outputs/demo-poc/site/", import.meta.url)),
    emptyOutDir: true,
  },
});
