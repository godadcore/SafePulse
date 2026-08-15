/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: '.next-operator',
  experimental: {
    externalDir: true
  }
};

export default nextConfig;
