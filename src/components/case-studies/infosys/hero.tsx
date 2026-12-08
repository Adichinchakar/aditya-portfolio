"use client";

import React from "react";
import { motion } from "@/lib/motion";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

function MetricCard({
    value,
    label,
    sub,
}: {
    value: string;
    label: string;
    sub?: string;
}) {
    return (
        <div className="rounded-3xl bg-white border border-zinc-200 p-5">
            <div>
                <div className="text-3xl font-semibold text-zinc-900 mb-1 tracking-tighter tabular-nums">{value}</div>
                <div className="text-xs font-semibold text-zinc-500">{label}</div>
                {sub && <div className="text-xs text-zinc-500 mt-1">{sub}</div>}
            </div>
        </div>
    );
}

export function Hero() {
    return (
        <section className="relative pt-12 md:pt-20 pb-20 px-6 overflow-hidden border-t border-zinc-200">

            <div className="container mx-auto max-w-6xl relative z-10">
                <Link
                    href="/work"
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-12 transition-colors group rounded-md px-2 py-1 -ml-2"
                >
                    <ArrowLeft strokeWidth={1.5} className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                    <span className="text-sm font-semibold tracking-wide">Back to Case Studies</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring" as const, stiffness: 260, damping: 22 }}
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-500 text-sm font-semibold mb-8">
                            <span className="relative flex h-2 w-2" aria-hidden="true">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75 motion-reduce:animate-none" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900" />
                            </span>
                            Enterprise · Fortune 500 · Senior Product Designer
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tighter text-zinc-900 mb-6 leading-[1.05]">
                            Infosys:<br />
                            <span className="">
                                GenAI for EdTech
                            </span>
                            <br />
                            <span className="text-zinc-500 font-semibold text-4xl sm:text-5xl md:text-6xl">
                                teachers trust.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-zinc-500 max-w-lg mb-3 leading-relaxed font-medium">
                            Designing AI tooling for K-12 education — where the hard part isn&rsquo;t the model, it&rsquo;s getting teachers to trust its output enough to act on it. Shipped inside a Fortune Global 500 delivery org, with stakeholders at every layer.
                        </p>
                        <div className="space-y-2 mb-6">
                            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-zinc-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 mt-1.5 shrink-0" />
                                <p className="text-sm text-zinc-700 leading-relaxed"><span className="font-semibold text-zinc-900">GenAI for EdTech</span> — AI rubric engines and adaptive recommendation UX for K-12 education. The flagship work on this page: trust, latency, and a design system across five teams.</p>
                            </div>
                            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-zinc-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 mt-1.5 shrink-0" />
                                <p className="text-sm text-zinc-700 leading-relaxed"><span className="font-semibold text-zinc-900">Enterprise talent platform</span> — a second engagement: an internal marketplace matching a global workforce to projects across delivery units, geographies, and skill domains.</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-zinc-900 text-xs font-semibold tracking-wide border border-zinc-200">
                                Senior Product Designer
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-zinc-500 text-xs font-semibold border border-zinc-200">
                                2023 – Present
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-zinc-500 text-xs font-semibold border border-zinc-200">
                                Infosys · Fortune Global 500
                            </span>
                        </div>

                        <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-zinc-200">
                            <Lock strokeWidth={1.5} className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
                            <p className="text-sm text-zinc-700 font-medium">
                                Selected work shown. I&rsquo;m happy to walk through the deeper process and artifacts on a call.
                            </p>
                        </div>
                    </motion.div>

                    {/* Metrics dashboard */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring" as const, stiffness: 240, damping: 22, delay: 0.15 }}
                        className="relative"
                        aria-label="Key outcomes"
                    >
                        <div className="relative rounded-3xl border border-zinc-200 bg-zinc-100 overflow-hidden p-2 shadow-[0_20px_60px_rgb(0,0,0,0.5)]">
                            <div className="bg-zinc-100 rounded-xl p-6 border border-zinc-200">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-zinc-900 font-medium text-sm">Key outcomes</h2>
                                    <div className="flex gap-2" aria-hidden="true">
                                        <div className="w-2 h-2 rounded-full bg-zinc-700" />
                                        <div className="w-2 h-2 rounded-full bg-zinc-900" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <MetricCard value="~70%" label="Faster assessment" sub="vs. manual baseline" />
                                    <MetricCard value="3" label="AI tools shipped" sub="In production" />
                                    <MetricCard value="0" label="Design-system forks" sub="across 5 product teams" />
                                    <MetricCard value="≈2×" label="AI-output acceptance" sub="usability testing · directional" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
