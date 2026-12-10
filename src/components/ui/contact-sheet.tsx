"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "@/lib/motion";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Mail, Calendar, ArrowRight, ExternalLink } from "lucide-react";
import { EMAIL } from "@/data/site";

interface ContactSheetProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ContactSheet({ isOpen, onClose }: ContactSheetProps) {
    const [mounted, setMounted] = useState(false);
    // Opened from header buttons, not a Radix trigger. Layout effects run before Radix moves
    // focus into the sheet, so this still sees the button that opened it.
    const returnFocusTo = useRef<HTMLElement | null>(null);
    useLayoutEffect(() => {
        if (isOpen) returnFocusTo.current = document.activeElement as HTMLElement | null;
    }, [isOpen]);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!mounted) return null;

    return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[100] bg-zinc-900/20"
                    />

                    {/* Sliding Panel */}
                    <Dialog.Content
                        asChild
                        forceMount
                        aria-modal="true"
                        aria-describedby={undefined}
                        onCloseAutoFocus={(e) => {
                            e.preventDefault();
                            returnFocusTo.current?.focus();
                        }}
                    >
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-[101] w-full max-w-md bg-white shadow-2xl border-l border-zinc-200 overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-zinc-100 sticky top-0 bg-white z-10">
                            <Dialog.Title className="text-xl font-medium text-zinc-900">Let's Talk</Dialog.Title>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 transition-colors"
                                aria-label="Close contact panel"
                            >
                                <X strokeWidth={1.5} className="w-4.5 h-4.5" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-8">
                            <div className="space-y-2">
                                <p className="text-zinc-500 font-medium">
                                    How would you like to connect?
                                </p>
                            </div>

                            <div className="space-y-4">
                                {/* Option 1: Calendar */}
                                <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 hover:border-blue-500/30 hover:bg-blue-50/50 transition-colors cursor-pointer">
                                    <div className="relative flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-white border border-zinc-200 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                                            <Calendar strokeWidth={1.5} className="w-4.5 h-4.5 text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-medium text-zinc-900 mb-1 flex items-center gap-2">
                                                Book a Meeting
                                                <ExternalLink strokeWidth={1.5} className="w-4 h-4 text-zinc-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,translate]" />
                                            </h3>
                                            <p className="text-sm text-zinc-500 font-medium mb-4">
                                                Grab 30 minutes on my calendar to talk through a project or jam on design systems.
                                            </p>
                                            <a
                                                href="https://cal.com/aditya-chinchakar-dl7rkm"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-strong"
                                            >
                                                Book a time <ArrowRight strokeWidth={1.5} className="w-4 h-4" />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Option 2: Email */}
                                <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 hover:border-purple-500/30 hover:bg-purple-50/50 transition-colors cursor-pointer">
                                    <div className="relative flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-white border border-zinc-200 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                                            <Mail strokeWidth={1.5} className="w-4.5 h-4.5 text-purple-600" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-medium text-zinc-900 mb-1 flex items-center gap-2">
                                                Send an Email
                                                <ExternalLink strokeWidth={1.5} className="w-4 h-4 text-zinc-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,translate]" />
                                            </h3>
                                            <p className="text-sm text-zinc-500 font-medium mb-4">
                                                Prefer async? Drop me a line directly. I usually respond within 24 hours.
                                            </p>
                                            <a
                                                href={`mailto:${EMAIL}`}
                                                onClick={() => {
                                                    import("@/lib/analytics").then(m => m.trackEvent("click_email", { source: "contact_sheet" }));
                                                }}
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700"
                                            >
                                                {EMAIL} <ArrowRight strokeWidth={1.5} className="w-4 h-4" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    </Dialog.Content>
                </>
            )}
        </AnimatePresence>
        </Dialog.Root>
    );
}
