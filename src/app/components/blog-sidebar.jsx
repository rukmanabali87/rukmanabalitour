import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiUser, FiCalendar, FiMapPin } from "react-icons/fi";
import { MdArrowForward } from "react-icons/md";

export default function BlogSidebar({ author, date, recommendedPackages = [] }) {
    return (
        <div className="lg:col-span-4 md:col-span-6">
            <div className="lg:sticky lg:top-24 space-y-6">
                {/* Article Info */}
                <div className="rounded-xl shadow-xs border border-slate-100 dark:border-gray-800 bg-white dark:bg-slate-900 p-6">
                    <h3 className="text-lg font-semibold mb-4">Article Information</h3>
                    <ul className="space-y-4 text-slate-400">
                        <li className="flex items-center gap-3">
                            <FiUser className="text-[#397A3D] shrink-0" />
                            <div>
                                <span className="block text-xs">Written by</span>
                                <span className="text-slate-900 dark:text-white font-medium text-sm">{author}</span>
                            </div>
                        </li>
                        <li className="flex items-center gap-3">
                            <FiCalendar className="text-[#397A3D] shrink-0" />
                            <div>
                                <span className="block text-xs">Published</span>
                                <span className="text-slate-900 dark:text-white font-medium text-sm">{date}</span>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Sticky Recommended Tours in Sidebar */}
                {recommendedPackages.length > 0 && (
                    <div className="rounded-xl shadow-xs border border-slate-100 dark:border-gray-800 bg-white dark:bg-slate-900 p-6">
                        <span className="text-[11px] uppercase tracking-wider font-bold text-[#397A3D] block mb-1">
                            Book Direct • Pay on Spot
                        </span>
                        <h3 className="text-lg font-semibold mb-4">Featured Bali Packages</h3>

                        <div className="space-y-4">
                            {recommendedPackages.map((pkg) => (
                                <Link
                                    key={pkg.slug}
                                    href={pkg.route}
                                    className="group flex items-center gap-3.5 p-2.5 -mx-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition"
                                >
                                    <div className="relative w-20 h-16 rounded-md overflow-hidden shrink-0">
                                        <Image
                                            src={pkg.image}
                                            alt={pkg.title}
                                            fill
                                            sizes="80px"
                                            className="object-cover group-hover:scale-105 duration-300"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#397A3D] truncate">
                                            {pkg.title}
                                        </h4>
                                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5 truncate">
                                            <FiMapPin className="text-[#397A3D] size-3 shrink-0" />
                                            <span className="truncate">{pkg.place}</span>
                                        </p>
                                        <p className="text-xs font-bold text-[#397A3D] mt-1">
                                            From IDR {pkg.amount}
                                            {pkg.approxUsd > 0 ? ` (~$${pkg.approxUsd})` : ""}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <Link
                            href="/packages"
                            className="mt-5 py-2.5 px-4 w-full inline-flex items-center justify-center gap-1.5 text-sm font-semibold bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md transition"
                        >
                            <span>Explore All 21 Packages</span>
                            <MdArrowForward size={16} />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
