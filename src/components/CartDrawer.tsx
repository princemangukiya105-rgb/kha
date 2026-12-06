import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../data/siteConfig';
import { formatINR } from '../utils/formatters';
import { buildCartWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    shipping,
    total,
    itemCount,
  } = useCart();

  const remainingForFreeShipping = Math.max(
    0,
    siteConfig.shipping.freeShippingThreshold - subtotal
  );

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#38251D]/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-dvh max-h-dvh w-full max-w-[min(100vw,26rem)] flex-col bg-[#FFF9F0] shadow-2xl border-l border-[#38251D]/10"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#38251D]/10 px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="flex min-w-0 items-center gap-2">
                <ShoppingBag className="h-5 w-5 shrink-0 text-[#B95632]" />
                <h2 className="truncate font-serif text-lg sm:text-xl font-semibold text-[#38251D]">
                  Your Demo Cart ({itemCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="shrink-0 rounded-lg p-1.5 text-[#38251D]/70 hover:bg-[#F0E3D2] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div className="shrink-0 border-b border-[#38251D]/10 bg-[#F0E3D2]/60 px-4 py-2 text-xs text-[#38251D] sm:px-5 sm:py-2.5">
                {remainingForFreeShipping === 0 ? (
                  <p className="font-medium text-emerald-800">
                    Free sample delivery unlocked on this demo order!
                  </p>
                ) : (
                  <p>
                    Add <span className="font-semibold text-[#B95632]">{formatINR(remainingForFreeShipping)}</span> more for free sample delivery (orders {formatINR(siteConfig.shipping.freeShippingThreshold)}+).
                  </p>
                )}
              </div>
            )}

            {/* Body */}
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0E3D2] text-[#B95632]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#38251D]">
                    Your cart is currently empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#38251D]/70">
                    Add a few packs of crisp Jeera, Methi, or Bajra khakhra to explore the demo checkout experience.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
                  >
                    Explore Khakhra <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.weight}`}
                      className="flex gap-3.5 rounded-xl border border-[#38251D]/10 bg-white p-3"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F0E3D2]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={closeDrawer}
                              className="font-serif text-sm font-semibold text-[#38251D] hover:text-[#B95632] line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-[#38251D]/65">
                              Pack: {item.weight} • {formatINR(item.unitPrice)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId, item.weight)}
                            aria-label={`Remove ${item.name} (${item.weight})`}
                            className="shrink-0 rounded-md p-1.5 text-[#38251D]/50 hover:bg-[#F0E3D2] hover:text-[#B95632]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-[#38251D]/15 bg-[#FFF9F0]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.weight, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-[#38251D] hover:bg-[#F0E3D2] rounded-l-lg"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-semibold text-[#38251D]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.weight, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-[#38251D] hover:bg-[#F0E3D2] rounded-r-lg"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="text-sm font-semibold text-[#38251D]">
                            {formatINR(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="shrink-0 border-t border-[#38251D]/10 bg-white px-4 py-3.5 sm:px-5 sm:py-4 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#38251D]/75">
                    <span>Sample Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#38251D]/75">
                    <span>Sample Delivery Charge</span>
                    <span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#38251D]/10 pt-2 font-serif text-base font-bold text-[#38251D]">
                    <span>Demo Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Link
                    to="/checkout"
                    onClick={closeDrawer}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B95632] px-4 py-3 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
                  >
                    Proceed to Demo Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
                    <Link
                      to="/cart"
                      onClick={closeDrawer}
                      className="flex items-center justify-center rounded-xl border border-[#38251D]/20 px-3 py-2 text-xs font-semibold text-[#38251D] hover:bg-[#F0E3D2]/60 transition-colors"
                    >
                      View Full Cart
                    </Link>
                    <a
                      href={buildWhatsAppUrl(buildCartWhatsAppMessage(items))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-700/25 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Order on WhatsApp
                    </a>
                  </div>
                </div>
                <p className="text-[11px] text-center text-[#38251D]/55">
                  *Illustrative demo prices. No real payment is processed.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
