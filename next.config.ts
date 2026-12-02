import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Barisan Aritmatika & Barisan Geometri kini digabung menjadi satu subbab.
    // Tautan lama diarahkan ke subbab gabungan agar tidak menjadi halaman 404.
    return [
      {
        source: "/subbab/barisan-aritmatika/:path*",
        destination: "/subbab/barisan/:path*",
        permanent: false,
      },
      {
        source: "/subbab/barisan-geometri/:path*",
        destination: "/subbab/barisan/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
