export type Language = 'en' | 'es' | 'de' | 'zh' | 'ja';

export interface Candle {
  time: number; // unix ms
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type AssetCategory =
  | 'Majors'
  | 'Solana Memes'
  | 'ETH Memes'
  | 'Base & Multi'
  | 'Alt L1'
  | 'DeFi & AI'
  | 'Layer 2';

export interface ExchangeFunding {
  exchange: 'Binance' | 'Bybit' | 'OKX' | 'Bitget' | 'Hyperliquid';
  rate8h: number; // e.g., 0.0125 means +0.0125%
  openInterestUsd: number;
  longRatio: number; // 0-100
}

export interface MarketAsset {
  id: string; // CoinGecko id
  symbol: string;
  name: string;
  imageUrl?: string;
  category: AssetCategory;
  chain: string;
  price: number;
  change1h: number;
  change24h: number;
  change7d: number;
  volume24h: number;
  marketCap: number;
  fdv: number;
  openInterest: number;
  oiChange24h: number;
  fundingRate8h: number; // average 8h funding %
  longShortRatio: number; // e.g., 1.38
  liq24hTotal: number;
  liq24hLong: number;
  liq24hShort: number;
  sparkline: number[];
  exchanges: ExchangeFunding[];
  thesis: string;
  thesisTr: string;
  contractAddress?: string;
}

export interface DexPair {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  quoteToken: {
    symbol: string;
  };
  priceUsd: number;
  priceChange5m: number;
  priceChange1h: number;
  priceChange6h: number;
  priceChange24h: number;
  volume24h: number;
  liquidityUsd: number;
  fdv: number;
  txns24hBuys: number;
  txns24hSells: number;
  pairCreatedAt?: number;
}

export interface FearGreedData {
  value: number;
  classification: string;
  updatedAt: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  titleTr: string;
  category: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  summaryTr: string;
  sections: {
    heading: string;
    headingTr: string;
    body: string[];
    bodyTr: string[];
  }[];
  faqs: {
    q: string;
    a: string;
  }[];
}

export interface GlossaryTerm {
  term: string;
  category: 'Derivatives' | 'On-Chain DEX' | 'Risk & Execution' | 'Market Structure';
  shortDef: string;
  shortDefTr: string;
  formula?: string;
  example: string;
}

export interface ToolMeta {
  slug: string;
  title: string;
  titleTr: string;
  shortTitle: string;
  category: string;
  description: string;
  descriptionTr: string;
  formulaLabel: string;
}
