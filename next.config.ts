import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/about_us", destination: "/about", permanent: true },
      { source: "/contact_us", destination: "/contact", permanent: true },
      { source: "/testimonials", destination: "/#testimonials", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;



