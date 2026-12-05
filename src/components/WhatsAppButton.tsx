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
      aria-label="Order or enquire on WhatsApp (Demo)"
      title={
        itemCount > 0
          ? `Send ${itemCount} cart item(s) via WhatsApp (Demo)`
          : 'Enquire on WhatsApp (Demo)'
      }
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-700/20 bg-emerald-700 p-3.5 sm:px-4 sm:py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-emerald-800 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">
        {itemCount > 0 ? `Order on WhatsApp (${itemCount})` : 'Order on WhatsApp'}
      </span>
    </a>
  );
};
