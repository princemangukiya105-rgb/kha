import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  useDocumentMeta({
    title: `${isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'} (Demo) | ${siteConfig.brandName}`,
    description: `Illustrative ${isPrivacy ? 'privacy policy' : 'terms and conditions'} for the ${siteConfig.brandName} demo storefront.`,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B95632] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
      </Link>

      <div className="mt-6 rounded-3xl border border-[#38251D]/12 bg-white p-6 sm:p-10 space-y-6">
        <div>
          <span className="rounded-full bg-[#F0E3D2] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B95632]">
            Illustrative Demo Document
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#38251D]">
            {isPrivacy ? 'Privacy Policy (Demo Placeholder)' : 'Terms & Conditions (Demo Placeholder)'}
          </h1>
        </div>

        {isPrivacy ? (
          <div className="space-y-4 text-sm leading-relaxed text-[#38251D]/80">
            <p>
              This website is an interactive e-commerce demonstration created for{' '}
              <strong>{siteConfig.brandName}</strong>.
            </p>
            <p>
              <strong>Local Storage Only:</strong> Cart items, wishlist selections, and simulated
              demo order summaries are stored exclusively in your browser&apos;s{' '}
              <code>localStorage</code>. No personal data is transmitted to a remote server or
              payment processor.
            </p>
            <p>
              <strong>No Payment Credentials Collected:</strong> This demo does not ask for or
              store credit/debit card details, UPI PINs, OTPs, or banking passwords.
            </p>
            <p>
              Once approved for production launch, this placeholder policy should be replaced with
              the business&apos;s official legal privacy policy.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm leading-relaxed text-[#38251D]/80">
            <p>
              All product names, weights, INR prices, delivery charges, testimonials, and contact
              placeholders displayed on this demonstration website are illustrative sample content.
            </p>
            <p>
              <strong>No Binding Orders:</strong> Submitting the checkout form generates a simulated
              demo order confirmation only and does not constitute a commercial transaction or
              fulfillment commitment.
            </p>
            <p>
              <strong>WhatsApp Placeholder:</strong> The WhatsApp ordering button is pre-configured
              with a placeholder phone number in <code>src/data/siteConfig.ts</code> until the
              client&apos;s official WhatsApp Business number is connected.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
