import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.COOLIFY_STANDALONE === "1" ? "standalone" : undefined,
  reactCompiler: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://stats.ayush-sharma.in;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
