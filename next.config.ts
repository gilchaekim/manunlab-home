import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages에 올릴 정적 사이트로 빌드 (out/ 폴더)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
