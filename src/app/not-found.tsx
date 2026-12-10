import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Page not found",
    robots: { index: false },
};

export default function NotFound() {
    return (
        <section className="container mx-auto px-6 py-24 md:py-32 flex flex-col items-start gap-6">
            <p className="font-mono text-sm text-zinc-600">404</p>
            <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-zinc-900 max-w-[42rem]">
                This page doesn&apos;t exist.
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 max-w-[38rem]">
                The link may be old, or the address mistyped. The case studies are all on the work page.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                    href="/work"
                    className="px-6 py-3 rounded-lg bg-zinc-900 text-white font-medium text-sm hover:bg-zinc-800 transition-colors"
                >
                    See the work
                </Link>
                <Link
                    href="/"
                    className="px-6 py-3 rounded-lg bg-white text-zinc-900 font-medium text-sm border border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300 transition-colors"
                >
                    Go home
                </Link>
            </div>
        </section>
    );
}
