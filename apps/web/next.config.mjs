/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // スクリーンショットはローカル/外部を問わず単純表示するため最適化を無効化
    unoptimized: true,
  },
};

export default nextConfig;
