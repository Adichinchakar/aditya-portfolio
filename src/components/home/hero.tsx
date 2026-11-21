"use client";

import React, { useState } from "react";
import { motion, MotionConfig } from "@/lib/motion";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { ContactSheet } from "@/components/ui/contact-sheet";
import { HeroVisual } from "@/components/home/hero-visual";
import Link from "next/link";

// ─── Proof strip — outcomes first, each links to its receipt ─────────────────

const PROOF_STATS = [
    {
        value: "96.3%",
        label: "of the top 1M sites fail WCAG — WebAIM 2024. Aulys is my answer to it",
        href: "/work/aulys",
    },
    {
        value: "2",
        label: "accessibility products shipped solo — a Figma plugin and a VS Code extension",
        href: "/work/aulys-code",
    },
    {
        value: "73%",
        label: "adoption lift after redesigning Simplifai's workflow engine",
        href: "/work/simplifai",
    },
];

// ─── Hero ─────────────────────────────────────────────────────────────────────

export function Hero() {
    const [isContactSheetOpen, setIsContactSheetOpen] = useState(false);

    return (
        <MotionConfig reducedMotion="user">
        <section
            className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 pt-16 md:pt-24 pb-16 md:pb-24 overflow-hidden selection:bg-zinc-200 bg-background"
        >
            {/* Design System Artifact Moment — assembled isometric layers */}
            <HeroVisual />

            <div className="max-w-4xl w-full z-10 flex flex-col items-start text-left">

                <div className="flex flex-col items-start gap-6 w-full">

                    {/* Availability pill */}
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        onClick={() => setIsContactSheetOpen(true)}
                        className="group flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-zinc-50 border border-zinc-200/90 hover:border-zinc-300 transition-colors cursor-pointer"
                    >
                        <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                        <span className="text-xs font-medium text-zinc-600 group-hover:text-zinc-900 transition-colors">
                            Open to the right conversation
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-700 transition-colors group-hover:translate-x-0.5" />
                    </motion.button>

                    {/* H1 — calm, authoritative positioning */}
                    <motion.h1
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
                        className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-zinc-900 leading-[1.08] max-w-3xl"
                    >
                        I design enterprise AI products —{" "}
                        <span className="text-zinc-500">and build the accessibility tooling they ship with.</span>
                    </motion.h1>

                    {/* Subline — identity + receipts in one breath */}
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
                        className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed"
                    >
                        Senior Product Designer · 9 years across EdTech, HealthTech and
                        enterprise SaaS, specialising in accessibility. I built Aulys, a
                        WCAG 2.2 Figma plugin, and Aulys Code, a VS Code extension that
                        flags violations as you type — both shipped solo.
                    </motion.p>

                    {/* CTAs — 1 primary and 1 secondary */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-1"
                    >
                        <Link
                            href="/work"
                            className="px-6 py-3 rounded-lg bg-zinc-900 text-white font-medium text-sm flex items-center gap-2 hover:bg-zinc-800 active:scale-[0.98] transition-colors shadow-sm group"
                        >
                            See the work
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <button
                            onClick={() => setIsContactSheetOpen(true)}
                            className="px-6 py-3 rounded-lg bg-white text-zinc-900 font-medium text-sm flex items-center gap-2 border border-zinc-200 shadow-sm hover:bg-zinc-50 hover:border-zinc-300 active:scale-[0.98] transition-colors"
                        >
                            Let&apos;s talk
                        </button>
                    </motion.div>

                    {/* Proof strip — data receipts with tabular figures */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.34, ease: "easeOut" }}
                        className="w-full pt-8"
                    >
                        <ul className="flex flex-col sm:flex-row w-full divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 rounded-xl border border-zinc-200 bg-white list-none overflow-hidden">
                            {PROOF_STATS.map((stat) => (
                                <li key={stat.href} className="flex-1">
                                    <Link
                                        href={stat.href}
                                        className="group flex h-full flex-col justify-center gap-1.5 px-5 py-4 hover:bg-zinc-50/70 transition-colors focus-visible:outline-none focus-visible:bg-zinc-50/80"
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-3xl font-semibold tracking-tight text-zinc-900 leading-none tabular-nums">
                                                {stat.value}
                                            </span>
                                            <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                                        </div>
                                        <span className="text-sm text-zinc-500 leading-snug">
                                            {stat.label}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>

            <ContactSheet
                isOpen={isContactSheetOpen}
                onClose={() => setIsContactSheetOpen(false)}
            />
        </section>
        </MotionConfig>
    );
}
