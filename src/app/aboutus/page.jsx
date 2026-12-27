import Link from 'next/link';
import Image from 'next/image';
import Navbar from "../components/navbar";
import Blogs from '../components/blogs';
import Client from '../components/client';
import About from '../components/about';
import WhyChooseUs from '../components/why-choose-us';
import Footer from '../components/footer';
import Switcher from '../components/switcher';
import { HiChevronRight } from "react-icons/hi";
import { FiShield, FiMapPin, FiAward, FiHeadphones } from "react-icons/fi";
import { SITE_URL, LEGAL_ENTITY, OFFICE_ADDRESS, ADMIN_WHATSAPP_DISPLAY } from "@/lib/config";

export const metadata = {
    title: "About Us",
    description:
        "Learn about Rukmana Bali Tour (PT. Rejeki Utama Kencana), a licensed local Bali tour & adventure operator recognized with the TripAdvisor Travelers' Choice Award.",
    alternates: {
        canonical: `${SITE_URL}/aboutus`,
    },
};

export default function Aboutus() {
    const credentials = [
        {
            icon: FiShield,
            title: "Licensed Indonesian Company",
            subtitle: LEGAL_ENTITY,
            desc: "Officially registered Bali tour and travel operator providing reliable, insured, and transparent holiday experiences.",
        },
        {
            icon: FiMapPin,
            title: "Local Bali Head Office",
            subtitle: "Carangsari, Petang – Badung",
            desc: OFFICE_ADDRESS,
        },
        {
            icon: FiAward,
            title: "TripAdvisor Travelers' Choice",
            subtitle: "Top-Rated Guest Satisfaction",
            desc: "Consistently praised by international guests for punctual pick-ups, friendly English-speaking drivers, and fair prices.",
        },
        {
            icon: FiHeadphones,
            title: "Direct 24/7 Local Support",
            subtitle: ADMIN_WHATSAPP_DISPLAY,
            desc: "Book directly with our Bali operations team with flexible Pay on the Spot or secure online Xendit checkout.",
        },
    ];

    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative w-full py-32 md:py-36 overflow-hidden">
                <Image
                    src="/images/bg/9.jpg"
                    alt="About Rukmana Bali Tour"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/75 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10">
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wider font-bold text-white">
                            About Rukmana Bali Tour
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
                            About Us
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative md:pb-24 pb-16">
                <About />

                <div className="container relative md:mt-20 mt-14">
                    <div className="text-center mb-10">
                        <h2 className="md:text-3xl text-2xl font-semibold">Official Licensing &amp; Local Presence</h2>
                        <p className="text-slate-400 max-w-xl mx-auto mt-2">
                            Book with confidence knowing your Bali holiday is handled directly by an established local team.
                        </p>
                    </div>
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6">
                        {credentials.map((card, idx) => {
                            const Icon = card.icon;
                            return (
                                <div key={idx} className="p-6 rounded-xl bg-gray-50 border border-slate-100 shadow-xs">
                                    <div className="size-12 rounded-lg bg-[#397A3D]/10 text-[#397A3D] flex items-center justify-center mb-4">
                                        <Icon className="size-6" />
                                    </div>
                                    <h3 className="font-semibold text-lg">{card.title}</h3>
                                    <p className="text-xs font-semibold text-[#397A3D] mt-0.5 mb-2">{card.subtitle}</p>
                                    <p className="text-sm text-slate-500 leading-relaxed">{card.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <WhyChooseUs />
                <Client />
                <Blogs />
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
