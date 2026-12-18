import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // 开发时允许用局域网 IP（例如手机打开 http://192.168.x.x:3000）载入页面脚本，
  // 不然按钮等互动功能会全部失效。只影响 npm run dev，不影响正式网站。
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 管理后台上传到 Vercel Blob 的产品照片（https://<store>.public.blob.vercel-storage.com/products/...）
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        port: "",
        pathname: "/products/**",
        search: "",
      },
    ],
  },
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
