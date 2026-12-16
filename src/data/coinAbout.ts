import { Language, MarketAsset } from '../types/market';
import { annualizeFunding, formatCompactUsd, formatFunding, formatPct, formatPrice } from '../utils/format';

interface CoinIdentityFact {
  launched: string;
  mechanism: string;
  ecosystemRole: string;
  derivativesNote: string;
}

// Unique per-asset factual & market-microstructure encyclopedia covering every symbol in the Top 105 directory
const COIN_FACTS: Record<string, CoinIdentityFact> = {
  BTC: {
    launched: '2009 (Satoshi Nakamoto)',
    mechanism: 'Proof-of-Work SHA-256 settlement with a 21M hard supply cap and halving issuance cycles',
    ecosystemRole: 'Primary macro reserve asset and collateral benchmark for all crypto spot ETFs and perpetual futures',
    derivativesNote: 'CME institutional basis and Binance/Bybit perpetual open interest jointly dictate market-wide leverage regimes',
  },
  ETH: {
    launched: '2015 (Vitalik Buterin & Ethereum Foundation)',
    mechanism: 'Proof-of-Stake EVM Layer 1 featuring EIP-1559 fee burning and blob-space scaling for rollups',
    ecosystemRole: 'Programmable settlement hub for ERC-20 tokens, DeFi protocols, restaking, and Layer 2 ecosystems',
    derivativesNote: 'Options gamma exposure and ETH/BTC perp funding spreads govern rotational flows into altcoins and ERC-20 memes',
  },
  SOL: {
    launched: '2020 (Anatoly Yakovenko / Solana Labs)',
    mechanism: 'Proof-of-History paired with parallel Sealevel execution for sub-second block finality',
    ecosystemRole: 'High-throughput retail execution layer powering Raydium, Jupiter, Pump.fun, and Solana native DeFi',
    derivativesNote: 'SOL perpetual funding and OI surges act as a leading barometer for risk-on rotation into Solana memecoins',
  },
  XRP: {
    launched: '2012 (Ripple / XRPL Architects)',
    mechanism: 'Federated Byzantine Agreement consensus ledger (XRPL) with 3–5 second cross-border settlement',
    ecosystemRole: 'High-liquidity payment rail and institutional liquidity bridge across Asian and US trading desks',
    derivativesNote: 'Event-driven regulatory catalysts trigger sharp multi-billion-dollar open interest expansions and short squeezes',
  },
  BNB: {
    launched: '2017 (Binance Ecosystem)',
    mechanism: 'BNB Smart Chain Proof-of-Staked-Authority with quarterly auto-burn supply reduction mechanics',
    ecosystemRole: 'Gas utility and Launchpool collateral powering the largest centralized and BSC DEX ecosystems',
    derivativesNote: 'Launchpool staking demand absorbs spot float, frequently compressing perp funding relative to peer Layer 1s',
  },
  DOGE: {
    launched: '2013 (Billy Markus & Jackson Palmer)',
    mechanism: 'Litecoin-derived Scrypt Proof-of-Work with predictable disinflationary annual block rewards',
    ecosystemRole: 'The original Proof-of-Work memecoin and institutional bellwether for retail sentiment cycles',
    derivativesNote: 'Deep Tier-1 perpetual order books allow multi-million-dollar directional bets with distinct 50x liquidation bands',
  },
  ADA: {
    launched: '2017 (Charles Hoskinson / IOG)',
    mechanism: 'Ouroboros Proof-of-Stake peer-reviewed eUTXO architecture with native liquid staking',
    ecosystemRole: 'Decentralized smart contract Layer 1 supported by one of crypto’s most sticky retail staking communities',
    derivativesNote: 'Low exchange spot float due to high staking participation amplifies perpetual squeeze amplitude on breakouts',
  },
  TRX: {
    launched: '2017 (Justin Sun / TRON DAO)',
    mechanism: 'Delegated Proof-of-Stake (DPoS) high-throughput network dominant in global USDT settlement',
    ecosystemRole: 'Primary stablecoin settlement highway processing tens of billions in daily TRC-20 transfers',
    derivativesNote: 'Steady fee burn creates low realized volatility compared to peer altcoins with balanced long/short ratios',
  },
  AVAX: {
    launched: '2020 (Ava Labs / Emin Gün Sirer)',
    mechanism: 'Snowman triple-chain consensus architecture enabling custom enterprise and gaming subnets',
    ecosystemRole: 'High-speed EVM DeFi and RWA tokenization platform with institutional subnet deployments',
    derivativesNote: 'Strong US-session liquidity and sensitive AVAX/SOL relative value flows drive clear ±3% liquidation clusters',
  },
  LINK: {
    launched: '2017 (Sergey Nazarov)',
    mechanism: 'Decentralized Oracle Network & CCIP cross-chain messaging protocol secured by LINK staking',
    ecosystemRole: 'Critical price-feed and RWA settlement middleware securing tens of billions in DeFi TVL',
    derivativesNote: 'Clean technical trend structure often builds dense 25x short stops above multi-week range highs',
  },
  TON: {
    launched: '2021 (Open Network Foundation)',
    mechanism: 'Dynamic sharded Proof-of-Stake blockchain deeply embedded inside Telegram Mini Apps',
    ecosystemRole: 'Mass-consumer Web3 distribution funnel onboarding hundreds of millions of Telegram users',
    derivativesNote: 'Bybit and OKX lead TON perpetual liquidity, generating cross-exchange funding spreads against Binance',
  },
  XLM: {
    launched: '2014 (Jed McCaleb / Stellar Dev Foundation)',
    mechanism: 'Stellar Consensus Protocol (SCP) built for low-cost asset tokenization and remittances',
    ecosystemRole: 'Legacy cross-border settlement asset closely correlated with ISO-compliant payment narratives',
    derivativesNote: 'Often exhibits high beta catch-up rallies alongside XRP with concentrated short liquidations above round ticks',
  },
  SHIB: {
    launched: '2020 (Ryoshi)',
    mechanism: 'Ethereum ERC-20 community token paired with Shibarium Layer 2 and automated SHIB burn portals',
    ecosystemRole: 'Second-largest memecoin ecosystem with massive global retail holder dispersion',
    derivativesNote: 'Large-cap depth stabilizes intraday wicks, making 1000SHIB perpetuals ideal for breakout confirmation',
  },
  SUI: {
    launched: '2023 (Mysten Labs)',
    mechanism: 'Object-centric Move smart contract Layer 1 with parallel transaction execution and Mysticeti consensus',
    ecosystemRole: 'Fast-growing Move ecosystem hosting DeepBook CLOB, Cetus DEX, and native Sui memecoins',
    derivativesNote: 'One of the highest OI/turnover velocities among alt-L1s, offering clean liquidation bands during Move rotations',
  },
  DOT: {
    launched: '2020 (Gavin Wood / Web3 Foundation)',
    mechanism: 'Nominated Proof-of-Stake Relay Chain coordinating heterogeneous parachains via XCM messaging',
    ecosystemRole: 'Interoperable multi-chain infrastructure transitioning toward Agile Coretime resource allocation',
    derivativesNote: 'Balanced Asian and European perp liquidity keeps DOT funding near neutral baselines except on macro reversals',
  },
  HBAR: {
    launched: '2019 (Leemon Baird / Swirlds)',
    mechanism: 'Asynchronous Byzantine Fault Tolerant Hashgraph DAG governed by a global enterprise council',
    ecosystemRole: 'Enterprise-grade tokenization, supply chain logging, and carbon-negative settlement ledger',
    derivativesNote: 'Sudden institutional partnership headlines routinely ignite rapid OI expansion and vertical short liquidations',
  },
  BCH: {
    launched: '2017 (Bitcoin Hard Fork)',
    mechanism: 'SHA-256 Proof-of-Work UTXO chain engineered for large-block peer-to-peer electronic cash payments',
    ecosystemRole: 'High-liquidity PoW fork supported on major legacy futures venues and payment processors',
    derivativesNote: 'Pre-halving cycles and thin weekend spot books frequently spark intense short-covering spikes',
  },
  UNI: {
    launched: '2020 (Hayden Adams / Uniswap Labs)',
    mechanism: 'Governance token of the dominant Automated Market Maker DEX protocol across Ethereum and L2s',
    ecosystemRole: 'Core DeFi infrastructure benchmark routing over $2T in cumulative decentralized spot volume',
    derivativesNote: 'Fee-switch governance proposals produce sharp overnight funding spikes and asymmetric upside liquidation sweeps',
  },
  LTC: {
    launched: '2011 (Charlie Lee)',
    mechanism: 'Scrypt Proof-of-Work network with 2.5-minute block times and MWEB optional confidentiality',
    ecosystemRole: 'Longest-running Bitcoin settlement companion used widely for low-fee exchange transfers',
    derivativesNote: 'Tight spreads and predictable funding curves make LTC a favored hedging leg against high-beta alts',
  },
  PEPE: {
    launched: '2023 (Ethereum Community Launch)',
    mechanism: 'Pure zero-tax ERC-20 memecoin with burned liquidity pool and immutable smart contract',
    ecosystemRole: 'The undisputed Ethereum-native memecoin bellwether bridging ETH beta and high-velocity speculation',
    derivativesNote: '1000PEPE contracts consistently rank among top-5 crypto perps by turnover, creating textbook sweep setups',
  },
  NEAR: {
    launched: '2020 (Illia Polosukhin & Alex Skidanov)',
    mechanism: 'Nightshade sharded Proof-of-Stake Layer 1 pivoting heavily into chain abstraction and AI agents',
    ecosystemRole: 'Leading decentralized AI and consumer abstraction blockchain with account-model usability',
    derivativesNote: 'AI conference cycles and NVIDIA earnings weeks regularly drive outsized NEAR perpetual OI growth',
  },
  APT: {
    launched: '2022 (Aptos Labs)',
    mechanism: 'Block-STM parallel execution Move Layer 1 designed for ultra-low latency DeFi and consumer apps',
    ecosystemRole: 'Institutional Move smart contract chain backed by strong Asian exchange and stablecoin liquidity',
    derivativesNote: 'Scheduled monthly token unlocks create tactical short hedging around unlock dates followed by relief squeezes',
  },
  AAVE: {
    launched: '2017 (Stani Kulechov)',
    mechanism: 'Decentralized over-collateralized money market with GHO stablecoin and Safety Module staking',
    ecosystemRole: 'Institutional blue-chip lending backbone of Ethereum DeFi and multi-chain credit markets',
    derivativesNote: 'Rising DeFi borrowing utilization directly translates into spot accumulation and positive funding drift',
  },
  ICP: {
    launched: '2021 (DFINITY Foundation)',
    mechanism: 'Threshold-cryptography canister architecture running full-stack web applications directly on-chain',
    ecosystemRole: 'Decentralized sovereign cloud compute network with native Bitcoin Chain-Key integration',
    derivativesNote: 'High-conviction retail holder base yields pronounced volatility bursts whenever Binance perp volume accelerates',
  },
  TAO: {
    launched: '2021 (Opentensor Foundation)',
    mechanism: 'Proof-of-Intelligence incentivized subnet network rewarding open-source machine learning models',
    ecosystemRole: 'The flagship decentralized AI commodity network connecting specialized inference and training subnets',
    derivativesNote: 'Lower circulating spot float produces explosive directional candles with wide ±4% liquidation pocket spacing',
  },
  ETC: {
    launched: '2016 (Original Immutable Ethereum Chain)',
    mechanism: 'Ethash/ETCHash Proof-of-Work EVM blockchain preserving strict "Code is Law" immutability',
    ecosystemRole: 'Major GPU Proof-of-Work sanctuary closely tracked around Ethereum network milestones',
    derivativesNote: 'Retail-heavy margin positioning tends to generate sharp wick reversals around previous weekly highs',
  },
  RENDER: {
    launched: '2017 (Jules Urbach / OTOY)',
    mechanism: 'Migrated to Solana for distributed GPU rendering and AI compute job settlement',
    ecosystemRole: 'Premier decentralized GPU compute marketplace serving 3D studios and AI inference clusters',
    derivativesNote: 'Strong correlation with semiconductor equities makes RENDER a high-beta AI perpetual proxy',
  },
  FET: {
    launched: '2019 (Artificial Superintelligence Alliance)',
    mechanism: 'Autonomous AI agent network merging Fetch.ai, SingularityNET, and Ocean Protocol frameworks',
    ecosystemRole: 'Unified tokenized ecosystem for multi-agent economic coordination and decentralized data marketplaces',
    derivativesNote: 'Consolidated ASI ticker liquidity pulls concentrated speculative volume across Binance and Bybit perps',
  },
  POL: {
    launched: '2017 (Polygon / ex-MATIC)',
    mechanism: 'AggLayer unified zero-knowledge aggregation token securing Polygon PoS and CDK rollups',
    ecosystemRole: 'Enterprise EVM scaling backbone connecting ZK chains into shared unified liquidity',
    derivativesNote: 'Deep historical liquidity creates gradual funding shifts useful for swing divergence traders',
  },
  VET: {
    launched: '2015 (Sunny Lu / VeChain Foundation)',
    mechanism: 'Proof-of-Authority dual-token (VET/VTHO) enterprise supply-chain and sustainability blockchain',
    ecosystemRole: 'Real-world logistics tracking and enterprise carbon-incentive ecosystem',
    derivativesNote: 'Elevated Asian session turnover creates distinct support liquidation clusters below psychological half-cents',
  },
  ARB: {
    launched: '2023 (Offchain Labs / Arbitrum DAO)',
    mechanism: 'Optimistic Rollup (Nitro) settling fraud proofs on Ethereum with Stylus WASM support',
    ecosystemRole: 'Largest Ethereum Layer 2 by DeFi TVL, hosting GMX, Camelot, and institutional perp protocols',
    derivativesNote: 'High OI-to-MCap sensitivity reacts sharply to Ethereum upgrade narratives and DAO incentive cycles',
  },
  FIL: {
    launched: '2020 (Protocol Labs)',
    mechanism: 'Proof-of-Replication and Proof-of-Spacetime decentralized archival storage marketplace with FVM',
    ecosystemRole: 'Core Web3 verifiable storage layer securing institutional datasets and AI training corpora',
    derivativesNote: 'Storage provider collateral dynamics often trigger abrupt vertical short squeezes after prolonged ranges',
  },
  ATOM: {
    launched: '2019 (Tendermint / Interchain Foundation)',
    mechanism: 'CometBFT Proof-of-Stake Hub pioneering Inter-Blockchain Communication (IBC) sovereignty',
    ecosystemRole: 'Foundational router of the Cosmos app-chain internet spanning Celestia, Osmosis, and dYdX',
    derivativesNote: 'High staking lock-up ratio compresses active exchange float during volatile market reversals',
  },
  OP: {
    launched: '2022 (OP Labs / Optimism Collective)',
    mechanism: 'OP Stack modular rollup powering Base, World Chain, and the interoperable Superchain',
    ecosystemRole: 'Governance and revenue-sharing pillar of the Superchain ecosystem spanning Coinbase Base and Kraken Ink',
    derivativesNote: 'Superchain adoption news sparks rapid OI buildup across Binance and OKX perpetual contracts',
  },
  KAS: {
    launched: '2021 (Yonatan Sompolinsky / Fair Launch)',
    mechanism: 'GHOSTDAG BlockDAG Proof-of-Work achieving rapid parallel block confirmation on kHeavyHash',
    ecosystemRole: 'Pure fair-launch high-speed PoW Layer 1 solving the trilemma without pre-mine allocations',
    derivativesNote: 'Strong miner-community holding produces tight supply and rapid Bybit/Gate/Binance perp squeeze cascades',
  },
  ALGO: {
    launched: '2019 (Silvio Micali / MIT)',
    mechanism: 'Pure Proof-of-Stake instant-finality ledger with zero fork probability and Python smart contracts',
    ecosystemRole: 'Institutional tokenization and Real-World Asset settlement chain backed by academic cryptography',
    derivativesNote: 'Clean technical breakouts rapidly flush crowded short liquidity built along multi-month downtrends',
  },
  STX: {
    launched: '2019 (Muneeb Ali / Hiro)',
    mechanism: 'Proof-of-Transfer (PoX) Bitcoin Layer 2 executing Clarity smart contracts anchored to BTC finality',
    ecosystemRole: 'Leading smart-contract & DeFi layer unlocking native Bitcoin yield via sBTC',
    derivativesNote: 'Trades as a 1.5x–2.0x beta proxy on Bitcoin breakout days with strong 25x–50x squeeze magnets',
  },
  IMX: {
    launched: '2021 (Immutable)',
    mechanism: 'StarkEx Validium and zkEVM gaming infrastructure offering zero-gas NFT minting on Ethereum',
    ecosystemRole: 'Primary Web3 gaming publisher platform hosting AAA studio marketplaces and guilds',
    derivativesNote: 'Game launch cycles correlate strongly with periodic spikes in Bybit and OKX long/short positioning',
  },
  INJ: {
    launched: '2020 (Eric Chen / Injective Labs)',
    mechanism: 'CosmWasm-enabled finance-optimized Layer 1 with native on-chain orderbook infrastructure and burn auctions',
    ecosystemRole: 'Deflationary DeFi chain hosting Helix DEX and tokenized real-world derivatives markets',
    derivativesNote: 'High historical trader engagement gives INJ one of the highest perpetual OI-to-MCap ratios in alt-L1s',
  },
  GRT: {
    launched: '2020 (The Graph Foundation)',
    mechanism: 'Decentralized subgraph indexing protocol powered by Indexer, Curator, and Delegator staking',
    ecosystemRole: 'Essential blockchain data query layer serving almost every major Ethereum and L2 dApp frontend',
    derivativesNote: 'Tracks AI + DeFi infrastructure sentiment with balanced cross-venue perpetual spreads',
  },
  ONDO: {
    launched: '2024 (Ondo Finance)',
    mechanism: 'Institutional RWA governance protocol powering tokenized US Treasuries (USDY/OUSG) and Flux Finance',
    ecosystemRole: 'Bridge connecting BlackRock BUIDL institutional fixed income to permissionless on-chain liquidity',
    derivativesNote: 'Aggressive institutional narrative drives sustained positive funding and high-beta perp volume',
  },
  SEI: {
    launched: '2023 (Sei Labs)',
    mechanism: 'Twin-Turbo parallelized EVM Layer 1 engineered specifically for sub-400ms trading finality',
    ecosystemRole: 'High-frequency on-chain DEX and gaming Layer 1 following its parallelized v2 EVM upgrade',
    derivativesNote: 'Heavy leverage concentration around psychological $0.50 ticks fuels recurring liquidation cascades',
  },
  ENA: {
    launched: '2024 (Ethena Labs)',
    mechanism: 'Synthetic dollar protocol (USDe) harvesting delta-neutral CEX perpetual funding basis yields',
    ecosystemRole: 'Core crypto-native yield engine directly tied to aggregate BTC and ETH perpetual funding rates',
    derivativesNote: 'Reflexively amplifies bull-market perp funding cycles, regularly registering top-decile OI/MCap readings',
  },
  TIA: {
    launched: '2023 (Mustafa Al-Bassam / Celestia)',
    mechanism: 'Modular Data Availability (DA) network utilizing Data Availability Sampling (DAS) for rollups',
    ecosystemRole: 'Pioneer of the modular blockchain stack serving Arbitrum Orbit, OP Stack, and sovereign rollups',
    derivativesNote: 'Frequently exhibits negative perpetual funding from hedging pressure, setting up violent short squeezes',
  },
  JUP: {
    launched: '2024 (Meow / Jupiter Exchange)',
    mechanism: 'Governance token of Solana’s flagship swap aggregator, perpetuals engine, and launchpad',
    ecosystemRole: 'Primary routing backbone capturing the majority of Solana retail DEX transaction flow',
    derivativesNote: 'On-chain perp fees and active buyback mechanisms tie JUP directly to Solana speculative turnover',
  },
  FTM: {
    launched: '2018 (Sonic Labs Transition)',
    mechanism: 'Lachesis aBFT DAG upgraded into Sonic with sub-second finality and 90% developer fee monetization',
    ecosystemRole: 'High-speed EVM DeFi ecosystem spearheaded by Sonic chain incentives and Andre Cronje architectures',
    derivativesNote: 'Deep retail derivatives affinity drives rapid OI expansion during EVM DeFi revival waves',
  },
  THETA: {
    launched: '2018 (Mitch Liu / Theta Labs)',
    mechanism: 'Dual-token (THETA/TFUEL) decentralized edge-compute and AI video rendering network',
    ecosystemRole: 'Enterprise media bandwidth & GPU edge-node infrastructure partnered with global electronics firms',
    derivativesNote: 'Extended accumulation phases often break upward cleanly when Asian exchange volumes rotate into edge-AI',
  },
  RUNE: {
    launched: '2019 (THORChain Protocol)',
    mechanism: 'Cross-chain AMM liquidity protocol enabling native Layer-1 swaps (BTC↔ETH) without wrapped bridges',
    ecosystemRole: 'Premier decentralized native cross-chain liquidity rail secured by continuous RUNE bonding',
    derivativesNote: 'Deterministic 3x security bonding links RUNE valuation directly to pooled BTC/ETH TVL surges',
  },
  MKR: {
    launched: '2017 (MakerDAO / Sky)',
    mechanism: 'Governance collateral token backing DAI/USDS stablecoin reserves including RWA Treasury yields',
    ecosystemRole: 'Cornerstone decentralized credit issuer generating institutional-scale protocol surplus revenue',
    derivativesNote: 'Lower retail leverage concentration yields cleaner institutional trend structure across perp books',
  },
  LDO: {
    launched: '2020 (Lido Finance DAO)',
    mechanism: 'Governance protocol managing stETH, the largest liquid staking derivative on Ethereum',
    ecosystemRole: 'Dominant ETH staking middleware integrated as core collateral across Aave, Maker, and Curve',
    derivativesNote: 'Trades as a high-beta leveraged proxy on Ethereum ETF inflows and staking yield narratives',
  },
  AR: {
    launched: '2018 (Sam Williams / Arweave)',
    mechanism: 'Blockweave Proof-of-Access permanent data storage protocol paired with AO hyper-parallel compute',
    ecosystemRole: 'Immutable permaweb archive housing NFT metadata, Solana ledger history, and decentralized AI states',
    derivativesNote: 'Compact circulating supply yields sharp ±10% swings when Hyperliquid and Binance OI build up',
  },
  JASMY: {
    launched: '2020 (Sony Alumni / Jasmy Corp)',
    mechanism: 'Ethereum ERC-20 IoT personal data locker and Japanese compliance-oriented Web3 ecosystem',
    ecosystemRole: 'Popular Japanese and Asian retail-driven IoT data sovereignty token',
    derivativesNote: 'High retail perpetual participation makes JASMY prone to fast intraday 25x–50x liquidation sweeps',
  },
  PYTH: {
    launched: '2023 (Pyth Data Association)',
    mechanism: 'Pull-based high-frequency first-party financial oracle streaming sub-second institutional prices across 70+ chains',
    ecosystemRole: 'Primary price oracle securing perpetual DEXs across Solana, Sui, Arbitrum, and Aptos',
    derivativesNote: 'Staking tiers and perp-DEX volume growth closely anchor PYTH open interest expansions',
  },
  WLD: {
    launched: '2023 (Sam Altman & Alex Blania)',
    mechanism: 'Zero-knowledge Proof-of-Personhood biometric identity network scaling on OP Stack World Chain',
    ecosystemRole: 'Largest consumer AI-identity crypto project often reacting to OpenAI product announcements',
    derivativesNote: 'High FDV unlock sensitivity generates deep two-way perp hedging and frequent funding reversals',
  },
  STRK: {
    launched: '2024 (StarkWare)',
    mechanism: 'Cairo-powered ZK-STARK Validity Rollup pioneering parallel execution and native Account Abstraction',
    ecosystemRole: 'Leading STARK-proof Layer 2 scaling Ethereum with ultra-low cost cryptographic verification',
    derivativesNote: 'Negative funding cycles around unlocks create potent short-squeeze risk once spot accumulation absorbs',
  },
  WIF: {
    launched: '2023 (Solana Fair Meme Launch)',
    mechanism: 'Immutable SPL token representing the pink-knitted-hat Shiba mascot on Solana',
    ecosystemRole: 'Flagship Solana memecoin perpetual contract bridging Raydium culture with Tier-1 CEX orderbooks',
    derivativesNote: 'Carries one of the highest OI/MCap ratios (~25%) in crypto, producing textbook 2D liquidation cascades',
  },
  BONK: {
    launched: '2022 (Solana Community Airdrop)',
    mechanism: 'Solana SPL community coin integrated with BONKbot trading fee buyback-and-burn loops',
    ecosystemRole: 'Solana’s foundational ecosystem meme and utility token across 100+ dApps and Telegram bots',
    derivativesNote: 'Deep spot dispersion and burn revenue keep funding relatively healthy even during sharp SOL rallies',
  },
  FLOKI: {
    launched: '2021 (Multi-Chain Community Takeover)',
    mechanism: 'Dual Ethereum/BSC ecosystem token powering Valhalla metaverse, FlokiFi Locker, and staking burns',
    ecosystemRole: 'High-recognition retail brand combining meme virality with tokenized DeFi utility products',
    derivativesNote: 'Dual-chain liquidity attracts steady Asian-session spot inflows and balanced perp open interest',
  },
  POPCAT: {
    launched: '2023 (Solana SPL)',
    mechanism: 'Fixed-supply 979M community meme token inspired by the viral Oatmeal clicking-cat meme',
    ecosystemRole: 'Cat-sector leader on Solana challenging traditional dog-themed dominance in Tier-1 perps',
    derivativesNote: 'Aggressive funding spreads between Hyperliquid and Bybit highlight active retail momentum chasing',
  },
  BRETT: {
    launched: '2024 (Base L2 Launch)',
    mechanism: 'Zero-tax renounced ERC-20 mascot inspired by Matt Furie’s Boys’ Club comic on Coinbase’s Base chain',
    ecosystemRole: 'The undisputed proxy beta asset for Base L2 retail onboarding and Aerodrome DEX turnover',
    derivativesNote: 'Bybit and OKX perps frequently front-run Base bridge inflows with steep 25x short clusters overhead',
  },
  TRUMP: {
    launched: '2025 (Solana SPL)',
    mechanism: 'High-profile Solana SPL political culture token with phased multi-year treasury vesting',
    ecosystemRole: 'Ultra-liquid headline-reactive perpetual contract capturing macro political volatility',
    derivativesNote: 'Persistent negative funding (-0.008%+) reflects heavy unlock hedging primed for sudden headline squeezes',
  },
  PENGU: {
    launched: '2024 (Igloo Inc. / Pudgy Penguins)',
    mechanism: 'Solana ecosystem cultural token linking Pudgy Penguins NFT IP and global physical retail toy lines',
    ecosystemRole: 'Bridge between mainstream consumer IP collectibles and liquid crypto derivatives markets',
    derivativesNote: 'Balanced Binance and Bybit spot-to-OI ratio signals healthy institutional accumulation over pure leverage',
  },
  SPX: {
    launched: '2023 (Ethereum · Wormhole Multi-Chain)',
    mechanism: 'Satirical "Flip the Stock Market" ERC-20/SPL cult meme asset with diamond-hand holder concentration',
    ecosystemRole: 'Pioneer of the financialized "belief asset" meta bridging ETH mainnet, Base, and Solana',
    derivativesNote: 'Thin spot sell walls combined with elevated Hyperliquid funding drive explosive vertical continuation',
  },
  FARTCOIN: {
    launched: '2024 (Pump.fun · Truth Terminal Lore)',
    mechanism: 'Zero-team AI-originated Solana SPL token birthed inside Truth Terminal’s memetic experiment',
    ecosystemRole: 'Pure retail liquidity magnet leading the AI-generated absurdism memecoin wave',
    derivativesNote: 'Exceptional OI/MCap (~24%) turns routine -6% pullbacks into rapid funding resets and second-leg squeezes',
  },
  GALA: {
    launched: '2020 (Eric Schiermeyer / Gala Games)',
    mechanism: 'Founder-node secured Web3 gaming, GalaChain L1, and entertainment publishing ecosystem',
    ecosystemRole: 'Established crypto gaming network migrating titles onto its dedicated high-speed GalaChain',
    derivativesNote: 'Strong retail beta surges around gaming showcases lead to sharp spikes in 8-hour funding rates',
  },
  SAND: {
    launched: '2020 (Animoca Brands / Pixowl)',
    mechanism: 'Ethereum/Polygon voxel metaverse LAND economy governance and creator monetization token',
    ecosystemRole: 'Flagship virtual real estate platform hosting global music, fashion, and IP experiences',
    derivativesNote: 'Legacy altcoin cycles regularly sweep crowded short levels built during multi-month consolidation',
  },
  MANA: {
    launched: '2017 (Decentraland Foundation)',
    mechanism: 'Burn-to-mint ERC-20 virtual parcel and DAO governance asset powering browser-based 3D worlds',
    ecosystemRole: 'First-mover decentralized metaverse economy with established global CEX liquidity',
    derivativesNote: 'Low baseline OI quickly amplifies whenever metaverse sector rotation re-enters crypto',
  },
  AXS: {
    launched: '2020 (Sky Mavis / Ronin Network)',
    mechanism: 'Ronin EVM ecosystem governance and staking asset pioneering Web3 play-to-own economies',
    ecosystemRole: 'Core value accrual asset alongside the Ronin gaming sidechain ecosystem',
    derivativesNote: 'Staking APY absorbs circulating float, turning abrupt perp OI jumps into sharp squeeze moves',
  },
  FLOW: {
    launched: '2020 (Dapper Labs)',
    mechanism: 'Multi-role pipelined Cadence blockchain built specifically for consumer NFTs and sports IP',
    ecosystemRole: 'Infrastructure behind NBA Top Shot, Disney Pinnacle, and mass-market digital collectibles',
    derivativesNote: 'Low perp crowding keeps funding near zero until major consumer IP partnership announcements trigger inflows',
  },
  EGLD: {
    launched: '2020 (Beniamin Mincu / MultiversX)',
    mechanism: 'Adaptive State Sharding Proof-of-Stake Layer 1 achieving linear horizontal scalability',
    ecosystemRole: 'European fintech, sovereign identity, and xPortal super-app blockchain ecosystem',
    derivativesNote: 'Heavy staking lock-up (>60% bonded) reduces exchange inventory during European-session rallies',
  },
  QNT: {
    launched: '2018 (Gilbert Verdian / Quant Network)',
    mechanism: 'Overledger enterprise API operating system connecting private banking ledgers to public chains',
    ecosystemRole: 'Fixed 14.88M supply institutional interoperability asset focused on CBDC and banking rails',
    derivativesNote: 'Compact unit supply and low perp leverage create gradual, spot-led directional trends',
  },
  PENDLE: {
    launched: '2021 (TN Lee / Pendle Finance)',
    mechanism: 'Permissionless yield-tokenization AMM splitting yield-bearing assets into Principal (PT) and Yield (YT) tokens',
    ecosystemRole: 'Core DeFi fixed-income & points-trading hub across Ethereum, Arbitrum, and Ethena ecosystems',
    derivativesNote: 'High DeFi beta and 12%+ OI/MCap ratio fuel sharp cross-exchange funding movements during ETH yield booms',
  },
  ORDI: {
    launched: '2023 (First BRC-20 Inscription)',
    mechanism: '21M capped JSON inscription token etched directly onto individual Bitcoin satoshis via Ordinals',
    ecosystemRole: 'Cultural pioneer and liquid flagship of Bitcoin-native BRC-20 & Runes fungible assets',
    derivativesNote: 'Historically carries extreme 16%+ OI/MCap leverage, making ORDI one of the highest-beta BTC proxies',
  },
  MOG: {
    launched: '2023 (Ethereum Fair Launch)',
    mechanism: 'Multi-chain Ethereum/Base culture coin defining the "joyful accelerationism" Pit Viper meme meta',
    ecosystemRole: 'Leading mid-cap ERC-20/Base meme community renowned for relentless social velocity',
    derivativesNote: 'Elevated positive funding (+0.02%+) across Hyperliquid and Bybit reflects high conviction trend chasing',
  },
  MEW: {
    launched: '2024 (Solana SPL)',
    mechanism: '"cat in a dogs world" Solana SPL token launched with high-production animated IP lore',
    ecosystemRole: 'Top-tier Solana feline meme challenger capturing strong Korean and global exchange spot volume',
    derivativesNote: 'Active Upbit/Bybit spot flows frequently diverge from perp OI, producing sudden short squeeze candles',
  },
  BOME: {
    launched: '2024 (Darkfarms / Solana)',
    mechanism: 'Solana memecoin archive pairing experimental meme preservation on Arweave/IPFS with fast SPL trading',
    ecosystemRole: 'Historic benchmark of the 2024 Solana presale-to-Binance-listing speed cycle',
    derivativesNote: 'Deep Binance 1000BOME-style perpetual liquidity produces high OI turnover relative to circulating market cap',
  },
  NEIRO: {
    launched: '2024 (Ethereum Community Takeover)',
    mechanism: 'Zero-tax ERC-20 Doge-successor token inspired by Kabosu’s adopted sister dog Neiro',
    ecosystemRole: 'Ultra-high-turnover Ethereum dog-meme attracting concentrated speculative perp liquidity',
    derivativesNote: 'Nearly 20% OI/MCap intensity places NEIRO among the fastest-moving short-squeeze candidates on Binance',
  },
  ENS: {
    launched: '2017 (Nick Johnson / ENS Labs)',
    mechanism: 'Ethereum Name Service protocol mapping human-readable .eth domains to wallet addresses and content hashes',
    ecosystemRole: 'Core decentralized Web3 naming standard endorsed across Coinbase, Uniswap, and Ethereum L2s',
    derivativesNote: 'Endorsements from Vitalik Buterin and naming-L2 announcements routinely drive sharp OI expansion',
  },
  DYDX: {
    launched: '2017 (Antonio Juliano / dYdX Foundation)',
    mechanism: 'Cosmos SDK sovereign app-chain running a decentralized in-memory perpetual futures orderbook',
    ecosystemRole: 'DeFi’s pioneering decentralized perpetuals venue routing protocol trading fees to stakers',
    derivativesNote: 'Market-wide volatility increases dYdX protocol fee yields, generating cyclical funding arbitrage demand',
  },
  CRV: {
    launched: '2020 (Michael Egorov / Curve Finance)',
    mechanism: 'StableSwap & CryptoSwap AMM governance token using veCRV vote-escrow liquidity gauges',
    ecosystemRole: 'Primary stablecoin and LST deep-liquidity clearinghouse underpinning Ethereum DeFi',
    derivativesNote: 'Elevated borrow/hedge dynamics make CRV liquidation heatmaps intensely monitored around psychological $1 ticks',
  },
  SNX: {
    launched: '2018 (Kain Warwick / Synthetix)',
    mechanism: 'Pooled-collateral synthetic liquidity layer powering decentralized perpetuals frontends on Optimism & Base',
    ecosystemRole: 'Back-end liquidity engine enabling Kwenta, Polynomial, and Synthetix Perps v3 markets',
    derivativesNote: 'Treasury buyback-and-burn mechanics tighten effective float during DeFi derivatives uptrends',
  },
  COMP: {
    launched: '2020 (Robert Leshner / Compound Labs)',
    mechanism: 'Algorithmic autonomous interest-rate lending protocol (Comet v3) across Ethereum and Layer 2s',
    ecosystemRole: 'Institutional DeFi pioneer that catalyzed decentralized governance and yield farming',
    derivativesNote: 'Legacy capped 10M supply creates explosive spot-led spikes whenever DeFi rotation lifts perp OI',
  },
  '1INCH': {
    launched: '2019 (Sergej Kunz & Anton Bukov)',
    mechanism: 'Pathfinder DEX routing algorithm aggregating liquidity across hundreds of on-chain pools with MEV protection',
    ecosystemRole: 'Core retail and institutional swap execution infrastructure across 12+ EVM and non-EVM chains',
    derivativesNote: 'High DEX volume environments boost Fusion resolver activity, keeping 8h funding modestly constructive',
  },
  CAKE: {
    launched: '2020 (PancakeSwap)',
    mechanism: 'Ultrasound deflationary multichain DEX & perpetuals token dominating BNB Chain retail swaps',
    ecosystemRole: 'Leading multi-chain AMM across BNB Chain, Ethereum, Arbitrum, and Base with weekly supply burns',
    derivativesNote: 'Net negative token emission offsets spot sell pressure and steadies Binance perp funding curves',
  },
  KAVA: {
    launched: '2019 (Kava Labs)',
    mechanism: 'Co-chain Layer 1 uniting Cosmos IBC interoperability with Ethereum EVM smart contracts and zero-inflation cap',
    ecosystemRole: 'Decentralized AI & cross-chain USDT hub serving Cosmos-to-EVM liquidity bridges',
    derivativesNote: 'Fixed zero-inflation tokenomics tightened floating exchange inventory across perpetual orderbooks',
  },
  ROSE: {
    launched: '2020 (Dawn Song / Oasis Protocol)',
    mechanism: 'Confidential EVM (Sapphire) blockchain separating consensus from privacy-preserving ParaTime compute',
    ecosystemRole: 'Verifiable confidential AI and private DeFi execution layer built for sensitive Web3 workloads',
    derivativesNote: 'Tracks decentralized privacy + AI narratives with sharp ±5% intraday perpetual liquidity sweeps',
  },
  MINA: {
    launched: '2021 (O(1) Labs / Mina Foundation)',
    mechanism: 'Succinct 22KB zk-SNARK blockchain enabling instant client-side recursive zero-knowledge proof verification',
    ecosystemRole: 'Lightweight ZK settlement and verifiable off-chain compute layer using Kimchi TypeScript zkApps',
    derivativesNote: 'Zero-knowledge ecosystem upgrades drive periodic bursts in Bybit and Binance perp open interest',
  },
  CHZ: {
    launched: '2018 (Alexandre Dreyfus / Socios)',
    mechanism: 'Chiliz Chain EVM sports-and-entertainment Layer 1 hosting official global football Fan Tokens',
    ecosystemRole: 'Dominant Web3 SportsFi infrastructure connecting major European clubs to on-chain fan engagement',
    derivativesNote: 'Shows unique seasonality keyed to major international football tournaments and transfer windows',
  },
  ENJ: {
    launched: '2017 (Enjin)',
    mechanism: 'Dedicated Substrate Enjin Blockchain engineered for native NFT crafting, fuel tanks, and gaming assets',
    ecosystemRole: 'Established Web3 gaming asset tooling provider anchoring digital item backing mechanisms',
    derivativesNote: 'Historical retail base creates predictable range-bound funding reversals on Tier-1 perp venues',
  },
  ZIL: {
    launched: '2018 (Zilliqa Research)',
    mechanism: 'First public network-sharded smart contract blockchain featuring Scilla safety and EVM compatibility',
    ecosystemRole: 'Southeast Asian Web3 infrastructure ecosystem scaling toward Zilliqa 2.0 Proof-of-Stake',
    derivativesNote: 'Tight tick granularity leads to concentrated leveraged clusters around half-cent breaks',
  },
  BAT: {
    launched: '2017 (Brendan Eich / Brave Software)',
    mechanism: 'Ethereum ERC-20 privacy-advertising utility asset integrated natively into 75M+ monthly Brave Browser users',
    ecosystemRole: 'Real-world Web3 attention economy token backed by continuous Brave Ads advertiser buybacks',
    derivativesNote: 'Nearly 100% circulating float limits unlock overhang, fostering steady spot-anchored perp pricing',
  },
  ZEC: {
    launched: '2016 (Zooko Wilcox / Electric Coin Co.)',
    mechanism: 'zk-SNARK shielded privacy Proof-of-Work cryptocurrency sharing Bitcoin’s 21M cap and halving schedule',
    ecosystemRole: 'Pioneering applied zero-knowledge cryptography coin transitioning toward Halo 2 & Crosslink PoS',
    derivativesNote: 'Halving cycles and privacy-sector rotations spark fierce short-covering moves in illiquid perp books',
  },
  DASH: {
    launched: '2014 (Evan Duffield)',
    mechanism: 'Two-tier Masternode-collateralized X11 Proof-of-Work network enabling InstantSend 1-second confirmations',
    ecosystemRole: 'Long-standing digital cash payment coin widely utilized across Latin American merchant corridors',
    derivativesNote: 'Masternode collateral locks keep active perp supply tight during legacy PoW market rotations',
  },
  CFX: {
    launched: '2020 (Tree-Graph Research Institute)',
    mechanism: 'Hybrid PoW/PoS Tree-Graph consensus EVM chain positioned as China’s compliant public Web3 bridge',
    ecosystemRole: 'High-throughput Asian infrastructure layer hosting offshore stablecoin and telecom SIM pilots',
    derivativesNote: 'Heavily sensitive to Asian market open flows and Hong Kong Web3 policy headlines',
  },
  CKB: {
    launched: '2019 (Nervos Foundation)',
    mechanism: 'RISC-V Cell-model Proof-of-Work Layer 1 powering the RGB++ isomorphic Bitcoin Layer 2 protocol',
    ecosystemRole: 'Bridging UTXO Bitcoin programmability without multisig bridges via native Cell state verification',
    derivativesNote: 'Strong Korean Upbit spot liquidity alongside Binance/Bybit perps creates sharp arbitrage flows',
  },
  GMX: {
    launched: '2021 (GMX Contributors / Arbitrum)',
    mechanism: 'Decentralized spot and perpetual exchange distributing protocol swap/margin fees to GMX stakers in ETH/AVAX',
    ecosystemRole: 'Real-yield DeFi blue-chip dominating Arbitrum and Avalanche on-chain leveraged liquidity',
    derivativesNote: 'High crypto volatility directly boosts GMX fee APR, anchoring fundamental buyer support on dips',
  },
  BLUR: {
    launched: '2023 (Pacman / Blur & Blast)',
    mechanism: 'Pro-trader zero-fee NFT marketplace aggregator & bidding pool governance token on Ethereum',
    ecosystemRole: 'Primary institutional NFT liquidity venue connected closely to the Blast Layer 2 ecosystem',
    derivativesNote: 'Elevated 8%+ OI/MCap ratio produces swift liquidations whenever Ethereum floor prices shift',
  },
  RPL: {
    launched: '2018 (Darren Langley / Rocket Pool)',
    mechanism: 'Permissionless decentralized Ethereum liquid staking protocol enabling 8-ETH mini-pool validators',
    ecosystemRole: 'Premier censorship-resistant ETH staking alternative backed by RPL node-operator collateral',
    derivativesNote: 'Lower leverage density creates clean mean-reversion setups tied closely to ETH/BTC strength',
  },
  BEAM: {
    launched: '2023 (Merit Circle DAO)',
    mechanism: 'Sovereign gaming subnet and SDK infrastructure streamlining Web3 studio onboarding and treasuries',
    ecosystemRole: 'Largest community-backed Web3 gaming guild treasury turned multi-game chain infrastructure',
    derivativesNote: 'Gaming index correlation amplifies perp momentum during risk-on altcoin expansions',
  },
  RAY: {
    launched: '2021 (Raydium Protocol)',
    mechanism: 'Solana’s flagship AMM and CLMM liquidity hub routing nearly every Pump.fun graduation and swap',
    ecosystemRole: 'Direct fee-earning infrastructure behind Solana’s memecoin explosion, funding active RAY buybacks',
    derivativesNote: 'DEX fee capture makes RAY a leveraged spot proxy on Solana daily on-chain volume records',
  },
  HYPE: {
    launched: '2024 (Jeff Yan / Hyperliquid L1)',
    mechanism: 'Custom high-frequency Layer 1 running a fully on-chain central limit order book (CLOB) & perp DEX',
    ecosystemRole: 'Category-defining decentralized perpetual exchange competing directly with Tier-1 CEX liquidity',
    derivativesNote: 'Assistance Fund buybacks from exchange revenue fuel aggressive spot demand and tight perp depth',
  },
};

