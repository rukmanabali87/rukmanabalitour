"use client";

import Link from "next/link";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useSearchParams, useRouter } from "next/navigation";

export default function BlogsClient({ blogs = [] }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const itemsPerPage = 6;
    const currentPage = Number(searchParams.get("page")) || 1;
    const totalPages = Math.ceil(blogs.length / itemsPerPage) || 1;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentBlogs = blogs.slice(startIndex, startIndex + itemsPerPage);

    const goToPage = (page) => {
        router.push(`/blogs?page=${page}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <section className="relative md:py-20 py-14">
            <div className="container">
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                    {currentBlogs.map((item) => (
                        <article className="group relative overflow-hidden" key={item.slug}>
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

                                <Link href={`/blog-detail/${item.slug}`} className="text-lg font-semibold hover:text-[#397A3D] duration-300 block">
                                    {item.title}
                                </Link>

                                <p className="text-slate-500 text-sm leading-relaxed mt-2">{item.excerpt}</p>

                                <div className="mt-3">
                                    <Link href={`/blog-detail/${item.slug}`} className="text-sm font-semibold text-[#397A3D] hover:text-[#0B472D] inline-flex items-center">
                                        <span>Read Article</span>
                                        <FiChevronRight className="size-4 ms-1" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {totalPages > 1 && (
                    <div className="grid md:grid-cols-12 grid-cols-1 mt-8">
                        <div className="md:col-span-12 text-center">
                            <nav aria-label="Blog pagination">
                                <ul className="inline-flex items-center -space-x-px">
                                    <li>
                                        <button
                                            type="button"
                                            onClick={() => goToPage(Math.max(currentPage - 1, 1))}
                                            disabled={currentPage === 1}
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
                                                    className={`size-[40px] inline-flex justify-center items-center border cursor-pointer ${
                                                        currentPage === page
                                                            ? "bg-[#397A3D] text-white border-[#397A3D]"
                                                            : "bg-white text-slate-500 border-gray-200 hover:bg-[#397A3D] hover:text-white"
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            </li>
                                        );
                                    })}
                                    <li>
                                        <button
                                            type="button"
                                            onClick={() => goToPage(Math.min(currentPage + 1, totalPages))}
                                            disabled={currentPage === totalPages}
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
    );
}
