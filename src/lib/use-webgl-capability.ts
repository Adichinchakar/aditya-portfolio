"use client";

import { useEffect, useState } from "react";

/**
 * Decides whether it is safe / worthwhile to boot a WebGL scene.
 *
 * The portfolio's LCP element is the hero <h1>. WebGL must never block it,
 * and must never run on hardware where it would hurt Core Web Vitals or
 * drain battery. This hook gates the canvas behind:
 *   - prefers-reduced-motion  → static poster
 *   - save-data               → static poster
 *   - low CPU / low memory    → static poster
 *   - coarse-pointer + small viewport (phones) → static poster
 *   - no WebGL support at all  → static poster
 *
 * It intentionally returns `false` on the server and on first client render,
 * then flips to `true` after mount only when the device qualifies. That keeps
 * the canvas out of the critical path entirely.
 */
export function useWebglCapability(): { ready: boolean; enabled: boolean } {
    const [ready, setReady] = useState(false);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        setReady(true);

        // 1. Respect explicit user + browser signals.
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion) return;

        type NetworkInformation = { saveData?: boolean };
        const connection = (
            navigator as Navigator & { connection?: NetworkInformation }
        ).connection;
        if (connection?.saveData) return;

        // 2. Reject clearly underpowered hardware.
        const cores = navigator.hardwareConcurrency ?? 4;
        if (cores <= 4) return;

        const memory = (
            navigator as Navigator & { deviceMemory?: number }
        ).deviceMemory;
        if (typeof memory === "number" && memory <= 4) return;

        // 3. Skip touch phones — small coarse-pointer viewports get the poster.
        const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
        const smallViewport = window.matchMedia("(max-width: 768px)").matches;
        if (coarsePointer && smallViewport) return;

        // 4. Confirm the browser can actually create a WebGL context.
        if (!hasWebglSupport()) return;

        setEnabled(true);
    }, []);

    return { ready, enabled };
}

function hasWebglSupport(): boolean {
    try {
        const canvas = document.createElement("canvas");
        const gl =
            canvas.getContext("webgl2") ||
            canvas.getContext("webgl") ||
            canvas.getContext("experimental-webgl");
        return Boolean(gl);
    } catch {
        return false;
    }
}
