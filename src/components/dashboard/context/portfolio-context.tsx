"use client";

import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
  type Dispatch,
} from "react";
import {
  INITIAL_ASSETS,
  INITIAL_TRANSACTIONS,
  type CryptoAsset,
  type Transaction,
} from "@/data/dashboard-mock-data";

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

interface PortfolioState {
  assets: CryptoAsset[];
  transactions: Transaction[];
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

type PortfolioAction =
  | { type: "ADD_TRANSACTION"; payload: Omit<Transaction, "id"> }
  | { type: "SORT_ASSETS"; payload: { key: keyof CryptoAsset; direction: "asc" | "desc" } };

function portfolioReducer(state: PortfolioState, action: PortfolioAction): PortfolioState {
  switch (action.type) {
    case "ADD_TRANSACTION": {
      const tx: Transaction = {
        ...action.payload,
        id: `t${Date.now()}`,
      };
      const updatedAssets = state.assets.map((asset) => {
        if (asset.symbol !== tx.asset) return asset;
        if (tx.type === "buy") {
          const newHoldings = asset.holdings + tx.amount;
          const totalCost = asset.avgBuyPrice * asset.holdings + tx.pricePerUnit * tx.amount;
          const newAvgPrice = totalCost / newHoldings;
          const newTotalValue = newHoldings * asset.currentPrice;
          const newPnl = newTotalValue - newHoldings * newAvgPrice;
          return {
            ...asset,
            holdings: newHoldings,
            avgBuyPrice: Number(newAvgPrice.toFixed(2)),
            totalValue: Number(newTotalValue.toFixed(2)),
            pnl: Number(newPnl.toFixed(2)),
            pnlPercent: Number(((newPnl / (newHoldings * newAvgPrice)) * 100).toFixed(2)),
          };
        } else {
          const newHoldings = Math.max(0, asset.holdings - tx.amount);
          const newTotalValue = newHoldings * asset.currentPrice;
          const newPnl = newTotalValue - newHoldings * asset.avgBuyPrice;
          const costBasis = newHoldings * asset.avgBuyPrice;
          return {
            ...asset,
            holdings: newHoldings,
            totalValue: Number(newTotalValue.toFixed(2)),
            pnl: Number(newPnl.toFixed(2)),
            pnlPercent: costBasis > 0 ? Number(((newPnl / costBasis) * 100).toFixed(2)) : 0,
          };
        }
      });
      return {
        ...state,
        assets: updatedAssets,
        transactions: [tx, ...state.transactions],
      };
    }
    case "SORT_ASSETS": {
      const { key, direction } = action.payload;
      const sorted = [...state.assets].sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];
        if (typeof aVal === "number" && typeof bVal === "number") {
          return direction === "asc" ? aVal - bVal : bVal - aVal;
        }
        return direction === "asc"
          ? String(aVal).localeCompare(String(bVal))
          : String(bVal).localeCompare(String(aVal));
      });
      return { ...state, assets: sorted };
    }
    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface PortfolioContextValue {
  state: PortfolioState;
  dispatch: Dispatch<PortfolioAction>;
}

const PortfolioContext = createContext<PortfolioContextValue | undefined>(undefined);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(portfolioReducer, {
    assets: INITIAL_ASSETS,
    transactions: INITIAL_TRANSACTIONS,
  });

  return (
    <PortfolioContext.Provider value={{ state, dispatch }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return context;
}
