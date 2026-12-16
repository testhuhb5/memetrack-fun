import { AssetCategory, ExchangeFunding, MarketAsset } from '../types/market';

// Tuple: [coingeckoId, symbol, name, category, chain, price, change24h, change7d, volume24h, marketCap, oiRatio, funding8h, lsRatio]
type CompactSeed = [
  string,
  string,
  string,
  AssetCategory,
  string,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number
];

const COMPACT_TOP_100: CompactSeed[] = [
  ['ripple', 'XRP', 'XRP', 'Majors', 'XRPL', 2.41, 3.45, 9.2, 6840000000, 138500000000, 0.032, 0.0135, 1.48],
  ['binancecoin', 'BNB', 'BNB', 'Majors', 'BNB Chain', 688.4, 1.92, 4.8, 1920000000, 99400000000, 0.014, 0.0095, 1.21],
  ['cardano', 'ADA', 'Cardano', 'Alt L1', 'Cardano', 0.985, 4.18, 11.4, 1480000000, 34900000000, 0.028, 0.0142, 1.52],
  ['tron', 'TRX', 'TRON', 'Alt L1', 'TRON', 0.258, 1.12, 3.6, 840000000, 22200000000, 0.016, 0.0098, 1.19],
  ['avalanche-2', 'AVAX', 'Avalanche', 'Alt L1', 'Avalanche', 39.8, 3.74, 8.9, 790000000, 16300000000, 0.036, 0.0128, 1.38],
  ['chainlink', 'LINK', 'Chainlink', 'DeFi & AI', 'Ethereum', 23.45, 5.12, 13.7, 945000000, 14950000000, 0.044, 0.0156, 1.61],
  ['the-open-network', 'TON', 'Toncoin', 'Alt L1', 'TON', 5.64, 2.08, 6.1, 315000000, 14200000000, 0.021, 0.0112, 1.29],
  ['stellar', 'XLM', 'Stellar', 'Alt L1', 'Stellar', 0.428, 2.84, 7.5, 620000000, 12950000000, 0.029, 0.0118, 1.33],
  ['polkadot', 'DOT', 'Polkadot', 'Alt L1', 'Polkadot', 7.42, 2.95, 6.8, 385000000, 11200000000, 0.027, 0.0109, 1.31],
  ['hedera-hashgraph', 'HBAR', 'Hedera', 'Alt L1', 'Hedera', 0.289, 4.62, 12.1, 710000000, 11050000000, 0.034, 0.0149, 1.46],
  ['bitcoin-cash', 'BCH', 'Bitcoin Cash', 'Majors', 'Bitcoin Cash', 472.5, 1.44, 4.1, 410000000, 9350000000, 0.038, 0.0102, 1.22],
  ['uniswap', 'UNI', 'Uniswap', 'DeFi & AI', 'Ethereum', 14.12, 3.85, 9.4, 465000000, 8480000000, 0.031, 0.0124, 1.37],
  ['litecoin', 'LTC', 'Litecoin', 'Majors', 'Litecoin', 112.4, 1.76, 5.2, 680000000, 8450000000, 0.045, 0.0115, 1.28],
  ['near', 'NEAR', 'NEAR Protocol', 'DeFi & AI', 'NEAR', 5.68, 4.92, 11.8, 520000000, 6890000000, 0.048, 0.0152, 1.49],
  ['aptos', 'APT', 'Aptos', 'Alt L1', 'Aptos', 10.45, 3.12, 7.9, 345000000, 5820000000, 0.046, 0.0131, 1.41],
  ['aave', 'AAVE', 'Aave', 'DeFi & AI', 'Ethereum', 348.2, 6.24, 16.4, 610000000, 5240000000, 0.052, 0.0168, 1.58],
  ['internet-computer', 'ICP', 'Internet Computer', 'Alt L1', 'ICP', 10.84, 2.34, 6.2, 195000000, 5180000000, 0.026, 0.0105, 1.26],
  ['bittensor', 'TAO', 'Bittensor', 'DeFi & AI', 'Bittensor', 512.0, 7.45, 18.2, 340000000, 4180000000, 0.058, 0.0192, 1.64],
  ['ethereum-classic', 'ETC', 'Ethereum Classic', 'Majors', 'ETC', 27.6, 1.15, 3.4, 240000000, 4120000000, 0.033, 0.0094, 1.18],
  ['render-token', 'RENDER', 'Render', 'DeFi & AI', 'Solana', 7.82, 5.88, 14.3, 415000000, 4050000000, 0.055, 0.0161, 1.54],
  ['fetch-ai', 'FET', 'Artificial Superintelligence', 'DeFi & AI', 'Ethereum', 1.58, 4.42, 10.7, 360000000, 3840000000, 0.052, 0.0148, 1.45],
  ['matic-network', 'POL', 'Polygon', 'Layer 2', 'Polygon', 0.512, 2.15, 5.4, 260000000, 3780000000, 0.037, 0.0108, 1.29],
  ['vechain', 'VET', 'VeChain', 'Alt L1', 'VeChain', 0.0458, 1.94, 6.1, 145000000, 3710000000, 0.022, 0.0101, 1.25],
  ['arbitrum', 'ARB', 'Arbitrum', 'Layer 2', 'Arbitrum', 0.884, 3.26, 8.5, 425000000, 3620000000, 0.068, 0.0139, 1.44],
  ['filecoin', 'FIL', 'Filecoin', 'DeFi & AI', 'Filecoin', 5.74, 2.68, 7.2, 295000000, 3490000000, 0.049, 0.0119, 1.35],
  ['cosmos', 'ATOM', 'Cosmos Hub', 'Alt L1', 'Cosmos', 7.18, 1.84, 4.9, 210000000, 2810000000, 0.042, 0.0103, 1.27],
  ['optimism', 'OP', 'Optimism', 'Layer 2', 'Optimism', 2.08, 4.15, 9.8, 315000000, 2790000000, 0.072, 0.0146, 1.48],
  ['kaspa', 'KAS', 'Kaspa', 'Alt L1', 'Kaspa', 0.112, 3.55, 8.9, 138000000, 2840000000, 0.039, 0.0132, 1.39],
  ['algorand', 'ALGO', 'Algorand', 'Alt L1', 'Algorand', 0.342, 2.48, 6.4, 195000000, 2820000000, 0.031, 0.0111, 1.32],
  ['blockstack', 'STX', 'Stacks', 'Layer 2', 'Bitcoin L2', 1.82, 3.94, 10.2, 165000000, 2740000000, 0.048, 0.0137, 1.43],
  ['immutable-x', 'IMX', 'Immutable', 'Layer 2', 'Ethereum', 1.56, 2.75, 7.1, 118000000, 2680000000, 0.036, 0.0114, 1.34],
  ['injective-protocol', 'INJ', 'Injective', 'DeFi & AI', 'Injective', 24.6, 5.34, 12.6, 285000000, 2410000000, 0.074, 0.0165, 1.56],
  ['the-graph', 'GRT', 'The Graph', 'DeFi & AI', 'Ethereum', 0.242, 2.91, 7.8, 142000000, 2310000000, 0.034, 0.0118, 1.33],
  ['ondo-finance', 'ONDO', 'Ondo', 'DeFi & AI', 'Ethereum', 1.54, 6.18, 15.9, 440000000, 2240000000, 0.088, 0.0184, 1.62],
  ['sei-network', 'SEI', 'Sei', 'Alt L1', 'Sei', 0.482, 4.72, 11.4, 290000000, 2020000000, 0.078, 0.0154, 1.49],
  ['ethena', 'ENA', 'Ethena', 'DeFi & AI', 'Ethereum', 0.945, 8.15, 21.4, 580000000, 2780000000, 0.115, 0.0214, 1.71],
  ['celestia', 'TIA', 'Celestia', 'Layer 2', 'Celestia', 5.24, 3.64, 9.1, 245000000, 2380000000, 0.084, 0.0141, 1.44],
  ['jupiter-exchange-solana', 'JUP', 'Jupiter', 'DeFi & AI', 'Solana', 0.965, 5.42, 13.8, 310000000, 1310000000, 0.095, 0.0169, 1.55],
  ['fantom', 'FTM', 'Fantom / Sonic', 'Alt L1', 'Fantom', 0.845, 4.88, 12.2, 340000000, 2370000000, 0.082, 0.0158, 1.51],
  ['theta-token', 'THETA', 'Theta Network', 'Alt L1', 'Theta', 2.24, 2.15, 5.8, 92000000, 2240000000, 0.028, 0.0104, 1.27],
  ['thorchain', 'RUNE', 'THORChain', 'DeFi & AI', 'THORChain', 5.48, 3.92, 9.6, 265000000, 1850000000, 0.071, 0.0138, 1.42],
  ['maker', 'MKR', 'Maker', 'DeFi & AI', 'Ethereum', 1745.0, 2.04, 5.1, 132000000, 1560000000, 0.064, 0.0108, 1.29],
  ['lido-dao', 'LDO', 'Lido DAO', 'DeFi & AI', 'Ethereum', 1.94, 4.18, 10.5, 195000000, 1740000000, 0.068, 0.0145, 1.46],
  ['arweave', 'AR', 'Arweave', 'DeFi & AI', 'Arweave', 21.8, 3.45, 8.7, 112000000, 1430000000, 0.056, 0.0129, 1.38],
  ['jasmycoin', 'JASMY', 'JasmyCoin', 'DeFi & AI', 'Ethereum', 0.0364, 5.12, 12.9, 285000000, 1800000000, 0.062, 0.0159, 1.52],
  ['pyth-network', 'PYTH', 'Pyth Network', 'DeFi & AI', 'Solana', 0.398, 3.74, 9.4, 128000000, 1440000000, 0.075, 0.0136, 1.41],
  ['worldcoin-wld', 'WLD', 'Worldcoin', 'DeFi & AI', 'Optimism', 2.48, 4.92, 11.8, 415000000, 1920000000, 0.105, 0.0164, 1.53],
  ['starknet', 'STRK', 'Starknet', 'Layer 2', 'Starknet', 0.542, 2.84, 7.2, 162000000, 1230000000, 0.078, 0.0121, 1.35],
  ['gala', 'GALA', 'GALA', 'Alt L1', 'Ethereum', 0.0392, 4.15, 10.4, 240000000, 1450000000, 0.065, 0.0144, 1.45],
  ['the-sandbox', 'SAND', 'The Sandbox', 'Alt L1', 'Ethereum', 0.594, 2.42, 6.3, 185000000, 1440000000, 0.054, 0.0117, 1.31],
  ['decentraland', 'MANA', 'Decentraland', 'Alt L1', 'Ethereum', 0.548, 2.18, 5.9, 142000000, 1060000000, 0.049, 0.0112, 1.28],
  ['axie-infinity', 'AXS', 'Axie Infinity', 'Alt L1', 'Ronin', 6.84, 1.92, 4.7, 94000000, 1070000000, 0.046, 0.0106, 1.24],
  ['flow', 'FLOW', 'Flow', 'Alt L1', 'Flow', 0.785, 1.64, 4.2, 68000000, 1210000000, 0.032, 0.0099, 1.21],
  ['elrond-erd-2', 'EGLD', 'MultiversX', 'Alt L1', 'MultiversX', 38.4, 2.12, 5.5, 76000000, 1060000000, 0.041, 0.0109, 1.26],
  ['quant-network', 'QNT', 'Quant', 'Alt L1', 'Ethereum', 114.2, 1.45, 3.8, 54000000, 1380000000, 0.025, 0.0092, 1.19],
  ['pendle', 'PENDLE', 'Pendle', 'DeFi & AI', 'Ethereum', 5.18, 6.45, 16.8, 175000000, 845000000, 0.124, 0.0189, 1.65],
  ['ordinals', 'ORDI', 'ORDI', 'Base & Multi', 'Bitcoin BRC20', 31.4, 5.62, 14.1, 245000000, 660000000, 0.165, 0.0176, 1.59],
  ['mog-coin', 'MOG', 'Mog Coin', 'ETH Memes', 'Ethereum', 0.00000245, 8.92, 22.4, 112000000, 955000000, 0.088, 0.0218, 1.72],
  ['cat-in-a-dogs-world', 'MEW', 'MEW', 'Solana Memes', 'Solana', 0.00745, 7.18, 17.6, 148000000, 662000000, 0.118, 0.0195, 1.64],
  ['book-of-meme', 'BOME', 'BOOK OF MEME', 'Solana Memes', 'Solana', 0.00792, 6.34, 15.2, 235000000, 546000000, 0.145, 0.0182, 1.58],
  ['neiro-3', 'NEIRO', 'Neiro', 'ETH Memes', 'Ethereum', 0.00128, 11.4, 24.8, 395000000, 538000000, 0.195, 0.0242, 1.79],
  ['ethereum-name-service', 'ENS', 'ENS', 'DeFi & AI', 'Ethereum', 35.8, 4.12, 11.2, 188000000, 1210000000, 0.086, 0.0148, 1.47],
  ['dydx-chain', 'DYDX', 'dYdX', 'DeFi & AI', 'dYdX Chain', 1.62, 3.18, 8.4, 112000000, 1140000000, 0.072, 0.0124, 1.38],
  ['curve-dao-token', 'CRV', 'Curve DAO', 'DeFi & AI', 'Ethereum', 0.892, 5.74, 15.1, 295000000, 1110000000, 0.112, 0.0171, 1.57],
  ['havven', 'SNX', 'Synthetix', 'DeFi & AI', 'Optimism', 2.24, 2.65, 6.9, 68000000, 738000000, 0.062, 0.0119, 1.34],
  ['compound-governance-token', 'COMP', 'Compound', 'DeFi & AI', 'Ethereum', 84.5, 2.34, 6.1, 88000000, 748000000, 0.054, 0.0112, 1.31],
  ['1inch', '1INCH', '1inch', 'DeFi & AI', 'Ethereum', 0.432, 1.98, 5.2, 62000000, 595000000, 0.048, 0.0105, 1.28],
  ['pancakeswap-token', 'CAKE', 'PancakeSwap', 'DeFi & AI', 'BNB Chain', 2.74, 3.12, 7.8, 115000000, 795000000, 0.052, 0.0126, 1.37],
  ['kava', 'KAVA', 'Kava', 'Alt L1', 'Kava', 0.564, 1.72, 4.5, 42000000, 610000000, 0.041, 0.0101, 1.24],
  ['oasis-network', 'ROSE', 'Oasis', 'Alt L1', 'Oasis', 0.094, 3.05, 7.6, 54000000, 665000000, 0.048, 0.0122, 1.35],
  ['mina-protocol', 'MINA', 'Mina Protocol', 'Layer 2', 'Mina', 0.642, 2.48, 6.4, 58000000, 765000000, 0.052, 0.0114, 1.32],
  ['chiliz', 'CHZ', 'Chiliz', 'Alt L1', 'Chiliz', 0.096, 1.85, 4.9, 98000000, 885000000, 0.044, 0.0108, 1.29],
  ['enjincoin', 'ENJ', 'Enjin Coin', 'Alt L1', 'Enjin', 0.248, 1.62, 4.1, 46000000, 442000000, 0.039, 0.0098, 1.23],
  ['zilliqa', 'ZIL', 'Zilliqa', 'Alt L1', 'Zilliqa', 0.0234, 1.48, 3.9, 38000000, 448000000, 0.035, 0.0095, 1.21],
  ['basic-attention-token', 'BAT', 'Basic Attention', 'DeFi & AI', 'Ethereum', 0.268, 1.32, 3.4, 34000000, 401000000, 0.028, 0.0091, 1.18],
  ['zcash', 'ZEC', 'Zcash', 'Majors', 'Zcash', 56.4, 2.94, 7.8, 118000000, 918000000, 0.045, 0.0121, 1.34],
  ['dash', 'DASH', 'Dash', 'Majors', 'Dash', 39.2, 1.75, 4.6, 68000000, 472000000, 0.038, 0.0102, 1.25],
  ['conflux-token', 'CFX', 'Conflux', 'Alt L1', 'Conflux', 0.178, 3.42, 8.8, 72000000, 845000000, 0.068, 0.0134, 1.42],
  ['nervos-network', 'CKB', 'Nervos Network', 'Alt L1', 'Nervos', 0.0138, 2.86, 7.4, 64000000, 625000000, 0.059, 0.0124, 1.38],
  ['gmx', 'GMX', 'GMX', 'DeFi & AI', 'Arbitrum', 31.8, 3.65, 9.2, 44000000, 315000000, 0.074, 0.0131, 1.41],
  ['blur', 'BLUR', 'Blur', 'DeFi & AI', 'Ethereum', 0.284, 3.12, 8.1, 78000000, 588000000, 0.082, 0.0128, 1.39],
  ['rocket-pool', 'RPL', 'Rocket Pool', 'DeFi & AI', 'Ethereum', 13.4, 2.08, 5.4, 24000000, 278000000, 0.036, 0.0105, 1.26],
  ['merit-circle', 'BEAM', 'Beam', 'Alt L1', 'Ethereum', 0.0294, 5.48, 13.6, 72000000, 1450000000, 0.052, 0.0161, 1.51],
  ['raydium', 'RAY', 'Raydium', 'DeFi & AI', 'Solana', 5.42, 7.84, 19.2, 245000000, 1570000000, 0.088, 0.0194, 1.63],
  ['hyperliquid', 'HYPE', 'Hyperliquid', 'DeFi & AI', 'Hyperliquid', 26.8, 9.65, 24.5, 480000000, 8950000000, 0.078, 0.0225, 1.68],
];

