'use client'
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch, FiMapPin, FiChevronDown, FiGrid } from 'react-icons/fi';

const baliAreas = [
    { label: "Ubud & Gianyar", value: "ubud" },
    { label: "Nusa Penida (Klungkung)", value: "klungkung" },
    { label: "Uluwatu, Jimbaran & Nusa Dua (Badung)", value: "badung" },
    { label: "East Bali, Lempuyang & Tulamben (Karangasem)", value: "karangasem" },
    { label: "Tanah Lot (Tabanan)", value: "tabanan" },
    { label: "Mount Batur, Kintamani (Bangli)", value: "bangli" },
    { label: "Lovina & North Bali (Buleleng)", value: "buleleng" },
];

const categories = [
    { label: "All Categories", value: "" },
    { label: "Day Tours", value: "tours" },
    { label: "Adventure Activities", value: "activities" },
    { label: "Attraction Tickets", value: "tickets" },
];

export default function Search({ initialKeyword = "", initialCity = "", initialCategory = "" }) {
    const [keyword, setKeyword] = useState(initialKeyword);
    const [city, setCity] = useState(initialCity);
    const [category, setCategory] = useState(initialCategory);

    const router = useRouter();

    useEffect(() => { setKeyword(initialKeyword); }, [initialKeyword]);
    useEffect(() => { setCity(initialCity); }, [initialCity]);
    useEffect(() => { setCategory(initialCategory); }, [initialCategory]);

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (keyword.trim()) params.set('q', keyword.trim());
        if (city) params.set('city', city);
        if (category) params.set('category', category);
        const queryString = params.toString();
        router.push('/packages' + (queryString ? '?' + queryString : ''));
    };

    return (
        <div className="grid grid-cols-1">
            <form onSubmit={handleSearch} className="p-6 bg-white dark:bg-slate-900 rounded-xl shadow dark:shadow-gray-700 border border-slate-100 dark:border-gray-800">
                <div className="registration-form text-dark text-start">
                    <div className="grid lg:grid-cols-12 md:grid-cols-2 grid-cols-1 gap-4">
                        <div className="lg:col-span-5">
                            <label htmlFor="package-keyword" className="form-label font-medium text-sm text-slate-900 dark:text-white">Search Experience:</label>
                            <div className="relative mt-1.5">
                                <FiSearch className="size-[18px] absolute top-[11px] start-3 text-slate-400" />
                                <input
                                    name="q"
                                    type="text"
                                    id="package-keyword"
                                    className="w-full py-2 px-3 ps-10 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D]"
                                    placeholder="e.g. Nusa Penida, ATV, Rafting, Batur..."
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-3">
                            <label htmlFor="package-category" className="form-label font-medium text-sm text-slate-900 dark:text-white">Category:</label>
                            <div className="relative mt-1.5">
                                <FiGrid className="size-[17px] absolute top-[11px] start-3 text-slate-400 pointer-events-none" />
                                <select
                                    id="package-category"
                                    className="w-full px-3 ps-10 pr-9 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D] appearance-none leading-tight"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    {categories.map((cat) => (
                                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 end-3 flex items-center pointer-events-none text-slate-400">
                                    <FiChevronDown className="w-4 h-4" />
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2">
                            <label htmlFor="package-location" className="form-label font-medium text-sm text-slate-900 dark:text-white">Bali Area:</label>
                            <div className="relative mt-1.5">
                                <FiMapPin className="size-[17px] absolute top-[11px] start-3 text-slate-400 pointer-events-none" />
                                <select
                                    id="package-location"
                                    className="w-full px-3 ps-9 pr-8 h-10 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border border-gray-200 dark:border-gray-700 focus:border-[#397A3D] appearance-none leading-tight truncate"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                >
                                    <option value="">All Areas</option>
                                    {baliAreas.map((area) => (
                                        <option key={area.value} value={area.value}>{area.label}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 end-2.5 flex items-center pointer-events-none text-slate-400">
                                    <FiChevronDown className="w-4 h-4" />
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 flex items-end">
                            <button
                                type="submit"
                                className="py-2 px-5 h-10 inline-block font-semibold tracking-wide align-middle duration-300 text-base text-center bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md w-full cursor-pointer"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
