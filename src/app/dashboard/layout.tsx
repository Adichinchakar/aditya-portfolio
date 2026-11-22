import type { Metadata } from "next";
import "./dashboard.css";
import { DashboardShell } from "./dashboard-shell";

// Unlinked demo. Kept for reference, deliberately excluded from search results
// so a finance dashboard does not dilute the portfolio's accessibility positioning.
export const metadata: Metadata = {
  title: "Finance Dashboard | FinTracker",
  description: "Track your crypto and investment portfolio with real-time analytics, risk metrics, and projection tools.",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
