import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { SiteLogo } from './SiteLogo';
import { AnnouncementBar } from './AnnouncementBar';
import { SearchModal } from './SearchModal';
import { DemoAccountModal } from './DemoAccountModal';

export const Navbar: React.FC = () => {
  const { itemCount, openDrawer } = useCart();
  const { wishlistIds, openWishlistDrawer } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-40 border-b border-[#38251D]/10 bg-[#FFF9F0]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          {/* Left: Mobile Menu Trigger + Brand Logo */}
          <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-3 lg:flex-initial">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="shrink-0 rounded-lg p-1.5 sm:p-2 text-[#38251D] hover:bg-[#F0E3D2] lg:hidden transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link
              to="/"
              aria-label={siteConfig.brandName}
              className="flex min-w-0 flex-1 items-center overflow-hidden lg:flex-initial"
            >
              <span className="hidden sm:flex min-w-0">
                <SiteLogo />
              </span>
              <span className="flex min-w-0 w-full sm:hidden">
                <SiteLogo compact />
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center lg:gap-5 xl:gap-7 shrink-0"
          >
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#B95632]'
                      : 'text-[#38251D]/85 hover:text-[#B95632]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#B95632]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Action Icons */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="rounded-full p-2 sm:p-2.5 text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <Search className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </button>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Demo customer session"
              className="hidden sm:inline-flex rounded-full p-2.5 text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <User className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={openWishlistDrawer}
              aria-label={`Open wishlist (${wishlistIds.length} items)`}
              className="relative rounded-full p-2 sm:p-2.5 text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <Heart className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-0.5 top-0.5 sm:right-1 sm:top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9B84B] px-1 text-[10px] font-bold text-[#38251D]">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart (${itemCount} items)`}
              className="relative inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#38251D]/15 bg-white px-2.5 py-1.5 sm:px-3 sm:py-2 text-[#38251D] shadow-2xs hover:border-[#B95632]/40 hover:text-[#B95632] transition-all"
            >
              <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-xs font-semibold">{itemCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#38251D]/45 backdrop-blur-xs"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto bg-[#FFF9F0] p-5 sm:p-6 shadow-2xl border-r border-[#38251D]/10"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#38251D]/10 pb-4">
                <div className="min-w-0 flex-1">
                  <SiteLogo compact />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="shrink-0 rounded-lg p-1.5 text-[#38251D]/70 hover:bg-[#F0E3D2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-5 flex flex-1 flex-col gap-1.5">
                {siteConfig.navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#B95632] text-white'
                          : 'text-[#38251D] hover:bg-[#F0E3D2]/70'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                <div className="my-3 border-t border-[#38251D]/10" />

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAccountOpen(true);
                  }}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#38251D] hover:bg-[#F0E3D2]/70"
                >
                  <User className="h-4 w-4 text-[#B95632]" />
                  Demo Guest Account
                </button>
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#38251D] hover:bg-[#F0E3D2]/70"
                >
                  <ShoppingBag className="h-4 w-4 text-[#B95632]" />
                  View Cart ({itemCount})
                </Link>
              </nav>

              <div className="mt-4 rounded-xl border border-[#38251D]/10 bg-[#F0E3D2]/50 p-3.5 text-xs text-[#38251D]/75">
                Illustrative client demo storefront for {siteConfig.brandName}.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <DemoAccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
    </>
  );
};
