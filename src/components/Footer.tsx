import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { categories } from '../data/categories';
import { SiteLogo } from './SiteLogo';
import { buildCartWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { useCart } from '../context/CartContext';

export const Footer: React.FC = () => {
  const { items } = useCart();

  return (
    <footer className="border-t border-[#38251D]/15 bg-[#F0E3D2]/65 text-[#38251D]">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="min-w-0 space-y-4">
            <Link to="/" className="block max-w-full">
              <SiteLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#38251D]/78">
              Traditional Gujarati snacks crafted for a modern shopping experience. This website is
              an interactive demonstration storefront prepared for client review.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Shubh Live Khakhra Studio on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-[#38251D]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#38251D] hover:border-[#B95632] hover:text-[#B95632] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#B95632]" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#38251D]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#38251D]/78 hover:text-[#B95632] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/cart"
                  className="text-[#38251D]/78 hover:text-[#B95632] transition-colors"
                >
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Shop Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#38251D]">Shop Categories</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${cat.id}`}
                    className="text-[#38251D]/78 hover:text-[#B95632] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Placeholders */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#38251D]">
              Contact (Placeholders)
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#38251D]/78">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B95632] mt-0.5" />
                <span>
                  {siteConfig.contactPlaceholders.addressLine1},{' '}
                  {siteConfig.contactPlaceholders.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B95632]" />
                <span>{siteConfig.contactPlaceholders.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B95632]" />
                <span className="break-all">{siteConfig.contactPlaceholders.email}</span>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl(buildCartWhatsAppMessage(items))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-700/25 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Placeholder Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#38251D]/12 pt-6 text-xs text-[#38251D]/70 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.brandName}. Interactive Demo Website.
            </p>
            <p className="text-[11px] text-[#38251D]/60">
              *All products, prices, testimonials, and contact details shown are illustrative demo
              content pending client confirmation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#B95632] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#B95632] transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
