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

  // Old Wix addresses → matching pages on the new site (permanent redirects),
  // so old Google results, bookmarks and links keep working.
  async redirects() {
    return [
      // The 3 pages the Wix site had (from its old sitemap)
      { source: "/form-for-talent", destination: "/jobs#apply", permanent: true },
      { source: "/form-for-business", destination: "/employers#request", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      // Common Wix-style page names, in case they were ever linked
      { source: "/home", destination: "/", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/services", destination: "/employers", permanent: true },
      { source: "/jobs-1", destination: "/jobs", permanent: true },
    ];
  },
};

export default nextConfig;
