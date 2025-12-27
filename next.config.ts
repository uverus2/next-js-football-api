import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    output: 'standalone',
    images: {
        remotePatterns: [new URL('https://crests.football-data.org/**')],
    },
};

export default nextConfig;
