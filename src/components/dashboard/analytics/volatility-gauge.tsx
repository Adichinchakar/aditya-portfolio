"use client";

import { usePortfolio } from "@/components/dashboard/context/portfolio-context";
import { calculateVolatility } from "@/lib/dashboard-calculations";

export function VolatilityGauge() {
  const { state } = usePortfolio();
  const volatility = calculateVolatility(state.assets);

  // Map volatility to a 0-100 scale for the gauge
  const normalizedVol = Math.min(100, (volatility / 8) * 100);

  // Needle rotation: -90° (left, low) to +90° (right, high)
  const needleAngle = -90 + (normalizedVol / 100) * 180;

  const getRiskLabel = () => {
    if (normalizedVol < 33) return { text: "Low", color: "#22c55e" };
    if (normalizedVol < 66) return { text: "Medium", color: "#f59e0b" };
    return { text: "High", color: "#ef4444" };
  };

  const risk = getRiskLabel();

  return (
    <div className="dash-card p-6 dash-animate-in" style={{ animationDelay: "300ms" }}>
      <h3
        className="text-sm font-semibold mb-4"
        style={{ color: "var(--dash-text-primary)" }}
      >
        Portfolio Volatility
      </h3>

      <div className="flex items-center justify-center py-4">
        <svg width="200" height="120" viewBox="0 0 200 120">
          {/* Background arc */}
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          {/* Track */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="var(--dash-card-border)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Colored arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#gaugeGrad)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="251.3"
            strokeDashoffset={251.3 * (1 - normalizedVol / 100)}
            style={{ transition: "stroke-dashoffset 1s ease-out" }}
          />

          {/* Needle */}
          <g
            transform={`rotate(${needleAngle}, 100, 100)`}
            style={{ transition: "transform 1s ease-out" }}
          >
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="35"
              stroke="var(--dash-text-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle
              cx="100"
              cy="100"
              r="6"
              fill="var(--dash-card)"
              stroke="var(--dash-text-primary)"
              strokeWidth="2"
            />
          </g>

          {/* Labels */}
          <text
            x="20"
            y="118"
            fill="var(--dash-text-muted)"
            fontSize="10"
            textAnchor="middle"
          >
            Low
          </text>
          <text
            x="100"
            y="16"
            fill="var(--dash-text-muted)"
            fontSize="10"
            textAnchor="middle"
          >
            Med
          </text>
          <text
            x="180"
            y="118"
            fill="var(--dash-text-muted)"
            fontSize="10"
            textAnchor="middle"
          >
            High
          </text>
        </svg>
      </div>

      {/* Value display */}
      <div className="text-center mt-2">
        <p
          className="text-3xl font-bold"
          style={{ color: risk.color }}
        >
          {volatility.toFixed(1)}
        </p>
        <p
          className="text-sm font-medium mt-1"
          style={{ color: risk.color }}
        >
          {risk.text} Volatility
        </p>
        <p
          className="text-xs mt-2"
          style={{ color: "var(--dash-text-muted)" }}
        >
          Based on weighted 24h asset movement × beta
        </p>
      </div>
    </div>
  );
}
