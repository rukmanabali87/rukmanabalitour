'use client'
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { FiInstagram } from "react-icons/fi";

import { placeImage } from "../data/data";

export default function TourImageSlider() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const slides = placeImage.map((image) => ({ src: image }));

    const handleImageClick = (index) => {
        setCurrentImageIndex(index);
        setIsOpen(true);
    };

    return (
        <div className="container-fluid relative">
            <div className="grid grid-cols-1 relative">
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    breakpoints={{
                        320: { slidesPerView: 2 },
                        480: { slidesPerView: 4 },
                        768: { slidesPerView: 6 },
                        1024: { slidesPerView: 10 },
                    }}
                >
                    {placeImage.map((item, index) => (
                        <SwiperSlide key={index}>
                            <button
                                type="button"
                                onClick={() => handleImageClick(index)}
                                className="block w-full overflow-hidden cursor-pointer"
                            >
                                <Image src={item} width={180} height={180} className="w-full sm:size-40 object-cover hover:scale-105 duration-300" alt="Rukmana Bali Tour Gallery" />
                            </button>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <Lightbox
                    open={isOpen}
                    close={() => setIsOpen(false)}
                    slides={slides}
                    index={currentImageIndex}
                />

                <div className="absolute top-2/4 -translate-y-2/4 start-2/4 -translate-x-2/4 z-10 text-center">
                    <Link
                        href="https://www.instagram.com/rukmanabalitour/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Follow Rukmana Bali Tour on Instagram"
                        className="size-9 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-base text-center rounded-md border border-primary bg-primary text-white shadow-md"
                    >
                        <FiInstagram className="size-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
