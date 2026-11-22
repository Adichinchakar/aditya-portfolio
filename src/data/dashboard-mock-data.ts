// =============================================================================
// Finance Dashboard — Mock Data
// Realistic crypto portfolio data for demonstration
// =============================================================================

export interface CryptoAsset {
  id: string;
  symbol: string;
  name: string;
  icon: string;
  holdings: number;
  avgBuyPrice: number;
  currentPrice: number;
  price24hAgo: number;
  change24h: number;
  totalValue: number;
  pnl: number;
  pnlPercent: number;
  color: string;
  beta: number;
}

export interface Transaction {
  id: string;
  type: "buy" | "sell";
  asset: string;
  assetName: string;
  amount: number;
  pricePerUnit: number;
  total: number;
  date: string;
}

export interface AllocationSlice {
  name: string;
  value: number;
  color: string;
  amount: number;
}

export interface PricePoint {
  date: string;
  value: number;
}

// ---------------------------------------------------------------------------
// Crypto Assets
// ---------------------------------------------------------------------------

export const INITIAL_ASSETS: CryptoAsset[] = [
  {
    id: "btc",
    symbol: "BTC",
    name: "Bitcoin",
    icon: "₿",
    holdings: 1.45,
    avgBuyPrice: 42350,
    currentPrice: 67842,
    price24hAgo: 66210,
    change24h: 2.46,
    totalValue: 98371,
    pnl: 36937,
    pnlPercent: 60.14,
    color: "#f7931a",
    beta: 1.0,
  },
  {
    id: "eth",
    symbol: "ETH",
    name: "Ethereum",
    icon: "Ξ",
    holdings: 12.8,
    avgBuyPrice: 2240,
    currentPrice: 3485,
    price24hAgo: 3410,
    change24h: 2.2,
    totalValue: 44608,
    pnl: 15936,
    pnlPercent: 55.58,
    color: "#627eea",
    beta: 1.15,
  },
  {
    id: "sol",
    symbol: "SOL",
    name: "Solana",
    icon: "◎",
    holdings: 85,
    avgBuyPrice: 98,
    currentPrice: 178.5,
    price24hAgo: 171.2,
    change24h: 4.26,
    totalValue: 15172,
    pnl: 6842,
    pnlPercent: 82.14,
    color: "#9945ff",
    beta: 1.65,
  },
  {
    id: "ada",
    symbol: "ADA",
    name: "Cardano",
    icon: "₳",
    holdings: 15000,
    avgBuyPrice: 0.58,
    currentPrice: 0.62,
    price24hAgo: 0.635,
    change24h: -2.36,
    totalValue: 9300,
    pnl: 600,
    pnlPercent: 6.9,
    color: "#0033ad",
    beta: 1.35,
  },
  {
    id: "dot",
    symbol: "DOT",
    name: "Polkadot",
    icon: "●",
    holdings: 520,
    avgBuyPrice: 7.8,
    currentPrice: 8.45,
    price24hAgo: 8.62,
    change24h: -1.97,
    totalValue: 4394,
    pnl: 338,
    pnlPercent: 8.33,
    color: "#e6007a",
    beta: 1.42,
  },
  {
    id: "avax",
    symbol: "AVAX",
    name: "Avalanche",
    icon: "🔺",
    holdings: 180,
    avgBuyPrice: 28.5,
    currentPrice: 38.9,
    price24hAgo: 37.65,
    change24h: 3.32,
    totalValue: 7002,
    pnl: 1872,
    pnlPercent: 36.49,
    color: "#e84142",
    beta: 1.55,
  },
  {
    id: "link",
    symbol: "LINK",
    name: "Chainlink",
    icon: "⬡",
    holdings: 340,
    avgBuyPrice: 13.2,
    currentPrice: 17.85,
    price24hAgo: 17.42,
    change24h: 2.47,
    totalValue: 6069,
    pnl: 1581,
    pnlPercent: 35.23,
    color: "#2a5ada",
    beta: 1.28,
  },
  {
    id: "matic",
    symbol: "POL",
    name: "Polygon",
    icon: "⬟",
    holdings: 8500,
    avgBuyPrice: 0.72,
    currentPrice: 0.82,
    price24hAgo: 0.81,
    change24h: 1.23,
    totalValue: 6970,
    pnl: 850,
    pnlPercent: 13.89,
    color: "#8247e5",
    beta: 1.48,
  },
];

