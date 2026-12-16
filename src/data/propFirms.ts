export interface PropFirmEntry {
  slug: string;
  whatIsSlug: string;
  name: string;
  tagline: string;
  discountBadge: string;
  promoCode: string;
  affiliateUrl: string;
  drawdownType: string;
  dailyLoss: string;
  profitSplit: string;
  payoutSpeed: string;
  startingFee: string;
  startingUsd: number;
  discountPct: number;
  memeSupport: string;
  whatIsSummary: string;
  keyRules: string[];
  faqs: { q: string; a: string }[];
}

export const MEMETRACK_PROP_FIRMS: PropFirmEntry[] = [
  {
    slug: 'bungee-exchange',
    whatIsSlug: 'what-is-bungee-exchange',
    name: 'Bungee Exchange',
    tagline: 'Crypto Perps Prop · Static Drawdown · On-Demand USDC',
    discountBadge: '10% OFF',
    promoCode: 'CHILL',
    affiliateUrl: 'https://www.bungee.exchange/dashboard/evaluations?ref=CHILL',
    drawdownType: 'Static Drawdown',
    dailyLoss: 'Standard Daily Cap',
    profitSplit: '80% USDC',
    payoutSpeed: 'On-Demand USDC',
    startingFee: '$40.50 ($10K w/ CHILL)',
    startingUsd: 45,
    discountPct: 10,
    memeSupport: 'BTC, ETH, SOL, PEPE, WIF, DOGE & high-beta crypto perps',
    whatIsSummary:
      'Bungee Exchange is a crypto-native proprietary trading platform offering static-drawdown perpetual futures evaluations with on-demand USDC payouts and no restrictive consistency caps.',
    keyRules: [
      'Static drawdown structure prevents unrealized intraday wick liquidations.',
      'No hidden consistency score cap blocking high-momentum meme breakout days.',
      'On-demand USDC payouts directly to self-custody wallets.',
      '10% evaluation discount automatically applied with code CHILL.',
    ],
    faqs: [
      {
        q: 'What is the Bungee Exchange discount code?',
        a: 'Use code CHILL at checkout (or via the MemeTrack partner link) to get 10% off Bungee Exchange evaluations, bringing a $10K evaluation to $40.50.',
      },
      {
        q: 'Does Bungee Exchange allow memecoin perpetuals and news trading?',
        a: 'Yes, Bungee Exchange supports major crypto and memecoin perpetual pairs with news trading permitted and zero consistency caps.',
      },
    ],
  },
  {
    slug: 'vest-markets',
    whatIsSlug: 'what-is-vest-markets',
    name: 'Vest Markets',
    tagline: 'Instant Funded · 0% Daily Loss Limit · Up to 95% Split',
    discountBadge: '10% OFF',
    promoCode: 'TRADERMAP',
    affiliateUrl: 'https://next.vestmarkets.com/r/tradermap',
    drawdownType: '6% Static Drawdown',
    dailyLoss: '0% Daily Loss Limit (Instant)',
    profitSplit: 'Up to 95%',
    payoutSpeed: 'Instant USDC',
    startingFee: 'From $49 (-10% w/ TRADERMAP)',
    startingUsd: 49,
    discountPct: 10,
    memeSupport: '24/7 crypto perpetuals + stocks, gold & FX',
    whatIsSummary:
      'Vest Markets is a decentralized-liquidity prop trading desk offering 1-Step, 2-Step, and Instant Funded accounts with up to 95% profit splits and 0% daily loss limits on Instant tracks.',
    keyRules: [
      'Instant Funded option skips evaluation phases with 0% daily loss limit.',
      '6% static max drawdown keeps stop-outs anchored to starting balance.',
      'Up to 95% profit split with instant USDC settlement.',
      '10% off across 1-Step, 2-Step, and Instant accounts via code TRADERMAP.',
    ],
    faqs: [
      {
        q: 'What is Vest Markets and how does Instant Funding work?',
        a: 'Vest Markets provides funded crypto perpetual accounts where traders can start immediately on an Instant Funded track with 6% static drawdown, 0% daily loss limit, and up to 95% profit split.',
      },
      {
        q: 'What is the verified Vest Markets promo code?',
        a: 'Use promo code TRADERMAP at Vest Markets to save 10% on 1-Step, 2-Step, and Instant Funded accounts.',
      },
    ],
  },
  {
    slug: 'breakout-prop',
    whatIsSlug: 'what-is-breakout-prop',
    name: 'Breakout Prop',
    tagline: 'Kraken-Backed Crypto Prop · 24/7 USDC Payouts',
    discountBadge: '5% OFF',
    promoCode: 'CHILL',
    affiliateUrl: 'https://www.breakoutprop.com/join/chille/',
    drawdownType: '6% Static (Classic)',
    dailyLoss: '3% Daily',
    profitSplit: '80%–90%',
    payoutSpeed: '24/7 USDC ($50 min)',
    startingFee: 'From ~$20 ($5K w/ CHILL)',
    startingUsd: 20,
    discountPct: 5,
    memeSupport: '50+ Kraken-backed crypto & memecoin perpetuals',
    whatIsSummary:
      'Breakout Prop is a Kraken-acquired crypto proprietary trading firm offering low-entry evaluations from ~$20, 6% static drawdown on Classic accounts, 0% consistency rules, and 24/7 USDC withdrawals.',
    keyRules: [
      'Backed by Kraken exchange liquidity with institutional execution.',
      '0% consistency rule — pass or withdraw on single trend days.',
      '24/7 on-demand USDC payouts starting at just $50 minimum.',
      '5% discount on evaluations using code CHILL.',
    ],
    faqs: [
      {
        q: 'What is Breakout Prop?',
        a: 'Breakout Prop is a Kraken-backed crypto prop firm offering 1-Step and 2-Step evaluations with static drawdown, 0% consistency restrictions, and 24/7 USDC payouts.',
      },
      {
        q: 'What is the Breakout Prop discount code?',
        a: 'Enter code CHILL at checkout to receive 5% off Breakout Prop evaluations.',
      },
    ],
  },
  {
    slug: 'ftmo',
    whatIsSlug: 'what-is-ftmo',
    name: 'FTMO',
    tagline: 'Global Leader Since 2015 · CFDs & CME Futures',
    discountBadge: '20% OFF',
    promoCode: 'TRADERMAP',
    affiliateUrl: 'https://join.ftmo.com/TRADERMAP',
    drawdownType: '10% Static Max Loss',
    dailyLoss: '5% Daily',
    profitSplit: '80%–90%',
    payoutSpeed: '14-Day / On-Demand',
    startingFee: '20% Off via Partner Link',
    startingUsd: 111,
    discountPct: 20,
    memeSupport: 'Crypto CFDs (BTC, ETH, SOL, DOGE) + FX, Gold, Indices & CME Futures',
    whatIsSummary:
      'Founded in 2015, FTMO is the longest-operating multi-asset proprietary trading firm globally, offering 10% static overall drawdown on 2-Step CFD challenges and regulated CME/CBOT FTMO Futures.',
    keyRules: [
      '10+ year payout track record with 4.8/5 Trustpilot rating (23,400+ reviews).',
      'True 10% static max loss and 5% daily loss on 2-Step evaluations.',
      'Scaling plan increases capital +25% every 4 months up to $2,000,000.',
      '20% partner discount available via MemeTrack’s FTMO link / code TRADERMAP.',
    ],
    faqs: [
      {
        q: 'What is FTMO?',
        a: 'FTMO is an established proprietary trading firm operating since 2015 across Forex, Gold, Indices, Crypto CFDs, and CME Futures with up to 90% profit splits.',
      },
      {
        q: 'How do I get 20% off FTMO?',
        a: 'Register through the MemeTrack FTMO partner link (code TRADERMAP) to unlock the 20% partner discount.',
      },
    ],
  },
];
