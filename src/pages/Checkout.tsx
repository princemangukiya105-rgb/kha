import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  CreditCard,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, generateDemoOrderId } from '../utils/formatters';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type PaymentOption = 'cod_demo' | 'upi_demo' | 'online_demo';

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  house: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const paymentMethods: {
  id: PaymentOption;
  label: string;
  description: string;
  icon: typeof Banknote;
}[] = [
  {
    id: 'cod_demo',
    label: 'Cash on Delivery (DEMO)',
    description: 'Simulates a pay-on-delivery demo order without collecting money.',
    icon: Banknote,
  },
  {
    id: 'upi_demo',
    label: 'UPI Payment (SIMULATED DEMO)',
    description: 'Simulates a UPI checkout confirmation — no UPI ID, PIN, or OTP is requested.',
    icon: Smartphone,
  },
  {
    id: 'online_demo',
    label: 'Online Payment (SIMULATED DEMO)',
    description: 'Simulates an online gateway screen — no card or banking credentials are collected.',
    icon: CreditCard,
  },
];

export const Checkout: React.FC = () => {
  useDocumentMeta({
    title: 'Demo Checkout | Shubh Live Khakhra Studio',
    description:
      'Simulated e-commerce checkout flow for Shubh Live Khakhra Studio demonstration website.',
  });

  const navigate = useNavigate();
  const { items, subtotal, shipping, total, saveDemoOrder, clearCart } = useCart();

  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    email: '',
    house: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentOption>('cod_demo');

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#38251D]">
          No Items Ready for Demo Checkout
        </h1>
        <p className="mt-2 text-sm text-[#38251D]/75">
          Add at least one khakhra pack to your cart before previewing the checkout flow.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B95632] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a04727]"
        >
          <ArrowLeft className="h-4 w-4" /> Browse Shop
        </Link>
      </div>
    );
  }

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.house.trim()) {
      nextErrors.house = 'House / Flat number is required.';
    }
    if (!form.street.trim()) {
      nextErrors.street = 'Street / Locality is required.';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'City is required.';
    }
    if (!form.state.trim()) {
      nextErrors.state = 'State is required.';
    }
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedMethodObj =
      paymentMethods.find((m) => m.id === paymentMethod) ?? paymentMethods[0];

    saveDemoOrder({
      orderId: generateDemoOrderId(),
      createdAt: new Date().toISOString(),
      customer: {
        fullName: form.fullName.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim(),
        house: form.house.trim(),
        street: form.street.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pinCode: form.pinCode.trim(),
      },
      paymentMethod,
      paymentLabel: selectedMethodObj.label,
      items: [...items],
      subtotal,
      shipping,
      total,
    });

    clearCart();
    navigate('/order-success');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Demo Warning Banner */}
      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#B95632]/30 bg-[#F0E3D2]/75 p-4 text-sm text-[#38251D]">
        <ShieldCheck className="h-5 w-5 shrink-0 text-[#B95632] mt-0.5" />
        <div>
          <p className="font-semibold">Simulated Demo Checkout Flow — No Real Payments</p>
          <p className="mt-0.5 text-xs text-[#38251D]/80 leading-relaxed">
            This demonstration never collects card numbers, UPI PINs, OTPs, or banking credentials.
            Clicking &ldquo;Place Demo Order&rdquo; creates a simulated local confirmation screen.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-12">
        {/* Left: Customer Form + Demo Payment */}
        <div className="min-w-0 lg:col-span-7 space-y-8">
          <section className="rounded-2xl border border-[#38251D]/12 bg-white p-5 sm:p-8">
            <h1 className="font-serif text-2xl font-semibold text-[#38251D]">
              Customer Information (Demo)
            </h1>
            <p className="mt-1 text-xs text-[#38251D]/65">
              Enter sample or test details to preview order confirmation.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g., Priya Patel"
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="mobile"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  Mobile Number *
                </label>
                <input
                  id="mobile"
                  type="tel"
                  maxLength={10}
                  value={form.mobile}
                  onChange={(e) => updateField('mobile', e.target.value.replace(/\D/g, ''))}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.mobile && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.mobile}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="house"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  House / Flat Number *
                </label>
                <input
                  id="house"
                  type="text"
                  value={form.house}
                  onChange={(e) => updateField('house', e.target.value)}
                  placeholder="e.g., B-402, Shanti Residency"
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.house && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.house}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="street"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  Street / Area *
                </label>
                <input
                  id="street"
                  type="text"
                  value={form.street}
                  onChange={(e) => updateField('street', e.target.value)}
                  placeholder="e.g., C.G. Road, Navrangpura"
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.street && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.street}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="e.g., Ahmedabad"
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  State *
                </label>
                <input
                  id="state"
                  type="text"
                  value={form.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  placeholder="e.g., Gujarat"
                  className="mt-1.5 w-full rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.state && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.state}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="pinCode"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  PIN Code *
                </label>
                <input
                  id="pinCode"
                  type="text"
                  maxLength={6}
                  value={form.pinCode}
                  onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
                  placeholder="6-digit PIN code (e.g., 380009)"
                  className="mt-1.5 w-full sm:max-w-xs rounded-xl border border-[#38251D]/18 bg-[#FFF9F0]/60 px-4 py-2.5 text-sm text-[#38251D] focus:border-[#B95632] focus:bg-white focus:outline-none"
                />
                {errors.pinCode && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.pinCode}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Payment Options (DEMO ONLY) */}
          <section className="rounded-2xl border border-[#38251D]/12 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold text-[#38251D]">
                Payment Method (DEMO ONLY)
              </h2>
              <span className="rounded-full bg-[#E9B84B]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#38251D]">
                Simulated Flow
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {paymentMethods.map((method) => {
                const active = paymentMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all ${
                      active
                        ? 'border-[#B95632] bg-[#B95632]/5 ring-1 ring-[#B95632]'
                        : 'border-[#38251D]/15 bg-[#FFF9F0]/40 hover:border-[#B95632]/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={active}
                      onChange={() => setPaymentMethod(method.id)}
                      className="mt-1 accent-[#B95632]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <method.icon className="h-4 w-4 text-[#B95632]" />
                        <span className="text-sm font-semibold text-[#38251D]">{method.label}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#38251D]/70">{method.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="min-w-0 lg:col-span-5">
          <div className="sticky top-28 rounded-2xl border border-[#38251D]/12 bg-white p-5 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-semibold text-[#38251D]">Order Information</h2>

            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.weight}`}
                  className="flex items-center gap-3 rounded-xl bg-[#FFF9F0] p-3 border border-[#38251D]/8"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-sm font-semibold text-[#38251D] truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#38251D]/65">
                      {item.weight} &times; {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#38251D]">
                    {formatINR(item.unitPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#38251D]/10 pt-4 text-sm">
              <div className="flex justify-between text-[#38251D]/75">
                <span>Sample Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#38251D]/75">
                <span>Sample Delivery Charge</span>
                <span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-[#38251D]/10 pt-3 font-serif text-lg font-bold text-[#38251D]">
                <span>Final Demo Total</span>
                <span className="text-[#B95632]">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#B95632] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#a04727] transition-colors"
            >
              Place Demo Order
            </button>

            <p className="text-[11px] text-center text-[#38251D]/60">
              Clicking &ldquo;Place Demo Order&rdquo; simulates order placement locally. No actual
              payment is charged.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};
