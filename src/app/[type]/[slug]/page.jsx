import { toursData, activitiesData, ticketsData } from "@/app/data/data";
import { productPrices } from "@/app/data/price";
import ProductDetailPage from "@/app/components/product-detail-page";
import { notFound } from "next/navigation";
import {
    SITE_URL,
    COMPANY_NAME,
    LEGAL_ENTITY,
    ADMIN_WHATSAPP_DISPLAY,
    getPriceBoundsFromMap,
    toUsd,
} from "@/lib/config";

const DATA_MAP = {
    tours: toursData,
    activities: activitiesData,
    tickets: ticketsData,
};

const TYPE_LABEL_MAP = {
    tours: "Bali Day Tours",
    activities: "Bali Adventure Activities",
    tickets: "Bali Attraction Tickets",
};

const SEO_TITLE_MAP = {
    "nusa-penida-day-tour": "Nusa Penida Day Tour from Bali – Private Island Trip",
    "tanah-lot-sunset-tour": "Tanah Lot Sunset Tour Bali – Private Half-Day Trip",
    "gates-of-heaven-tour": "Gates of Heaven Lempuyang Tour – Private East Bali Trip",
    "east-of-nusa-penida-day-tour": "East Nusa Penida Day Tour – Diamond & Atuh Beach Trip",
    "bali-private-car-hire": "Bali Private Car Hire with English-Speaking Driver",
    "uluwatu-sunset-tour": "Uluwatu Sunset & Kecak Fire Dance Private Tour",
    "ubud-tanah-lot-tour": "Ubud & Tanah Lot Full-Day Private Bali Tour",
    "bali-dolphin-tour": "Lovina Dolphin Sunrise Tour – Private North Bali Trip",
    "bali-romantic-tour": "Bali Romantic Sunset & Jimbaran Seafood Dinner Tour",
    "ubud-highlights-tour": "Ubud Highlights Private Day Tour – Monkey Forest & Rice Terrace",
    "bali-quad-atv": "Bali Quad ATV Ubud – Single & Tandem Off-Road Adventure",
    "ayung-river-rafting": "Ayung River White Water Rafting Ubud Adventure",
    "bali-quad-bike-and-rafting": "Ubud ATV Quad Bike & Ayung River Rafting Combo",
    "tulamben-diving": "Tulamben Scuba Diving Bali – USAT Liberty Shipwreck",
    "blue-lagoon-snorkeling": "Blue Lagoon & Tanjung Jepun Snorkeling Padang Bai",
    "bali-paintball": "Bali Paintball Jimbaran – Group Tactical Adventure",
    "bali-water-sports-package": "Tanjung Benoa Bali Water Sports Package – Nusa Dua",
    "jumping-sliding-aling-aling-waterfall": "Aling-Aling Waterfall Cliff Jumping & Natural Sliding Tour",
    "mount-batur-sunrise-trekking": "Mount Batur Sunrise Trekking Kintamani – Guided Hike",
    "sea-walker-bali": "Sea Walker Bali Tanjung Benoa – Underwater Ocean Walk",
    "bali-bird-park-ticket": "Bali Bird Park Ticket & Private Hotel Transfer Gianyar"
};

const validTypes = Object.keys(DATA_MAP);

export function generateStaticParams() {
    return Object.entries(DATA_MAP).flatMap(([type, items]) =>
        items.map((item) => ({
            type,
            slug: item.slug,
        }))
    );
}

