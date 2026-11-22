"use client";

import { useState } from "react";
import { ProjectionTool } from "@/components/dashboard/analytics/projection-tool";
import { ProjectionChart } from "@/components/dashboard/analytics/projection-chart";
import { RiskScorecard } from "@/components/dashboard/analytics/risk-scorecard";
import { VolatilityGauge } from "@/components/dashboard/analytics/volatility-gauge";
import type { ProjectionResult } from "@/lib/dashboard-calculations";

export default function AnalyticsPage() {
  const [projectionData, setProjectionData] = useState<ProjectionResult[]>([]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--dash-text-primary)" }}
        >
          Analytics & Risk
        </h1>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--dash-text-muted)" }}
        >
          Project future returns and analyze portfolio risk metrics
        </p>
      </div>

      {/* Projection Section */}
      <ProjectionTool onChange={setProjectionData} />
      <ProjectionChart data={projectionData} />

      {/* Risk Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RiskScorecard />
        <VolatilityGauge />
      </div>
    </div>
  );
}
