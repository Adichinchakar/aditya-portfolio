"use client";

import * as React from "react";
import dynamic from "next/dynamic";

// cmdk and the dialog body load on first open, not on every route.
const CommandMenuDialog = dynamic(() => import("./command-menu-dialog"), { ssr: false });

export function CommandMenu() {
    const [open, setOpen] = React.useState(false);
    const [loaded, setLoaded] = React.useState(false);
    // Opened by shortcut, so there is no trigger for Radix to refocus: return focus to where it was.
    const returnFocusTo = React.useRef<HTMLElement | null>(null);

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setLoaded(true);
                setOpen((open) => {
                    if (!open) returnFocusTo.current = document.activeElement as HTMLElement | null;
                    return !open;
                });
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    return loaded ? <CommandMenuDialog open={open} onOpenChange={setOpen} returnFocusTo={returnFocusTo} /> : null;
}
