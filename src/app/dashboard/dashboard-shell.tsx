"use client";

import { useState } from "react";
import { DashboardThemeProvider } from "@/components/dashboard/theme-provider";
import { PortfolioProvider } from "@/components/dashboard/context/portfolio-context";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TopBar } from "@/components/dashboard/top-bar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <DashboardThemeProvider>
      <PortfolioProvider>
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <TopBar onMenuClick={() => setSidebarOpen(true)} />

            <main
              className="flex-1 overflow-y-auto px-4 md:px-6 py-6"
              style={{ background: "var(--dash-bg)" }}
            >
              <div className="max-w-7xl mx-auto">{children}</div>
            </main>
          </div>
        </div>
      </PortfolioProvider>
    </DashboardThemeProvider>
  );
}
