"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return(
        <nav className="p-6 md:px-16 md:py-10">
            <div className="flex items-center justify-between">
                {/* logo & title */}
                <div className="flex items-center gap-3">
                    <Image src="/logo.png" alt="Zest Logo" width={60} height={40} />
                    <h1 className="font-bold text-2xl">Zest</h1>
                </div>

                {/* desktop nav links */}
                <ul className="items-center gap-10 hidden md:flex">
                    <li className="inline-flex items-center gap-1 cursor-pointer">
                        Products
                        <ChevronDown size={16} />
                    </li>
                    <li className="inline-flex items-center gap-1 cursor-pointer">
                        Use Cases
                        <ChevronDown size={16} />
                    </li>
                    <li className="cursor-pointer">Company</li>
                    <li className="cursor-pointer">Resources</li>
               </ul>
               {/* cta buttons */}

               <div className="flex items-center gap-4">
                    <button className="font-semibold ">Login</button>
                    <button className="rounded-xl bg-[#0a0a0a] py-3 px-6 text-[#fafafa] hidden md:block">Get Started Free</button>
                    <button
                        className="rounded-full border border-slate-300 p-2 md:hidden"
                        onClick={() => setMobileOpen((open) => !open)}
                        aria-expanded={mobileOpen}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
               </div>
            </div>

            {/* mobile dropdown */}
            {mobileOpen && (
                <div className="mt-4 rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-lg shadow-slate-200/50 md:hidden">
                    <ul className="flex flex-col gap-4 text-lg">
                        <li className="flex items-center justify-between rounded-2xl px-4 py-3 hover:bg-slate-100">
                            <span>Products</span>
                            <ChevronDown size={16} />
                        </li>
                        <li className="flex items-center justify-between rounded-2xl px-4 py-3 hover:bg-slate-100">
                            <span>Use Cases</span>
                            <ChevronDown size={16} />
                        </li>
                        <li className="rounded-2xl px-4 py-3 hover:bg-slate-100">Company</li>
                        <li className="rounded-2xl px-4 py-3 hover:bg-slate-100">Resources</li>
                        <li className="rounded-2xl bg-slate-950 px-4 py-3 text-center text-white">Get Started Free</li>
                    </ul>
                </div>
            )}
        </nav>
    )
}