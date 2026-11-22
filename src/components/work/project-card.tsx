"use client";

import { motion } from "@/lib/motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { PROJECTS } from "@/data/projects";
import { ProjectIllustration } from "./project-illustration";

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.06, duration: 0.5, ease: "easeOut" }}
        >
            <article
                className="group relative h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-300 hover:border-zinc-300 min-h-[400px] flex flex-col-reverse md:flex-row items-stretch"
            >
                {/* Stretched main navigation link — covers the whole card */}
                <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View ${project.company} case study`}
                    className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
                />

                {/* Content — pointer-events-none so clicks fall through to the stretched link */}
                <div className="relative z-30 flex-1 flex flex-col gap-6 p-7 md:p-12 md:pr-10 pointer-events-none">
                    {/* Top row */}
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-mono font-medium tracking-widest text-zinc-500">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="w-9 h-9 rounded-full flex items-center justify-center border border-zinc-200 transition-colors duration-300 group-hover:border-zinc-300">
                            <ArrowUpRight strokeWidth={1.5} className="w-4 h-4 text-zinc-500 group-hover:text-zinc-900 transition-colors duration-300" aria-hidden="true" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        <div className="flex items-center gap-2.5 mb-3">
                            <p className="text-xs font-mono font-medium text-zinc-500">
                                {project.domain}
                            </p>
                            {project.conceptual && (
                                <span className="px-2 py-0.5 rounded-md border border-zinc-200 bg-zinc-50 text-[11px] font-medium text-zinc-500">
                                    Concept
                                </span>
                            )}
                        </div>
                        <h2 className={cn("text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 mb-4", project.highlight && "md:text-4xl")}>
                            {project.company}
                        </h2>
                        <p className={cn("text-zinc-600 leading-relaxed mb-8", project.highlight ? "text-lg max-w-xl" : "line-clamp-3")}>
                            {project.description}
                        </p>

                        {/* Impact Info */}
                        <div className="flex flex-col gap-3 mb-6">
                            <div className="flex items-center gap-3">
                                <span className="text-xs font-medium text-zinc-500 w-24 shrink-0">Role</span>
                                <span className="text-sm font-medium text-zinc-700">{project.role}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs font-medium text-zinc-500 w-24 shrink-0">{project.conceptual ? "Projected" : "Impact"}</span>
                                <span className="text-sm border border-zinc-200 bg-zinc-50 px-2.5 py-1 rounded-md font-semibold tabular-nums text-zinc-800">{project.metric}</span>
                            </div>
                            {project.teamSize && (
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-medium text-zinc-500 w-24 shrink-0">Team</span>
                                    <span className="text-sm font-medium text-zinc-700">{project.teamSize}</span>
                                </div>
                            )}
                            {project.keyDecision && (
                                <div className="flex items-start gap-3">
                                    <span className="text-xs font-medium text-zinc-500 w-24 shrink-0 pt-0.5">Hardest call</span>
                                    <span className="text-sm text-zinc-600 leading-snug">{project.keyDecision}</span>
                                </div>
                            )}
                        </div>

                        {/* Live link badge — pointer-events-auto + higher z so it stays clickable above the stretched link */}
                        {project.liveLink && (
                            project.liveLink.url.startsWith("http") ? (
                                <a
                                    href={project.liveLink.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="relative z-30 pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 hover:border-zinc-300 transition-colors mb-4 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
                                >
                                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-zinc-900 shrink-0" aria-hidden="true" />
                                    {project.liveLink.label}
                                    <ExternalLink strokeWidth={1.5} className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                                </a>
                            ) : (
                                <Link
                                    href={project.liveLink.url}
                                    className="relative z-30 pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 hover:border-zinc-300 transition-colors mb-4 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
                                >
                                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-zinc-900 shrink-0" aria-hidden="true" />
                                    {project.liveLink.label}
                                    <ExternalLink strokeWidth={1.5} className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                                </Link>
                            )
                        )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2.5 py-1 rounded-md border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-600"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Graphic Side */}
                <div className={cn("relative overflow-hidden flex-shrink-0 border-zinc-200", project.highlight ? "hidden md:flex flex-1 border-l" : "h-64 sm:h-72 md:h-auto md:w-5/12 lg:w-1/2 border-b md:border-b-0 md:border-l bg-zinc-50")}>
                    {project.image ? (
                        <Image
                            src={project.image.src}
                            alt={project.image.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            quality={90}
                            className="object-cover"
                        />
                    ) : (
                        <ProjectIllustration slug={project.slug} />
                    )}
                </div>
            </article>
        </motion.div>
    );
}

export { ProjectCard };
