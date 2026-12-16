import React, { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, Maximize2, ShieldCheck } from 'lucide-react';
import { LiquidationHeatmapCanvas } from '../components/LiquidationHeatmapCanvas';
import { MemeTrackLogo } from '../components/MemeTrackLogo';
import { Language, MarketAsset } from '../types/market';

interface FullscreenLiqMapPageProps {
  assets: MarketAsset[];
  initialSymbol?: string;
  lang: Language;
  onNavigate: (path: string) => void;
}

const QUICK_SYMBOLS = ['BTC', 'ETH', 'SOL', 'PEPE', 'WIF', 'DOGE', 'BONK', 'SUI', 'HYPE'];

export const FullscreenLiqMapPage: React.FC<FullscreenLiqMapPageProps> = ({
  assets,
  initialSymbol = 'BTC',
  lang,
  onNavigate,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>(initialSymbol.toUpperCase());
  const [canvasHeight, setCanvasHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.max(480, window.innerHeight - 108) : 640,
  );

  useEffect(() => {
    setSelectedSymbol(initialSymbol.toUpperCase());
  }, [initialSymbol]);

  useEffect(() => {
    const onResize = () => {
      setCanvasHeight(Math.max(460, window.innerHeight - 108));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleSelectSymbol = (sym: string) => {
    const upper = sym.toUpperCase();
    setSelectedSymbol(upper);
    onNavigate(`/liq-map/${upper.toLowerCase()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05070D] text-slate-100">
      {/* Ultra-slim dedicated fullscreen header */}
      <header className="h-12 border-b border-[#1B2436] bg-[#080C16] px-3 sm:px-5 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/liquidation-heatmap')}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#1B2436] bg-[#0B101D] text-xs text-slate-300 hover:text-white hover:border-emerald-500/50 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Terminal</span>
          </button>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center"
          >
            <MemeTrackLogo compact />
          </a>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10.5px] font-mono font-bold text-emerald-400 whitespace-nowrap">
            <Maximize2 className="w-3 h-3" /> LIQ MAP · 100% FREE · NO LOGIN
          </span>
        </div>

        {/* Quick coin switcher */}
        <div className="flex items-center gap-1 shrink-0">
          {QUICK_SYMBOLS.map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => handleSelectSymbol(sym)}
              className={`px-2 py-1 rounded text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                selectedSymbol === sym
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-[#0B101D] text-slate-400 hover:text-white border border-[#1B2436]'
              }`}
            >
              {sym}
            </button>
          ))}
        </div>

        {/* Subtle sponsored partner CTA */}
        <a
          href="https://www.bungee.exchange/dashboard/evaluations?ref=CHILL"
          target="_blank"
          rel="noopener sponsored"
          className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/20 shrink-0"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Trade Static DD · Bungee -10% (CHILL)</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </header>

      {/* Full-viewport 2D Liquidation Heatmap */}
      <main className="flex-1 p-2 sm:p-3 flex flex-col">
        <div className="flex-1 rounded-xl border border-[#1B2436] bg-[#0B0F19] overflow-hidden">
          <LiquidationHeatmapCanvas
            assets={assets}
            selectedSymbol={selectedSymbol}
            onSelectSymbol={handleSelectSymbol}
            lang={lang}
            height={canvasHeight}
          />
        </div>
      </main>
    </div>
  );
};
