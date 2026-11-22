"use client";

import { usePortfolio } from "@/components/dashboard/context/portfolio-context";
import {
  calculatePortfolioBeta,
  calculateConcentration,
  calculateDiversificationScore,
  calculateSharpeRatio,
} from "@/lib/dashboard-calculations";
import { Shield, AlertTriangle, Target, Gauge } from "lucide-react";

export function RiskScorecard() {
  const { state } = usePortfolio();

  const beta = calculatePortfolioBeta(state.assets);
  const concentration = calculateConcentration(state.assets);
  const diversification = calculateDiversificationScore(state.assets);
  const sharpe = calculateSharpeRatio(state.assets);

  const getBetaLabel = (b: number) => {
    if (b < 0.8) return { text: "Low Risk", color: "var(--dash-gain)" };
    if (b < 1.2) return { text: "Moderate", color: "#f59e0b" };
    return { text: "High Risk", color: "var(--dash-loss)" };
  };

  const betaInfo = getBetaLabel(beta);

  return (
    <div className="dash-card p-6 dash-animate-in" style={{ animationDelay: "200ms" }}>
      <div className="flex items-center gap-2 mb-6">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "var(--dash-purple-muted)", color: "var(--dash-purple)" }}
        >
          <Shield size={16} />
        </div>
        <h3
          className="text-sm font-semibold"
          style={{ color: "var(--dash-text-primary)" }}
        >
          Risk Metrics
        </h3>
      </div>

      {/* Metric Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Portfolio Beta */}
        <div
          className="p-4 rounded-xl"
          style={{
            background: "var(--dash-bg-secondary)",
            border: "1px solid var(--dash-card-border)",
          }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Gauge size={14} style={{ color: "var(--dash-text-muted)" }} />
            <span
              className="text-[11px] font-medium uppercase tracking-wider"
              style={{ color: "var(--dash-text-muted)" }}
            >
              Portfolio Beta
            </span>
          </div>
          <p
            className="text-2xl font-bold mb-1"
            style={{ color: "var(--dash-text-primary)" }}
          >
            {beta.toFixed(2)}
          </p>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-md"
            style={{ color: betaInfo.color, background: `${betaInfo.color}15` }}
          >
            {betaInfo.text}
          </span>
        </div>

        {/* Sharpe Ratio */}
        <div
          className="p-4 rounded-xl"
          style={{
            background: "var(--dash-bg-secondary)",
            border: "1px solid var(--dash-card-border)",
          }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Target size={14} style={{ color: "var(--dash-text-muted)" }} />
            <span
              className="text-[11px] font-medium uppercase tracking-wider"
              style={{ color: "var(--dash-text-muted)" }}
            >
              Sharpe Ratio
            </span>
          </div>
          <p
            className="text-2xl font-bold mb-1"
            style={{ color: "var(--dash-text-primary)" }}
          >
            {sharpe}
          </p>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-md"
            style={{
              color: sharpe > 1 ? "var(--dash-gain)" : sharpe > 0 ? "#f59e0b" : "var(--dash-loss)",
              background:
                sharpe > 1
                  ? "var(--dash-gain-bg)"
                  : sharpe > 0
                    ? "rgba(245, 158, 11, 0.1)"
                    : "var(--dash-loss-bg)",
            }}
          >
            {sharpe > 1 ? "Good" : sharpe > 0 ? "Moderate" : "Poor"}
          </span>
        </div>

        {/* Diversification */}
        <div
          className="p-4 rounded-xl col-span-2"
          style={{
            background: "var(--dash-bg-secondary)",
            border: "1px solid var(--dash-card-border)",
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span
              className="text-[11px] font-medium uppercase tracking-wider"
              style={{ color: "var(--dash-text-muted)" }}
            >
              Diversification Score
            </span>
            <span
              className="text-sm font-bold"
              style={{ color: "var(--dash-accent)" }}
            >
              {diversification}/10
            </span>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: "var(--dash-card-border)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${diversification * 10}%`,
                background:
                  diversification >= 7
                    ? "var(--dash-gain)"
                    : diversification >= 4
                      ? "#f59e0b"
                      : "var(--dash-loss)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Concentration Alerts */}
      <div>
        <p
          className="text-xs font-medium uppercase tracking-wider mb-3"
          style={{ color: "var(--dash-text-muted)" }}
        >
          Concentration Analysis
        </p>
        <div className="space-y-2">
          {concentration.slice(0, 5).map((item) => (
            <div
              key={item.symbol}
              className="flex items-center justify-between py-2 px-3 rounded-lg"
              style={{
                background:
                  item.level === "danger"
                    ? "var(--dash-loss-bg)"
                    : item.level === "warning"
                      ? "rgba(245, 158, 11, 0.06)"
                      : "transparent",
              }}
            >
              <div className="flex items-center gap-2">
                {item.level !== "safe" && (
                  <AlertTriangle
                    size={14}
                    style={{
                      color: item.level === "danger" ? "var(--dash-loss)" : "#f59e0b",
                    }}
                  />
                )}
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--dash-text-primary)" }}
                >
                  {item.name}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "var(--dash-text-muted)" }}
                >
                  {item.symbol}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-20 h-1.5 rounded-full overflow-hidden"
                  style={{ background: "var(--dash-card-border)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, item.percentage)}%`,
                      background:
                        item.level === "danger"
                          ? "var(--dash-loss)"
                          : item.level === "warning"
                            ? "#f59e0b"
                            : "var(--dash-accent)",
                    }}
                  />
                </div>
                <span
                  className="text-xs font-medium w-12 text-right"
                  style={{
                    color:
                      item.level === "danger"
                        ? "var(--dash-loss)"
                        : item.level === "warning"
                          ? "#f59e0b"
                          : "var(--dash-text-secondary)",
                  }}
                >
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
