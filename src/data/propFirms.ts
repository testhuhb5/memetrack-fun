export interface PropFirmEntry {
  slug: string;
  whatIsSlug: string;
  name: string;
  logoUrl: string;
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
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export const MEMETRACK_PROP_FIRMS: PropFirmEntry[] = [
  {
    slug: 'bungee-exchange',
    whatIsSlug: 'what-is-bungee-exchange',
    name: 'Bungee Exchange',
    logoUrl: '/logos/bungee-exchange.png',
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
    sections: [
      {
        heading: '1. Why Static Drawdown Matters for Liquidation Heatmap Traders',
        body: 'Memecoin and perpetual futures markets regularly print 2%–5% stop-hunt wicks around high-density 25x–50x liquidation bands. Traditional trailing-drawdown prop firms raise your account termination floor on every unrealized floating peak, causing traders to fail even when their directional thesis plays out minutes later. Bungee Exchange anchors max loss cleanly with a static floor, giving liquidation-sweep strategies full breathing room.',
      },
      {
        heading: '2. Zero Consistency Caps & On-Demand USDC Settlement',
        body: 'High-beta assets like PEPE, WIF, and SOL deliver 70% of monthly returns during concentrated volatility expansions. Firms that enforce a 20% or 30% single-day consistency rule penalize traders who catch a genuine short squeeze. Bungee Exchange removes consistency caps and settles 80% profit splits on-demand in USDC.',
      },
      {
        heading: '3. Cost Math & How to Apply Code CHILL (10% Off)',
        body: 'A $10,000 Bungee Exchange evaluation drops to $40.50 when you register via the MemeTrack partner link or apply promo code CHILL at checkout. Combined with MemeTrack’s free 2D Liquidation Heatmap, traders can size entries strictly around untouched liquidity magnets without risking personal spot capital.',
      },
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
      {
        q: 'How fast are Bungee Exchange USDC payouts?',
        a: 'Funded traders can request on-demand USDC payouts directly to their wallet without waiting for bi-weekly payout windows.',
      },
    ],
  },
  {
    slug: 'vest-markets',
    whatIsSlug: 'what-is-vest-markets',
    name: 'Vest Markets',
    logoUrl: '/logos/vest-markets.png',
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
    sections: [
      {
        heading: '1. Instant Funding Without Evaluation Delay',
        body: 'Most prop firms require passing 1-Step or 2-Step challenges before earning a single dollar. Vest Markets offers an Instant Funded track alongside 1-Step and 2-Step challenges, letting experienced perpetuals traders deploy capital immediately on 24/7 crypto, gold, equities, and FX markets.',
      },
      {
        heading: '2. 0% Daily Loss Limit & 6% Static Drawdown Advantage',
        body: 'On the Instant Funded track, Vest Markets enforces a 0% daily loss limit paired with a 6% static overall drawdown. That means a volatile overnight funding-rate reset or weekend memecoin spike will not breach an arbitrary intraday daily cap as long as your total equity stays above the 6% static floor.',
      },
      {
        heading: '3. Up to 95% Split & 10% Off Code TRADERMAP',
        body: 'With profit splits reaching up to 95% and instant USDC payouts, Vest Markets delivers one of the highest net-EV retention rates in crypto prop trading. Applying promo code TRADERMAP cuts 10% off your upfront fee across all account tiers.',
      },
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
      {
        q: 'Can I trade 24/7 crypto perpetuals on Vest Markets?',
        a: 'Yes, Vest Markets supports 24/7 crypto perpetuals alongside multi-asset markets with instant USDC settlement.',
      },
    ],
  },
  {
    slug: 'breakout-prop',
    whatIsSlug: 'what-is-breakout-prop',
    name: 'Breakout Prop',
    logoUrl: '/logos/breakout-prop.png',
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
    sections: [
      {
        heading: '1. Institutional Kraken-Backed Order Book Liquidity',
        body: 'Thin order books and artificial slippage are the #1 hidden cost in crypto prop trading. Backed by Kraken’s acquisition and liquidity infrastructure, Breakout Prop delivers tight spreads across 50+ crypto and memecoin perpetual contracts—critical when scaling into 50x liquidation sweeps.',
      },
      {
        heading: '2. $20 Entry Ticket & 24/7 USDC Withdrawals ($50 Min)',
        body: 'Breakout Prop lowers the barrier to entry with $5,000 accounts starting around $20 (even less with 5% off code CHILL) and allows funded traders to withdraw profits 24/7 in USDC starting from a $50 minimum threshold.',
      },
      {
        heading: '3. Classic vs Turbo vs Pro Drawdown Math',
        body: 'Breakout’s Classic track gives traders a 6% static drawdown and 3% daily loss limit with a 0% consistency rule—meaning a single high-conviction BTC, SOL, or PEPE breakout trade can pass the evaluation cleanly.',
      },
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
      {
        q: 'What is the minimum payout on Breakout Prop?',
        a: 'Breakout Prop supports 24/7 on-demand USDC payouts with a $50 minimum withdrawal threshold.',
      },
    ],
  },
  {
    slug: 'ftmo',
    whatIsSlug: 'what-is-ftmo',
    name: 'FTMO',
    logoUrl: '/logos/ftmo.png',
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
    sections: [
      {
        heading: '1. Why FTMO Remains the 10-Year Solvency Benchmark',
        body: 'Operating continuously since 2015 with 23,400+ Trustpilot reviews (4.8/5), FTMO is the institutional gold standard for multi-asset prop traders. Passing Phase 1 (10% target) and Phase 2 (5% target) refunds 100% of your initial evaluation fee with your first funded payout.',
      },
      {
        heading: '2. 10% Static Max Loss & $2M Scaling Plan',
        body: 'FTMO’s 2-Step CFD accounts provide a generous 10% static overall drawdown and 5% daily loss limit with zero consistency score caps. Consistently profitable traders qualify for +25% capital scaling every four months up to $2,000,000 and a 90% profit split.',
      },
      {
        heading: '3. Unlocking 20% Off FTMO via Code TRADERMAP',
        body: 'Registering through MemeTrack’s official FTMO partner link (code TRADERMAP) applies a 20% partner discount across eligible evaluations, significantly improving first-attempt fee-to-payout ROI.',
      },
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
      {
        q: 'Does FTMO refund the evaluation fee?',
        a: 'Yes, FTMO refunds 100% of your initial challenge fee along with your first profit split upon passing both evaluation stages.',
      },
    ],
  },
];
