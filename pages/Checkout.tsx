import React, { useMemo, useState } from 'react';
import { CartItem, RequestReport } from '../types';
import { BUSINESS, buildWhatsAppLink, formatPrice } from '../constants';
import BentoCard from '../components/BentoCard';
import Reveal from '../components/Reveal';
import {
  ArrowRight,
  Calendar,
  CheckCircle,
  ChevronLeft,
  MapPin,
  Phone,
  ShoppingBag,
  WhatsApp
} from '../components/Icons';

interface CheckoutProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (tab: 'home' | 'shop' | 'services' | 'checkout' | 'dashboard') => void;
  onBack: () => void;
  canBack: boolean;
  onAddRequest: (req: Omit<RequestReport, 'id' | 'timestamp'>) => void;
}

interface QuoteForm {
  name: string;
  phone: string;
  email: string;
  location: string;
  preferredDate: string;
  notes: string;
}

const initialForm: QuoteForm = {
  name: '',
  phone: '',
  email: '',
  location: '',
  preferredDate: '',
  notes: ''
};

const today = new Date().toISOString().split('T')[0];

const Checkout: React.FC<CheckoutProps> = ({
  cart,
  onClearCart,
  onNavigate,
  onBack,
  canBack,
  onAddRequest
}) => {
  const [form, setForm] = useState<QuoteForm>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteForm, string>>>({});
  const [success, setSuccess] = useState(false);
  const [reference, setReference] = useState('');
  const [whatsAppLink, setWhatsAppLink] = useState('');

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );
  const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const currency = cart[0]?.currency ?? 'MWK';

  const updateField = (field: keyof QuoteForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (cart.length === 0) return;

    const nextErrors: Partial<Record<keyof QuoteForm, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.location.trim()) nextErrors.location = 'Please enter your delivery or installation location.';
    if (form.preferredDate && form.preferredDate < today) {
      nextErrors.preferredDate = 'Please choose today or a future date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const order: (keyof QuoteForm)[] = ['name', 'phone', 'email', 'location', 'preferredDate'];
      const first = order.find((key) => nextErrors[key]);
      if (first) document.getElementById(`quote-cart-${first}`)?.focus();
      return;
    }

    const nextReference = `GE-Q${Date.now().toString().slice(-6)}`;
    const itemLines = cart.map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.btu.toLocaleString('en-US')} BTU) x${item.quantity} - ${formatPrice(
          item.price * item.quantity,
          item.currency
        )}`
    );

    const details = [
      `Reference: ${nextReference}`,
      'Items:',
      ...itemLines,
      `Estimated total: ${formatPrice(total, currency)}`,
      `Location: ${form.location.trim()}`,
      `Preferred date: ${form.preferredDate || 'Not specified'}`,
      `Notes: ${form.notes.trim() || 'None'}`
    ].join('\n');

    onAddRequest({
      type: 'SALE',
      category: 'Quote Request (Cart)',
      customerName: form.name.trim(),
      phone: form.phone.trim(),
      details,
      isEmergency: false,
      email: form.email.trim() || undefined,
      location: form.location.trim(),
      preferredDate: form.preferredDate || undefined,
      reference: nextReference
    });

    const message = [
      '*QUOTE REQUEST - GLOBAL ELECTRONICS*',
      `Reference: ${nextReference}`,
      '',
      `Customer: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      `Location: ${form.location.trim()}`,
      form.preferredDate ? `Preferred date: ${form.preferredDate}` : '',
      '',
      'Requested items:',
      ...itemLines,
      '',
      `Estimated total: ${formatPrice(total, currency)}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
      '',
      'Please confirm availability, final pricing, and next steps.'
    ]
      .filter(Boolean)
      .join('\n');

    setReference(nextReference);
    setWhatsAppLink(buildWhatsAppLink(message));
    setSuccess(true);
    onClearCart();
  };

  if (cart.length === 0 && !success) {
    return (
      <div className="bg-page">
        <section className="section">
          <div className="shell max-w-3xl">
            <Reveal>
              <BentoCard className="p-8 text-center sm:p-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--text-2)]">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <p className="eyebrow mt-5 justify-center">Quote list</p>
                <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-body sm:text-4xl">
                  Your quote list is empty.
                </h1>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 muted">
                  Add McCOY air conditioning systems from the catalogue, then submit your details for a
                  confirmed quotation.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <button type="button" onClick={() => onNavigate('shop')} className="btn btn-primary">
                    Browse air conditioners
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  {canBack ? (
                    <button type="button" onClick={onBack} className="btn btn-outline">
                      Go back
                    </button>
                  ) : null}
                </div>
              </BentoCard>
            </Reveal>
          </div>
        </section>
      </div>
    );
  }

  if (success) {
    return (
      <div className="bg-page">
        <section className="section">
          <div className="shell max-w-3xl">
            <Reveal>
              <BentoCard className="p-8 sm:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(229,9,20,0.09)] text-brand">
                  <CheckCircle className="h-7 w-7" />
                </div>
                <p className="eyebrow mt-5">Request prepared</p>
                <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-body sm:text-4xl">
                  Quote request ready to send.
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 muted">
                  Reference <span className="font-semibold text-body">{reference}</span>. Your request has
                  been saved on this device for this demonstration. Send it to Global Electronics on
                  WhatsApp so the team can confirm availability, final pricing, and next steps.
                </p>
                <div className="mt-5 rounded-xl border border-hairline bg-[var(--surface-2)] p-4 text-[12px] leading-6 muted">
                  <p className="font-semibold text-body">What happens next</p>
                  <p className="mt-1">1. Send the request on WhatsApp or call the team.</p>
                  <p>2. The team confirms stock, final pricing, and delivery/installation details.</p>
                  <p>3. Any payment or appointment is agreed directly with Global Electronics.</p>
                </div>
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <WhatsApp className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn-outline">
                    <Phone className="h-4 w-4" />
                    Call the team
                  </a>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" onClick={() => onNavigate('shop')} className="btn btn-ghost">
                    Back to catalogue
                  </button>
                  <button type="button" onClick={() => onNavigate('home')} className="btn btn-ghost">
                    Go to home
                  </button>
                </div>
              </BentoCard>
            </Reveal>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-page">
      <section className="section-sm">
        <div className="shell">
          {canBack ? (
            <button
              type="button"
              onClick={onBack}
              className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] muted-2 transition-colors hover:text-brand"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back
            </button>
          ) : null}

          <Reveal>
            <BentoCard tone="dark" className="tech-dark relative overflow-hidden">
              <div className="red-glow -right-24 -top-28 h-72 w-72" />
              <div className="card-pad">
                <p className="eyebrow eyebrow-on-dark">Quote request</p>
                <h1 className="display display-lg mt-5 text-white">
                  Request your
                  <span className="block text-white/65">quotation.</span>
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
                  Review your selected systems and share your details. The Global Electronics team will
                  confirm availability, final pricing, and delivery or installation options. No payment is
                  taken online.
                </p>
              </div>
            </BentoCard>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr]">
            <Reveal>
              <BentoCard className="p-5 sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[rgba(229,9,20,0.08)] text-brand">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="eyebrow">Your details</p>
                    <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.04em] text-body sm:text-3xl">
                      Where should we send the quote?
                    </h2>
                    <p className="mt-2 text-sm leading-6 muted">
                      Provide contact and location details so the team can respond with an accurate quotation.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="field-label" htmlFor="quote-cart-name">Full name *</label>
                      <input
                        id="quote-cart-name"
                        className="field"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        autoComplete="name"
                        placeholder="Full name"
                      />
                      {errors.name ? <p className="field-error">{errors.name}</p> : null}
                    </div>
                    <div>
                      <label className="field-label" htmlFor="quote-cart-phone">Phone number *</label>
                      <input
                        id="quote-cart-phone"
                        className="field"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+265 ..."
                      />
                      {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="field-label" htmlFor="quote-cart-email">
                        Email <span className="normal-case tracking-normal muted-2">(optional)</span>
                      </label>
                      <input
                        id="quote-cart-email"
                        className="field"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        autoComplete="email"
                        placeholder="you@example.com"
                      />
                      {errors.email ? <p className="field-error">{errors.email}</p> : null}
                    </div>
                    <div>
                      <label className="field-label" htmlFor="quote-cart-preferredDate">
                        Preferred date <span className="normal-case tracking-normal muted-2">(optional)</span>
                      </label>
                      <input
                        id="quote-cart-preferredDate"
                        className="field"
                        type="date"
                        min={today}
                        value={form.preferredDate}
                        onChange={(e) => updateField('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                      />
                      {errors.preferredDate ? <p className="field-error">{errors.preferredDate}</p> : null}
                    </div>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="quote-cart-location">
                      Delivery / installation location *
                    </label>
                    <input
                      id="quote-cart-location"
                      className="field"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      aria-invalid={Boolean(errors.location)}
                      placeholder="Area, street, city"
                    />
                    {errors.location ? <p className="field-error">{errors.location}</p> : null}
                  </div>

                  <div>
                    <label className="field-label" htmlFor="quote-cart-notes">
                      Notes <span className="normal-case tracking-normal muted-2">(optional)</span>
                    </label>
                    <textarea
                      id="quote-cart-notes"
                      className="field"
                      value={form.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Room size, installation needs, or any questions."
                    />
                  </div>

                  <div className="rounded-xl border border-hairline bg-[var(--surface-2)] p-4 text-[11px] leading-5 muted">
                    No payment is taken online. Submitting this form saves your request on this device and
                    prepares a WhatsApp message so the team can confirm the quotation.
                  </div>

                  <button type="submit" className="btn btn-primary w-full btn-lg">
                    Prepare quote request
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </BentoCard>
            </Reveal>

            <Reveal>
              <BentoCard tone="charcoal" className="p-5 sm:p-7 lg:sticky lg:top-24">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow eyebrow-on-dark">Selected systems</p>
                    <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.04em] text-white">
                      Quote summary
                    </h2>
                  </div>
                  <span className="chip chip-dark">{itemCount} item{itemCount === 1 ? '' : 's'}</span>
                </div>

                <div className="mt-6 space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-white">
                        <img src={item.image} alt={item.name} className="max-h-12 max-w-12 object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                        <p className="text-[11px] text-white/45">
                          {item.btu.toLocaleString('en-US')} BTU · Qty {item.quantity}
                        </p>
                        <p className="mt-1 text-[12px] font-semibold text-white/80">
                          {formatPrice(item.price * item.quantity, item.currency)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between text-[11px] text-white/50">
                    <span>Estimated total</span>
                    <span className="font-display text-xl font-bold tracking-[-0.03em] text-white">
                      {formatPrice(total, currency)}
                    </span>
                  </div>
                  <p className="text-[11px] leading-5 text-white/40">
                    Prices shown are catalogue prices and are confirmed by the team before any order is final.
                  </p>
                  <div className="flex items-start gap-2 text-[11px] leading-5 text-white/45">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>Installation and delivery can be discussed after the quote is confirmed.</span>
                  </div>
                </div>
              </BentoCard>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Checkout;
