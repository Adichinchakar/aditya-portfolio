"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-zinc-200 relative bg-zinc-50">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-sm text-zinc-500 text-center md:text-left flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-zinc-900 flex items-center justify-center text-xs font-semibold text-white">AC</span>
                    © {new Date().getFullYear()} Aditya Chinchakar. Built with Next.js, Tailwind, and Agentic AI.
                </p>

                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6 items-center">
                    <Link href="/now" className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-medium rounded-sm px-1 py-0.5">
                        Now
                    </Link>
                    <Link href="/resume" className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-medium rounded-sm px-1 py-0.5">
                        Resume
                    </Link>
                    <Link
                        href="https://github.com/Adichinchakar"
                        target="_blank"
                        aria-label="GitHub Profile"
                        onClick={() => trackEvent("click_social", { platform: "github" })}
                        className="text-zinc-500 hover:text-zinc-900 transition-colors rounded-sm"
                    >
                        <Github strokeWidth={1.5} size={20} />
                    </Link>
                    <Link
                        href="https://linkedin.com/in/adityachinchakar"
                        target="_blank"
                        aria-label="LinkedIn Profile"
                        onClick={() => trackEvent("click_social", { platform: "linkedin" })}
                        className="text-zinc-500 hover:text-zinc-900 transition-colors rounded-sm"
                    >
                        <Linkedin strokeWidth={1.5} size={20} />
                    </Link>
                    <a
                        href="mailto:adichinchakar@gmail.com"
                        aria-label="Send email to adichinchakar@gmail.com"
                        onClick={() => trackEvent("click_email", { source: "footer" })}
                        className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-medium rounded-sm px-1 py-0.5"
                    >
                        adichinchakar@gmail.com
                    </a>
                </nav>
            </div>

            {/* Colophon — states only what the site does: fonts in layout.tsx, ring in globals.css, axe-scan.mjs, MotionConfig in smooth-scroll.tsx */}
            <dl className="container mx-auto mt-10 pt-8 border-t border-zinc-200 grid gap-6 sm:grid-cols-3 text-sm">
                <div>
                    <dt className="font-mono text-xs text-zinc-500 mb-1">Type</dt>
                    <dd className="text-zinc-600">Atkinson Hyperlegible Next and Mono, drawn by the Braille Institute for low-vision readers</dd>
                </div>
                <div>
                    <dt className="font-mono text-xs text-zinc-500 mb-1">Contrast</dt>
                    <dd className="text-zinc-600">Text is checked against WCAG 2.2 AA with axe-core. The focus ring pairs proof red with a paper band, so it stays visible on light and dark surfaces</dd>
                </div>
                <div>
                    <dt className="font-mono text-xs text-zinc-500 mb-1">Motion</dt>
                    <dd className="text-zinc-600">Entrance and hover animation follow your reduced-motion setting</dd>
                </div>
            </dl>
        </footer>
    );
}
