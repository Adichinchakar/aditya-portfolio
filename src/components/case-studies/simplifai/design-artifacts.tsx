import React from "react";
import { motion } from "@/lib/motion";
import { SimplifaiUI } from "./simplifai-ui";

export function DesignArtifacts() {
    return (
        <section className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">

            <div className="container mx-auto max-w-5xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <p className="text-xs font-mono font-bold text-zinc-600 uppercase tracking-[0.2em] mb-4">
                        03.5 — Product UI
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-6">
                        From Research to High-Fidelity
                    </h2>
                    <p className="text-xl text-zinc-700 leading-relaxed max-w-2xl">
                        Four screens that tell the full story — the dashboard that replaced an infinite canvas, the node builder that made AI automation intuitive, the monitor that gave enterprise teams operational confidence, and the template gallery that solved the blank-canvas problem.
                    </p>
                </motion.div>

                <SimplifaiUI />
            </div>
        </section>
    );
}
