import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export for Hostinger (cPanel/FTP) */
  output: "export",

  /* Cloudinary images */
  images: {
    unoptimized: true, // Required for static export — Cloudinary handles optimization via URL params
  },

  /* Trailing slashes for static hosting compatibility */
  trailingSlash: true,

  /* Production base path (empty for braxen.org root) */
  basePath: "",
};

export default nextConfig;
