/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  transpilePackages: ['my-rainbowkit'],
}

module.exports = nextConfig
