"use client";

import { useEffect, useRef, useState } from "react";

// Proof marks on the hero (R2, INSPIRATION_PLAN.md §C). Every mark is read from the live DOM
// after load: the h1, the <main> landmark, and each hero link's real position in the page's tab
// order. Nothing is authored, so the marks cannot claim something the page doesn't do.
// Static by decision: no draw-on motion. Overlay is aria-hidden and absolutely positioned (no CLS).
// ponytail: no seeded "hand-drawn" wobble yet; straight strokes. Add with the whole-page toggle.

const FOCUSABLE =
    'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

// No positive tabindex exists in src, so DOM order is tab order.
function tabStops() {
    return [...document.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) =>
            el.tabIndex >= 0 &&
            el.getClientRects().length > 0 &&
            !el.closest("[inert],[hidden]") &&
            getComputedStyle(el).visibility !== "hidden"
    );
}

type Box = { x: number; y: number; w: number; h: number };
type Marks = {
    h1: Box & { leaderX: number; only: boolean };
    main: { top: number; bottom: number } | null;
    links: (Box & { n: number })[];
    total: number;
    notesX: number | null; // right-margin notes column, when there is room for it
};

export function HeroMarks() {
    const ref = useRef<HTMLDivElement>(null);
    const [marks, setMarks] = useState<Marks | null>(null);

    useEffect(() => {
        const section = ref.current?.closest("section");
        const h1 = section?.querySelector("h1");
        if (!section || !h1) return;

        const measure = () => {
            const origin = section.getBoundingClientRect();
            const box = (el: Element | Range): Box => {
                const r = el.getBoundingClientRect();
                return { x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height };
            };
            const stops = tabStops();
            const links = [...section.querySelectorAll<HTMLElement>("a[href]")]
                .filter((a) => stops.includes(a))
                .map((a) => ({ ...box(a), n: stops.indexOf(a) + 1 }));
            // The text's own extent, not the max-width box, so leaders start where the ink ends.
            const range = document.createRange();
            range.selectNodeContents(h1);
            const h1Box = box(range);
            const firstLine = range.getClientRects()[0];
            const h1LeaderX = firstLine ? firstLine.right - origin.left : h1Box.x + h1Box.w;
            const last = links.at(-1) ?? h1Box;
            const contentRight = Math.max(h1Box.x + h1Box.w, ...links.map((l) => l.x + l.w));
            const notesX = contentRight + 72;
            setMarks({
                h1: { ...h1Box, leaderX: h1LeaderX, only: document.querySelectorAll("h1").length === 1 },
                // <main> begins above the hero's visible box; clamp to the section top, which clips.
                main: h1.closest("main")
                    ? { top: Math.max(0, box(h1.closest("main")!).y), bottom: last.y + last.h }
                    : null,
                links,
                total: stops.length,
                notesX: origin.width - notesX >= 260 ? notesX : null,
            });
        };

        let frame = 0;
        const schedule = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(measure);
        };
        const observer = new ResizeObserver(schedule);
        observer.observe(section);
        document.fonts?.ready.then(schedule);
        schedule();
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div ref={ref} className="w-full">
            {/* In flow, reserved before measurement (visibility, not display) so it never shifts layout,
                and stays hidden if the script never runs, so it can't describe marks that aren't there. */}
            <p
                aria-hidden="true"
                className={`font-mono text-sm text-zinc-600 max-w-[38rem] pt-4 ${marks ? "visible" : "invisible"}`}
            >
                <span className="text-accent">Red marks</span> are read from this page as it loads: its
                heading, its main landmark and where each link sits in the tab order.
            </p>

            {marks && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 font-mono text-[13px] leading-none text-accent">
                    {/* h1 tag, just above the heading */}
                    <span
                        className="absolute rounded-[3px] border border-current bg-background px-1.5 py-1"
                        style={{ left: marks.h1.x, top: marks.h1.y - 28 }}
                    >
                        h1
                    </span>

                    <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none" stroke="currentColor">
                        {/* Focus path between the hero's tab stops */}
                        {marks.links.slice(1).map((l, i) => {
                            const a = marks.links[i];
                            const [x1, y1, x2, y2] = [a.x + 2, a.y - 2, l.x + 2, l.y - 2];
                            // Same row: arc over the gap. Stacked (mobile): arc through the left margin.
                            const control =
                                Math.abs(y1 - y2) < 10
                                    ? `${(x1 + x2) / 2} ${Math.min(y1, y2) - 20}`
                                    : `${Math.min(x1, x2) - 22} ${(y1 + y2) / 2}`;
                            return (
                                <path
                                    key={l.n}
                                    d={`M${x1} ${y1} Q${control} ${x2} ${y2}`}
                                    strokeWidth={1.25}
                                    strokeDasharray="2 4"
                                    strokeLinecap="round"
                                />
                            );
                        })}

                        {/* main landmark: margin bracket, open at the bottom because <main> continues */}
                        {marks.main && marks.notesX !== null && (
                            <path
                                d={`M${marks.notesX - 32} ${marks.main.top} h-8 V${marks.main.bottom + 40}`}
                                strokeWidth={1.25}
                            />
                        )}

                        {/* Leader lines to the margin notes */}
                        {/* One leader per row: the links share a row, so only the last one gets a leader */}
                        {marks.notesX !== null &&
                            [{ ...marks.h1, x: marks.h1.leaderX, w: 0 }, ...marks.links.slice(-1)].map((b, i) => (
                                <line
                                    key={i}
                                    x1={b.x + b.w + 8}
                                    y1={b.y + Math.min(b.h, 48) / 2}
                                    x2={marks.notesX! - 48}
                                    y2={b.y + Math.min(b.h, 48) / 2}
                                    strokeWidth={1}
                                    strokeDasharray="1 3"
                                />
                            ))}
                    </svg>

                    {/* Tab-stop numbers on each link's top-left corner */}
                    {marks.links.map((l) => (
                        <span
                            key={l.n}
                            className="absolute flex h-[22px] min-w-[22px] items-center justify-center rounded-full border border-current bg-background px-1 text-xs"
                            style={{ left: l.x - 9, top: l.y - 13 }}
                        >
                            {l.n}
                        </span>
                    ))}

                    {/* Margin notes, only where the right half has room */}
                    {marks.notesX !== null && (
                        <>
                            <span className="absolute" style={{ left: marks.notesX, top: marks.h1.y + Math.min(marks.h1.h, 48) / 2 - 7 }}>
                                h1 · {marks.h1.only ? "the only top-level heading" : "top-level heading"}
                            </span>
                            {marks.main && (
                                <span className="absolute" style={{ left: marks.notesX - 40, top: marks.main.bottom + 48 }}>
                                    main · landmark, continues below
                                </span>
                            )}
                            {marks.links.length > 0 && (
                                <span
                                    className="absolute"
                                    style={{ left: marks.notesX, top: marks.links.at(-1)!.y + marks.links.at(-1)!.h / 2 - 7 }}
                                >
                                    tab stops {marks.links.map((l) => l.n).join(", ")} of {marks.total}
                                </span>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
