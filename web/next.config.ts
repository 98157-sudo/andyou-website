import type { NextConfig } from "next";

// GitHub Pages는 /<저장소명>/ 아래에서 서비스되므로 배포 빌드에서만 BASE_PATH를 넣는다.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // 1단계: 서버 없이 정적 파일로 내보내 GitHub Pages에 올린다.
  // (2단계에서 Supabase + Vercel로 옮길 때 output 설정을 빼면 된다.)
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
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
