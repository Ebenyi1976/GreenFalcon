import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind CSS v4 (styles)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    serverActions: {
      // Forms with a resume attachment. Vercel caps request bodies at 4.5 MB,
      // so resumes are limited to 4 MB in the form validation.
      bodySizeLimit: "5mb",
    },
  },
};

export default nextConfig;
