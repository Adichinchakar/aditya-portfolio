"use client";

import { Wallet, TrendingUp, BarChart2 } from "lucide-react";
import { StatCard } from "@/components/dashboard/ui/stat-card";
import { NetWorthCard } from "@/components/dashboard/overview/net-worth-card";
import { AllocationChart } from "@/components/dashboard/overview/allocation-chart";
import { PerformanceChart } from "@/components/dashboard/overview/performance-chart";
import { RecentActivity } from "@/components/dashboard/overview/recent-activity";
import { usePortfolio } from "@/components/dashboard/context/portfolio-context";
import {
  formatCurrency,
  calculateNetWorth,
  calculateTotalPnL,
} from "@/lib/dashboard-calculations";

export default function OverviewPage() {
  const { state } = usePortfolio();
  const totalAssets = state.assets.length;
  const totalTransactions = state.transactions.length;
  const bestPerformer = [...state.assets].sort((a, b) => b.change24h - a.change24h)[0];
  const totalValue = calculateNetWorth(state.assets);
  const totalPnl = calculateTotalPnL(state.assets);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--dash-text-primary)" }}
        >
          Dashboard Overview
        </h1>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--dash-text-muted)" }}
        >
          Track your portfolio performance and asset allocation
        </p>
      </div>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Assets"
          value={`${totalAssets} Coins`}
          icon={<Wallet size={16} />}
          delay={0}
        />
        <StatCard
          label="Portfolio Value"
          value={formatCurrency(totalValue, true)}
          change={2.14}
          icon={<BarChart2 size={16} />}
          variant="highlight"
          delay={50}
        />
        <StatCard
          label="Total P&L"
          value={formatCurrency(totalPnl)}
          change={totalPnl > 0 ? 38.5 : -12.3}
          icon={<TrendingUp size={16} />}
          delay={100}
        />
        <StatCard
          label="Best 24h Performer"
          value={bestPerformer?.symbol || "—"}
          change={bestPerformer?.change24h}
          delay={150}
        />
      </div>

      {/* Hero Card */}
      <NetWorthCard />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AllocationChart />
        <PerformanceChart />
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}
