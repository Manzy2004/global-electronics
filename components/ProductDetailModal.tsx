import React, { useEffect, useRef, useState } from 'react';
import { Product, RequestReport } from '../types';
import { BUSINESS, availabilityLabel, buildWhatsAppLink, formatPrice, isInverterProduct } from '../constants';
import {
  ArrowRight,
  Check,
  CheckCircle,
  ChevronLeft,
  Phone,
  ShieldCheck,
  ShoppingBag,
  WhatsApp,
  X
} from './Icons';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onAddRequest: (request: Omit<RequestReport, 'id' | 'timestamp'>) => void;
}

interface QuoteFormState {
  name: string;
  phone: string;
  location: string;
  quantity: string;
  notes: string;
}

const initialQuoteForm: QuoteFormState = {
  name: '',
  phone: '',
  location: '',
  quantity: '1',
  notes: ''
};

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onAddRequest
}) => {
  const [mode, setMode] = useState<'details' | 'quote' | 'success'>('details');
  const [form, setForm] = useState<QuoteFormState>(initialQuoteForm);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [whatsappLink, setWhatsappLink] = useState('');
  const [reference, setReference] = useState('');
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const inverter = isInverterProduct(product);
  const available = product.stock > 0;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const updateField = (field: keyof QuoteFormState, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleQuoteSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a phone number.';
    if (!form.location.trim()) nextErrors.location = 'Please enter your delivery or installation location.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`quote-${firstField}`)?.focus();
      return;
    }

    const quantity = Math.max(1, Number.parseInt(form.quantity, 10) || 1);
    const nextReference = `GE-Q${Date.now().toString().slice(-6)}`;

    onAddRequest({
      type: 'SALE',
      category: `Quote Request: ${product.name}`,
      customerName: form.name.trim(),
      phone: form.phone.trim(),
      details: `Product: ${product.name}. Quantity: ${quantity}. Location: ${form.location.trim()}. Notes: ${
        form.notes.trim() || 'None'
      }`,
      isEmergency: false,
      location: form.location.trim(),
      productModel: product.name,
      reference: nextReference
    });

    const message = [
      '*QUOTE REQUEST - GLOBAL ELECTRONICS*',
      `Reference: ${nextReference}`,
      '',
      `Product: ${product.name}`,
      `Capacity: ${product.btu.toLocaleString('en-US')} BTU`,
      `Quantity: ${quantity}`,
      `Customer: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Location: ${form.location.trim()}`,
      `Notes: ${form.notes.trim() || 'None'}`,
      '',
      'Please confirm availability and provide a formal quotation.'
    ].join('\n');

    setReference(nextReference);
    setWhatsappLink(buildWhatsAppLink(message));
    setMode('success');
  };

  const detailWhatsAppMessage = `Hello Global Electronics, I would like a quote for the ${product.name} (${product.btu.toLocaleString(
    'en-US'
  )} BTU).`;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-3 sm:p-6">
      <button
        type="button"
        className="fixed inset-0 cursor-default bg-[rgba(6,6,8,0.78)] backdrop-blur-sm"
        aria-label="Close product details"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        className="page-enter relative my-4 w-full max-w-5xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.55)] sm:my-8"
      >
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3 sm:px-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] muted-2">
            {mode === 'quote'
              ? 'Quote request'
              : mode === 'success'
                ? 'Request prepared'
                : 'Product details'}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-icon btn-sm"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'details' ? (
          <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
            <div className="product-stage min-h-[300px] border-b border-hairline p-6 sm:min-h-[380px] lg:min-h-[560px] lg:border-b-0 lg:border-r">
              <img
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                className="max-h-[420px] max-w-[88%] object-contain"
              />
              <div className="stage-badge left-4 top-4 flex flex-wrap gap-2">
                <span className="chip chip-brand">{product.brand}</span>
                <span className="chip">{inverter ? 'Inverter' : product.type}</span>
              </div>
              <div className="stage-badge bottom-4 left-4">
                <span className="chip">{product.btu.toLocaleString('en-US')} BTU</span>
              </div>
            </div>

            <div className="max-h-[calc(100vh-9rem)] overflow-y-auto p-5 sm:p-7 lg:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                {product.brand} <span className="muted-2">/ {product.type}</span>
              </p>
              <h2
                id="product-dialog-title"
                className="mt-3 font-display text-3xl font-bold leading-[1.03] tracking-[-0.045em] text-body sm:text-4xl"
              >
                {product.name}
              </h2>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-display text-2xl font-bold tracking-[-0.03em] text-body">
                  {product.price > 0
                    ? formatPrice(product.price, product.currency)
                    : 'Price on request'}
                </p>
                <span className="status">
                  <span className={`status-dot ${available ? '' : 'status-dot-red'}`} />
                  {availabilityLabel(product)}
                  {available ? (
                    <span className="muted-2">· {product.stock} units listed</span>
                  ) : null}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 muted">{product.description}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {product.features.map((feature) => (
                  <span key={feature} className="chip">
                    {feature}
                  </span>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-hairline bg-[var(--surface-2)] p-4">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                  <ShieldCheck className="h-4 w-4" />
                  Specifications
                </div>
                <dl className="mt-2">
                  <div className="data-pair">
                    <dt>Cooling capacity</dt>
                    <dd>{product.btu.toLocaleString('en-US')} BTU</dd>
                  </div>
                  <div className="data-pair">
                    <dt>System type</dt>
                    <dd>{product.type}</dd>
                  </div>
                  <div className="data-pair">
                    <dt>Classification</dt>
                    <dd>{inverter ? 'Inverter' : 'Non-inverter'}</dd>
                  </div>
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div className="data-pair" key={key}>
                      <dt>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <button type="button" onClick={() => setMode('quote')} className="btn btn-primary">
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="btn btn-outline"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to quote list
                </button>
                <a
                  href={buildWhatsAppLink(detailWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <WhatsApp className="h-4 w-4" />
                  WhatsApp
                </a>
                <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn-outline">
                  <Phone className="h-4 w-4" />
                  Call the team
                </a>
              </div>

              <div className="mt-4 flex items-start gap-2 text-[11px] leading-5 muted-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                <p>
                  Prices and stock are indicative and confirmed by our team. No payment is taken
                  online.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {mode === 'quote' ? (
          <div className="mx-auto w-full max-w-2xl p-5 sm:p-8">
            <button
              type="button"
              onClick={() => setMode('details')}
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] muted-2 transition-colors hover:text-brand"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back to product
            </button>

            <h2
              id="product-dialog-title"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.045em] text-body"
            >
              Request a quote.
            </h2>
            <p className="mt-2 text-sm leading-6 muted">
              Tell us where the unit will be installed. Our team will confirm availability and
              pricing.
            </p>

            <div className="mt-5 flex items-center gap-3 rounded-xl border border-hairline bg-[var(--surface-2)] p-3">
              <img
                src={product.image}
                alt=""
                className="h-14 w-14 object-contain"
                loading="lazy"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-body">{product.name}</p>
                <p className="text-[11px] muted-2">
                  {product.btu.toLocaleString('en-US')} BTU ·{' '}
                  {formatPrice(product.price, product.currency)}
                </p>
              </div>
            </div>

            <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="quote-name">
                    Full name *
                  </label>
                  <input
                    id="quote-name"
                    className="field"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    autoComplete="name"
                  />
                  {errors.name ? <p className="field-error">{errors.name}</p> : null}
                </div>
                <div>
                  <label className="field-label" htmlFor="quote-phone">
                    Phone number *
                  </label>
                  <input
                    id="quote-phone"
                    className="field"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+265 ..."
                  />
                  {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="quote-location">
                  Delivery or installation location *
                </label>
                <input
                  id="quote-location"
                  className="field"
                  value={form.location}
                  onChange={(event) => updateField('location', event.target.value)}
                  aria-invalid={Boolean(errors.location)}
                  placeholder="Area, street, city"
                />
                {errors.location ? <p className="field-error">{errors.location}</p> : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-[130px_1fr]">
                <div>
                  <label className="field-label" htmlFor="quote-quantity">
                    Quantity
                  </label>
                  <input
                    id="quote-quantity"
                    className="field"
                    type="number"
                    min="1"
                    max="99"
                    value={form.quantity}
                    onChange={(event) => updateField('quantity', event.target.value)}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="quote-notes">
                    Notes
                  </label>
                  <input
                    id="quote-notes"
                    className="field"
                    value={form.notes}
                    onChange={(event) => updateField('notes', event.target.value)}
                    placeholder="Room size, preferred timing, or questions"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-hairline bg-[var(--surface-2)] p-4 text-[11px] leading-5 muted">
                No payment is taken online. This request is saved on this device and can be sent to
                our team on WhatsApp for confirmation.
              </div>

              <button type="submit" className="btn btn-primary w-full">
                Prepare quote request
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        ) : null}

        {mode === 'success' ? (
          <div className="mx-auto w-full max-w-xl p-6 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(229,9,20,0.09)] text-brand">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h2
              id="product-dialog-title"
              className="mt-5 font-display text-3xl font-bold tracking-[-0.045em] text-body"
            >
              Quote request prepared.
            </h2>
            <p className="mt-3 text-sm leading-6 muted">
              Reference <span className="font-semibold text-body">{reference}</span>. The request has
              been saved on this device. Send it to Global Electronics on WhatsApp so the team can
              confirm price and availability.
            </p>

            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <WhatsApp className="h-4 w-4" />
                Send on WhatsApp
              </a>
              <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn-outline">
                <Phone className="h-4 w-4" />
                Call the team
              </a>
            </div>

            <button type="button" onClick={onClose} className="btn btn-ghost mt-3 w-full">
              Return to catalogue
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ProductDetailModal;
