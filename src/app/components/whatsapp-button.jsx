'use client';
import React from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { navAllItems as allPackages } from "@/app/data/nav-data";
import { ADMIN_WHATSAPP } from "@/lib/config";
import { trackWhatsAppClick } from "@/lib/gtag";

const WhatsappButton = () => {
    const pathname = usePathname() || "/";

    if (pathname.startsWith("/checkout")) {
        return null;
    }

    const matchedPkg = allPackages.find((pkg) => pkg.route === pathname);
    const isDetailRoute =
        pathname.startsWith("/tours/") ||
        pathname.startsWith("/activities/") ||
        pathname.startsWith("/tickets/");

    const message = matchedPkg
        ? `Hi Rukmana Bali Tour! I am interested in booking "${matchedPkg.title}". Could you please share availability and details?`
        : "Hi Rukmana Bali Tour! I would like to ask about your Bali tour packages and availability.";

    const whatsappUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
    const bottomClass = isDetailRoute ? "bottom-20 md:bottom-5" : "bottom-5";

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Rukmana Bali Tour on WhatsApp"
            onClick={() => trackWhatsAppClick({ pathname, productTitle: matchedPkg?.title })}
            className={`print:hidden fixed ${bottomClass} left-5 z-[1000] bg-[#397A3D] hover:bg-[#0B472D] text-white h-13 px-4 rounded-full inline-flex items-center justify-center gap-2 shadow-lg transition-all duration-300 ease-out hover:scale-105`}
        >
            <FaWhatsapp className="text-2xl shrink-0" />
            <span className="hidden sm:inline text-sm font-semibold">Chat Us</span>
        </a>
    );
};

export default WhatsappButton;
