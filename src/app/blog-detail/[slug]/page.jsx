import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { HiChevronRight } from "react-icons/hi";
import { FiMapPin, FiCheckCircle } from "react-icons/fi";
import { MdStar, MdArrowForward } from "react-icons/md";

import Navbar from "../../components/navbar";
import Blogs from "../../components/blogs";
import BlogSidebar from "../../components/blog-sidebar";
import Footer from "../../components/footer";
import Switcher from "../../components/switcher";

import { blogData, allPackages } from "../../data/data";
import { SITE_URL, COMPANY_NAME, toUsd } from "@/lib/config";

// Helper: Render inline markdown links [Anchor Text](/tours/...) as Next.js <Link>
function renderTextWithInternalLinks(text) {
    if (!text || typeof text !== "string") return text;
    const parts = [];
    const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push(text.slice(lastIndex, match.index));
        }
        const anchor = match[1];
        const href = match[2];
        parts.push(
            <Link
                key={`${href}-${match.index}`}
                href={href}
                className="text-[#397A3D] font-semibold underline decoration-[#397A3D]/40 underline-offset-2 hover:decoration-[#397A3D] hover:text-[#0B472D] transition"
            >
                {anchor}
            </Link>
        );
        lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }

    return parts.length > 0 ? parts : text;
}

export function generateStaticParams() {
    return blogData.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = blogData.find((item) => item.slug === slug);
    if (!post) {
        return { title: "Blog Not Found" };
    }
    const url = `${SITE_URL}/blog-detail/${post.slug}`;
    return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: url },
        openGraph: {
            title: post.title,
            description: post.excerpt,
            url,
            siteName: COMPANY_NAME,
            images: [{ url: `${SITE_URL}${post.image}`, width: 1200, height: 630, alt: post.title }],
            type: "article",
        },
    };
}

