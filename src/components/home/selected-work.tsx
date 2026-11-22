"use client";

import { TextReveal } from "@/components/ui/text-reveal";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/work/project-card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SelectedWork({ title = "Selected Work", excludeHref }: { title?: string; excludeHref?: string }) {
    // Top 4 shipped projects — concept work never surfaces on the homepage
    const displayedWorks = PROJECTS
        .filter((w) => !w.conceptual && w.href !== excludeHref)
        .slice(0, 4);

    return (
        <section id="work" className="py-24 md:py-32 px-6 bg-zinc-50 border-y border-zinc-200">
            <div className="container mx-auto max-w-6xl space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between items-start md:items-end border-b border-zinc-200 pb-8 gap-4">
                    <TextReveal tag="h2" className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-zinc-900 leading-[1.05]">
                        {title}
                    </TextReveal>
                    <span className="font-mono text-zinc-500 hidden sm:block tabular-nums text-sm">0{displayedWorks.length}</span>
                </div>

                <p className="text-base sm:text-lg text-zinc-500 leading-relaxed max-w-2xl -mt-4">
                    Accessibility tooling I built and shipped, then the enterprise work behind it.
                </p>

                <div className="flex flex-col gap-8">
                    {displayedWorks.map((project, index) => (
                        <ProjectCard key={project.slug} project={project} index={index} />
                    ))}
                </div>

                <div className="pt-8 flex justify-center">
                    <Link href="/work" className="group inline-flex items-center justify-center gap-2.5 bg-zinc-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors shadow-sm">
                        <span>View all work</span>
                        <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
