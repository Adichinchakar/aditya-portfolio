"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { ContactSheet } from "@/components/ui/contact-sheet";

const navLinks = [
    { href: "/work", label: "Work" },
    { href: "/now", label: "Now" },
    { href: "/compatibility", label: "AI Match" },
    { href: "/writing", label: "Writing" },
    { href: "/resume", label: "Resume" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isContactSheetOpen, setIsContactSheetOpen] = useState(false);
    const pathname = usePathname();
    // "page" on the exact route, "true" inside its section (e.g. a case study under /work)
    const current = (href: string) => (pathname === href ? "page" : pathname.startsWith(href + "/") ? "true" : undefined);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled ? "py-4 bg-background border-b border-zinc-100" : "py-6 bg-transparent"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <Link href="/" className="text-2xl font-semibold text-zinc-900 hover:text-accent-strong transition-colors rounded-md px-2 py-1 -ml-2">
                        <span className="font-semibold text-zinc-900">Aditya</span><span className="font-normal text-zinc-500">Chinchakar</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {/* Live Plugin badge */}
                        <Link
                            href="https://www.figma.com/community/plugin/1571488947872228693"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-zinc-200 bg-zinc-100 hover:bg-zinc-100 hover:border-zinc-300 transition-all duration-200 overflow-hidden"
                        >
                            {/* Shimmer sweep on hover */}
                            {/* Pulsing live dot */}
                            <span className="relative flex h-2 w-2 shrink-0">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-300 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900" />
                            </span>
                            <span className="text-xs font-semibold text-zinc-600 tracking-wide">Live Plugin</span>
                            <svg className="w-3 h-3 text-zinc-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15M19.5 4.5H8.25M19.5 4.5v11.25" />
                            </svg>
                        </Link>

                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                aria-current={current(link.href)}
                                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors rounded-md px-3 py-1.5 aria-[current]:text-zinc-900 aria-[current]:underline aria-[current]:decoration-accent aria-[current]:decoration-2 aria-[current]:underline-offset-8"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <button
                            onClick={() => setIsContactSheetOpen(true)}
                            className="px-5 py-2 rounded-lg bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-700 transition-colors shadow-sm"
                        >
                            Let's talk
                        </button>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-foreground rounded-md"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMobileMenuOpen ? <X strokeWidth={1.5} size={24} /> : <Menu strokeWidth={1.5} size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-full left-0 right-0 bg-background border-b border-zinc-200 p-6 md:hidden flex flex-col gap-4"
                        >
                            <Link
                                href="https://www.figma.com/community/plugin/1571488947872228693"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-zinc-100 w-fit"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span className="relative flex h-2 w-2 shrink-0">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-300 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900" />
                                </span>
                                <span className="text-sm font-semibold text-zinc-600">Live Plugin</span>
                            </Link>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    aria-current={current(link.href)}
                                    className="text-lg font-medium hover:text-zinc-900 transition-colors rounded-md px-3 py-2 aria-[current]:underline aria-[current]:decoration-accent aria-[current]:decoration-2 aria-[current]:underline-offset-8"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <button
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setIsContactSheetOpen(true);
                                }}
                                className="w-full text-left text-lg font-medium text-accent hover:opacity-80 transition-opacity mt-4 rounded-md px-3 py-2"
                            >
                                Let's talk
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <ContactSheet
                isOpen={isContactSheetOpen}
                onClose={() => setIsContactSheetOpen(false)}
            />
        </>
    );
}
