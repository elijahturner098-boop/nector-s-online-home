// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Static hosting (GitHub Pages): no server runtime, so the site is built as
// prerendered HTML pages plus a single-page-app shell for the signed-in area.
// BASE_PATH lets the same build serve from a sub-folder (the github.io preview
// at /nector-s-online-home/) or from the root of nectorimpact.com ("/").
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  nitro: false,
  // Prerendering runs a local preview server; bind it to IPv4 so it works on any build machine.
  vite: { base, preview: { host: "127.0.0.1" } },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    spa: { enabled: true },
    prerender: { enabled: true, crawlLinks: true },
    pages: [
      { path: "/" },
      { path: "/about" },
      { path: "/how-it-works" },
      { path: "/funders" },
      { path: "/founders" },
      { path: "/contact" },
    ],
  },
});
