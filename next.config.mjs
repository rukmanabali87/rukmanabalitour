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
    async redirects() {
        return [
            // 1. Fix all 10 broken /tours2/... URLs from old sitemap
            { source: "/tours2/:slug", destination: "/tours/:slug", permanent: true },
            { source: "/tours2", destination: "/tours", permanent: true },

            // 2. Legacy WordPress root-level Tour slugs -> /tours/[slug]
            { source: "/nusa-penida-day-tour", destination: "/tours/nusa-penida-day-tour", permanent: true },
            { source: "/tanah-lot-sunset-tour", destination: "/tours/tanah-lot-sunset-tour", permanent: true },
            { source: "/gates-of-heaven-tour", destination: "/tours/gates-of-heaven-tour", permanent: true },
            { source: "/lempuyang-tour", destination: "/tours/gates-of-heaven-tour", permanent: true },
            { source: "/east-of-nusa-penida-day-tour", destination: "/tours/east-of-nusa-penida-day-tour", permanent: true },
            { source: "/bali-private-car-hire", destination: "/tours/bali-private-car-hire", permanent: true },
            { source: "/uluwatu-sunset-tour", destination: "/tours/uluwatu-sunset-tour", permanent: true },
            { source: "/ubud-tanah-lot-tour", destination: "/tours/ubud-tanah-lot-tour", permanent: true },
            { source: "/bali-dolphin-tour", destination: "/tours/bali-dolphin-tour", permanent: true },
            { source: "/bali-romantic-tour", destination: "/tours/bali-romantic-tour", permanent: true },
            { source: "/ubud-highlights-tour", destination: "/tours/ubud-highlights-tour", permanent: true },
            { source: "/bali-swing", destination: "/tours/ubud-highlights-tour", permanent: true },

            // 3. Legacy WordPress root-level Activity & Ticket slugs -> /activities/[slug] & /tickets/[slug]
            { source: "/bali-quad-atv", destination: "/activities/bali-quad-atv", permanent: true },
            { source: "/ayung-river-rafting", destination: "/activities/ayung-river-rafting", permanent: true },
            { source: "/bali-quad-bike-and-rafting", destination: "/activities/bali-quad-bike-and-rafting", permanent: true },
            { source: "/tulamben-diving", destination: "/activities/tulamben-diving", permanent: true },
            { source: "/blue-lagoon-snorkeling", destination: "/activities/blue-lagoon-snorkeling", permanent: true },
            { source: "/bali-paintball", destination: "/activities/bali-paintball", permanent: true },
            { source: "/bali-water-sports-package", destination: "/activities/bali-water-sports-package", permanent: true },
            { source: "/jumping-sliding-aling-aling-waterfall", destination: "/activities/jumping-sliding-aling-aling-waterfall", permanent: true },
            { source: "/mount-batur-sunrise-trekking", destination: "/activities/mount-batur-sunrise-trekking", permanent: true },
            { source: "/sea-walker-bali", destination: "/activities/sea-walker-bali", permanent: true },
            { source: "/bali-bird-park-ticket", destination: "/tickets/bali-bird-park-ticket", permanent: true },

            // 4. Legacy WordPress category, tag, and page URLs
            { source: "/category/outdoor-activities", destination: "/activities", permanent: true },
            { source: "/category/:slug*", destination: "/packages", permanent: true },
            { source: "/tag/atv-ubud", destination: "/activities/bali-quad-atv", permanent: true },
            { source: "/tag/:slug*", destination: "/packages", permanent: true },
            { source: "/about-us", destination: "/aboutus", permanent: true },
            { source: "/about", destination: "/aboutus", permanent: true },
            { source: "/contact-us", destination: "/contact", permanent: true },
            { source: "/blog", destination: "/blogs", permanent: true },
        ];
    },
};

export default nextConfig;
