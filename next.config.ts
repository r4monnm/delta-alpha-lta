import type { NextConfig } from "next";
import oldAddresses from "./data/redirects.json";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async redirects() {
    return [
      // The first review link forwards to the real address.
      { source: "/:path*", has: [{ type: "host", value: "delta-alpha-lta.vercel.app" }], destination: "https://deltaalphalta.vercel.app/:path*", permanent: true },
      ...Object.entries(oldAddresses).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
