import type { NextConfig } from "next";

/** Same-origin proxy to the public HF Space (avoids browser CORS on /info, /health, …). */
const CYBER_ENV_PROXY_TARGET =
  process.env.CYBER_ENV_PROXY_TARGET?.trim() ||
  "https://harshitshri026-cyberselfplay-env.hf.space";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/hf-cyber-env/:path*",
        destination: `${CYBER_ENV_PROXY_TARGET.replace(/\/$/, "")}/:path*`,
      },
    ];
  },
};

export default nextConfig;
