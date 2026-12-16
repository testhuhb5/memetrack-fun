import { AssetCategory, Language } from '../types/market';

export const SUPPORTED_LANGUAGES: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'es', label: 'ES', native: 'Español' },
  { code: 'de', label: 'DE', native: 'Deutsch' },
  { code: 'zh', label: 'ZH', native: '中文' },
  { code: 'ja', label: 'JA', native: '日本語' },
];

export interface UiTranslations {
  nav: {
    terminalGroup: string;
    derivativesGroup: string;
    suiteGroup: string;
    overview: string;
    liqHeatmap: string;
    treemap: string;
    fundingMatrix: string;
    openInterest: string;
    dexScreener: string;
    calculators: string;
    academy: string;
    glossary: string;
    watchlist: string;
    workspace: string;
    searchPlaceholder: string;
    liqMapCta: string;
    refreshAria: string;
    themeAria: string;
    langLabel: string;
    closeSidebar: string;
    openSidebar: string;
    typeLiqMap: string;
    typeToken: string;
    typeTool: string;
    typeGuide: string;
  };
  hero: {
    kickerSuffix: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    activeFocus: string;
    inspectPrefix: string;
    kpiLiq24h: string;
    kpiLongPct: string;
    kpiOi: string;
    kpiMcapPct: string;
    kpiFunding: string;
    kpiApr: string;
    kpiSentiment: string;
  };
  canvas: {
    allExchanges: string;
    thermalClassic: string;
    thermalCyan: string;
    perpSuffix: string;
    spotLabel: string;
    liveKlines: string;
    modeledFeed: string;
    shortMagnet: string;
    longMagnet: string;
    rendering: string;
    priceLevel: string;
    shortLiqPool: string;
    longLiqPool: string;
    selectCoinAria: string;
    exchangeScopeAria: string;
  };
  orderbook: {
    depthTitle: string;
    loading: string;
    snapshotVenue: string;
    priceLevel: string;
    restingSize: string;
    spread: string;
    bids: string;
    asks: string;
  };
  treemap: {
    hoverPrompt: string;
    marketsIndexed: string;
    price: string;
    change24h: string;
    oi: string;
    funding: string;
    liq24h: string;
    volLabel: string;
    mcapLabel: string;
    oiLabel: string;
    changeLabel: string;
    oiDeltaLabel: string;
  };
  home: {
    bentoTreemap: string;
    bentoExchanges: string;
    bentoLiquidations: string;
    shareSuffix: string;
    longLabel: string;
    shortLabel: string;
    avgLabel: string;
    openInterestLabel: string;
    funding8hLabel: string;
    lsRatioLabel: string;
    openCoinLiqHeatmap: string;
    fullTokenMetrics: string;
    visualCard1Kicker: string;
    visualCard1Title: string;
    visualCard1Desc: string;
    visualCard2Kicker: string;
    visualCard2Title: string;
    visualCard2Desc: string;
    visualCard3Kicker: string;
    visualCard3Title: string;
    visualCard3Desc: string;
    matrixTitle: string;
    filterPlaceholder: string;
    allLabel: string;
    memecoinsLabel: string;
    watchlistLabel: string;
    topPrefix: string;
    colContract: string;
    colPrice: string;
    col24h: string;
    colMcap: string;
    colVol: string;
    colOi: string;
    colFunding: string;
    colLs: string;
    colLiq: string;
    col7d: string;
    toolsSectionTitle: string;
    all8Tools: string;
    playbooksTitle: string;
    academyCta: string;
    directoryTitle: string;
    indexedContractsSuffix: string;
  };
  derivatives: {
    liqGlobalTitle: string;
    liqCoinTitleSuffix: string;
    fundingTitle: string;
    oiTitle: string;
    liqGlobalDesc: string;
    liqCoinDescTemplate: string; // expects {sym} {price} {oi} {liq}
    fundingDesc: string;
    oiDesc: string;
    tabLiq: string;
    tabFunding: string;
    tabOi: string;
    liq24hLabel: string;
    openFullAnalysis: string;
    cumMapTitle: string;
    cumMapDesc: string;
    longLiqLegend: string;
    shortLiqLegend: string;
    markLabel: string;
    hoverBandPrompt: string;
    triggerLabel: string;
    tierLabel: string;
    poolLabel: string;
    longFlush: string;
    shortSqueeze: string;
    leaderboardTitle: string;
    searchCoinPlaceholder: string;
    colClickContract: string;
    colTotalLiq: string;
    colLongLiq: string;
    colShortLiq: string;
    colLiqOi: string;
    colPage: string;
    heatmapLink: string;
    pillarTitle: string;
    pillarBody: string;
    tierTableTitle: string;
    colLeverage: string;
    colDistance: string;
    colRole: string;
    role100x: string;
    role50x: string;
    role25x: string;
    role10x: string;
    spotMargin: string;
    faqTitleGlobal: string;
    faqTitleCoinSuffix: string;
    coinGridTitle: string;
    colTicker: string;
    colCarryApr: string;
    colVenueSpread: string;
    colAsset: string;
    colTotalOi: string;
    colOiDelta: string;
    colOiMcap: string;
    colLsRatio: string;
    colBias: string;
  };
  tokenDetail: {
    marketsCrumb: string;
    titleSuffix: string;
    telemetryTag: string;
    watchlisted: string;
    addWatchlist: string;
    fullLiqMap: string;
    auditDex: string;
    statMcapFdv: string;
    statOi: string;
    statFunding: string;
    statLiq: string;
    vol24h: string;
    lsRatio: string;
    perf7d: string;
    marketStructureTitle: string;
    colExchange: string;
    colOi: string;
    colFunding: string;
    colApr: string;
    colLongPct: string;
    quickLiqTitle: string;
    longBtn: string;
    shortBtn: string;
    leverageLabel: string;
    isolatedLiqPrice: string;
    targetMcapTitle: string;
    projectedPrice: string;
    openMcapSim: string;
    faqTitleSuffix: string;
    aboutSectionTitle: string;
    aboutCoreOverview: string;
    aboutDerivativesMicro: string;
    aboutLiquidityMetrics: string;
  };
  heatmapPage: {
    title: string;
    subtitle: string;
    allCat: string;
    tileSizeLabel: string;
    colorMetricLabel: string;
    sizeMcap: string;
    sizeVol: string;
    sizeOi: string;
    colorChange: string;
    colorFunding: string;
    colorOiDelta: string;
    colorLiq: string;
    topMomentumTitle: string;
    extremeFundingTitle: string;
  };
  screener: {
    title: string;
    subtitle: string;
    placeholder: string;
    searchBtn: string;
    allChains: string;
    liveFeed: string;
    cachedSnapshot: string;
    noResults: string;
    colPair: string;
    colPrice: string;
    col1h: string;
    col24h: string;
    colVol: string;
    colLiquidity: string;
    colFdv: string;
    colBuysSells: string;
    colActions: string;
    auditAction: string;
  };
  tools: {
    kicker: string;
    title: string;
    subtitle: string;
    quantSuite: string;
    activeLabel: string;
    allCat: string;
    toolsCrumb: string;
    sideLong: string;
    sideShort: string;
    modeIsolated: string;
    modeCross: string;
    leverageLabel: string;
    entryPriceUsd: string;
    contractQty: string;
    crossMarginUsd: string;
    mmrPct: string;
    estLiqPrice: string;
    distFromEntry: string;
    posNotional: string;
    initMarginReq: string;
    maintMargin: string;
    marginMode: string;
    equityUsd: string;
    riskPerTrade: string;
    stopLossUsd: string;
    takeProfitUsd: string;
    optimalPosSize: string;
    tokenQty: string;
    maxRiskAtSl: string;
    slDistance: string;
    projProfitTp: string;
    rrRatio: string;
    exitPriceUsd: string;
    initMarginUsd: string;
    leverageX: string;
    feePerSide: string;
    netRealizedPnl: string;
    grossPnl: string;
    totalFees: string;
    breakEvenExit: string;
    tokenToSim: string;
    targetMcapBench: string;
    simPosSize: string;
    priceAtTarget: string;
    currentMcap: string;
    targetMcap: string;
    worthLabel: string;
    buyTranches: string;
    addOrder: string;
    orderPricePrefix: string;
    amountUsd: string;
    currentMktPrice: string;
    blendedAvgEntry: string;
    totalInvested: string;
    totalTokensAcc: string;
    unrealizedPnl: string;
    rallyToBreakEven: string;
    fundingRate8h: string;
    holdingDays: string;
    roundTripFees: string;
    annualCarryYield: string;
    per8hSettlement: string;
    dailyCashflow: string;
    daySuffix: string;
    grossPeriod: string;
    netAfterFees: string;
    feePayback: string;
    daysSuffix: string;
    initDepositUsd: string;
    tokenAChange: string;
    quoteChange: string;
    poolFeeApr: string;
    daysInPool: string;
    ilVsHodl: string;
    pureHodlVal: string;
    lpValBeforeFees: string;
    estFeeYield: string;
    netLpVal: string;
    dexAuditPlaceholder: string;
    runDexAudit: string;
    auditingMsg: string;
    auditedPool: string;
    liquidityLabel: string;
    liqFdvRatio: string;
    healthyPool: string;
    thinPool: string;
    volLiqOrderBalance: string;
    buysLabel: string;
    sellsLabel: string;
  };
  academy: {
    backToAcademy: string;
    faqTitle: string;
    glossaryTitle: string;
    glossarySubtitle: string;
    glossaryPlaceholder: string;
    glossaryAll: string;
    exampleLabel: string;
    hubKicker: string;
    hubTitle: string;
    hubSubtitle: string;
    openGlossaryBtn: string;
    playbooksSuffix: string;
    glossaryEntriesSuffix: string;
    readGuideCta: string;
  };
  footer: {
    tagline: string;
    colMarkets: string;
    colTools: string;
    colTokens: string;
    colAcademy: string;
    copyright: string;
    disclaimer: string;
  };
  categories: Record<AssetCategory, string>;
  seo: {
    homeTitle: string;
    homeDesc: string;
    heatmapTitle: string;
    heatmapDesc: string;
    liqGlobalTitle: string;
    liqGlobalDesc: string;
    liqCoinTitle: string;
    liqCoinDesc: string;
    fundingTitle: string;
    fundingDesc: string;
    oiTitle: string;
    oiDesc: string;
    screenerTitle: string;
    screenerDesc: string;
    toolsTitle: string;
    toolsDesc: string;
    tokenTitle: string;
    tokenDesc: string;
    glossaryTitle: string;
    glossaryDesc: string;
    academyTitle: string;
    academyDesc: string;
  };
}

