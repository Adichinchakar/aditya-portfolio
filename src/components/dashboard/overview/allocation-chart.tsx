"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { ALLOCATION_DATA } from "@/data/dashboard-mock-data";
import { formatCurrency } from "@/lib/dashboard-calculations";

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: typeof ALLOCATION_DATA[0] }> }) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div
      className="px-3 py-2 rounded-lg text-sm"
      style={{
        background: "var(--dash-card)",
        border: "1px solid var(--dash-card-border)",
        color: "var(--dash-text-primary)",
      }}
    >
      <p className="font-semibold">{data.name}</p>
      <p style={{ color: "var(--dash-text-secondary)" }}>
        {data.value}% · {formatCurrency(data.amount)}
      </p>
    </div>
  );
}

export function AllocationChart() {
  return (
    <div className="dash-card p-6 dash-animate-in" style={{ animationDelay: "100ms" }}>
      <h3
        className="text-sm font-semibold mb-4"
        style={{ color: "var(--dash-text-primary)" }}
      >
        Asset Allocation
      </h3>

      <div className="h-[220px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={ALLOCATION_DATA}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {ALLOCATION_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p
              className="text-2xl font-bold"
              style={{ color: "var(--dash-text-primary)" }}
            >
              {formatCurrency(
                ALLOCATION_DATA.reduce((s, d) => s + d.amount, 0),
                true
              )}
            </p>
            <p
              className="text-[11px] uppercase tracking-wider"
              style={{ color: "var(--dash-text-muted)" }}
            >
              Total
            </p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-5 mt-4">
        {ALLOCATION_DATA.map((slice) => (
          <div key={slice.name} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: slice.color }}
            />
            <span
              className="text-xs font-medium"
              style={{ color: "var(--dash-text-secondary)" }}
            >
              {slice.name} ({slice.value}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
