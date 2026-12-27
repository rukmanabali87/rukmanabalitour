import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { HiChevronRight } from "react-icons/hi";
import { FiMapPin, FiCheckCircle, FiShield } from "react-icons/fi";
import { MdStar, MdArrowForward } from "react-icons/md";

import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import Switcher from "@/app/components/switcher";
import Client from "@/app/components/client";
import ProductDetailFaq from "@/app/components/faq/product-detail-faq";
import { allPackages } from "@/app/data/data";
import { SITE_URL, COMPANY_NAME, toUsd } from "@/lib/config";

const HUB_CONFIG = {
    tours: {
        label: "Tours",
        h1: "Private Bali Day Tours with Local Driver",
        badge: "100% Private AC Vehicle • Flexible Schedule",
        seoTitle: "Private Bali Day Tours with English-Speaking Driver",
        metaDesc: "Book private Bali day tours & Nusa Penida trips from IDR 109.000 (~$6). English-speaking local drivers, custom routes & Pay on the Spot!",
        heroImage: "/images/tours/nusa-penida-day-tour/1.webp",
        introHeading: "Explore Bali & Nusa Penida at Your Own Pace",
        introParagraphs: [
            "Discover the best of the Island of the Gods with our private Bali day tours led by friendly, English-speaking Balinese drivers. From dramatic cliffside viewpoints on Nusa Penida and sunset Kecak performances at Uluwatu Temple to emerald rice terraces in Ubud and the iconic Gates of Heaven at Lempuyang, every itinerary is crafted for comfort and zero rush.",
            "Unlike crowded big-bus group excursions, Rukmana Bali Tour operates private air-conditioned cars and minivans tailored to your group size (1–15 travelers). Choose between flexible Transport-Only car charters or All-Inclusive packages with fast boat tickets and attraction entry fees—with both instant online checkout and Pay on the Spot available.",
        ],
        faqs: [
            { id: 1, title: "Are all Bali day tours private for just our group?", desc: "Yes. Every mainland Bali tour and private car charter is 100% private for you and your travel companions—you will never be combined with strangers in the vehicle." },
            { id: 2, title: "Can we customize the stops or departure time during a day tour?", desc: "Absolutely. Our English-speaking local drivers are happy to adjust pick-up times and fine-tune stops within the same region so you can travel at a relaxed pace." },
            { id: 3, title: "How does Pay on the Spot work for Bali day tours?", desc: "Simply select your date, number of travelers, and click Book Now • Pay on the Spot. Your reservation is confirmed via WhatsApp with no upfront deposit, and you pay cash directly to your driver on tour day." },
        ],
    },
    activities: {
        label: "Activities",
        h1: "Best Bali Adventure & Water Activities",
        badge: "Certified Guides • Safety Gear Included",
        seoTitle: "Bali Adventure Activities – Ubud ATV, Rafting & Snorkeling",
        metaDesc: "Book top Bali adventure activities from IDR 247.000 (~$13): Ubud ATV quad bike, Ayung rafting, Mount Batur sunrise trek & snorkeling!",
        heroImage: "/images/activities/bali-quad-atv/1.webp",
        introHeading: "Thrilling Outdoor & Marine Experiences Across Bali",
        introParagraphs: [
            "Turn your Bali holiday into an unforgettable adventure with our curated outdoor and marine activities. Ride through jungle tunnels and mud tracks on an Ubud Quad ATV, conquer lush river rapids on Ayung River white water rafting, hike to the volcanic summit on Mount Batur sunrise trekking, or leap down natural rock slides at Aling-Aling Waterfall.",
            "Prefer Bali’s crystal-clear ocean waters? Dive the world-famous USAT Liberty shipwreck in Tulamben, snorkel vibrant coral gardens at Blue Lagoon Padang Bai, or try Sea Walker and Tanjung Benoa water sports. All packages include professional instructors, safety equipment, and optional private hotel transfers.",
        ],
        faqs: [
            { id: 1, title: "Do beginners need prior experience for Ubud ATV, Rafting, or Blue Lagoon Snorkeling?", desc: "No prior experience is needed. Every activity includes a full safety briefing, certified local instructors/guides, and complete safety equipment (helmets, life jackets, or snorkeling gear)." },
            { id: 2, title: "Is hotel pick-up and drop-off available for adventure activities?", desc: "Yes! Most activities offer convenient private hotel transfer options from Ubud, Kuta, Seminyak, Canggu, Sanur, Jimbaran, and Nusa Dua—or a lower Meet-at-Venue rate if you already have transport." },
            { id: 3, title: "What should we bring for ATV, rafting, or waterfall activities?", desc: "We recommend bringing a change of dry clothes, swimwear, waterproof sandals or sports shoes, sunscreen, and a small bag for wet gear. Lockers, showers, and towels are available at our partner basecamps." },
        ],
    },
    tickets: {
        label: "Tickets",
        h1: "Bali Attraction Tickets with Private Hotel Transfer",
        badge: "Skip Ticket Hassle • Door-to-Door Transfer",
        seoTitle: "Bali Attraction Tickets & Family Park Passes with Transfer",
        metaDesc: "Book official Bali attraction tickets like Bali Bird Park with private round-trip hotel transfer included. Easy online or Pay on the Spot!",
        heroImage: "/images/tickets/bali-bird-park-ticket/1.jpg",
        introHeading: "Hassle-Free Entry Passes + Private Driver Included",
        introParagraphs: [
            "Visiting Bali’s top family parks and wildlife attractions is easiest when your entry tickets and private round-trip hotel transfers are bundled together. No haggling for return taxis outside the park gates—your dedicated Rukmana Bali Tour driver picks you up at your hotel lobby, waits comfortably while you enjoy the shows, and brings you safely back.",
            "Browse our featured attraction ticket package below, or combine your park visit with nearby Ubud cultural highlights and private car hire.",
        ],
        faqs: [
            { id: 1, title: "Does the Bali Bird Park ticket package already include hotel transfer?", desc: "Yes! Our Bali Bird Park Ticket package includes official park admission, access to daily bird shows and feeding sessions, plus private round-trip AC car transfer from your Bali hotel." },
            { id: 2, title: "Can we combine Bali Bird Park with Ubud sightseeing on the same day?", desc: "Yes—since Bali Bird Park is located in Gianyar on the way to Ubud, you can message our team via WhatsApp at checkout to add nearby stops like Celuk Silver Village, Tegenungan Waterfall, or Ubud Monkey Forest." },
        ],
    },
};

