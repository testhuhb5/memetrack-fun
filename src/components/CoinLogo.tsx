import React, { useEffect, useMemo, useState } from 'react';
import { AssetCategory } from '../types/market';

interface CoinLogoProps {
  symbol: string;
  name?: string;
  imageUrl?: string;
  category?: AssetCategory;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

// Well-known CoinGecko image IDs for instant first-paint logos before /coins/markets refresh
const STATIC_LOGO_MAP: Record<string, string> = {
  BTC: 'https://assets.coincap.io/assets/icons/btc@2x.png',
  ETH: 'https://assets.coincap.io/assets/icons/eth@2x.png',
  SOL: 'https://assets.coincap.io/assets/icons/sol@2x.png',
  XRP: 'https://assets.coincap.io/assets/icons/xrp@2x.png',
  BNB: 'https://assets.coincap.io/assets/icons/bnb@2x.png',
  DOGE: 'https://assets.coincap.io/assets/icons/doge@2x.png',
  ADA: 'https://assets.coincap.io/assets/icons/ada@2x.png',
  TRX: 'https://assets.coincap.io/assets/icons/trx@2x.png',
  AVAX: 'https://assets.coincap.io/assets/icons/avax@2x.png',
  LINK: 'https://assets.coincap.io/assets/icons/link@2x.png',
  TON: 'https://assets.coincap.io/assets/icons/ton@2x.png',
  XLM: 'https://assets.coincap.io/assets/icons/xlm@2x.png',
  SHIB: 'https://assets.coincap.io/assets/icons/shib@2x.png',
  SUI: 'https://assets.coincap.io/assets/icons/sui@2x.png',
  DOT: 'https://assets.coincap.io/assets/icons/dot@2x.png',
  HBAR: 'https://assets.coincap.io/assets/icons/hbar@2x.png',
  BCH: 'https://assets.coincap.io/assets/icons/bch@2x.png',
  UNI: 'https://assets.coincap.io/assets/icons/uni@2x.png',
  LTC: 'https://assets.coincap.io/assets/icons/ltc@2x.png',
  PEPE: 'https://assets.coincap.io/assets/icons/pepe@2x.png',
  NEAR: 'https://assets.coincap.io/assets/icons/near@2x.png',
  APT: 'https://assets.coincap.io/assets/icons/apt@2x.png',
  AAVE: 'https://assets.coincap.io/assets/icons/aave@2x.png',
  ICP: 'https://assets.coincap.io/assets/icons/icp@2x.png',
  ETC: 'https://assets.coincap.io/assets/icons/etc@2x.png',
  FIL: 'https://assets.coincap.io/assets/icons/fil@2x.png',
  ATOM: 'https://assets.coincap.io/assets/icons/atom@2x.png',
  ARB: 'https://assets.coincap.io/assets/icons/arb@2x.png',
  OP: 'https://assets.coincap.io/assets/icons/op@2x.png',
  ALGO: 'https://assets.coincap.io/assets/icons/algo@2x.png',
  VET: 'https://assets.coincap.io/assets/icons/vet@2x.png',
  INJ: 'https://assets.coincap.io/assets/icons/inj@2x.png',
  GRT: 'https://assets.coincap.io/assets/icons/grt@2x.png',
  MKR: 'https://assets.coincap.io/assets/icons/mkr@2x.png',
  LDO: 'https://assets.coincap.io/assets/icons/ldo@2x.png',
  RUNE: 'https://assets.coincap.io/assets/icons/rune@2x.png',
  FTM: 'https://assets.coincap.io/assets/icons/ftm@2x.png',
  SAND: 'https://assets.coincap.io/assets/icons/sand@2x.png',
  MANA: 'https://assets.coincap.io/assets/icons/mana@2x.png',
  AXS: 'https://assets.coincap.io/assets/icons/axs@2x.png',
  BONK: 'https://assets.coincap.io/assets/icons/bonk@2x.png',
  FLOKI: 'https://assets.coincap.io/assets/icons/floki@2x.png',
  ZEC: 'https://assets.coincap.io/assets/icons/zec@2x.png',
  DASH: 'https://assets.coincap.io/assets/icons/dash@2x.png',
  CRV: 'https://assets.coincap.io/assets/icons/crv@2x.png',
  COMP: 'https://assets.coincap.io/assets/icons/comp@2x.png',
  SNX: 'https://assets.coincap.io/assets/icons/snx@2x.png',
  CAKE: 'https://assets.coincap.io/assets/icons/cake@2x.png',
};

const CATEGORY_GRADIENTS: Record<AssetCategory, [string, string]> = {
  Majors: ['#F59E0B', '#D97706'],
  'Solana Memes': ['#8B5CF6', '#10B981'],
  'ETH Memes': ['#10B981', '#0D9488'],
  'Base & Multi': ['#0EA5E9', '#2563EB'],
  'Alt L1': ['#06B6D4', '#0284C7'],
  'DeFi & AI': ['#22C55E', '#15803D'],
  'Layer 2': ['#6366F1', '#8B5CF6'],
};

const SIZE_CLASSES = {
  xs: 'w-4 h-4 text-[8px]',
  sm: 'w-6 h-6 text-[10px]',
  md: 'w-8 h-8 text-xs',
  lg: 'w-11 h-11 text-sm',
};

function hashGradient(sym: string, category?: AssetCategory): [string, string] {
  if (category && CATEGORY_GRADIENTS[category]) return CATEGORY_GRADIENTS[category];
  let h = 0;
  for (let i = 0; i < sym.length; i++) h = (h * 31 + sym.charCodeAt(i)) | 0;
  const palettes: [string, string][] = [
    ['#10B981', '#059669'],
    ['#06B6D4', '#0284C7'],
    ['#F59E0B', '#EA580C'],
    ['#8B5CF6', '#6D28D9'],
    ['#EC4899', '#BE185D'],
    ['#14B8A6', '#0F766E'],
  ];
  return palettes[Math.abs(h) % palettes.length];
}

export const CoinLogo: React.FC<CoinLogoProps> = ({
  symbol,
  name,
  imageUrl,
  category,
  size = 'sm',
  className = '',
}) => {
  const symUpper = symbol.toUpperCase();
  const candidates = useMemo(() => {
    const list: string[] = [];
    if (imageUrl) list.push(imageUrl);
    if (STATIC_LOGO_MAP[symUpper]) {
      if (!list.includes(STATIC_LOGO_MAP[symUpper])) list.push(STATIC_LOGO_MAP[symUpper]);
    } else {
      const cdn = `https://assets.coincap.io/assets/icons/${symbol.toLowerCase()}@2x.png`;
      list.push(cdn);
    }
    return list;
  }, [imageUrl, symbol, symUpper]);

  const [idx, setIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setIdx(0);
    setLoaded(false);
  }, [imageUrl, symUpper]);

  const currentSrc = idx < candidates.length ? candidates[idx] : null;
  const [c1, c2] = hashGradient(symUpper, category);
  const initials = symUpper.slice(0, symUpper.length > 4 ? 3 : 2);

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden ring-1 ring-slate-200/80 dark:ring-white/10 shadow-xs transition-transform duration-200 group-hover:scale-105 ${SIZE_CLASSES[size]} ${className}`}
      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      title={name ? `${name} (${symUpper})` : symUpper}
    >
      {/* Crisp vector-styled monogram always rendered beneath as zero-broken fallback */}
      <span className="font-mono font-bold tracking-tighter text-white select-none leading-none">
        {initials}
      </span>

      {currentSrc && (
        <img
          src={currentSrc}
          alt={name ? `${name} logo` : `${symUpper} logo`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false);
            setIdx((prev) => prev + 1);
          }}
          className={`absolute inset-0 w-full h-full object-cover bg-slate-900/20 transition-opacity duration-200 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </span>
  );
};