export default async function BlogDetail({ params }) {
    const { slug } = await params;
    const data = blogData.find((item) => item.slug === slug);

    if (!data) {
        notFound();
    }

    const packageBySlug = Object.fromEntries(
        allPackages.map((p) => [p.slug, { ...p, approxUsd: toUsd(p.rawPrice) }])
    );

    const recommendedPackages = (data.relatedSlugs || [])
        .map((s) => packageBySlug[s])
        .filter(Boolean);

    const postUrl = `${SITE_URL}/blog-detail/${data.slug}`;
    const blogJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                    { "@type": "ListItem", position: 2, name: "Travel Blogs", item: `${SITE_URL}/blogs` },
                    { "@type": "ListItem", position: 3, name: data.title, item: postUrl },
                ],
            },
            {
                "@type": "BlogPosting",
                headline: data.title,
                description: data.excerpt,
                image: `${SITE_URL}${data.image}`,
                author: { "@type": "Organization", name: data.author || COMPANY_NAME },
                publisher: {
                    "@type": "Organization",
                    name: COMPANY_NAME,
                    logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-rubt-dark.png` },
                },
                mainEntityOfPage: postUrl,
            },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative w-full py-32 md:py-36 overflow-hidden">
                <Image
                    src={data.image}
                    alt={data.title}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/75 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10">
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wider font-bold text-white max-w-4xl mx-auto">
                            {data.title}
                        </h1>
                    </div>
                </div>

                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/60 hover:text-white">
                            <Link href="/">Home</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/60 hover:text-white">
                            <Link href="/blogs">Blogs</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white" aria-current="page">
                            Article
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative md:py-20 py-14">
                <div className="container">
                    <div className="grid md:grid-cols-12 grid-cols-1 gap-8">
                        <div className="lg:col-span-8 md:col-span-6">
                            <article className="relative overflow-hidden rounded-xl shadow-xs border border-slate-100 dark:border-gray-800 bg-white dark:bg-slate-900">
                                <Image
                                    src={data.image}
                                    width={900}
                                    height={540}
                                    sizes="(max-width: 768px) 100vw, 66vw"
                                    className="w-full h-auto object-cover"
                                    alt={data.title}
                                />

                                <div className="p-6 md:p-8 space-y-4">
                                    {data.content.map((item, index) => {
                                        switch (item.type) {
                                            case "heading":
                                                return (
                                                    <h2 key={index} className="text-xl md:text-2xl font-semibold mt-7 text-slate-900 dark:text-white">
                                                        {item.text}
                                                    </h2>
                                                );

                                            case "paragraph":
                                                return (
                                                    <p key={index} className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                                                        {renderTextWithInternalLinks(item.text)}
                                                    </p>
                                                );

                                            case "quote":
                                                return (
                                                    <blockquote
                                                        key={index}
                                                        className="italic border-x-4 border-[#397A3D] rounded-ss-xl rounded-ee-xl p-5 my-6 text-slate-600 dark:text-slate-300 bg-emerald-50/50 dark:bg-slate-800"
                                                    >
                                                        &ldquo;{item.text}&rdquo;
                                                    </blockquote>
                                                );

                                            case "list":
                                                return (
                                                    <ul key={index} className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-2">
                                                        {item.items.map((listItem, i) => (
                                                            <li key={i} className="leading-relaxed">
                                                                {renderTextWithInternalLinks(listItem)}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                );

                                            case "tour_cta": {
                                                const ctaPkg = packageBySlug[item.slug];
                                                if (!ctaPkg) return null;
                                                return (
                                                    <div
                                                        key={index}
                                                        className="my-7 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-[#0B472D]/5 via-[#397A3D]/10 to-[#0B472D]/5 border border-[#397A3D]/30 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                                                    >
                                                        <Link href={ctaPkg.route} className="relative w-full sm:w-36 h-40 sm:h-28 rounded-lg overflow-hidden shrink-0 block">
                                                            <Image
                                                                src={ctaPkg.image}
                                                                alt={ctaPkg.title}
                                                                fill
                                                                sizes="(max-width: 640px) 100vw, 150px"
                                                                className="object-cover hover:scale-105 duration-300"
                                                            />
                                                        </Link>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                                <span className="inline-block bg-[#397A3D] text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded">
                                                                    {item.badge || "Recommended Tour"}
                                                                </span>
                                                                <span className="inline-flex items-center gap-0.5 text-amber-500 text-xs font-semibold">
                                                                    <MdStar className="text-sm" /> 4.9 Verified
                                                                </span>
                                                            </div>
                                                            <Link href={ctaPkg.route} className="text-lg font-bold text-slate-900 dark:text-white hover:text-[#397A3D] block">
                                                                {ctaPkg.title}
                                                            </Link>
                                                            {item.note && (
                                                                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                                                                    {item.note}
                                                                </p>
                                                            )}
                                                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                                                <div>
                                                                    <span className="text-xs text-slate-500">From </span>
                                                                    <span className="text-base font-bold text-[#397A3D]">
                                                                        IDR {ctaPkg.amount}
                                                                    </span>
                                                                    {ctaPkg.approxUsd > 0 && (
                                                                        <span className="text-xs text-slate-500 font-medium ms-1">
                                                                            (~${ctaPkg.approxUsd} USD)
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <Link
                                                                    href={ctaPkg.route}
                                                                    className="py-2 px-4 inline-flex items-center gap-1.5 text-xs font-semibold bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md shadow-xs transition"
                                                                >
                                                                    <span>View Itinerary &amp; Book</span>
                                                                    <MdArrowForward size={15} />
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            }

                                            default:
                                                return null;
                                        }
                                    })}
                                </div>
                            </article>

                            {/* End-of-Article Recommended Tour Cards Grid */}
                            {recommendedPackages.length > 0 && (
                                <div className="mt-10 p-6 md:p-8 rounded-xl bg-gray-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-gray-800">
                                    <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                                        <div>
                                            <span className="text-xs uppercase tracking-wider font-bold text-[#397A3D] flex items-center gap-1.5">
                                                <FiCheckCircle className="size-3.5" />
                                                <span>Ready to Experience Bali?</span>
                                            </span>
                                            <h2 className="text-xl md:text-2xl font-bold mt-1">
                                                Recommended Tours Mentioned in This Guide
                                            </h2>
                                        </div>
                                        <Link
                                            href="/packages"
                                            className="text-sm font-semibold text-[#397A3D] hover:text-[#0B472D] inline-flex items-center gap-1"
                                        >
                                            <span>All 21 Packages</span>
                                            <MdArrowForward size={16} />
                                        </Link>
                                    </div>

                                    <div className="grid sm:grid-cols-3 grid-cols-1 gap-5">
                                        {recommendedPackages.map((pkg) => (
                                            <div
                                                key={pkg.slug}
                                                className="group rounded-lg bg-white dark:bg-slate-900 shadow-xs border border-slate-100 dark:border-gray-800 overflow-hidden flex flex-col justify-between"
                                            >
                                                <div>
                                                    <Link href={pkg.route} className="relative block aspect-[16/10] overflow-hidden">
                                                        <Image
                                                            src={pkg.image}
                                                            alt={pkg.title}
                                                            fill
                                                            sizes="(max-width: 768px) 100vw, 25vw"
                                                            className="object-cover group-hover:scale-105 duration-500"
                                                        />
                                                    </Link>
                                                    <div className="p-4 pb-0">
                                                        <p className="text-[11px] text-slate-400 flex items-center gap-1 mb-1">
                                                            <FiMapPin className="text-[#397A3D] size-3 shrink-0" />
                                                            <span className="truncate">{pkg.place}</span>
                                                        </p>
                                                        <Link
                                                            href={pkg.route}
                                                            className="text-sm font-bold text-slate-900 dark:text-white hover:text-[#397A3D] line-clamp-2"
                                                        >
                                                            {pkg.title}
                                                        </Link>
                                                    </div>
                                                </div>
                                                <div className="p-4 pt-3 mt-3 border-t border-slate-100 dark:border-gray-800 flex items-end justify-between gap-2">
                                                    <div>
                                                        <span className="block text-[10px] text-slate-400">From</span>
                                                        <span className="text-sm font-bold text-[#397A3D] block leading-tight">
                                                            IDR {pkg.amount}
                                                        </span>
                                                        {pkg.approxUsd > 0 && (
                                                            <span className="text-[11px] text-slate-500">~${pkg.approxUsd} USD</span>
                                                        )}
                                                    </div>
                                                    <Link
                                                        href={pkg.route}
                                                        className="text-xs font-semibold text-[#397A3D] hover:text-[#0B472D] inline-flex items-center gap-0.5 shrink-0"
                                                    >
                                                        <span>Book</span>
                                                        <MdArrowForward size={14} />
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <BlogSidebar
                            author={data.author}
                            date={data.date}
                            recommendedPackages={recommendedPackages}
                        />
                    </div>
                </div>

                <Blogs excludeSlug={data.slug} />
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
