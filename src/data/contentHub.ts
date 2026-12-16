import { GlossaryTerm, GuideArticle, ToolMeta } from '../types/market';

export const TOOLS_CATALOG: ToolMeta[] = [
  {
    slug: 'liquidation-calculator',
    title: 'Crypto Liquidation Price Calculator',
    titleTr: 'Kripto Likidasyon Fiyatı Hesaplayıcı',
    shortTitle: 'Liquidation Calc',
    category: 'Futures Risk',
    description:
      'Calculate exact isolated and cross-margin liquidation levels for Long and Short perpetual contracts across 1x–125x leverage.',
    descriptionTr:
      'Long ve Short vadeli işlemler için 1x–125x kaldıraçta kesin izole ve çapraz marjin likidasyon seviyelerini hesaplayın.',
    formulaLabel: 'Liq = Entry × (1 ± (1 / Lev - MMR))',
  },
  {
    slug: 'position-size-calculator',
    title: 'Position Size & Risk-Reward Calculator',
    titleTr: 'Pozisyon Büyüklüğü ve Risk/Ödül Hesaplayıcı',
    shortTitle: 'Position Size',
    category: 'Risk Management',
    description:
      'Determine optimal contract notional, token quantity, and R:R ratio based on fixed account equity risk percentage and stop-loss distance.',
    descriptionTr:
      'Kasa risk yüzdenize ve stop-loss mesafenize göre ideal kontrat büyüklüğünü, token adedini ve Risk/Ödül oranını belirleyin.',
    formulaLabel: 'Size = (Equity × Risk%) / |Entry - SL|',
  },
  {
    slug: 'pnl-calculator',
    title: 'Perpetual Futures PnL & ROE Calculator',
    titleTr: 'Vadeli İşlem Kar/Zarar (PnL) ve ROE Hesaplayıcı',
    shortTitle: 'PnL & ROE',
    category: 'Performance',
    description:
      'Compute net realized profit, return on equity (ROE %), maker/taker exchange fees, and exact break-even exit price.',
    descriptionTr:
      'Maker/Taker borsa komisyonları dahil net kar/zarar, özsermaye getirisi (ROE %) ve başabaş (break-even) fiyatını hesaplayın.',
    formulaLabel: 'Net PnL = (Exit - Entry) × Qty - Fees',
  },
  {
    slug: 'market-cap-comparator',
    title: 'Memecoin Market Cap Comparison Simulator',
    titleTr: 'Memecoin Piyasa Değeri Karşılaştırma Simülatörü',
    shortTitle: 'Market Cap Sim',
    category: 'Valuation',
    description:
      'Simulate target token price and upside multiple if PEPE, WIF, BONK, or POPCAT reached the market cap of DOGE, SHIB, SOL, or BTC.',
    descriptionTr:
      'PEPE, WIF, BONK veya POPCAT gibi tokenların DOGE, SHIB, SOL veya BTC piyasa değerine ulaşması halinde hedef fiyatını simüle edin.',
    formulaLabel: 'Target Price = Price_A × (MCap_B / MCap_A)',
  },
  {
    slug: 'dca-calculator',
    title: 'DCA & Average Entry Price Calculator',
    titleTr: 'Kademeli Alım (DCA) ve Ortalama Maliyet Hesaplayıcı',
    shortTitle: 'DCA Average',
    category: 'Portfolio',
    description:
      'Plan multi-tranche limit buy ladders to calculate your blended cost basis, total deployed capital, and recovery percentage needed.',
    descriptionTr:
      'Çoklu kademeli alım emirleriyle ortalama giriş maliyetinizi, toplam sermayeyi ve başabaş için gereken yükseliş yüzdesini görün.',
    formulaLabel: 'Avg = Σ(Price_i × Qty_i) / ΣQty_i',
  },
  {
    slug: 'funding-fee-calculator',
    title: 'Funding Fee & Carry Arbitrage Calculator',
    titleTr: 'Fonlama Maliyeti ve Arbitraj Getiri Hesaplayıcı',
    shortTitle: 'Funding Fee',
    category: 'Derivatives',
    description:
      'Project 8-hour funding payments, cumulative holding drag, and delta-neutral spot-perp carry arbitrage annualized APR.',
    descriptionTr:
      '8 saatlik fonlama kesintilerini, toplam taşıma maliyetini ve delta-nötr spot-vadeli arbitraj yıllık getirisini (APR) hesaplayın.',
    formulaLabel: 'APR = Rate_8h × 3 × 365',
  },
  {
    slug: 'impermanent-loss-calculator',
    title: 'DEX LP Impermanent Loss Simulator',
    titleTr: 'DEX Likidite Havuzu Geçici Kayıp (IL) Simülatörü',
    shortTitle: 'Impermanent Loss',
    category: 'DeFi & DEX',
    description:
      'Compare constant-product AMM liquidity pool returns against pure HODL across arbitrary memecoin price divergence scenarios.',
    descriptionTr:
      'Raydium veya Uniswap likidite havuzlarındaki geçici kaybı (IL) ve havuz APR getirisini elde tutma (HODL) stratejisiyle kıyaslayın.',
    formulaLabel: 'IL = 2√k / (1 + k) - 1',
  },
  {
    slug: 'token-safety-checklist',
    title: 'On-Chain DEX Liquidity & Wash-Volume Auditor',
    titleTr: 'Zincir Üstü DEX Likidite ve Hacim Risk Analizörü',
    shortTitle: 'DEX Auditor',
    category: 'On-Chain Security',
    description:
      'Inspect live DexScreener liquidity depth, Liq/FDV health ratio, buy-to-sell transaction balance, and slippage stress score.',
    descriptionTr:
      'Canlı DexScreener verisiyle likidite derinliği, Likidite/FDV sağlığı, alım/satım dengesi ve sahte hacim riskini anında denetleyin.',
    formulaLabel: 'Health = (Liq_USD / FDV) & Buy/Sell Ratio',
  },
];

