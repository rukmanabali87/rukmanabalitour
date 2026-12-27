import React from "react";
import Link from "next/link";
import Image from "next/image";
import { blogData } from "../data/data";
import { FiChevronRight } from "react-icons/fi";
import { MdArrowForward } from "react-icons/md";

export default function Blogs({ excludeSlug = "" }) {
    const displayedBlogs = blogData
        .filter((post) => post.slug !== excludeSlug)
        .slice(0, 3);

    return (
        <div className="container relative md:mt-24 mt-16">
            <div className="grid grid-cols-1 pb-6 text-center">
                <h2 className="mb-4 md:text-3xl text-2xl font-semibold">
                    Bali Travel Guides &amp; Tips
                </h2>
                <p className="text-slate-400 max-w-xl mx-auto">
                    Practical route comparisons, transparent cost guides, and local insider tips to help you plan the best Bali holiday.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-6 gap-6">
                {displayedBlogs.map((item) => (
                    <article className="group relative overflow-hidden flex flex-col justify-between" key={item.slug}>
                        <div>
                            <div className="relative overflow-hidden rounded-lg shadow dark:shadow-gray-800 aspect-[16/10]">
                                <Link href={`/blog-detail/${item.slug}`} className="block w-full h-full">
                                    <Image
                                        src={item.image}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover object-center group-hover:scale-105 duration-500"
                                        alt={item.title}
                                    />
                                </Link>
                            </div>

                            <div className="mt-5">
                                <div className="flex mb-2.5 text-sm text-slate-400">
                                    <span>
                                        by <span className="text-slate-900 dark:text-white font-medium">{item.author}</span>
                                    </span>
                                    <span className="mx-2">•</span>
                                    <span>{item.date}</span>
                                </div>

                                <Link
                                    href={`/blog-detail/${item.slug}`}
                                    className="text-lg font-semibold hover:text-[#397A3D] duration-300 block"
                                >
                                    {item.title}
                                </Link>

                                <p className="text-slate-500 text-sm leading-relaxed mt-2">
                                    {item.excerpt}
                                </p>
                            </div>
                        </div>

                        <div className="mt-3">
                            <Link
                                href={`/blog-detail/${item.slug}`}
                                className="text-sm font-semibold text-[#397A3D] hover:text-[#0B472D] inline-flex items-center"
                            >
                                <span>Read Guide</span>
                                <FiChevronRight className="size-4 ms-1" />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>

            <div className="mt-8 text-center">
                <Link
                    href="/blogs"
                    className="py-2.5 px-6 inline-flex items-center gap-2 rounded-md border border-[#397A3D] text-[#397A3D] hover:bg-[#397A3D] hover:text-white font-semibold transition duration-300 text-sm"
                >
                    <span>Read All {blogData.length} Bali Travel Guides</span>
                    <MdArrowForward size={17} />
                </Link>
            </div>
        </div>
    );
}
