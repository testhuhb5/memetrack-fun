import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getT } from '../i18n/translations';
import { Candle, Language, MarketAsset } from '../types/market';
import { fetchCandles, fetchOrderbookDepth, HeatmapTimeframe } from '../services/marketApi';
import { formatCompactUsd, formatPct, formatPrice } from '../utils/format';
import { CoinLogo } from './CoinLogo';

const LOCALE_MAP: Record<Language, string> = {
  en: 'en-US',
  es: 'es-ES',
  de: 'de-DE',
  zh: 'zh-CN',
  ja: 'ja-JP',
};

interface LiquidationHeatmapCanvasProps {
  assets: MarketAsset[];
  selectedSymbol: string;
  onSelectSymbol: (sym: string) => void;
  lang: Language;
  height?: number;
}

type HeatmapPalette = 'coinglass' | 'memetrack';
type ExchangeScope = 'All' | 'Binance' | 'Bybit' | 'OKX' | 'Hyperliquid';

// Viridis/Thermal gradient interpolators (0..1)
function samplePalette(t: number, palette: HeatmapPalette): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  const stops: [number, [number, number, number]][] =
    palette === 'coinglass'
      ? [
          [0.0, [8, 11, 22]],
          [0.18, [26, 16, 72]],
          [0.38, [18, 86, 136]],
          [0.58, [16, 163, 146]],
          [0.78, [132, 225, 86]],
          [1.0, [253, 224, 71]],
        ]
      : [
          [0.0, [6, 9, 17]],
          [0.2, [13, 35, 68]],
          [0.42, [2, 132, 199]],
          [0.64, [20, 184, 166]],
          [0.84, [163, 230, 53]],
          [1.0, [250, 204, 21]],
        ];

  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (clamped >= t0 && clamped <= t1) {
      const f = (clamped - t0) / (t1 - t0 || 1);
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * f),
        Math.round(c0[1] + (c1[1] - c0[1]) * f),
        Math.round(c0[2] + (c1[2] - c0[2]) * f),
      ];
    }
  }
  return stops[stops.length - 1][1];
}

function formatAxisPrice(price: number): string {
  if (price >= 1000) return price.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (price >= 10) return price.toFixed(2);
  if (price >= 0.1) return price.toFixed(4);
  if (price >= 0.001) return price.toFixed(5);
  return price.toFixed(7);
}

