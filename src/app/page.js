import Image from "next/image";
import Link from "next/link";

import Tagline from "./components/tagline";
import Navbar from "./components/navbar";
import Search from "./components/search";
import About from "./components/about";
import Client from "./components/client";
import Blogs from "./components/blogs";
import Footer from "./components/footer";
import Switcher from "./components/switcher";
import WhyChooseUs from "./components/why-choose-us";
import LazyHeroVideo from "./components/lazy-hero-video";
import { FiMapPin } from "react-icons/fi";
import { MdStar, MdArrowForward } from "react-icons/md";

import { allPackages } from "@/app/data/data";
import {
    SITE_URL,
    COMPANY_NAME,
    LEGAL_ENTITY,
    ADMIN_WHATSAPP_DISPLAY,
    ADMIN_EMAIL,
    toUsd,
    TRIPADVISOR_REVIEW_URL,
} from "@/lib/config";

export const topTourPackages = allPackages.slice(0, 6);

export default function Home() {
    const homeJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "TravelAgency",
                "@id": `${SITE_URL}/#organization`,
                name: COMPANY_NAME,
                legalName: LEGAL_ENTITY,
                url: SITE_URL,
                logo: `${SITE_URL}/images/logo-rubt-dark.png`,
                image: `${SITE_URL}/images/bg/10.webp`,
                telephone: ADMIN_WHATSAPP_DISPLAY,
                email: ADMIN_EMAIL,
                priceRange: "$$",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Jl. Mangut No.19, Carangsari, Kec. Petang",
                    addressLocality: "Badung",
                    addressRegion: "Bali",
                    postalCode: "80353",
                    addressCountry: "ID",
                },
                sameAs: [
                    TRIPADVISOR_REVIEW_URL,
                    "https://www.instagram.com/rukmanabalitour/",
                    "https://www.facebook.com/rukmanabalitour",
                    "https://www.tiktok.com/@rukmanabalitour",
                ],
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: SITE_URL,
                name: COMPANY_NAME,
                publisher: { "@id": `${SITE_URL}/#organization` },
                potentialAction: {
                    "@type": "SearchAction",
                    target: `${SITE_URL}/packages?q={search_term_string}`,
                    "query-input": "required name=search_term_string",
                },
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
            />
            <Tagline />
            <Navbar navclass="defaultscroll is-sticky tagline-height" navlight={true} manuclass="!justify-end nav-light" />

            <section className="relative w-full min-h-[100svh] md:h-screen overflow-hidden">
                <div className="absolute inset-0 -z-20">
                    <Image
                        src="/images/bg/10.webp"
                        alt="Explore Bali with Rukmana Bali Tour"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                </div>

                <LazyHeroVideo src="/videos/landing-page-home.mp4" poster="/images/bg/10.webp" />

                <div className="absolute inset-0 bg-slate-900/55 md:bg-slate-900/45"></div>
                <div className="container relative h-full flex items-start md:items-center pt-28 sm:pt-32 md:pt-0">
                    <div className="grid md:grid-cols-12 grid-cols-1 items-center w-full gap-6 md:gap-[30px]">
                        <div className="lg:col-span-8 md:col-span-7 text-center md:text-left">
                            <span className="inline-block text-xl sm:text-2xl md:text-3xl !font-dancing text-white mb-3">
                                Explore Bali&apos;s Wonders
                            </span>

                            <h1 className="font-bold text-white leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-5">
                                Escape the Ordinary, <br /> with Rukmana Bali Tour
                            </h1>

                            <p className="text-white/85 text-base sm:text-lg md:text-xl max-w-xl mx-auto md:mx-0 mb-6">
                                Private Bali day tours, Nusa Penida island trips, and thrilling adventure activities with trusted English-speaking local drivers.
                            </p>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                <Link
                                    href="/packages"
                                    className="py-3 px-6 inline-flex items-center gap-2 font-semibold tracking-wide bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md shadow-lg transition duration-300"
                                >
                                    <span>Explore Tour Packages</span>
                                    <MdArrowForward size={18} />
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-4 md:col-span-5 flex justify-center md:justify-end">
                            <a
                                href={TRIPADVISOR_REVIEW_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View Rukmana Bali Tour on TripAdvisor"
                                className="flex items-center h-full hover:scale-105 transition duration-300"
                            >
                                <Image
                                    src="/images/tripadvisor/1.png"
                                    alt="TripAdvisor Travelers' Choice Award – Rukmana Bali Tour"
                                    width={220}
                                    height={160}
                                    className="invert w-[140px] sm:w-[180px] md:w-[220px]"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative py-12 md:py-16 bg-gray-50 dark:bg-slate-800">
                <div className="container relative">
                    <Search />
                </div>
            </section>

            <section className="relative md:pb-24 pb-16 overflow-hidden">
                <About />

                <div className="container relative md:mt-24 mt-16">
                    <div className="grid grid-cols-1 pb-8 text-center">
                        <h2 className="mb-4 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">
                            Top Bali Tours &amp; Activities
                        </h2>

                        <p className="text-slate-400 max-w-xl mx-auto">
                            Discover our most popular Bali experiences — curated itineraries, transparent pricing, and instant online or Pay on the Spot booking.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-6 gap-6">
                        {topTourPackages.map((item) => {
                            const approxUsd = toUsd(item.rawPrice);
                            return (
                                <div className="group rounded-lg shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 flex flex-col justify-between overflow-hidden border border-slate-100 dark:border-gray-800" key={item.id}>
                                    <div>
                                        <div className="relative overflow-hidden aspect-[16/10]">
                                            <Link href={item.route} className="block w-full h-full">
                                                <Image
                                                    src={item.image}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                    className="object-cover object-center group-hover:scale-105 duration-500"
                                                    alt={item.title}
                                                />
                                            </Link>
                                            {item.tagText && (
                                                <div className="absolute top-3 start-3">
                                                    <span className="bg-[#397A3D] text-white text-xs px-2.5 py-1 font-semibold rounded-md shadow">
                                                        {item.tagText}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-5 pb-0">
                                            <p className="flex items-center text-slate-400 text-sm font-medium mb-2">
                                                <FiMapPin className="text-[#397A3D] size-4 me-1.5 shrink-0" />
                                                <span>{item.place}</span>
                                            </p>
                                            <Link
                                                href={item.route}
                                                className="text-lg font-semibold hover:text-[#397A3D] duration-300 ease-in-out block"
                                            >
                                                {item.title}
                                            </Link>

                                            <div className="flex items-center mt-2">
                                                <ul className="flex items-center text-amber-400 list-none">
                                                    {[...Array(5)].map((_, i) => (
                                                        <li key={i} className="inline-flex items-center">
                                                            <MdStar className="text-base" />
                                                        </li>
                                                    ))}
                                                    <li className="text-slate-600 dark:text-slate-300 text-xs font-medium ms-1.5">
                                                        4.9 (Verified)
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-5 pt-4 mt-4 flex justify-between items-end border-t border-slate-100 dark:border-gray-800">
                                        <div>
                                            <span className="block text-xs text-slate-400">From</span>
                                            <h5 className="text-lg font-bold text-[#397A3D] leading-tight">
                                                IDR {item.amount}
                                            </h5>
                                            {approxUsd > 0 && (
                                                <span className="text-xs text-slate-500 font-medium">
                                                    ~${approxUsd} USD / pax
                                                </span>
                                            )}
                                        </div>

                                        <Link
                                            href={item.route}
                                            className="inline-flex items-center gap-1 text-sm font-semibold text-[#397A3D] hover:text-[#0B472D]"
                                        >
                                            <span>View Details</span>
                                            <MdArrowForward size={17} />
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 text-center">
                        <Link
                            href="/packages"
                            className="py-2.5 px-6 inline-flex items-center gap-2 rounded-md border border-[#397A3D] text-[#397A3D] hover:bg-[#397A3D] hover:text-white font-semibold transition duration-300"
                        >
                            <span>View All 21 Bali Packages</span>
                            <MdArrowForward size={18} />
                        </Link>
                    </div>
                </div>

                <WhyChooseUs />
                <Client />
                <Blogs />
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
