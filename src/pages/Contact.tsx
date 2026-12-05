import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildCartWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { useCart } from '../context/CartContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const Contact: React.FC = () => {
  useDocumentMeta({
    title: 'Contact Us | Shubh Live Khakhra Studio (Demo)',
    description:
      'Contact placeholder details, Instagram link, WhatsApp enquiry, and demo message form for Shubh Live Khakhra Studio.',
  });

  const { items } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email, and a short message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <span className="inline-block rounded-full bg-[#F0E3D2] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B95632]">
          Demo Contact Page
        </span>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-[#38251D] sm:text-4xl">
          Get in Touch
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#38251D]/78">
          Below are placeholder business contact details to preview the studio&apos;s contact
          experience. Replace these with verified phone, address, and email details after project
          confirmation.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Placeholders & Map */}
        <div className="min-w-0 lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#38251D]/12 bg-white p-6 space-y-5">
            <h2 className="font-serif text-xl font-semibold text-[#38251D]">
              Studio Contact Placeholders
            </h2>

            <div className="space-y-4 text-sm text-[#38251D]/80">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#B95632] mt-0.5" />
                <div>
                  <p className="font-semibold text-[#38251D]">Address (Placeholder)</p>
                  <p>{siteConfig.contactPlaceholders.addressLine1}</p>
                  <p>{siteConfig.contactPlaceholders.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#B95632] mt-0.5" />
                <div>
                  <p className="font-semibold text-[#38251D]">Phone (Placeholder)</p>
                  <p>{siteConfig.contactPlaceholders.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#B95632] mt-0.5" />
                <div>
                  <p className="font-semibold text-[#38251D]">Email (Placeholder)</p>
                  <p className="break-all">{siteConfig.contactPlaceholders.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#B95632] mt-0.5" />
                <div>
                  <p className="font-semibold text-[#38251D]">Hours (Placeholder)</p>
                  <p>{siteConfig.contactPlaceholders.hours}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl(buildCartWhatsAppMessage(items))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Demo
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#38251D]/20 bg-[#FFF9F0] px-4 py-2.5 text-xs font-semibold text-[#38251D] hover:border-[#B95632] hover:text-[#B95632] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#B95632]" />
                Instagram
              </a>
            </div>
          </div>

          {/* Stylized Map Placeholder */}
          <div className="rounded-2xl border border-dashed border-[#38251D]/25 bg-[#F0E3D2]/50 p-6 text-center">
            <MapPin className="mx-auto h-8 w-8 text-[#B95632]" />
            <p className="mt-2 font-serif text-base font-semibold text-[#38251D]">
              Interactive Map Placeholder
            </p>
            <p className="mt-1 text-xs text-[#38251D]/70 leading-relaxed">
              Embed verified Google Maps location pin here once the physical studio address is
              confirmed by the client.
            </p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-3xl border border-[#38251D]/12 bg-white p-6 sm:p-10">
            <h2 className="font-serif text-2xl font-semibold text-[#38251D]">
              Send a Demo Message
            </h2>
            <p className="mt-1 text-xs text-[#38251D]/65">
              Frontend-only demo validation — no backend email server is connected.
            </p>

            {sent ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
                <h3 className="font-serif text-xl font-semibold text-emerald-950">
                  Demo Message Received!
                </h3>
                <p className="text-sm text-emerald-900/80">
                  Thanks, {name}. In production, this form will send enquiries directly to the
                  studio&apos;s inbox or CRM.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="rounded-xl bg-[#38251D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B95632]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {error && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-800">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about flavours, gifting, or store customisation..."
                    className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm focus:border-[#B95632] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#B95632] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#a04727] transition-colors"
                >
                  Send Demo Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
