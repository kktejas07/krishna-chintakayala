/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/site/index.html" }] };
  },
};

export default nextConfig;
