"use client";

import { motion, useScroll, useSpring } from "@/lib/motion";

export function ScrollProgress({ color = "from-zinc-900 to-zinc-900" }: { color?: string }) {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    return (
        <motion.div
            style={{ scaleX }}
            className={`fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-[200] pointer-events-none`}
        />
    );
}
