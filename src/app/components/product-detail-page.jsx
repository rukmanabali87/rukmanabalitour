import React from "react";
import Link from "next/link";
import Image from "next/image";

import Navbar from "@/app/components/navbar";
import DetailSidebar from "@/app/components/detail-sidebar";
import Footer from "@/app/components/footer";
import Switcher from "@/app/components/switcher";
import RelatedPackages from "@/app/components/related-packages";
import { FiMapPin, FiClock, FiUsers, FiGlobe, FiDollarSign, FiActivity, FiShield } from "react-icons/fi";
import { HiChevronRight } from "react-icons/hi";

import ProductImage from "@/app/components/product-image";
import ProductDetailFaq from "@/app/components/faq/product-detail-faq";
import ProductHighlights from "@/app/components/product-highlights";
import ProductItinerary from "@/app/components/product-itinerary";
import ProductInclusions from "@/app/components/product-inclusions";
import Client from "@/app/components/client";
import { productPrices } from "@/app/data/price";
import { getPriceBoundsFromMap, toUsd } from "@/lib/config";

export default function ProductDetailPage({ data, type }) {
    const iconMap = {
        clock: FiClock,
        users: FiUsers,
        globe: FiGlobe,
        dollar: FiDollarSign,
        activity: FiActivity,
    };

    const descriptionHeadingMap = {
        tours: "Tour Description",
        activities: "Activity Description",
        tickets: "Ticket Information",
    };

    const highlightHeadingMap = {
        tours: "Tour Highlights",
        activities: "Activity Highlights",
        tickets: "Ticket Highlights",
    };

    const itineraryHeadingMap = {
        tours: "Tour Itinerary",
        activities: "Activity Itinerary",
        tickets: "Ticket Schedule & Info",
    };

    const descriptionHeading = descriptionHeadingMap[type] || "Description";
    const highlightHeading = highlightHeadingMap[type] || "Highlights";
    const itineraryHeading = itineraryHeadingMap[type] || "Itinerary";

    const {
        slug,
        productData,
        images,
        tourDetailAbout,
        highlightsData,
        itineraryData,
        inclusionsData,
        faqData,
    } = data;

    const { low: lowestPrice } = getPriceBoundsFromMap(productPrices, slug);
    const approxLowestUsd = toUsd(lowestPrice);

    return (
        <div className="pb-20 md:pb-0">
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />

            <section className="relative table w-full items-center py-32 md:py-36 bg-center bg-no-repeat bg-cover">
                <div className="absolute inset-0 -z-20">
                    <Image
                        src={images[0].src}
                        alt={images[0].alt || productData.title}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                </div>

                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/70 to-slate-900"></div>

                <div className="container relative">
                    <div className="grid grid-cols-1 pb-6 text-center mt-10">
                        <div className="flex flex-wrap items-center justify-center gap-2 mx-auto mb-3">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold backdrop-blur-xs">
                                <FiShield className="size-3.5 text-[#DEA243]" />
                                <span>Trusted Local Operator • Pay on the Spot Available</span>
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wide font-bold text-white">
                            {productData.title}
                        </h1>
                    </div>
                </div>

                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold text-white/60 hover:text-white">
                            <Link href="/">Home</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white/60 hover:text-white">
                            <Link href={`/packages?category=${type}`}>{type}</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white">
                            {productData.title}
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative md:py-20 py-12">
                <div className="container relative">
                    <div className="grid md:grid-cols-12 grid-cols-1 gap-8">
                        <div className="lg:col-span-8 md:col-span-7">
                            <ProductImage images={images} />

                            <h2 className="text-2xl font-bold mt-6">{productData.title}</h2>

                            <p className="flex items-center text-slate-500 font-medium mt-2">
                                <FiMapPin className="size-4 me-1.5 text-[#397A3D]" />
                                {productData.place}
                            </p>

                            <ul className="list-none flex flex-wrap gap-x-6 gap-y-4 mt-5 pb-6 border-b border-slate-100 dark:border-gray-800">
                                {tourDetailAbout?.map((item, index) => {
                                    const Icon = iconMap[item.icon];
                                    const isPriceItem = item.icon === 'dollar' && lowestPrice > 0;
                                    const displayValue = isPriceItem
                                        ? `From IDR ${lowestPrice.toLocaleString("id-ID")}${approxLowestUsd > 0 ? ` (~$${approxLowestUsd})` : ""}`
                                        : item.title;

                                    return (
                                        <li key={index} className="inline-flex items-center">
                                            {Icon && <Icon className="size-6 stroke-[1.5] text-[#397A3D] shrink-0" />}
                                            <div className="ms-3">
                                                <p className="font-semibold text-sm">{item.name}</p>
                                                <span className="text-slate-500 font-medium text-sm">
                                                    {displayValue}
                                                </span>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>

                            <div className="mt-6 md:hidden">
                                <a
                                    href="#sidebar"
                                    className="w-full py-2.5 px-5 block text-center font-semibold tracking-wide align-middle duration-300 text-base bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md shadow"
                                >
                                    Check Price &amp; Book Now
                                </a>
                            </div>

                            <div className="mt-6">
                                <h3 className="text-lg font-semibold">{descriptionHeading}:</h3>
                                {productData.desc.map((text, index) => (
                                    <p
                                        key={index}
                                        className={`text-slate-500 leading-relaxed ${index === 0 ? "mt-4" : "mt-3"}`}
                                    >
                                        {text}
                                    </p>
                                ))}
                            </div>

                            {Array.isArray(highlightsData) && highlightsData.length > 0 && (
                                <div className="mt-8">
                                    <h3 className="text-lg font-semibold mb-5">{highlightHeading}:</h3>
                                    <ProductHighlights items={highlightsData} />
                                </div>
                            )}

                            {Array.isArray(itineraryData) && itineraryData.length > 0 && (
                                <div className="mt-8">
                                    <h3 className="text-lg font-semibold">{itineraryHeading}:</h3>
                                    <ProductItinerary items={itineraryData} />
                                </div>
                            )}

                            <ProductInclusions items={inclusionsData} />

                            {Array.isArray(faqData) && faqData.length > 0 && (
                                <div className="mt-8">
                                    <h3 className="text-lg font-semibold">Frequently Asked Questions:</h3>
                                    <ProductDetailFaq items={faqData} />
                                </div>
                            )}
                        </div>

                        <div id="sidebar" className="lg:col-span-4 md:col-span-5 scroll-mt-24">
                            <DetailSidebar slug={slug} title={productData.title} />
                        </div>
                    </div>
                </div>

                <Client />
                <RelatedPackages currentSlug={slug} currentCategory={type} />
            </section>

            {/* Mobile Sticky Bottom Booking Bar */}
            <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white border-t border-slate-200 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
                <div>
                    <span className="block text-[11px] text-slate-400 leading-none">Starting from</span>
                    <span className="text-base font-bold text-[#397A3D]">
                        IDR {lowestPrice.toLocaleString("id-ID")}
                    </span>
                    {approxLowestUsd > 0 && (
                        <span className="text-xs text-slate-500 ms-1">(~${approxLowestUsd})</span>
                    )}
                </div>
                <a
                    href="#sidebar"
                    className="py-2.5 px-5 bg-[#397A3D] hover:bg-[#0B472D] text-white text-sm font-semibold rounded-md shadow shrink-0"
                >
                    Book Now
                </a>
            </div>

            <Footer />
            <Switcher />
        </div>
    );
}
