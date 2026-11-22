"use client";

import React from "react";
import { motion } from "@/lib/motion";
import { CheckCircle2, XCircle } from "lucide-react";

export function ConceptValidation() {
    return (
        <section className="py-24 md:py-32 px-6 bg-[#0e0e0e] relative overflow-hidden border-y border-white/5">
            <div className="container mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <p className="text-xs font-mono font-bold text-orange-400 uppercase tracking-[0.2em] mb-4">Design rationale</p>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white mb-6">
                        What I ruled out, and why
                    </h2>
                    <p className="text-zinc-400 leading-relaxed max-w-2xl text-lg">
                        No user sessions ran. This is a speculative concept, so every call below came from the visionOS HIG, published spatial-cognition research, and my own experience being onboarded badly. I&apos;ve written down what would have to be true for each to hold up.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-zinc-900/50 p-8 rounded-3xl border border-white/10 shadow-sm"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <XCircle className="w-6 h-6 text-red-400" />
                            <h3 className="text-xl font-bold text-white">Ruled out</h3>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">The node-and-edge org graph.</strong> It renders reporting lines accurately and answers the wrong question. A new hire needs to know who to ask about billing, not who reports to whom. Accuracy was doing no work for the actual job.
                                </p>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">Filter-first search.</strong> My first pass had location, tenure, skills, and team as separate controls. In a headset every extra control costs a gaze target and a dwell, so the cheap desktop pattern gets expensive fast.
                                </p>
                            </li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-zinc-900/50 p-8 rounded-3xl border border-white/10 shadow-sm"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                            <h3 className="text-xl font-bold text-white">Kept — and what would test it</h3>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">Zoom-in hierarchy</strong> (company → division → team → person), borrowed from map navigation because the gesture vocabulary is already learned. <span className="text-zinc-500">Test: can a new hire find the right person for a named task within 90 seconds, without training?</span>
                                </p>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">One search field</strong> parsing intent (&ldquo;designers in Berlin&rdquo;) instead of stacked dropdowns — one gaze target rather than five. <span className="text-zinc-500">Test: does parse failure cost more trust than the dropdowns cost effort?</span>
                                </p>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
