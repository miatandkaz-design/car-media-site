import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "infemgxrgoaqsbrhxszw.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      { protocol: "https", hostname: "www.hks-power.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.fujitsubo.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.cusco.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.tein.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.tein.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.bilstein.com", pathname: "/**" },
      { protocol: "https", hostname: "www.work-wheels.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.rayswheels.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.enkei.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.trust.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.blitz.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.bride.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.autoexe.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.mazda.co.jp", pathname: "/**" },
    ],
  },
};

export default nextConfig;
