import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { buildCartWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppButton: React.FC = () => {
  const { items, itemCount } = useCart();
  const url = buildWhatsAppUrl(buildCartWhatsAppMessage(items));

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        itemCount > 0
          ? `Order ${itemCount} item(s) on WhatsApp (Demo)`
          : 'Enquire on WhatsApp (Demo)'
      }
      title={
        itemCount > 0
          ? `Order ${itemCount} cart item(s) on WhatsApp (Demo)`
          : 'Enquire on WhatsApp (Demo)'
      }
      style={{
        bottom: 'max(1rem, env(safe-area-inset-bottom))',
        right: 'max(1rem, env(safe-area-inset-right))',
      }}
      className="group fixed z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-emerald-700 text-white shadow-lg transition-all duration-200 hover:bg-emerald-800 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 sm:h-[52px] sm:w-[52px]"
    >
      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true" />
      {itemCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#FFF9F0] bg-[#E9B84B] px-1 text-[10px] font-bold text-[#38251D]">
          {itemCount}
        </span>
      )}
      <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-[#38251D] px-2.5 py-1.5 text-xs font-medium text-[#FFF9F0] opacity-0 shadow-md transition-opacity group-hover:opacity-100 lg:block">
        {itemCount > 0 ? `Order on WhatsApp (${itemCount})` : 'WhatsApp Enquiry'}
      </span>
    </a>
  );
};
