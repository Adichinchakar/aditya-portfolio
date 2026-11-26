"use client";

import { motion } from "@/lib/motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SystemPreview } from "./system-preview";

export function Hero() {
    return (
        <section className="relative px-6 pt-12 md:pt-20 pb-24 overflow-hidden bg-zinc-50">
            {/* Ambient glows */}

            {/* Back link */}
            <div className="absolute top-8 left-0 w-full px-6 z-50">
                <div className="container mx-auto max-w-6xl">
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors group"
                    >
                        <ArrowLeft strokeWidth={1.5} className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span className="text-sm font-semibold tracking-wide">Back to Case Studies</span>
                    </Link>
                </div>
            </div>

            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-600 text-sm font-semibold mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-300 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900"></span>
                            </span>
                            Design System · Case Study · 6 min read
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-zinc-900 tracking-tighter mb-8 leading-[1.05]">
                            Simplifai{" "}
                            <br />
                            <span className="">
                                Design System
                            </span>
                        </h1>

                        <p className="text-xl text-zinc-500 max-w-2xl leading-relaxed font-medium">
                            Scaling AI-native interfaces with a semantic token architecture and a token-driven Figma → React sync pipeline — one library serving 5 product teams.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl border border-white/50 bg-white overflow-hidden p-2 shadow-[0_20px_60px_rgb(0,0,0,0.1)]">
                            <div className="bg-zinc-50 rounded-xl p-6 border border-white/60">
                                <div className="pointer-events-none origin-top overflow-hidden rounded-xl border border-slate-200/50 shadow-2xl bg-white w-full h-[300px] sm:h-[380px] md:h-[450px] lg:h-[400px] xl:h-[450px] relative">
                                    <div className="absolute top-0 left-0 w-[900px] origin-top-left scale-[0.4] sm:scale-[0.55] md:scale-[0.7] lg:scale-[0.55] xl:scale-[0.65]">
                                        <SystemPreview />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
