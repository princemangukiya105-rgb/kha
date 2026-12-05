import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { formatINR } from '../utils/formatters';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
    setQuery('');
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed) ||
        p.tags.some((t) => t.toLowerCase().includes(trimmed))
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    onClose();
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search khakhra products"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#38251D]/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#38251D]/15 bg-[#FFF9F0] shadow-2xl"
          >
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 border-b border-[#38251D]/10 px-4 py-3.5 sm:px-6"
            >
              <Search className="h-5 w-5 shrink-0 text-[#B95632]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Jeera, Methi, Bajra, Garlic, Masala..."
                className="w-full bg-transparent text-sm sm:text-base text-[#38251D] placeholder:text-[#38251D]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-[#38251D]/70 hover:bg-[#F0E3D2] hover:text-[#38251D] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#38251D]/60">
                  {query.trim() ? `Matching Flavours (${results.length})` : 'Popular Demo Flavours'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(
                      query.trim()
                        ? `/shop?search=${encodeURIComponent(query.trim())}`
                        : '/shop'
                    );
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#B95632] hover:underline"
                >
                  View all in Shop <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {results.length === 0 ? (
                <div className="rounded-xl border border-[#38251D]/10 bg-[#F0E3D2]/40 p-6 text-center">
                  <p className="text-sm font-medium text-[#38251D]">
                    No khakhra matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#38251D]/70">
                    Try searching for Jeera, Methi, Masala, Garlic, Bajra, or Multigrain.
                  </p>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate(`/product/${product.slug}`);
                      }}
                      className="flex items-center gap-3.5 rounded-xl border border-[#38251D]/10 bg-white p-2.5 text-left transition-all hover:border-[#B95632]/40 hover:shadow-sm"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-16 w-16 shrink-0 rounded-lg object-cover bg-[#F0E3D2]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-sm font-semibold text-[#38251D]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#38251D]/65">{product.categoryLabel}</p>
                        <p className="mt-1 text-xs font-semibold text-[#B95632]">
                          {formatINR(product.variants[0].price)} / {product.variants[0].weight}{' '}
                          <span className="font-normal text-[#38251D]/50">(Sample)</span>
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-5 border-t border-[#38251D]/10 pt-4">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#38251D]/60">
                  Browse Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate(`/shop?category=${cat.id}`);
                      }}
                      className="rounded-full border border-[#38251D]/15 bg-[#F0E3D2]/50 px-3 py-1.5 text-xs font-medium text-[#38251D] transition-colors hover:border-[#B95632] hover:bg-[#B95632] hover:text-white"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
