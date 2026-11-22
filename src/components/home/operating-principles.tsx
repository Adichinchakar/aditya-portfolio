"use client";

import { useRef } from "react";
import { motion, useInView } from "@/lib/motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const principles = [
    {
        index: "01",
        title: "Named the adoption stall",
        statement: "Simplifai's workflow completion rate was flat, and nobody had said it out loud yet.",
        example: "I pulled the funnel numbers, took them to the PM, and we co-led the fix. The risk was being wrong in front of leadership. Staying quiet was worse.",
        proof: { label: "Simplifai case study", href: "/work/simplifai" },
    },
    {
        index: "02",
        title: "Interviewed before designing",
        statement: "25+ JTBD interviews across enterprise clients before I opened Figma.",
        example: "It cost three weeks up front and killed my own first IA concept. The structure that shipped came out of the transcripts, not out of my head.",
        proof: { label: "How I validated it", href: "/work/simplifai" },
    },
    {
        index: "03",
        title: "Took the whole surface",
        statement: "IA, interaction, visual, and the design system underneath — across five teams.",
        example: "The cost was depth on any single screen. I traded pixel-level polish for one library every team could build against without forking it.",
        proof: { label: "The design system", href: "/work/simplifai-design-system" },
    },
    {
        index: "04",
        title: "Shipped it rough",
        statement: "Chose speed over polish to find out whether the new architecture worked at all.",
        example: "The first Flow Builder release carried visual debt I knew about and signed off on anyway. Learning the IA held was worth more than a clean launch.",
        proof: { label: "Aulys — same call, solo", href: "/work/aulys" },
    },
];

const focus = ["AI product design", "Enterprise SaaS", "Design systems", "Accessibility (WCAG 2.2)"];

function PrincipleCard({ item, index }: { item: typeof principles[0]; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-80px" }}
            className="group relative flex flex-col gap-4 border border-zinc-200 bg-white rounded-2xl p-8 transition-colors duration-300 hover:border-zinc-300"
        >
            <div className="flex items-baseline justify-between">
                <span className="font-mono text-sm font-medium tracking-widest text-zinc-500">
                    {item.index}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-900">{item.title}</h3>
            </div>

            <p className="text-base font-medium text-zinc-800 leading-snug">
                {item.statement}
            </p>

            <p className="text-sm text-zinc-500 leading-relaxed flex-1">
                {item.example}
            </p>

            <Link
                href={item.proof.href}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 mt-auto pt-4 border-t border-zinc-100 hover:text-accent-strong transition-colors w-fit"
            >
                {item.proof.label}
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" aria-hidden="true" />
            </Link>
        </motion.div>
    );
}

export function OperatingPrinciples() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="principles" className="py-24 md:py-32 px-6 bg-background" ref={ref}>
            <div className="container mx-auto max-w-6xl">
                {/* Header */}
                <div className="max-w-3xl mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                        transition={{ duration: 0.5 }}
                        className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-zinc-500 mb-6"
                    >
                        How I work
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
                        className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-zinc-900 leading-[1.05]"
                    >
                        Four calls I made, and what each one cost.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
                        className="text-zinc-500 mt-5 text-lg leading-relaxed"
                    >
                        Every one of these had a downside I took on purpose. Each link goes to the case study where it played out.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {principles.map((item, index) => (
                        <PrincipleCard key={item.title} item={item} index={index} />
                    ))}
                </div>

                <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <span className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-zinc-500 shrink-0">
                        Where I go deep
                    </span>
                    <ul className="flex flex-wrap gap-2">
                        {focus.map((item) => (
                            <li
                                key={item}
                                className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm text-zinc-700"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
