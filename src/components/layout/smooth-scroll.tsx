"use client";

import dynamic from "next/dynamic";
import React from "react";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";

// Lazy-loaded — keeps Lenis out of the critical JS path. The reduced-motion check lives in the
// client-only loader: reading it during render made server and client markup differ.
const ReactLenis = dynamic(
    () => import("@studio-freight/react-lenis").then((m) => ({
        default: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? () => null : m.ReactLenis,
    })),
    { ssr: false }
);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
                {/* Sibling, not wrapper: an ssr:false wrapper bailed the whole site out to client-side
                    rendering (empty server HTML, LCP gated on hydration). Root mode attaches to window
                    and nothing reads Lenis context, so children don't need to sit inside it. */}
                <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }} />
                {children}
            </MotionConfig>
        </LazyMotion>
    );
}
