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
        return {
            title: "Page Not Found",
            description: "The requested page does not exist.",
        };
    }

    const product = DATA_MAP[type].find((item) => item.slug === slug);

    if (!product) {
        return {
            title: "Page Not Found",
            description: "The requested page does not exist.",
        };
    }

    const { low } = getPriceBoundsFromMap(productPrices, product.slug);
    const approxUsd = toUsd(low);
    const pricePhrase = low > 0
        ? ` from IDR ${low.toLocaleString("id-ID")}${approxUsd > 0 ? ` (~$${approxUsd} USD)` : ""}`
        : "";

    const firstParagraph = product.productData.desc?.[0] || "";
    const baseSummary = firstParagraph.length > 105
        ? firstParagraph.substring(0, 102).trim() + "..."
        : firstParagraph;

    const metaDescription = `Book ${product.productData.title}${pricePhrase} with Rukmana Bali Tour. ${baseSummary} Pay Online or Pay on the Spot!`;
    const pageUrl = `${SITE_URL}/${type}/${product.slug}`;

    return {
        title: product.productData.title,
        description: metaDescription,
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: `${product.productData.title} | ${COMPANY_NAME}`,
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
            title: `${product.productData.title} | ${COMPANY_NAME}`,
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
