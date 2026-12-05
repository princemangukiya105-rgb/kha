import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products, WeightOption } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import { formatINR } from '../utils/formatters';
import { buildCartWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const Cart: React.FC = () => {
  useDocumentMeta({
    title: 'Shopping Cart | Shubh Live Khakhra Studio (Demo)',
    description:
      'Review your selected khakhra packs, update quantities or weights, and proceed to the simulated demo checkout.',
  });

  const {
    items,
    updateQuantity,
    updateVariant,
    removeItem,
    clearCart,
    subtotal,
    shipping,
    total,
  } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#38251D]/10 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
          Demo Cart Summary
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
          Your Shopping Cart
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#38251D]/12 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F0E3D2] text-[#B95632]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-serif text-2xl font-semibold text-[#38251D]">
            Your cart is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#38251D]/72">
            Explore our collection of traditional Gujarati khakhra and add your favourite flavours
            to preview the cart and checkout experience.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Cart Items Table/Cards */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => {
              const product = products.find((p) => p.id === item.productId);

              return (
                <div
                  key={`${item.productId}-${item.weight}`}
                  className="flex flex-col gap-4 rounded-2xl border border-[#38251D]/10 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F0E3D2]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 space-y-1.5">
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-serif text-lg font-semibold text-[#38251D] hover:text-[#B95632]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-[#38251D]/65">
                        Unit Sample Price: {formatINR(item.unitPrice)}
                      </p>

                      {product && (
                        <div className="flex items-center gap-2 pt-1">
                          <label
                            htmlFor={`variant-${item.productId}-${item.weight}`}
                            className="text-xs font-medium text-[#38251D]/70"
                          >
                            Weight:
                          </label>
                          <select
                            id={`variant-${item.productId}-${item.weight}`}
                            value={item.weight}
                            onChange={(e) =>
                              updateVariant(
                                product,
                                item.weight,
                                e.target.value as WeightOption
                              )
                            }
                            className="rounded-lg border border-[#38251D]/15 bg-[#FFF9F0] px-2.5 py-1 text-xs font-semibold text-[#38251D] focus:border-[#B95632] focus:outline-none"
                          >
                            {product.variants.map((v) => (
                              <option key={v.weight} value={v.weight}>
                                {v.weight} ({formatINR(v.price)})
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                      {/* Quantity */}
                      <div className="inline-flex items-center rounded-xl border border-[#38251D]/15 bg-[#FFF9F0]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.weight, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-3 py-2 text-[#38251D] hover:bg-[#F0E3D2] rounded-l-xl"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold text-[#38251D]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.weight, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-3 py-2 text-[#38251D] hover:bg-[#F0E3D2] rounded-r-xl"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[78px]">
                        <p className="font-serif text-base font-bold text-[#38251D]">
                          {formatINR(item.unitPrice * item.quantity)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.weight)}
                        aria-label={`Remove ${item.name} (${item.weight})`}
                        className="rounded-lg p-2 text-[#38251D]/45 hover:bg-[#F0E3D2] hover:text-[#B95632]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B95632] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Continue Shopping
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-medium text-[#38251D]/65 hover:text-[#B95632] underline"
              >
                Clear Demo Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-[#38251D]/12 bg-white p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-[#38251D]">
                Demo Order Summary
              </h2>

              <div className="space-y-3 text-sm border-b border-[#38251D]/10 pb-4">
                <div className="flex justify-between text-[#38251D]/80">
                  <span>Sample Subtotal</span>
                  <span className="font-medium text-[#38251D]">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#38251D]/80">
                  <span>Sample Delivery Charge</span>
                  <span className="font-medium text-[#38251D]">
                    {shipping === 0 ? 'Free' : formatINR(shipping)}
                  </span>
                </div>
                <p className="text-xs text-[#38251D]/60">
                  Free sample delivery on demo orders above{' '}
                  {formatINR(siteConfig.shipping.freeShippingThreshold)}.
                </p>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="font-serif text-lg font-bold text-[#38251D]">Final Demo Total</span>
                <span className="font-serif text-2xl font-bold text-[#B95632]">
                  {formatINR(total)}
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                <Link
                  to="/checkout"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B95632] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl(buildCartWhatsAppMessage(items))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </div>

              <p className="text-[11px] text-center text-[#38251D]/60 leading-relaxed">
                *All prices and shipping charges are illustrative demo figures.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
