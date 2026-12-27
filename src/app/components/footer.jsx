import React from "react";
import Link from "next/link";
import Image from "next/image";

import { footerCompany, footerSocial } from "../data/data";
import { TRIPADVISOR_REVIEW_URL } from "@/lib/config";
import {FiMapPin, FiMail, FiPhone} from 'react-icons/fi';
import { FaBuilding } from "react-icons/fa";
import { MdChevronRight } from "react-icons/md";

const paymentMethods = [
    {src:'/images/payments/visa.jpg', alt:'Visa'},
    {src:'/images/payments/mastercard.jpg', alt:'Mastercard'},
    {src:'/images/payments/paypal.jpg', alt:'Paypal'},
    {src:'/images/payments/american-express.jpg', alt:'American Express'},
];

export default function Footer(){
    return(
        <footer className="footer bg-[#0B472D] dark:bg-emerald-900 relative text-gray-200 dark:text-gray-200">    
            <div className="container relative">
                <div className="grid grid-cols-12">
                    <div className="col-span-12">
                        <div className="py-[60px] px-0">
                            <div className="grid md:grid-cols-12 grid-cols-1 gap-6">
                                <div className="lg:col-span-3 md:col-span-12">
                                    <Link href="/" className="text-[22px] focus:outline-none">
                                        <Image src='/images/logo-rubt-light.png' width={133} height={28} alt="Rukmana Bali Tour"/>
                                    </Link>
                                    <p className="mt-6 text-gray-300">Private Bali day tours, Nusa Penida island trips, and outdoor adventures curated by an experienced local Bali team.</p>
                                    <div className="mt-4 flex items-start">
                                        <a href={TRIPADVISOR_REVIEW_URL} target="_blank" rel="noopener noreferrer" aria-label="Rukmana Bali Tour on TripAdvisor">
                                            <Image src="/images/tripadvisor/1.png" width={120} height={60} alt="TripAdvisor Travelers Choice Award" className="opacity-90 invert hover:opacity-100 transition"/>
                                        </a>
                                    </div>
                                </div>

                                <div className="lg:col-span-3 md:col-span-4">
                                    <div className="lg:ms-8">
                                        <h5 className="tracking-[1px] text-gray-100 font-semibold">Office</h5>
                                        {/* <h5 className="tracking-[1px] text-gray-100 mt-6">PT. Rejeki Utama Kencana</h5> */}

                                        <div className="flex mt-7">
                                            <FiMapPin className="size-4 text-[#397A3D] me-2 mt-1"></FiMapPin>
                                            <div className="">
                                                <h6 className="text-gray-300">Jl. Mangut No.19, Carangsari,<br/> Kec. Petang, Kabupaten Badung, Bali 80353</h6>
                                            </div>
                                        </div>

                                        <div className="flex mt-4">
                                            <FiMail className="size-4 text-[#397A3D] me-2 mt-1"></FiMail>
                                            <div className="">
                                                <Link href="mailto:info@rukmanabalitour.com" className="text-slate-300 hover:text-slate-400 duration-500 ease-in-out">info@rukmanabalitour.com</Link>
                                            </div>
                                        </div>
                        
                                        <div className="flex mt-4">
                                            <FiPhone className="size-4 text-[#397A3D] me-2 mt-1"></FiPhone>
                                            <div className="">
                                                <Link href="https://wa.me/6287862207901" className="text-slate-300 hover:text-slate-400 duration-500 ease-in-out">+62 878-6220-7901</Link>
                                            </div>
                                        </div>

                                        <div className="flex mt-4">
                                            <FaBuilding className="size-4 text-[#397A3D] me-2 mt-1"></FaBuilding>
                                            <div className="">
                                                <h6 className="text-gray-300">PT. Rejeki Utama Kencana</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                
                                <div className="lg:col-span-3 md:col-span-4">
                                    <div className="lg:ms-8">
                                        <h5 className="tracking-[1px] text-gray-100 font-semibold">Company</h5>
                                        <ul className="list-none footer-list mt-6">
                                            {footerCompany.map((item, index) => {
                                                return (
                                                <li className="mt-[10px] first:mt-0" key={index}>
                                                    <Link
                                                    href={item.link}
                                                    className="flex items-center text-gray-300 hover:text-gray-400 duration-500 ease-in-out"
                                                    >
                                                    <MdChevronRight className="text-base me-1 flex-shrink-0" />
                                                    <span>{item.name}</span>
                                                    </Link>
                                                </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </div>
    
                                <div className="lg:col-span-3 md:col-span-4">
                                    <div className="lg:ms-8">
                                        <h5 className="tracking-[1px] text-gray-100 font-semibold">Social Media</h5>

                                        <ul className="list-none mt-6 space-x-1">
                                        {footerSocial.map((item,index)=>{
                                            let Icon = item.icon
                                            return(
                                                <li className="inline" key={index}><Link href={item.link} target="_blank" className="size-8 inline-flex items-center justify-center tracking-wide align-middle text-base border border-gray-800 dark:border-slate-800 rounded-md hover:bg-[#DEA243] hover:text-white text-slate-300"><Icon className="size-4 align-middle" title="Follow Rukmana Bali Tour"></Icon></Link></li>
                                            )
                                        })}
                                        </ul>
                                    </div>
                                    <div className="lg:ms-8 mt-6">
                                        <h5 className="tracking-[1px] text-gray-100 font-semibold">Accepted Payment</h5>
                                        <div className="mt-6 flex items-center gap-3">
                                            {paymentMethods.map((item, index) => (
                                                <Image
                                                    key={index}
                                                    src={item.src}
                                                    alt={item.alt}
                                                    width={50}
                                                    height={30}
                                                    className="opacity-80 hover:opacity-100 transition"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-[30px] px-0 border-t border-slate-800">
                <div className="container relative text-center">
                    <div className="grid grid-cols-1">
                        <div className="text-center">
                            <p className="mb-0">© {new Date().getFullYear()} Rukmana Bali Tour</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}