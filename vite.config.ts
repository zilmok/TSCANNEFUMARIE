// Vercel-ready config for TanStack Start.
// We keep using @lovable.dev/vite-tanstack-config because it composes the
// canonical TanStack Start + Vite plugin stack (tanstackStart, viteReact,
// tailwindcss, tsConfigPaths, nitro). We pin the Nitro preset to "vercel"
// so the production build emits the Vercel Build Output (.vercel/output).
//
// Note: when this config runs inside the Lovable sandbox the wrapper forces
// the Cloudflare preset; the "vercel" preset below only takes effect in
// external/CI builds (which is exactly what Vercel will do).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    // Force the Vercel preset for production deploys (vercel / vercel-edge).
    // "vercel" => Node serverless functions on Vercel.
    preset: "vercel",
  },
});
