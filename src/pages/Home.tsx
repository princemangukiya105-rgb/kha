import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Coffee,
  Flame,
  Gift,
  Layers,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { buildBulkWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const Home: React.FC = () => {
  useDocumentMeta({
    title: 'Shubh Live Khakhra Studio | Artisanal Gujarati Khakhra (Demo Store)',
    description:
      'Discover the irresistible taste of traditional Gujarati khakhra crafted for modern Indian snacking. Interactive demonstration storefront.',
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 6);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValidEmail) {
      setNewsletterMessage({
        type: 'error',
        text: 'Please enter a valid email address for this demo subscription.',
      });
      return;
    }
    setNewsletterMessage({
      type: 'success',
      text: `Demo subscribed! (${trimmed}) — Frontend demo validation only; no mailing list is connected.`,
    });
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden border-b border-[#38251D]/10 bg-[#FFF9F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-6 sm:gap-10 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-6 space-y-4 sm:space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B95632]/25 bg-[#F0E3D2]/75 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B95632]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E9B84B]" />
              <span>THE ART OF AUTHENTIC INDIAN SNACKING</span>
            </div>

            <h1 className="font-serif text-[28px] min-[375px]:text-[32px] font-semibold leading-[1.13] tracking-tight text-[#38251D] sm:text-[42px] lg:text-[50px]">
              Tradition in Every Bite.{' '}
              <span className="text-[#B95632] italic font-medium">Crunch in Every Moment.</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#38251D]/80 sm:text-base lg:text-lg">
              Discover the irresistible taste of traditional khakhra, crafted for those who love
              authentic Indian flavours.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B95632] px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#a04727] transition-all"
              >
                Explore Our Khakhra
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#38251D]/20 bg-white px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-[#38251D] hover:border-[#B95632] hover:text-[#B95632] transition-all"
              >
                Discover Our Story
              </Link>
            </div>

            <p className="text-[11px] sm:text-xs text-[#38251D]/60">
              *Client Demo Storefront — Illustrative flavours, sample INR pricing, and simulated
              checkout flow.
            </p>
          </motion.div>

          {/* Right Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#38251D]/12 bg-[#F0E3D2] shadow-lg">
              <img
                src="/images/hero-khakhra.jpg"
                alt="Assorted Gujarati khakhra served on a handmade ceramic plate with cumin seeds, fenugreek leaves, and warm masala chai"
                className="aspect-[16/11] sm:aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#38251D]/10 bg-[#FFF9F0]/95 px-4 py-2.5 sm:absolute sm:bottom-4 sm:left-4 sm:right-4 sm:flex-nowrap sm:rounded-2xl sm:border sm:bg-[#FFF9F0]/92 sm:py-3 sm:backdrop-blur-sm">
                <div className="min-w-0">
                  <p className="font-serif text-sm font-semibold text-[#38251D]">
                    Signature Tea-Time Collection
                  </p>
                  <p className="text-xs text-[#38251D]/70 truncate">
                    Jeera, Methi, Masala, Millet &amp; Special Varieties (Demo)
                  </p>
                </div>
                <Link
                  to="/shop"
                  className="shrink-0 rounded-lg bg-[#38251D] px-3 py-1.5 text-xs font-semibold text-[#FFF9F0] hover:bg-[#B95632] transition-colors"
                >
                  Shop Demo
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: TRUST STRIP */}
      <section className="border-b border-[#38251D]/10 bg-[#F0E3D2]/55">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3.5 px-4 py-5 sm:gap-6 sm:px-6 sm:py-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
          {[
            {
              icon: Utensils,
              title: 'Authentic Indian Flavours',
              sub: 'Inspired by classic Gujarati kitchens',
            },
            {
              icon: Layers,
              title: 'A Variety of Khakhra',
              sub: 'Classic wheat, spiced & millet options',
            },
            {
              icon: Coffee,
              title: 'Perfect Everyday Snacking',
              sub: 'Light, crisp tea-time & travel companion',
            },
            {
              icon: ShoppingBag,
              title: 'Convenient Ordering',
              sub: 'Smooth online cart & WhatsApp flow',
            },
          ].map((item) => (
            <div key={item.title} className="flex min-w-0 items-start gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl border border-[#B95632]/20 bg-[#FFF9F0] text-[#B95632]">
                <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-sans text-xs sm:text-sm font-semibold text-[#38251D] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#38251D]/70 leading-snug">
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: SHOP BY CATEGORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
              Curated Categories
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B95632] hover:underline"
          >
            View All Varieties <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* SECTION 4: BESTSELLERS */}
      <section className="border-y border-[#38251D]/10 bg-[#F0E3D2]/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
                Illustrative Catalogue
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
                Signature Demo Bestsellers
              </h2>
              <p className="mt-2 text-sm text-[#38251D]/75">
                Explore sample flavour cards with variant pricing and interactive cart actions.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#38251D]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#38251D] hover:border-[#B95632] hover:text-[#B95632] transition-colors"
            >
              Browse Full Shop <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <p className="mt-6 text-center text-xs font-medium text-[#38251D]/70">
            *All products and prices shown are illustrative demo content.
          </p>
        </div>
      </section>

      {/* SECTION 5: BRAND STORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#38251D]/12 bg-[#F0E3D2] shadow-lg">
              <img
                src="/images/story-preparation.jpg"
                alt="Traditional khakhra preparation pressed gently on a cast-iron tawa with a folded cotton cloth"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
              Culinary Heritage
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#38251D] sm:text-4xl">
              More Than a Snack. A Taste of Tradition.
            </h2>
            <p className="text-base leading-relaxed text-[#38251D]/80">
              In Gujarati households, khakhra has long been more than just a crisp flatbread — it is
              a ritual of patience, warmth, and hospitality. Rolled thin and roasted slowly over
              steady heat until delicately crisp, every sheet carries the comfort of familiar
              kitchen aromas.
            </p>
            <p className="text-base leading-relaxed text-[#38251D]/80">
              From early-morning tea companions to thoughtful travel packs shared with family,
              this demo storefront illustrates how traditional snacking culture can shine through a
              refined, modern D2C experience.
            </p>
            <div className="pt-2">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 rounded-xl bg-[#38251D] px-6 py-3 text-sm font-semibold text-[#FFF9F0] hover:bg-[#B95632] transition-colors"
              >
                Know Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE US */}
      <section className="border-y border-[#38251D]/10 bg-[#F0E3D2]/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
              The Studio Experience
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
              Crafted Around Everyday Delight
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Flame,
                title: 'Traditional Flavours',
                desc: 'Classic spice combinations rooted in timeless Gujarati culinary pairings.',
              },
              {
                icon: Award,
                title: 'Variety for Every Taste',
                desc: 'From subtle jeera and sada wheat to bold masala, garlic, and earthy bajra.',
              },
              {
                icon: Coffee,
                title: 'Perfect Tea-Time Companion',
                desc: 'Crisp, light, and ready whenever a cup of chai or midday craving arrives.',
              },
              {
                icon: ShoppingBag,
                title: 'Easy Online Ordering',
                desc: 'Clean pack selection, instant cart updates, and seamless WhatsApp enquiry.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#38251D]/10 bg-[#FFF9F0] p-6 transition-all hover:border-[#B95632]/35 hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0E3D2] text-[#B95632]">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#38251D]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#38251D]/75">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SPECIAL COLLECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="overflow-hidden rounded-3xl border border-[#38251D]/12 bg-white shadow-sm">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-5 lg:p-12 space-y-5">
              <span className="inline-block rounded-full bg-[#E9B84B]/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#38251D]">
                Assorted Flavour Showcase
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
                Explore Our Khakhra Collection
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#38251D]/78">
                Whether you prefer crisp classic jeera for quiet mornings, spiced masala for evening
                gatherings, or wholesome bajra &amp; multigrain crisps, discover every flavour in our
                demo catalogue.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
              >
                Shop All Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <img
                src="/images/collection-collage.jpg"
                alt="Collage of assorted Gujarati khakhra varieties and traditional preparation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: BULK AND CORPORATE ORDERS */}
      <section className="bg-[#38251D] text-[#FFF9F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E9B84B]/30 bg-[#E9B84B]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E9B84B]">
              <Gift className="h-3.5 w-3.5" />
              <span>Festive Hampers &amp; Events</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Planning a Celebration or a Bulk Order?
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#F0E3D2]/85">
              Explore snack options for family gatherings, gifting and special occasions. Customize
              assorted packs and request volume quotes easily.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-1">
              <a
                href={buildWhatsAppUrl(buildBulkWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E9B84B] px-6 py-3.5 text-sm font-semibold text-[#38251D] hover:bg-[#f0c766] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
              <Link
                to="/bulk-orders"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F0E3D2]/30 px-6 py-3.5 text-sm font-semibold text-[#FFF9F0] hover:bg-white/10 transition-colors"
              >
                Bulk Order Details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#F0E3D2]/15">
              <img
                src="/images/bulk-gifting.jpg"
                alt="Traditional khakhra platter suited for family gatherings and festive hospitality"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: DEMO TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#B95632]/25 bg-[#F0E3D2]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B95632]">
            Demo Testimonials (Sample Content)
          </span>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
            How Customer Reviews Will Appear
          </h2>
          <p className="mt-2 text-sm text-[#38251D]/72">
            These cards illustrate the review layout using sample personas and are not real customer
            reviews.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.demoTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#38251D]/12 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#F0E3D2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#38251D]">
                    DEMO TESTIMONIAL
                  </span>
                  <span className="text-xs font-medium text-[#B95632]">
                    {item.favouriteFlavour}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#38251D]/85 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-[#38251D]/10 pt-3.5">
                <p className="font-serif text-sm font-semibold text-[#38251D]">{item.name}</p>
                <p className="text-xs text-[#38251D]/60">{item.location}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 10: NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="rounded-3xl border border-[#38251D]/12 bg-[#F0E3D2]/65 px-6 py-12 text-center sm:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
            Demo Newsletter Preview
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
            Stay Connected with Our Flavours
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm text-[#38251D]/78">
            Preview the newsletter signup flow for seasonal khakhra announcements and festive
            collections.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            noValidate
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                if (newsletterMessage) setNewsletterMessage(null);
              }}
              placeholder="Enter your email address"
              className="flex-1 rounded-xl border border-[#38251D]/20 bg-white px-4 py-3 text-sm text-[#38251D] placeholder:text-[#38251D]/45 focus:border-[#B95632] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#B95632] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>

          {newsletterMessage && (
            <div
              role="status"
              className={`mx-auto mt-3 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium ${
                newsletterMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {newsletterMessage.type === 'success' && (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              )}
              <span>{newsletterMessage.text}</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
