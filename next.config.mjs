/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  async redirects() {
    return [
      { source: "/casos-exito", destination: "/portafolio", permanent: true },
    ];
  },
};

export default nextConfig;
