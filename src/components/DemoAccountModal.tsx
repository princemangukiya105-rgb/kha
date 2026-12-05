import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/formatters';

interface DemoAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoAccountModal: React.FC<DemoAccountModalProps> = ({ isOpen, onClose }) => {
  const { lastDemoOrder } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Demo guest account overview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#38251D]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#38251D]/15 bg-[#FFF9F0] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#38251D]/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0E3D2] text-[#B95632]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#E9B84B]/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#38251D]">
                    Demo Session
                  </span>
                  <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#38251D]">
                    Guest Customer Preview
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close account modal"
                className="rounded-lg p-1.5 text-[#38251D]/70 hover:bg-[#F0E3D2] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-2.5 rounded-xl border border-[#B95632]/20 bg-[#F0E3D2]/50 p-3.5 text-xs text-[#38251D]/85 leading-relaxed">
                <Info className="h-4 w-4 shrink-0 text-[#B95632] mt-0.5" />
                <p>
                  This interactive demo runs completely in your browser using LocalStorage. No real
                  account registration or backend authentication is required.
                </p>
              </div>

              {lastDemoOrder ? (
                <div className="rounded-xl border border-[#38251D]/12 bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Latest Simulated Demo Order
                  </div>
                  <p className="mt-1.5 font-serif text-base font-semibold text-[#38251D]">
                    {lastDemoOrder.orderId}
                  </p>
                  <p className="text-xs text-[#38251D]/70">
                    {lastDemoOrder.customer.fullName} • {lastDemoOrder.items.length} item(s) •{' '}
                    {formatINR(lastDemoOrder.total)}
                  </p>
                  <Link
                    to="/order-success"
                    onClick={onClose}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B95632] hover:underline"
                  >
                    View Demo Order Confirmation
                  </Link>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#38251D]/20 bg-white/60 p-4 text-center">
                  <ShoppingBag className="mx-auto h-6 w-6 text-[#38251D]/40" />
                  <p className="mt-2 text-xs text-[#38251D]/75">
                    You have not placed a simulated demo order yet.
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-1">
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="flex-1 rounded-xl bg-[#B95632] px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-[#a04727] transition-colors"
                >
                  Browse Khakhra
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#38251D]/20 px-4 py-2.5 text-sm font-medium text-[#38251D] hover:bg-[#F0E3D2]/60 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