const VALID_HUBS = Object.keys(HUB_CONFIG);

const CATEGORY_PILLS = [
    { label: "All Packages (21)", href: "/packages", key: "all" },
    { label: "Day Tours (10)", href: "/tours", key: "tours" },
    { label: "Adventure Activities (10)", href: "/activities", key: "activities" },
    { label: "Attraction Tickets (1)", href: "/tickets", key: "tickets" },
];

export function generateStaticParams() {
    return VALID_HUBS.map((type) => ({ type }));
}

export async function generateMetadata({ params }) {
    const { type } = await params;
    const hub = HUB_CONFIG[type];
    if (!hub) return { title: "Page Not Found" };
    const url = `${SITE_URL}/${type}`;
    return {
        title: hub.seoTitle,
        description: hub.metaDesc,
        alternates: { canonical: url },
        openGraph: {
            title: `${hub.seoTitle} | ${COMPANY_NAME}`,
            description: hub.metaDesc,
            url,
            siteName: COMPANY_NAME,
            images: [{ url: `${SITE_URL}${hub.heroImage}`, width: 1200, height: 630, alt: hub.h1 }],
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: `${hub.seoTitle} | ${COMPANY_NAME}`,
            description: hub.metaDesc,
            images: [`${SITE_URL}${hub.heroImage}`],
        },
    };
}

