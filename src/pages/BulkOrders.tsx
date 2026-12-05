import React, { useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Gift,
  MessageCircle,
  Users,
} from 'lucide-react';
import { buildBulkWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface BulkFormState {
  name: string;
  companyOrFamily: string;
  phone: string;
  email: string;
  occasion: string;
  quantity: string;
  notes: string;
}

export const BulkOrders: React.FC = () => {
  useDocumentMeta({
    title: 'Bulk Orders & Corporate Gifting | Shubh Live Khakhra Studio (Demo)',
    description:
      'Enquire about assorted khakhra hampers and bulk snack packs for weddings, family celebrations, and corporate gifting.',
  });

  const [form, setForm] = useState<BulkFormState>({
    name: '',
    companyOrFamily: '',
    phone: '',
    email: '',
    occasion: 'Corporate Gifting',
    quantity: '50 – 100 Packs',
    notes: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\d{10}$/.test(form.phone.trim())) {
      setError('Please enter your name and a 10-digit mobile number for this demo enquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-[#38251D]/10 bg-[#38251D] text-[#FFF9F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="min-w-0 lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9B84B]/30 bg-[#E9B84B]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E9B84B]">
              <Gift className="h-3.5 w-3.5" /> Bulk &amp; Gifting Showcase (Demo)
            </span>
            <h1 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Thoughtful Gujarati Snacks for Celebrations &amp; Corporate Gifting
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#F0E3D2]/85">
              Whether you are hosting a wedding welcome hamper, planning Diwali corporate gifts, or
              stocking an office pantry, explore how bulk enquiries work in this demo storefront.
            </p>
            <a
              href={buildWhatsAppUrl(buildBulkWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E9B84B] px-6 py-3.5 text-sm font-semibold text-[#38251D] hover:bg-[#f0c766] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire Directly on WhatsApp
            </a>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#F0E3D2]/15">
              <img
                src="/images/bulk-gifting.jpg"
                alt="Traditional khakhra presentation for festive gifting and family gatherings"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Occasion Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Briefcase,
              title: 'Corporate Gifting',
              desc: 'Festive hampers, client appreciation boxes, and team snack kits tailored to your budget.',
            },
            {
              icon: Users,
              title: 'Family Celebrations',
              desc: 'Wedding room hampers, housewarming favours, and travel snack packs for destination events.',
            },
            {
              icon: Gift,
              title: 'Custom Flavour Assortments',
              desc: 'Mix Jeera, Methi, Masala, Garlic, Bajra, and Multigrain varieties across convenient pack sizes.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#38251D]/10 bg-white p-6 space-y-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0E3D2] text-[#B95632]">
                <card.icon className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-xl font-semibold text-[#38251D]">{card.title}</h2>
              <p className="text-sm leading-relaxed text-[#38251D]/78">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Enquiry Form */}
        <div className="mt-14 mx-auto max-w-3xl rounded-3xl border border-[#38251D]/12 bg-white p-6 sm:p-10">
          <div className="text-center">
            <span className="rounded-full bg-[#F0E3D2] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B95632]">
              Demo Enquiry Form
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#38251D]">
              Request a Bulk Quote
            </h2>
            <p className="mt-1.5 text-sm text-[#38251D]/72">
              Fill out the form below to test frontend validation or send your enquiry straight to
              WhatsApp.
            </p>
          </div>

          {submitted ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
              <h3 className="font-serif text-xl font-semibold text-emerald-950">
                Demo Enquiry Recorded Locally!
              </h3>
              <p className="text-sm text-emerald-900/80">
                Thank you, {form.name}. This demonstration validates your bulk enquiry locally and
                can also launch a prefilled WhatsApp message.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    buildBulkWhatsAppMessage({
                      name: form.name,
                      occasion: form.occasion,
                      quantity: form.quantity,
                      notes: form.notes,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-xl border border-emerald-800/25 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-900"
                >
                  Submit Another Demo Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-800">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bulk-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Your Name *
                  </label>
                  <input
                    id="bulk-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bulk-org"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Company / Family Name
                  </label>
                  <input
                    id="bulk-org"
                    type="text"
                    value={form.companyOrFamily}
                    onChange={(e) => setForm({ ...form, companyOrFamily: e.target.value })}
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bulk-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="bulk-phone"
                    type="tel"
                    maxLength={10}
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })
                    }
                    placeholder="10-digit number"
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bulk-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Email Address
                  </label>
                  <input
                    id="bulk-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bulk-occasion"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Occasion
                  </label>
                  <select
                    id="bulk-occasion"
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  >
                    <option value="Corporate Gifting">Corporate Gifting</option>
                    <option value="Wedding / Family Event">Wedding / Family Event</option>
                    <option value="Festive Celebration">Festive Celebration</option>
                    <option value="Retail / Wholesale Enquiry">Retail / Wholesale Enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bulk-qty"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Estimated Packs
                  </label>
                  <select
                    id="bulk-qty"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  >
                    <option value="25 – 50 Packs">25 – 50 Packs</option>
                    <option value="50 – 100 Packs">50 – 100 Packs</option>
                    <option value="100 – 250 Packs">100 – 250 Packs</option>
                    <option value="250+ Packs">250+ Packs</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="bulk-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  Preferred Flavours &amp; Notes
                </label>
                <textarea
                  id="bulk-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Share preferred khakhra varieties, delivery city, or target date..."
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#B95632] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
                >
                  Submit Demo Enquiry
                </button>
                <a
                  href={buildWhatsAppUrl(
                    buildBulkWhatsAppMessage({
                      name: form.name,
                      occasion: form.occasion,
                      quantity: form.quantity,
                      notes: form.notes,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-6 py-3.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
