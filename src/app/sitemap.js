import { toursData, activitiesData, ticketsData, blogData } from "@/app/data/data";
import { SITE_URL } from "@/lib/config";

export default function sitemap() {
    const now = new Date();

    const staticPages = [
        { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
        { url: `${SITE_URL}/packages`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${SITE_URL}/tours`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${SITE_URL}/activities`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${SITE_URL}/tickets`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
        { url: `${SITE_URL}/aboutus`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
        { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
        { url: `${SITE_URL}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
        { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    ];

    const tourUrls = toursData.map((tour) => ({
        url: `${SITE_URL}/tours/${tour.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
        images: tour.images?.map((img) => `${SITE_URL}${img.src}`) || [],
    }));

    const activityUrls = activitiesData.map((act) => ({
        url: `${SITE_URL}/activities/${act.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
        images: act.images?.map((img) => `${SITE_URL}${img.src}`) || [],
    }));

    const ticketUrls = ticketsData.map((tkt) => ({
        url: `${SITE_URL}/tickets/${tkt.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
        images: tkt.images?.map((img) => `${SITE_URL}${img.src}`) || [],
    }));

    const blogUrls = blogData.map((post) => ({
        url: `${SITE_URL}/blog-detail/${post.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
    }));

    return [
        ...staticPages,
        ...tourUrls,
        ...activityUrls,
        ...ticketUrls,
        ...blogUrls,
    ];
}
