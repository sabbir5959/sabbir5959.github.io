import type { NextConfig } from "next";

/**
 * Set NEXT_PUBLIC_BASE_PATH to "/<repo-name>" when deploying to a GitHub Pages
 * *project* site (https://<user>.github.io/<repo>). Leave it unset for Vercel,
 * Netlify, a custom domain, or a <user>.github.io user site.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  /**
   * Static export: the whole site becomes plain HTML/CSS/JS in `out/`,
   * so it can be hosted on Vercel, Netlify, GitHub Pages or any static host.
   */
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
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
