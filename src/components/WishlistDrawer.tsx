import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { formatINR } from '../utils/formatters';

export const WishlistDrawer: React.FC = () => {
  const { wishlistIds, isDrawerOpen, closeWishlistDrawer, toggleWishlist, clearWishlist } =
    useWishlist();
  const { addItem } = useCart();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved wishlist items"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeWishlistDrawer}
            className="fixed inset-0 bg-[#38251D]/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF9F0] shadow-2xl border-l border-[#38251D]/10"
          >
            <div className="flex items-center justify-between border-b border-[#38251D]/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[#B95632]" />
                <h2 className="font-serif text-xl font-semibold text-[#38251D]">
                  Saved Favourites ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeWishlistDrawer}
                aria-label="Close wishlist"
                className="rounded-lg p-1.5 text-[#38251D]/70 hover:bg-[#F0E3D2] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0E3D2] text-[#B95632]">
                    <Heart className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#38251D]">
                    Your wishlist is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#38251D]/70">
                    Tap the heart icon on any khakhra flavour to save it here for quick ordering.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeWishlistDrawer}
                    className="mt-6 rounded-xl bg-[#B95632] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#a04727] transition-colors"
                  >
                    Explore Flavours
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {savedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-3.5 rounded-xl border border-[#38251D]/10 bg-white p-3"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeWishlistDrawer}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F0E3D2]"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={closeWishlistDrawer}
                              className="font-serif text-sm font-semibold text-[#38251D] hover:text-[#B95632] transition-colors line-clamp-1"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-[#38251D]/65">
                              {formatINR(product.variants[0].price)} / {product.variants[0].weight}{' '}
                              <span className="text-[#38251D]/45">(Demo)</span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="rounded-md p-1 text-[#38251D]/50 hover:bg-[#F0E3D2] hover:text-[#B95632]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              closeWishlistDrawer();
                              addItem(product, product.defaultWeight, 1, true);
                            }}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#38251D] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#B95632] transition-colors"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {savedProducts.length > 0 && (
              <div className="border-t border-[#38251D]/10 bg-white px-5 py-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={clearWishlist}
                  className="text-xs font-medium text-[#38251D]/65 hover:text-[#B95632] underline"
                >
                  Clear Wishlist
                </button>
                <Link
                  to="/shop"
                  onClick={closeWishlistDrawer}
                  className="rounded-xl bg-[#B95632] px-4 py-2 text-xs font-semibold text-white hover:bg-[#a04727] transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