export async function generateMetadata({ params }) {
    const { type, slug } = await params;

    if (!validTypes.includes(type)) {
        return { title: "Page Not Found" };
    }

    const product = DATA_MAP[type].find((item) => item.slug === slug);
    if (!product) {
        return { title: "Page Not Found" };
    }

    const { low } = getPriceBoundsFromMap(productPrices, product.slug);
    const approxUsd = toUsd(low);
    const seoTitle = SEO_TITLE_MAP[product.slug] || product.productData.title;

    const pricePart = low > 0
        ? ` from IDR ${low.toLocaleString("id-ID")}${approxUsd > 0 ? ` (~$${approxUsd})` : ""}`
        : "";

    // Keep meta description strictly <= 158 chars so Google never truncates the CTA!
    let metaDescription = `Book ${product.productData.title}${pricePart} in ${product.productData.place}. Trusted local team, private comfort & Pay on the Spot!`;
    if (metaDescription.length > 158) {
        metaDescription = `Book ${product.productData.title}${pricePart}. Trusted local Bali team, transparent rates & Pay on the Spot!`;
    }
    if (metaDescription.length > 158) {
        metaDescription = metaDescription.slice(0, 155).trim() + "...";
    }

    const pageUrl = `${SITE_URL}/${type}/${product.slug}`;

    return {
        title: seoTitle,
        description: metaDescription,
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: `${seoTitle} | ${COMPANY_NAME}`,
            description: metaDescription,
            url: pageUrl,
            siteName: COMPANY_NAME,
            images: [
                {
                    url: `${SITE_URL}${product.images?.[0]?.src}`,
                    width: 1200,
                    height: 630,
                    alt: product.images?.[0]?.alt || product.productData.title,
                },
            ],
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: `${seoTitle} | ${COMPANY_NAME}`,
            description: metaDescription,
            images: [`${SITE_URL}${product.images?.[0]?.src}`],
        },
    };
}

export default async function DetailPage({ params }) {
    const { type, slug } = await params;

    if (!validTypes.includes(type)) {
        return notFound();
    }

    const product = DATA_MAP[type].find((item) => item.slug === slug);
    if (!product) return notFound();

    const { low, high } = getPriceBoundsFromMap(productPrices, product.slug);
    const pageUrl = `${SITE_URL}/${type}/${product.slug}`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                    { "@type": "ListItem", position: 2, name: TYPE_LABEL_MAP[type] || "Packages", item: `${SITE_URL}/packages?category=${type}` },
                    { "@type": "ListItem", position: 3, name: product.productData.title, item: pageUrl },
                ],
            },
            {
                "@type": ["Product", "TouristTrip"],
                name: product.productData.title,
                description: product.productData.desc?.join(" ") || "",
                url: pageUrl,
                image: product.images?.map((img) => `${SITE_URL}${img.src}`),
                touristType: ["Couples", "Families", "Adventure Travelers", "International Tourists"],
                itinerary: Array.isArray(product.itineraryData)
                    ? product.itineraryData.map((it) => ({
                          "@type": "TouristAttraction",
                          name: it.title,
                          description: it.desc,
                      }))
                    : undefined,
                provider: {
                    "@type": "TravelAgency",
                    name: `${COMPANY_NAME} (${LEGAL_ENTITY})`,
                    url: SITE_URL,
                    telephone: ADMIN_WHATSAPP_DISPLAY,
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Jl. Mangut No.19, Carangsari, Kec. Petang",
                        addressLocality: "Badung",
                        addressRegion: "Bali",
                        postalCode: "80353",
                        addressCountry: "ID",
                    },
                },
                offers: {
                    "@type": "AggregateOffer",
                    url: pageUrl,
                    priceCurrency: "IDR",
                    lowPrice: low || 150000,
                    highPrice: high || low || 150000,
                    availability: "https://schema.org/InStock",
                },
                aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.9",
                    reviewCount: "280",
                    bestRating: "5",
                    worstRating: "1",
                },
            },
            ...(Array.isArray(product.faqData) && product.faqData.length > 0
                ? [
                      {
                          "@type": "FAQPage",
                          mainEntity: product.faqData.map((faq) => ({
                              "@type": "Question",
                              name: faq.title,
                              acceptedAnswer: {
                                  "@type": "Answer",
                                  text: faq.desc,
                              },
                          })),
                      },
                  ]
                : []),
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd),
                }}
            />
            <ProductDetailPage data={product} type={type} />
        </>
    );
}
