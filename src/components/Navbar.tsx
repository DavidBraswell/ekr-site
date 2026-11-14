"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { usePathname} from "next/navigation";


export default function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex flex-col items-center text-center leading-tight">
                <span className="font-heading text-3xl font-semibold text-amber">
                    {site.name}
                </span>
                <span className="text-l tracking-widest text-slate-700">
                    {site.title}
                </span>
            </Link>

            {/* Desktop links */}
            <ul className="hidden items-center text-xl gap-8 md:flex">
            {site.nav.map((item) => (
                <li key={item.href}>
                    <Link
                        href={item.href}
                        className={`transition-colors duration-200 ${
                            pathname === item.href
                            ? "text-amber"
                            : "text-slate-700 hover:text-amber"
                        }`}
                        >
                        {item.label}
                    </Link>
                </li>
            ))}
            
            </ul>

            {/* Mobile: call button + menu toggle */}
            <div className="flex items-center gap-2 md:hidden">
            <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Toggle menu"
                className="rounded p-2 text-slate-900"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? (
                    <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                )}
                </svg>
            </button>
            </div>
        </nav>

        {/* Mobile menu */}
        {open && (
            <ul id="mobile-menu" className="border-t border-slate-200 px-4 pb-4 md:hidden">
            {site.nav.map((item) => (
                <li key={item.href}>
                <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-slate-700"
                >
                    {item.label}
                </Link>
                </li>
            ))}
            </ul>
        )}
        </header>
    );
    }