export const TRANSLATIONS: Record<Language, UiTranslations> = {
  en: {
    nav: {
      terminalGroup: 'Terminal',
      derivativesGroup: 'Derivatives & DEX',
      suiteGroup: 'Suite & Research',
      overview: 'Market Overview',
      liqHeatmap: 'Liquidation Heatmap',
      treemap: 'Liquidity Treemap',
      fundingMatrix: 'Funding Matrix',
      openInterest: 'Open Interest',
      dexScreener: 'DEX Screener',
      calculators: 'Trading Calculators',
      academy: 'Research Academy',
      glossary: 'Derivatives Glossary',
      watchlist: 'Watchlist',
      workspace: 'Workspace',
      searchPlaceholder: 'Search 100+ coins, tools...',
      liqMapCta: 'Liquidation Map',
      refreshAria: 'Refresh live data',
      themeAria: 'Toggle color theme',
      langLabel: 'Language',
      closeSidebar: 'Close sidebar',
      openSidebar: 'Open navigation sidebar',
      typeLiqMap: 'Liq Map',
      typeToken: 'Token',
      typeTool: 'Tool',
      typeGuide: 'Guide',
    },
    hero: {
      kickerSuffix: 'Perpetuals · 2D Liquidation Maps · Multi-Venue Carry',
      title: 'Institutional Liquidation Heatmaps & Perpetual Liquidity Terminal',
      subtitle:
        'Map 10x–100x forced liquidation pockets, stream live perpetual orderbook walls, and track funding carry across Binance, Bybit, OKX, Bitget & Hyperliquid.',
      ctaPrimary: 'Launch Full Liquidation Heatmap',
      ctaSecondary: '8 Risk Calculators',
      activeFocus: 'Active Terminal Focus',
      inspectPrefix: 'Inspect',
      kpiLiq24h: '24h Forced Liquidations',
      kpiLongPct: 'Long',
      kpiOi: 'Aggregate Open Interest',
      kpiMcapPct: 'MCap',
      kpiFunding: 'OI-Weighted 8h Funding',
      kpiApr: 'APR',
      kpiSentiment: 'Crypto Sentiment Index',
    },
    canvas: {
      allExchanges: 'All Exchanges',
      thermalClassic: 'Thermal: Classic',
      thermalCyan: 'Thermal: Cyan',
      perpSuffix: 'USDT Perp',
      spotLabel: 'Spot',
      liveKlines: 'Binance Live Klines',
      modeledFeed: 'Modeled OHLC Feed',
      shortMagnet: 'Short Magnet',
      longMagnet: 'Long Magnet',
      rendering: 'Rendering liquidation heatmap matrix...',
      priceLevel: 'Price Level',
      shortLiqPool: 'Short Liq Pool',
      longLiqPool: 'Long Liq Pool',
      selectCoinAria: 'Select any Top 100 coin for liquidation heatmap',
      exchangeScopeAria: 'Exchange scope',
    },
    orderbook: {
      depthTitle: 'Orderbook Depth',
      loading: 'Loading...',
      snapshotVenue: 'Depth Snapshot',
      priceLevel: 'Price Level',
      restingSize: 'Resting Size',
      spread: 'Spread',
      bids: 'Bids',
      asks: 'Asks',
    },
    treemap: {
      hoverPrompt: 'Hover any tile to inspect derivatives telemetry, or click a ticker to open its dedicated analytics page.',
      marketsIndexed: 'markets indexed',
      price: 'Price',
      change24h: '24h',
      oi: 'OI',
      funding: 'Funding',
      liq24h: '24h Liq',
      volLabel: 'Vol',
      mcapLabel: 'MCap',
      oiLabel: 'OI',
      changeLabel: '24h%',
      oiDeltaLabel: 'OI Δ',
    },
    home: {
      bentoTreemap: 'Market Treemap',
      bentoExchanges: 'Exchange OI Share',
      bentoLiquidations: '24h Liq Hotspots',
      shareSuffix: 'share',
      longLabel: 'Long',
      shortLabel: 'Short',
      avgLabel: 'Avg',
      openInterestLabel: 'Open Interest',
      funding8hLabel: '8h Funding',
      lsRatioLabel: 'Long / Short Ratio',
      openCoinLiqHeatmap: 'Liquidation Heatmap →',
      fullTokenMetrics: 'Full Token Metrics',
      visualCard1Kicker: 'Liquidation Engine',
      visualCard1Title: '2D Liquidation Heatmap Engine',
      visualCard1Desc: 'Pinpoint cumulative leveraged liquidation clusters across 100+ coins.',
      visualCard2Kicker: 'Carry & Funding',
      visualCard2Title: 'Multi-Exchange Funding Arbitrage',
      visualCard2Desc: 'Compare 8-hour funding spreads and annualized APR across 5 perpetual venues.',
      visualCard3Kicker: 'DEX & On-Chain',
      visualCard3Title: 'On-Chain DEX Liquidity Auditor',
      visualCard3Desc: 'Audit live Raydium, Uniswap & Aerodrome pools for thin liquidity traps.',
      matrixTitle: 'Crypto & Memecoin Derivatives Matrix',
      filterPlaceholder: 'Filter 100+ coins...',
      allLabel: 'All',
      memecoinsLabel: 'Memecoins',
      watchlistLabel: 'Watchlist',
      topPrefix: 'Top',
      colContract: 'Contract',
      colPrice: 'Mark Price',
      col24h: '24h %',
      colMcap: 'Market Cap',
      colVol: '24h Volume',
      colOi: 'Open Interest',
      colFunding: '8h Funding',
      colLs: 'Long / Short',
      colLiq: '24h Liq',
      col7d: '7d',
      toolsSectionTitle: 'Derivatives & Risk Calculators',
      all8Tools: 'All 8 Tools →',
      playbooksTitle: 'Market Playbooks',
      academyCta: 'Academy →',
      directoryTitle: 'Liquidation Heatmap & Derivatives Directory',
      indexedContractsSuffix: 'Indexed Contracts',
    },
    derivatives: {
      liqGlobalTitle: 'Crypto Liquidation Heatmap — Live Top 100 Leverage & Cluster Map',
      liqCoinTitleSuffix: 'Liquidation Heatmap — Live 10x–100x Clusters',
      fundingTitle: 'Top 100 Perpetual Funding Rate & Carry Arbitrage Matrix',
      oiTitle: 'Top 100 Open Interest & Long/Short Positioning Tracker',
      liqGlobalDesc:
        'Real-time OHLC thermal liquidation heatmap tracking 10x–100x leverage pockets across Bitcoin, Ethereum, Solana, Memecoins, and Top 100 perpetuals.',
      liqCoinDescTemplate:
        '{sym}/USDT trading near {price} · {oi} Open Interest · {liq} 24h Liquidations across Binance, Bybit, OKX, Bitget & Hyperliquid.',
      fundingDesc:
        'Compare 8-hour funding rates and annualized carry APR across Binance, Bybit, OKX, Bitget, and Hyperliquid for 100+ contracts.',
      oiDesc:
        'Monitor leveraged open interest expansion, OI/Market Cap stress, and exchange long/short sentiment across 100+ markets.',
      tabLiq: 'Liquidation Heatmap',
      tabFunding: 'Funding Rates',
      tabOi: 'Open Interest',
      liq24hLabel: '24h Liquidations',
      openFullAnalysis: 'Open Full Analysis →',
      cumMapTitle: 'Cumulative Liquidation Map (±12% Leverage Profile)',
      cumMapDesc:
        'Crimson bars left of spot represent Long liquidation pools; emerald bars right of spot represent Short squeeze fuel.',
      longLiqLegend: 'Long Liq',
      shortLiqLegend: 'Short Liq',
      markLabel: 'Mark',
      hoverBandPrompt: 'Hover any liquidation bar above to inspect exact trigger price, leverage tier, and USD density.',
      triggerLabel: 'Trigger',
      tierLabel: 'Tier',
      poolLabel: 'Pool',
      longFlush: 'Long Flush',
      shortSqueeze: 'Short Squeeze',
      leaderboardTitle: 'Coin 24h Liquidations Leaderboard',
      searchCoinPlaceholder: 'Search coin...',
      colClickContract: 'Contract (Click to Load Heatmap)',
      colTotalLiq: '24h Total Liq',
      colLongLiq: 'Long Liquidated',
      colShortLiq: 'Short Liquidated',
      colLiqOi: 'Liq / OI %',
      colPage: 'Page',
      heatmapLink: 'Metrics →',
      pillarTitle: 'What Is a Crypto Liquidation Heatmap & How Does It Predict Liquidity Sweeps?',
      pillarBody:
        'A crypto liquidation heatmap maps the price levels where leveraged futures traders on Binance, Bybit, OKX, Bitget, and Hyperliquid face forced margin closure. Bright yellow and teal horizontal bands highlight concentrated stop-loss and liquidation pools that act as short-term price magnets.',
      tierTableTitle: 'Standard Perpetual Leverage Tier Liquidation Distances',
      colLeverage: 'Leverage',
      colDistance: 'Distance to Liquidation',
      colRole: 'Heatmap Role',
      role100x: 'Intraday scalping wicks & immediate sweeps',
      role50x: 'Primary 24h liquidity magnet bands',
      role25x: 'Swing reversal pools & cascade triggers',
      role10x: 'Multi-week macro range boundaries',
      spotMargin: 'Spot Margin',
      faqTitleGlobal: 'Liquidation Heatmap FAQ',
      faqTitleCoinSuffix: 'Liquidation Heatmap FAQ',
      coinGridTitle: 'Coin-Specific Liquidation Heatmaps',
      colTicker: 'Ticker',
      colCarryApr: 'Carry APR (Max)',
      colVenueSpread: 'Venue Spread',
      colAsset: 'Asset',
      colTotalOi: 'Total Open Interest',
      colOiDelta: 'OI 24h Δ',
      colOiMcap: 'OI / MCap',
      colLsRatio: 'L/S Ratio',
      colBias: 'Long vs Short Bias',
    },
    tokenDetail: {
      marketsCrumb: 'Markets',
      titleSuffix: 'Liquidation Heatmap & Derivatives',
      telemetryTag: 'Perpetual & Spot Telemetry',
      watchlisted: 'Watchlisted',
      addWatchlist: 'Add Watchlist',
      fullLiqMap: 'Full Liquidation Map',
      auditDex: 'Audit DEX Pools',
      statMcapFdv: 'Market Cap / FDV',
      statOi: 'Open Interest',
      statFunding: '8h Avg Funding',
      statLiq: '24h Liquidations',
      vol24h: '24h Volume',
      lsRatio: 'Long / Short Ratio',
      perf7d: '7d Performance',
      marketStructureTitle: 'Market Structure & Venue Breakdown',
      colExchange: 'Exchange',
      colOi: 'Open Interest',
      colFunding: '8h Funding',
      colApr: 'APR',
      colLongPct: 'Long %',
      quickLiqTitle: 'Quick Liquidation Check',
      longBtn: 'Long',
      shortBtn: 'Short',
      leverageLabel: 'Leverage',
      isolatedLiqPrice: 'Isolated Liq Price',
      targetMcapTitle: 'Target Market Cap Simulator',
      projectedPrice: 'Projected Price',
      openMcapSim: 'Open Full Market Cap Simulator',
      faqTitleSuffix: 'Liquidation Heatmap & Derivatives FAQ',
      aboutSectionTitle: 'About',
      aboutCoreOverview: 'Protocol Origin & Ecosystem Role',
      aboutDerivativesMicro: 'Derivatives Microstructure & Leverage Behavior',
      aboutLiquidityMetrics: 'Live Liquidity & Sentiment Profile',
    },
    heatmapPage: {
      title: 'Crypto & Memecoin Liquidity Heatmap',
      subtitle:
        'Visualize real-time capital rotation across Majors, Solana Memes, ETH Memes, and Base ecosystems sized by Market Cap, Volume, or Open Interest.',
      allCat: 'All',
      tileSizeLabel: 'Tile Size:',
      colorMetricLabel: 'Color Metric:',
      sizeMcap: 'Market Cap',
      sizeVol: '24h Volume',
      sizeOi: 'Open Interest',
      colorChange: '24h Change %',
      colorFunding: '8h Funding',
      colorOiDelta: 'OI Change 24h',
      colorLiq: '24h Liquidations',
      topMomentumTitle: 'Top 24h Momentum Leaders',
      extremeFundingTitle: 'Extreme Perpetual Funding Rates (8h)',
    },
    screener: {
      title: 'Live Multi-Chain Memecoin DEX Screener',
      subtitle:
        'Search live on-chain pools via DexScreener across Solana, Ethereum, Base, and BSC. Inspect liquidity depth and wash-volume ratios.',
      placeholder: 'Search symbol or contract...',
      searchBtn: 'Search DEX',
      allChains: 'All Chains',
      liveFeed: 'Live DexScreener Feed',
      cachedSnapshot: 'Cached Snapshot',
      noResults: 'No DEX pools matched "{query}". Try another ticker or contract address.',
      colPair: 'Pair / DEX',
      colPrice: 'Price',
      col1h: '1h %',
      col24h: '24h %',
      colVol: '24h Vol',
      colLiquidity: 'Liquidity',
      colFdv: 'FDV',
      colBuysSells: 'Buys / Sells',
      colActions: 'Actions',
      auditAction: 'Audit',
    },
    tools: {
      kicker: '8 Precision Calculators · Derivatives Risk & On-Chain Audit',
      title: 'Crypto & Derivatives Trading Calculators',
      subtitle:
        'Eight precision calculators built for perpetual futures risk management, funding arbitrage, and on-chain memecoin valuation.',
      quantSuite: 'Quantitative Execution Suite',
      activeLabel: 'Active',
      allCat: 'All',
      toolsCrumb: 'Tools',
      sideLong: 'Long',
      sideShort: 'Short',
      modeIsolated: 'Isolated',
      modeCross: 'Cross',
      leverageLabel: 'Leverage',
      entryPriceUsd: 'Entry Price (USD)',
      contractQty: 'Contract Quantity (Tokens)',
      crossMarginUsd: 'Cross Wallet Margin (USD)',
      mmrPct: 'Maintenance Margin Rate (%)',
      estLiqPrice: 'Estimated Liquidation Price',
      distFromEntry: 'Distance from Entry',
      posNotional: 'Position Notional',
      initMarginReq: 'Initial Margin Required',
      maintMargin: 'Maintenance Margin',
      marginMode: 'Margin Mode',
      equityUsd: 'Account Equity (USD)',
      riskPerTrade: 'Risk Per Trade (%)',
      stopLossUsd: 'Stop-Loss Price (USD)',
      takeProfitUsd: 'Take-Profit Target (USD)',
      optimalPosSize: 'Optimal Position Size (Notional)',
      tokenQty: 'Token Quantity',
      maxRiskAtSl: 'Max Risk (At Stop-Loss)',
      slDistance: 'Stop-Loss Distance',
      projProfitTp: 'Projected Profit (At TP)',
      rrRatio: 'Risk / Reward Ratio',
      exitPriceUsd: 'Exit Price (USD)',
      initMarginUsd: 'Initial Margin (USD)',
      leverageX: 'Leverage (x)',
      feePerSide: 'Fee Per Side (%)',
      netRealizedPnl: 'Net Realized PnL',
      grossPnl: 'Gross PnL',
      totalFees: 'Total Exchange Fees',
      breakEvenExit: 'Break-Even Exit Price',
      tokenToSim: 'Token to Simulate',
      targetMcapBench: 'Target Market Cap Benchmark',
      simPosSize: 'Simulated Position Size (USD)',
      priceAtTarget: 'Projected Target Price',
      currentMcap: 'Current MCap',
      targetMcap: 'Target MCap',
      worthLabel: 'Projected Value',
      buyTranches: 'Buy Tranches',
      addOrder: 'Add Order',
      orderPricePrefix: 'Order Price #',
      amountUsd: 'Amount (USD)',
      currentMktPrice: 'Current Market Price (USD)',
      blendedAvgEntry: 'Blended Average Entry',
      totalInvested: 'Total Invested',
      totalTokensAcc: 'Total Tokens Accumulated',
      unrealizedPnl: 'Unrealized PnL',
      rallyToBreakEven: 'Rally Needed to Break Even',
      fundingRate8h: '8-Hour Funding Rate (%)',
      holdingDays: 'Holding Horizon (Days)',
      roundTripFees: 'Spot+Perp Entry/Exit Fees (%)',
      annualCarryYield: 'Annualized Carry Yield (APR)',
      per8hSettlement: 'Per 8h Settlement',
      dailyCashflow: 'Daily Funding Cashflow',
      daySuffix: 'day',
      grossPeriod: 'Gross Period Yield',
      netAfterFees: 'Net After Execution Fees',
      feePayback: 'Fee Payback Time',
      daysSuffix: 'days',
      initDepositUsd: 'Initial Liquidity Deposit (USD)',
      tokenAChange: 'Token Price Change (%)',
      quoteChange: 'Quote Token (SOL/ETH) Change (%)',
      poolFeeApr: 'Pool Fee APR (%)',
      daysInPool: 'Days in Pool',
      ilVsHodl: 'Impermanent Loss (vs HODL)',
      pureHodlVal: 'Pure HODL Value',
      lpValBeforeFees: 'LP Value (Before Fees)',
      estFeeYield: 'Estimated Fee Yield',
      netLpVal: 'Net LP Value (With Fees)',
      dexAuditPlaceholder: 'Enter token symbol or contract address (e.g. PEPE, WIF, 0x...)',
      runDexAudit: 'Run Live DEX Audit',
      auditingMsg: 'Inspecting on-chain pool depth and transaction ratios...',
      auditedPool: 'Audited Primary Pool',
      liquidityLabel: 'Liquidity',
      liqFdvRatio: 'Liquidity / FDV Depth Ratio',
      healthyPool: 'Healthy pool depth relative to valuation.',
      thinPool: 'Thin liquidity relative to FDV — elevated slippage risk.',
      volLiqOrderBalance: '24h Vol/Liq & Order Balance',
      buysLabel: 'Buys',
      sellsLabel: 'Sells',
    },
    academy: {
      backToAcademy: 'Back to Academy',
      faqTitle: 'Frequently Asked Questions',
      glossaryTitle: 'Crypto Derivatives & DEX Glossary',
      glossarySubtitle: 'Reference definitions, mathematical formulas, and practical trading examples for perpetuals and DEXs.',
      glossaryPlaceholder: 'Filter glossary terms...',
      glossaryAll: 'All',
      exampleLabel: 'Example',
      hubKicker: 'Quantitative Playbooks · Liquidation Mechanics · On-Chain Risk',
      hubTitle: 'MemeTrack Research & Derivatives Academy',
      hubSubtitle: 'Quantitative playbooks for reading liquidation heatmaps, capturing funding carry, and auditing on-chain memecoin pools.',
      openGlossaryBtn: 'Open Glossary (12 Terms)',
      playbooksSuffix: 'Playbooks',
      glossaryEntriesSuffix: 'Glossary Entries',
      readGuideCta: 'Read Guide →',
    },
    footer: {
      tagline:
        'memetrack.fun — Institutional-grade crypto & memecoin liquidity heatmaps, liquidation clusters, funding arbitrage matrices, and trading calculators.',
      colMarkets: 'Markets & Derivatives',
      colTools: 'Trading Calculators',
      colTokens: 'Indexed Tokens',
      colAcademy: 'Academy & Glossary',
      copyright: 'Market data sourced via public CoinGecko, Binance, Alternative.me & DexScreener endpoints.',
      disclaimer: 'For informational & analytical use only. Not financial advice.',
    },
    categories: {
      Majors: 'Majors',
      'Solana Memes': 'Solana Memes',
      'ETH Memes': 'ETH Memes',
      'Base & Multi': 'Base & Multi',
      'Alt L1': 'Alt L1',
      'DeFi & AI': 'DeFi & AI',
      'Layer 2': 'Layer 2',
    },
    seo: {
      homeTitle: 'MemeTrack — Crypto Heatmaps, Liquidation Maps & Trading Tools',
      homeDesc:
        'Track real-time memecoin derivatives, TraderMap liquidity heatmaps, liquidation clusters, funding rates, DEX screener, and 8 trading calculators.',
      heatmapTitle: 'Crypto & Memecoin Liquidity Heatmap — TraderMap Style | MemeTrack',
      heatmapDesc:
        'Interactive proportional treemap heatmap of crypto and memecoin market caps, 24h volumes, open interest, and perpetual funding rates.',
      liqGlobalTitle: 'Crypto Liquidation Heatmap — Live BTC, ETH, SOL & Top 100 Map | MemeTrack',
      liqGlobalDesc:
        'Interactive 2D crypto liquidation heatmap showing live 10x–100x leverage pools, short squeeze magnets, and 24h liquidations across Top 100 coins.',
      liqCoinTitle: '{name} ({sym}) Liquidation Heatmap, Clusters & Orderbook | MemeTrack',
      liqCoinDesc:
        'Live {name} ({sym}) 2D liquidation heatmap at {price}. Inspect 10x–100x short squeeze magnets, {liq} 24h liquidations & {oi} Open Interest.',
      fundingTitle: 'Top 100 Perpetual Funding Rates & Carry Arbitrage Matrix | MemeTrack',
      fundingDesc:
        'Compare real-time 8-hour funding rates and annualized APR spreads across Binance, Bybit, OKX, Bitget, and Hyperliquid.',
      oiTitle: 'Top 100 Crypto Open Interest & Long/Short Ratio Tracker | MemeTrack',
      oiDesc: 'Track leveraged open interest expansion, OI-to-market-cap ratios, and exchange long/short sentiment across Top 100 coins.',
      screenerTitle: 'Live Multi-Chain Memecoin DEX Screener | MemeTrack',
      screenerDesc: 'Scan live Raydium, Uniswap, and Aerodrome pools across Solana, Ethereum, and Base with liquidity depth and buy/sell metrics.',
      toolsTitle: '8 Pro Crypto & Perpetual Trading Calculators | MemeTrack',
      toolsDesc: 'Free liquidation price, position size, PnL ROE, market cap comparison, DCA average, funding carry, impermanent loss, and DEX audit tools.',
      tokenTitle: '{name} ({sym}) Liquidation Heatmap, Price & Derivatives | MemeTrack',
      tokenDesc: 'Live {name} ({sym}) liquidation heatmap clusters, open interest, 8h funding rates across exchanges, and coin profile.',
      glossaryTitle: 'Crypto Derivatives, Open Interest & DEX Glossary | MemeTrack',
      glossaryDesc: 'Learn Open Interest, Funding Rate, Liquidation Cascades, FDV, Impermanent Loss, and Wash Trading metrics with formulas.',
      academyTitle: 'MemeTrack Academy — Derivatives & Memecoin Research Guides',
      academyDesc: 'Deep-dive strategy playbooks on reading liquidation heatmaps, funding rate arbitrage, open interest divergences, and DEX risk.',
    },
  },

  es: {
    nav: {
      terminalGroup: 'Terminal',
      derivativesGroup: 'Derivados y DEX',
      suiteGroup: 'Herramientas e Investigación',
      overview: 'Resumen de Mercado',
      liqHeatmap: 'Mapa de Liquidaciones',
      treemap: 'Mapa de Liquidez',
      fundingMatrix: 'Matriz de Financiación',
      openInterest: 'Interés Abierto (OI)',
      dexScreener: 'Escáner DEX en Vivo',
      calculators: 'Calculadoras de Trading',
      academy: 'Academia de Análisis',
      glossary: 'Glosario de Derivados',
      watchlist: 'Seguimiento',
      workspace: 'Espacio de Trabajo',
      searchPlaceholder: 'Buscar +100 monedas, herramientas...',
      liqMapCta: 'Mapa Liquidación',
      refreshAria: 'Actualizar datos en vivo',
      themeAria: 'Cambiar tema',
      langLabel: 'Idioma',
      closeSidebar: 'Cerrar barra lateral',
      openSidebar: 'Abrir navegación',
      typeLiqMap: 'Mapa Liq.',
      typeToken: 'Token',
      typeTool: 'Herramienta',
      typeGuide: 'Guía',
    },
    hero: {
      kickerSuffix: 'Perpetuos · Mapas 2D de Liquidación · Arbitraje Multi-Exchange',
      title: 'Mapas de Calor de Liquidaciones y Terminal de Liquidez Perpetua',
      subtitle:
        'Detecta zonas de liquidación apalancada 10x–100x, muros reales en el libro de órdenes y diferenciales de financiación entre Binance, Bybit, OKX, Bitget y Hyperliquid.',
      ctaPrimary: 'Abrir Mapa de Liquidaciones',
      ctaSecondary: '8 Calculadoras de Riesgo',
      activeFocus: 'Contrato Activo',
      inspectPrefix: 'Analizar',
      kpiLiq24h: 'Liquidaciones Forzadas 24h',
      kpiLongPct: 'Long',
      kpiOi: 'Interés Abierto Total',
      kpiMcapPct: 'Cap.',
      kpiFunding: 'Financiación 8h Pond. OI',
      kpiApr: 'TAE',
      kpiSentiment: 'Índice de Sentimiento Cripto',
    },
    canvas: {
      allExchanges: 'Todos los Exchanges',
      thermalClassic: 'Térmico: Clásico',
      thermalCyan: 'Térmico: Cian',
      perpSuffix: 'USDT Perp',
      spotLabel: 'Spot',
      liveKlines: 'Velas en Vivo Binance',
      modeledFeed: 'Flujo OHLC Modelado',
      shortMagnet: 'Imán Short',
      longMagnet: 'Imán Long',
      rendering: 'Renderizando matriz térmica de liquidaciones...',
      priceLevel: 'Nivel de Precio',
      shortLiqPool: 'Pool Liq. Short',
      longLiqPool: 'Pool Liq. Long',
      selectCoinAria: 'Seleccionar moneda Top 100 para el mapa de liquidación',
      exchangeScopeAria: 'Ámbito de exchange',
    },
    orderbook: {
      depthTitle: 'Profundidad del Libro',
      loading: 'Cargando...',
      snapshotVenue: 'Instantánea',
      priceLevel: 'Precio',
      restingSize: 'Liquidez',
      spread: 'Spread',
      bids: 'Compras',
      asks: 'Ventas',
    },
    treemap: {
      hoverPrompt: 'Pasa el cursor sobre cualquier bloque para ver telemetría o haz clic para abrir su ficha completa.',
      marketsIndexed: 'mercados indexados',
      price: 'Precio',
      change24h: '24h',
      oi: 'OI',
      funding: 'Financ.',
      liq24h: 'Liq. 24h',
      volLabel: 'Vol',
      mcapLabel: 'Cap',
      oiLabel: 'OI',
      changeLabel: '24h%',
      oiDeltaLabel: 'OI Δ',
    },
    home: {
      bentoTreemap: 'Mapa de Liquidez',
      bentoExchanges: 'Cuota de OI por Exchange',
      bentoLiquidations: 'Focos de Liquidación 24h',
      shareSuffix: 'cuota',
      longLabel: 'Long',
      shortLabel: 'Short',
      avgLabel: 'Prom',
      openInterestLabel: 'Interés Abierto',
      funding8hLabel: 'Financiación 8h',
      lsRatioLabel: 'Ratio Long / Short',
      openCoinLiqHeatmap: 'Mapa de Liquidaciones →',
      fullTokenMetrics: 'Métricas Completas',
      visualCard1Kicker: 'Motor Térmico',
      visualCard1Title: 'Motor de Mapa de Liquidaciones 2D',
      visualCard1Desc: 'Localiza clústeres acumulados de liquidación apalancada en +100 criptomonedas.',
      visualCard2Kicker: 'Carry y Financiación',
      visualCard2Title: 'Arbitraje Multi-Exchange',
      visualCard2Desc: 'Compara tasas cada 8h y TAE anualizado en 5 mercados de perpetuos.',
      visualCard3Kicker: 'DEX y On-Chain',
      visualCard3Title: 'Auditor de Liquidez DEX',
      visualCard3Desc: 'Audita pools en Raydium, Uniswap y Aerodrome contra trampa de baja liquidez.',
      matrixTitle: 'Matriz de Derivados Cripto y Memecoins',
      filterPlaceholder: 'Filtrar +100 monedas...',
      allLabel: 'Todo',
      memecoinsLabel: 'Memecoins',
      watchlistLabel: 'Seguimiento',
      topPrefix: 'Top',
      colContract: 'Contrato',
      colPrice: 'Precio Marca',
      col24h: '24h %',
      colMcap: 'Cap. Mercado',
      colVol: 'Volumen 24h',
      colOi: 'Interés Abierto',
      colFunding: 'Financ. 8h',
      colLs: 'Long / Short',
      colLiq: 'Liq. 24h',
      col7d: '7d',
      toolsSectionTitle: 'Calculadoras de Riesgo y Derivados',
      all8Tools: 'Las 8 Herramientas →',
      playbooksTitle: 'Guías de Estrategia',
      academyCta: 'Academia →',
      directoryTitle: 'Directorio de Liquidaciones y Derivados',
      indexedContractsSuffix: 'Contratos Indexados',
    },
    derivatives: {
      liqGlobalTitle: 'Mapa de Liquidaciones Cripto — Clústeres Top 100 en Vivo',
      liqCoinTitleSuffix: 'Mapa de Liquidaciones — Clústeres 10x–100x',
      fundingTitle: 'Matriz de Tasas de Financiación y Arbitraje Top 100',
      oiTitle: 'Rastreador de Interés Abierto (OI) y Ratio Long/Short',
      liqGlobalDesc: 'Mapa térmico OHLC en tiempo real con bolsillos de apalancamiento 10x–100x para Bitcoin, Solana, Memecoins y Top 100.',
      liqCoinDescTemplate: '{sym}/USDT cotizando cerca de {price} · {oi} Interés Abierto · {liq} Liquidaciones 24h.',
      fundingDesc: 'Compara tasas de financiación cada 8h y TAE anualizado en Binance, Bybit, OKX, Bitget y Hyperliquid.',
      oiDesc: 'Monitorea expansión de interés abierto, estrés OI/Cap. y sentimiento Long/Short en +100 mercados.',
      tabLiq: 'Mapa Liquidación',
      tabFunding: 'Financiación',
      tabOi: 'Interés Abierto',
      liq24hLabel: 'Liquidaciones 24h',
      openFullAnalysis: 'Abrir Análisis Completo →',
      cumMapTitle: 'Mapa Acumulado de Liquidaciones (Perfil ±12%)',
      cumMapDesc: 'Las barras rojas a la izquierda muestran liquidaciones Long; las verdes a la derecha combustible para Short Squeeze.',
      longLiqLegend: 'Liq. Long',
      shortLiqLegend: 'Liq. Short',
      markLabel: 'Marca',
      hoverBandPrompt: 'Pasa el cursor sobre cualquier barra para inspeccionar precio de disparo, apalancamiento y USD.',
      triggerLabel: 'Disparo',
      tierLabel: 'Nivel',
      poolLabel: 'Pool',
      longFlush: 'Barrido Long',
      shortSqueeze: 'Short Squeeze',
      leaderboardTitle: 'Ranking de Liquidaciones 24h por Moneda',
      searchCoinPlaceholder: 'Buscar moneda...',
      colClickContract: 'Contrato (Clic para Cargar Mapa)',
      colTotalLiq: 'Liq. Total 24h',
      colLongLiq: 'Long Liquidados',
      colShortLiq: 'Short Liquidados',
      colLiqOi: 'Liq. / OI %',
      colPage: 'Página',
      heatmapLink: 'Métricas →',
      pillarTitle: '¿Qué Es un Mapa de Calor de Liquidaciones y Cómo Anticipa Barridos?',
      pillarBody:
        'Un mapa de liquidaciones muestra los niveles donde posiciones apalancadas en Binance, Bybit, OKX, Bitget y Hyperliquid sufren cierres forzados. Las bandas amarillas brillantes indican piscinas de liquidez que actúan como imanes de precio.',
      tierTableTitle: 'Distancias Estándar de Liquidación por Apalancamiento',
      colLeverage: 'Apalancamiento',
      colDistance: 'Distancia de Liquidación',
      colRole: 'Rol en el Mapa',
      role100x: 'Mechas intradía y barridos rápidos de scalping',
      role50x: 'Bandas primarias de liquidez en 24h',
      role25x: 'Piscinas de reversión swing y cascadas',
      role10x: 'Fronteras macro semanales',
      spotMargin: 'Margen Spot',
      faqTitleGlobal: 'Preguntas Frecuentes del Mapa',
      faqTitleCoinSuffix: 'Preguntas Frecuentes',
      coinGridTitle: 'Mapas de Liquidación por Moneda',
      colTicker: 'Símbolo',
      colCarryApr: 'TAE Máx.',
      colVenueSpread: 'Diferencial',
      colAsset: 'Activo',
      colTotalOi: 'Interés Abierto Total',
      colOiDelta: 'OI 24h Δ',
      colOiMcap: 'OI / Cap',
      colLsRatio: 'Ratio L/S',
      colBias: 'Sesgo Long vs Short',
    },
    tokenDetail: {
      marketsCrumb: 'Mercados',
      titleSuffix: 'Mapa de Liquidaciones y Derivados',
      telemetryTag: 'Telemetría Perpetua y Spot',
      watchlisted: 'En Seguimiento',
      addWatchlist: 'Añadir a Seguimiento',
      fullLiqMap: 'Mapa Completo de Liquidación',
      auditDex: 'Auditar Pools DEX',
      statMcapFdv: 'Cap. Mercado / FDV',
      statOi: 'Interés Abierto',
      statFunding: 'Financiación Prom. 8h',
      statLiq: 'Liquidaciones 24h',
      vol24h: 'Volumen 24h',
      lsRatio: 'Ratio Long / Short',
      perf7d: 'Rendimiento 7d',
      marketStructureTitle: 'Estructura de Mercado por Exchange',
      colExchange: 'Exchange',
      colOi: 'Interés Abierto',
      colFunding: 'Financ. 8h',
      colApr: 'TAE',
      colLongPct: 'Long %',
      quickLiqTitle: 'Cálculo Rápido de Liquidación',
      longBtn: 'Long',
      shortBtn: 'Short',
      leverageLabel: 'Apalancamiento',
      isolatedLiqPrice: 'Precio Liq. Aislado',
      targetMcapTitle: 'Simulador de Capitalización Objetivo',
      projectedPrice: 'Precio Proyectado',
      openMcapSim: 'Abrir Simulador Completo',
      faqTitleSuffix: 'Preguntas Frecuentes',
      aboutSectionTitle: 'Acerca de',
      aboutCoreOverview: 'Origen del Protocolo y Rol en el Ecosistema',
      aboutDerivativesMicro: 'Microestructura de Derivados y Apalancamiento',
      aboutLiquidityMetrics: 'Resumen de Liquidez y Sentimiento',
    },
    heatmapPage: {
      title: 'Mapa de Liquidez Cripto y Memecoins',
      subtitle: 'Visualiza la rotación de capital por Capitalización, Volumen o Interés Abierto en todos los ecosistemas.',
      allCat: 'Todo',
      tileSizeLabel: 'Tamaño de Bloque:',
      colorMetricLabel: 'Métrica de Color:',
      sizeMcap: 'Capitalización',
      sizeVol: 'Volumen 24h',
      sizeOi: 'Interés Abierto',
      colorChange: 'Cambio 24h %',
      colorFunding: 'Financ. 8h',
      colorOiDelta: 'Cambio OI 24h',
      colorLiq: 'Liquidaciones 24h',
      topMomentumTitle: 'Líderes de Impulso 24h',
      extremeFundingTitle: 'Tasas de Financiación Extremas (8h)',
    },
    screener: {
      title: 'Escáner DEX Multicadena en Vivo',
      subtitle: 'Explora pools en tiempo real en Solana, Ethereum, Base y BSC vía DexScreener con ratios de liquidez y compras/ventas.',
      placeholder: 'Buscar símbolo o contrato...',
      searchBtn: 'Buscar DEX',
      allChains: 'Todas',
      liveFeed: 'Flujo en Vivo DexScreener',
      cachedSnapshot: 'Instantánea Guardada',
      noResults: 'No se encontraron pools DEX para "{query}". Prueba otro ticker.',
      colPair: 'Par / DEX',
      colPrice: 'Precio',
      col1h: '1h %',
      col24h: '24h %',
      colVol: 'Vol 24h',
      colLiquidity: 'Liquidez',
      colFdv: 'FDV',
      colBuysSells: 'Compras / Ventas',
      colActions: 'Acciones',
      auditAction: 'Auditar',
    },
    tools: {
      kicker: '8 Calculadoras de Precisión · Riesgo y Auditoría On-Chain',
      title: 'Calculadoras Profesionales de Trading Cripto',
      subtitle: 'Ocho calculadoras diseñadas para futuros perpetuos, arbitraje de financiación y valoración de memecoins.',
      quantSuite: 'Suite Cuantitativa',
      activeLabel: 'Activas',
      allCat: 'Todo',
      toolsCrumb: 'Herramientas',
      sideLong: 'Long',
      sideShort: 'Short',
      modeIsolated: 'Aislado',
      modeCross: 'Cruzado',
      leverageLabel: 'Apalancamiento',
      entryPriceUsd: 'Precio de Entrada (USD)',
      contractQty: 'Cantidad de Contratos',
      crossMarginUsd: 'Margen Billetera Cruzada (USD)',
      mmrPct: 'Margen de Mantenimiento (%)',
      estLiqPrice: 'Precio Estimado de Liquidación',
      distFromEntry: 'Distancia desde Entrada',
      posNotional: 'Nocional de Posición',
      initMarginReq: 'Margen Inicial Requerido',
      maintMargin: 'Margen de Mantenimiento',
      marginMode: 'Modo de Margen',
      equityUsd: 'Capital de Cuenta (USD)',
      riskPerTrade: 'Riesgo por Operación (%)',
      stopLossUsd: 'Precio Stop-Loss (USD)',
      takeProfitUsd: 'Objetivo Take-Profit (USD)',
      optimalPosSize: 'Tamaño Óptimo de Posición',
      tokenQty: 'Cantidad de Tokens',
      maxRiskAtSl: 'Riesgo Máximo (en SL)',
      slDistance: 'Distancia al Stop-Loss',
      projProfitTp: 'Beneficio Proyectado (en TP)',
      rrRatio: 'Ratio Riesgo / Beneficio',
      exitPriceUsd: 'Precio de Salida (USD)',
      initMarginUsd: 'Margen Inicial (USD)',
      leverageX: 'Apalancamiento (x)',
      feePerSide: 'Comisión por Lado (%)',
      netRealizedPnl: 'PnL Neto Realizado',
      grossPnl: 'PnL Bruto',
      totalFees: 'Comisiones Totales',
      breakEvenExit: 'Precio de Equilibrio',
      tokenToSim: 'Token a Simular',
      targetMcapBench: 'Referencia de Capitalización',
      simPosSize: 'Inversión Simulada (USD)',
      priceAtTarget: 'Precio Objetivo Proyectado',
      currentMcap: 'Cap. Actual',
      targetMcap: 'Cap. Objetivo',
      worthLabel: 'Valor Proyectado',
      buyTranches: 'Tramos de Compra',
      addOrder: 'Añadir Orden',
      orderPricePrefix: 'Precio Orden #',
      amountUsd: 'Monto (USD)',
      currentMktPrice: 'Precio Actual de Mercado (USD)',
      blendedAvgEntry: 'Entrada Promedio Ponderada',
      totalInvested: 'Total Invertido',
      totalTokensAcc: 'Tokens Acumulados',
      unrealizedPnl: 'PnL No Realizado',
      rallyToBreakEven: 'Subida para Recuperar',
      fundingRate8h: 'Tasa Financiación 8h (%)',
      holdingDays: 'Horizonte (Días)',
      roundTripFees: 'Comisiones Entrada/Salida (%)',
      annualCarryYield: 'Rendimiento Anual Carry (TAE)',
      per8hSettlement: 'Liquidación cada 8h',
      dailyCashflow: 'Flujo Diario',
      daySuffix: 'día',
      grossPeriod: 'Bruto del Período',
      netAfterFees: 'Neto tras Comisiones',
      feePayback: 'Recuperación de Comisiones',
      daysSuffix: 'días',
      initDepositUsd: 'Depósito Inicial Liquidez (USD)',
      tokenAChange: 'Cambio Precio Token (%)',
      quoteChange: 'Cambio Token Base (SOL/ETH) (%)',
      poolFeeApr: 'APR Comisiones Pool (%)',
      daysInPool: 'Días en Pool',
      ilVsHodl: 'Pérdida Impermanente (vs HODL)',
      pureHodlVal: 'Valor HODL Puro',
      lpValBeforeFees: 'Valor LP (Sin Comisiones)',
      estFeeYield: 'Rendimiento por Comisiones',
      netLpVal: 'Valor Neto LP (Con Comisiones)',
      dexAuditPlaceholder: 'Símbolo o dirección de contrato (ej. PEPE, WIF, 0x...)',
      runDexAudit: 'Auditar Pool DEX',
      auditingMsg: 'Inspeccionando profundidad y ratio de órdenes on-chain...',
      auditedPool: 'Pool Principal Auditado',
      liquidityLabel: 'Liquidez',
      liqFdvRatio: 'Ratio Liquidez / FDV',
      healthyPool: 'Profundidad de liquidez saludable frente a valoración.',
      thinPool: 'Liquidez escasa frente a FDV — riesgo elevado de deslizamiento.',
      volLiqOrderBalance: 'Vol/Liq 24h y Balance de Órdenes',
      buysLabel: 'Compras',
      sellsLabel: 'Ventas',
    },
    academy: {
      backToAcademy: 'Volver a la Academia',
      faqTitle: 'Preguntas Frecuentes',
      glossaryTitle: 'Glosario de Derivados Cripto y DEX',
      glossarySubtitle: 'Definiciones de referencia, fórmulas matemáticas y ejemplos reales en futuros perpetuos y DEX.',
      glossaryPlaceholder: 'Filtrar términos...',
      glossaryAll: 'Todo',
      exampleLabel: 'Ejemplo',
      hubKicker: 'Guías Cuantitativas · Liquidaciones · Riesgo On-Chain',
      hubTitle: 'Academia de Investigación MemeTrack',
      hubSubtitle: 'Manuales estratégicos para leer mapas de liquidación, capturar tasas de financiación y auditar pools DEX.',
      openGlossaryBtn: 'Abrir Glosario (12 Términos)',
      playbooksSuffix: 'Guías',
      glossaryEntriesSuffix: 'Entradas',
      readGuideCta: 'Leer Guía →',
    },
    footer: {
      tagline:
        'memetrack.fun — Mapas térmicos de liquidación, matrices de financiación, escáner DEX y calculadoras profesionales de derivados.',
      colMarkets: 'Mercados y Derivados',
      colTools: 'Calculadoras',
      colTokens: 'Tokens Indexados',
      colAcademy: 'Academia y Glosario',
      copyright: 'Datos de mercado vía endpoints públicos de CoinGecko, Binance, Alternative.me y DexScreener.',
      disclaimer: 'Solo con fines informativos y analíticos. No constituye asesoramiento financiero.',
    },
    categories: {
      Majors: 'Principales',
      'Solana Memes': 'Memes Solana',
      'ETH Memes': 'Memes ETH',
      'Base & Multi': 'Base y Multi',
      'Alt L1': 'Alt L1',
      'DeFi & AI': 'DeFi e IA',
      'Layer 2': 'Capa 2',
    },
    seo: {
      homeTitle: 'MemeTrack — Mapas de Liquidación, Liquidez y Herramientas Cripto',
      homeDesc: 'Rastrea derivados cripto y memecoins, mapas de liquidación, financiación, escáner DEX y 8 calculadoras.',
      heatmapTitle: 'Mapa de Calor de Liquidez Cripto — Estilo TraderMap | MemeTrack',
      heatmapDesc: 'Mapa proporcional de capitalización, volumen 24h, interés abierto y financiación perpetua.',
      liqGlobalTitle: 'Mapa de Calor de Liquidaciones Cripto — Top 100 en Vivo | MemeTrack',
      liqGlobalDesc: 'Mapa 2D interactivo con clústeres 10x–100x y liquidaciones 24h en BTC, ETH, SOL y Top 100.',
      liqCoinTitle: 'Mapa de Liquidaciones {name} ({sym}) y Libro de Órdenes | MemeTrack',
      liqCoinDesc: 'Mapa térmico 2D de {name} ({sym}) en {price}. Explora imanes 10x–100x, {liq} liquidaciones y {oi} OI.',
      fundingTitle: 'Tasas de Financiación y Matriz de Arbitraje Top 100 | MemeTrack',
      fundingDesc: 'Compara tasas 8h y TAE entre Binance, Bybit, OKX, Bitget y Hyperliquid.',
      oiTitle: 'Interés Abierto (OI) y Ratio Long/Short Top 100 | MemeTrack',
      oiDesc: 'Monitorea expansión de interés abierto y sentimiento Long/Short en 100 mercados.',
      screenerTitle: 'Escáner DEX Multicadena en Vivo | MemeTrack',
      screenerDesc: 'Explora pools en Raydium, Uniswap y Aerodrome en Solana, Ethereum y Base.',
      toolsTitle: '8 Calculadoras Pro de Trading Cripto y Perpetuos | MemeTrack',
      toolsDesc: 'Calculadoras gratuitas de liquidación, tamaño de posición, PnL ROE, DCA, arbitraje e IL.',
      tokenTitle: '{name} ({sym}) Mapa de Liquidaciones, Precio y Derivados | MemeTrack',
      tokenDesc: 'Clústeres de liquidación, interés abierto, financiación 8h y perfil completo de {name} ({sym}).',
      glossaryTitle: 'Glosario de Derivados Cripto, Interés Abierto y DEX | MemeTrack',
      glossaryDesc: 'Aprende Interés Abierto, Tasa de Financiación, Cascadas de Liquidación, FDV e IL con fórmulas.',
      academyTitle: 'Academia MemeTrack — Guías de Derivados y Memecoins',
      academyDesc: 'Guías prácticas sobre mapas de liquidación, arbitraje de financiación y seguridad DEX.',
    },
  },

  de: {
    nav: {
      terminalGroup: 'Terminal',
      derivativesGroup: 'Derivate & DEX',
      suiteGroup: 'Tools & Research',
      overview: 'Marktübersicht',
      liqHeatmap: 'Liquidations-Heatmap',
      treemap: 'Liquiditäts-Treemap',
      fundingMatrix: 'Funding-Matrix',
      openInterest: 'Open Interest',
      dexScreener: 'Live DEX-Screener',
      calculators: 'Trading-Rechner',
      academy: 'Research-Akademie',
      glossary: 'Derivate-Glossar',
      watchlist: 'Watchlist',
      workspace: 'Workspace',
      searchPlaceholder: '100+ Coins, Tools suchen...',
      liqMapCta: 'Liquidationskarte',
      refreshAria: 'Live-Daten aktualisieren',
      themeAria: 'Farbschema wechseln',
      langLabel: 'Sprache',
      closeSidebar: 'Seitenleiste schließen',
      openSidebar: 'Navigation öffnen',
      typeLiqMap: 'Liq-Map',
      typeToken: 'Token',
      typeTool: 'Tool',
      typeGuide: 'Guide',
    },
    hero: {
      kickerSuffix: 'Perpetuals · 2D-Liquidationskarten · Multi-Börsen Carry',
      title: 'Institutionelle Liquidations-Heatmaps & Perpetual-Terminal',
      subtitle:
        'Kartieren Sie 10x–100x Liquidationscluster, reale Orderbuch-Tiefe und Funding-Spreads über Binance, Bybit, OKX, Bitget & Hyperliquid.',
      ctaPrimary: 'Liquidations-Heatmap öffnen',
      ctaSecondary: '8 Risiko-Rechner',
      activeFocus: 'Aktiver Fokus',
      inspectPrefix: 'Analysieren:',
      kpiLiq24h: '24h Zwangsliquidationen',
      kpiLongPct: 'Long',
      kpiOi: 'Gesamt Open Interest',
      kpiMcapPct: 'MCap',
      kpiFunding: 'OI-Gewichtetes 8h Funding',
      kpiApr: 'APR',
      kpiSentiment: 'Krypto-Sentiment-Index',
    },
    canvas: {
      allExchanges: 'Alle Börsen',
      thermalClassic: 'Thermal: Klassisch',
      thermalCyan: 'Thermal: Cyan',
      perpSuffix: 'USDT Perp',
      spotLabel: 'Spot',
      liveKlines: 'Binance Live-Kerzen',
      modeledFeed: 'Modellierter OHLC-Feed',
      shortMagnet: 'Short-Magnet',
      longMagnet: 'Long-Magnet',
      rendering: 'Berechne Liquidations-Heatmap-Matrix...',
      priceLevel: 'Preisniveau',
      shortLiqPool: 'Short-Liq-Pool',
      longLiqPool: 'Long-Liq-Pool',
      selectCoinAria: 'Coin aus den Top 100 für die Heatmap auswählen',
      exchangeScopeAria: 'Börsenauswahl',
    },
    orderbook: {
      depthTitle: 'Orderbuch-Tiefe',
      loading: 'Lädt...',
      snapshotVenue: 'Tiefe Snapshot',
      priceLevel: 'Preisniveau',
      restingSize: 'Ordervolumen',
      spread: 'Spread',
      bids: 'Gebote',
      asks: 'Briefkurse',
    },
    treemap: {
      hoverPrompt: 'Bewegen Sie die Maus über eine Kachel für Derivate-Daten oder klicken Sie für die Detailanalyse.',
      marketsIndexed: 'Märkte indexiert',
      price: 'Preis',
      change24h: '24h',
      oi: 'OI',
      funding: 'Funding',
      liq24h: '24h Liq',
      volLabel: 'Vol',
      mcapLabel: 'MCap',
      oiLabel: 'OI',
      changeLabel: '24h%',
      oiDeltaLabel: 'OI Δ',
    },
    home: {
      bentoTreemap: 'Markt-Treemap',
      bentoExchanges: 'Börsen-OI-Anteil',
      bentoLiquidations: '24h Liq-Hotspots',
      shareSuffix: 'Anteil',
      longLabel: 'Long',
      shortLabel: 'Short',
      avgLabel: 'Ø',
      openInterestLabel: 'Open Interest',
      funding8hLabel: '8h Funding',
      lsRatioLabel: 'Long / Short Verhältnis',
      openCoinLiqHeatmap: 'Liquidations-Heatmap →',
      fullTokenMetrics: 'Vollständige Token-Metriken',
      visualCard1Kicker: 'Liquidations-Engine',
      visualCard1Title: '2D Liquidations-Heatmap Engine',
      visualCard1Desc: 'Identifizieren Sie kumulative Hebel-Liquidationscluster in über 100 Coins.',
      visualCard2Kicker: 'Carry & Funding',
      visualCard2Title: 'Börsenübergreifende Funding-Arbitrage',
      visualCard2Desc: 'Vergleichen Sie 8h-Funding-Spreads und jährliche APR auf 5 Börsen.',
      visualCard3Kicker: 'DEX & On-Chain',
      visualCard3Title: 'On-Chain DEX-Liquiditätsprüfer',
      visualCard3Desc: 'Prüfen Sie Raydium-, Uniswap- & Aerodrome-Pools auf dünne Liquidität.',
      matrixTitle: 'Krypto & Memecoin Derivate-Matrix',
      filterPlaceholder: '100+ Coins filtern...',
      allLabel: 'Alle',
      memecoinsLabel: 'Memecoins',
      watchlistLabel: 'Watchlist',
      topPrefix: 'Top',
      colContract: 'Kontrakt',
      colPrice: 'Mark-Preis',
      col24h: '24h %',
      colMcap: 'Marktkap.',
      colVol: '24h Volumen',
      colOi: 'Open Interest',
      colFunding: '8h Funding',
      colLs: 'Long / Short',
      colLiq: '24h Liq',
      col7d: '7t',
      toolsSectionTitle: 'Derivate- & Risiko-Rechner',
      all8Tools: 'Alle 8 Tools →',
      playbooksTitle: 'Markt-Playbooks',
      academyCta: 'Akademie →',
      directoryTitle: 'Liquidations-Heatmap & Derivate-Verzeichnis',
      indexedContractsSuffix: 'Indexierte Kontrakte',
    },
    derivatives: {
      liqGlobalTitle: 'Krypto Liquidations-Heatmap — Live Top 100 Cluster-Karte',
      liqCoinTitleSuffix: 'Liquidations-Heatmap — Live 10x–100x Cluster',
      fundingTitle: 'Top 100 Perpetual Funding- & Arbitrage-Matrix',
      oiTitle: 'Top 100 Open Interest & Long/Short Tracker',
      liqGlobalDesc: 'Echtzeit-OHLC-Liquidations-Heatmap für 10x–100x Hebelzonen bei Bitcoin, Ethereum, Solana und Top 100 Coins.',
      liqCoinDescTemplate: '{sym}/USDT nahe {price} · {oi} Open Interest · {liq} 24h Liquidationen über 5 Börsen.',
      fundingDesc: 'Vergleichen Sie 8h-Funding-Raten und Carry-APR auf Binance, Bybit, OKX, Bitget und Hyperliquid.',
      oiDesc: 'Überwachen Sie Open-Interest-Wachstum, OI/MCap-Ratio und Long/Short-Positionierung.',
      tabLiq: 'Liquidations-Heatmap',
      tabFunding: 'Funding-Raten',
      tabOi: 'Open Interest',
      liq24hLabel: '24h Liquidationen',
      openFullAnalysis: 'Vollanalyse öffnen →',
      cumMapTitle: 'Kumulative Liquidationskarte (±12% Profil)',
      cumMapDesc: 'Rote Balken links zeigen Long-Liquidationen; grüne Balken rechts zeigen Short-Squeeze-Treibstoff.',
      longLiqLegend: 'Long Liq',
      shortLiqLegend: 'Short Liq',
      markLabel: 'Mark',
      hoverBandPrompt: 'Fahren Sie über einen Balken für exakten Triggerpreis, Hebelstufe und USD-Tiefe.',
      triggerLabel: 'Trigger',
      tierLabel: 'Stufe',
      poolLabel: 'Pool',
      longFlush: 'Long-Spülung',
      shortSqueeze: 'Short-Squeeze',
      leaderboardTitle: 'Coin 24h Liquidations-Rangliste',
      searchCoinPlaceholder: 'Coin suchen...',
      colClickContract: 'Kontrakt (Klick für Heatmap)',
      colTotalLiq: '24h Gesamt-Liq',
      colLongLiq: 'Long Liquidiert',
      colShortLiq: 'Short Liquidiert',
      colLiqOi: 'Liq / OI %',
      colPage: 'Seite',
      heatmapLink: 'Metriken →',
      pillarTitle: 'Was ist eine Liquidations-Heatmap & wie prognostiziert sie Sweeps?',
      pillarBody:
        'Eine Liquidations-Heatmap zeigt Preisniveaus, auf denen gehebelte Futures auf Binance, Bybit, OKX, Bitget und Hyperliquid zwangsgeschlossen werden. Helle gelbe und türkise Bänder markieren Liquiditätsmagneten.',
      tierTableTitle: 'Standard-Liquidationsdistanzen nach Hebelstufe',
      colLeverage: 'Hebel',
      colDistance: 'Distanz zur Liquidation',
      colRole: 'Rolle in der Heatmap',
      role100x: 'Intraday-Scalping-Dochte & schnelle Sweeps',
      role50x: 'Primäre 24h-Liquiditätsmagnet-Bänder',
      role25x: 'Swing-Umkehrpools & Kaskaden-Auslöser',
      role10x: 'Mehrwöchige Makro-Range-Grenzen',
      spotMargin: 'Spot-Margin',
      faqTitleGlobal: 'Liquidations-Heatmap FAQ',
      faqTitleCoinSuffix: 'Liquidations-Heatmap FAQ',
      coinGridTitle: 'Coin-spezifische Liquidations-Heatmaps',
      colTicker: 'Ticker',
      colCarryApr: 'Max. Carry APR',
      colVenueSpread: 'Börsen-Spread',
      colAsset: 'Asset',
      colTotalOi: 'Gesamt Open Interest',
      colOiDelta: 'OI 24h Δ',
      colOiMcap: 'OI / MCap',
      colLsRatio: 'L/S Ratio',
      colBias: 'Long vs Short Bias',
    },
    tokenDetail: {
      marketsCrumb: 'Märkte',
      titleSuffix: 'Liquidations-Heatmap & Derivate',
      telemetryTag: 'Perpetual- & Spot-Telemetrie',
      watchlisted: 'Beobachtet',
      addWatchlist: 'Zur Watchlist',
      fullLiqMap: 'Vollständige Liquidationskarte',
      auditDex: 'DEX-Pools prüfen',
      statMcapFdv: 'Marktkap. / FDV',
      statOi: 'Open Interest',
      statFunding: '8h Ø Funding',
      statLiq: '24h Liquidationen',
      vol24h: '24h Volumen',
      lsRatio: 'Long / Short Ratio',
      perf7d: '7t Performance',
      marketStructureTitle: 'Marktstruktur & Börsenverteilung',
      colExchange: 'Börse',
      colOi: 'Open Interest',
      colFunding: '8h Funding',
      colApr: 'APR',
      colLongPct: 'Long %',
      quickLiqTitle: 'Schnell-Liquidationscheck',
      longBtn: 'Long',
      shortBtn: 'Short',
      leverageLabel: 'Hebel',
      isolatedLiqPrice: 'Isolierter Liq-Preis',
      targetMcapTitle: 'Ziel-Marktkapitalisierungs-Simulator',
      projectedPrice: 'Prognostizierter Preis',
      openMcapSim: 'Vollständigen Simulator öffnen',
      faqTitleSuffix: 'Liquidations-Heatmap & Derivate FAQ',
      aboutSectionTitle: 'Über',
      aboutCoreOverview: 'Protokoll-Herkunft & Ökosystem-Rolle',
      aboutDerivativesMicro: 'Derivate-Mikrostruktur & Hebelverhalten',
      aboutLiquidityMetrics: 'Live-Liquidität & Sentiment-Profil',
    },
    heatmapPage: {
      title: 'Krypto & Memecoin Liquiditäts-Heatmap',
      subtitle: 'Visualisieren Sie Kapitalrotation über Marktkapitalisierung, 24h-Volumen oder Open Interest.',
      allCat: 'Alle',
      tileSizeLabel: 'Kachelgröße:',
      colorMetricLabel: 'Farbmetrik:',
      sizeMcap: 'Marktkapitalisierung',
      sizeVol: '24h Volumen',
      sizeOi: 'Open Interest',
      colorChange: '24h Änderung %',
      colorFunding: '8h Funding',
      colorOiDelta: 'OI Änderung 24h',
      colorLiq: '24h Liquidationen',
      topMomentumTitle: 'Top 24h Momentum-Gewinner',
      extremeFundingTitle: 'Extreme Perpetual Funding-Raten (8h)',
    },
    screener: {
      title: 'Live Multi-Chain Memecoin DEX-Screener',
      subtitle: 'Durchsuchen Sie Live-Pools auf Solana, Ethereum, Base und BSC via DexScreener auf Liquiditätstiefe und Volumen.',
      placeholder: 'Symbol oder Contract suchen...',
      searchBtn: 'DEX suchen',
      allChains: 'Alle Chains',
      liveFeed: 'Live DexScreener-Feed',
      cachedSnapshot: 'Zwischengespeichert',
      noResults: 'Keine DEX-Pools für "{query}" gefunden.',
      colPair: 'Paar / DEX',
      colPrice: 'Preis',
      col1h: '1h %',
      col24h: '24h %',
      colVol: '24h Vol',
      colLiquidity: 'Liquidität',
      colFdv: 'FDV',
      colBuysSells: 'Käufe / Verkäufe',
      colActions: 'Aktionen',
      auditAction: 'Prüfen',
    },
    tools: {
      kicker: '8 Präzisions-Rechner · Derivate-Risiko & On-Chain Audit',
      title: 'Krypto- & Derivate-Trading-Rechner',
      subtitle: 'Acht präzise Rechner für Perpetual-Risikomanagement, Funding-Arbitrage und Memecoin-Bewertung.',
      quantSuite: 'Quantitative Suite',
      activeLabel: 'Aktiv',
      allCat: 'Alle',
      toolsCrumb: 'Tools',
      sideLong: 'Long',
      sideShort: 'Short',
      modeIsolated: 'Isoliert',
      modeCross: 'Cross',
      leverageLabel: 'Hebel',
      entryPriceUsd: 'Einstiegspreis (USD)',
      contractQty: 'Kontraktmenge (Tokens)',
      crossMarginUsd: 'Cross-Wallet-Margin (USD)',
      mmrPct: 'Maintenance Margin Rate (%)',
      estLiqPrice: 'Geschätzter Liquidationspreis',
      distFromEntry: 'Abstand zum Einstieg',
      posNotional: 'Positionsgröße (Notional)',
      initMarginReq: 'Erforderliche Initial-Margin',
      maintMargin: 'Maintenance-Margin',
      marginMode: 'Margin-Modus',
      equityUsd: 'Kontoguthaben (USD)',
      riskPerTrade: 'Risiko pro Trade (%)',
      stopLossUsd: 'Stop-Loss-Preis (USD)',
      takeProfitUsd: 'Take-Profit-Ziel (USD)',
      optimalPosSize: 'Optimale Positionsgröße',
      tokenQty: 'Token-Menge',
      maxRiskAtSl: 'Max. Risiko (am SL)',
      slDistance: 'Stop-Loss-Abstand',
      projProfitTp: 'Erwarteter Gewinn (am TP)',
      rrRatio: 'Chance-Risiko-Verhältnis',
      exitPriceUsd: 'Ausstiegspreis (USD)',
      initMarginUsd: 'Start-Margin (USD)',
      leverageX: 'Hebel (x)',
      feePerSide: 'Gebühr pro Seite (%)',
      netRealizedPnl: 'Realisierter Netto-PnL',
      grossPnl: 'Brutto-PnL',
      totalFees: 'Gesamtgebühren',
      breakEvenExit: 'Break-Even-Ausstieg',
      tokenToSim: 'Zu simulierender Token',
      targetMcapBench: 'Ziel-Marktkapitalisierung',
      simPosSize: 'Simulierte Position (USD)',
      priceAtTarget: 'Prognostizierter Zielpreis',
      currentMcap: 'Aktuelle MCap',
      targetMcap: 'Ziel-MCap',
      worthLabel: 'Prognostizierter Wert',
      buyTranches: 'Kauftranchen',
      addOrder: 'Order hinzufügen',
      orderPricePrefix: 'Orderpreis #',
      amountUsd: 'Betrag (USD)',
      currentMktPrice: 'Aktueller Marktpreis (USD)',
      blendedAvgEntry: 'Durchschnittlicher Einstieg',
      totalInvested: 'Gesamtinvestition',
      totalTokensAcc: 'Gesammelte Tokens',
      unrealizedPnl: 'Unrealisierter PnL',
      rallyToBreakEven: 'Anstieg bis Break-Even',
      fundingRate8h: '8h-Funding-Rate (%)',
      holdingDays: 'Haltedauer (Tage)',
      roundTripFees: 'Spot+Perp Gebühren (%)',
      annualCarryYield: 'Jährliche Carry-Rendite (APR)',
      per8hSettlement: 'Pro 8h-Abrechnung',
      dailyCashflow: 'Täglicher Cashflow',
      daySuffix: 'Tag',
      grossPeriod: 'Brutto im Zeitraum',
      netAfterFees: 'Netto nach Gebühren',
      feePayback: 'Gebühren-Amortisation',
      daysSuffix: 'Tage',
      initDepositUsd: 'Anfangseinlage Liquidität (USD)',
      tokenAChange: 'Token-Preisänderung (%)',
      quoteChange: 'Quote-Token (SOL/ETH) Änderung (%)',
      poolFeeApr: 'Pool-Gebühren APR (%)',
      daysInPool: 'Tage im Pool',
      ilVsHodl: 'Impermanent Loss (vs HODL)',
      pureHodlVal: 'Reiner HODL-Wert',
      lpValBeforeFees: 'LP-Wert (vor Gebühren)',
      estFeeYield: 'Geschätzte Gebührenrendite',
      netLpVal: 'Netto-LP-Wert (inkl. Gebühren)',
      dexAuditPlaceholder: 'Token-Symbol oder Adresse eingeben (z.B. PEPE, WIF, 0x...)',
      runDexAudit: 'DEX-Audit starten',
      auditingMsg: 'Prüfe On-Chain Pooltiefe und Orderverhältnis...',
      auditedPool: 'Geprüfter Haupt-Pool',
      liquidityLabel: 'Liquidität',
      liqFdvRatio: 'Liquidität / FDV Verhältnis',
      healthyPool: 'Gesunde Pooltiefe im Verhältnis zur Bewertung.',
      thinPool: 'Dünne Liquidität relativ zum FDV — erhöhtes Slippage-Risiko.',
      volLiqOrderBalance: '24h Vol/Liq & Order-Balance',
      buysLabel: 'Käufe',
      sellsLabel: 'Verkäufe',
    },
    academy: {
      backToAcademy: 'Zurück zur Akademie',
      faqTitle: 'Häufig gestellte Fragen',
      glossaryTitle: 'Krypto-Derivate & DEX Glossar',
      glossarySubtitle: 'Definitionen, mathematische Formeln und Praxisbeispiele für Perpetuals und DEXs.',
      glossaryPlaceholder: 'Begriffe filtern...',
      glossaryAll: 'Alle',
      exampleLabel: 'Beispiel',
      hubKicker: 'Quantitative Playbooks · Liquidationsmechanik · On-Chain Risiko',
      hubTitle: 'MemeTrack Research & Derivate-Akademie',
      hubSubtitle: 'Tiefgehende Leitfäden zum Lesen von Liquidations-Heatmaps, Funding-Arbitrage und DEX-Sicherheit.',
      openGlossaryBtn: 'Glossar öffnen (12 Begriffe)',
      playbooksSuffix: 'Leitfäden',
      glossaryEntriesSuffix: 'Einträge',
      readGuideCta: 'Leitfaden lesen →',
    },
    footer: {
      tagline:
        'memetrack.fun — Institutionelle Liquiditäts-Heatmaps, Liquidationscluster, Funding-Matrizen und Trading-Rechner.',
      colMarkets: 'Märkte & Derivate',
      colTools: 'Trading-Rechner',
      colTokens: 'Indexierte Tokens',
      colAcademy: 'Akademie & Glossar',
      copyright: 'Marktdaten über öffentliche CoinGecko-, Binance-, Alternative.me- und DexScreener-Schnittstellen.',
      disclaimer: 'Nur zu Informations- und Analysezwecken. Keine Finanzberatung.',
    },
    categories: {
      Majors: 'Majors',
      'Solana Memes': 'Solana Memes',
      'ETH Memes': 'ETH Memes',
      'Base & Multi': 'Base & Multi',
      'Alt L1': 'Alt L1',
      'DeFi & AI': 'DeFi & KI',
      'Layer 2': 'Layer 2',
    },
    seo: {
      homeTitle: 'MemeTrack — Krypto Heatmaps, Liquidationskarten & Tools',
      homeDesc: 'Echtzeit-Derivate, TraderMap-Liquidität, Liquidationscluster, Funding-Raten und 8 Profi-Rechner.',
      heatmapTitle: 'Krypto & Memecoin Liquiditäts-Heatmap — TraderMap | MemeTrack',
      heatmapDesc: 'Interaktive Treemap für Marktkapitalisierung, Volumen, Open Interest und Funding-Raten.',
      liqGlobalTitle: 'Krypto Liquidations-Heatmap — Live BTC, ETH, SOL & Top 100 | MemeTrack',
      liqGlobalDesc: 'Interaktive 2D-Liquidations-Heatmap mit 10x–100x Hebelclustern über Top 100 Coins.',
      liqCoinTitle: '{name} ({sym}) Liquidations-Heatmap & Orderbuch | MemeTrack',
      liqCoinDesc: 'Live {name} ({sym}) 2D Liquidations-Heatmap bei {price} mit {liq} Liquidationen und {oi} OI.',
      fundingTitle: 'Top 100 Perpetual Funding-Raten & Arbitrage-Matrix | MemeTrack',
      fundingDesc: 'Vergleichen Sie 8h-Funding-Raten und APR über Binance, Bybit, OKX, Bitget und Hyperliquid.',
      oiTitle: 'Top 100 Open Interest & Long/Short Tracker | MemeTrack',
      oiDesc: 'Verfolgen Sie Open-Interest-Wachstum und Long/Short-Sentiment in Top 100 Märkten.',
      screenerTitle: 'Live Multi-Chain Memecoin DEX-Screener | MemeTrack',
      screenerDesc: 'Scannen Sie Raydium-, Uniswap- und Aerodrome-Pools auf Solana, Ethereum und Base.',
      toolsTitle: '8 Profi Krypto & Perpetual Trading-Rechner | MemeTrack',
      toolsDesc: 'Kostenlose Rechner für Liquidation, Positionsgröße, PnL ROE, DCA, Funding-Carry und DEX-Audit.',
      tokenTitle: '{name} ({sym}) Liquidations-Heatmap, Preis & Derivate | MemeTrack',
      tokenDesc: 'Live Liquidationscluster, Open Interest, Funding und vollständiges Profil für {name} ({sym}).',
      glossaryTitle: 'Krypto-Derivate, Open Interest & DEX Glossar | MemeTrack',
      glossaryDesc: 'Lernen Sie Open Interest, Funding-Rate, Liquidationskaskaden, FDV und Impermanent Loss.',
      academyTitle: 'MemeTrack Akademie — Derivate & Memecoin Research',
      academyDesc: 'Strategie-Leitfäden zu Liquidations-Heatmaps, Funding-Arbitrage und DEX-Risiken.',
    },
  },

  zh: {
    nav: {
      terminalGroup: '行情终端',
      derivativesGroup: '合约与链上DEX',
      suiteGroup: '交易工具与研报',
      overview: '市场总览',
      liqHeatmap: '清算热力图',
      treemap: '流动性矩形图',
      fundingMatrix: '资金费率矩阵',
      openInterest: '未平仓合约 (OI)',
      dexScreener: '实时 DEX 扫描',
      calculators: '交易计算器',
      academy: '投研学院',
      glossary: '合约术语词典',
      watchlist: '自选列表',
      workspace: '工作台',
      searchPlaceholder: '搜索 100+ 币种或工具...',
      liqMapCta: '清算热力图',
      refreshAria: '刷新实时数据',
      themeAria: '切换明暗主题',
      langLabel: '语言',
      closeSidebar: '关闭侧边栏',
      openSidebar: '打开导航栏',
      typeLiqMap: '清算图',
      typeToken: '代币',
      typeTool: '工具',
      typeGuide: '指南',
    },
    hero: {
      kickerSuffix: '永续合约 · 2D清算热力图 · 多交易所套利',
      title: '机构级加密清算热力图与永续合约流动性终端',
      subtitle:
        '实时追踪 Binance、Bybit、OKX、Bitget 与 Hyperliquid 的 10x–100x 强平磁吸区、真实订单簿深度及资金费率套利差。',
      ctaPrimary: '打开完整清算热力图',
      ctaSecondary: '8大风控计算器',
      activeFocus: '当前焦点合约',
      inspectPrefix: '深入分析',
      kpiLiq24h: '24小时全网强平',
      kpiLongPct: '多单占比',
      kpiOi: '总未平仓合约 (OI)',
      kpiMcapPct: '占市值',
      kpiFunding: 'OI加权8h资金费率',
      kpiApr: '年化APR',
      kpiSentiment: '市场恐慌贪婪指数',
    },
    canvas: {
      allExchanges: '全部交易所',
      thermalClassic: '热力配色：经典',
      thermalCyan: '热力配色：青蓝',
      perpSuffix: 'USDT 永续',
      spotLabel: '现货价',
      liveKlines: 'Binance 实时K线',
      modeledFeed: '模型推演 OHLC',
      shortMagnet: '空头磁吸区',
      longMagnet: '多头磁吸区',
      rendering: '正在渲染清算热力矩阵...',
      priceLevel: '价格档位',
      shortLiqPool: '空头强平池',
      longLiqPool: '多头强平池',
      selectCoinAria: '选择前100币种查看清算热力图',
      exchangeScopeAria: '选择交易所范围',
    },
    orderbook: {
      depthTitle: '订单簿实时深度',
      loading: '加载中...',
      snapshotVenue: '深度快照',
      priceLevel: '价格档位',
      restingSize: '挂单规模',
      spread: '价差 Spread',
      bids: '买盘',
      asks: '卖盘',
    },
    treemap: {
      hoverPrompt: '悬停任意区块查看合约遥测指标，点击即可进入专属代币分析页面。',
      marketsIndexed: '个市场已索引',
      price: '价格',
      change24h: '24h涨跌',
      oi: '持仓量',
      funding: '费率',
      liq24h: '24h清算',
      volLabel: '成交额',
      mcapLabel: '市值',
      oiLabel: 'OI',
      changeLabel: '24h%',
      oiDeltaLabel: 'OI Δ',
    },
    home: {
      bentoTreemap: '市场矩形热力图',
      bentoExchanges: '交易所 OI 占比',
      bentoLiquidations: '24h 清算焦点榜',
      shareSuffix: '占比',
      longLabel: '多头',
      shortLabel: '空头',
      avgLabel: '均值',
      openInterestLabel: '未平仓合约 (OI)',
      funding8hLabel: '8h 资金费率',
      lsRatioLabel: '多空持仓比',
      openCoinLiqHeatmap: '清算热力图 →',
      fullTokenMetrics: '完整代币数据',
      visualCard1Kicker: '清算引擎',
      visualCard1Title: '2D 杠杆清算集群矩阵',
      visualCard1Desc: '精准锁定 100+ 币种现价上下方的 10x–100x 强平磁吸区。',
      visualCard2Kicker: '期现套利',
      visualCard2Title: '多交易所资金费率套利',
      visualCard2Desc: '对比五大永续交易平台 8小时资金费率与年化 Carry APR 收益。',
      visualCard3Kicker: '链上风控',
      visualCard3Title: 'DEX 池子深度实时审计',
      visualCard3Desc: '检测 Raydium、Uniswap 与 Aerodrome 流动性深度与刷量风险。',
      matrixTitle: '加密货币与 Meme 衍生品全景矩阵',
      filterPlaceholder: '筛选 100+ 币种...',
      allLabel: '全部',
      memecoinsLabel: 'Meme板块',
      watchlistLabel: '自选',
      topPrefix: '前',
      colContract: '合约标的',
      colPrice: '标记价格',
      col24h: '24h %',
      colMcap: '流通市值',
      colVol: '24h 成交额',
      colOi: '未平仓合约',
      colFunding: '8h 费率',
      colLs: '多空比',
      colLiq: '24h 清算',
      col7d: '7日趋势',
      toolsSectionTitle: '衍生品与风险计算套件',
      all8Tools: '全部 8 个工具 →',
      playbooksTitle: '策略研报指南',
      academyCta: '学院 →',
      directoryTitle: '清算热力图与衍生品目录',
      indexedContractsSuffix: '个已索引合约',
    },
    derivatives: {
      liqGlobalTitle: '加密货币清算热力图 — 前100币种实时强平集群',
      liqCoinTitleSuffix: '清算热力图 — 实时 10x–100x 强平密集区',
      fundingTitle: '前100永续合约资金费率与套利矩阵',
      oiTitle: '前100未平仓合约 (OI) 与多空持仓追踪',
      liqGlobalDesc: '实时追踪比特币、以太坊、Solana、Meme币及前100主流币的 10x–100x 强平磁吸区。',
      liqCoinDescTemplate: '{sym}/USDT 现价 {price} · 未平仓合约 {oi} · 五大交易所 24h 清算总额 {liq}。',
      fundingDesc: '对比 Binance、Bybit、OKX、Bitget 与 Hyperliquid 超过100个合约的8小时资金费率与年化APR。',
      oiDesc: '实时监控杠杆未平仓量增长、OI/市值比及多空情绪变化。',
      tabLiq: '清算热力图',
      tabFunding: '资金费率',
      tabOi: '未平仓合约',
      liq24hLabel: '24h 总清算',
      openFullAnalysis: '查看完整深度分析 →',
      cumMapTitle: '累计清算分布柱状图（现价 ±12% 区间）',
      cumMapDesc: '左侧红色柱代表下方多头强平池；右侧绿色柱代表上方空头挤压燃料。',
      longLiqLegend: '多单强平',
      shortLiqLegend: '空单强平',
      markLabel: '现价',
      hoverBandPrompt: '悬停上方任意柱状条以查看精确触发价格、杠杆倍数及美元清算规模。',
      triggerLabel: '触发价',
      tierLabel: '杠杆档位',
      poolLabel: '强平池规模',
      longFlush: '多头洗盘',
      shortSqueeze: '空头逼空',
      leaderboardTitle: '币种 24h 清算排行榜',
      searchCoinPlaceholder: '搜索币种...',
      colClickContract: '合约（点击切换热力图）',
      colTotalLiq: '24h 总清算',
      colLongLiq: '多头强平',
      colShortLiq: '空头强平',
      colLiqOi: '清算 / OI %',
      colPage: '详情页',
      heatmapLink: '详细指标 →',
      pillarTitle: '什么是加密货币清算热力图？它如何预测流动性扫损？',
      pillarBody:
        '清算热力图通过建模计算各大永续交易所上 10x 至 100x 杠杆仓位的强平价位分布。亮黄色与青色水平带代表高密度强制市价单聚集区，往往成为短期价格磁吸目标。',
      tierTableTitle: '标准永续合约杠杆倍数强平距离参考',
      colLeverage: '杠杆倍数',
      colDistance: '距强平距离',
      colRole: '热力图作用',
      role100x: '日内高频插针与瞬间止损扫荡',
      role50x: '24小时核心流动性磁吸带',
      role25x: '波段反转池与连环强平触发区',
      role10x: '跨周级别宏观震荡边界',
      spotMargin: '现货杠杆',
      faqTitleGlobal: '清算热力图常见问题',
      faqTitleCoinSuffix: '清算热力图常见问答',
      coinGridTitle: '前100单币种专属清算热力图',
      colTicker: '币种',
      colCarryApr: '最高年化APR',
      colVenueSpread: '跨所费率差',
      colAsset: '资产',
      colTotalOi: '总未平仓 (OI)',
      colOiDelta: 'OI 24h 变化',
      colOiMcap: 'OI / 市值',
      colLsRatio: '多空比',
      colBias: '多空头寸倾向',
    },
    tokenDetail: {
      marketsCrumb: '市场',
      titleSuffix: '清算热力图与合约数据',
      telemetryTag: '永续合约与现货实时遥测',
      watchlisted: '已加自选',
      addWatchlist: '加入自选',
      fullLiqMap: '完整清算热力图',
      auditDex: '审计 DEX 流动性池',
      statMcapFdv: '流通市值 / FDV',
      statOi: '未平仓合约 (OI)',
      statFunding: '8h 平均费率',
      statLiq: '24h 清算总额',
      vol24h: '24h 成交额',
      lsRatio: '多空持仓比',
      perf7d: '7日涨跌幅',
      marketStructureTitle: '市场微观结构与各大交易所分布',
      colExchange: '交易所',
      colOi: '未平仓量',
      colFunding: '8h 费率',
      colApr: '年化APR',
      colLongPct: '多头比例',
      quickLiqTitle: '快速强平价格测算',
      longBtn: '做多',
      shortBtn: '做空',
      leverageLabel: '杠杆倍数',
      isolatedLiqPrice: '逐仓预估强平价',
      targetMcapTitle: '目标市值价格推演',
      projectedPrice: '目标推演价格',
      openMcapSim: '打开完整市值模拟器',
      faqTitleSuffix: '清算热力图与衍生品 FAQ',
      aboutSectionTitle: '项目简介与深度分析',
      aboutCoreOverview: '项目背景与生态定位',
      aboutDerivativesMicro: '衍生品微观结构与杠杆特征',
      aboutLiquidityMetrics: '实时流动性与情绪概况',
    },
    heatmapPage: {
      title: '加密货币与 Meme 流动性热力图',
      subtitle: '按流通市值、24小时成交额或未平仓合约实时可视化板块资金轮动与费率压力。',
      allCat: '全部',
      tileSizeLabel: '面积指标：',
      colorMetricLabel: '颜色指标：',
      sizeMcap: '流通市值',
      sizeVol: '24h 成交额',
      sizeOi: '未平仓合约',
      colorChange: '24h 涨跌幅',
      colorFunding: '8h 资金费率',
      colorOiDelta: '24h OI 变化',
      colorLiq: '24h 清算量',
      topMomentumTitle: '24小时最强动量榜',
      extremeFundingTitle: '8小时极端资金费率榜',
    },
    screener: {
      title: '多链 Meme 币实时 DEX 扫描器',
      subtitle: '通过 DexScreener 实时检索 Solana、Ethereum、Base 与 BSC 链上流动性池深度与买卖失衡率。',
      placeholder: '输入代币符号或合约地址...',
      searchBtn: '搜索 DEX',
      allChains: '全部公链',
      liveFeed: 'DexScreener 实时数据',
      cachedSnapshot: '缓存快照',
      noResults: '未找到匹配 "{query}" 的 DEX 池子，请尝试其他代币。',
      colPair: '交易对 / DEX',
      colPrice: '价格',
      col1h: '1h %',
      col24h: '24h %',
      colVol: '24h 成交额',
      colLiquidity: '池子流动性',
      colFdv: '全稀释估值 FDV',
      colBuysSells: '买入 / 卖出笔数',
      colActions: '操作',
      auditAction: '安全审计',
    },
    tools: {
      kicker: '8款高精度工具 · 合约风控与链上审计',
      title: '加密货币与永续合约专业计算器',
      subtitle: '专为永续风控、资金费率套利、仓位管理与链上 Meme 估值打造的计算工具组。',
      quantSuite: '量化执行套件',
      activeLabel: '可用工具',
      allCat: '全部',
      toolsCrumb: '计算工具',
      sideLong: '做多 Long',
      sideShort: '做空 Short',
      modeIsolated: '逐仓 Isolated',
      modeCross: '全仓 Cross',
      leverageLabel: '杠杆倍数',
      entryPriceUsd: '开仓价格 (USD)',
      contractQty: '合约数量 (币数)',
      crossMarginUsd: '全仓账户可用保证金 (USD)',
      mmrPct: '维持保证金率 (%)',
      estLiqPrice: '预估强平价格',
      distFromEntry: '距离开仓价幅度',
      posNotional: '仓位名义价值',
      initMarginReq: '所需初始保证金',
      maintMargin: '维持保证金',
      marginMode: '保证金模式',
      equityUsd: '账户总权益 (USD)',
      riskPerTrade: '单笔最大风险 (%)',
      stopLossUsd: '止损价格 (USD)',
      takeProfitUsd: '止盈目标价 (USD)',
      optimalPosSize: '最优开仓名义价值',
      tokenQty: '下单代币数量',
      maxRiskAtSl: '止损最大亏损额',
      slDistance: '止损空间百分比',
      projProfitTp: '止盈预期盈利',
      rrRatio: '盈亏比 R:R',
      exitPriceUsd: '平仓价格 (USD)',
      initMarginUsd: '投入本金保证金 (USD)',
      leverageX: '杠杆倍数 (x)',
      feePerSide: '单边手续费率 (%)',
      netRealizedPnl: '净实现盈亏 (PnL)',
      grossPnl: '毛利润',
      totalFees: '双边总手续费',
      breakEvenExit: '保本平仓价',
      tokenToSim: '待模拟代币',
      targetMcapBench: '对标市值标的',
      simPosSize: '模拟持仓金额 (USD)',
      priceAtTarget: '对标后预估单价',
      currentMcap: '当前市值',
      targetMcap: '目标市值',
      worthLabel: '持仓预期总值',
      buyTranches: '分批买入档位 (DCA)',
      addOrder: '添加档位',
      orderPricePrefix: '买入挂单价 #',
      amountUsd: '投入金额 (USD)',
      currentMktPrice: '当前市场价格 (USD)',
      blendedAvgEntry: '加权平均成本价',
      totalInvested: '累计总投入',
      totalTokensAcc: '累计获得代币数',
      unrealizedPnl: '当前浮动盈亏',
      rallyToBreakEven: '回本所需涨幅',
      fundingRate8h: '8小时资金费率 (%)',
      holdingDays: '持仓天数',
      roundTripFees: '现货+合约双边交易费率 (%)',
      annualCarryYield: '年化套利收益率 (APR)',
      per8hSettlement: '每8小时结算收益',
      dailyCashflow: '每日费率现金流',
      daySuffix: '天',
      grossPeriod: '周期毛收益',
      netAfterFees: '扣除手续费后净收益',
      feePayback: '手续费回本周期',
      daysSuffix: '天',
      initDepositUsd: '初始流动性资金 (USD)',
      tokenAChange: '目标代币价格变化 (%)',
      quoteChange: '配对币 (SOL/ETH) 价格变化 (%)',
      poolFeeApr: '流动性池手续费 APR (%)',
      daysInPool: '质押天数',
      ilVsHodl: '无常损失 (对比纯持币)',
      pureHodlVal: '纯持币 HODL 价值',
      lpValBeforeFees: 'LP 价值（未计手续费）',
      estFeeYield: '预期手续费收益',
      netLpVal: 'LP 净总价值（含手续费）',
      dexAuditPlaceholder: '输入代币符号或合约地址（如 PEPE, WIF, 0x...）',
      runDexAudit: '开始链上 DEX 审计',
      auditingMsg: '正在检查链上池子深度与买卖订单比...',
      auditedPool: '已审计核心交易池',
      liquidityLabel: '池子流动性',
      liqFdvRatio: '流动性 / FDV 深度比',
      healthyPool: '相对于当前估值，池子流动性健康。',
      thinPool: '流动性相对 FDV 偏薄 — 存在较高滑点风险。',
      volLiqOrderBalance: '24h 成交量/流动性与买卖比',
      buysLabel: '买单',
      sellsLabel: '卖单',
    },
    academy: {
      backToAcademy: '返回研报学院',
      faqTitle: '常见问题解答',
      glossaryTitle: '加密衍生品与 DEX 术语词典',
      glossarySubtitle: '涵盖未平仓合约、资金费率、强平瀑布与链上流动性核心公式及实战案例。',
      glossaryPlaceholder: '搜索专业术语...',
      glossaryAll: '全部',
      exampleLabel: '实战案例',
      hubKicker: '量化策略指南 · 强平机制 · 链上风险',
      hubTitle: 'MemeTrack 投研与合约学院',
      hubSubtitle: '深度解析如何解读清算热力图、捕获资金费率套利及识别 DEX 池子隐患。',
      openGlossaryBtn: '浏览术语词典 (12条)',
      playbooksSuffix: '篇研报',
      glossaryEntriesSuffix: '个词条',
      readGuideCta: '阅读全文 →',
    },
    footer: {
      tagline:
        'memetrack.fun — 专为加密与 Meme 衍生品交易员打造的清算热力图、资金费率矩阵与链上风控终端。',
      colMarkets: '市场与合约数据',
      colTools: '专业计算工具',
      colTokens: '热门索引币种',
      colAcademy: '学院与词典',
      copyright: '行情数据源自 CoinGecko、Binance、Alternative.me 及 DexScreener 公开接口。',
      disclaimer: '仅供信息参考与量化分析使用，不构成任何投资建议。',
    },
    categories: {
      Majors: '主流币种',
      'Solana Memes': 'Solana Meme',
      'ETH Memes': '以太坊 Meme',
      'Base & Multi': 'Base 与多链',
      'Alt L1': '新兴公链 L1',
      'DeFi & AI': 'DeFi 与 AI',
      'Layer 2': '二层网络 L2',
    },
    seo: {
      homeTitle: 'MemeTrack — 加密清算热力图、资金费率与交易计算终端',
      homeDesc: '实时追踪加密合约清算热力图、TraderMap矩形图、资金费率矩阵、DEX扫描及8款交易计算器。',
      heatmapTitle: '加密与 Meme 流动性热力图 — TraderMap | MemeTrack',
      heatmapDesc: '按市值、成交量与未平仓合约比例展示实时加密货币市场热力图。',
      liqGlobalTitle: '加密货币清算热力图 — BTC, ETH, SOL 与前100实时图谱 | MemeTrack',
      liqGlobalDesc: '实时2D清算热力图，精准定位前100永续合约的 10x–100x 强平磁吸区。',
      liqCoinTitle: '{name} ({sym}) 清算热力图、强平簇与实时深度 | MemeTrack',
      liqCoinDesc: '{name} ({sym}) 现价 {price} 实时2D清算热力图，查看 {liq} 清算规模与 {oi} 未平仓合约。',
      fundingTitle: '前100永续合约资金费率与套利矩阵 | MemeTrack',
      fundingDesc: '对比 Binance、Bybit、OKX、Bitget 与 Hyperliquid 的8小时资金费率与年化收益。',
      oiTitle: '前100加密货币未平仓合约 (OI) 与多空比追踪 | MemeTrack',
      oiDesc: '追踪全网未平仓量变化、OI/市值占比及各大交易所多空偏向。',
      screenerTitle: '多链 Meme 币实时 DEX 扫描器 | MemeTrack',
      screenerDesc: '扫描 Solana、Ethereum 与 Base 上的 Raydium、Uniswap 与 Aerodrome 实时池子。',
      toolsTitle: '8款专业加密货币与永续合约计算器 | MemeTrack',
      toolsDesc: '免费提供强平价、仓位计算、PnL收益率、市值对比、DCA定投、费率套利及无常损失工具。',
      tokenTitle: '{name} ({sym}) 清算热力图、实时行情与合约分析 | MemeTrack',
      tokenDesc: '查看 {name} ({sym}) 的清算热力图密集区、未平仓量、8h费率及深度百科介绍。',
      glossaryTitle: '加密衍生品、未平仓合约与 DEX 术语词典 | MemeTrack',
      glossaryDesc: '全面掌握未平仓合约、资金费率、强平瀑布、FDV 与无常损失公式。',
      academyTitle: 'MemeTrack 投研学院 — 永续合约与链上风控指南',
      academyDesc: '深入学习清算热力图交易法则、资金费率套利与 DEX 防骗分析。',
    },
  },

  ja: {
    nav: {
      terminalGroup: 'ターミナル',
      derivativesGroup: 'デリバティブ & DEX',
      suiteGroup: 'ツール & リサーチ',
      overview: 'マーケット概要',
      liqHeatmap: '清算ヒートマップ',
      treemap: '流動性ツリーマップ',
      fundingMatrix: '資金調達率マトリクス',
      openInterest: '建玉 (OI)',
      dexScreener: 'リアルタイムDEX検索',
      calculators: 'トレード計算機',
      academy: 'リサーチアカデミー',
      glossary: '専門用語集',
      watchlist: 'ウォッチリスト',
      workspace: 'ワークスペース',
      searchPlaceholder: '100+ 銘柄・ツールを検索...',
      liqMapCta: '清算マップ',
      refreshAria: '最新データに更新',
      themeAria: 'テーマ切り替え',
      langLabel: '言語',
      closeSidebar: 'メニューを閉じる',
      openSidebar: 'ナビゲーションを開く',
      typeLiqMap: '清算マップ',
      typeToken: 'トークン',
      typeTool: 'ツール',
      typeGuide: 'ガイド',
    },
    hero: {
      kickerSuffix: '無期限先物 · 2D清算マップ · マルチ取引所分析',
      title: '機関投資家レベルの仮想通貨清算ヒートマップ & 流動性ターミナル',
      subtitle:
        'Binance、Bybit、OKX、Bitget、Hyperliquidにおける10x–100xレバレッジの清算クラスター、実板厚、資金調達率のスプレッドをリアルタイムで可視化。',
      ctaPrimary: '清算ヒートマップを開く',
      ctaSecondary: '8種類のリスク計算機',
      activeFocus: '選択中のコントラクト',
      inspectPrefix: '詳細分析:',
      kpiLiq24h: '24時間 強制ロスカット総額',
      kpiLongPct: 'ロング',
      kpiOi: '総建玉 (Open Interest)',
      kpiMcapPct: '時価総額比',
      kpiFunding: 'OI加重 8時間資金調達率',
      kpiApr: '年率APR',
      kpiSentiment: '恐怖・強欲指数',
    },
    canvas: {
      allExchanges: '全取引所',
      thermalClassic: '配色：クラシック',
      thermalCyan: '配色：シアン',
      perpSuffix: 'USDT 無期限',
      spotLabel: '現物価格',
      liveKlines: 'Binance リアルタイム足',
      modeledFeed: 'モデル推計 OHLC',
      shortMagnet: 'ショート清算帯',
      longMagnet: 'ロング清算帯',
      rendering: '清算ヒートマップを描画中...',
      priceLevel: '価格帯',
      shortLiqPool: 'ショート清算プール',
      longLiqPool: 'ロング清算プール',
      selectCoinAria: '上位100銘柄からヒートマップ対象を選択',
      exchangeScopeAria: '取引所フィルター',
    },
    orderbook: {
      depthTitle: 'リアルタイム板情報',
      loading: '読み込み中...',
      snapshotVenue: '板スナップショット',
      priceLevel: '価格帯',
      restingSize: '注文規模',
      spread: 'スプレッド',
      bids: '買い板',
      asks: '売り板',
    },
    treemap: {
      hoverPrompt: 'タイルにカーソルを合わせると指標が表示され、クリックで銘柄別詳細へ移動します。',
      marketsIndexed: '銘柄収録',
      price: '価格',
      change24h: '24h比',
      oi: '建玉',
      funding: 'FR',
      liq24h: '24h清算',
      volLabel: '出来高',
      mcapLabel: '時価総額',
      oiLabel: 'OI',
      changeLabel: '24h%',
      oiDeltaLabel: 'OI Δ',
    },
    home: {
      bentoTreemap: '流動性ツリーマップ',
      bentoExchanges: '取引所別 OI シェア',
      bentoLiquidations: '24h 清算ランキング',
      shareSuffix: 'シェア',
      longLabel: 'ロング',
      shortLabel: 'ショート',
      avgLabel: '平均',
      openInterestLabel: '建玉 (Open Interest)',
      funding8hLabel: '8h 資金調達率',
      lsRatioLabel: 'ロング/ショート比率',
      openCoinLiqHeatmap: '清算ヒートマップ →',
      fullTokenMetrics: '詳細データを見る',
      visualCard1Kicker: '清算エンジン',
      visualCard1Title: '2D 清算ヒートマップ解析',
      visualCard1Desc: '100銘柄以上の現在値上下に溜まったレバレッジ清算帯を瞬時に把握。',
      visualCard2Kicker: 'キャリー & FR',
      visualCard2Title: '取引所間ファンディング裁定',
      visualCard2Desc: '主要5取引所の8時間資金調達率差と年率利回り(APR)を比較。',
      visualCard3Kicker: 'DEX オンチェーン監査',
      visualCard3Title: 'DEX 流動性・リスク監査ツール',
      visualCard3Desc: 'Raydium、Uniswap、Aerodromeのプール厚とウォッシュ取引を自動検査。',
      matrixTitle: '仮想通貨・ミームコイン デリバティブ一覧',
      filterPlaceholder: '100+ 銘柄を検索...',
      allLabel: 'すべて',
      memecoinsLabel: 'ミーム',
      watchlistLabel: 'お気に入り',
      topPrefix: '上位',
      colContract: '銘柄',
      colPrice: 'マーク価格',
      col24h: '24h %',
      colMcap: '時価総額',
      colVol: '24h 出来高',
      colOi: '建玉 (OI)',
      colFunding: '8h FR',
      colLs: 'L/S 比',
      colLiq: '24h 清算',
      col7d: '7日推移',
      toolsSectionTitle: 'トレード・リスク計算ツール',
      all8Tools: '全8ツール →',
      playbooksTitle: '戦略プレイブック',
      academyCta: 'アカデミー →',
      directoryTitle: '清算ヒートマップ & 銘柄ディレクトリ',
      indexedContractsSuffix: 'コントラクト収録',
    },
    derivatives: {
      liqGlobalTitle: '仮想通貨 清算ヒートマップ — 上位100銘柄 リアルタイム分布',
      liqCoinTitleSuffix: '清算ヒートマップ — 10x–100x クラスター',
      fundingTitle: '上位100 資金調達率・裁定取引マトリクス',
      oiTitle: '上位100 建玉 (OI) & ロング・ショート比率',
      liqGlobalDesc: 'ビットコイン、イーサリアム、ソラナ、ミームコイン等100銘柄の10x–100x清算帯を追跡する2Dヒートマップ。',
      liqCoinDescTemplate: '{sym}/USDT 現在値 {price} · 建玉 {oi} · 主要取引所 24時間清算 {liq}。',
      fundingDesc: 'Binance、Bybit、OKX、Bitget、Hyperliquidの8時間資金調達率と年率APRを比較。',
      oiDesc: '100銘柄以上の建玉推移、OI対時価総額比、ロング/ショート傾きを監視。',
      tabLiq: '清算ヒートマップ',
      tabFunding: '資金調達率',
      tabOi: '建玉 (OI)',
      liq24hLabel: '24h 清算額',
      openFullAnalysis: '詳細分析を開く →',
      cumMapTitle: '累積清算マップ（現値 ±12% プロファイル）',
      cumMapDesc: '左の赤バーは下値のロング清算帯、右の緑バーは上値のショートスクイーズ燃料を示します。',
      longLiqLegend: 'ロング清算',
      shortLiqLegend: 'ショート清算',
      markLabel: '現在値',
      hoverBandPrompt: '上のバーにカーソルを合わせると、発動価格・レバレッジ・金額規模が表示されます。',
      triggerLabel: '発動価格',
      tierLabel: 'レバレッジ帯',
      poolLabel: 'プール規模',
      longFlush: 'ロング投げ',
      shortSqueeze: '踏み上げ',
      leaderboardTitle: '銘柄別 24時間清算ランキング',
      searchCoinPlaceholder: '銘柄を検索...',
      colClickContract: '銘柄（クリックでマップ表示）',
      colTotalLiq: '24h 清算計',
      colLongLiq: 'ロング清算',
      colShortLiq: 'ショート清算',
      colLiqOi: '清算 / OI %',
      colPage: 'ページ',
      heatmapLink: '指標 →',
      pillarTitle: '清算ヒートマップとは？なぜ流動性スイープを予測できるのか',
      pillarBody:
        '清算ヒートマップは主要取引所のレバレッジポジションが強制ロスカットされる価格帯を可視化します。明るい黄色やシアンの水平帯は強制成行注文が集中するマグネットゾーンとして機能します。',
      tierTableTitle: 'レバレッジ倍率別の標準ロスカット距離',
      colLeverage: 'レバレッジ',
      colDistance: '清算までの距離',
      colRole: 'マップ上の役割',
      role100x: '日中スキャルピングのヒゲ・即時スイープ対象',
      role50x: '24時間サイクルの主要マグネット帯',
      role25x: 'スイング反転・連鎖ロスカットの起点',
      role10x: '数週間規模のマクロレンジ境界',
      spotMargin: '現物信用',
      faqTitleGlobal: '清算ヒートマップ よくある質問',
      faqTitleCoinSuffix: '清算ヒートマップ FAQ',
      coinGridTitle: '銘柄別 専用清算ヒートマップ',
      colTicker: 'ティッカー',
      colCarryApr: '最大年率APR',
      colVenueSpread: '取引所間スプレッド',
      colAsset: '銘柄',
      colTotalOi: '総建玉 (OI)',
      colOiDelta: 'OI 24h比',
      colOiMcap: 'OI / 時価総額',
      colLsRatio: 'L/S 比',
      colBias: 'ロング・ショート偏り',
    },
    tokenDetail: {
      marketsCrumb: 'マーケット',
      titleSuffix: '清算ヒートマップ & デリバティブ指標',
      telemetryTag: '無期限先物・現物テレメトリー',
      watchlisted: '登録済み',
      addWatchlist: 'ウォッチリストに追加',
      fullLiqMap: '専用清算ヒートマップへ',
      auditDex: 'DEXプールを監査',
      statMcapFdv: '時価総額 / FDV',
      statOi: '建玉 (OI)',
      statFunding: '8h 平均FR',
      statLiq: '24h 清算額',
      vol24h: '24h 出来高',
      lsRatio: 'L/S 比率',
      perf7d: '7日間騰落率',
      marketStructureTitle: '取引所別の市場構造データ',
      colExchange: '取引所',
      colOi: '建玉 (OI)',
      colFunding: '8h FR',
      colApr: '年率APR',
      colLongPct: 'ロング比率',
      quickLiqTitle: 'クイック清算価格チェック',
      longBtn: 'ロング',
      shortBtn: 'ショート',
      leverageLabel: 'レバレッジ',
      isolatedLiqPrice: '分離マージン清算価格',
      targetMcapTitle: '時価総額比較シミュレーター',
      projectedPrice: '想定価格',
      openMcapSim: '詳細シミュレーターを開く',
      faqTitleSuffix: '清算ヒートマップ & 先物 FAQ',
      aboutSectionTitle: 'プロジェクト解説と市場分析',
      aboutCoreOverview: '概要とエコシステムでの役割',
      aboutDerivativesMicro: 'デリバティブ構造とレバレッジ特性',
      aboutLiquidityMetrics: 'リアルタイム流動性・センチメント概要',
    },
    heatmapPage: {
      title: '仮想通貨・ミームコイン 流動性ヒートマップ',
      subtitle: '時価総額・出来高・建玉のサイズ別にセクター間の資金循環と資金調達率圧力を可視化。',
      allCat: 'すべて',
      tileSizeLabel: '面積基準:',
      colorMetricLabel: '色指標:',
      sizeMcap: '時価総額',
      sizeVol: '24h 出来高',
      sizeOi: '建玉 (OI)',
      colorChange: '24h 騰落率',
      colorFunding: '8h 資金調達率',
      colorOiDelta: '24h OI変化',
      colorLiq: '24h 清算額',
      topMomentumTitle: '24時間 急騰モメンタム上位',
      extremeFundingTitle: '8時間 極端な資金調達率',
    },
    screener: {
      title: 'マルチチェーン DEX リアルタイム検索',
      subtitle: 'Solana、Ethereum、Base、BSCのライブプールをDexScreener経由で検索し、流動性や売買バランスを確認。',
      placeholder: 'シンボルまたはコントラクトアドレス...',
      searchBtn: 'DEX検索',
      allChains: '全チェーン',
      liveFeed: 'DexScreener ライブ',
      cachedSnapshot: 'キャッシュ表示',
      noResults: '「{query}」に一致するプールが見つかりません。',
      colPair: 'ペア / DEX',
      colPrice: '価格',
      col1h: '1h %',
      col24h: '24h %',
      colVol: '24h 出来高',
      colLiquidity: '流動性',
      colFdv: 'FDV',
      colBuysSells: '買い / 売り回数',
      colActions: '操作',
      auditAction: '監査',
    },
    tools: {
      kicker: '8種類の精密計算機 · リスク管理 & オンチェーン監査',
      title: '仮想通貨・無期限先物 トレード計算ツール',
      subtitle: '無期限先物の資金管理、資金調達率アービトラージ、DEX流動性評価のための8つのツール。',
      quantSuite: 'クオンツ計算スイート',
      activeLabel: '稼働中',
      allCat: 'すべて',
      toolsCrumb: 'ツール',
      sideLong: 'ロング',
      sideShort: 'ショート',
      modeIsolated: '分離',
      modeCross: 'クロス',
      leverageLabel: 'レバレッジ',
      entryPriceUsd: 'エントリー価格 (USD)',
      contractQty: 'コントラクト数量 (トークン)',
      crossMarginUsd: 'クロス証拠金残高 (USD)',
      mmrPct: '維持証拠金率 (%)',
      estLiqPrice: '予想清算価格',
      distFromEntry: '建値からの距離',
      posNotional: 'ポジション想定元本',
      initMarginReq: '必要当初証拠金',
      maintMargin: '維持証拠金',
      marginMode: 'マージンモード',
      equityUsd: '口座資金 (USD)',
      riskPerTrade: '1回あたり許容リスク (%)',
      stopLossUsd: '損切り価格 (USD)',
      takeProfitUsd: '利確目標価格 (USD)',
      optimalPosSize: '適正ポジションサイズ',
      tokenQty: '発注数量',
      maxRiskAtSl: '最大損失額 (損切り時)',
      slDistance: '損切り幅',
      projProfitTp: '目標利益 (利確時)',
      rrRatio: 'リスクリワード比',
      exitPriceUsd: '決済価格 (USD)',
      initMarginUsd: '証拠金投入額 (USD)',
      leverageX: 'レバレッジ (倍)',
      feePerSide: '片道手数料 (%)',
      netRealizedPnl: '純確定損益 (PnL)',
      grossPnl: '粗利益',
      totalFees: '往復手数料合計',
      breakEvenExit: '損益分岐決済価格',
      tokenToSim: '検証するトークン',
      targetMcapBench: '比較対象の時価総額',
      simPosSize: '保有想定額 (USD)',
      priceAtTarget: '到達時の想定価格',
      currentMcap: '現在時価総額',
      targetMcap: '目標時価総額',
      worthLabel: '評価額予測',
      buyTranches: '分割購入注文 (DCA)',
      addOrder: '注文を追加',
      orderPricePrefix: '指値価格 #',
      amountUsd: '購入金額 (USD)',
      currentMktPrice: '現在市場価格 (USD)',
      blendedAvgEntry: '平均取得単価',
      totalInvested: '総投資額',
      totalTokensAcc: '保有トークン合計',
      unrealizedPnl: '含み損益',
      rallyToBreakEven: '損益分岐までの必要上昇率',
      fundingRate8h: '8時間資金調達率 (%)',
      holdingDays: '保有日数',
      roundTripFees: '現物+先物 往復手数料 (%)',
      annualCarryYield: '年率キャリー利回り (APR)',
      per8hSettlement: '8時間ごとの受取額',
      dailyCashflow: '1日あたりキャッシュフロー',
      daySuffix: '日',
      grossPeriod: '期間総収益',
      netAfterFees: '手数料控除後純益',
      feePayback: '手数料回収日数',
      daysSuffix: '日',
      initDepositUsd: '初期流動性預入額 (USD)',
      tokenAChange: '対象トークン価格変動 (%)',
      quoteChange: 'ペア基軸通貨 (SOL/ETH) 変動 (%)',
      poolFeeApr: 'プール手数料 APR (%)',
      daysInPool: '預入日数',
      ilVsHodl: 'インパーマネントロス (HODL比)',
      pureHodlVal: 'ガチホ (HODL) 評価額',
      lpValBeforeFees: 'LP評価額（手数料前）',
      estFeeYield: '予想手数料収入',
      netLpVal: 'LP純評価額（手数料込）',
      dexAuditPlaceholder: 'シンボルまたはコントラクトアドレスを入力 (例: PEPE, WIF, 0x...)',
      runDexAudit: 'DEX 監査を実行',
      auditingMsg: 'オンチェーンの流動性深度と売買比率を解析中...',
      auditedPool: '監査対象の主要プール',
      liquidityLabel: '流動性',
      liqFdvRatio: '流動性 / FDV 比率',
      healthyPool: '評価額に対して健全な流動性プールです。',
      thinPool: 'FDVに対して流動性が薄く、スリッページに注意が必要です。',
      volLiqOrderBalance: '24h 出来高/流動性 & 注文バランス',
      buysLabel: '買い',
      sellsLabel: '売り',
    },
    academy: {
      backToAcademy: 'アカデミーに戻る',
      faqTitle: 'よくある質問',
      glossaryTitle: '仮想通貨デリバティブ・DEX用語集',
      glossarySubtitle: '建玉、資金調達率、清算カスケード、インパーマネントロスの定義と数式を網羅。',
      glossaryPlaceholder: '用語を検索...',
      glossaryAll: 'すべて',
      exampleLabel: '実例',
      hubKicker: 'クオンツ戦略 · 清算メカニズム · オンチェーンリスク',
      hubTitle: 'MemeTrack リサーチ・デリバティブ学院',
      hubSubtitle: '清算ヒートマップの読み方、FR裁定取引、DEXプール安全検証の体系的ガイド。',
      openGlossaryBtn: '用語集を見る (12語)',
      playbooksSuffix: '本のガイド',
      glossaryEntriesSuffix: '用語収録',
      readGuideCta: '記事を読む →',
    },
    footer: {
      tagline:
        'memetrack.fun — 仮想通貨とミームコインのための清算ヒートマップ、資金調達率マトリクス、DEX監査プラットフォーム。',
      colMarkets: 'マーケット & 先物',
      colTools: 'トレード計算機',
      colTokens: '主要銘柄',
      colAcademy: 'アカデミー & 用語集',
      copyright: '市場データはCoinGecko・Binance・Alternative.me・DexScreenerの公開APIを使用しています。',
      disclaimer: '情報提供および分析を目的としており、投資助言ではありません。',
    },
    categories: {
      Majors: '主要銘柄',
      'Solana Memes': 'Solana ミーム',
      'ETH Memes': 'ETH ミーム',
      'Base & Multi': 'Base・マルチチェーン',
      'Alt L1': '新興 L1',
      'DeFi & AI': 'DeFi・AI',
      'Layer 2': 'レイヤー2',
    },
    seo: {
      homeTitle: 'MemeTrack — 仮想通貨清算ヒートマップ & デリバティブ分析',
      homeDesc: 'リアルタイムの清算ヒートマップ、流動性マップ、資金調達率、DEXスキャナー、8種類の計算ツールを提供。',
      heatmapTitle: '仮想通貨・ミームコイン流動性ヒートマップ | MemeTrack',
      heatmapDesc: '時価総額、出来高、建玉に応じた仮想通貨のリアルタイムヒートマップ。',
      liqGlobalTitle: '仮想通貨 清算ヒートマップ — 上位100銘柄ライブ分布 | MemeTrack',
      liqGlobalDesc: 'BTC・ETH・SOL・ミームコインの10x–100x清算帯を可視化する2D清算ヒートマップ。',
      liqCoinTitle: '{name} ({sym}) 清算ヒートマップ & 板情報 | MemeTrack',
      liqCoinDesc: '{name} ({sym}) 現在値 {price} の2D清算マップ。{liq} 清算総額と {oi} 建玉を確認。',
      fundingTitle: '上位100 無期限先物 資金調達率マトリクス | MemeTrack',
      fundingDesc: '主要5取引所の8時間資金調達率と年率APRスプレッドを比較。',
      oiTitle: '上位100 建玉 (OI) & ロング・ショート比率 | MemeTrack',
      oiDesc: '100銘柄以上の建玉推移と取引所別ロング・ショート比率を監視。',
      screenerTitle: 'マルチチェーン DEX リアルタイム検索 | MemeTrack',
      screenerDesc: 'Solana・Ethereum・BaseのRaydium/Uniswapプールをリアルタイム検索。',
      toolsTitle: '8種類のプロ向け仮想通貨・先物計算ツール | MemeTrack',
      toolsDesc: '清算価格、適正ロット、PnL ROE、時価総額比較、DCA、FR裁定、IL計算を無料で提供。',
      tokenTitle: '{name} ({sym}) 清算ヒートマップ・価格・解説 | MemeTrack',
      tokenDesc: '{name} ({sym}) の清算帯、建玉、資金調達率およびプロジェクト解説ページ。',
      glossaryTitle: '仮想通貨デリバティブ・建玉・DEX用語集 | MemeTrack',
      glossaryDesc: '建玉、資金調達率、強制ロスカット連鎖、FDV、無常損失を数式付きで解説。',
      academyTitle: 'MemeTrack アカデミー — 先物・DEX戦略ガイド',
      academyDesc: '清算ヒートマップ攻略やFR裁定、DEX詐欺回避のための実践リサーチ集。',
    },
  },
};

export function getT(lang: Language): UiTranslations {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}
