import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ['@wuechat/ui', '@wuechat/types'],
};

export default nextConfig;
