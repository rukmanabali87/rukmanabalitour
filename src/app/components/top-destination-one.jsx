'use client'
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";

import { topDestination } from "../data/data";

export default function TopDestinationOne() {
    return (
        <div className="container relative">
            <div className="grid grid-cols-1 pb-8 text-center">
                <h3 className="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Top Destinations</h3>
                <p className="text-slate-400 max-w-xl mx-auto">Explore the most iconic regions across Bali and Nusa Penida with our private tours.</p>
            </div>

            <div className="relative mt-6">
                <Swiper
                    modules={[Autoplay, Navigation]}
                    loop={true}
                    spaceBetween={16}
                    navigation={true}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 5 },
                    }}
                >
                    {topDestination.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="group relative overflow-hidden rounded-md shadow dark:shadow-gray-800">
                                <Image src={item.image} width={400} height={288} className="w-full h-72 object-cover group-hover:scale-105 duration-500" alt={item.place} />
                                <div className="absolute inset-0 bg-gradient-to-b to-slate-900 from-transparent opacity-60 group-hover:opacity-90 duration-500"></div>
                                <div className="absolute p-4 bottom-0 start-0">
                                    <Link href="/packages" className="text-lg font-medium text-white hover:text-primary duration-500 ease-in-out">{item.place}</Link>
                                    <p className="text-white/70 group-hover:text-white text-sm duration-500">{item.hotels}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
