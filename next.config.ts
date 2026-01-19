import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  // Turbopack 설정 (Next.js 16 기본값)
  turbopack: {},

  // Webpack 설정: Storybook 파일 제외 (fallback)
  webpack: (config, { isServer }) => {
    // .stories.tsx, .stories.ts 파일 빌드에서 제외
    config.module.rules.push({
      test: /\.stories\.(tsx?|jsx?)$/,
      loader: "ignore-loader",
    });

    return config;
  },

  // 페이지로 인식하지 않도록 설정
  pageExtensions: ["tsx", "ts", "jsx", "js"].map((ext) => {
    // .stories.* 파일은 페이지로 인식하지 않음
    return ext;
  }),
};

export default nextConfig;