export const GUIDES_CATALOG: GuideArticle[] = [
  {
    slug: 'liquidation-heatmap-strategy',
    title: 'How to Read Crypto Liquidation Heatmaps Like a Market Maker',
    titleTr: 'Kripto Likidasyon Isı Haritaları Piyasa Yapıcı Gibi Nasıl Okunur?',
    category: 'Derivatives',
    readTime: '6 min read',
    publishedAt: 'December 2026',
    summary:
      'Learn why price magnets gravitate toward high-density 25x–100x leverage pockets and how to avoid getting swept in stop hunts on PEPE, WIF, and BTC.',
    summaryTr:
      'Fiyatların neden yoğun 25x–100x kaldıraç ceplerine çekildiğini ve stop avlarına yakalanmadan likidasyon kümelerini nasıl yorumlayacağınızı öğrenin.',
    sections: [
      {
        heading: 'Why Liquidation Clusters Act as Liquidity Magnets',
        headingTr: 'Likidasyon Kümeleri Neden Likidite Mıknatısı Gibi Çalışır?',
        body: [
          'In perpetual futures markets, leveraged traders place predictable stop-loss and forced liquidation orders at fixed mathematical distances from popular swing highs and lows. A cluster of 50x longs entered at $95,000 BTC creates a dense pool of forced market sell orders roughly 1.6% below entry.',
          'Large liquidity providers and momentum algorithms require counter-party volume to fill size without excessive slippage. Sweeping a liquidation pocket delivers instantaneous forced market orders, creating the classic long wick reversal seen across memecoin perpetuals.',
        ],
        bodyTr: [
          'Vadeli işlem piyasalarında kaldıraçlı yatırımcılar, belirgin destek ve direnç bölgelerinin hemen altına veya üstüne matematiksel olarak tahmin edilebilir likidasyon emirleri yığar. Örneğin 50x long pozisyonlar girişin yaklaşık %1.6 altında yoğun zorunlu satış havuzu oluşturur.',
          'Büyük piyasa yapıcılar yüksek hacimli emirlerini minimum kaymayla (slippage) doldurmak için bu zorunlu emir havuzlarına ihtiyaç duyar. Likidasyon bölgesinin süpürülmesi sonrasında memecoinlerde sıkça görülen uzun fitilli dönüşler oluşur.',
        ],
      },
      {
        heading: 'Combining Open Interest Delta with Sweep Confirmation',
        headingTr: 'Açık Pozisyon (OI) Değişimini Likidasyon Teyidi ile Birleştirme',
        body: [
          'Never blindly fade a price spike just because a liquidation cluster sits overhead. Instead, monitor whether Open Interest drops sharply as price pierces the cluster. A steep OI drop confirms forced positions were flushed out rather than fresh directional breakout capital entering.',
          'When OI flushes while spot CVD holds steady or rises, mean-reversion entries carry significantly higher probability than chasing the wick.',
        ],
        bodyTr: [
          'Fiyat bir likidasyon kümesine yaklaştı diye körü körüne ters işlem açmayın. Fiyat o bölgeyi delerken Açık Pozisyon (OI) verisinin sert şekilde düşüp düşmediğini kontrol edin. OI düşüşü, yeni trend parası değil zorunlu tasfiye yaşandığını teyit eder.',
          'Vadeli OI temizlenirken spot alım hacmi güçlü kalıyorsa, fitil dönüşü işlemleri çok daha yüksek olasılık sunar.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do liquidation heatmaps show exact hidden limit orders?',
        a: 'No. Liquidation heatmaps model estimated forced liquidation bands based on exchange leverage tiers (10x, 25x, 50x, 100x) and open interest build-up at recent price levels.',
      },
      {
        q: 'Which timeframe works best for memecoin liquidation maps?',
        a: 'For high-volatility tokens like PEPE, WIF, and POPCAT, 24-hour and 72-hour liquidation horizons capture the active intraday leverage pockets most accurately.',
      },
    ],
  },
  {
    slug: 'funding-rate-arbitrage',
    title: 'Funding Rate Arbitrage: Capturing Delta-Neutral Yield in Memecoins',
    titleTr: 'Fonlama Oranı Arbitrajı: Memecoinlerde Delta-Nötr Getiri Stratejisi',
    category: 'Arbitrage',
    readTime: '5 min read',
    publishedAt: 'December 2026',
    summary:
      'How institutional desks harvest 30%–120% annualized APR by pairing spot holdings with short perpetual contracts during speculative meme manias.',
    summaryTr:
      'Spekülatif yükseliş dönemlerinde spot varlık ile short vadeli kontratı eşleştirerek yıllık %30–%120 arası delta-nötr getiri nasıl elde edilir?',
    sections: [
      {
        heading: 'The Mechanics of Perpetual Funding Payments',
        headingTr: 'Sürekli Vadeli (Perpetual) Fonlama Mekanizması',
        body: [
          'Unlike quarterly futures, perpetual swaps never expire. Exchanges anchor the perpetual mark price to the spot index via periodic funding transfers—typically settled every 8 hours on Binance, Bybit, and OKX, or every 1 hour on Hyperliquid.',
          'When retail demand aggressively bids up perpetuals above spot, funding turns positive: Longs pay Shorts. During memecoin mania, 8-hour rates on assets like PEPE, POPCAT, or SPX frequently exceed +0.03% (+32.8% APR) or even +0.10% (+109.5% APR).',
        ],
        bodyTr: [
          'Vadeli sürekli kontratların vade sonu yoktur; borsalar vadeli fiyatı spot endekse yakınsamak için genellikle 8 saatte bir (Hyperliquid üzerinde saatlik) fonlama ödemesi uygular.',
          'Alıcılar vadeli kontrata spotun üzerinde yoğun talep gösterdiğinde fonlama pozitife döner ve Long pozisyonlar Short pozisyonlara ödeme yapar. Memecoin rallilerinde 8 saatlik fonlama oranları +%0.03 (yıllık %32.8) ve üzerine çıkabilir.',
        ],
      },
      {
        heading: 'Constructing a Delta-Neutral Carry Position',
        headingTr: 'Delta-Nötr Carry Pozisyonu Kurulumu',
        body: [
          'To capture funding without directional price exposure, a desk buys $10,000 of spot SOL or PEPE and simultaneously opens a $10,000 1x short perpetual contract on the exchange offering the highest positive funding rate.',
          'Because +$10k spot and -$10k short cancel out price movement, the portfolio earns every 8-hour funding payout minus initial maker/taker execution fees. Always monitor margin buffer on the short leg so sharp upward wicks do not trigger premature liquidation.',
        ],
        bodyTr: [
          'Fiyat riski almadan fonlama geliri elde etmek için 10.000$ spot alım yapılırken eş zamanlı olarak en yüksek pozitif fonlama veren borsada 10.000$ 1x short pozisyon açılır.',
          'Spot ve short bacak birbirini sıfırladığı için portföy fiyat yönünden bağımsız fonlama geliri toplar. Short tarafta ani yükseliş fitillerine karşı yeterli teminat bırakılması kritiktir.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the biggest risk in funding rate arbitrage?',
        a: 'Rapid upward price spikes can liquidate an under-collateralized short leg before spot assets can be transferred as collateral, and funding rates can flip negative if sentiment cools rapidly.',
      },
      {
        q: 'How many days does it take to break even on trading fees?',
        a: 'At 0.05% round-trip taker fees (0.10% total across both legs) and +0.025% 8h funding (+0.075%/day), fees are recovered in roughly 1.5 days.',
      },
    ],
  },
  {
    slug: 'open-interest-divergences',
    title: 'Open Interest vs. Price Divergences: Spotting Exhaustion Tops',
    titleTr: 'Açık Pozisyon (OI) ve Fiyat Uyumsuzlukları: Tepe Dönüşlerini Yakalamak',
    category: 'Market Structure',
    readTime: '5 min read',
    publishedAt: 'November 2026',
    summary:
      'Interpret the four classic Price-OI regimes so you know whether a memecoin breakout is fueled by fresh institutional leverage or dying short covering.',
    summaryTr:
      'Dört temel Fiyat-Açık Pozisyon rejimini yorumlayarak bir yükselişin taze sermayeyle mi yoksa zayıflayan short kapamalarıyla mı oluştuğunu ayırt edin.',
    sections: [
      {
        heading: 'The Four Price & Open Interest Quadrants',
        headingTr: 'Dört Temel Fiyat ve Açık Pozisyon Matrisi',
        body: [
          'Price Up + OI Up: New leveraged longs are aggressively entering alongside spot demand—healthy trend expansion until funding overheats. Price Up + OI Down: The rally is driven primarily by short covering rather than fresh buyers, often signaling an imminent local stall.',
          'Price Down + OI Up: Aggressive new shorts are pressing the breakdown, creating coiled fuel for a violent short squeeze if support holds. Price Down + OI Down: Long capitulation and deleveraging, frequently marking bottoming zones.',
        ],
        bodyTr: [
          'Fiyat Artıyor + OI Artıyor: Trende taze kaldıraçlı alıcılar katılıyor; fonlama aşırı ısınana kadar güçlü trend sinyali. Fiyat Artıyor + OI Düşüyor: Yükseliş taze alımdan çok short kapamalarından kaynaklanıyor ve ivme kaybına işaret edebilir.',
          'Fiyat Düşüyor + OI Artıyor: Yeni short pozisyonlar açılıyor; destek kırılmazsa sert bir short squeeze yakıtı birikebilir. Fiyat Düşüyor + OI Düşüyor: Long tasfiyesi ve kaldıraç temizliği yaşanıyor; genellikle dip bölgelere yaklaşıldığını gösterir.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does Open Interest measure buying vs selling?',
        a: 'No. Every futures contract has both a buyer and a seller. Open Interest measures total active unsettled contracts; combining OI with price direction and funding reveals who is the aggressor.',
      },
    ],
  },
  {
    slug: 'memecoin-liquidity-cycles',
    title: 'Solana vs. Ethereum Memecoin Liquidity Cycles Explained',
    titleTr: 'Solana ve Ethereum Memecoin Likidite Döngüleri Nasıl İşler?',
    category: 'On-Chain DEX',
    readTime: '6 min read',
    publishedAt: 'November 2026',
    summary:
      'Understand capital rotation paths from BTC & SOL into Raydium mid-caps, Base L2 beta plays, and major CEX perpetual listings.',
    summaryTr:
      'Sermayenin BTC ve SOL üzerinden Raydium tokenlarına, Base L2 ekosistemine ve merkezi borsa vadeli listelemelerine nasıl aktığını inceleyin.',
    sections: [
      {
        heading: 'Velocity vs. Depth Across Chains',
        headingTr: 'Zincirler Arasında İşlem Hızı ve Havuz Derinliği',
        body: [
          'Solana dominates speculative velocity because sub-second finality and near-zero transaction fees allow retail participants to rotate across dozens of pairs daily. However, Solana DEX pools often exhibit higher slippage per $100k order than Tier-1 CEX order books.',
          'Ethereum and Base memecoins attract larger ticket sizes due to deeper stablecoin and ETH LP pairs, producing slower initial moves but more persistent multi-week trends.',
        ],
        bodyTr: [
          'Solana, saniye altı onay süreleri ve çok düşük işlem ücretleri sayesinde bireysel yatırımcıların günde onlarca parite arasında hızlı rotasyon yapmasını sağlar. Ancak DEX havuzları yüksek emirlerde daha fazla fiyat kayması yaşayabilir.',
          'Ethereum ve Base üzerindeki memecoinler daha derin LP havuzları sayesinde büyük sermayeyi çeker; başlangıçları daha yavaş olsa da haftalık trendleri daha kalıcı olabilir.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a healthy Liquidity-to-FDV ratio for a DEX memecoin?',
        a: 'Established mid-cap DEX tokens generally maintain at least 3% to 10% liquidity relative to FDV. Ratios below 1% signal extreme slippage and whale exit risk.',
      },
    ],
  },
  {
    slug: 'position-sizing-perps',
    title: 'Position Sizing & Leverage Math for High-Volatility Memecoins',
    titleTr: 'Yüksek Volatiliteli Memecoinlerde Pozisyon Büyüklüğü ve Kaldıraç Matematiği',
    category: 'Risk Management',
    readTime: '5 min read',
    publishedAt: 'October 2026',
    summary:
      'Why leverage does not determine your dollar risk—stop-loss distance and notional sizing do—and how to survive 20% intraday meme swings.',
    summaryTr:
      'Dolar riskinizi belirleyenin kaldıraç çarpanı değil stop-loss mesafesi ve pozisyon büyüklüğü olduğunu ve %20 gün içi dalgalanmalardan nasıl korunacağınızı öğrenin.',
    sections: [
      {
        heading: 'Decoupling Margin Leverage from Account Risk',
        headingTr: 'Kaldıraç Çarpanı ile Hesap Riskini Ayırmak',
        body: [
          'A trader with a $10,000 account risking 1.5% ($150) per trade on a 5% stop-loss should enter a $3,000 notional position ($150 / 0.05). Whether the exchange slider is set to 3x ($1,000 margin) or 10x ($300 margin), the dollar loss at the stop-loss remains $150—provided the liquidation price sits safely beyond the stop.',
          'Because memecoins regularly experience 8%–15% wicks, using leverage above 5x–10x on tight stops almost guarantees liquidation sweeps before the thesis plays out.',
        ],
        bodyTr: [
          '10.000$ kasaya sahip bir trader işlem başına %1.5 (150$) risk alıp %5 stop-loss koyduğunda toplam pozisyon büyüklüğü 3.000$ olmalıdır (150$ / 0.05). Borsa arayüzünde kaldıracın 3x veya 10x seçilmesi, likidasyon seviyesi stopun dışında kaldığı sürece stop anındaki zararı değiştirmez.',
          'Memecoinler sık sık %8–%15 fitiller attığı için 5x–10x üzeri kaldıraçlar tez gerçekleşmeden zorunlu tasfiyeye yol açabilir.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the safe leverage cap for memecoin perpetuals?',
        a: 'Most systematic traders cap effective portfolio leverage at 2x–5x on memecoins due to 100%+ annualized realized volatility.',
      },
    ],
  },
  {
    slug: 'dex-rug-risk-metrics',
    title: 'Spotting Wash Trading, Thin Liquidity & Rug Risks on DEX Screeners',
    titleTr: 'DEX Screener Üzerinde Sahte Hacim, İnce Likidite ve Rug Riski Tespiti',
    category: 'On-Chain Security',
    readTime: '5 min read',
    publishedAt: 'October 2026',
    summary:
      'Use transaction buy/sell ratios, Volume-to-Liquidity multiples, and FDV overhang checks to filter out manipulated memecoin pairs.',
    summaryTr:
      'Alım/satım işlem dengesi, Hacim/Likidite çarpanı ve FDV kontrolü ile manipüle edilmiş DEX paritelerini önceden eleyin.',
    sections: [
      {
        heading: 'Three Quantitative Red Flags on DexScreener',
        headingTr: 'DexScreener Verilerindeki Üç Kritik Uyarı Sinyali',
        body: [
          '1) Volume-to-Liquidity Anomaly: When 24h volume exceeds 40x–80x pool liquidity with repetitive identical trade sizes, market-making bots are likely cycling wash volume to climb trending leaderboards.',
          '2) Severe Buy/Sell Asymmetry: If 24h transactions show 3,000 micro-buys ($5 each) paired with 40 large sells ($2,500 each), insiders are distributing into automated retail FOMO.',
        ],
        bodyTr: [
          '1) Hacim/Likidite Anomalisi: 24 saatlik hacmin havuz likiditesinin 40–80 katını aşması ve benzer tutarlı işlemlerin tekrarlanması genellikle trend listelerine girmek için yapılan yapay hacmi (wash trading) gösterir.',
          '2) İşlem Asimetrisi: Çok sayıda küçük ölçekli alıma karşılık az sayıda büyük ölçekli satış görülmesi, içeriden cüzdanların dağıtım yaptığının işaretidir.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How can I audit a DEX pair before buying?',
        a: 'Paste the token ticker or contract address into the MemeTrack DEX Liquidity Auditor tool to check Liquidity/FDV, Buy/Sell transaction ratio, and 24h turnover automatically.',
      },
    ],
  },
  {
    slug: 'how-to-use-liquidation-heatmap',
    title: 'How to Use a Crypto Liquidation Heatmap (2026 Step-by-Step Guide)',
    titleTr: 'How to Use a Crypto Liquidation Heatmap',
    category: 'Playbooks',
    readTime: '6 min',
    publishedAt: '2026-12-16',
    summary:
      'Step-by-step guide to using MemeTrack’s free fullscreen Liq Map: reading 25x–100x thermal clusters, avoiding swept traps, and timing entries with Open Interest.',
    summaryTr: 'Step-by-step guide to using MemeTrack’s free fullscreen Liq Map.',
    sections: [
      {
        heading: '1. Launch the Fullscreen Liq Map & Pick Your Timeframe',
        headingTr: '1. Launch the Fullscreen Liq Map',
        body: [
          'Open MemeTrack’s standalone Fullscreen Liq Map (/liq-map) with zero login required. Select 12h or 24h for intraday 50x–100x stop-hunt sweeps, or switch to 7d and 30d when mapping structural 10x–25x swing magnets on BTC, ETH, SOL, or PEPE.',
          'Drag left across the 360-bar history to inspect how previous candle wicks reacted when tapping bright yellow horizontal liquidity bands.',
        ],
        bodyTr: ['Open MemeTrack Fullscreen Liq Map (/liq-map).'],
      },
      {
        heading: '2. Distinguish Untouched Clusters From Already-Swept Liquidity',
        headingTr: '2. Untouched vs Swept Liquidity',
        body: [
          'A liquidation band only acts as a price magnet while positions remain open. Once a candle wick pierces a bright yellow cluster, those forced market orders are executed and the pool attenuates.',
          'Always pan to the right-edge Liquidation Profile bars to confirm whether fresh short or long clusters still sit untouched above or below current spot price.',
        ],
        bodyTr: ['Check untouched clusters on the right-edge profile.'],
      },
      {
        heading: '3. Pair Heatmap Sweeps With Funding & Static-Drawdown Execution',
        headingTr: '3. Pair With Funding & Risk Controls',
        body: [
          'High-conviction reversals occur when price sweeps an overhead short cluster while Open Interest drops sharply and funding normalizes. Never risk unhedged spot capital on illiquid wicks—use a position size calculator and static-drawdown risk rules.',
        ],
        bodyTr: ['Pair heatmap sweeps with OI and funding.'],
      },
    ],
    faqs: [
      {
        q: 'How do you read colors on a crypto liquidation heatmap?',
        a: 'Dark purple/blue regions represent minimal leverage density, while bright cyan, green, and yellow bands indicate concentrated 25x–100x forced liquidation pools.',
      },
      {
        q: 'Is MemeTrack Liq Map free without an account?',
        a: 'Yes. Both /liq-map and /liquidation-heatmap are 100% free with no signup or paywall across 100+ coins.',
      },
    ],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Open Interest (OI)',
    category: 'Derivatives',
    shortDef: 'Total USD value or contract count of all active, unsettled futures and perpetual positions currently open across exchanges.',
    shortDefTr: 'Borsalarda henüz kapatılmamış tüm aktif vadeli işlem ve perpetual kontratların toplam dolar değeri.',
    formula: 'OI = Σ (Active Long Contracts) = Σ (Active Short Contracts)',
    example: 'If PEPE OI rises +16% while price breaks resistance, fresh leverage is confirming the breakout.',
  },
  {
    term: 'Funding Rate',
    category: 'Derivatives',
    shortDef: 'Periodic peer-to-peer payment between long and short perpetual holders designed to tether contract mark price to the spot index.',
    shortDefTr: 'Sürekli vadeli kontrat fiyatını spot endekse sabitlemek için Long ve Short taraflar arasında yapılan periyodik ödeme.',
    formula: 'Payment = Position Notional × Funding Rate',
    example: 'At +0.025% 8h funding, a $100,000 long position pays $25 every 8 hours ($75/day).',
  },
  {
    term: 'Liquidation Cascade',
    category: 'Derivatives',
    shortDef: 'Chain reaction where forced exchange market closes push price through adjacent leverage clusters, triggering waves of sequential liquidations.',
    shortDefTr: 'Zorunlu pozisyon kapatmaların fiyatı komşu kaldıraç kümelerine iterek zincirleme tasfiyelere yol açması.',
    example: 'A 4% drop in WIF can liquidate 25x longs, forcing market sells that accelerate the move to -9% in minutes.',
  },
  {
    term: 'Long / Short Ratio',
    category: 'Derivatives',
    shortDef: 'Proportion of net long accounts or position volume relative to net short accounts on derivatives venues.',
    shortDefTr: 'Vadeli işlem borsalarındaki net Long hesapların veya pozisyon hacminin net Short hesaplara oranı.',
    formula: 'L/S Ratio = Long Accounts % / Short Accounts %',
    example: 'An extreme L/S ratio above 2.0 on retail accounts can signal crowded longs vulnerable to a flush.',
  },
  {
    term: 'Mark Price',
    category: 'Derivatives',
    shortDef: 'Fair-value reference price derived from spot index averages used by exchanges to trigger liquidations and prevent single-exchange wick manipulation.',
    shortDefTr: 'Tekil borsa fitil manipülasyonlarını önlemek için spot endeks ortalamasından hesaplanan ve likidasyonu tetikleyen referans fiyat.',
    example: 'Even if Last Traded Price spikes briefly on low liquidity, liquidation only triggers if Mark Price crosses your threshold.',
  },
  {
    term: 'Maintenance Margin Rate (MMR)',
    category: 'Risk & Execution',
    shortDef: 'Minimum collateral percentage required to keep a leveraged position open before the exchange liquidation engine intervenes.',
    shortDefTr: 'Pozisyonun zorunlu olarak kapatılmadan açık kalabilmesi için gereken minimum teminat oranı.',
    example: 'Most Tier-1 meme perps carry a 0.5% to 2.0% MMR depending on notional position size.',
  },
  {
    term: 'Fully Diluted Valuation (FDV)',
    category: 'Market Structure',
    shortDef: 'Theoretical market capitalization if 100% of maximum token supply—including locked team and vesting allocations—were circulating today.',
    shortDefTr: 'Kilitli ve henüz dolaşıma girmemiş tüm token arzının bugünkü fiyattan toplam piyasa değeri.',
    formula: 'FDV = Current Price × Max Total Supply',
    example: 'A token with $500M Market Cap and $5B FDV carries 90% future supply dilution overhang.',
  },
  {
    term: 'Impermanent Loss (IL)',
    category: 'On-Chain DEX',
    shortDef: 'Opportunity cost experienced by automated market maker (AMM) liquidity providers compared to simply holding tokens in a wallet when prices diverge.',
    shortDefTr: 'Likidite havuzuna (LP) eklenen varlıkların fiyat oranları değiştiğinde cüzdanda tutmaya (HODL) kıyasla oluşan değer farkı.',
    formula: 'IL = 2√(P_ratio) / (1 + P_ratio) - 1',
    example: 'A 2x relative price move between Token A and SOL creates -5.72% impermanent loss before trading fees.',
  },
  {
    term: 'Delta-Neutral Carry',
    category: 'Derivatives',
    shortDef: 'Market-neutral strategy pairing a spot long with an equal notional short perpetual to harvest positive funding yields without price direction risk.',
    shortDefTr: 'Fiyat yönü riski almadan fonlama getirisi toplamak için spot alım ile eş değer short vadeli işlemin birleştirilmesi.',
    example: 'Long $50k spot PEPE + Short $50k 1000PEPE perp captures +30% to +80% APR during bullish funding spikes.',
  },
  {
    term: 'Wash Trading',
    category: 'On-Chain DEX',
    shortDef: 'Artificial trading volume generated by coordinated wallets buying and selling the same token to fake momentum on DEX leaderboards.',
    shortDefTr: 'DEX sıralamalarında sahte ilgi göstermek amacıyla aynı cüzdan grubunun karşılıklı alım-satım yaparak yapay hacim üretmesi.',
    example: '24h volume exceeding 50x pool liquidity with uniform $250 trades is a classic wash-trading footprint.',
  },
  {
    term: 'Slippage',
    category: 'Risk & Execution',
    shortDef: 'Difference between the expected quote price and actual average execution fill price caused by limited order book or AMM pool depth.',
    shortDefTr: 'Yetersiz emir defteri veya havuz derinliği nedeniyle beklenen fiyat ile gerçekleşen işlem fiyatı arasındaki fark.',
    example: 'Executing a $100k market buy in a $300k DEX pool incurs severe price impact unless split via TWAP.',
  },
  {
    term: 'OI / Market Cap Ratio',
    category: 'Market Structure',
    shortDef: 'Ratio measuring how heavily leveraged a token is relative to its circulating spot valuation.',
    shortDefTr: 'Bir tokenın dolaşımdaki spot piyasa değerine kıyasla ne kadar yoğun kaldıraç taşıdığını ölçen oran.',
    formula: 'Ratio = Total Open Interest / Circulating Market Cap',
    example: 'Memecoins with OI/MCap above 20% (like WIF or FARTCOIN) exhibit explosive two-sided volatility.',
  },
];
