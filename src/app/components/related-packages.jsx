import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMapPin } from "react-icons/fi";
import { MdStar, MdArrowForward } from "react-icons/md";
import { allPackages } from "@/app/data/data";
import { toUsd } from "@/lib/config";

export default function RelatedPackages({ currentSlug, currentCategory }) {
    const sameCategory = allPackages.filter(
        (item) => item.slug !== currentSlug && item.category === currentCategory
    );
    const others = allPackages.filter(
        (item) => item.slug !== currentSlug && item.category !== currentCategory
    );
    const related = [...sameCategory, ...others].slice(0, 3);

    if (related.length === 0) return null;

    return (
        <div className="container relative md:mt-20 mt-14 pt-12 border-t border-slate-100 dark:border-gray-800">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                    <h3 className="text-2xl font-semibold">You Might Also Like</h3>
                    <p className="text-slate-400 text-sm mt-1">
                        Explore more curated Bali tours and adventure packages by Rukmana Bali Tour.
                    </p>
                </div>
                <Link
                    href="/packages"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#397A3D] hover:text-[#0B472D]"
                >
                    <span>Browse All Packages</span>
                    <MdArrowForward size={17} />
                </Link>
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                {related.map((item) => {
                    const approxUsd = toUsd(item.rawPrice);
                    return (
                        <div key={item.id} className="group rounded-lg shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 flex flex-col justify-between overflow-hidden border border-slate-100 dark:border-gray-800">
                            <div>
                                <div className="relative overflow-hidden aspect-[16/10]">
                                    <Link href={item.route} className="block w-full h-full">
                                        <Image
                                            src={item.image}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover object-center group-hover:scale-105 duration-500"
                                            alt={item.title}
                                        />
                                    </Link>
                                </div>
                                <div className="p-4 pb-0">
                                    <p className="flex items-center text-slate-400 text-xs font-medium mb-1.5">
                                        <FiMapPin className="text-[#397A3D] size-3.5 me-1 shrink-0" />
                                        <span>{item.place}</span>
                                    </p>
                                    <Link href={item.route} className="text-base font-semibold hover:text-[#397A3D] duration-300 block">
                                        {item.title}
                                    </Link>
                                    <div className="flex items-center mt-1.5 text-amber-400">
                                        {[...Array(5)].map((_, i) => (
                                            <MdStar key={i} className="text-sm" />
                                        ))}
                                        <span className="text-slate-500 text-xs ms-1">4.9</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 pt-3 mt-3 flex justify-between items-end border-t border-slate-100 dark:border-gray-800">
                                <div>
                                    <span className="block text-[11px] text-slate-400">From</span>
                                    <span className="text-base font-bold text-[#397A3D] block leading-tight">
                                        IDR {item.amount}
                                    </span>
                                    {approxUsd > 0 && (
                                        <span className="text-xs text-slate-500">~${approxUsd} USD</span>
                                    )}
                                </div>
                                <Link href={item.route} className="inline-flex items-center gap-1 text-xs font-semibold text-[#397A3D] hover:text-[#0B472D]">
                                    <span>Explore</span>
                                    <MdArrowForward size={15} />
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
