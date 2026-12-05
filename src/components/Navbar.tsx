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

      <header className="sticky top-0 z-40 w-full border-b border-[#38251D]/10 bg-[#FFF9F0]/95 backdrop-blur-md">
        {/* MOBILE & TABLET NAVBAR (< 1024px) */}
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-2.5 sm:px-6 lg:hidden">
          {/* LEFT: Hamburger Menu */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#38251D] hover:bg-[#F0E3D2] transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* CENTER: Brand Emblem + Brand Name */}
          <div className="flex min-w-0 items-center justify-center">
            <Link
              to="/"
              aria-label={siteConfig.brandName}
              className="inline-flex min-w-0 max-w-full items-center justify-center overflow-hidden py-1"
            >
              <span className="inline-flex min-w-0 max-w-full md:hidden">
                <SiteLogo compact />
              </span>
              <span className="hidden md:inline-flex min-w-0 max-w-full">
                <SiteLogo />
              </span>
            </Link>
          </div>

          {/* RIGHT: Search (Tablet 768px+), Wishlist, Cart */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={openWishlistDrawer}
              aria-label={`Open wishlist (${wishlistIds.length} items)`}
              className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <Heart className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9B84B] px-1 text-[10px] font-bold text-[#38251D]">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart (${itemCount} items)`}
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-full border border-[#38251D]/15 bg-white px-2.5 sm:px-3 text-[#38251D] shadow-2xs hover:border-[#B95632]/40 hover:text-[#B95632] transition-all"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span className="text-xs font-semibold leading-none">{itemCount}</span>
            </button>
          </div>
        </div>

        {/* DESKTOP NAVBAR (>= 1024px) */}
        <div className="mx-auto hidden h-20 max-w-7xl items-center justify-between gap-4 px-8 lg:flex">
          {/* LEFT: Brand Logo */}
          <Link to="/" aria-label={siteConfig.brandName} className="shrink-0">
            <SiteLogo />
          </Link>

          {/* CENTER: Nav Links */}
          <nav aria-label="Primary navigation" className="flex items-center gap-6 xl:gap-7">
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

          {/* RIGHT: Action Icons */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Demo customer session"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <User className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={openWishlistDrawer}
              aria-label={`Open wishlist (${wishlistIds.length} items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#38251D] hover:bg-[#F0E3D2]/80 hover:text-[#B95632] transition-colors"
            >
              <Heart className="h-5 w-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9B84B] px-1 text-[10px] font-bold text-[#38251D]">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart (${itemCount} items)`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#38251D]/15 bg-white px-3.5 text-[#38251D] shadow-2xs hover:border-[#B95632]/40 hover:text-[#B95632] transition-all"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="text-xs font-semibold">{itemCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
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
              className="relative z-10 flex h-full w-80 max-w-[86vw] flex-col overflow-y-auto bg-[#FFF9F0] p-5 shadow-2xl border-r border-[#38251D]/10"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#38251D]/10 pb-4">
                <div className="min-w-0 flex-1">
                  <SiteLogo allowWrap />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#38251D]/70 hover:bg-[#F0E3D2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Accessible Mobile Search Trigger */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="mt-4 flex w-full items-center gap-2.5 rounded-xl border border-[#38251D]/15 bg-white px-3.5 py-2.5 text-left text-sm text-[#38251D]/65 hover:border-[#B95632]/40 transition-colors"
              >
                <Search className="h-4 w-4 shrink-0 text-[#B95632]" />
                <span>Search khakhra flavours...</span>
              </button>

              <nav className="mt-4 flex flex-1 flex-col gap-1.5">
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
                    openWishlistDrawer();
                  }}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-[#38251D] hover:bg-[#F0E3D2]/70"
                >
                  <span className="flex items-center gap-3">
                    <Heart className="h-4 w-4 text-[#B95632]" />
                    Saved Wishlist
                  </span>
                  <span className="rounded-full bg-[#F0E3D2] px-2 py-0.5 text-xs font-semibold text-[#38251D]">
                    {wishlistIds.length}
                  </span>
                </button>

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
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[#38251D] hover:bg-[#F0E3D2]/70"
                >
                  <span className="flex items-center gap-3">
                    <ShoppingBag className="h-4 w-4 text-[#B95632]" />
                    View Cart
                  </span>
                  <span className="rounded-full bg-[#F0E3D2] px-2 py-0.5 text-xs font-semibold text-[#38251D]">
                    {itemCount}
                  </span>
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
