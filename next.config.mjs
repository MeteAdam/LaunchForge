import "./env.mjs";

const isStaticExport = process.env.STATIC_EXPORT === "true" || process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(isStaticExport
    ? {
        output: "export",
        basePath: basePath ? basePath : undefined,
        assetPrefix: basePath ? basePath : undefined,
        images: {
          unoptimized: true,
        },
      }
    : {
        images: {
          remotePatterns: [
            {
              protocol: "https",
              hostname: "avatars.githubusercontent.com",
            },
            {
              protocol: "https",
              hostname: "lh3.googleusercontent.com",
            },
            {
              protocol: "https",
              hostname: "images.unsplash.com",
            },
          ],
        },
      }),
};

export default nextConfig;
