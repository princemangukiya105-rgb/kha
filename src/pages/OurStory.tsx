import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Flame, Heart, Sparkles } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const OurStory: React.FC = () => {
  useDocumentMeta({
    title: 'Our Story & Khakhra Heritage | Shubh Live Khakhra Studio (Demo)',
    description:
      'Explore the culinary heritage of Gujarati khakhra and the illustrative brand philosophy of Shubh Live Khakhra Studio.',
  });

  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-[#38251D]/10 bg-[#F0E3D2]/45">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B95632]/25 bg-[#FFF9F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#B95632]">
              <Sparkles className="h-3.5 w-3.5 text-[#E9B84B]" />
              Brand Storytelling Preview
            </span>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#38251D] sm:text-4xl lg:text-5xl">
              Celebrating the Quiet Craft of Gujarati Khakhra
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#38251D]/80 sm:text-lg">
              This page demonstrates how Shubh Live Khakhra Studio can share its culinary ethos,
              regional snacking culture, and brand philosophy with customers once finalized.
            </p>
          </div>
        </div>
      </section>

      {/* Two-column Heritage Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#38251D]/12 bg-[#F0E3D2] shadow-lg">
              <img
                src="/images/story-preparation.jpg"
                alt="Traditional khakhra roasted slowly on a cast-iron tawa with a folded cotton cloth"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
              The Heritage of Khakhra
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#38251D]">
              Born from Warmth, Patience, and Everyday Hospitality
            </h2>
            <p className="text-base leading-relaxed text-[#38251D]/80">
              Across Gujarat, khakhra holds a cherished place in daily life. What began as a smart,
              resourceful kitchen tradition — turning thin whole-wheat rotis into light, crisp,
              long-keeping flatbreads over steady heat — evolved into one of India&apos;s most
              beloved tea-time and travel companions.
            </p>
            <p className="text-base leading-relaxed text-[#38251D]/80">
              Pressed gently with a folded cloth (dabhado) over a seasoned tawa, each disc develops
              its signature golden blisters and delicate crunch while locking in the aroma of
              roasted cumin, fenugreek leaves, or warm regional spices.
            </p>
            <p className="rounded-xl border border-[#38251D]/10 bg-[#F0E3D2]/50 p-3.5 text-xs text-[#38251D]/75">
              Note: This narrative presents cultural background and illustrative brand positioning
              for demonstration purposes. Specific business history and milestones will be added
              after client confirmation.
            </p>
          </div>
        </div>
      </section>

      {/* Food Culture & Philosophy */}
      <section className="border-y border-[#38251D]/10 bg-[#F0E3D2]/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B95632]">
              Brand Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#38251D]">
              Three Pillars of Modern Indian Snacking
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Flame,
                title: 'Respect for Flavour',
                body: 'Honouring classic Gujarati spice profiles — from gentle jeera and methi to earthy bajra and bold masala blends.',
              },
              {
                icon: Coffee,
                title: 'Made for Everyday Moments',
                body: 'Designed to fit seamlessly into morning chai rituals, office desk snacks, road trips, and family conversations.',
              },
              {
                icon: Heart,
                title: 'Thoughtful Presentation',
                body: 'Bringing traditional Indian snacks into a clean, warm, trustworthy digital storefront experience.',
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#38251D]/10 bg-[#FFF9F0] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0E3D2] text-[#B95632]">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#38251D]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#38251D]/78">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Food Culture Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-[#38251D]/12 bg-white lg:grid-cols-12">
          <div className="p-8 sm:p-10 lg:col-span-6 space-y-4">
            <h2 className="font-serif text-3xl font-semibold text-[#38251D]">
              Explore Our Illustrative Flavour Range
            </h2>
            <p className="text-base leading-relaxed text-[#38251D]/78">
              Discover Classic Jeera, Methi, Masala, Garlic, Bajra, and Special Multigrain khakhra
              in our interactive demo shop.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
              >
                Explore the Shop <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/bulk-orders"
                className="inline-flex items-center gap-2 rounded-xl border border-[#38251D]/20 px-6 py-3 text-sm font-semibold text-[#38251D] hover:border-[#B95632] hover:text-[#B95632] transition-colors"
              >
                Bulk &amp; Gifting
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/hero-khakhra.jpg"
              alt="Crisp khakhra served with warm masala chai and spices"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