export const LiquidationHeatmapCanvas: React.FC<LiquidationHeatmapCanvasProps> = ({
  assets,
  selectedSymbol,
  onSelectSymbol,
  lang,
  height = 500,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [timeframe, setTimeframe] = useState<HeatmapTimeframe>('24h');
  const [exchange, setExchange] = useState<ExchangeScope>('All');
  const [palette, setPalette] = useState<HeatmapPalette>('coinglass');
  const [candles, setCandles] = useState<Candle[]>([]);
  const [candlesLive, setCandlesLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [visibleBars, setVisibleBars] = useState<number>(96);
  const [viewEndOffset, setViewEndOffset] = useState<number>(0);
  const [lockedY, setLockedY] = useState<boolean>(true);
  const [depthWalls, setDepthWalls] = useState<{
    topAsk: { price: number; sizeUsd: number } | null;
    topBid: { price: number; sizeUsd: number } | null;
    venue: string;
  } | null>(null);
  const [pinnedTarget, setPinnedTarget] = useState<{
    price: number;
    liqUsd: number;
    side: 'short' | 'long';
  } | null>(null);
  const dragRef = useRef<{ active: boolean; moved: boolean; startX: number; startOffset: number }>({
    active: false,
    moved: false,
    startX: 0,
    startOffset: 0,
  });
  const t = getT(lang).canvas;
  const dateLocale = LOCALE_MAP[lang] || 'en-US';
  const [hoverInfo, setHoverInfo] = useState<{
    x: number;
    y: number;
    candle: Candle;
    price: number;
    liqUsd: number;
    side: 'short' | 'long';
  } | null>(null);

  const activeAsset = useMemo(
    () => assets.find((a) => a.symbol === selectedSymbol) ?? assets[0],
    [assets, selectedSymbol]
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchCandles(activeAsset, timeframe).then((res) => {
      if (!cancelled) {
        setCandles(res.candles);
        setCandlesLive(res.isLive);
        setViewEndOffset(0);
        setVisibleBars(Math.min(96, res.candles.length || 96));
        setPinnedTarget(null);
        setLoading(false);
      }
    });
    fetchOrderbookDepth(activeAsset).then((d) => {
      if (!cancelled) {
        const topAsk = d.asks.slice().sort((a, b) => b.sizeUsd - a.sizeUsd)[0] || null;
        const topBid = d.bids.slice().sort((a, b) => b.sizeUsd - a.sizeUsd)[0] || null;
        setDepthWalls({
          topAsk: topAsk ? { price: topAsk.price, sizeUsd: topAsk.sizeUsd } : null,
          topBid: topBid ? { price: topBid.price, sizeUsd: topBid.sizeUsd } : null,
          venue: d.venue,
        });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeAsset.symbol, timeframe]);

  // Precompute 2D liquidation grid [col][bin] and right-side profile
  const model = useMemo(() => {
    if (candles.length === 0) return null;
    const bins = 96;
    let minP = Infinity;
    let maxP = -Infinity;
    let maxVol = 0;

    for (const c of candles) {
      if (c.low < minP) minP = c.low;
      if (c.high > maxP) maxP = c.high;
      if (c.volume > maxVol) maxVol = c.volume;
    }

    const padRange = (maxP - minP) * 0.24 || maxP * 0.04;
    const pLow = Math.max(0, minP - padRange);
    const pHigh = maxP + padRange;
    const pSpan = pHigh - pLow || 1;

    const exMult =
      exchange === 'All'
        ? 1.0
        : exchange === 'Binance'
        ? 0.36
        : exchange === 'Bybit'
        ? 0.25
        : exchange === 'OKX'
        ? 0.17
        : 0.11;

    const cols = candles.length;
    // matrix[col * bins + bin]
    const grid = new Float32Array(cols * bins);
    const activePool = new Float32Array(bins);

    // Leverage tiers (distance %, relative intensity)
    const tiers = [
      { dist: 0.0085, weight: 0.85 }, // 100x
      { dist: 0.0175, weight: 1.35 }, // 50x
      { dist: 0.036, weight: 1.15 },  // 25x
      { dist: 0.072, weight: 0.7 },   // 10x
    ];

    const oiScale = (activeAsset.openInterest * exMult) / Math.max(1, cols * 3.5);

    for (let col = 0; col < cols; col++) {
      const c = candles[col];
      const volWeight = 0.55 + (c.volume / (maxVol || 1)) * 1.45;
      const anchor = (c.open + c.close + c.high + c.low) / 4;

      // Clear swept pools where candle wick traversed price bin
      for (let b = 0; b < bins; b++) {
        const binPrice = pLow + ((b + 0.5) / bins) * pSpan;
        if (binPrice >= c.low && binPrice <= c.high) {
          activePool[b] *= 0.14;
        }
      }

      // Inject new leverage liquidation clusters above & below anchor
      for (const tier of tiers) {
        const upPrice = anchor * (1 + tier.dist);
        const dnPrice = anchor * (1 - tier.dist);
        const upBin = Math.floor(((upPrice - pLow) / pSpan) * bins);
        const dnBin = Math.floor(((dnPrice - pLow) / pSpan) * bins);
        const addAmt = oiScale * volWeight * tier.weight;

        for (let offset = -2; offset <= 2; offset++) {
          const g = Math.exp(-(offset * offset) / 2.2);
          if (upBin + offset >= 0 && upBin + offset < bins) {
            activePool[upBin + offset] += addAmt * g * 0.52;
          }
          if (dnBin + offset >= 0 && dnBin + offset < bins) {
            activePool[dnBin + offset] += addAmt * g * 0.48;
          }
        }
      }

      for (let b = 0; b < bins; b++) {
        grid[col * bins + b] = activePool[b];
      }
    }

    let maxCell = 0;
    for (let i = 0; i < grid.length; i++) {
      if (grid[i] > maxCell) maxCell = grid[i];
    }
    let maxProfile = 0;
    for (let b = 0; b < bins; b++) {
      if (activePool[b] > maxProfile) maxProfile = activePool[b];
    }

    // Find top magnet above & below spot + total imbalance ratio
    const spot = candles[candles.length - 1].close;
    let topShortMagnet = { price: spot * 1.02, usd: 0 };
    let topLongMagnet = { price: spot * 0.98, usd: 0 };
    let shortTotalUsd = 0;
    let longTotalUsd = 0;
    for (let b = 0; b < bins; b++) {
      const bp = pLow + ((b + 0.5) / bins) * pSpan;
      if (bp > spot) {
        shortTotalUsd += activePool[b];
        if (activePool[b] > topShortMagnet.usd) {
          topShortMagnet = { price: bp, usd: activePool[b] };
        }
      }
      if (bp < spot) {
        longTotalUsd += activePool[b];
        if (activePool[b] > topLongMagnet.usd) {
          topLongMagnet = { price: bp, usd: activePool[b] };
        }
      }
    }

    const imbalanceRatio =
      shortTotalUsd >= longTotalUsd
        ? Number((shortTotalUsd / Math.max(1, longTotalUsd)).toFixed(2))
        : Number((longTotalUsd / Math.max(1, shortTotalUsd)).toFixed(2));
    const imbalanceSide: 'short' | 'long' = shortTotalUsd >= longTotalUsd ? 'short' : 'long';

    return {
      bins,
      cols,
      pLow,
      pHigh,
      pSpan,
      maxVol,
      maxCell: maxCell || 1,
      maxProfile: maxProfile || 1,
      grid,
      profile: activePool,
      topShortMagnet,
      topLongMagnet,
      imbalanceRatio,
      imbalanceSide,
      spot,
    };
  }, [candles, activeAsset.openInterest, exchange]);

  // Draw on high-DPI canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !model) return;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = container.clientWidth;
      const cssHeight = height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(cssHeight * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${cssHeight}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const leftScaleW = 54;
      const rightAxisW = 84;
      const bottomAxisH = 26;
      const topPad = 10;
      const plotX = leftScaleW;
      const plotY = topPad;
      const plotW = Math.max(120, width - leftScaleW - rightAxisW);
      const plotH = Math.max(120, cssHeight - topPad - bottomAxisH);

      // Viewport slice for TradingView-style pan & zoom
      const totalCols = model.cols;
      const clampedVis = Math.max(20, Math.min(totalCols, visibleBars));
      const maxOffset = Math.max(0, totalCols - clampedVis);
      const safeOffset = Math.max(0, Math.min(maxOffset, viewEndOffset));
      const endIdx = totalCols - safeOffset;
      const startIdx = Math.max(0, endIdx - clampedVis);
      const visCols = Math.max(1, endIdx - startIdx);

      // Compute Y bounds (locked across all loaded history or fitted to visible range)
      let pLow = model.pLow;
      let pHigh = model.pHigh;
      let pSpan = model.pSpan;
      if (!lockedY) {
        let vMin = Infinity;
        let vMax = -Infinity;
        for (let c = startIdx; c < endIdx; c++) {
          if (candles[c].low < vMin) vMin = candles[c].low;
          if (candles[c].high > vMax) vMax = candles[c].high;
        }
        const vPad = (vMax - vMin) * 0.22 || vMax * 0.04;
        pLow = Math.max(0, vMin - vPad);
        pHigh = vMax + vPad;
        pSpan = pHigh - pLow || 1;
      }

      // 1. Deep terminal obsidian background
      ctx.fillStyle = '#060810';
      ctx.fillRect(0, 0, width, cssHeight);

      // 2. Render 2D thermal liquidation heatmap cells for visible range
      const colW = plotW / visCols;
      const fullBinH = plotH / model.bins;

      for (let vc = 0; vc < visCols; vc++) {
        const c = startIdx + vc;
        const x = plotX + vc * colW;
        for (let b = 0; b < model.bins; b++) {
          const val = model.grid[c * model.bins + b];
          const norm = Math.pow(val / model.maxCell, 0.58);
          if (norm < 0.03) continue;
          const binLowPrice = model.pLow + (b / model.bins) * model.pSpan;
          const binHighPrice = model.pLow + ((b + 1) / model.bins) * model.pSpan;
          if (binHighPrice < pLow || binLowPrice > pHigh) continue;
          const yTop = plotY + plotH - ((binHighPrice - pLow) / pSpan) * plotH;
          const yBot = plotY + plotH - ((binLowPrice - pLow) / pSpan) * plotH;
          const cellH = Math.max(1, yBot - yTop);
          const [r, g, bl] = samplePalette(norm, palette);
          ctx.fillStyle = `rgb(${r},${g},${bl})`;
          ctx.fillRect(x, yTop, Math.ceil(colW) + 0.4, Math.ceil(cellH) + 0.4);
        }
      }

      // 3. Subtle horizontal price gridlines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = 1;
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      const yTicks = 7;
      for (let i = 0; i <= yTicks; i++) {
        const frac = i / yTicks;
        const py = plotY + plotH - frac * plotH;
        const pVal = pLow + frac * pSpan;
        ctx.beginPath();
        ctx.moveTo(plotX, py);
        ctx.lineTo(plotX + plotW, py);
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.fillText(formatAxisPrice(pVal), plotX + plotW + 8, py);
      }

      // 4. Bottom volume histogram (subtle translucent)
      const volMaxH = plotH * 0.14;
      for (let vc = 0; vc < visCols; vc++) {
        const candle = candles[startIdx + vc];
        const vh = (candle.volume / (model.maxVol || 1)) * volMaxH;
        const vx = plotX + vc * colW + colW * 0.15;
        const vw = Math.max(1.5, colW * 0.7);
        ctx.fillStyle = candle.close >= candle.open ? 'rgba(16,185,129,0.22)' : 'rgba(244,63,94,0.22)';
        ctx.fillRect(vx, plotY + plotH - vh, vw, vh);
      }

      // 5. Real OHLC Candlesticks overlaid cleanly
      const priceToY = (p: number) => plotY + plotH - ((p - pLow) / pSpan) * plotH;
      const bodyW = Math.max(2, Math.min(11, colW * 0.62));

      for (let vc = 0; vc < visCols; vc++) {
        const candle = candles[startIdx + vc];
        const cx = plotX + (vc + 0.5) * colW;
        const yHigh = priceToY(candle.high);
        const yLow = priceToY(candle.low);
        const yOpen = priceToY(candle.open);
        const yClose = priceToY(candle.close);
        const isUp = candle.close >= candle.open;

        ctx.strokeStyle = isUp ? '#22C55E' : '#F43F5E';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, yHigh);
        ctx.lineTo(cx, yLow);
        ctx.stroke();

        const top = Math.min(yOpen, yClose);
        const h = Math.max(1.5, Math.abs(yClose - yOpen));
        ctx.fillStyle = isUp ? '#22C55E' : '#F43F5E';
        ctx.fillRect(cx - bodyW / 2, top, bodyW, h);
      }

      // 6. Current Spot Price dashed line + highlighted axis badge
      const spotY = Math.max(plotY, Math.min(plotY + plotH, priceToY(model.spot)));
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(plotX, spotY);
      ctx.lineTo(plotX + plotW, spotY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#FACC15';
      ctx.fillRect(plotX + plotW + 2, spotY - 10, rightAxisW - 6, 20);
      ctx.fillStyle = '#060810';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText(formatAxisPrice(model.spot), plotX + plotW + 7, spotY);

      // 7. Right-edge horizontal Liquidation Profile overlay
      const profMaxW = Math.min(54, plotW * 0.08);
      for (let b = 0; b < model.bins; b++) {
        const val = model.profile[b];
        const barW = (val / model.maxProfile) * profMaxW;
        if (barW < 1) continue;
        const bp = model.pLow + ((b + 0.5) / model.bins) * model.pSpan;
        if (bp < pLow || bp > pHigh) continue;
        const by = plotY + plotH - ((bp - pLow) / pSpan) * plotH - fullBinH / 2;
        ctx.fillStyle = bp >= model.spot ? 'rgba(250, 204, 21, 0.55)' : 'rgba(45, 212, 191, 0.55)';
        ctx.fillRect(plotX + plotW - barW, by, barW, Math.max(1.5, fullBinH - 0.5));
      }

      // 7b. Live Orderbook Wall Confluence Overlay (Binance Perp Depth)
      if (depthWalls) {
        const drawWall = (wall: { price: number; sizeUsd: number } | null, label: string, color: string) => {
          if (!wall || wall.price < pLow || wall.price > pHigh) return;
          const wy = priceToY(wall.price);
          ctx.save();
          ctx.setLineDash([2, 3]);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(plotX, wy);
          ctx.lineTo(plotX + plotW, wy);
          ctx.stroke();
          ctx.restore();
          ctx.fillStyle = color;
          ctx.font = 'bold 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`${label} ${formatCompactUsd(wall.sizeUsd)}`, plotX + 8, wy - 8);
        };
        drawWall(depthWalls.topAsk, 'ASK WALL + LIQ', '#FB7185');
        drawWall(depthWalls.topBid, 'BID WALL + LIQ', '#34D399');
      }

      // 8. Left thermal color-scale legend bar
      const barX = 14;
      const barY = plotY + 14;
      const barW = 10;
      const barH = plotH - 28;
      for (let py = 0; py < barH; py++) {
        const t = 1 - py / barH;
        const [r, g, bl] = samplePalette(t, palette);
        ctx.fillStyle = `rgb(${r},${g},${bl})`;
        ctx.fillRect(barX, barY + py, barW, 1.5);
      }
      ctx.strokeStyle = '#1E293B';
      ctx.strokeRect(barX, barY, barW, barH);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(formatCompactUsd(model.maxCell).replace('$', ''), barX + 5, barY - 7);
      ctx.fillText('0', barX + 5, barY + barH + 9);

      // 9. Bottom X-Axis Timestamps
      ctx.textAlign = 'center';
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      const xStep = Math.max(1, Math.floor(visCols / 6));
      for (let vc = 0; vc < visCols; vc += xStep) {
        const cx = plotX + (vc + 0.5) * colW;
        const dt = new Date(candles[startIdx + vc].time);
        const label =
          timeframe === '30d' || timeframe === '7d'
            ? dt.toLocaleDateString(dateLocale, { month: 'short', day: 'numeric' })
            : dt.toLocaleTimeString(dateLocale, { hour: '2-digit', minute: '2-digit', hour12: false });
        ctx.fillText(label, cx, plotY + plotH + 14);
      }

      // 10. Interactive Crosshair
      if (hoverInfo) {
        const hx = Math.max(plotX, Math.min(plotX + plotW, hoverInfo.x));
        const hy = Math.max(plotY, Math.min(plotY + plotH, hoverInfo.y));
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(hx, plotY);
        ctx.lineTo(hx, plotY + plotH);
        ctx.moveTo(plotX, hy);
        ctx.lineTo(plotX + plotW, hy);
        ctx.stroke();
        ctx.restore();

        // Hover price pill on right axis
        ctx.fillStyle = '#334155';
        ctx.fillRect(plotX + plotW + 2, hy - 9, rightAxisW - 6, 18);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(formatAxisPrice(hoverInfo.price), plotX + plotW + 7, hy);
      }
    };

    render();
    const ro = new ResizeObserver(render);
    ro.observe(container);
    return () => ro.disconnect();
  }, [model, candles, palette, height, hoverInfo, timeframe, dateLocale, visibleBars, viewEndOffset, lockedY, depthWalls]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, moved: false, startX: e.clientX, startOffset: viewEndOffset };
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const wasClick = dragRef.current.active && !dragRef.current.moved;
    dragRef.current.active = false;
    if (wasClick && hoverInfo) {
      setPinnedTarget({
        price: hoverInfo.price,
        liqUsd: hoverInfo.liqUsd,
        side: hoverInfo.side,
      });
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (!model) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? 12 : -12;
    setVisibleBars((prev) => Math.max(20, Math.min(model.cols, prev + delta)));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!model || !canvasRef.current || !containerRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const leftScaleW = 54;
    const rightAxisW = 84;
    const bottomAxisH = 26;
    const topPad = 10;
    const plotW = Math.max(120, containerRef.current.clientWidth - leftScaleW - rightAxisW);
    const plotH = Math.max(120, height - topPad - bottomAxisH);

    const totalCols = model.cols;
    const clampedVis = Math.max(20, Math.min(totalCols, visibleBars));
    const maxOffset = Math.max(0, totalCols - clampedVis);

    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 4) dragRef.current.moved = true;
      const barShift = Math.round((dx / plotW) * clampedVis);
      setViewEndOffset(Math.max(0, Math.min(maxOffset, dragRef.current.startOffset + barShift)));
      return;
    }

    if (x < leftScaleW || x > leftScaleW + plotW || y < topPad || y > topPad + plotH) {
      setHoverInfo(null);
      return;
    }

    const safeOffset = Math.max(0, Math.min(maxOffset, viewEndOffset));
    const endIdx = totalCols - safeOffset;
    const startIdx = Math.max(0, endIdx - clampedVis);
    const visCols = Math.max(1, endIdx - startIdx);

    let pLow = model.pLow;
    let pHigh = model.pHigh;
    let pSpan = model.pSpan;
    if (!lockedY) {
      let vMin = Infinity;
      let vMax = -Infinity;
      for (let c = startIdx; c < endIdx; c++) {
        if (candles[c].low < vMin) vMin = candles[c].low;
        if (candles[c].high > vMax) vMax = candles[c].high;
      }
      const vPad = (vMax - vMin) * 0.22 || vMax * 0.04;
      pLow = Math.max(0, vMin - vPad);
      pHigh = vMax + vPad;
      pSpan = pHigh - pLow || 1;
    }

    const vc = Math.min(visCols - 1, Math.max(0, Math.floor(((x - leftScaleW) / plotW) * visCols)));
    const col = startIdx + vc;
    const price = pLow + ((topPad + plotH - y) / plotH) * pSpan;
    const bin = Math.min(model.bins - 1, Math.max(0, Math.floor(((price - model.pLow) / model.pSpan) * model.bins)));
    const liqUsd = model.grid[col * model.bins + bin];

    setHoverInfo({
      x,
      y,
      candle: candles[col],
      price,
      liqUsd,
      side: price >= model.spot ? 'short' : 'long',
    });
  };

  return (
    <div className="border border-slate-200 dark:border-[#1B2436] bg-[#060810] rounded-md overflow-hidden">
      {/* Terminal Top Toolbar */}
      <div className="px-3 py-2.5 border-b border-[#1B2436] bg-[#0B0F19] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {['BTC', 'ETH', 'SOL', 'XRP', 'DOGE', 'PEPE', 'WIF', 'SUI', 'TAO', 'ONDO'].map((sym) => {
            const coin = assets.find((a) => a.symbol === sym);
            return (
              <button
                key={sym}
                type="button"
                onClick={() => onSelectSymbol(sym)}
                className={`group inline-flex items-center gap-1.5 px-2 py-1 text-xs font-mono font-semibold rounded transition-colors cursor-pointer ${
                  activeAsset.symbol === sym
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <CoinLogo
                  symbol={sym}
                  name={coin?.name}
                  imageUrl={coin?.imageUrl}
                  category={coin?.category}
                  size="xs"
                />
                {sym}
              </button>
            );
          })}

          <select
            value={activeAsset.symbol}
            onChange={(e) => onSelectSymbol(e.target.value)}
            className="ml-1 px-2 py-1 text-[11px] font-mono bg-[#060810] border border-[#1B2436] text-emerald-400 rounded focus:outline-none focus:border-emerald-500 max-w-[165px]"
            aria-label={t.selectCoinAria}
          >
            {assets.map((a, idx) => (
              <option key={a.symbol} value={a.symbol}>
                #{idx + 1} {a.symbol} · {a.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Timeframe */}
          <div className="flex items-center bg-[#060810] border border-[#1B2436] rounded p-0.5">
            {(['12h', '24h', '3d', '7d', '30d'] as HeatmapTimeframe[]).map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`px-2 py-0.5 text-[11px] font-mono uppercase rounded cursor-pointer ${
                  timeframe === tf ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* Exchange */}
          <select
            value={exchange}
            onChange={(e) => setExchange(e.target.value as ExchangeScope)}
            className="px-2 py-1 text-[11px] font-mono bg-[#060810] border border-[#1B2436] text-slate-200 rounded focus:outline-none"
            aria-label={t.exchangeScopeAria}
          >
            <option value="All">{t.allExchanges}</option>
            <option value="Binance">Binance</option>
            <option value="Bybit">Bybit</option>
            <option value="OKX">OKX</option>
            <option value="Hyperliquid">Hyperliquid</option>
          </select>

          {/* Thermal Palette + TradingView Zoom / Lock Y Controls */}
          <button
            type="button"
            onClick={() => setVisibleBars((v) => Math.max(20, v - 20))}
            className="px-2 py-1 text-[11px] font-mono bg-[#060810] border border-[#1B2436] text-slate-300 hover:border-emerald-500 rounded cursor-pointer"
            title="Zoom In"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => setVisibleBars((v) => Math.min(candles.length || 360, v + 20))}
            className="px-2 py-1 text-[11px] font-mono bg-[#060810] border border-[#1B2436] text-slate-300 hover:border-emerald-500 rounded cursor-pointer"
            title="Zoom Out"
          >
            -
          </button>
          <button
            type="button"
            onClick={() => setLockedY((y) => !y)}
            className={`px-2 py-1 text-[11px] font-mono border rounded cursor-pointer ${
              lockedY ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400' : 'bg-[#060810] border-[#1B2436] text-slate-300'
            }`}
            title="Toggle Locked Price Axis"
          >
            {lockedY ? 'Lock Y' : 'Auto Y'}
          </button>
          {viewEndOffset > 0 && (
            <button
              type="button"
              onClick={() => {
                setViewEndOffset(0);
                setVisibleBars(Math.min(96, candles.length || 96));
              }}
              className="px-2 py-1 text-[11px] font-mono bg-sky-500/15 border border-sky-500/40 text-sky-300 rounded cursor-pointer"
            >
              Latest →
            </button>
          )}
          <button
            type="button"
            onClick={() => setPalette(palette === 'coinglass' ? 'memetrack' : 'coinglass')}
            className="px-2.5 py-1 text-[11px] font-mono bg-[#060810] border border-[#1B2436] text-slate-300 hover:border-emerald-500 rounded cursor-pointer"
          >
            {palette === 'coinglass' ? t.thermalClassic : t.thermalCyan}
          </button>
        </div>
      </div>

      {/* Live OHLC + Magnet Readout Strip */}
      <div className="px-4 py-2 border-b border-[#141B29] bg-[#080B13] flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono tabular-nums">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2">
            <CoinLogo
              symbol={activeAsset.symbol}
              name={activeAsset.name}
              imageUrl={activeAsset.imageUrl}
              category={activeAsset.category}
              size="xs"
            />
            <span className="font-bold text-white">
              {activeAsset.symbol}/{t.perpSuffix}
            </span>
          </div>
          <span className="text-slate-300">
            {t.spotLabel} <strong className="text-white">{formatPrice(activeAsset.price)}</strong>
          </span>
          <span className={activeAsset.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
            {formatPct(activeAsset.change24h)}
          </span>
          {hoverInfo ? (
            <span className="text-slate-300">
              O {formatPrice(hoverInfo.candle.open)} · H {formatPrice(hoverInfo.candle.high)} · L{' '}
              {formatPrice(hoverInfo.candle.low)} · C {formatPrice(hoverInfo.candle.close)}
            </span>
          ) : (
            <span className="text-slate-500">
              {candlesLive ? t.liveKlines : t.modeledFeed} · {timeframe.toUpperCase()}
            </span>
          )}
        </div>

        {model && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2 py-0.5 rounded border border-[#1B2436] bg-[#0B101D] text-slate-200">
              Magnet Bias:{' '}
              <strong className={model.imbalanceSide === 'short' ? 'text-amber-400' : 'text-teal-400'}>
                {model.imbalanceRatio}x {model.imbalanceSide === 'short' ? 'Above (Short)' : 'Below (Long)'}
              </strong>
            </span>
            <span className="text-amber-400">
              {t.shortMagnet}: {formatPrice(model.topShortMagnet.price)} ({formatCompactUsd(model.topShortMagnet.usd)})
            </span>
            <span className="text-teal-400">
              {t.longMagnet}: {formatPrice(model.topLongMagnet.price)} ({formatCompactUsd(model.topLongMagnet.usd)})
            </span>
          </div>
        )}
      </div>

      {/* Main Canvas Viewport */}
      <div ref={containerRef} className="relative w-full" style={{ height }}>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#060810]/85 z-10 text-xs font-mono text-slate-400">
            {t.rendering}
          </div>
        )}
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            dragRef.current.active = false;
            setHoverInfo(null);
          }}
          onWheel={handleWheel}
          className="block w-full h-full cursor-crosshair select-none"
        />

        {/* Click-to-Plan Target & Static-DD Prop Risk Card */}
        {pinnedTarget && model && (() => {
          const distPct = ((pinnedTarget.price - model.spot) / model.spot) * 100;
          const stopPrice = model.spot - (pinnedTarget.price - model.spot) * 0.5;
          return (
            <div className="absolute bottom-8 left-16 z-20 max-w-xs rounded-xl border border-emerald-500/40 bg-[#0B101C]/95 p-3 text-[11px] font-mono shadow-2xl space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <strong className="text-emerald-400">LIQ TARGET PLANNER (1:2 R:R)</strong>
                <button
                  type="button"
                  onClick={() => setPinnedTarget(null)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="text-slate-200">
                Target: <strong>{formatPrice(pinnedTarget.price)}</strong> ({distPct >= 0 ? '+' : ''}{distPct.toFixed(2)}%)
              </div>
              <div className="text-slate-300">
                Liq Pool: <strong className="text-amber-400">{formatCompactUsd(pinnedTarget.liqUsd)}</strong> · 1:2 Stop: <strong>{formatPrice(stopPrice)}</strong>
              </div>
              <div className="text-slate-400 text-[10px]">
                $10K Static DD (6% = $600) · Risk ≤$150/trade (0.25x buffer)
              </div>
              <a
                href="https://www.bungee.exchange/dashboard/evaluations?ref=CHILL"
                target="_blank"
                rel="noopener sponsored"
                className="inline-block text-[10.5px] font-bold text-emerald-400 hover:underline pt-0.5"
              >
                Trade Static DD on Bungee (-10% CHILL) →
              </a>
            </div>
          );
        })()}

        {/* Floating Crosshair Inspector HUD (OHLCV + Liq Pool) */}
        {hoverInfo && (
          <div
            className="pointer-events-none absolute top-3 left-16 px-3 py-2 rounded border border-[#243047] bg-[#0B101C]/95 text-[11px] font-mono tabular-nums shadow-xl space-y-0.5"
          >
            <div className="text-slate-400">
              {new Date(hoverInfo.candle.time).toLocaleString(dateLocale, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
              })}
            </div>
            <div className="text-slate-300 text-[10.5px]">
              O {formatPrice(hoverInfo.candle.open)} · H {formatPrice(hoverInfo.candle.high)} · L {formatPrice(hoverInfo.candle.low)} · C {formatPrice(hoverInfo.candle.close)}
            </div>
            <div className="text-white font-semibold">
              {t.priceLevel}: {formatPrice(hoverInfo.price)}
            </div>
            <div className={hoverInfo.side === 'short' ? 'text-amber-400 font-bold' : 'text-teal-400 font-bold'}>
              {hoverInfo.side === 'short' ? t.shortLiqPool : t.longLiqPool}: {formatCompactUsd(hoverInfo.liqUsd)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
