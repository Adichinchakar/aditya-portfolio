"use client";

import { usePathname } from "next/navigation";
import { Menu, Sun, Moon, Bell } from "lucide-react";
import { useDashboardTheme } from "./theme-provider";

const ROUTE_TITLES: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/crypto": "Crypto Portfolio",
  "/dashboard/analytics": "Analytics & Risk",
};

interface TopBarProps {
  onMenuClick: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useDashboardTheme();
  const pageTitle = ROUTE_TITLES[pathname] || "Dashboard";

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 backdrop-blur-xl"
      style={{
        background: "var(--dash-topbar-bg)",
        borderBottom: "1px solid var(--dash-topbar-border)",
      }}
    >
      {/* Left: Menu button + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg transition-colors"
          style={{ color: "var(--dash-text-secondary)" }}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2 text-sm">
          <span style={{ color: "var(--dash-text-muted)" }}>Dashboard</span>
          <span style={{ color: "var(--dash-text-muted)" }}>/</span>
          <span
            className="font-medium"
            style={{ color: "var(--dash-text-primary)" }}
          >
            {pageTitle}
          </span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Notification bell (decorative) */}
        <button
          className="relative p-2 rounded-lg transition-colors"
          style={{ color: "var(--dash-text-secondary)" }}
          aria-label="Notifications"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--dash-card)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          <Bell size={18} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: "var(--dash-accent)" }}
          />
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg transition-all duration-200"
          style={{
            color: "var(--dash-text-secondary)",
            background: "transparent",
          }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          id="theme-toggle"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--dash-card)";
            e.currentTarget.style.color = "var(--dash-accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--dash-text-secondary)";
          }}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
