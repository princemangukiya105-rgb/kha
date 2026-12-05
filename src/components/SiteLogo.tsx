import React from 'react';
import { siteConfig } from '../data/siteConfig';

interface SiteLogoProps {
  compact?: boolean;
  darkText?: boolean;
}

/**
 * Temporary Indian snack-inspired emblem + wordmark.
 * Replace this SVG or swap in a client-provided <img> asset when branding is finalized.
 */
export const SiteLogo: React.FC<SiteLogoProps> = ({ compact = false, darkText = true }) => {
  return (
    <span className="flex min-w-0 w-full items-center gap-2 sm:gap-2.5 select-none">
      <span className="relative flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl border border-[#B95632]/25 bg-[#F0E3D2]/80 shadow-xs">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5 sm:h-7 sm:w-7"
        >
          {/* Traditional roasted khakhra disc motif with subtle cumin/spice specks */}
          <circle cx="20" cy="20" r="15" stroke="#B95632" strokeWidth="1.75" />
          <circle
            cx="20"
            cy="20"
            r="11"
            stroke="#E9B84B"
            strokeWidth="1.25"
            strokeDasharray="2.5 2.5"
          />
          <circle cx="20" cy="20" r="2.2" fill="#B95632" />
          <circle cx="14.5" cy="15.5" r="1.1" fill="#38251D" />
          <circle cx="25.5" cy="16.5" r="1.1" fill="#38251D" />
          <circle cx="16" cy="25.5" r="1.1" fill="#38251D" />
          <circle cx="24.5" cy="24.5" r="1.1" fill="#38251D" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-1 flex-col leading-tight">
        <span
          className={`font-serif font-semibold tracking-tight ${
            compact
              ? 'block whitespace-normal break-words text-[12.5px] min-[380px]:text-[13.5px] leading-[1.15]'
              : 'block truncate text-base sm:text-lg'
          } ${darkText ? 'text-[#38251D]' : 'text-white'}`}
        >
          {siteConfig.brandName}
        </span>
        {!compact && (
          <span
            className={`block truncate text-[10px] uppercase tracking-[0.18em] ${
              darkText ? 'text-[#B95632]' : 'text-[#E9B84B]'
            }`}
          >
            Artisanal Gujarati Snacks • Demo
          </span>
        )}
      </span>
    </span>
  );
};
