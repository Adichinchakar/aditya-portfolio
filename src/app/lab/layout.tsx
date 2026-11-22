import type { Metadata } from "next";

// Unlinked experiment. Kept for reference, deliberately excluded from search
// results so it does not dilute the portfolio's accessibility positioning.
export const metadata: Metadata = {
    title: "Lab",
    robots: { index: false, follow: false },
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
