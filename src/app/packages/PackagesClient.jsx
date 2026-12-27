'use client';

import Link from "next/link";
import Image from "next/image";
import Search from "../components/search";
import Navbar from "../components/navbar";
import { allPackages } from "../data/data";
import { toUsd } from "@/lib/config";
import { useSearchParams, useRouter } from "next/navigation";

import { FiMapPin, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { MdStar, MdArrowForward } from "react-icons/md";
import { HiChevronRight } from "react-icons/hi";
import Switcher from "../components/switcher";
import Footer from "../components/footer";

const CATEGORY_TABS = [
    { label: "All Packages", value: "" },
    { label: "Day Tours", value: "tours" },
    { label: "Adventure Activities", value: "activities" },
    { label: "Attraction Tickets", value: "tickets" },
];

export default function PackagesClient() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const itemsPerPage = 9;
    const keyword = searchParams.get("q") || "";
    const cityFilter = (searchParams.get("city") || "").toLowerCase();
    const categoryFilter = (searchParams.get("category") || "").toLowerCase();

    const filteredPackages = allPackages.filter((pkg) => {
        const matchKeyword =
            keyword === "" ||
            pkg.title?.toLowerCase().includes(keyword.toLowerCase()) ||
            pkg.place?.toLowerCase().includes(keyword.toLowerCase()) ||
            pkg.tagText?.toLowerCase().includes(keyword.toLowerCase()) ||
            pkg.category?.toLowerCase().includes(keyword.toLowerCase());

        const placeLower = pkg.place?.toLowerCase() || "";
        const matchCity =
            cityFilter === "" ||
            placeLower.includes(cityFilter) ||
            (cityFilter === "ubud" && placeLower.includes("gianyar")) ||
            (cityFilter === "gianyar" && placeLower.includes("ubud")) ||
            placeLower.includes("all bali");

        const matchCategory = categoryFilter === "" || pkg.category?.toLowerCase() === categoryFilter;

        return matchKeyword && matchCity && matchCategory;
    });

    const currentPage = Number(searchParams.get("page")) || 1;
    const totalPages = Math.ceil(filteredPackages.length / itemsPerPage) || 1;
    const safeCurrentPage = currentPage > totalPages ? 1 : currentPage;

    const startIndex = (safeCurrentPage - 1) * itemsPerPage;
    const currentPackages = filteredPackages.slice(startIndex, startIndex + itemsPerPage);

    const updateQuery = (updates) => {
        const currentParams = new URLSearchParams(Array.from(searchParams.entries()));
        Object.entries(updates).forEach(([k, v]) => {
            if (v) currentParams.set(k, String(v));
            else currentParams.delete(k);
        });
        const qs = currentParams.toString();
        router.push("/packages" + (qs ? "?" + qs : ""));
    };

    const goToPage = (page) => {
        updateQuery({ page });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative w-full py-32 md:py-36 overflow-hidden">
                <Image
                    src="/images/bg/9.jpg"
                    alt="Bali Tour Packages & Adventure Activities"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/75 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10">
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wider font-bold text-white">
                            {keyword ? `Search Results for "${keyword}"` : "Bali Tours, Activities & Tickets"}
                        </h1>
                    </div>
                </div>

                <div className="absolute text-center z-10 bottom-5 start-0 end-0 mx-3">
                    <ul className="tracking-[0.5px] mb-0 inline-block">
                        <li className="inline-block uppercase text-[13px] font-bold duration-500 ease-in-out text-white/60 hover:text-white">
                            <Link href="/">Rukmana Bali Tour</Link>
                        </li>
                        <li className="inline-block text-base text-white/50 mx-0.5">
                            <HiChevronRight className="text-xl inline-block align-middle" />
                        </li>
                        <li className="inline-block uppercase text-[13px] font-bold text-white" aria-current="page">
                            Tour Packages
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative py-6 bg-gray-50 dark:bg-slate-800">
                <div className="container relative">
                    <Search initialKeyword={keyword} initialCity={cityFilter} initialCategory={categoryFilter} />
                </div>
            </section>

            <section className="relative md:py-16 py-12">
                <div className="container relative">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <div className="flex flex-wrap gap-2">
                            {CATEGORY_TABS.map((tab) => {
                                const isActive = categoryFilter === tab.value;
                                return (
                                    <button
                                        key={tab.value}
                                        type="button"
                                        onClick={() => updateQuery({ category: tab.value, page: "" })}
                                        className={'px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ' + (isActive ? 'bg-[#397A3D] text-white shadow' : 'bg-gray-100 hover:bg-gray-200 text-slate-700')}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                        <p className="text-sm text-slate-500 font-medium">
                            Showing <span className="font-semibold text-slate-900">{filteredPackages.length}</span> experience(s)
                        </p>
                    </div>

                    {currentPackages.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-xl border border-slate-100">
                            <h4 className="text-2xl font-semibold text-slate-800 mb-2">No matching packages found</h4>
                            <p className="text-slate-500">
                                We couldn&apos;t find any packages matching your current filter. Try clearing filters to browse all 21 Bali experiences.
                            </p>
                            <button
                                type="button"
                                onClick={() => router.push('/packages')}
                                className="mt-5 py-2.5 px-6 inline-block font-semibold tracking-wide bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md cursor-pointer"
                            >
                                Reset All Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                            {currentPackages.map((item) => {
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
                                                <div className="absolute top-3 start-3 flex items-center gap-1.5">
                                                    <span className="bg-slate-900/75 backdrop-blur-xs text-white text-[11px] uppercase tracking-wider px-2.5 py-1 font-semibold rounded-md">
                                                        {item.category}
                                                    </span>
                                                    {item.tagText && (
                                                        <span className="bg-[#397A3D] text-white text-[11px] px-2.5 py-1 font-semibold rounded-md shadow">
                                                            {item.tagText}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="p-5 pb-0">
                                                <p className="flex items-center text-slate-400 text-sm font-medium mb-2">
                                                    <FiMapPin className="text-[#397A3D] size-4 me-1.5 shrink-0" />
                                                    <span>{item.place}</span>
                                                </p>
                                                <Link href={item.route} className="text-lg font-semibold hover:text-[#397A3D] duration-300 ease-in-out block">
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
                    )}

                    {totalPages > 1 && (
                        <div className="grid md:grid-cols-12 grid-cols-1 mt-10">
                            <div className="md:col-span-12 text-center">
                                <nav aria-label="Page navigation">
                                    <ul className="inline-flex items-center -space-x-px">
                                        <li>
                                            <button
                                                type="button"
                                                onClick={() => goToPage(Math.max(safeCurrentPage - 1, 1))}
                                                disabled={safeCurrentPage === 1}
                                                className="size-[40px] inline-flex justify-center items-center text-slate-500 bg-white rounded-s-3xl border border-gray-200 hover:bg-[#397A3D] hover:text-white disabled:opacity-40 cursor-pointer"
                                            >
                                                <FiChevronLeft className="size-5" />
                                            </button>
                                        </li>

                                        {Array.from({ length: totalPages }).map((_, index) => {
                                            const page = index + 1;
                                            return (
                                                <li key={page}>
                                                    <button
                                                        type="button"
                                                        onClick={() => goToPage(page)}
                                                        className={'size-[40px] inline-flex justify-center items-center border cursor-pointer ' + (safeCurrentPage === page ? 'bg-[#397A3D] text-white border-[#397A3D]' : 'bg-white text-slate-500 border-gray-200 hover:bg-[#397A3D] hover:text-white')}
                                                    >
                                                        {page}
                                                    </button>
                                                </li>
                                            );
                                        })}

                                        <li>
                                            <button
                                                type="button"
                                                onClick={() => goToPage(Math.min(safeCurrentPage + 1, totalPages))}
                                                disabled={safeCurrentPage === totalPages}
                                                className="size-[40px] inline-flex justify-center items-center text-slate-500 bg-white rounded-e-3xl border border-gray-200 hover:bg-[#397A3D] hover:text-white disabled:opacity-40 cursor-pointer"
                                            >
                                                <FiChevronRight className="size-5" />
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    )}
                </div>
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
