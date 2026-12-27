import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";
import { MdArrowForward } from "react-icons/md";

export default function About() {
    return (
        <div className="container relative md:mt-20 mt-14">
            <div className="grid md:grid-cols-12 grid-cols-1 items-center gap-8 relative">
                <div className="md:col-span-5">
                    <div className="relative">
                        <Image
                            src="/images/about.webp"
                            width={600}
                            height={680}
                            sizes="(max-width: 768px) 90vw, 40vw"
                            className="mx-auto rounded-3xl shadow dark:shadow-gray-700 w-[90%] h-auto object-cover"
                            alt="Discover Bali with Rukmana Bali Tour"
                        />
                    </div>
                </div>

                <div className="md:col-span-7">
                    <div className="lg:ms-8">
                        <span className="text-xs uppercase tracking-wider font-bold text-[#397A3D]">
                            Licensed Local Bali Tour Operator
                        </span>
                        <h2 className="mt-2 mb-5 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">
                            Discover Bali Easily <br /> with Rukmana Bali Tour
                        </h2>

                        <p className="text-slate-500 max-w-xl mb-5 leading-relaxed">
                            Operated legally under <strong>PT. Rejeki Utama Kencana</strong>, Rukmana Bali Tour delivers private day tours, Nusa Penida island excursions, and Bali&apos;s best outdoor adventures. From iconic cliffside temples and hidden waterfalls to ATV quad biking and sunrise volcano treks, our English-speaking local team lets you explore Bali completely stress-free.
                        </p>

                        <ul className="grid sm:grid-cols-2 grid-cols-1 gap-2.5 mb-6 text-sm text-slate-600">
                            <li className="flex items-center gap-2">
                                <FiCheckCircle className="text-[#397A3D] shrink-0" />
                                <span>Private AC vehicles &amp; local drivers</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <FiCheckCircle className="text-[#397A3D] shrink-0" />
                                <span>TripAdvisor Travelers&apos; Choice Winner</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <FiCheckCircle className="text-[#397A3D] shrink-0" />
                                <span>Pay Online or Pay on the Spot</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <FiCheckCircle className="text-[#397A3D] shrink-0" />
                                <span>21+ Curated Bali Tours &amp; Activities</span>
                            </li>
                        </ul>

                        <Link
                            href="/packages"
                            className="py-2.5 px-5 inline-flex items-center gap-2 font-semibold bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md transition duration-300"
                        >
                            <span>Explore Our Packages</span>
                            <MdArrowForward size={17} />
                        </Link>
                    </div>
                </div>

                <div className="absolute bottom-0 start-1/3 -z-1 pointer-events-none opacity-60">
                    <Image
                        src="/images/map-plane-big.png"
                        alt=""
                        width={600}
                        height={400}
                        className="lg:w-[600px] w-96 h-auto"
                        priority={false}
                    />
                </div>
            </div>
        </div>
    );
}
