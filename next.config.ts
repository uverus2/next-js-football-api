import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: 'standalone',
    images: {
        remotePatterns: [new URL('https://crests.football-data.org/**')],
    },
};

export default nextConfig;
