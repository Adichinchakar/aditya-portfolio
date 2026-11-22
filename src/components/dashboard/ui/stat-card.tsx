"use client";

import { type ReactNode } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatPercent } from "@/lib/dashboard-calculations";

interface StatCardProps {
  label: string;
  value: string;
  change?: number;
  icon?: ReactNode;
  variant?: "default" | "highlight" | "danger";
  delay?: number;
}

export function StatCard({
  label,
  value,
  change,
  icon,
  variant = "default",
  delay = 0,
}: StatCardProps) {
  const getTrendIcon = () => {
    if (change === undefined) return null;
    if (change > 0) return <TrendingUp size={14} />;
    if (change < 0) return <TrendingDown size={14} />;
    return <Minus size={14} />;
  };

  const getChangeColor = () => {
    if (change === undefined) return "var(--dash-text-muted)";
    if (change > 0) return "var(--dash-gain)";
    if (change < 0) return "var(--dash-loss)";
    return "var(--dash-text-muted)";
  };

  const getChangeBg = () => {
    if (change === undefined) return "transparent";
    if (change > 0) return "var(--dash-gain-bg)";
    if (change < 0) return "var(--dash-loss-bg)";
    return "transparent";
  };

  const getBorderAccent = () => {
    if (variant === "highlight") return "var(--dash-accent)";
    if (variant === "danger") return "var(--dash-loss)";
    return "var(--dash-card-border)";
  };

  return (
    <div
      className="dash-card p-5 dash-animate-in"
      style={{
        animationDelay: `${delay}ms`,
        borderColor: getBorderAccent(),
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--dash-text-muted)" }}
        >
          {label}
        </span>
        {icon && (
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "var(--dash-accent-muted)",
              color: "var(--dash-accent)",
            }}
          >
            {icon}
          </div>
        )}
      </div>

      <p
        className="text-2xl font-bold tracking-tight mb-2"
        style={{ color: "var(--dash-text-primary)" }}
      >
        {value}
      </p>

      {change !== undefined && (
        <div
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium"
          style={{
            color: getChangeColor(),
            background: getChangeBg(),
          }}
        >
          {getTrendIcon()}
          {formatPercent(change)}
        </div>
      )}
    </div>
  );
}
