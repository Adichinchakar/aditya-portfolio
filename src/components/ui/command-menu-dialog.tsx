"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import * as Dialog from "@radix-ui/react-dialog";
import { FileText, Home, FolderOpen, Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/data/site";

const ROW_CLASS = "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm cursor-pointer data-[selected=true]:bg-zinc-100 data-[selected=true]:text-zinc-900 text-zinc-600 font-medium transition-colors";
const ICON_CLASS = "w-4 h-4 text-zinc-500 group-data-[selected=true]:text-zinc-600 transition-colors";
const GROUP_CLASS = "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-zinc-400";

export default function CommandMenuDialog({ open, onOpenChange: setOpen, returnFocusTo }: { open: boolean; onOpenChange: (open: boolean) => void; returnFocusTo: React.RefObject<HTMLElement | null> }) {
    const router = useRouter();

    const runCommand = React.useCallback((command: () => void) => {
        setOpen(false);
        command();
    }, [setOpen]);

    // Prevent body scroll when open
    React.useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <AnimatePresence>
                {open && (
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
                        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
                            <Dialog.Title className="sr-only">Command menu</Dialog.Title>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                onClick={() => setOpen(false)}
                                className="absolute inset-0 bg-zinc-900/40"
                            />
                    
                            {/* Modal */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-white ring-1 ring-zinc-200/50"
                            >
                                <Command className="w-full flex flex-col bg-transparent">
                                    <div className="flex items-center border-b border-zinc-200/50 px-3">
                                        <Command.Input 
                                            placeholder="Type a command or search..."
                                            aria-label="Search commands"
                                            className="w-full px-2 py-4 text-base placeholder:text-zinc-500 bg-transparent text-zinc-800 rounded-lg focus-inset"
                                            autoFocus
                                        />
                                        <kbd className="hidden sm:inline-flex items-center justify-center h-6 min-w-6 px-1.5 rounded border border-b-2 border-zinc-300 bg-white font-mono text-xs text-zinc-600 pointer-events-none select-none">
                                            Esc
                                        </kbd>
                                    </div>
                            
                                    <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-none cmdk-list">
                                        <Command.Empty className="py-10 text-center text-sm text-zinc-500 font-medium">
                                            No results found.
                                        </Command.Empty>

                                        <Command.Group heading="Navigation" className={GROUP_CLASS}>
                                            <Command.Item 
                                                onSelect={() => runCommand(() => router.push("/"))}
                                                className={ROW_CLASS}
                                            >
                                                <Home strokeWidth={1.5} className={ICON_CLASS} />
                                                Home
                                            </Command.Item>
                                            <Command.Item 
                                                onSelect={() => runCommand(() => router.push("/work"))}
                                                className={ROW_CLASS}
                                            >
                                                <FolderOpen strokeWidth={1.5} className={ICON_CLASS} />
                                                Case Studies
                                            </Command.Item>
                                            <Command.Item 
                                                onSelect={() => runCommand(() => router.push("/resume"))}
                                                className={ROW_CLASS}
                                            >
                                                <FileText strokeWidth={1.5} className={ICON_CLASS} />
                                                Resume
                                            </Command.Item>
                                            <Command.Item 
                                                onSelect={() => runCommand(() => router.push("/now"))}
                                                className={ROW_CLASS}
                                            >
                                                <FileText strokeWidth={1.5} className={ICON_CLASS} />
                                                Now
                                            </Command.Item>
                                        </Command.Group>

                                        <Command.Separator className="h-px bg-zinc-100 my-1 mx-2" />

                                        <Command.Group heading="Case Studies" className={GROUP_CLASS}>
                                            {PROJECTS.map((project) => (
                                                <Command.Item
                                                    key={project.slug}
                                                    onSelect={() => runCommand(() => router.push(project.href))}
                                                    className={ROW_CLASS}
                                                >
                                                    <ExternalLink strokeWidth={1.5} className={ICON_CLASS} />
                                                    {project.company}
                                                </Command.Item>
                                            ))}
                                        </Command.Group>

                                        <Command.Separator className="h-px bg-zinc-100 my-1 mx-2" />

                                        <Command.Group heading="Contact & Socials" className={GROUP_CLASS}>
                                            <Command.Item 
                                                onSelect={() => runCommand(() => {
                                                    navigator.clipboard.writeText(EMAIL);
                                                })}
                                                className={ROW_CLASS}
                                            >
                                                <Mail strokeWidth={1.5} className={ICON_CLASS} />
                                                Copy Email Address
                                            </Command.Item>
                                            <Command.Item 
                                                onSelect={() => runCommand(() => window.open(LINKEDIN_URL, "_blank"))}
                                                className={ROW_CLASS}
                                            >
                                                <Linkedin strokeWidth={1.5} className={ICON_CLASS} />
                                                LinkedIn
                                            </Command.Item>
                                            <Command.Item 
                                                onSelect={() => runCommand(() => window.open(GITHUB_URL, "_blank"))}
                                                className={ROW_CLASS}
                                            >
                                                <Github strokeWidth={1.5} className={ICON_CLASS} />
                                                GitHub
                                            </Command.Item>
                                        </Command.Group>
                                    </Command.List>
                                    <div className="px-4 py-3 bg-zinc-50/50 border-t border-zinc-200/50 flex items-center justify-between">
                                        <span className="text-xs font-medium text-zinc-500 flex items-center gap-1.5">
                                            <kbd className="inline-flex items-center justify-center h-6 min-w-6 px-1.5 rounded border border-b-2 border-zinc-300 bg-white font-mono text-xs text-zinc-600">↑</kbd>
                                            <kbd className="inline-flex items-center justify-center h-6 min-w-6 px-1.5 rounded border border-b-2 border-zinc-300 bg-white font-mono text-xs text-zinc-600">↓</kbd>
                                            to navigate
                                        </span>
                                        <span className="text-xs font-medium text-zinc-500 flex items-center gap-1.5">
                                            <kbd className="inline-flex items-center justify-center h-6 min-w-6 px-1.5 rounded border border-b-2 border-zinc-300 bg-white font-mono text-xs text-zinc-600">↵</kbd>
                                            to select
                                        </span>
                                    </div>
                                </Command>
                            </motion.div>
                        </div>
                    </Dialog.Content>
                )}
            </AnimatePresence>
        </Dialog.Root>
    );
}
