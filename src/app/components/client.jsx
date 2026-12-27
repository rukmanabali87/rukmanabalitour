'use client'
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { FiCheckCircle, FiExternalLink } from "react-icons/fi";
import { MdStar } from "react-icons/md";

import { ClientData } from "../data/reviews-data";
import { TRIPADVISOR_REVIEW_URL } from "@/lib/config";

export default function Client() {
    return (
        <div className="container relative md:mt-24 mt-16">
            <div className="grid grid-cols-1 pb-6 text-center">
                <div className="inline-flex items-center justify-center gap-2 mx-auto mb-3 px-4 py-1.5 rounded-full bg-[#397A3D]/10 border border-[#397A3D]/25 text-[#0B472D] text-sm font-medium">
                    <FiCheckCircle className="size-4 shrink-0 text-[#397A3D]" />
                    <span>TripAdvisor Travelers&apos; Choice • 4.9 ★ Rated Bali Local Operator</span>
                </div>

                <h3 className="mb-3 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">
                    What Our Guests Say
                </h3>

                <p className="text-slate-400 max-w-xl mx-auto">
                    Real 5-star reviews from international travelers who explored Bali &amp; Nusa Penida with our private local drivers and adventure guides.
                </p>
            </div>

            <div className="mt-4">
                <Swiper
                    modules={[Autoplay, Pagination]}
                    loop={true}
                    spaceBetween={20}
                    autoplay={{ delay: 4500, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="!pb-12"
                >
                    {ClientData.map((item, index) => {
                        const initials = item.initials || item.name.slice(0, 2).toUpperCase();
                        return (
                            <SwiperSlide key={index} className="h-auto">
                                <div className="text-center h-full flex flex-col justify-between px-1 py-2">
                                    <div className="content relative rounded-lg shadow dark:shadow-gray-700 p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 before:content-[''] before:absolute before:start-1/2 before:-bottom-[4px] before:box-border before:border-8 before:rotate-[45deg] before:border-t-transparent before:border-e-white dark:before:border-e-slate-900 before:border-b-white dark:before:border-b-slate-900 before:border-s-transparent before:shadow-testi dark:before:shadow-gray-700 before:origin-top-left">
                                        <ul className="flex items-center justify-center gap-0.5 mb-3 text-amber-400 list-none">
                                            {[...Array(5)].map((_, i) => (
                                                <li key={i} className="inline-flex">
                                                    <MdStar className="text-lg" />
                                                </li>
                                            ))}
                                        </ul>
                                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>

                                    <div className="text-center mt-5">
                                        <div className="size-12 rounded-full bg-[#397A3D] text-white font-semibold text-sm flex items-center justify-center shadow-md mx-auto">
                                            {initials}
                                        </div>
                                        <h6 className="mt-2 font-semibold text-slate-900 dark:text-white">{item.name}</h6>
                                        <span className="inline-flex items-center justify-center gap-1 text-[#397A3D] text-xs font-medium">
                                            <FiCheckCircle className="size-3 shrink-0" />
                                            <span>{item.possition}</span>
                                        </span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>

            <div className="mt-4 text-center">
                <a
                    href={TRIPADVISOR_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2.5 px-5 rounded-md border border-[#397A3D] text-[#397A3D] hover:bg-[#397A3D] hover:text-white transition duration-300 text-sm font-semibold"
                >
                    <span>Read All Verified Reviews on TripAdvisor</span>
                    <FiExternalLink className="size-4" />
                </a>
            </div>
        </div>
    );
}
