import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Permite que el dev server acepte requests desde Cloudflare Tunnel
  // (yarn tunnel genera una URL *.trycloudflare.com aleatoria).
  allowedDevOrigins: ["*.trycloudflare.com"],

  // Headers de seguridad y PWA
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