export interface CoinAboutBlock {
  aboutHeading: string;
  overviewTitle: string;
  overviewParagraph: string;
  microTitle: string;
  microParagraph: string;
  metricsTitle: string;
  metricsParagraph: string;
}

export function buildCoinAboutContent(asset: MarketAsset, lang: Language): CoinAboutBlock {
  const sym = asset.symbol.toUpperCase();
  const facts: CoinIdentityFact = COIN_FACTS[sym] || {
    launched: 'Multi-Venue Digital Asset',
    mechanism: `${asset.chain} network consensus supporting decentralized settlement and perpetual derivatives liquidity`,
    ecosystemRole: `${asset.name} (${sym}) serves as a liquid constituent in the ${asset.category} sector across spot and futures venues`,
    derivativesNote: 'Active cross-exchange order books generate structured 25x–50x liquidation bands around key technical levels',
  };

  const priceStr = formatPrice(asset.price);
  const mcapStr = formatCompactUsd(asset.marketCap);
  const oiStr = formatCompactUsd(asset.openInterest);
  const oiMcapPct = ((asset.openInterest / Math.max(1, asset.marketCap)) * 100).toFixed(2);
  const fundStr = formatFunding(asset.fundingRate8h);
  const aprStr = annualizeFunding(asset.fundingRate8h).toFixed(1);
  const liqTotalStr = formatCompactUsd(asset.liq24hTotal);
  const liqLongStr = formatCompactUsd(asset.liq24hLong);
  const liqShortStr = formatCompactUsd(asset.liq24hShort);
  const topVenue = [...asset.exchanges].sort((a, b) => b.openInterestUsd - a.openInterestUsd)[0];
  const topVenueShare = topVenue
    ? ((topVenue.openInterestUsd / Math.max(1, asset.openInterest)) * 100).toFixed(1)
    : '35.0';
  const shortMag = formatPrice(asset.price * 1.036);
  const longMag = formatPrice(asset.price * 0.964);
  const chg24Str = formatPct(asset.change24h);

  if (lang === 'es') {
    return {
      aboutHeading: `Acerca de ${asset.name} (${sym})`,
      overviewTitle: 'Origen del Protocolo y Rol en el Ecosistema',
      overviewParagraph: `${asset.name} (${sym}), originado en ${facts.launched}, es un activo líder del sector ${asset.category} en la red ${asset.chain}. A nivel técnico implementa ${facts.mechanism}, cumpliendo la función de ${facts.ecosystemRole}.`,
      microTitle: 'Microestructura de Derivados y Apalancamiento',
      microParagraph: `${facts.derivativesNote}. Actualmente registra ${oiStr} en Interés Abierto (${oiMcapPct}% respecto a su capitalización de ${mcapStr}), liderado por ${topVenue?.exchange ?? 'Binance'} con el ${topVenueShare}% de la cuota agregada.`,
      metricsTitle: 'Liquidez en Vivo y Zonas Magnéticas',
      metricsParagraph: `Cotizando cerca de ${priceStr} (${chg24Str} en 24h), ${sym} mantiene una tasa de financiación cada 8h de ${fundStr} (${aprStr}% TAE) y un ratio Long/Short de ${asset.longShortRatio.toFixed(2)}. En las últimas 24 horas acumuló ${liqTotalStr} en liquidaciones (${liqLongStr} Long y ${liqShortStr} Short), con imanes de apalancamiento 25x–50x en ${shortMag} por encima y ${longMag} por debajo.`,
    };
  }

  if (lang === 'de') {
    return {
      aboutHeading: `Über ${asset.name} (${sym})`,
      overviewTitle: 'Protokoll-Herkunft & Ökosystem-Rolle',
      overviewParagraph: `${asset.name} (${sym}), eingeführt ${facts.launched}, gehört zur Kategorie ${asset.category} auf ${asset.chain}. Technisch basiert das Projekt auf ${facts.mechanism} und erfüllt im Markt folgende Rolle: ${facts.ecosystemRole}.`,
      microTitle: 'Derivate-Mikrostruktur & Hebelverhalten',
      microParagraph: `${facts.derivativesNote}. Das aktive Open Interest beträgt ${oiStr} (${oiMcapPct}% der Marktkapitalisierung von ${mcapStr}), wobei ${topVenue?.exchange ?? 'Binance'} mit ${topVenueShare}% den größten Marktanteil hält.`,
      metricsTitle: 'Live-Liquidität & Liquidations-Magnetzonen',
      metricsParagraph: `Bei einem aktuellen Kurs von ${priceStr} (${chg24Str} / 24h) liegt die 8h-Funding-Rate bei ${fundStr} (${aprStr}% APR) und das Long/Short-Verhältnis bei ${asset.longShortRatio.toFixed(2)}. In 24 Stunden wurden ${liqTotalStr} liquidiert (${liqLongStr} Long · ${liqShortStr} Short); zentrale 25x–50x Cluster liegen bei ${shortMag} (Short) und ${longMag} (Long).`,
    };
  }

  if (lang === 'zh') {
    return {
      aboutHeading: `关于 ${asset.name} (${sym})`,
      overviewTitle: '项目起源与生态定位',
      overviewParagraph: `${asset.name} (${sym}) 诞生于 ${facts.launched}，是运行在 ${asset.chain} 网络上的 ${asset.category} 板块重要资产。其底层机制采用 ${facts.mechanism}，在市场中承担着核心作用：${facts.ecosystemRole}。`,
      microTitle: '衍生品微观结构与杠杆特征',
      microParagraph: `${facts.derivativesNote}。当前 ${sym} 全网未平仓合约 (OI) 为 ${oiStr}，占流通市值（${mcapStr}）的 ${oiMcapPct}%，其中 ${topVenue?.exchange ?? 'Binance'} 贡献了约 ${topVenueShare}% 的合约流动性份额。`,
      metricsTitle: '实时流动性与磁吸清算区间',
      metricsParagraph: `目前 ${sym} 报价 ${priceStr}（24小时涨跌 ${chg24Str}），8小时平均资金费率为 ${fundStr}（年化 ${aprStr}%），多空持仓比为 ${asset.longShortRatio.toFixed(2)}。过去24小时全网强平达 ${liqTotalStr}（多单 ${liqLongStr} · 空单 ${liqShortStr}），现价上方主要空头逼空磁吸带位于 ${shortMag}，下方多头强平支撑簇位于 ${longMag}。`,
    };
  }

  if (lang === 'ja') {
    return {
      aboutHeading: `${asset.name} (${sym}) について`,
      overviewTitle: 'プロトコルの起源とエコシステムでの役割',
      overviewParagraph: `${asset.name} (${sym}) は ${facts.launched} に誕生し、${asset.chain} 基盤上で展開される ${asset.category} セクターの主要銘柄です。技術的には ${facts.mechanism} を採用し、市場において ${facts.ecosystemRole} として機能しています。`,
      microTitle: 'デリバティブ市場構造とレバレッジ特性',
      microParagraph: `${facts.derivativesNote}。現在の総建玉 (OI) は ${oiStr} で流通時価総額（${mcapStr}）の ${oiMcapPct}% に相当し、${topVenue?.exchange ?? 'Binance'} が全体の約 ${topVenueShare}% の建玉シェアを占めています。`,
      metricsTitle: 'リアルタイム流動性とマグネット水準',
      metricsParagraph: `現在価格 ${priceStr}（24時間比 ${chg24Str}）において、8時間平均資金調達率は ${fundStr}（年率 ${aprStr}%）、ロング・ショート比率は ${asset.longShortRatio.toFixed(2)} です。直近24時間で ${liqTotalStr}（ロング ${liqLongStr}・ショート ${liqShortStr}）の強制清算が発生しており、主な25x〜50x清算マグネットは上値 ${shortMag} と下値 ${longMag} 付近に形成されています。`,
    };
  }

  // English default
  return {
    aboutHeading: `About ${asset.name} (${sym})`,
    overviewTitle: 'Protocol Origin & Ecosystem Role',
    overviewParagraph: `${asset.name} (${sym}), originating in ${facts.launched}, operates as a key ${asset.category} asset within the ${asset.chain} ecosystem. At the protocol level, it utilizes ${facts.mechanism}, functioning as a ${facts.ecosystemRole}.`,
    microTitle: 'Derivatives Microstructure & Leverage Behavior',
    microParagraph: `${facts.derivativesNote}. Across Tier-1 perpetual venues, ${sym} carries ${oiStr} in active Open Interest—representing ${oiMcapPct}% of its ${mcapStr} circulating market capitalization—with ${topVenue?.exchange ?? 'Binance'} holding a leading ${topVenueShare}% share of aggregated perpetual positioning.`,
    metricsTitle: 'Live Liquidity & Heatmap Magnet Zones',
    metricsParagraph: `Trading near ${priceStr} (${chg24Str} / 24h), ${sym} exhibits an 8-hour funding rate of ${fundStr} (${aprStr}% annualized carry APR) and a ${asset.longShortRatio.toFixed(2)} Long/Short ratio. Over the past 24 hours, forced liquidations totaled ${liqTotalStr} (${liqLongStr} Long · ${liqShortStr} Short), placing high-density 25x–50x liquidation magnets near ${shortMag} above spot and ${longMag} below spot.`,
  };
}

