/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  async redirects() {
    // The old /projects pages were replaced by the work section on the home page.
    return [
      { source: '/projects', destination: '/#work', permanent: true },
      { source: '/projects/:slug*', destination: '/#work', permanent: true },
    ];
  },
};

module.exports = nextConfig;
