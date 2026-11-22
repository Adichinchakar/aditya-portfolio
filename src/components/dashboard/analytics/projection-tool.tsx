"use client";

import { useState, useMemo, useEffect } from "react";
import { calculateProjection } from "@/lib/dashboard-calculations";
import { Calculator } from "lucide-react";

export function ProjectionTool({
  onChange,
}: {
  onChange: (data: ReturnType<typeof calculateProjection>) => void;
}) {
  const [years, setYears] = useState(10);
  const [initial, setInitial] = useState(50000);
  const [monthly, setMonthly] = useState(1000);
  const [annualReturn, setAnnualReturn] = useState(12);

  const projectionData = useMemo(
    () => calculateProjection(initial, monthly, annualReturn, years),
    [years, initial, monthly, annualReturn]
  );

  useEffect(() => {
    onChange(projectionData);
  }, [projectionData, onChange]);

  const finalExpected = projectionData[projectionData.length - 1]?.expected || 0;

  return (
    <div className="dash-card p-6 dash-animate-in">
      <div className="flex items-center gap-2 mb-6">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "var(--dash-accent-muted)", color: "var(--dash-accent)" }}
        >
          <Calculator size={16} />
        </div>
        <h3
          className="text-sm font-semibold"
          style={{ color: "var(--dash-text-primary)" }}
        >
          Investment Projection
        </h3>
      </div>

      {/* Time Horizon Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: "var(--dash-text-muted)" }}
          >
            Time Horizon
          </label>
          <span
            className="text-sm font-bold px-2.5 py-0.5 rounded-md"
            style={{
              color: "var(--dash-accent)",
              background: "var(--dash-accent-muted)",
            }}
          >
            {years} {years === 1 ? "Year" : "Years"}
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={30}
          value={years}
          onChange={(e) => setYears(parseInt(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          id="time-horizon-slider"
          style={{
            background: `linear-gradient(to right, var(--dash-accent) 0%, var(--dash-accent) ${((years - 1) / 29) * 100}%, var(--dash-card-border) ${((years - 1) / 29) * 100}%, var(--dash-card-border) 100%)`,
            accentColor: "var(--dash-accent)",
          }}
        />
        <div
          className="flex justify-between mt-1 text-[10px]"
          style={{ color: "var(--dash-text-muted)" }}
        >
          <span>1Y</span>
          <span>10Y</span>
          <span>20Y</span>
          <span>30Y</span>
        </div>
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div>
          <label
            className="block text-[11px] font-medium mb-1.5 uppercase tracking-wider"
            style={{ color: "var(--dash-text-muted)" }}
          >
            Initial Investment
          </label>
          <div className="relative">
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sm"
              style={{ color: "var(--dash-text-muted)" }}
            >
              $
            </span>
            <input
              type="number"
              min={0}
              value={initial}
              onChange={(e) => setInitial(Number(e.target.value))}
              className="dash-input pl-7"
            />
          </div>
        </div>
        <div>
          <label
            className="block text-[11px] font-medium mb-1.5 uppercase tracking-wider"
            style={{ color: "var(--dash-text-muted)" }}
          >
            Monthly Contribution
          </label>
          <div className="relative">
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sm"
              style={{ color: "var(--dash-text-muted)" }}
            >
              $
            </span>
            <input
              type="number"
              min={0}
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="dash-input pl-7"
            />
          </div>
        </div>
        <div>
          <label
            className="block text-[11px] font-medium mb-1.5 uppercase tracking-wider"
            style={{ color: "var(--dash-text-muted)" }}
          >
            Annual Return
          </label>
          <div className="relative">
            <input
              type="number"
              min={0}
              max={50}
              step={0.5}
              value={annualReturn}
              onChange={(e) => setAnnualReturn(Number(e.target.value))}
              className="dash-input pr-7"
            />
            <span
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm"
              style={{ color: "var(--dash-text-muted)" }}
            >
              %
            </span>
          </div>
        </div>
      </div>

      {/* Result preview */}
      <div
        className="py-3 px-4 rounded-lg flex items-center justify-between"
        style={{
          background: "var(--dash-bg-secondary)",
          border: "1px solid var(--dash-card-border)",
        }}
      >
        <span className="text-xs" style={{ color: "var(--dash-text-muted)" }}>
          Projected Value in {years}y
        </span>
        <span
          className="text-lg font-bold"
          style={{ color: "var(--dash-accent)" }}
        >
          ${finalExpected.toLocaleString("en-US")}
        </span>
      </div>
    </div>
  );
}