export default async function CategoryHubPage({ params }) {
    const { type } = await params;
    const hub = HUB_CONFIG[type];
    if (!hub) return notFound();

    const items = allPackages
        .filter((pkg) => pkg.category === type)
        .map((pkg) => ({ ...pkg, approxUsd: toUsd(pkg.rawPrice) }));

    const otherPopular = items.length < 3
        ? allPackages.filter((pkg) => pkg.category !== type).slice(0, 3).map((pkg) => ({ ...pkg, approxUsd: toUsd(pkg.rawPrice) }))
        : [];

    const hubUrl = `${SITE_URL}/${type}`;
    const hubJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                    { "@type": "ListItem", position: 2, name: hub.h1, item: hubUrl },
                ],
            },
            {
                "@type": "CollectionPage",
                "@id": `${hubUrl}#collection`,
                name: hub.h1,
                description: hub.metaDesc,
                url: hubUrl,
                mainEntity: {
                    "@type": "ItemList",
                    numberOfItems: items.length,
                    itemListElement: items.map((pkg, idx) => ({
                        "@type": "ListItem",
                        position: idx + 1,
                        name: pkg.title,
                        url: `${SITE_URL}${pkg.route}`,
                    })),
                },
            },
            ...(hub.faqs.length > 0 ? [{
                "@type": "FAQPage",
                mainEntity: hub.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.title,
                    acceptedAnswer: { "@type": "Answer", text: f.desc },
                })),
            }] : []),
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }} />
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />

            <section className="relative w-full py-32 md:py-36 overflow-hidden">
                <Image src={hub.heroImage} alt={hub.h1} fill priority sizes="100vw" className="object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/75 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-6 text-center mt-10">
                        <div className="flex justify-center mb-3">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold backdrop-blur-xs">
                                <FiShield className="size-3.5 text-[#DEA243]" />
                                <span>{hub.badge}</span>
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wide font-bold text-white max-w-3xl mx-auto">{hub.h1}</h1>
                    </div>
                </div>
                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/60 hover:text-white"><Link href="/">Rukmana Bali Tour</Link></li>
                        <li className="inline-block text-base text-white/50 mx-0.5"><HiChevronRight className="text-xl inline-block align-middle" /></li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white" aria-current="page">{hub.label}</li>
                    </ul>
                </div>
            </section>

            <section className="relative md:py-16 py-12">
                <div className="container relative">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-100 dark:border-gray-800">
                        <div className="flex flex-wrap gap-2">
                            {CATEGORY_PILLS.map((pill) => {
                                const isActive = pill.key === type;
                                return (
                                    <Link key={pill.key} href={pill.href} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${isActive ? "bg-[#397A3D] text-white shadow" : "bg-gray-100 hover:bg-gray-200 text-slate-700"}`}>
                                        {pill.label}
                                    </Link>
                                );
                            })}
                        </div>
                        <span className="text-sm text-slate-500 font-medium"><strong>{items.length}</strong> available {hub.label.toLowerCase()}</span>
                    </div>

                    <div className="max-w-4xl mt-8 mb-10">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{hub.introHeading}</h2>
                        <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                            {hub.introParagraphs.map((p, idx) => <p key={idx}>{p}</p>)}
                        </div>
                        <div className="flex flex-wrap gap-4 mt-4 text-xs font-semibold text-[#0B472D]">
                            <span className="inline-flex items-center gap-1.5"><FiCheckCircle className="text-[#397A3D]" /> Transparent Rates in IDR &amp; USD</span>
                            <span className="inline-flex items-center gap-1.5"><FiCheckCircle className="text-[#397A3D]" /> Pay Online or Pay on the Spot</span>
                            <span className="inline-flex items-center gap-1.5"><FiCheckCircle className="text-[#397A3D]" /> Free Cancellation (&gt;12h Notice)</span>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                        {items.map((item) => (
                            <div key={item.id} className="group rounded-lg shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 flex flex-col justify-between overflow-hidden border border-slate-100 dark:border-gray-800">
                                <div>
                                    <div className="relative overflow-hidden aspect-[16/10]">
                                        <Link href={item.route} className="block w-full h-full">
                                            <Image src={item.image} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-center group-hover:scale-105 duration-500" alt={item.title} />
                                        </Link>
                                        {item.tagText && (
                                            <div className="absolute top-3 start-3"><span className="bg-[#397A3D] text-white text-xs px-2.5 py-1 font-semibold rounded-md shadow">{item.tagText}</span></div>
                                        )}
                                    </div>
                                    <div className="p-5 pb-0">
                                        <p className="flex items-center text-slate-400 text-sm font-medium mb-2"><FiMapPin className="text-[#397A3D] size-4 me-1.5 shrink-0" /><span>{item.place}</span></p>
                                        <Link href={item.route} className="text-lg font-semibold hover:text-[#397A3D] duration-300 block">{item.title}</Link>
                                        <div className="flex items-center mt-2">
                                            <ul className="flex items-center text-amber-400 list-none">
                                                {[...Array(5)].map((_, i) => <li key={i} className="inline-flex items-center"><MdStar className="text-base" /></li>)}
                                                <li className="text-slate-600 dark:text-slate-300 text-xs font-medium ms-1.5">4.9 (Verified)</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-5 pt-4 mt-4 flex justify-between items-end border-t border-slate-100 dark:border-gray-800">
                                    <div>
                                        <span className="block text-xs text-slate-400">From</span>
                                        <h3 className="text-lg font-bold text-[#397A3D] leading-tight">IDR {item.amount}</h3>
                                        {item.approxUsd > 0 && <span className="text-xs text-slate-500 font-medium">~${item.approxUsd} USD / pax</span>}
                                    </div>
                                    <Link href={item.route} className="inline-flex items-center gap-1 text-sm font-semibold text-[#397A3D] hover:text-[#0B472D]"><span>View Details</span><MdArrowForward size={17} /></Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {otherPopular.length > 0 && (
                        <div className="mt-14 pt-10 border-t border-slate-100 dark:border-gray-800">
                            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold">Combine With Our Top Bali Tours &amp; Adventures</h2>
                                    <p className="text-slate-400 text-sm mt-1">Make the most of your Bali holiday by pairing attraction tickets with these popular day experiences.</p>
                                </div>
                                <Link href="/packages" className="text-sm font-semibold text-[#397A3D] inline-flex items-center gap-1"><span>View All 21 Packages</span><MdArrowForward size={16} /></Link>
                            </div>
                            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                                {otherPopular.map((item) => (
                                    <div key={item.id} className="group rounded-lg shadow-xs bg-gray-50 dark:bg-slate-900 flex flex-col justify-between overflow-hidden border border-slate-100 dark:border-gray-800">
                                        <div>
                                            <Link href={item.route} className="relative block aspect-[16/10] overflow-hidden">
                                                <Image src={item.image} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 duration-500" alt={item.title} />
                                            </Link>
                                            <div className="p-4 pb-0">
                                                <p className="text-xs text-slate-400 flex items-center gap-1 mb-1"><FiMapPin className="text-[#397A3D] size-3.5" /> {item.place}</p>
                                                <Link href={item.route} className="text-base font-semibold hover:text-[#397A3D] block">{item.title}</Link>
                                            </div>
                                        </div>
                                        <div className="p-4 pt-3 mt-3 border-t border-slate-200/60 flex justify-between items-end">
                                            <div>
                                                <span className="text-sm font-bold text-[#397A3D] block">From IDR {item.amount}</span>
                                                {item.approxUsd > 0 && <span className="text-xs text-slate-500">~${item.approxUsd} USD</span>}
                                            </div>
                                            <Link href={item.route} className="text-xs font-semibold text-[#397A3D] inline-flex items-center gap-1"><span>Explore</span> <MdArrowForward size={14} /></Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {hub.faqs.length > 0 && (
                        <div className="max-w-3xl mx-auto mt-16 pt-12 border-t border-slate-100 dark:border-gray-800">
                            <h2 className="text-2xl font-bold text-center mb-2">Frequently Asked Questions — Bali {hub.label}</h2>
                            <p className="text-slate-400 text-sm text-center mb-6">Common questions from travelers booking our {hub.label.toLowerCase()} in Bali.</p>
                            <ProductDetailFaq items={hub.faqs} />
                        </div>
                    )}
                </div>

                <Client />
            </section>

            <Footer />
            <Switcher />
        </>
    );
}
