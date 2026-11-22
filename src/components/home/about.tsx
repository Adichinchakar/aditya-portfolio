"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "@/lib/motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactSheet } from "@/components/ui/contact-sheet";

function parseStatValue(val: string) {
    const m = val.match(/^(\$?)(\d+)(.*)$/);
    if (!m) return { prefix: "", num: 0, suffix: val };
    return { prefix: m[1], num: parseInt(m[2]), suffix: m[3] };
}

function AnimatedCounter({ value, isInView }: { value: string; isInView: boolean }) {
    const { prefix, num, suffix } = parseStatValue(value);
    const count = useMotionValue(num);
    const rounded = useTransform(count, Math.round);

    useEffect(() => {
        if (!isInView) return;
        count.set(0);
        const ctrl = animate(count, num, { duration: 1.8, ease: "easeOut" });
        return ctrl.stop;
    }, [isInView, count, num]);

    return <>{prefix}<motion.span>{rounded}</motion.span>{suffix}</>;
}

const stats = [
    { value: "73%", label: "Adoption after workflow redesign", sub: "Simplifai · was stalled; product analytics, one quarter" },
    { value: "70%", label: "Faster teacher assessments", sub: "Enterprise EdTech · GenAI rubric tooling, usability-tested" },
    { value: "28", label: "Components on one library, 5 teams", sub: "Simplifai design system · zero hard forks, CI-synced tokens" },
    { value: "3", label: "Products shipped 0→1, solo, with AI", sub: "Aulys · Aulys Code · AI Match Engine — live users" },
];

const currently = [
    { label: "Building", value: "Aulys — WCAG 2.2 Figma plugin", href: "/work/aulys" },
    { label: "Reading", value: "The Alignment Problem — Brian Christian" },
    { label: "Exploring", value: "AI-native UX patterns & agent interfaces" },
];

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.06, duration: 0.5, ease: "easeOut" as const },
    }),
};

export function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [isContactSheetOpen, setIsContactSheetOpen] = useState(false);

    return (
        <section id="about" className="py-24 md:py-32 px-6 bg-zinc-50 border-y border-zinc-200" ref={ref}>
            <div className="container mx-auto max-w-6xl">
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.5 }}
                    className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-zinc-500 mb-16"
                >
                    Philosophy
                </motion.p>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
                    {/* Left — Philosophy statement */}
                    <div className="lg:col-span-7 flex">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="w-full flex-1 flex flex-col justify-center"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-zinc-900 mb-6 leading-[1.05]">
                                Why I build.
                            </h2>
                            <div className="space-y-6 text-lg text-zinc-600 leading-relaxed">
                                <p>
                                    Most designers stop at handoff.{" "}
                                    <span className="text-zinc-900 font-semibold">
                                        I stay until it ships — writing code, running research, and making decisions no one else wants to make.
                                    </span>
                                    {" "}That&apos;s how three products went from zero to live users with me as the only designer — and it shapes every decision I make inside a team.
                                </p>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                                    transition={{ delay: 0.2, duration: 0.4 }}
                                    className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-wrap"
                                >
                                    <button
                                        onClick={() => setIsContactSheetOpen(true)}
                                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
                                    >
                                        Let&apos;s talk
                                        <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" aria-hidden="true" />
                                    </button>
                                    <Link
                                        href="/resume"
                                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-white text-zinc-900 text-sm font-medium hover:border-zinc-300 border border-zinc-200 transition-colors"
                                    >
                                        View resume
                                        <ArrowUpRight strokeWidth={1.5} className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                                    </Link>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right — Stats + Currently */}
                    <div className="lg:col-span-5 relative w-full flex flex-col gap-4">
                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    custom={i}
                                    variants={cardVariants}
                                    initial="hidden"
                                    animate={isInView ? "visible" : "hidden"}
                                    className="rounded-2xl bg-white border border-zinc-200 p-6 flex flex-col justify-center transition-colors duration-300 hover:border-zinc-300 min-h-[130px]"
                                >
                                    <span className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900"><AnimatedCounter value={stat.value} isInView={isInView} /></span>
                                    <span className="text-xs font-semibold text-zinc-800 mt-1.5 leading-snug">{stat.label}</span>
                                    <span className="text-[10px] text-zinc-500 font-medium mt-1 leading-relaxed">{stat.sub}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Currently card */}
                        <motion.div
                            custom={4}
                            variants={cardVariants}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            className="rounded-2xl bg-white border border-zinc-200 p-6 flex flex-col gap-4"
                        >
                            <span className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-zinc-500">Currently</span>
                            <div className="flex flex-col divide-y divide-zinc-100">
                                {currently.map((item) => (
                                    <div key={item.label} className="flex items-baseline gap-4 py-2.5 first:pt-0 last:pb-0">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 w-20 shrink-0">{item.label}</span>
                                        {item.href ? (
                                            <Link href={item.href} className="text-sm font-medium text-zinc-900 hover:text-accent-strong transition-colors inline-flex items-center gap-1">
                                                {item.value}
                                                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" aria-hidden="true" />
                                            </Link>
                                        ) : (
                                            <span className="text-sm font-medium text-zinc-700">{item.value}</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <ContactSheet
                isOpen={isContactSheetOpen}
                onClose={() => setIsContactSheetOpen(false)}
            />
        </section>
    );
}
