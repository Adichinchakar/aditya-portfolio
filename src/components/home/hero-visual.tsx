"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useWebglCapability } from "@/lib/use-webgl-capability";
import type { HeroSceneDrivers } from "./hero-scene";

// Three.js chunk stays out of the critical path — loads after hydration,
// and only mounts once the browser is idle and the device qualifies.
const HeroScene = dynamic(
    () => import("./hero-scene").then((m) => m.HeroScene),
    { ssr: false }
);

// Static poster twin of the artifact — shown to gated devices (reduced
// motion, low-end hardware, no WebGL). The same five interface layers,
// held still: grid, tokens, primitives, components, shipped screen.
function ScenePoster() {
    // Isometric plate, drawn from its centre.
    const plate = (cy: number, w: number, h: number) =>
        `M300 ${cy - h} L${300 + w} ${cy} L300 ${cy + h} L${300 - w} ${cy} Z`;

    return (
        <svg
            viewBox="0 0 600 600"
            fill="none"
            className="h-full w-auto max-w-none"
            aria-hidden="true"
        >
            {/* 01 grid */}
            <path d={plate(470, 200, 110)} fill="#ffffff" fillOpacity="0.5" stroke="#d4d4d8" />
            {[-120, -60, 0, 60, 120].map((dx) => (
                <path
                    key={dx}
                    d={`M${300 + dx} ${470 - 55 + Math.abs(dx) * 0.3} L${300 + dx} ${470 + 55 - Math.abs(dx) * 0.3}`}
                    stroke="#a1a1aa"
                    strokeWidth="2"
                />
            ))}
            {/* 02 tokens */}
            <path d={plate(385, 200, 110)} fill="#ffffff" fillOpacity="0.6" stroke="#d4d4d8" />
            {[0, 1, 2, 3].map((i) => (
                <rect
                    key={i}
                    x={228 + i * 40}
                    y={368}
                    width="26"
                    height="18"
                    rx="4"
                    fill={i === 1 ? "#3b82f6" : "#d4d4d8"}
                />
            ))}
            {/* 03 primitives */}
            <path d={plate(300, 200, 110)} fill="#ffffff" fillOpacity="0.7" stroke="#d4d4d8" />
            <rect x="240" y="286" width="76" height="20" rx="10" fill="#3b82f6" />
            <rect x="328" y="288" width="56" height="16" rx="8" fill="#e4e4e7" />
            {/* 04 components */}
            <path d={plate(215, 200, 110)} fill="#ffffff" fillOpacity="0.8" stroke="#d4d4d8" />
            <rect x="236" y="196" width="60" height="34" rx="6" fill="#f4f4f5" stroke="#e4e4e7" />
            <rect x="308" y="196" width="60" height="34" rx="6" fill="#f4f4f5" stroke="#e4e4e7" />
            {/* 05 shipped screen, with the focus ring */}
            <path d={plate(125, 200, 110)} fill="#fafafa" stroke="#d4d4d8" />
            <rect x="222" y="100" width="42" height="46" rx="5" fill="#f4f4f5" />
            <rect x="276" y="100" width="102" height="20" rx="4" fill="#18181b" />
            <rect x="276" y="128" width="72" height="18" rx="9" fill="#3b82f6" />
            <rect
                x="271"
                y="123"
                width="82"
                height="28"
                rx="12"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.5"
            />
        </svg>
    );
}

// Drives the scene from scroll + pointer without re-rendering React. If the
// visitor never scrolls, a one-time idle play runs the morph once anyway.
export function HeroVisual() {
    const { enabled } = useWebglCapability();
    const containerRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);
    const [inView, setInView] = useState(true);

    const target = useRef(0);
    const pointer = useRef({ x: 0, y: 0 });
    const drivers = useRef<HeroSceneDrivers>({ target, pointer });

    // Defer the WebGL mount until the browser is idle — LCP ships first.
    // Skip entirely below lg: the container is display:none there and a
    // hidden canvas would still burn GPU/battery.
    useEffect(() => {
        if (!enabled) return;
        if (!window.matchMedia("(min-width: 1024px)").matches) return;
        const hasIdle = typeof window.requestIdleCallback === "function";
        const idle = hasIdle
            ? window.requestIdleCallback(() => setMounted(true), { timeout: 2500 })
            : window.setTimeout(() => setMounted(true), 350);
        return () => {
            if (hasIdle) window.cancelIdleCallback(idle);
            else window.clearTimeout(idle);
        };
    }, [enabled]);

    useEffect(() => {
        if (!mounted) return;

        // The artifact rests assembled — a shipped screen. Moving the cursor
        // toward it pulls it apart into its layers, and it settles back when
        // you leave. Nothing here is tied to scroll position.
        let intro = true;
        const onPointer = (e: PointerEvent) => {
            pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);

            if (intro) return;
            const el = containerRef.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            // The artifact sits in the right half of the hero box.
            const cx = r.left + r.width * 0.76;
            const cy = r.top + r.height * 0.5;
            const reach = Math.max(r.width * 0.42, 380);
            const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
            const near = Math.min(1, Math.max(0, 1 - dist / reach));
            // Ease the response so the pull-apart starts gently.
            target.current = 1 - near * near;
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

        // One-time intro: assemble on mount so the mechanic is legible even
        // to someone who never moves the cursor near it.
        const introTimer = window.setTimeout(() => {
            target.current = 1;
            intro = false;
        }, 700);

        // Pause the render loop whenever the hero leaves the viewport.
        const el = containerRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.05 }
        );
        if (el) observer.observe(el);

        return () => {
            window.removeEventListener("pointermove", onPointer);
            window.clearTimeout(introTimer);
            observer.disconnect();
        };
    }, [mounted]);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
        >
            {enabled ? (
                // eslint-disable-next-line react-hooks/refs
                mounted && <HeroScene drivers={drivers.current} active={inView} />
            ) : (
                <div className="absolute inset-y-0 right-[-4%] flex w-[52%] items-center justify-center opacity-90">
                    <ScenePoster />
                </div>
            )}
            {/* Readability scrim — keeps the copy column clean where the
                chip passes behind it (same idiom as the hero's bottom fade) */}
            <div className="absolute inset-y-0 left-0 w-[72%] bg-gradient-to-r from-background from-38% via-background/65 to-transparent" />
        </div>
    );
}
