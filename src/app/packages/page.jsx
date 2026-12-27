import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiChevronRight } from "react-icons/hi";
import { FiMapPin } from "react-icons/fi";
import { MdArrowForward } from "react-icons/md";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Switcher from "../components/switcher";
import PackagesClient from "./PackagesClient";
import { allPackages } from "../data/data";
import { SITE_URL, COMPANY_NAME, toUsd } from "@/lib/config";

export const metadata = {
    title: "All Bali Tour Packages, Activities & Tickets",
    description:
        "Browse all 21 private Bali day tours, Nusa Penida island trips, Ubud ATV & rafting adventures, and attraction tickets by Rukmana Bali Tour. Pay Online or Pay on the Spot!",
    alternates: {
        canonical: `${SITE_URL}/packages`,
    },
    openGraph: {
        title: `All Bali Tour Packages, Activities & Tickets | ${COMPANY_NAME}`,
        description:
            "Browse all 21 private Bali day tours, Nusa Penida island trips, Ubud ATV & rafting adventures, and attraction tickets by Rukmana Bali Tour.",
        url: `${SITE_URL}/packages`,
        siteName: COMPANY_NAME,
        images: [{ url: `${SITE_URL}/images/bg/9.jpg`, width: 1200, height: 630, alt: "Bali Tour Packages – Rukmana Bali Tour" }],
        locale: "en_US",
        type: "website",
    },
};

function PackagesSsrFallback({ items }) {
    return (
        <section className="relative md:py-16 py-12">
            <div className="container relative">
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                    {items.map((item) => {
                        const approxUsd = toUsd(item.rawPrice);
                        return (
                            <div key={item.id} className="rounded-lg shadow bg-white flex flex-col justify-between overflow-hidden border border-slate-100">
                                <div className="p-5">
                                    <p className="flex items-center text-slate-400 text-sm font-medium mb-2">
                                        <FiMapPin className="text-[#397A3D] size-4 me-1.5 shrink-0" />
                                        <span>{item.place}</span>
                                    </p>
                                    <Link href={item.route} className="text-lg font-semibold hover:text-[#397A3D] block">
                                        {item.title}
                                    </Link>
                                </div>
                                <div className="p-5 pt-3 flex justify-between items-end border-t border-slate-100">
                                    <div>
                                        <span className="block text-xs text-slate-400">From</span>
                                        <span className="text-lg font-bold text-[#397A3D] block">IDR {item.amount}</span>
                                        {approxUsd > 0 && <span className="text-xs text-slate-500">~${approxUsd} USD / pax</span>}
                                    </div>
                                    <Link href={item.route} className="inline-flex items-center gap-1 text-sm font-semibold text-[#397A3D]">
                                        <span>View Details</span>
                                        <MdArrowForward size={17} />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default function Page() {
    const packagesWithUsd = allPackages.map((item) => ({
        ...item,
        approxUsd: toUsd(item.rawPrice),
    }));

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
                            Bali Tours, Activities &amp; Tickets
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

            <Suspense fallback={<PackagesSsrFallback items={packagesWithUsd} />}>
                <PackagesClient packages={packagesWithUsd} />
            </Suspense>

            <Footer />
            <Switcher />
        </>
    );
}
