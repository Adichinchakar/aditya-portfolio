"use client";

import { usePortfolio } from "@/components/dashboard/context/portfolio-context";
import { DataTable, type Column } from "@/components/dashboard/ui/data-table";
import { Badge } from "@/components/dashboard/ui/badge";
import { formatCurrency, formatPercent, formatNumber } from "@/lib/dashboard-calculations";
import type { CryptoAsset } from "@/data/dashboard-mock-data";

export function CryptoTable() {
  const { state, dispatch } = usePortfolio();

  const columns: Column<CryptoAsset>[] = [
    {
      key: "name",
      label: "Asset",
      sortable: true,
      render: (asset) => (
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-base font-bold"
            style={{ background: `${asset.color}20`, color: asset.color }}
          >
            {asset.icon}
          </div>
          <div>
            <p
              className="font-medium"
              style={{ color: "var(--dash-text-primary)" }}
            >
              {asset.name}
            </p>
            <p
              className="text-xs"
              style={{ color: "var(--dash-text-muted)" }}
            >
              {asset.symbol}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "holdings",
      label: "Holdings",
      sortable: true,
      align: "right",
      render: (asset) => (
        <span style={{ color: "var(--dash-text-primary)" }}>
          {formatNumber(asset.holdings, asset.holdings < 1 ? 6 : 2)} {asset.symbol}
        </span>
      ),
    },
    {
      key: "avgBuyPrice",
      label: "Avg Buy Price",
      sortable: true,
      align: "right",
      render: (asset) => (
        <span style={{ color: "var(--dash-text-secondary)" }}>
          {formatCurrency(asset.avgBuyPrice)}
        </span>
      ),
    },
    {
      key: "currentPrice",
      label: "Current Price",
      sortable: true,
      align: "right",
      render: (asset) => (
        <span
          className="font-medium"
          style={{ color: "var(--dash-text-primary)" }}
        >
          {formatCurrency(asset.currentPrice)}
        </span>
      ),
    },
    {
      key: "change24h",
      label: "24h Change",
      sortable: true,
      align: "right",
      render: (asset) => (
        <Badge variant={asset.change24h >= 0 ? "success" : "danger"} size="md">
          {formatPercent(asset.change24h)}
        </Badge>
      ),
    },
    {
      key: "totalValue",
      label: "Total Value",
      sortable: true,
      align: "right",
      render: (asset) => (
        <span
          className="font-semibold"
          style={{ color: "var(--dash-text-primary)" }}
        >
          {formatCurrency(asset.totalValue)}
        </span>
      ),
    },
    {
      key: "pnl",
      label: "P&L",
      sortable: true,
      align: "right",
      render: (asset) => (
        <div>
          <p
            className="font-medium"
            style={{ color: asset.pnl >= 0 ? "var(--dash-gain)" : "var(--dash-loss)" }}
          >
            {asset.pnl >= 0 ? "+" : ""}
            {formatCurrency(asset.pnl)}
          </p>
          <p
            className="text-xs"
            style={{ color: asset.pnl >= 0 ? "var(--dash-gain)" : "var(--dash-loss)", opacity: 0.7 }}
          >
            {formatPercent(asset.pnlPercent)}
          </p>
        </div>
      ),
    },
  ];

  const handleSort = (key: string, direction: "asc" | "desc") => {
    dispatch({
      type: "SORT_ASSETS",
      payload: { key: key as keyof CryptoAsset, direction },
    });
  };

  return (
    <div className="dash-card overflow-hidden dash-animate-in" style={{ animationDelay: "100ms" }}>
      <DataTable data={state.assets} columns={columns} onSort={handleSort} />
    </div>
  );
}
