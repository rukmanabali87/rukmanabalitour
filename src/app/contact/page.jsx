import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Switcher from "../components/switcher";
import ContactForm from "./ContactForm";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { HiChevronRight } from "react-icons/hi";
import {
    SITE_URL,
    ADMIN_WHATSAPP,
    ADMIN_WHATSAPP_DISPLAY,
    ADMIN_EMAIL,
    OFFICE_ADDRESS,
    LEGAL_ENTITY,
} from "@/lib/config";

export const metadata = {
    title: "Contact Us",
    description:
        "Get in touch with Rukmana Bali Tour (PT. Rejeki Utama Kencana) via 24/7 WhatsApp, email, or visit our office in Badung, Bali for private tour bookings and custom itineraries.",
    alternates: {
        canonical: `${SITE_URL}/contact`,
    },
};

export default function Contact() {
    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />
            <section className="relative w-full py-32 md:py-36 overflow-hidden">
                <Image
                    src="/images/bg/9.jpg"
                    alt="Contact Rukmana Bali Tour"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/75 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-8 text-center mt-10">
                        <h1 className="text-3xl md:text-4xl leading-normal tracking-wider font-bold text-white">
                            Contact Rukmana Bali Tour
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
                            Contact Us
                        </li>
                    </ul>
                </div>
            </section>

            <section className="relative lg:py-20 py-14">
                <div className="container">
                    <div className="grid md:grid-cols-12 grid-cols-1 items-center gap-8">
                        <div className="lg:col-span-6 md:col-span-6">
                            <div className="rounded-xl overflow-hidden shadow border border-slate-100">
                                <iframe
                                    src="https://www.google.com/maps?q=Jl.+Mangut+No.19,+Carangsari,+Petang,+Badung,+Bali+80353&output=embed"
                                    style={{ border: 0 }}
                                    title="Rukmana Bali Tour Office Location in Badung, Bali"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="w-full h-[420px]"
                                ></iframe>
                            </div>
                        </div>

                        <div className="lg:col-span-6 md:col-span-6">
                            <ContactForm />
                        </div>
                    </div>
                </div>

                <div className="container lg:mt-20 mt-14">
                    <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
                        <div className="text-center p-6 rounded-xl bg-gray-50 border border-slate-100">
                            <div className="size-16 bg-[#397A3D]/10 text-[#397A3D] rounded-xl text-2xl flex justify-center items-center mx-auto">
                                <FiPhone />
                            </div>
                            <div className="content mt-5">
                                <h3 className="text-lg font-semibold">24/7 WhatsApp &amp; Phone</h3>
                                <p className="text-slate-500 text-sm mt-2">
                                    Fast response for last-minute bookings, hotel pick-up coordination, and custom Bali tours.
                                </p>
                                <div className="mt-4">
                                    <a
                                        href={`https://wa.me/${ADMIN_WHATSAPP}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#397A3D] font-semibold hover:underline"
                                    >
                                        {ADMIN_WHATSAPP_DISPLAY}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="text-center p-6 rounded-xl bg-gray-50 border border-slate-100">
                            <div className="size-16 bg-[#397A3D]/10 text-[#397A3D] rounded-xl text-2xl flex justify-center items-center mx-auto">
                                <FiMail />
                            </div>
                            <div className="content mt-5">
                                <h3 className="text-lg font-semibold">Official Email</h3>
                                <p className="text-slate-500 text-sm mt-2">
                                    For group inquiries, travel agent partnerships, or detailed custom itineraries.
                                </p>
                                <div className="mt-4">
                                    <a href={`mailto:${ADMIN_EMAIL}`} className="text-[#397A3D] font-semibold hover:underline">
                                        {ADMIN_EMAIL}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="text-center p-6 rounded-xl bg-gray-50 border border-slate-100">
                            <div className="size-16 bg-[#397A3D]/10 text-[#397A3D] rounded-xl text-2xl flex justify-center items-center mx-auto">
                                <FiMapPin />
                            </div>
                            <div className="content mt-5">
                                <h3 className="text-lg font-semibold">Registered Bali Office</h3>
                                <p className="text-slate-700 font-medium text-sm mt-2">{LEGAL_ENTITY}</p>
                                <p className="text-slate-500 text-sm mt-1">{OFFICE_ADDRESS}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <Switcher />
        </>
    );
}
