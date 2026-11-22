"use client";

import { useState } from "react";
import { Modal } from "@/components/dashboard/ui/modal";
import { usePortfolio } from "@/components/dashboard/context/portfolio-context";
import { ASSET_OPTIONS } from "@/data/dashboard-mock-data";
import { Check } from "lucide-react";

interface AddTransactionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddTransactionModal({ open, onOpenChange }: AddTransactionModalProps) {
  const { dispatch } = usePortfolio();
  const [type, setType] = useState<"buy" | "sell">("buy");
  const [asset, setAsset] = useState("BTC");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    const priceNum = parseFloat(price);

    if (isNaN(amountNum) || isNaN(priceNum) || amountNum <= 0 || priceNum <= 0) return;

    const assetOption = ASSET_OPTIONS.find((a) => a.value === asset);

    dispatch({
      type: "ADD_TRANSACTION",
      payload: {
        type,
        asset,
        assetName: assetOption?.label.split(" (")[0] || asset,
        amount: amountNum,
        pricePerUnit: priceNum,
        total: amountNum * priceNum,
        date,
      },
    });

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setAmount("");
      setPrice("");
      onOpenChange(false);
    }, 1200);
  };

  const total = parseFloat(amount || "0") * parseFloat(price || "0");

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Add Transaction"
      description="Record a buy or sell transaction for your portfolio."
    >
      {success ? (
        <div className="flex flex-col items-center justify-center py-8 dash-animate-scale">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{ background: "var(--dash-gain-bg)", color: "var(--dash-gain)" }}
          >
            <Check size={32} />
          </div>
          <p
            className="text-lg font-semibold"
            style={{ color: "var(--dash-text-primary)" }}
          >
            Transaction Added!
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Buy/Sell Toggle */}
          <div>
            <label
              className="block text-xs font-medium mb-2 uppercase tracking-wider"
              style={{ color: "var(--dash-text-muted)" }}
            >
              Type
            </label>
            <div className="flex gap-2">
              {(["buy", "sell"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                  style={{
                    background:
                      type === t
                        ? t === "buy"
                          ? "var(--dash-gain-bg)"
                          : "var(--dash-loss-bg)"
                        : "var(--dash-input-bg)",
                    color:
                      type === t
                        ? t === "buy"
                          ? "var(--dash-gain)"
                          : "var(--dash-loss)"
                        : "var(--dash-text-muted)",
                    border: `1px solid ${
                      type === t
                        ? t === "buy"
                          ? "var(--dash-gain)"
                          : "var(--dash-loss)"
                        : "var(--dash-input-border)"
                    }`,
                  }}
                >
                  {t.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Asset Select */}
          <div>
            <label
              className="block text-xs font-medium mb-2 uppercase tracking-wider"
              style={{ color: "var(--dash-text-muted)" }}
            >
              Asset
            </label>
            <select
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
              className="dash-input"
              style={{ appearance: "auto" }}
            >
              {ASSET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Amount & Price */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-xs font-medium mb-2 uppercase tracking-wider"
                style={{ color: "var(--dash-text-muted)" }}
              >
                Amount
              </label>
              <input
                type="number"
                step="any"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="dash-input"
                required
              />
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-2 uppercase tracking-wider"
                style={{ color: "var(--dash-text-muted)" }}
              >
                Price per Unit ($)
              </label>
              <input
                type="number"
                step="any"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="dash-input"
                required
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label
              className="block text-xs font-medium mb-2 uppercase tracking-wider"
              style={{ color: "var(--dash-text-muted)" }}
            >
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="dash-input"
              required
            />
          </div>

          {/* Total Preview */}
          {total > 0 && (
            <div
              className="flex items-center justify-between py-3 px-4 rounded-lg"
              style={{
                background: "var(--dash-bg-secondary)",
                border: "1px solid var(--dash-card-border)",
              }}
            >
              <span
                className="text-sm"
                style={{ color: "var(--dash-text-muted)" }}
              >
                Total
              </span>
              <span
                className="text-lg font-bold"
                style={{
                  color: type === "buy" ? "var(--dash-loss)" : "var(--dash-gain)",
                }}
              >
                {type === "buy" ? "-" : "+"}$
                {total.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              background: type === "buy" ? "var(--dash-gain)" : "var(--dash-loss)",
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
            {type === "buy" ? "Buy" : "Sell"} {ASSET_OPTIONS.find((a) => a.value === asset)?.label.split(" (")[0]}
          </button>
        </form>
      )}
    </Modal>
  );
}
