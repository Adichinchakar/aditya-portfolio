"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { ProjectionResult } from "@/lib/dashboard-calculations";

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-4 py-3 rounded-lg text-sm space-y-1"
      style={{
        background: "var(--dash-card)",
        border: "1px solid var(--dash-card-border)",
      }}
    >
      <p
        className="font-semibold mb-1"
        style={{ color: "var(--dash-text-primary)" }}
      >
        Year {label}
      </p>
      {payload.map((item) => (
        <div key={item.name} className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: item.color }}
          />
          <span style={{ color: "var(--dash-text-secondary)" }}>
            {item.name}:
          </span>
          <span
            className="font-medium"
            style={{ color: "var(--dash-text-primary)" }}
          >
            ${item.value.toLocaleString("en-US")}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ProjectionChart({ data }: { data: ProjectionResult[] }) {
  if (!data.length) return null;

  return (
    <div className="dash-card p-6 dash-animate-in" style={{ animationDelay: "100ms" }}>
      <h3
        className="text-sm font-semibold mb-4"
        style={{ color: "var(--dash-text-primary)" }}
      >
        Growth Projection
      </h3>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id="optimisticGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expectedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="conservativeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(v) =>
                v >= 1_000_000
                  ? `$${(v / 1_000_000).toFixed(1)}M`
                  : `$${(v / 1_000).toFixed(0)}k`
              }
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={8}
              formatter={(value: string) => (
                <span
                  className="text-xs"
                  style={{ color: "var(--dash-text-secondary)" }}
                >
                  {value}
                </span>
              )}
            />
            <Area
              type="monotone"
              dataKey="optimistic"
              name="Optimistic"
              stroke="#22c55e"
              strokeWidth={1.5}
              fill="url(#optimisticGrad)"
            />
            <Area
              type="monotone"
              dataKey="expected"
              name="Expected"
              stroke="#06b6d4"
              strokeWidth={2}
              fill="url(#expectedGrad)"
            />
            <Area
              type="monotone"
              dataKey="conservative"
              name="Conservative"
              stroke="#f59e0b"
              strokeWidth={1.5}
              fill="url(#conservativeGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
