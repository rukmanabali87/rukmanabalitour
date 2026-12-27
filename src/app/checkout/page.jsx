'use client'
import Link from 'next/link';
import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { productPrices } from "@/app/data/price";
import { navAllItems as allPackages } from "@/app/data/nav-data";
import { POPULAR_COUNTRIES, ALL_COUNTRIES, findCountryByText, formatInternationalPhone } from "@/app/data/countries";
import { ADMIN_WHATSAPP, toUsd } from "@/lib/config";
import { trackPayOnSpotBooking } from "@/lib/gtag";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheckCircle, FiAlertCircle, FiLock, FiChevronDown, FiSearch, FiCheck } from "react-icons/fi";

import Navbar from "@/app/components/navbar";
import Image from 'next/image';
import Footer from '../components/footer';
import Switcher from '../components/switcher';

function getDefaultPickupOptions(slug = '', optionType = '') {
    const lowerOpt = optionType.toLowerCase();
    if (lowerOpt.includes('without hotel transfer') || lowerOpt.includes('meet at basecamp')) {
        return [
            "Meet Directly at Venue / Harbor (Morning Session)",
            "Meet Directly at Venue / Basecamp (Scheduled Start Time)",
            "Flexible Arrival Time (Specify in Note)",
        ];
    }
    if (slug.includes('mount-batur') || slug.includes('dolphin')) {
        return [
            "01:30 AM – 02:30 AM (South Bali: Kuta / Seminyak / Nusa Dua / Canggu)",
            "02:30 AM – 03:15 AM (Ubud / Sanur / Central Bali)",
            "03:30 AM (Near Kintamani / Lovina Area)",
        ];
    }
    if (slug.includes('nusa-penida')) {
        return [
            "06:00 AM – 06:30 AM (Bali Hotel Pick-Up for Morning Fast Boat)",
            "07:00 AM – 07:15 AM (Meet at Sanur Harbor Check-In Counter)",
        ];
    }
    if (slug.includes('gates-of-heaven')) {
        return [
            "04:30 AM – 05:30 AM (Early Beat-the-Crowd Pick-Up)",
            "06:00 AM – 07:00 AM (Standard Morning Pick-Up)",
            "08:00 AM (Relaxed Morning Pick-Up)",
        ];
    }
    if (slug.includes('sunset') || slug.includes('romantic')) {
        return [
            "01:30 PM – 02:30 PM (Standard Afternoon Sunset Pick-Up)",
            "03:00 PM – 03:30 PM (Late Afternoon Pick-Up)",
            "10:00 AM – 11:00 AM (Extended Half-Day Pick-Up)",
        ];
    }
    return [
        "08:00 AM – 08:30 AM (Recommended Morning Pick-Up)",
        "09:00 AM – 09:30 AM (Relaxed Morning Pick-Up)",
        "07:00 AM – 07:30 AM (Early Morning Pick-Up)",
        "10:00 AM – 11:00 AM (Late Morning Pick-Up)",
        "01:00 PM – 02:00 PM (Afternoon Session Pick-Up)",
    ];
}

