"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Coins,
  BarChart3,
  TrendingUp,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/crypto", label: "Crypto Portfolio", icon: Coins },
  { href: "/dashboard/analytics", label: "Analytics & Risk", icon: BarChart3 },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "var(--dash-overlay)" }}
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-full flex flex-col
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{
          width: "260px",
          background: "var(--dash-sidebar-bg)",
          borderRight: "1px solid var(--dash-sidebar-border)",
        }}
      >
        {/* Logo / Brand */}
        <div
          className="flex items-center justify-between px-6 h-16 flex-shrink-0"
          style={{ borderBottom: "1px solid var(--dash-sidebar-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ background: "var(--dash-accent-muted)", color: "var(--dash-accent)" }}
            >
              <TrendingUp size={18} />
            </div>
            <span
              className="font-semibold text-base tracking-tight"
              style={{ color: "var(--dash-text-primary)" }}
            >
              FinTracker
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-md transition-colors"
            style={{ color: "var(--dash-text-muted)" }}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p
            className="px-3 mb-3 text-[11px] font-semibold uppercase tracking-widest"
            style={{ color: "var(--dash-text-muted)" }}
          >
            Menu
          </p>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: isActive ? "var(--dash-sidebar-active)" : "transparent",
                  color: isActive ? "var(--dash-accent)" : "var(--dash-text-secondary)",
                  borderLeft: isActive ? "2px solid var(--dash-accent)" : "2px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "var(--dash-sidebar-hover)";
                    e.currentTarget.style.color = "var(--dash-text-primary)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--dash-text-secondary)";
                  }
                }}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div
          className="px-6 py-4 flex-shrink-0"
          style={{ borderTop: "1px solid var(--dash-sidebar-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{
                background: "var(--dash-purple-muted)",
                color: "var(--dash-purple)",
              }}
            >
              AC
            </div>
            <div>
              <p
                className="text-sm font-medium leading-none"
                style={{ color: "var(--dash-text-primary)" }}
              >
                Aditya C.
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: "var(--dash-text-muted)" }}
              >
                Pro Account
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
