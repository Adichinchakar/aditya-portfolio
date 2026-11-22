"use client";

import { useEffect, useState } from "react";
import { DollarSign, TrendingUp, TrendingDown, Activity } from "lucide-react";
import {
  formatCurrency,
  formatPercent,
  calculateNetWorth,
  calculateTotalPnL,
  calculate24hReturn,
} from "@/lib/dashboard-calculations";
import { usePortfolio } from "@/components/dashboard/context/portfolio-context";

function AnimatedValue({ target, prefix = "" }: { target: number; prefix?: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 40;
    const increment = target / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCurrent(Math.min(increment * step, target));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {prefix}
      {formatCurrency(current)}
    </span>
  );
}

export function NetWorthCard() {
  const { state } = usePortfolio();
  const netWorth = calculateNetWorth(state.assets);
  const totalPnL = calculateTotalPnL(state.assets);
  const return24h = calculate24hReturn(state.assets);

  const stats = [
    {
      label: "Total P&L",
      value: formatCurrency(totalPnL),
      change: totalPnL,
      icon: totalPnL >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />,
    },
    {
      label: "24h Return",
      value: formatPercent(return24h),
      change: return24h,
      icon: <Activity size={16} />,
    },
  ];

  return (
    <div
      className="dash-card dash-card-glow p-6 md:p-8 dash-animate-in"
      style={{
        background: `linear-gradient(135deg, var(--dash-card) 0%, var(--dash-bg-secondary) 100%)`,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "var(--dash-accent-muted)", color: "var(--dash-accent)" }}
        >
          <DollarSign size={20} />
        </div>
        <div>
          <p
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: "var(--dash-text-muted)" }}
          >
            Net Worth
          </p>
        </div>
      </div>

      {/* Main Value */}
      <p
        className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
        style={{ color: "var(--dash-text-primary)" }}
      >
        <AnimatedValue target={netWorth} />
      </p>

      {/* Sub-stats */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p
              className="text-[11px] font-medium uppercase tracking-wider mb-1"
              style={{ color: "var(--dash-text-muted)" }}
            >
              {stat.label}
            </p>
            <div className="flex items-center gap-2">
              <span
                className="text-lg font-semibold"
                style={{
                  color: stat.change >= 0 ? "var(--dash-gain)" : "var(--dash-loss)",
                }}
              >
                {stat.value}
              </span>
              <div
                className="p-1 rounded-md"
                style={{
                  color: stat.change >= 0 ? "var(--dash-gain)" : "var(--dash-loss)",
                  background: stat.change >= 0 ? "var(--dash-gain-bg)" : "var(--dash-loss-bg)",
                }}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
