import React from 'react';

interface MemeTrackLogoProps {
  compact?: boolean;
  showDomain?: boolean;
}

export const MemeTrackLogo: React.FC<MemeTrackLogoProps> = ({
  compact = false,
  showDomain = true,
}) => {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${compact ? 'w-7 h-7' : 'w-8 h-8'} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mtl-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#050810" />
          </linearGradient>
          <linearGradient id="mtl-line" x1="8" y1="30" x2="32" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="65%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#FACC15" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="9" fill="url(#mtl-bg)" stroke="#1E293B" strokeWidth="1.5" />
        <rect x="8.5" y="23" width="4" height="9" rx="1.2" fill="#10B981" fillOpacity="0.88" />
        <rect x="15" y="16.5" width="4" height="15.5" rx="1.2" fill="#2DD4BF" fillOpacity="0.92" />
        <rect x="21.5" y="19.5" width="4" height="12.5" rx="1.2" fill="#10B981" fillOpacity="0.8" />
        <rect x="28" y="11" width="4" height="21" rx="1.2" fill="#FACC15" />
        <path
          d="M9 26.5 L16 18 L22.5 22 L31 11.5"
          stroke="url(#mtl-line)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="31" cy="11.5" r="2.2" fill="#FACC15" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-display text-base sm:text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
          Meme<span className="text-emerald-500">Track</span>
        </span>
        {showDomain && (
          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-0.5 tracking-tight">
            memetrack.fun
          </span>
        )}
      </span>
    </span>
  );
};
