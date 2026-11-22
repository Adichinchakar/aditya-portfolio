"use client";

import { usePortfolio } from "@/components/dashboard/context/portfolio-context";
import { Badge } from "@/components/dashboard/ui/badge";
import { formatCurrency } from "@/lib/dashboard-calculations";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function RecentActivity() {
  const { state } = usePortfolio();
  const recentTx = state.transactions.slice(0, 8);

  return (
    <div className="dash-card p-6 dash-animate-in" style={{ animationDelay: "300ms" }}>
      <h3
        className="text-sm font-semibold mb-4"
        style={{ color: "var(--dash-text-primary)" }}
      >
        Recent Activity
      </h3>

      <div className="space-y-1">
        {recentTx.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between py-2.5 px-2 rounded-lg transition-colors"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--dash-card-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  color: tx.type === "buy" ? "var(--dash-gain)" : "var(--dash-loss)",
                  background: tx.type === "buy" ? "var(--dash-gain-bg)" : "var(--dash-loss-bg)",
                }}
              >
                {tx.type === "buy" ? (
                  <ArrowDownRight size={16} />
                ) : (
                  <ArrowUpRight size={16} />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--dash-text-primary)" }}
                  >
                    {tx.assetName}
                  </span>
                  <Badge variant={tx.type === "buy" ? "success" : "danger"}>
                    {tx.type.toUpperCase()}
                  </Badge>
                </div>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "var(--dash-text-muted)" }}
                >
                  {tx.amount} {tx.asset} @ {formatCurrency(tx.pricePerUnit)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p
                className="text-sm font-medium"
                style={{
                  color: tx.type === "buy" ? "var(--dash-loss)" : "var(--dash-gain)",
                }}
              >
                {tx.type === "buy" ? "-" : "+"}
                {formatCurrency(tx.total)}
              </p>
              <p
                className="text-xs"
                style={{ color: "var(--dash-text-muted)" }}
              >
                {new Date(tx.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
