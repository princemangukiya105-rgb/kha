import React from 'react';
import { siteConfig } from '../data/siteConfig';

interface SiteLogoProps {
  compact?: boolean;
  darkText?: boolean;
  allowWrap?: boolean;
}

/**
 * Temporary Indian snack-inspired emblem + wordmark.
 * Replace this SVG or swap in a client-provided <img> asset when branding is finalized.
 */
export const SiteLogo: React.FC<SiteLogoProps> = ({
  compact = false,
  darkText = true,
  allowWrap = false,
}) => {
  if (compact) {
    return (
      <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 sm:gap-2 select-none">
        <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-[#B95632]/25 bg-[#F0E3D2]/80 shadow-2xs">
          <svg
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className="h-[18px] w-[18px] sm:h-5 sm:w-5"
          >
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
        <span
          className={`min-w-0 font-serif font-semibold tracking-tight leading-[1.15] text-[clamp(0.75rem,3.3vw,1rem)] text-left min-[430px]:whitespace-nowrap min-[430px]:truncate ${
            darkText ? 'text-[#38251D]' : 'text-white'
          }`}
        >
          {siteConfig.brandName}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex min-w-0 max-w-full items-center gap-2.5 select-none">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B95632]/25 bg-[#F0E3D2]/80 shadow-xs">
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="h-7 w-7">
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
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={`font-serif font-semibold tracking-tight ${
            allowWrap
              ? 'text-[15px] leading-snug whitespace-normal'
              : 'block truncate text-base sm:text-lg'
          } ${darkText ? 'text-[#38251D]' : 'text-white'}`}
        >
          {siteConfig.brandName}
        </span>
        <span
          className={`text-[10px] uppercase tracking-[0.16em] ${
            allowWrap ? 'whitespace-normal leading-snug' : 'block truncate'
          } ${darkText ? 'text-[#B95632]' : 'text-[#E9B84B]'}`}
        >
          Artisanal Gujarati Snacks • Demo
        </span>
      </span>
    </span>
  );
};
