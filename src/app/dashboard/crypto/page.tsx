"use client";

import { useState } from "react";
import { Plus, TrendingUp, TrendingDown, Trophy } from "lucide-react";
import { CryptoTable } from "@/components/dashboard/crypto/crypto-table";
import { AddTransactionModal } from "@/components/dashboard/crypto/add-transaction-modal";
import { StatCard } from "@/components/dashboard/ui/stat-card";
import { usePortfolio } from "@/components/dashboard/context/portfolio-context";
import {
  formatCurrency,
  calculateNetWorth,
} from "@/lib/dashboard-calculations";

export default function CryptoPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const { state } = usePortfolio();

  const totalValue = calculateNetWorth(state.assets);
  const bestPerformer = [...state.assets].sort((a, b) => b.change24h - a.change24h)[0];
  const worstPerformer = [...state.assets].sort((a, b) => a.change24h - b.change24h)[0];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--dash-text-primary)" }}
          >
            Crypto Portfolio
          </h1>
          <p
            className="text-sm mt-1"
            style={{ color: "var(--dash-text-muted)" }}
          >
            Manage and track your cryptocurrency holdings
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
          id="add-transaction-btn"
          style={{
            background: "var(--dash-accent)",
            color: "#ffffff",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.9";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <Plus size={16} />
          Add Transaction
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Crypto Value"
          value={formatCurrency(totalValue, true)}
          icon={<TrendingUp size={16} />}
          variant="highlight"
          delay={0}
        />
        <StatCard
          label="Best 24h Performer"
          value={`${bestPerformer?.name} (${bestPerformer?.symbol})`}
          change={bestPerformer?.change24h}
          icon={<Trophy size={16} />}
          delay={50}
        />
        <StatCard
          label="Worst 24h Performer"
          value={`${worstPerformer?.name} (${worstPerformer?.symbol})`}
          change={worstPerformer?.change24h}
          icon={<TrendingDown size={16} />}
          delay={100}
        />
      </div>

      {/* Holdings Table */}
      <CryptoTable />

      {/* Transaction Modal */}
      <AddTransactionModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