// ---------------------------------------------------------------------------
// Transactions
// ---------------------------------------------------------------------------

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: "t1", type: "buy", asset: "BTC", assetName: "Bitcoin", amount: 0.5, pricePerUnit: 38200, total: 19100, date: "2025-01-15" },
  { id: "t2", type: "buy", asset: "ETH", assetName: "Ethereum", amount: 5, pricePerUnit: 2100, total: 10500, date: "2025-02-03" },
  { id: "t3", type: "buy", asset: "SOL", assetName: "Solana", amount: 40, pricePerUnit: 85, total: 3400, date: "2025-02-20" },
  { id: "t4", type: "buy", asset: "BTC", assetName: "Bitcoin", amount: 0.45, pricePerUnit: 44500, total: 20025, date: "2025-03-10" },
  { id: "t5", type: "sell", asset: "ADA", assetName: "Cardano", amount: 5000, pricePerUnit: 0.72, total: 3600, date: "2025-03-18" },
  { id: "t6", type: "buy", asset: "AVAX", assetName: "Avalanche", amount: 100, pricePerUnit: 26, total: 2600, date: "2025-04-05" },
  { id: "t7", type: "buy", asset: "LINK", assetName: "Chainlink", amount: 200, pricePerUnit: 12.5, total: 2500, date: "2025-04-22" },
  { id: "t8", type: "buy", asset: "ETH", assetName: "Ethereum", amount: 3.8, pricePerUnit: 2350, total: 8930, date: "2025-05-08" },
  { id: "t9", type: "buy", asset: "POL", assetName: "Polygon", amount: 5000, pricePerUnit: 0.68, total: 3400, date: "2025-05-15" },
  { id: "t10", type: "buy", asset: "SOL", assetName: "Solana", amount: 45, pricePerUnit: 112, total: 5040, date: "2025-06-01" },
  { id: "t11", type: "sell", asset: "DOT", assetName: "Polkadot", amount: 200, pricePerUnit: 9.1, total: 1820, date: "2025-06-12" },
  { id: "t12", type: "buy", asset: "BTC", assetName: "Bitcoin", amount: 0.5, pricePerUnit: 48200, total: 24100, date: "2025-07-01" },
  { id: "t13", type: "buy", asset: "AVAX", assetName: "Avalanche", amount: 80, pricePerUnit: 32, total: 2560, date: "2025-07-10" },
  { id: "t14", type: "buy", asset: "ETH", assetName: "Ethereum", amount: 4, pricePerUnit: 2280, total: 9120, date: "2025-08-05" },
  { id: "t15", type: "buy", asset: "LINK", assetName: "Chainlink", amount: 140, pricePerUnit: 14.2, total: 1988, date: "2025-08-20" },
  { id: "t16", type: "buy", asset: "ADA", assetName: "Cardano", amount: 10000, pricePerUnit: 0.52, total: 5200, date: "2025-09-05" },
  { id: "t17", type: "buy", asset: "POL", assetName: "Polygon", amount: 3500, pricePerUnit: 0.78, total: 2730, date: "2025-09-22" },
  { id: "t18", type: "sell", asset: "SOL", assetName: "Solana", amount: 10, pricePerUnit: 145, total: 1450, date: "2025-10-10" },
];

// ---------------------------------------------------------------------------
// Allocation
// ---------------------------------------------------------------------------

export const ALLOCATION_DATA: AllocationSlice[] = [
  { name: "Crypto", value: 65, color: "#06b6d4", amount: 124891 },
  { name: "Stocks", value: 25, color: "#8b5cf6", amount: 48035 },
  { name: "Cash / Bonds", value: 10, color: "#22c55e", amount: 19214 },
];

// ---------------------------------------------------------------------------
// 30-Day Performance History (portfolio total value)
// ---------------------------------------------------------------------------

export const PERFORMANCE_HISTORY: PricePoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  const base = 175000;
  const trend = i * 420;
  const noise = Math.sin(i * 0.8) * 3200 + Math.cos(i * 1.3) * 1800;
  return {
    date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    value: Math.round(base + trend + noise),
  };
});

// ---------------------------------------------------------------------------
// Asset options for the transaction form
// ---------------------------------------------------------------------------

export const ASSET_OPTIONS = [
  { value: "BTC", label: "Bitcoin (BTC)" },
  { value: "ETH", label: "Ethereum (ETH)" },
  { value: "SOL", label: "Solana (SOL)" },
  { value: "ADA", label: "Cardano (ADA)" },
  { value: "DOT", label: "Polkadot (DOT)" },
  { value: "AVAX", label: "Avalanche (AVAX)" },
  { value: "LINK", label: "Chainlink (LINK)" },
  { value: "POL", label: "Polygon (POL)" },
];
