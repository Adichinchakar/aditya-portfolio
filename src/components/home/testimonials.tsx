"use client";

import { useRef } from "react";
import { motion, useInView } from "@/lib/motion";

const testimonials = [
    {
        quote: "Aditya doesn't just design; he solves business problems. His AI tooling work measurably cut the time our teams spent on assessment workflows.",
        name: "Senior Delivery Manager",
        role: "Delivery Leadership",
        company: "Fortune 500 IT Services",
        initials: "DL",
    },
    {
        quote: "Aditya is a strong design contributor, advancing our design system, ensuring consistency, and bringing ideas to life. His extensive Figma expertise has helped the team upskill.",
        name: "Chief Digital Officer",
        role: "Product & Design",
        company: "US K-12 EdTech",
        initials: "CD",
    },
    {
        quote: "Aditya managed the end-to-end design for our Automation Product with precision and creativity. His contributions to the Design System were instrumental in enhancing consistency.",
        name: "Rishikesh Kulkarni",
        role: "Product Manager",
        company: "Simplifai",
        initials: "RK",
    },
    {
        quote: "His UX skills are truly outstanding, with a deep understanding of user behaviour and a knack for crafting intuitive, seamless experiences. An invaluable asset to any team!",
        name: "Anushka Bennur",
        role: "Product Designer",
        company: "Simplifai",
        initials: "AB",
    },
    {
        quote: "His motion design work directly contributed to a measurable lift in customer inquiries and engagement.",
        name: "Campaign Lead",
        role: "Motion & Brand",
        company: "Global Energy Major",
        initials: "CL",
    },
];

const duplicatedTestimonials = [...testimonials, ...testimonials];

export function Testimonials() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-16 overflow-hidden relative" ref={ref} aria-label="Client testimonials" role="region">
            {/* Section header */}
            <div className="container mx-auto max-w-6xl px-6 mb-12">
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.5 }}
                    className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-zinc-500 mb-6"
                >
                    References
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
                    className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-zinc-900 leading-[1.05]"
                >
                    What they say about the work.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
                    className="text-zinc-500 mt-5 text-lg leading-relaxed"
                >
                    From CDO, PM, and delivery leads who shipped with me.
                </motion.p>
            </div>

            {/* Edge fades */}
            <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-zinc-50 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-zinc-50 to-transparent z-10 pointer-events-none" />

            <div className="overflow-hidden w-full">
                <div className="flex w-max animate-marquee hover:[animation-play-state:paused] py-4">
                    {duplicatedTestimonials.map((t, i) => (
                        <div
                            key={i}
                            className="w-[280px] sm:w-[320px] md:w-[420px] shrink-0 mx-3 md:mx-4 p-6 md:p-8 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-300 transition-colors duration-300 flex flex-col gap-6 group"
                        >
                            {/* Header: User Info */}
                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-zinc-100 border border-zinc-200 text-zinc-600 font-semibold text-sm">
                                    {t.initials}
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <p className="text-zinc-900 font-semibold text-base leading-tight truncate">{t.name}</p>
                                    <p className="text-zinc-500 text-[13px] font-medium truncate mt-0.5">
                                        {t.role} <span className="text-zinc-500 mx-1">·</span> {t.company}
                                    </p>
                                </div>
                            </div>

                            {/* Quote */}
                            <div className="flex-1">
                                <p className="text-zinc-700 text-[15px] leading-[1.6] pl-4 border-l-2 border-zinc-200 group-hover:border-zinc-300 transition-colors duration-300">
                                    &ldquo;{t.quote}&rdquo;
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
