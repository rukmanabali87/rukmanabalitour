'use client';
import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import { ADMIN_WHATSAPP } from "@/lib/config";
import { trackContactInquiry } from "@/lib/gtag";

export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [comments, setComments] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        trackContactInquiry({ subject });
        const text =
            `*WEBSITE INQUIRY – RUKMANA BALI TOUR*\n\n` +
            `- Name: ${name.trim()}\n` +
            `- Email: ${email.trim()}\n` +
            `- Topic: ${subject.trim()}\n` +
            `- Message: ${comments.trim() || "-"}`;

        const waUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(text)}`;
        setSent(true);
        window.open(waUrl, "_blank");
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow dark:shadow-gray-800 p-6 md:p-8 border border-slate-100 dark:border-gray-800">
            <h2 className="mb-2 text-2xl leading-normal font-semibold">Send Us a Message</h2>
            <p className="text-slate-400 text-sm mb-6">
                Need a custom Bali itinerary, group quote, or fast answer? Send your message directly to our local Bali team.
            </p>

            {sent && (
                <div className="mb-5 p-3.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
                    <FiCheckCircle className="size-4 shrink-0 text-[#397A3D]" />
                    <span>Your inquiry has opened in WhatsApp. Our team replies fast!</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="grid lg:grid-cols-12 grid-cols-1 gap-4">
                    <div className="lg:col-span-6">
                        <label htmlFor="name" className="font-semibold text-sm">Your Name <span className="text-red-500">*</span></label>
                        <input
                            name="name"
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1.5 w-full py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                            placeholder="Full Name"
                            required
                        />
                    </div>

                    <div className="lg:col-span-6">
                        <label htmlFor="email" className="font-semibold text-sm">Your Email <span className="text-red-500">*</span></label>
                        <input
                            name="email"
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1.5 w-full py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className="lg:col-span-12">
                        <label htmlFor="subject" className="font-semibold text-sm">Tour or Question <span className="text-red-500">*</span></label>
                        <input
                            name="subject"
                            id="subject"
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="mt-1.5 w-full py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                            placeholder="e.g. Custom 3-Day Bali & Nusa Penida Trip"
                            required
                        />
                    </div>

                    <div className="lg:col-span-12">
                        <label htmlFor="comments" className="font-semibold text-sm">Message <span className="text-red-500">*</span></label>
                        <textarea
                            name="comments"
                            id="comments"
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                            className="mt-1.5 w-full py-2 px-3 h-28 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                            placeholder="Share your travel dates, group size, or questions..."
                            required
                        ></textarea>
                    </div>
                </div>
                <button
                    type="submit"
                    className="py-2.5 px-6 inline-flex items-center gap-2 tracking-wide align-middle duration-300 text-base text-center bg-[#397A3D] hover:bg-[#0B472D] text-white font-semibold rounded-md mt-4 cursor-pointer shadow"
                >
                    <FaWhatsapp className="size-5" />
                    <span>Send via WhatsApp</span>
                </button>
            </form>
        </div>
    );
}
