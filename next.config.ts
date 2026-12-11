import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Write a fully static site to out/ on `yarn build`, ready to serve with nginx.
    output: "export",
};

export default nextConfig;
