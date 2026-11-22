"use client";

import React from "react";
import { motion } from "@/lib/motion";
import { CheckCircle2, XCircle } from "lucide-react";

export function ConceptValidation() {
    return (
        <section className="py-24 md:py-32 px-6 bg-zinc-950 relative overflow-hidden border-y border-white/5">
            <div className="container mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <p className="text-xs font-mono font-bold text-blue-400 uppercase tracking-[0.2em] mb-4">Design rationale</p>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white mb-6">
                        The calls I made without a research budget
                    </h2>
                    <p className="text-zinc-400 leading-relaxed max-w-2xl text-lg">
                        Unsolicited audit — no client, no participants, no budget. Every decision here came out of the heuristic evaluation and sentiment analysis of public App Store and Trustpilot reviews. Where a call rests on an assumption, I&apos;ve said so.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-zinc-900/50 p-8 rounded-3xl border border-white/5 shadow-sm"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <XCircle className="w-6 h-6 text-red-400" />
                            <h3 className="text-xl font-bold text-white">Ruled out</h3>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">A voice-first assistant.</strong> Banking happens on commutes, in offices, in shared rooms. An interface that requires saying your balance out loud fails in most of the places it would actually be opened, so the demo appeal never survives the context.
                                </p>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">Silent auto-categorisation.</strong> Any classifier gets a slice wrong, and in a finance app a wrong category reads as a wrong transaction. I designed for the error case first — visible category, one-tap correction — rather than assuming accuracy I had no way to measure.
                                </p>
                            </li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-zinc-900/50 p-8 rounded-3xl border border-white/5 shadow-sm"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                            <h3 className="text-xl font-bold text-white">Kept — and what would test it</h3>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">Crisis mode.</strong> Freeze cards, block transfers, open a fraud claim from one control. The review sentiment analysis showed panic-moment friction is where users write one-star reviews. <span className="text-zinc-500">Test: does a always-visible panic control cause accidental freezes?</span>
                                </p>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong className="text-zinc-200">Intent-based IA</strong> — Pay, Save, Borrow instead of checking and savings. Product structure mirrors the bank&apos;s ledger; intent mirrors the reason the app was opened. <span className="text-zinc-500">Test: where do users who think in account balances get lost?</span>
                                </p>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
