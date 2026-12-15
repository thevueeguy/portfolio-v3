import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static: deploy the `out/` folder anywhere (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
  output: "export",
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
