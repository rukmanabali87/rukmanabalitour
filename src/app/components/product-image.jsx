'use client'
import React, { useState } from "react";
import Image from "next/image";
import { FiCamera } from 'react-icons/fi';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ProductImage({ images = [] }) {
    const [photoIndex, setActiveIndex] = useState(0);
    const [isOpen, setOpen] = useState(false);

    if (!Array.isArray(images) || images.length < 4) {
        return null;
    }

    const slides = images.map((image) => ({ src: image.src, alt: image.alt }));

    const handleOpen = (index) => {
        setActiveIndex(index);
        setOpen(true);
    };

    const colSpans = [
        "md:col-span-8 col-span-7",
        "md:col-span-4 col-span-5",
        "md:col-span-4 col-span-5",
        "md:col-span-8 col-span-7",
    ];

    return (
        <>
            <div className="grid grid-cols-12 gap-3 md:gap-4">
                {images.slice(0, 4).map((img, idx) => (
                    <div key={idx} className={colSpans[idx]}>
                        <button
                            type="button"
                            onClick={() => handleOpen(idx)}
                            aria-label={`View photo ${idx + 1}: ${img.alt || "Tour photo"}`}
                            className="group relative block w-full overflow-hidden rounded-lg shadow dark:shadow-gray-800 cursor-pointer focus:outline-none"
                        >
                            <div className="relative w-full lg:h-60 md:h-48 h-44">
                                <Image
                                    src={img.src}
                                    alt={img.alt || "Rukmana Bali Tour"}
                                    fill
                                    className="object-cover object-center group-hover:scale-105 duration-500"
                                    sizes="(max-width: 768px) 60vw, 45vw"
                                />
                            </div>
                            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/45 duration-300 ease-in-out"></div>
                            <span className="absolute bottom-2.5 end-2.5 md:top-1/2 md:bottom-auto md:end-auto md:start-1/2 md:-translate-x-1/2 md:-translate-y-1/2 inline-flex justify-center items-center size-8 md:size-10 bg-slate-900/70 md:bg-primary text-white rounded-full md:opacity-0 md:group-hover:opacity-100 duration-300 shadow">
                                <FiCamera className="size-4" />
                            </span>
                        </button>
                    </div>
                ))}
            </div>

            <Lightbox
                open={isOpen}
                close={() => setOpen(false)}
                slides={slides}
                index={photoIndex}
            />
        </>
    );
}