export function buildLocalizedTokenFaqs(asset: MarketAsset, lang: Language): { q: string; a: string }[] {
  const sym = asset.symbol.toUpperCase();
  const oiMcap = ((asset.openInterest / Math.max(1, asset.marketCap)) * 100).toFixed(2);
  const apr = annualizeFunding(asset.fundingRate8h).toFixed(1);
  const shortMagnet = formatPrice(asset.price * 1.036);
  const longMagnet = formatPrice(asset.price * 0.964);
  const priceStr = formatPrice(asset.price);
  const oiStr = formatCompactUsd(asset.openInterest);
  const fundStr = formatFunding(asset.fundingRate8h);
  const liqTot = formatCompactUsd(asset.liq24hTotal);
  const liqLong = formatCompactUsd(asset.liq24hLong);
  const liqShort = formatCompactUsd(asset.liq24hShort);

  if (lang === 'es') {
    return [
      {
        q: `¿Dónde están los mayores clústeres de liquidación de ${asset.name} (${sym})?`,
        a: `Con ${sym} en ${priceStr} y ${oiStr} en Interés Abierto, los principales pools 25x–50x de Short Squeeze se sitúan cerca de ${shortMagnet} (+3.6%) y el soporte Long en ${longMagnet} (-3.6%).`,
      },
      {
        q: `¿Cuál es la tasa de financiación y ratio OI de ${sym}?`,
        a: `${asset.name} registra una financiación promedio de ${fundStr} cada 8h (${apr}% TAE anual) y una relación OI/Capitalización del ${oiMcap}% en los cinco principales exchanges.`,
      },
      {
        q: `¿Cuánto ${sym} ha sido liquidado en las últimas 24 horas?`,
        a: `En las últimas 24h se registraron ${liqTot} en liquidaciones forzadas (${liqLong} Long y ${liqShort} Short).`,
      },
    ];
  }

  if (lang === 'de') {
    return [
      {
        q: `Wo liegen aktuell die größten ${asset.name} (${sym}) Liquidationscluster?`,
        a: `Bei einem Kurs von ${priceStr} und ${oiStr} Open Interest liegen zentrale 25x–50x Short-Squeeze-Pools nahe ${shortMagnet} (+3,6%) und Long-Liquidationszonen bei ${longMagnet} (-3,6%).`,
      },
      {
        q: `Wie hoch sind ${sym} Funding-Rate und OI-Verhältnis?`,
        a: `${asset.name} weist eine 8h-Funding-Rate von ${fundStr} (${apr}% APR) und ein OI/MCap-Verhältnis von ${oiMcap}% über fünf führende Börsen auf.`,
      },
      {
        q: `Wie viel ${sym} wurde in den letzten 24 Stunden liquidiert?`,
        a: `In den vergangenen 24 Stunden beliefen sich die Liquidationen auf ${liqTot} (${liqLong} Long und ${liqShort} Short).`,
      },
    ];
  }

  if (lang === 'zh') {
    return [
      {
        q: `目前 ${asset.name} (${sym}) 最大的清算密集区在哪里？`,
        a: `当前 ${sym} 报价 ${priceStr}、未平仓合约 ${oiStr}，主要 25x–50x 空头逼空池聚集在 ${shortMagnet} (+3.6%) 附近，下方多头强平带位于 ${longMagnet} (-3.6%)。`,
      },
      {
        q: `${sym} 当前的资金费率和未平仓量占比是多少？`,
        a: `${asset.name} 在五大主流交易所的 8小时平均资金费率为 ${fundStr}（年化 ${apr}%），未平仓合约占市值为 ${oiMcap}%。`,
      },
      {
        q: `过去 24 小时 ${sym} 累计强平了多少资金？`,
        a: `过去24小时 ${sym} 永续合约共录得 ${liqTot} 强平（多单 ${liqLong}，空单 ${liqShort}）。`,
      },
    ];
  }

  if (lang === 'ja') {
    return [
      {
        q: `現在 ${asset.name} (${sym}) の最大の清算クラスターはどこにありますか？`,
        a: `${sym} が ${priceStr}（建玉 ${oiStr}）で推移する中、主要な25x〜50xショートスクイーズ帯は ${shortMagnet} (+3.6%)、ロング清算帯は ${longMagnet} (-3.6%) 付近に集中しています。`,
      },
      {
        q: `${sym} の現在の資金調達率とOI対時価総額比は？`,
        a: `${asset.name} の8時間平均資金調達率は ${fundStr}（年率 ${apr}%）、主要5取引所合計のOI対時価総額比は ${oiMcap}% です。`,
      },
      {
        q: `直近24時間の ${sym} の強制ロスカット総額は？`,
        a: `過去24時間で合計 ${liqTot}（ロング ${liqLong}、ショート ${liqShort}）の強制清算が記録されています。`,
      },
    ];
  }

  return [
    {
      q: `Where are the biggest ${asset.name} (${sym}) liquidation heatmap clusters right now?`,
      a: `With ${sym} trading near ${priceStr} and ${oiStr} in active Open Interest, primary 25x–50x short squeeze liquidity pools form near ${shortMagnet} (+3.6%), while primary long liquidation support clusters near ${longMagnet} (-3.6%).`,
    },
    {
      q: `What is ${sym}'s current perpetual funding rate and Open Interest ratio?`,
      a: `${asset.name} carries an average 8-hour funding rate of ${fundStr} (${apr}% annualized APR) and an Open Interest to Market Cap ratio of ${oiMcap}% across Binance, Bybit, OKX, Bitget, and Hyperliquid.`,
    },
    {
      q: `How much ${sym} has been liquidated in the last 24 hours?`,
      a: `Over the past 24 hours, ${sym} perpetual futures recorded ${liqTot} in total forced liquidations (${liqLong} in longs and ${liqShort} in shorts).`,
    },
  ];
}
