/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.pierre-naturelle.tn",
      },
    ],
  },
  experimental: {
    optimizeCss: false,
  },
};

export default nextConfig;
