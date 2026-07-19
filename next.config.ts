import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/contact-us-2",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/debugging-pricing",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
