import { ChevronRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HeroMarks } from "./hero-marks";

// ─── Hero ─────────────────────────────────────────────────────────────────────
// Plain statement, no stat strip: numbers live in the case studies beside their methods.
// The right half holds the proof-mark margin notes (HeroMarks, R2, INSPIRATION_PLAN.md §C).

export function Hero() {
    return (
        <section
            className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-center pt-12 md:pt-16 pb-16 md:pb-20 overflow-hidden selection:bg-zinc-200 bg-background"
        >

            <div className="container mx-auto px-6 z-10 flex flex-col items-start text-left">

                <div className="flex flex-col items-start gap-6 w-full">

                    {/* Static on purpose: the hero holds the LCP element, and a JS-gated fade kept it at opacity 0 until hydration. */}
                    <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-zinc-900 max-w-[42rem]">
                        I design enterprise AI products at Infosys, and build tools that catch accessibility problems before they ship.
                    </h1>

                    <p className="text-base sm:text-lg text-zinc-600 max-w-[38rem]">
                        Senior product designer, nine years across EdTech, HealthTech and
                        enterprise SaaS. I designed and built Aulys, a WCAG 2.2 plugin for
                        Figma, and Aulys Code, a VS Code extension that flags problems as you type.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Link
                            href="/work"
                            className="px-6 py-3 rounded-lg bg-zinc-900 text-white font-medium text-sm flex items-center gap-2 hover:bg-zinc-800 active:scale-[0.98] transition-colors shadow-sm group"
                        >
                            See the work
                            <ChevronRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <a
                            href="https://www.figma.com/community/plugin/1571488947872228693"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-lg bg-white text-zinc-900 font-medium text-sm flex items-center gap-2 border border-zinc-200 shadow-sm hover:bg-zinc-50 hover:border-zinc-300 active:scale-[0.98] transition-colors"
                        >
                            Try Aulys in Figma
                            <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" aria-hidden="true" />
                            <span className="sr-only">(opens in a new tab)</span>
                        </a>
                    </div>

                    <HeroMarks />
                </div>
            </div>
        </section>
    );
}
