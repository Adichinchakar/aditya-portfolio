import React from "react";
import { motion, useMotionTemplate, useMotionValue } from "@/lib/motion";
import { ArrowLeft, Clock, Users } from "lucide-react";
import Link from "next/link";
import { MouseEvent } from "react";
import { BrowserFrame, FlowBuilder } from "./simplifai-ui";

function MetricCard({
    icon: Icon,
    label,
    value,
    sub,
    spotlight,
    hoverBorder,
}: {
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    label: string;
    value: string;
    sub: string;
    spotlight: string;
    hoverBorder: string;
}) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            onMouseMove={handleMouseMove}
            className={`group relative overflow-hidden rounded-3xl bg-white border border-zinc-200 p-6 shadow-[0_4px_20px_rgb(0,0,0,0.05)] transition-[box-shadow,border-color] duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] ${hoverBorder}`}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${spotlight}, transparent 80%)`,
                }}
            />
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 rounded-lg bg-zinc-100/60 group-hover:bg-white/80 transition-colors">
                        <Icon className="w-5 h-5 text-zinc-600" />
                    </div>
                    <span className="text-xs font-mono text-zinc-600">{label}</span>
                </div>
                <div className="text-4xl font-semibold text-zinc-900 mb-1 tracking-tighter tabular-nums">{value}</div>
                <div className="text-sm text-zinc-600 font-medium">{sub}</div>
            </div>
        </div>
    );
}

export function Hero() {
    return (
        <section className="relative pt-12 md:pt-20 pb-24 px-6 overflow-hidden bg-zinc-50">
            {/* Ambient Background */}

            <div className="container mx-auto max-w-6xl relative z-10">
                <Link href="/work" className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 mb-12 transition-colors group">
                    <ArrowLeft strokeWidth={1.5} className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-semibold tracking-wide">Back to Case Studies</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring" as const, stiffness: 260, damping: 22 }}
                    >
                        {/* Pill badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-900/10 border border-zinc-900/20 text-zinc-600 text-sm font-semibold mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-300 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900" />
                            </span>
                            B2B SaaS · Enterprise AI · 2 Years · 8 min read
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tighter text-zinc-900 mb-6 leading-[1.05]">
                            Redesigning the AI workflow
                            <br />
                            <span className="text-zinc-600 font-semibold">
                                for non-technical teams.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-zinc-600 max-w-lg mb-3 leading-relaxed font-medium">
                            Simplifai builds AI automation for enterprise operations — teams that need complex RPA workflows without writing code. I led product design for 2 years across 5+ enterprise clients, reshaping how non-technical users build, monitor, and debug AI agents.
                        </p>
                        <p className="text-sm text-zinc-600 max-w-lg mb-10 leading-relaxed">
                            The core challenge: when an RPA workflow fails at 2am, who does the ops manager call — and what do they even look at? Designing for that moment defined the product.
                        </p>
                    </motion.div>

                    {/* Right Side: Metrics Dashboard — glassmorphic */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring" as const, stiffness: 240, damping: 22, delay: 0.15 }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl border border-zinc-200 bg-white overflow-hidden p-2 shadow-[0_20px_60px_rgb(0,0,0,0.1)]">
                            <div className="bg-zinc-50 rounded-xl p-6 border border-zinc-200">
                                <div className="pointer-events-none origin-top h-[380px] overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                                    {/* Decorative replica of the product — a picture of a UI, not a UI.
                                        `inert` keeps its fake controls out of the a11y tree and tab order. */}
                                    <div inert aria-hidden="true" className="w-[850px] scale-[0.6] origin-top-left sm:scale-[0.65]">
                                        <BrowserFrame url="app.simplifai.ai/flows/lead-qualification">
                                            <FlowBuilder />
                                        </BrowserFrame>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative glow behind dashboard */}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
