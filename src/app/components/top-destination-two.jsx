'use client'
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";

import { topDestination } from "../data/data";

export default function TopDestinationTwo() {
    return (
        <div className="container relative">
            <div className="grid grid-cols-1 pb-8 text-center">
                <h3 className="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Top Destinations</h3>
                <p className="text-slate-400 max-w-xl mx-auto">Explore the most iconic regions across Bali and Nusa Penida with our private tours.</p>
            </div>

            <div className="relative mt-4">
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    spaceBetween={16}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    breakpoints={{
                        320: { slidesPerView: 2 },
                        768: { slidesPerView: 4 },
                        1024: { slidesPerView: 6 },
                    }}
                >
                    {topDestination.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="group text-center m-2">
                                <div className="relative overflow-hidden rounded-full">
                                    <Image src={item.image} width={200} height={200} className="w-full md:h-32 h-36 object-cover group-hover:scale-105 duration-500 shadow dark:shadow-gray-800" alt={item.place} />
                                </div>
                                <div className="mt-2">
                                    <Link href="/packages" className="text-lg font-medium hover:text-primary duration-500 ease-in-out">{item.place}</Link>
                                    <p className="text-slate-400 text-sm duration-500">{item.hotels}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
