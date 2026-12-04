import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera um site 100% estático em /out — publicável na Vercel, Netlify, Cloudflare Pages ou qualquer hospedagem.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
