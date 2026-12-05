import React from 'react';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="w-full bg-[#38251D] text-[#FFF9F0] border-b border-[#E9B84B]/20">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-center text-[11px] sm:text-[13px] leading-snug tracking-wide">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E9B84B]" aria-hidden="true" />
        <p className="min-w-0 font-medium break-words">
          {siteConfig.announcementText}
          <span className="hidden md:inline text-[#F0E3D2]/80">
            {' '}
            • Client Demonstration Storefront (Illustrative Content)
          </span>
        </p>
      </div>
    </div>
  );
};
