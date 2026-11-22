"use client";

import { useState } from "react";
import { motion } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/text-reveal";
import { Copy, Check, Github, Linkedin } from "lucide-react";
import { ContactSheet } from "@/components/ui/contact-sheet";

const EMAIL = "adichinchakar@gmail.com";

export function Contact() {
    const [copied, setCopied] = useState(false);
    const [isContactSheetOpen, setIsContactSheetOpen] = useState(false);

    function handleCopy() {
        navigator.clipboard.writeText(EMAIL);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    return (
        <section id="contact" className="py-24 md:py-32 px-6">
            <div className="container mx-auto max-w-4xl">
                {/* CTA card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="rounded-3xl bg-white border border-zinc-200 p-6 sm:p-8 md:p-14 flex flex-col items-center text-center gap-7"
                >
                    {/* Heading */}
                    <TextReveal tag="h2" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-zinc-900 leading-[1.05]">
                        Hiring a senior designer who ships?
                    </TextReveal>

                    {/* Sub text */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-base md:text-lg text-zinc-500 max-w-xl leading-relaxed"
                    >
                        Open to conversations about Lead, Staff, and Founding Designer roles — remote-friendly worldwide. If you&apos;re building something ambitious and care about craft, I&apos;d love to talk.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <Button
                            size="lg"
                            className="rounded-full text-lg px-8 py-4 md:text-xl md:px-10 md:py-6 h-auto"
                            onClick={() => setIsContactSheetOpen(true)}
                        >
                            Get in touch
                        </Button>
                    </motion.div>

                    {/* Divider */}
                    <div className="w-full max-w-md border-t border-zinc-200" />

                    {/* Email chip + socials */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center gap-6"
                    >
                        {/* Copy email chip */}
                        <button
                            onClick={handleCopy}
                            aria-label={copied ? "Email address copied" : "Copy email address to clipboard"}
                            className="group flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-zinc-200 text-sm font-medium text-zinc-700 hover:border-zinc-300 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                        >
                            <span>{EMAIL}</span>
                            <span className="w-5 h-5 flex items-center justify-center text-zinc-500 group-hover:text-zinc-800 transition-colors" aria-hidden="true">
                                {copied ? <Check strokeWidth={1.5} className="w-4 h-4 text-green-600" /> : <Copy strokeWidth={1.5} className="w-4 h-4" />}
                            </span>
                        </button>

                        {/* Social links */}
                        <div className="flex items-center gap-4">
                            <a
                                href="https://github.com/Adichinchakar"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 transition-colors duration-300"
                                aria-label="GitHub"
                            >
                                <Github strokeWidth={1.5} className="w-4 h-4" />
                            </a>
                            <a
                                href="https://linkedin.com/in/adityachinchakar"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 transition-colors duration-300"
                                aria-label="LinkedIn"
                            >
                                <Linkedin strokeWidth={1.5} className="w-4 h-4" />
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <ContactSheet
                isOpen={isContactSheetOpen}
                onClose={() => setIsContactSheetOpen(false)}
            />
        </section>
    );
}
