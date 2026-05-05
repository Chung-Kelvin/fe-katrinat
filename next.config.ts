import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "buggy.yodycdn.com",
            },
        ],
    },
};

export default nextConfig;
