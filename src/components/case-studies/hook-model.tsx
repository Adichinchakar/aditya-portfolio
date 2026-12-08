import React from "react";

interface HookModelProps {
    external: string;
    internal: string;
    action: string;
    reward: string;
    investment: string;
    accentColor?: string;
}

const steps = [
    {
        key: "trigger" as const,
        num: "01",
        label: "Trigger",
        sublabels: ["External", "Internal"],
    },
    {
        key: "action" as const,
        num: "02",
        label: "Action",
        sublabels: ["Simplest behavior"],
    },
    {
        key: "reward" as const,
        num: "03",
        label: "Variable Reward",
        sublabels: ["Unpredictable outcome"],
    },
    {
        key: "investment" as const,
        num: "04",
        label: "Investment",
        sublabels: ["What raises switching cost"],
    },
];

export function HookModel({
    external,
    internal,
    action,
    reward,
    investment,
    accentColor = "text-zinc-500",
}: HookModelProps) {
    return (
        <section className="py-24 md:py-32 px-6 border-t border-zinc-200 relative overflow-hidden">

            <div className="container mx-auto max-w-6xl relative z-10">
                {/* Header */}
                <div className="mb-12">
                    <p className={`text-xs font-mono font-semibold mb-3 ${accentColor}`}>
                        Hook model — Nir Eyal
                    </p>
                    <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-zinc-900 mb-3">
                        Why they came back
                    </h2>
                    <p className="text-zinc-600 text-base max-w-2xl leading-relaxed">
                        The loop that brings users back to this product, step by step.
                    </p>
                </div>

                {/* Steps grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Trigger card — split into external + internal */}
                    <div className="rounded-3xl bg-white border border-zinc-200 p-6 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-semibold ${accentColor}`}>01</span>
                            <div className={`text-xs font-semibold ${accentColor}`}>Trigger</div>
                        </div>
                        <div className="space-y-4 flex-1">
                            <div>
                                <div className="text-xs font-semibold text-zinc-600 mb-1.5">External</div>
                                <p className="text-sm text-zinc-700 leading-relaxed font-medium">{external}</p>
                            </div>
                            <div className="border-t border-zinc-200 pt-4">
                                <div className="text-xs font-semibold text-zinc-600 mb-1.5">Internal</div>
                                <p className="text-sm text-zinc-700 leading-relaxed font-medium">{internal}</p>
                            </div>
                        </div>
                    </div>

                    {/* Action */}
                    <div className="rounded-3xl bg-white border border-zinc-200 p-6 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-semibold ${accentColor}`}>02</span>
                            <div className={`text-xs font-semibold ${accentColor}`}>Action</div>
                        </div>
                        <div className="flex-1">
                            <div className="text-xs font-semibold text-zinc-600 mb-1.5">Simplest behavior</div>
                            <p className="text-sm text-zinc-700 leading-relaxed font-medium">{action}</p>
                        </div>
                        <div className="text-xs text-zinc-600 italic">Friction removed by design</div>
                    </div>

                    {/* Variable Reward */}
                    <div className="rounded-3xl bg-white border border-zinc-200 p-6 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-semibold ${accentColor}`}>03</span>
                            <div className={`text-xs font-semibold ${accentColor}`}>Variable reward</div>
                        </div>
                        <div className="flex-1">
                            <div className="text-xs font-semibold text-zinc-600 mb-1.5">Unpredictable outcome</div>
                            <p className="text-sm text-zinc-700 leading-relaxed font-medium">{reward}</p>
                        </div>
                        <div className="text-xs text-zinc-600 italic">Variability drives return visits</div>
                    </div>

                    {/* Investment */}
                    <div className="rounded-3xl bg-white border border-zinc-200 p-6 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-semibold ${accentColor}`}>04</span>
                            <div className={`text-xs font-semibold ${accentColor}`}>Investment</div>
                        </div>
                        <div className="flex-1">
                            <div className="text-xs font-semibold text-zinc-600 mb-1.5">What raises switching cost</div>
                            <p className="text-sm text-zinc-700 leading-relaxed font-medium">{investment}</p>
                        </div>
                        <div className="text-xs text-zinc-600 italic">Loads the next trigger</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
