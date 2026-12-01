import type { NextConfig } from "next";

/**
 * GitHub Pages serve apenas arquivos estáticos → `output: "export"`.
 *
 * - Repo `ricardomalan.github.io` → site na raiz, deixe NEXT_PUBLIC_BASE_PATH vazio.
 * - Repo `portfolio`              → defina NEXT_PUBLIC_BASE_PATH=/portfolio no build.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  // data fixa do build → server e client calculam "anos de experiência" igual
  env: { NEXT_PUBLIC_BUILD_DATE: new Date().toISOString() },
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
