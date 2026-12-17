import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pdf.js loads its worker file at runtime, which breaks when bundled.
  serverExternalPackages: ["pdfjs-dist"],
};

export default nextConfig;