function CheckoutContent() {
    const searchParams = useSearchParams();

    const slug = searchParams.get('slug') || '';
    const pax = Math.max(1, Number(searchParams.get('pax')) || 1);
    const type = searchParams.get('type') || '';
    const method = searchParams.get('method') || 'xendit';
    const dateQuery = searchParams.get('date');
    const date = dateQuery
        ? new Date(dateQuery).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
          })
        : '-';

    let unitPrice = 0;
    const currentProductPrices = productPrices[slug];
    if (currentProductPrices && type) {
        const typePrices = currentProductPrices[type];
        if (typePrices) {
            const maxPaxInData = Math.max(...Object.keys(typePrices).map(Number));
            const selectedPax = pax > maxPaxInData ? maxPaxInData : pax;
            unitPrice = typePrices[selectedPax] || 0;
        }
    }
    const totalPrice = unitPrice * pax;
    const approxTotalUsd = toUsd(totalPrice);
    const approxUnitUsd = toUsd(unitPrice);

    const matchedPkg = allPackages.find((p) => p.slug === slug);
    const formattedTitle = matchedPkg?.title || (slug
        ? slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Bali Tour Package');

    const pickupOptions = getDefaultPickupOptions(slug, type);
    const isMeetAtVenue = type.toLowerCase().includes('without hotel transfer') || type.toLowerCase().includes('meet at basecamp');

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [selectedCountry, setSelectedCountry] = useState(POPULAR_COUNTRIES[0]); // Default: Australia (+61)
    const [hasManualCountryPick, setHasManualCountryPick] = useState(false);
    const [phoneLocal, setPhoneLocal] = useState("");
    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [countryQuery, setCountryQuery] = useState("");
    const [nationality, setNationality] = useState("");
    const [pickupTime, setPickupTime] = useState(pickupOptions[0] || "08:00 AM – 08:30 AM");
    const [pickupPoint, setPickupPoint] = useState("");
    const [note, setNote] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [waConfirmed, setWaConfirmed] = useState(false);

    const countryDropdownRef = useRef(null);
    const countrySearchInputRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
                setIsCountryOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isCountryOpen && countrySearchInputRef.current) {
            countrySearchInputRef.current.focus();
        }
    }, [isCountryOpen]);

    const handleNationalityChange = (val) => {
        setNationality(val);
        if (!hasManualCountryPick) {
            const matched = findCountryByText(val);
            if (matched) {
                setSelectedCountry(matched);
            }
        }
    };

    const handleSelectCountry = (country) => {
        setSelectedCountry(country);
        setHasManualCountryPick(true);
        setIsCountryOpen(false);
        setCountryQuery("");
        if (!nationality.trim()) {
            setNationality(country.name);
        }
    };

    const fullPhone = formatInternationalPhone(selectedCountry.dial, phoneLocal);
    const localDigitsCount = phoneLocal.replace(/[^0-9]/g, "").length;

    const trimmedQuery = countryQuery.trim().toLowerCase();
    const filteredAllCountries = trimmedQuery
        ? ALL_COUNTRIES.filter(
              (c) =>
                  c.name.toLowerCase().includes(trimmedQuery) ||
                  c.dial.includes(trimmedQuery) ||
                  c.iso.toLowerCase().includes(trimmedQuery)
          )
        : ALL_COUNTRIES;

    const validateForm = () => {
        if (!name.trim() || !email.trim() || !phoneLocal.trim() || !nationality.trim()) {
            setErrorMsg("Please fill in your Full Name, Nationality, WhatsApp Number, and Email Address.");
            return false;
        }
        if (localDigitsCount < 6) {
            setErrorMsg("Please enter a valid WhatsApp phone number.");
            return false;
        }
        if (!isMeetAtVenue && !pickupPoint.trim()) {
            setErrorMsg("Please enter your Hotel / Villa Name or Area in Bali for pick-up.");
            return false;
        }
        setErrorMsg("");
        return true;
    };

    const handleCheckout = async () => {
        if (!validateForm()) return;
        setIsSubmitting(true);

        const orderData = {
            id: `${slug}-${type}`.replace(/[^a-zA-Z0-9]/g, '-').substring(0, 30),
            productName: `${formattedTitle} (${type})`.substring(0, 48),
            price: unitPrice,
            quantity: pax,
            customerName: name.trim(),
            email: email.trim(),
            phone: fullPhone,
            nationality: nationality.trim(),
            date,
            pickupTime,
            pickupPoint: pickupPoint.trim() || (isMeetAtVenue ? 'Meet at Venue / Harbor' : '-'),
            note: note.trim(),
        };

        localStorage.setItem('rukmanaPendingOrder', JSON.stringify(orderData));

        try {
            const response = await fetch('/api/xendit/create-invoice', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });
            const data = await response.json();

            if (data.invoiceUrl) {
                window.location.href = data.invoiceUrl;
            } else {
                setErrorMsg("Unable to initialize online payment right now. Please try again or use Pay on the Spot via WhatsApp.");
                setIsSubmitting(false);
            }
        } catch (error) {
            setErrorMsg("A network error occurred. Please check your connection and try again.");
            setIsSubmitting(false);
        }
    };

    const handleWhatsAppCheckout = () => {
        if (!validateForm()) return;

        trackPayOnSpotBooking({
            slug,
            title: formattedTitle,
            packageType: type,
            pax,
            unitPrice,
            totalPrice,
        });

        const message =
            `*NEW BOOKING (PAY ON THE SPOT)*\n\n` +
            `*Package:* ${formattedTitle}\n` +
            `*Option:* ${type}\n` +
            `*Date:* ${date}\n` +
            `*Pick-Up Window:* ${pickupTime}\n` +
            `*Travelers:* ${pax} Person(s)\n` +
            `*Total Price:* IDR ${totalPrice.toLocaleString('id-ID')}${approxTotalUsd > 0 ? ` (~$${approxTotalUsd} USD)` : ''}\n\n` +
            `*CUSTOMER DETAILS*\n` +
            `- Name: ${name.trim()}\n` +
            `- Email: ${email.trim()}\n` +
            `- WhatsApp: ${fullPhone}\n` +
            `- Nationality: ${nationality.trim()}\n` +
            `- Hotel / Pick-Up Point: ${pickupPoint.trim() || (isMeetAtVenue ? 'Meet at Venue / Harbor' : '-')}\n` +
            `- Special Note: ${note.trim() || '-'}\n\n` +
            `_Hi Rukmana Bali Tour, please confirm my booking with Pay on the Spot._`;

        const waUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
        setWaConfirmed(true);
        window.open(waUrl, '_blank');
    };

    return (
        <>
            <Navbar navclass="defaultscroll is-sticky" navlight={true} manuclass="!justify-end nav-light" />

            <section className="relative w-full py-24 md:py-28 bg-primary overflow-hidden">
                <Image
                    src="/images/bg/8.jpg"
                    alt="Complete Your Booking – Rukmana Bali Tour"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-slate-900"></div>
                <div className="container relative">
                    <div className="grid grid-cols-1 pb-4 text-center mt-10">
                        <h1 className="text-3xl leading-normal tracking-wider font-bold text-white">
                            Complete Your Booking
                        </h1>
                        <p className="text-white/75 text-sm mt-2">
                            {method === 'whatsapp'
                                ? "Reserve now & pay directly to your driver on the day of your trip."
                                : "Instant online confirmation with official printable E-Voucher."}
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative md:py-20 py-12 bg-gray-50 dark:bg-slate-800 min-h-screen">
                <div className="container relative mx-auto px-4">
                    <div className="grid md:grid-cols-12 grid-cols-1 gap-6">
                        <div className="lg:col-span-8 md:col-span-7">
                            <div className="p-6 md:p-8 rounded-xl shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 border-t-4 border-[#397A3D]">
                                <h2 className="text-2xl leading-normal font-semibold mb-2">Traveler &amp; Pick-Up Details</h2>
                                <p className="text-slate-400 text-sm mb-6">
                                    We use your WhatsApp &amp; email to confirm your booking and share your Bali driver details.
                                </p>

                                {errorMsg && (
                                    <div className="mb-5 p-3.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
                                        <FiAlertCircle className="size-5 shrink-0 mt-0.5" />
                                        <span>{errorMsg}</span>
                                    </div>
                                )}

                                {waConfirmed && (
                                    <div className="mb-5 p-4 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-2.5">
                                        <FiCheckCircle className="size-5 shrink-0 mt-0.5 text-[#397A3D]" />
                                        <div>
                                            <p className="font-semibold">Booking details opened in WhatsApp!</p>
                                            <p className="mt-0.5 text-emerald-700">Please send the pre-filled WhatsApp message so our admin team can confirm your reservation right away.</p>
                                        </div>
                                    </div>
                                )}

                                <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
                                    <div>
                                        <label className="font-semibold text-sm">Full Name <span className="text-red-500">*</span></label>
                                        <input
                                            type="text"
                                            className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                                            placeholder="e.g. John Anderson"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="font-semibold text-sm">Nationality <span className="text-red-500">*</span></label>
                                        <input
                                            type="text"
                                            className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                                            placeholder="e.g. Australia / UK / USA"
                                            value={nationality}
                                            onChange={(e) => handleNationalityChange(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {/* Searchable Country Dial Code Picker + WhatsApp Number */}
                                    <div className="relative" ref={countryDropdownRef}>
                                        <label className="font-semibold text-sm">WhatsApp Number <span className="text-red-500">*</span></label>
                                        <div className="mt-1.5 flex items-stretch h-10 rounded-md border border-gray-200 dark:border-gray-700 focus-within:border-[#397A3D] bg-transparent dark:bg-slate-900">
                                            <button
                                                type="button"
                                                onClick={() => setIsCountryOpen((prev) => !prev)}
                                                aria-label="Select country dial code"
                                                aria-expanded={isCountryOpen}
                                                className="inline-flex items-center gap-1.5 px-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border-r border-gray-200 dark:border-gray-700 rounded-s-md text-sm font-medium text-slate-800 dark:text-slate-200 shrink-0 cursor-pointer transition"
                                            >
                                                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold rounded bg-[#397A3D]/10 text-[#397A3D]">
                                                    {selectedCountry.iso}
                                                </span>
                                                <span>{selectedCountry.dial}</span>
                                                <FiChevronDown className={`size-3.5 text-slate-400 transition-transform ${isCountryOpen ? "rotate-180" : ""}`} />
                                            </button>

                                            <input
                                                type="tel"
                                                className="w-full py-2 px-3 bg-transparent dark:text-slate-200 rounded-e-md outline-none text-sm"
                                                placeholder="412 345 678"
                                                value={phoneLocal}
                                                onChange={(e) => setPhoneLocal(e.target.value)}
                                                required
                                            />
                                        </div>

                                        {fullPhone && localDigitsCount >= 5 && (
                                            <p className="text-[11px] text-[#397A3D] mt-1 font-medium">
                                                WhatsApp: {fullPhone} ({selectedCountry.name})
                                            </p>
                                        )}

                                        {isCountryOpen && (
                                            <div className="absolute start-0 top-[72px] z-50 w-72 sm:w-80 rounded-lg bg-white dark:bg-slate-900 shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                                                <div className="p-2 border-b border-gray-100 dark:border-gray-800 bg-slate-50 dark:bg-slate-800/60">
                                                    <div className="relative flex items-center">
                                                        <FiSearch className="size-3.5 text-slate-400 absolute start-2.5 pointer-events-none" />
                                                        <input
                                                            ref={countrySearchInputRef}
                                                            type="text"
                                                            value={countryQuery}
                                                            onChange={(e) => setCountryQuery(e.target.value)}
                                                            onKeyDown={(e) => {
                                                                if (e.key === "Escape") setIsCountryOpen(false);
                                                            }}
                                                            placeholder="Search country or +code..."
                                                            className="w-full ps-8 pe-3 py-1.5 text-xs rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 outline-none focus:border-[#397A3D]"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="max-h-60 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-800/50 text-sm">
                                                    {!trimmedQuery && (
                                                        <div className="py-1">
                                                            <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                                                Popular Visitor Countries
                                                            </div>
                                                            {POPULAR_COUNTRIES.map((c) => {
                                                                const isSelected = selectedCountry.iso === c.iso;
                                                                return (
                                                                    <button
                                                                        type="button"
                                                                        key={`pop-${c.iso}`}
                                                                        onClick={() => handleSelectCountry(c)}
                                                                        className={`w-full px-3 py-2 flex items-center justify-between text-start hover:bg-[#397A3D]/5 dark:hover:bg-slate-800 cursor-pointer ${
                                                                            isSelected ? "bg-[#397A3D]/10 font-semibold text-[#397A3D]" : "text-slate-700 dark:text-slate-200"
                                                                        }`}
                                                                    >
                                                                        <span className="flex items-center gap-2 truncate">
                                                                            <span className="inline-block w-7 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                                                                {c.iso}
                                                                            </span>
                                                                            <span className="truncate">{c.name}</span>
                                                                        </span>
                                                                        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 shrink-0">
                                                                            <span>{c.dial}</span>
                                                                            {isSelected && <FiCheck className="size-3.5 text-[#397A3D]" />}
                                                                        </span>
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    )}

                                                    <div className="py-1">
                                                        <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                                            {trimmedQuery ? "Matching Countries" : "All Countries (A–Z)"}
                                                        </div>
                                                        {filteredAllCountries.length === 0 ? (
                                                            <p className="px-3 py-3 text-xs text-slate-400 text-center">
                                                                No country found for &ldquo;{countryQuery}&rdquo;
                                                            </p>
                                                        ) : (
                                                            filteredAllCountries.map((c) => {
                                                                const isSelected = selectedCountry.iso === c.iso;
                                                                return (
                                                                    <button
                                                                        type="button"
                                                                        key={c.iso}
                                                                        onClick={() => handleSelectCountry(c)}
                                                                        className={`w-full px-3 py-2 flex items-center justify-between text-start hover:bg-[#397A3D]/5 dark:hover:bg-slate-800 cursor-pointer ${
                                                                            isSelected ? "bg-[#397A3D]/10 font-semibold text-[#397A3D]" : "text-slate-700 dark:text-slate-200"
                                                                        }`}
                                                                    >
                                                                        <span className="flex items-center gap-2 truncate">
                                                                            <span className="inline-block w-7 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                                                                {c.iso}
                                                                            </span>
                                                                            <span className="truncate">{c.name}</span>
                                                                        </span>
                                                                        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 shrink-0">
                                                                            <span>{c.dial}</span>
                                                                            {isSelected && <FiCheck className="size-3.5 text-[#397A3D]" />}
                                                                        </span>
                                                                    </button>
                                                                );
                                                            })
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="font-semibold text-sm">Email Address <span className="text-red-500">*</span></label>
                                        <input
                                            type="email"
                                            className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="font-semibold text-sm">
                                            {isMeetAtVenue ? 'Preferred Arrival / Session Window' : 'Preferred Pick-Up Time Window'} <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative mt-1.5">
                                            <select
                                                className="w-full py-2 pl-3 pr-10 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D] appearance-none text-sm"
                                                value={pickupTime}
                                                onChange={(e) => setPickupTime(e.target.value)}
                                            >
                                                {pickupOptions.map((opt) => (
                                                    <option key={opt} value={opt}>{opt}</option>
                                                ))}
                                            </select>
                                            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                                                <FiChevronDown className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="font-semibold text-sm">
                                            {isMeetAtVenue ? 'Meeting Point Note (Optional)' : 'Hotel / Villa Name & Area in Bali'}
                                            {!isMeetAtVenue && <span className="text-red-500"> *</span>}
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full mt-1.5 py-2 px-3 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                                            placeholder={isMeetAtVenue ? 'Optional meeting note...' : 'e.g. The Kayon Resort, Ubud (Room 204)'}
                                            value={pickupPoint}
                                            onChange={(e) => setPickupPoint(e.target.value)}
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="font-semibold text-sm">Special Requests / Dietary Notes (Optional)</label>
                                        <textarea
                                            className="w-full mt-1.5 py-2 px-3 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                                            placeholder="e.g. Vegetarian meal, child seat request, exact flight/hotel details..."
                                            value={note}
                                            onChange={(e) => setNote(e.target.value)}
                                            rows="3"
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-4 md:col-span-5">
                            <div className="p-6 rounded-xl shadow dark:shadow-gray-700 bg-white dark:bg-slate-900 sticky top-28 border border-slate-100 dark:border-gray-800">
                                <h3 className="text-xl text-center leading-normal font-semibold mb-5 pb-3 border-b border-slate-100">Booking Summary</h3>

                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between items-start gap-3">
                                        <span className="text-slate-400 shrink-0">Package:</span>
                                        <span className="font-semibold text-right">{formattedTitle}</span>
                                    </div>
                                    <div className="flex justify-between items-start gap-3">
                                        <span className="text-slate-400 shrink-0">Option:</span>
                                        <span className="font-medium text-right">{type || "-"}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Trip Date:</span>
                                        <span className="font-medium">{date}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Travelers:</span>
                                        <span className="font-medium">{pax} Person(s)</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs text-slate-400">
                                        <span>Rate per person:</span>
                                        <span>IDR {unitPrice.toLocaleString('id-ID')}{approxUnitUsd > 0 ? ` (~$${approxUnitUsd})` : ''}</span>
                                    </div>
                                </div>

                                <div className="border-t border-slate-200 dark:border-gray-800 pt-4 mt-5">
                                    <div className="flex justify-between items-baseline mb-5">
                                        <span className="font-semibold text-base">Total Price:</span>
                                        <div className="text-right">
                                            <span className="font-bold text-[#397A3D] text-xl block">
                                                IDR {totalPrice.toLocaleString('id-ID')}
                                            </span>
                                            {approxTotalUsd > 0 && (
                                                <span className="text-xs text-slate-500 font-medium">
                                                    Approx. ~${approxTotalUsd} USD
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {method === 'whatsapp' ? (
                                        <button
                                            type="button"
                                            onClick={handleWhatsAppCheckout}
                                            className="py-3 px-5 inline-flex items-center justify-center gap-2 tracking-wide align-middle duration-300 text-base text-center bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md w-full font-semibold shadow cursor-pointer"
                                        >
                                            <FaWhatsapp className="w-5 h-5 shrink-0" />
                                            <span>Confirm Booking via WhatsApp</span>
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            disabled={isSubmitting}
                                            onClick={handleCheckout}
                                            className="py-3 px-5 inline-flex items-center justify-center gap-2 tracking-wide align-middle duration-300 text-base text-center bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md w-full font-semibold shadow disabled:opacity-60 cursor-pointer"
                                        >
                                            <FiLock className="w-4 h-4 shrink-0" />
                                            <span>{isSubmitting ? "Redirecting to Xendit..." : "Proceed to Secure Payment"}</span>
                                        </button>
                                    )}

                                    <p className="text-xs text-center text-slate-400 mt-3">
                                        {method === 'whatsapp'
                                            ? "No upfront payment required. Pay cash on the day of your tour."
                                            : "256-bit SSL encrypted checkout powered by Xendit."}
                                    </p>
                                </div>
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

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="text-center mt-32 text-xl font-bold">Loading booking summary...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}
