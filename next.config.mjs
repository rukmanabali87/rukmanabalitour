/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    poweredByHeader: false,
    compress: true,
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 2592000,
    },
    experimental: {
        optimizePackageImports: [
            "react-icons/fi",
            "react-icons/fa",
            "react-icons/fa6",
            "react-icons/md",
            "react-icons/hi",
            "react-icons/pi",
            "react-icons/gi",
            "react-icons/tb",
            "react-icons/ri",
            "react-icons/lu",
            "react-icons/bi",
        ],
    },
};

export default nextConfig;
