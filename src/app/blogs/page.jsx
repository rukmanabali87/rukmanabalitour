import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiChevronRight } from "react-icons/hi";
import { FiChevronRight } from "react-icons/fi";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Switcher from "../components/switcher";
import BlogsClient from "./BlogsClient";
import { blogData } from "../data/data";
import { SITE_URL, COMPANY_NAME } from "@/lib/config";

export const metadata = {
    title: "Bali Travel Blog, Guides & Tips",
    description:
        "Read practical Bali travel tips, Nusa Penida island guides, best time to visit, and local insights curated by Rukmana Bali Tour.",
    alternates: {
        canonical: `${SITE_URL}/blogs`,
    },
    openGraph: {
        title: `Bali Travel Blog, Guides & Tips | ${COMPANY_NAME}`,
        description:
            "Practical Bali travel tips, Nusa Penida destination guides, and local holiday planning advice by Rukmana Bali Tour.",
        url: `${SITE_URL}/blogs`,
        siteName: COMPANY_NAME,
        images: [{ url: `${SITE_URL}/images/bg/8.jpg`, width: 1200, height: 630, alt: "Bali Travel Blog – Rukmana Bali Tour" }],
        locale: "en_US",
        type: "website",
    },
};

function BlogsSsrFallback({ blogs }) {
    return (
        <section className="relative md:py-20 py-14">
            <div className="container">
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                    {blogs.map((item) => (
                        <article key={item.slug} className="group relative overflow-hidden">
                            <div className="mt-4">
                                <Link href={`/blog-detail/${item.slug}`} className="text-lg font-semibold hover:text-[#397A3D] block">
                                    {item.title}
                                </Link>
                                <p className="text-slate-400 mt-2">{item.excerpt}</p>
                                <div className="mt-3">
                                    <Link href={`/blog-detail/${item.slug}`} className="hover:text-[#397A3D] inline-flex items-center">
                                        <span>Read More</span>
                                        <FiChevronRight className="size-4 ms-1" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function Page() {
    const blogSummaries = blogData.map(({ slug, title, image, author, date, excerpt }) => ({
        slug,
        title,
        image,
        author,
        date,
        excerpt,
    }));

    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative w-full py-32 md:py-36 overflow-hidden">
                <Image
                    src="/images/bg/8.jpg"
                    alt="Bali Travel Blogs & Guides"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/75 to-slate-900"></div>

                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10">
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wider font-bold text-white">
                            Bali Travel Blogs &amp; Tips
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
                            Blogs
                        </li>
                    </ul>
                </div>
            </section>

            <Suspense fallback={<BlogsSsrFallback blogs={blogSummaries} />}>
                <BlogsClient blogs={blogSummaries} />
            </Suspense>

            <Footer />
            <Switcher />
        </>
    );
}
