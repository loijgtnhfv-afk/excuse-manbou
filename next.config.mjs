/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Capacitor で webView に読み込むため静的書き出し
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
