import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/formatters';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const OrderSuccess: React.FC = () => {
  useDocumentMeta({
    title: 'Demo Order Confirmed | Shubh Live Khakhra Studio',
    description: 'Simulated demo order confirmation screen.',
  });

  const { lastDemoOrder } = useCart();

  if (!lastDemoOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-[#B95632]" />
        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#38251D]">
          No Recent Demo Order Found
        </h1>
        <p className="mt-2 text-sm text-[#38251D]/75">
          Add products to your cart and complete the simulated checkout to preview the order
          confirmation screen.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a04727]"
        >
          Explore Khakhra <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="overflow-hidden rounded-3xl border border-[#38251D]/12 bg-white shadow-sm">
        <div className="bg-[#38251D] px-6 py-8 text-center text-[#FFF9F0] sm:px-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <span className="mt-4 inline-block rounded-full bg-[#E9B84B] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#38251D]">
            DEMO CONFIRMATION ONLY
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-white">
            Simulated Demo Order Placed!
          </h1>
          <p className="mt-1.5 text-sm text-[#F0E3D2]/85">
            Thank you for testing the checkout experience, {lastDemoOrder.customer.fullName}.
          </p>
        </div>

        <div className="p-6 sm:p-10 space-y-6">
          {/* Demo Notice */}
          <div className="flex items-start gap-2.5 rounded-xl border border-[#B95632]/25 bg-[#F0E3D2]/60 p-3.5 text-xs text-[#38251D]">
            <Info className="h-4 w-4 shrink-0 text-[#B95632] mt-0.5" />
            <p>
              <strong>Payment Status: DEMO ONLY.</strong> No real transaction was executed, and no
              shipment has been dispatched. This screen previews the post-checkout customer
              experience.
            </p>
          </div>

          {/* Order Meta Grid */}
          <div className="grid gap-4 sm:grid-cols-3 rounded-2xl border border-[#38251D]/10 bg-[#FFF9F0] p-4 text-sm">
            <div>
              <p className="text-xs text-[#38251D]/60">Demo Order Number</p>
              <p className="mt-0.5 font-serif font-bold text-[#38251D]">
                {lastDemoOrder.orderId}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#38251D]/60">Customer Name</p>
              <p className="mt-0.5 font-semibold text-[#38251D]">
                {lastDemoOrder.customer.fullName}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#38251D]/60">Payment Status</p>
              <p className="mt-0.5 font-semibold text-[#B95632]">DEMO ONLY</p>
            </div>
          </div>

          {/* Delivery & Method */}
          <div className="grid gap-4 sm:grid-cols-2 text-sm">
            <div className="rounded-xl border border-[#38251D]/10 p-4">
              <h2 className="font-serif text-base font-semibold text-[#38251D]">
                Delivery Details (Entered)
              </h2>
              <p className="mt-2 text-xs text-[#38251D]/78 leading-relaxed">
                {lastDemoOrder.customer.house}, {lastDemoOrder.customer.street}
                <br />
                {lastDemoOrder.customer.city}, {lastDemoOrder.customer.state} —{' '}
                {lastDemoOrder.customer.pinCode}
                <br />
                Mobile: {lastDemoOrder.customer.mobile}
              </p>
            </div>
            <div className="rounded-xl border border-[#38251D]/10 p-4">
              <h2 className="font-serif text-base font-semibold text-[#38251D]">
                Selected Payment Option
              </h2>
              <p className="mt-2 text-xs font-medium text-[#38251D]">
                {lastDemoOrder.paymentLabel}
              </p>
              <p className="mt-1 text-xs text-[#38251D]/65">
                Simulated status: Confirmed for preview
              </p>
            </div>
          </div>

          {/* Products Ordered */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#38251D]">
              Products Ordered (Demo)
            </h2>
            <div className="mt-3 divide-y divide-[#38251D]/10 rounded-2xl border border-[#38251D]/10">
              {lastDemoOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.weight}`}
                  className="flex items-center justify-between gap-3 p-3.5 text-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover bg-[#F0E3D2]"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#38251D] truncate">{item.name}</p>
                      <p className="text-xs text-[#38251D]/65">
                        {item.weight} &times; {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="shrink-0 font-semibold text-[#38251D]">
                    {formatINR(item.unitPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-1.5 border-t border-[#38251D]/10 pt-4 text-sm">
            <div className="flex justify-between text-[#38251D]/75">
              <span>Sample Subtotal</span>
              <span>{formatINR(lastDemoOrder.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#38251D]/75">
              <span>Sample Delivery</span>
              <span>
                {lastDemoOrder.shipping === 0 ? 'Free' : formatINR(lastDemoOrder.shipping)}
              </span>
            </div>
            <div className="flex justify-between pt-2 font-serif text-xl font-bold text-[#38251D]">
              <span>Total Demo Amount</span>
              <span className="text-[#B95632]">{formatINR(lastDemoOrder.total)}</span>
            </div>
          </div>

          <div className="pt-2 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
