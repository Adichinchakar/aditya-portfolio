"use client";

import { useRef } from "react";
import { motion, useInView } from "@/lib/motion";

const experiences = [
    {
        id: 1,
        index: "01",
        company: "Aulys",
        role: "Founding Designer",
        period: "2022 — Present",
        metric: "0→1 AI accessibility tool",
        metricDesc: "Built solo from concept to production — design, engineering, and product.",
        description: "Designed and shipped an AI-powered Figma plugin for WCAG 2.2 compliance automation. 500+ frames scanned per run, under 10 seconds per document. 30+ beta designers in active testing.",
        scope: "Established design as a critical function from zero — product, design, engineering, and research.",
        teamSize: "Solo — design, code, and product",
        tradeoff: "Chose to build a Figma plugin over a web app — closer to where designers work, but meant learning the Plugin API from scratch.",
        crossFunctional: "30+ beta designers, Figma community",
    },
    {
        id: 2,
        index: "02",
        company: "Infosys",
        role: "Senior Product Designer",
        period: "2024 — Present",
        metric: "Materially faster assessment cycles",
        metricDesc: "Led design architecture for GenAI-powered educational tools for a US K-12 EdTech client.",
        description: "Architected AI-driven rubric generators and adaptive recommendation engines. Built a unified design system across 5 product teams — zero component forks. Designed 3 AI tools shipped to production.",
        scope: "Owned design architecture across 5 product teams for a US K-12 EdTech client.",
        teamSize: "Lead designer coordinating 5 product teams",
        tradeoff: "Chose to build a unified design system over bespoke screens per team — more upfront work, but zero component forks.",
        crossFunctional: "5 product teams, 3 PMs, engineering leads, CDO",
    },
    {
        id: 3,
        index: "03",
        company: "Simplifai",
        role: "Lead Product Designer",
        period: "2022 — 2024",
        metric: "Step-change in user adoption",
        metricDesc: "Led UX for Flow Builder — the core enterprise AI automation engine.",
        description: "Only designer on the team. Redesigned the node-based workflow builder from scratch, ran 25+ JTBD interviews across enterprise clients, and built the company's first design system — substantially cutting dev handoff time.",
        scope: "Owned the entire Flow Builder product — IA, interaction, visual, and the design system that powered it.",
        teamSize: "Only designer on a team of 8 engineers",
        tradeoff: "Traded pixel-perfect polish for speed — shipped in weeks to validate the IA shift before investing in detail.",
        crossFunctional: "8 enterprise clients (JTBD interviews), 3 PMs, engineering lead",
    },
    {
        id: 4,
        index: "04",
        company: "Keywordio",
        role: "UX/UI & Motion Designer",
        period: "2020 — 2022",
        metric: "Strong team adoption gains",
        metricDesc: "Redesigned 12 CRM dashboards, cut data access time, led team of 5.",
        description: "Spearheaded overhaul of 12 CRM and internal dashboards — restructured IA to meaningfully cut data access time. Introduced motion graphics that lifted user interaction. Led a team of 5 designers.",
        scope: "Owned 12 CRM dashboards and the internal design team.",
        teamSize: "Led a team of 5 designers",
        tradeoff: "Chose IA restructuring over visual refresh — harder to sell internally, but addressed the root cause of slow data access.",
        crossFunctional: "Engineering team, product managers, stakeholders across 3 business units",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" as const },
    },
};

function ExperienceListCard({ exp }: { exp: typeof experiences[0] }) {
    return (
        <motion.article
            variants={itemVariants}
            className="group relative bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10 transition-colors duration-300 hover:border-zinc-300"
        >
            {/* Left Column: Role & Company */}
            <div className="md:w-1/3 shrink-0 flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                    <span className="font-mono text-sm font-medium tracking-widest text-zinc-500">
                        {exp.index}
                    </span>
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-zinc-500">
                        {exp.period}
                    </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-zinc-900 mb-1">
                    {exp.company}
                </h3>
                <p className="text-zinc-500 text-sm font-medium uppercase tracking-[0.15em]">
                    {exp.role}
                </p>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px bg-zinc-100 self-stretch shrink-0" />
            <div className="block md:hidden h-px bg-zinc-100 w-full shrink-0 my-2" />

            {/* Right Column: Impact & Description */}
            <div className="md:w-2/3 flex flex-col justify-center">
                <div className="flex flex-col gap-1 mb-5">
                    <span className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">
                        {exp.metric}
                    </span>
                    <span className="text-zinc-500 text-sm font-medium">
                        {exp.metricDesc}
                    </span>
                </div>

                <p className="text-zinc-600 text-base leading-relaxed text-pretty">
                    {exp.description}
                </p>

                {/* Metadata rows — scope, team, trade-off, partners */}
                <div className="flex flex-col gap-2.5 mt-5 pt-5 border-t border-zinc-100">
                    <div className="flex items-start gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider w-24 shrink-0 text-zinc-500 pt-0.5">Scope</span>
                        <span className="text-sm font-medium text-zinc-600 leading-snug">{exp.scope}</span>
                    </div>
                    <div className="flex items-start gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider w-24 shrink-0 text-zinc-500 pt-0.5">Team</span>
                        <span className="text-sm font-medium text-zinc-600 leading-snug">{exp.teamSize}</span>
                    </div>
                    <div className="flex items-start gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider w-24 shrink-0 text-zinc-500 pt-0.5">Hardest call</span>
                        <span className="text-sm font-medium text-zinc-600 leading-snug">{exp.tradeoff}</span>
                    </div>
                    <div className="flex items-start gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider w-24 shrink-0 text-zinc-500 pt-0.5">Partners</span>
                        <span className="text-sm font-medium text-zinc-600 leading-snug">{exp.crossFunctional}</span>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

export function ExperienceGrid() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            className="container mx-auto px-6 py-24 md:py-32 max-w-6xl"
            aria-label="Work Experience"
            ref={ref}
        >
            <div className="max-w-3xl mb-16">
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.5 }}
                    className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-zinc-500 mb-6"
                >
                    Experience
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
                    className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-zinc-900 leading-[1.05]"
                >
                    Owning surfaces end-to-end.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
                    className="text-zinc-500 mt-5 text-lg leading-relaxed"
                >
                    Making the hard calls. Shipping through ambiguity. Four roles, one throughline.
                </motion.p>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex flex-col gap-5"
            >
                {experiences.map((exp) => (
                    <ExperienceListCard key={exp.id} exp={exp} />
                ))}
            </motion.div>
        </section>
    );
}