export function buildExtendedTop100Assets(): MarketAsset[] {
  return COMPACT_TOP_100.map(
    ([id, symbol, name, category, chain, price, change24h, change7d, volume24h, marketCap, oiRatio, funding8h, lsRatio], idx) => {
      const openInterest = Math.round(marketCap * oiRatio);
      const liq24hTotal = Math.round(openInterest * (0.018 + Math.abs(change24h) * 0.002));
      const isUp = change24h >= 0;
      const liq24hShort = Math.round(liq24hTotal * (isUp ? 0.64 : 0.34));
      const liq24hLong = liq24hTotal - liq24hShort;

      // 7-point deterministic sparkline ending at current price
      const startP = price / (1 + change7d / 100);
      const sparkline = [0, 1, 2, 3, 4, 5, 6].map((step) => {
        if (step === 6) return price;
        const frac = step / 6;
        const wave = Math.sin(step * 1.4 + idx) * 0.018;
        return Number((startP + (price - startP) * frac + price * wave).toPrecision(6));
      });

      const longPctBase = (lsRatio / (1 + lsRatio)) * 100;
      const exchanges: ExchangeFunding[] = [
        { exchange: 'Binance', rate8h: Number((funding8h * 0.96).toFixed(4)), openInterestUsd: Math.round(openInterest * 0.36), longRatio: Number(longPctBase.toFixed(1)) },
        { exchange: 'Bybit', rate8h: Number((funding8h * 1.07).toFixed(4)), openInterestUsd: Math.round(openInterest * 0.25), longRatio: Number((longPctBase + 1.2).toFixed(1)) },
        { exchange: 'OKX', rate8h: Number((funding8h * 0.92).toFixed(4)), openInterestUsd: Math.round(openInterest * 0.18), longRatio: Number((longPctBase - 1.0).toFixed(1)) },
        { exchange: 'Bitget', rate8h: Number((funding8h * 1.03).toFixed(4)), openInterestUsd: Math.round(openInterest * 0.13), longRatio: Number((longPctBase + 0.5).toFixed(1)) },
        { exchange: 'Hyperliquid', rate8h: Number((funding8h * 1.14).toFixed(4)), openInterestUsd: Math.round(openInterest * 0.08), longRatio: Number((longPctBase + 2.1).toFixed(1)) },
      ];

      return {
        id,
        symbol,
        name,
        category,
        chain,
        price,
        change1h: Number((change24h * 0.14).toFixed(2)),
        change24h,
        change7d,
        volume24h,
        marketCap,
        fdv: Math.round(marketCap * 1.22),
        openInterest,
        oiChange24h: Number((change24h * 1.35).toFixed(2)),
        fundingRate8h: funding8h,
        longShortRatio: lsRatio,
        liq24hTotal,
        liq24hLong,
        liq24hShort,
        sparkline,
        exchanges,
        thesis: `${name} (${symbol}) perpetual contracts across Binance, Bybit, OKX, Bitget, and Hyperliquid carry ${(
          oiRatio * 100
        ).toFixed(
          1
        )}% Open Interest relative to circulating Market Cap. Monitor liquidation clusters at ±2%–5% around mark price and 8-hour funding divergences for squeeze setups.`,
        thesisTr: `${name} (${symbol}) vadeli işlem kontratları dolaşımdaki piyasa değerinin %${(
          oiRatio * 100
        ).toFixed(
          1
        )}'i oranında Açık Pozisyon (OI) taşır. Spot fiyatın ±%2–%5 çevresindeki likidasyon kümeleri ve 8 saatlik fonlama sapmaları kısa vadeli yön kırılımlarını belirler.`,
      };
    }
  );
}
