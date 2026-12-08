"use client";

import * as React from "react";
import dynamic from "next/dynamic";

// cmdk and the dialog body load on first open, not on every route.
const CommandMenuDialog = dynamic(() => import("./command-menu-dialog"), { ssr: false });

export function CommandMenu() {
    const [open, setOpen] = React.useState(false);
    const [loaded, setLoaded] = React.useState(false);

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setLoaded(true);
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    return loaded ? <CommandMenuDialog open={open} onOpenChange={setOpen} /> : null;
}
