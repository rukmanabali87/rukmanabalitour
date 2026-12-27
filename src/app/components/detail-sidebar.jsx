'use client'
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { FiCalendar, FiUser, FiChevronDown, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { productPrices } from "@/app/data/price";
import { ADMIN_WHATSAPP, toUsd, toAud } from "@/lib/config";
import { trackBeginCheckout, trackPayOnSpotBooking } from "@/lib/gtag";

export default function DetailSidebar({ price = 0, slug, title = "" }) {
    const [startDate, setStartDate] = useState(new Date());
    const [traveler, setTraveler] = useState(2);

    const router = useRouter();
    const currentProductPrices = productPrices[slug];

    const [packageType, setPackageType] = useState(
        currentProductPrices ? Object.keys(currentProductPrices)[0] : ""
    );
    let unitPrice = price;

    useEffect(() => {
        if (currentProductPrices) {
            setPackageType(Object.keys(currentProductPrices)[0]);
        }
    }, [slug, currentProductPrices]);

    const effectiveTraveler = (traveler === '' || traveler < 1) ? 2 : traveler;

    if (currentProductPrices && packageType) {
        const typePrices = currentProductPrices[packageType];
        if (typePrices) {
            const maxPaxInData = Math.max(...Object.keys(typePrices).map(Number));
            const selectedPax = effectiveTraveler > maxPaxInData ? maxPaxInData : effectiveTraveler;
            unitPrice = typePrices[selectedPax] || price;
        }
    }

    const paxCount = traveler === '' ? 0 : traveler;
    const totalPrice = unitPrice * paxCount;
    const approxUnitUsd = toUsd(unitPrice);
    const approxUnitAud = toAud(unitPrice);
    const approxTotalUsd = toUsd(totalPrice);

    const goToCheckout = () => {
        const finalTraveler = (traveler === '' || traveler < 1) ? 2 : traveler;
        trackBeginCheckout({
            slug,
            title,
            packageType,
            pax: finalTraveler,
            unitPrice,
            totalPrice: unitPrice * finalTraveler,
        });
        const url = `/checkout?slug=${slug}&pax=${finalTraveler}&type=${encodeURIComponent(packageType)}&date=${startDate.toISOString()}&method=xendit`;
        router.push(url);
    };

    const goToWhatsAppCheckout = () => {
        const finalTraveler = (traveler === '' || traveler < 1) ? 2 : traveler;
        const finalTotal = unitPrice * finalTraveler;
        const finalUsd = toUsd(finalTotal);
        const displayTitle = title || (slug
            ? slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
            : 'Bali Tour Package');
        const formattedDate = startDate
            ? startDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
              })
            : '-';

        trackPayOnSpotBooking({
            slug,
            title: displayTitle,
            packageType,
            pax: finalTraveler,
            unitPrice,
            totalPrice: finalTotal,
        });

        const message =
            `*BOOKING REQUEST (PAY ON THE SPOT)*\n\n` +
            `*Package:* ${displayTitle}\n` +
            `*Option:* ${packageType}\n` +
            `*Trip Date:* ${formattedDate}\n` +
            `*Travelers:* ${finalTraveler} Person(s)\n` +
            `*Total Price:* IDR ${finalTotal.toLocaleString('id-ID')}${finalUsd > 0 ? ` (~$${finalUsd} USD)` : ''}\n\n` +
            `*MY DETAILS (Please fill in):*\n` +
            `- Name: \n` +
            `- WhatsApp / Phone Number: \n` +
            `- Hotel Name & Area in Bali: \n\n` +
            `Hi Rukmana Bali Tour, I would like to book this package with Pay on the Spot.`;

        const waUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="sticky top-24 flex flex-col gap-6">
            <div className="p-5 rounded-xl shadow-md dark:shadow-gray-700 bg-white dark:bg-slate-900 border border-slate-100 dark:border-gray-800">
                <div className="flex flex-col text-center pb-3 border-b border-slate-100 dark:border-gray-800">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#397A3D]">
                        Instant Confirmation • Best Value
                    </span>
                    <h3 className="text-xl font-bold mt-1">Check Price &amp; Book</h3>
                </div>

                <div className="mt-4 space-y-4">
                    <div>
                        <label className="text-sm font-medium block mb-1.5">Select Date:</label>
                        <div className="form-icon relative w-full h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md border border-gray-200 dark:border-gray-700 flex items-center">
                            <FiCalendar className="w-4 absolute top-3 start-3.5 text-[#397A3D] z-10 pointer-events-none" />
                            <DatePicker
                                className="w-full ps-10 py-2 px-3 h-10 outline-none border-0 focus:outline-none focus:ring-0 bg-transparent text-sm"
                                selected={startDate}
                                onChange={(date) => date && setStartDate(date)}
                                minDate={new Date()}
                                dateFormat="EEE, MMM d, yyyy"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium block mb-1.5">Number of Travelers:</label>
                        <div className="form-icon relative">
                            <FiUser className="w-4 h-4 absolute top-3 start-3.5 text-[#397A3D]" />
                            <input
                                type="number"
                                min="1"
                                max="30"
                                value={traveler}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setTraveler(val === '' ? '' : Number(val));
                                }}
                                className="w-full ps-10 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D] text-sm"
                                placeholder="No. of person"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium block mb-1.5">Package Option:</label>
                        <div className="relative">
                            <select
                                className="w-full py-2 pl-3 pr-9 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D] appearance-none text-sm"
                                value={packageType}
                                onChange={(e) => setPackageType(e.target.value)}
                            >
                                {Object.keys(currentProductPrices || {}).map((type) => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                                <FiChevronDown className="w-4 h-4" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-gray-700">
                    <div className="flex justify-between items-baseline">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">Total Price:</span>
                        <div className="text-right">
                            <span className="font-bold text-[#397A3D] text-xl block">
                                IDR {totalPrice.toLocaleString("id-ID")}
                            </span>
                            {approxTotalUsd > 0 && (
                                <span className="text-xs font-medium text-slate-500">
                                    Approx. ~${approxTotalUsd} USD
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="text-right text-xs text-slate-400 mt-1">
                        IDR {unitPrice.toLocaleString("id-ID")} / pax
                        {approxUnitUsd > 0 ? ` (~$${approxUnitUsd} USD / ~A$${approxUnitAud} AUD)` : ''}
                    </div>

                    <div className="flex flex-col gap-2.5 mt-5">
                        <button
                            type="button"
                            onClick={goToCheckout}
                            disabled={traveler === '' || traveler < 1}
                            className="py-3 px-5 tracking-wide align-middle duration-300 text-sm text-center bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md w-full disabled:opacity-60 disabled:cursor-not-allowed font-semibold shadow cursor-pointer"
                        >
                            Pay Online Now (Card / QRIS)
                        </button>

                        <button
                            type="button"
                            onClick={goToWhatsAppCheckout}
                            disabled={traveler === '' || traveler < 1}
                            className="py-2.5 px-5 tracking-wide align-middle duration-300 text-sm text-center bg-white hover:bg-[#397A3D]/10 text-[#0B472D] border border-[#397A3D] rounded-md w-full disabled:opacity-60 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <FaWhatsapp className="w-5 h-5 shrink-0 text-[#397A3D]" />
                            <span>Book Now • Pay on the Spot</span>
                        </button>
                    </div>

                    <ul className="mt-4 pt-3 border-t border-slate-100 dark:border-gray-800 space-y-1.5 text-xs text-slate-500">
                        <li className="flex items-center gap-1.5">
                            <FiCheckCircle className="text-[#397A3D] shrink-0" />
                            <span>Free cancellation up to 12 hours before trip</span>
                        </li>
                        <li className="flex items-center gap-1.5">
                            <FiCheckCircle className="text-[#397A3D] shrink-0" />
                            <span>Transparent pricing — no hidden charges</span>
                        </li>
                        <li className="flex items-center gap-1.5">
                            <FiCheckCircle className="text-[#397A3D] shrink-0" />
                            <span>English-speaking local Bali driver &amp; 24/7 support</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
