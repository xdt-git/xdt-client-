import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Plain static files (out/), served by Caddy on the same server as NightReel.
    output: "export",
    // Every page is a folder with index.html, so /home works without the .html part.
    trailingSlash: true,
    devIndicators: false,
    compiler: {
        styledComponents: true // важно!
    }
};

export default nextConfig;
