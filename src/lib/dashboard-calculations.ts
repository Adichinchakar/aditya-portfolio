// =============================================================================
// Finance Dashboard — Calculation Utilities
// Compound interest, risk metrics, and formatting
// =============================================================================

import type { CryptoAsset } from "@/data/dashboard-mock-data";

// ---------------------------------------------------------------------------
// Currency & Percentage Formatting
// ---------------------------------------------------------------------------

export function formatCurrency(value: number, compact = false): string {
  if (compact && Math.abs(value) >= 1_000_000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  }
  if (compact && Math.abs(value) >= 10_000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

// ---------------------------------------------------------------------------
// Portfolio Calculations
// ---------------------------------------------------------------------------

export function calculateNetWorth(assets: CryptoAsset[]): number {
  return assets.reduce((sum, a) => sum + a.totalValue, 0);
}

export function calculateTotalPnL(assets: CryptoAsset[]): number {
  return assets.reduce((sum, a) => sum + a.pnl, 0);
}

export function calculate24hReturn(assets: CryptoAsset[]): number {
  const currentTotal = assets.reduce((sum, a) => sum + a.totalValue, 0);
  const previousTotal = assets.reduce((sum, a) => sum + a.holdings * a.price24hAgo, 0);
  if (previousTotal === 0) return 0;
  return ((currentTotal - previousTotal) / previousTotal) * 100;
}

// ---------------------------------------------------------------------------
// Compound Interest Projection
// FV = P(1+r)^n + PMT × [((1+r)^n − 1) / r]
// ---------------------------------------------------------------------------

export interface ProjectionResult {
  year: number;
  optimistic: number;
  expected: number;
  conservative: number;
}

export function calculateProjection(
  initialInvestment: number,
  monthlyContribution: number,
  annualReturn: number,
  years: number,
  spreadPercent = 2
): ProjectionResult[] {
  const results: ProjectionResult[] = [];

  for (let y = 0; y <= years; y++) {
    const calc = (rate: number) => {
      const monthlyRate = rate / 100 / 12;
      const months = y * 12;
      if (monthlyRate === 0) {
        return initialInvestment + monthlyContribution * months;
      }
      const compoundPrincipal = initialInvestment * Math.pow(1 + monthlyRate, months);
      const compoundContributions =
        monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
      return compoundPrincipal + compoundContributions;
    };

    results.push({
      year: y,
      optimistic: Math.round(calc(annualReturn + spreadPercent)),
      expected: Math.round(calc(annualReturn)),
      conservative: Math.round(calc(Math.max(0, annualReturn - spreadPercent))),
    });
  }

  return results;
}

// ---------------------------------------------------------------------------
// Risk Metrics
// ---------------------------------------------------------------------------

export function calculatePortfolioBeta(assets: CryptoAsset[]): number {
  const totalValue = assets.reduce((sum, a) => sum + a.totalValue, 0);
  if (totalValue === 0) return 0;
  return assets.reduce((sum, a) => sum + (a.totalValue / totalValue) * a.beta, 0);
}

export interface ConcentrationAlert {
  symbol: string;
  name: string;
  percentage: number;
  level: "safe" | "warning" | "danger";
}

export function calculateConcentration(assets: CryptoAsset[]): ConcentrationAlert[] {
  const totalValue = assets.reduce((sum, a) => sum + a.totalValue, 0);
  if (totalValue === 0) return [];

  return assets
    .map((a) => {
      const percentage = (a.totalValue / totalValue) * 100;
      let level: "safe" | "warning" | "danger" = "safe";
      if (percentage > 50) level = "danger";
      else if (percentage > 30) level = "warning";
      return { symbol: a.symbol, name: a.name, percentage, level };
    })
    .sort((a, b) => b.percentage - a.percentage);
}

export function calculateDiversificationScore(assets: CryptoAsset[]): number {
  const totalValue = assets.reduce((sum, a) => sum + a.totalValue, 0);
  if (totalValue === 0) return 0;

  // Herfindahl-Hirschman Index (lower = more diversified)
  const hhi = assets.reduce((sum, a) => {
    const share = a.totalValue / totalValue;
    return sum + share * share;
  }, 0);

  // Convert to a 1-10 score (lower HHI = higher score)
  // Perfect concentration (1 asset) = HHI of 1.0 → score 1
  // Perfect diversification (infinite equal assets) → HHI ≈ 0 → score 10
  const score = Math.round((1 - hhi) * 10 + 1);
  return Math.min(10, Math.max(1, score));
}

export function calculateVolatility(assets: CryptoAsset[]): number {
  // Simplified: weighted average of absolute 24h changes
  const totalValue = assets.reduce((sum, a) => sum + a.totalValue, 0);
  if (totalValue === 0) return 0;
  const weightedVol = assets.reduce(
    (sum, a) => sum + (a.totalValue / totalValue) * Math.abs(a.change24h) * a.beta,
    0
  );
  return weightedVol;
}

export function calculateSharpeRatio(assets: CryptoAsset[]): number {
  // Simplified mock: (portfolio return - risk-free rate) / volatility
  const totalPnLPercent =
    assets.reduce((sum, a) => sum + a.pnlPercent * (a.totalValue / calculateNetWorth(assets)), 0);
  const riskFreeRate = 4.5; // ~US treasury rate
  const volatility = calculateVolatility(assets) * 10; // annualized rough estimate
  if (volatility === 0) return 0;
  return Number(((totalPnLPercent - riskFreeRate) / volatility).toFixed(2));
}
