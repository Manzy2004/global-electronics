import React, { useEffect, useState } from 'react';
import { RequestReport } from '../types';
import {
  BUSINESS,
  SERVICE_OPTIONS,
  SERVICE_PRICING,
  buildWhatsAppLink,
  formatPrice
} from '../constants';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle,
  ImageIcon,
  Phone,
  Upload,
  WhatsApp,
  X
} from './Icons';

interface BookingFormProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  onAddRequest: (request: Omit<RequestReport, 'id' | 'timestamp'>) => void;
}

interface BookingFields {
  name: string;
  phone: string;
  email: string;
  location: string;
  model: string;
  description: string;
  date: string;
  urgent: boolean;
}

type BookingErrorKey = keyof BookingFields | 'service';

const initialFields: BookingFields = {
  name: '',
  phone: '',
  email: '',
  location: '',
  model: '',
  description: '',
  date: '',
  urgent: false
};

const today = new Date().toISOString().split('T')[0];

const BookingForm: React.FC<BookingFormProps> = ({
  selectedService,
  onServiceChange,
  onAddRequest
}) => {
  const [fields, setFields] = useState<BookingFields>(initialFields);
  const [errors, setErrors] = useState<Partial<Record<BookingErrorKey, string>>>({});
  const [imageName, setImageName] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imageError, setImageError] = useState('');
  const [success, setSuccess] = useState(false);
  const [reference, setReference] = useState('');
  const [whatsappLink, setWhatsappLink] = useState('');

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const updateField = <K extends keyof BookingFields>(field: K, value: BookingFields[K]) => {
    setFields((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setImageError('');

    if (!file) {
      setImageName('');
      setImagePreview('');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setImageError('Please select an image file.');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setImageError('Please select an image smaller than 8 MB.');
      return;
    }

    setImageName(file.name);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setImageName('');
    setImagePreview('');
    setImageError('');
    const input = document.getElementById('booking-image') as HTMLInputElement | null;
    if (input) input.value = '';
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const nextErrors: Partial<Record<BookingErrorKey, string>> = {};
    if (!fields.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!fields.phone.trim() || fields.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!selectedService) nextErrors.service = 'Please select the service you need.';
    if (!fields.location.trim()) nextErrors.location = 'Please enter the service location.';
    if (!fields.description.trim()) nextErrors.description = 'Please describe the issue or work required.';
    if (!fields.date) {
      nextErrors.date = 'Please choose a preferred date.';
    } else if (fields.date < today) {
      nextErrors.date = 'Please choose today or a future date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const fieldOrder: BookingErrorKey[] = [
        'name',
        'phone',
        'email',
        'service',
        'location',
        'date',
        'description'
      ];
      const firstField = fieldOrder.find((field) => nextErrors[field]);
      if (firstField) document.getElementById(`booking-${firstField}`)?.focus();
      return;
    }

    const nextReference = `GE-S${Date.now().toString().slice(-6)}`;
    const details = [
      `Service: ${selectedService}`,
      `Location: ${fields.location.trim()}`,
      `Air conditioner: ${fields.model.trim() || 'Not specified'}`,
      `Preferred date: ${fields.date}`,
      `Problem / work required: ${fields.description.trim()}`,
      `Urgent: ${fields.urgent ? 'Yes' : 'No'}`,
      `Image attached by customer: ${imageName || 'No'}`
    ].join('\n');

    onAddRequest({
      type: 'SERVICE',
      category: selectedService,
      customerName: fields.name.trim(),
      phone: fields.phone.trim(),
      details,
      isEmergency: fields.urgent,
      email: fields.email.trim() || undefined,
      location: fields.location.trim(),
      productModel: fields.model.trim() || undefined,
      preferredDate: fields.date,
      imageName: imageName || undefined,
      reference: nextReference
    });

    const message = [
      '*SERVICE REQUEST - GLOBAL ELECTRONICS*',
      `Reference: ${nextReference}`,
      '',
      `Service: ${selectedService}`,
      `Customer: ${fields.name.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      fields.email.trim() ? `Email: ${fields.email.trim()}` : '',
      `Location: ${fields.location.trim()}`,
      `Air conditioner: ${fields.model.trim() || 'Not specified'}`,
      `Preferred date: ${fields.date}`,
      `Urgent: ${fields.urgent ? 'Yes' : 'No'}`,
      `Details: ${fields.description.trim()}`,
      imageName ? `Image selected on device: ${imageName} (attach separately)` : '',
      '',
      'Please confirm the service request and appointment.'
    ]
      .filter(Boolean)
      .join('\n');

    setReference(nextReference);
    setWhatsappLink(buildWhatsAppLink(message));
    setSuccess(true);
  };

  const resetForm = () => {
    setFields(initialFields);
    setErrors({});
    setSuccess(false);
    setReference('');
    setWhatsappLink('');
    clearImage();
  };

  if (success) {
    return (
      <div className="bento p-6 sm:p-8" aria-live="polite">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(229,9,20,0.09)] text-brand">
          <CheckCircle className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.04em] text-body">
          Service request prepared.
        </h3>
        <p className="mt-3 text-sm leading-6 muted">
          Reference <span className="font-semibold text-body">{reference}</span>. Your request has
          been saved on this device for this demonstration. Send it to the Global Electronics team on
          WhatsApp to confirm the details and appointment.
        </p>

        <div className="mt-4 rounded-xl border border-hairline bg-[var(--surface-2)] p-4 text-[12px] leading-6 muted">
          <p>
            <span className="font-semibold text-body">Service:</span> {selectedService}
          </p>
          <p>
            <span className="font-semibold text-body">Preferred date:</span> {fields.date}
          </p>
          <p>
            <span className="font-semibold text-body">Location:</span> {fields.location}
          </p>
          <p className="mt-1 text-[11px] muted-2">
            No appointment is confirmed until the team replies. No payment is taken online.
          </p>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <WhatsApp className="h-4 w-4" />
            Send on WhatsApp
          </a>
          <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn-outline">
            <Phone className="h-4 w-4" />
            Call the team
          </a>
        </div>

        <button type="button" onClick={resetForm} className="btn btn-ghost mt-2 w-full">
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="bento p-5 sm:p-7 lg:p-8">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[rgba(229,9,20,0.08)] text-brand">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <p className="eyebrow">Service booking</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.04em] text-body sm:text-3xl">
            Book a technician.
          </h2>
          <p className="mt-2 text-sm leading-6 muted">
            Share the service you need and the team will contact you to confirm availability.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="booking-name">
              Customer name *
            </label>
            <input
              id="booking-name"
              className="field"
              value={fields.name}
              onChange={(event) => updateField('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              autoComplete="name"
              placeholder="Full name"
            />
            {errors.name ? <p className="field-error">{errors.name}</p> : null}
          </div>

          <div>
            <label className="field-label" htmlFor="booking-phone">
              Phone number *
            </label>
            <input
              id="booking-phone"
              className="field"
              value={fields.phone}
              onChange={(event) => updateField('phone', event.target.value)}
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
            <label className="field-label" htmlFor="booking-email">
              Email <span className="normal-case tracking-normal muted-2">(optional)</span>
            </label>
            <input
              id="booking-email"
              className="field"
              type="email"
              value={fields.email}
              onChange={(event) => updateField('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              placeholder="you@example.com"
            />
            {errors.email ? <p className="field-error">{errors.email}</p> : null}
          </div>

          <div>
            <label className="field-label" htmlFor="booking-service">
              Requested service *
            </label>
            <select
              id="booking-service"
              className="field"
              value={selectedService}
              onChange={(event) => {
                onServiceChange(event.target.value);
                setErrors((previous) => ({ ...previous, service: undefined }));
              }}
              aria-invalid={Boolean(errors.service)}
            >
              <option value="">Select a service</option>
              {SERVICE_OPTIONS.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            {errors.service ? <p className="field-error">{errors.service}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="booking-location">
              Service location *
            </label>
            <input
              id="booking-location"
              className="field"
              value={fields.location}
              onChange={(event) => updateField('location', event.target.value)}
              aria-invalid={Boolean(errors.location)}
              placeholder="Area, street, city"
            />
            {errors.location ? <p className="field-error">{errors.location}</p> : null}
          </div>

          <div>
            <label className="field-label" htmlFor="booking-model">
              AC brand or model <span className="normal-case tracking-normal muted-2">(if known)</span>
            </label>
            <input
              id="booking-model"
              className="field"
              value={fields.model}
              onChange={(event) => updateField('model', event.target.value)}
              placeholder="e.g. McCOY 12000 BTU"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="booking-date">
              Preferred appointment date *
            </label>
            <input
              id="booking-date"
              className="field"
              type="date"
              min={today}
              value={fields.date}
              onChange={(event) => updateField('date', event.target.value)}
              aria-invalid={Boolean(errors.date)}
            />
            {errors.date ? <p className="field-error">{errors.date}</p> : null}
          </div>

          <div className="flex items-end">
            <label className="flex min-h-[47px] w-full cursor-pointer items-center gap-3 rounded-[0.65rem] border border-hairline px-3.5 py-3 text-[12px] font-medium text-body">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--brand)]"
                checked={fields.urgent}
                onChange={(event) => updateField('urgent', event.target.checked)}
              />
              This is an urgent breakdown
            </label>
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="booking-description">
            Problem or work required *
          </label>
          <textarea
            id="booking-description"
            className="field"
            value={fields.description}
            onChange={(event) => updateField('description', event.target.value)}
            aria-invalid={Boolean(errors.description)}
            placeholder="Describe the fault, installation requirements, or the rooms that need servicing."
          />
          {errors.description ? <p className="field-error">{errors.description}</p> : null}
        </div>

        <div>
          <span className="field-label">Reference image (optional)</span>
          <div className="flex flex-wrap items-center gap-3">
            <input
              id="booking-image"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handleImageChange}
            />
            <label htmlFor="booking-image" className="btn btn-outline btn-sm cursor-pointer">
              <Upload className="h-4 w-4" />
              Choose image
            </label>
            {imageName ? (
              <div className="flex items-center gap-2">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Selected reference"
                    className="h-10 w-10 rounded-md border border-hairline object-cover"
                  />
                ) : (
                  <ImageIcon className="h-5 w-5 muted-2" />
                )}
                <span className="max-w-[180px] truncate text-[11px] muted">{imageName}</span>
                <button
                  type="button"
                  onClick={clearImage}
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Remove selected image"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <span className="text-[11px] muted-2">JPG or PNG, up to 8 MB</span>
            )}
          </div>
          {imageError ? (
            <p className="field-error flex items-center gap-1.5">
              <AlertCircle className="h-3.5 w-3.5" />
              {imageError}
            </p>
          ) : (
            <p className="field-hint">
              The image stays on this device. Attach it in WhatsApp when you send the request.
            </p>
          )}
        </div>

        <div className="rounded-xl border border-hairline bg-[var(--surface-2)] p-4 text-[11px] leading-5 muted">
          No payment is taken online. This form saves your request on this device and lets you send
          it to the team on WhatsApp for confirmation. Installation starts from{' '}
          {formatPrice(SERVICE_PRICING.INSTALLATION)}; final pricing depends on the scope of work.
        </div>

        <button type="submit" className="btn btn-primary w-full btn-lg">
          Prepare service request
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
