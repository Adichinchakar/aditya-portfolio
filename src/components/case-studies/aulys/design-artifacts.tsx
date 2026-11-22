import React from "react";
import { motion } from "@/lib/motion";
import { AulysUI } from "./aulys-ui";

export function DesignArtifacts() {
    return (
        <section className="py-24 md:py-32 px-6 bg-zinc-50 relative overflow-hidden">

            <div className="container mx-auto max-w-5xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <p className="text-xs font-mono font-bold text-zinc-600 uppercase tracking-[0.2em] mb-4">
                        03.5 — Plugin Interface
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-6">
                        Production UI
                    </h2>
                    <p className="text-xl text-zinc-700 leading-relaxed max-w-2xl">
                        Five panels from the live Aulys plugin — the severity-tiered audit, the screen-reader preview, the color-blindness simulator, the scan history, and the compliance settings.
                    </p>
                </motion.div>

                <AulysUI />
            </div>
        </section>
    );
}
