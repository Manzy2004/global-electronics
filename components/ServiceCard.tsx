import React from 'react';
import { ServiceDefinition, formatPrice } from '../constants';
import { AirVent, ArrowRight, Building, Gauge, ShieldCheck, Sparkles, Wrench } from './Icons';

type ServiceTone = 'light' | 'dark' | 'red' | 'soft';

interface ServiceCardProps {
  service: ServiceDefinition;
  tone?: ServiceTone;
  featured?: boolean;
  index?: number;
  onRequest: (service: ServiceDefinition) => void;
  className?: string;
}

const iconMap = {
  installation: AirVent,
  repair: Wrench,
  maintenance: ShieldCheck,
  cleaning: Sparkles,
  inspection: Gauge,
  commercial: Building
};

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  tone = 'light',
  featured = false,
  index,
  onRequest,
  className = ''
}) => {
  const Icon = iconMap[service.icon];
  const isDark = tone === 'dark' || tone === 'red';
  const toneClass =
    tone === 'dark'
      ? 'bento-dark'
      : tone === 'red'
        ? 'bento-red'
        : tone === 'soft'
          ? 'bento-soft'
          : '';

  const titleClass = isDark ? 'text-white' : 'text-body';
  const bodyClass = isDark ? 'text-white/60' : 'muted';
  const dividerClass = isDark ? 'border-white/12' : 'border-hairline';
  const iconClass =
    tone === 'red'
      ? 'bg-white/14 text-white'
      : isDark
        ? 'bg-white/[0.06] text-white'
        : 'bg-[rgba(229,9,20,0.08)] text-brand';
  const actionClass = isDark ? 'btn btn-on-dark btn-sm' : 'btn btn-outline btn-sm';

  return (
    <article
      className={`bento bento-interactive flex h-full flex-col p-5 sm:p-6 ${toneClass} ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${iconClass}`}>
          <Icon className="h-5 w-5" />
        </div>
        {typeof index === 'number' ? (
          <span
            className={`text-[10px] font-bold tracking-[0.18em] ${
              isDark ? 'text-white/35' : 'muted-2'
            }`}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        ) : null}
      </div>

      <h3
        className={`mt-5 font-display font-bold leading-tight tracking-[-0.035em] ${titleClass} ${
          featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-[1.35rem]'
        }`}
      >
        {service.title}
      </h3>
      <p className={`mt-3 text-[13px] leading-6 ${bodyClass}`}>{service.description}</p>

      {service.priceNote ? (
        <p className={`mt-3 text-[10px] font-semibold uppercase tracking-[0.1em] ${bodyClass}`}>
          {service.priceNote}
        </p>
      ) : null}

      <div className={`mt-auto flex flex-wrap items-end justify-between gap-3 border-t ${dividerClass} pt-5`}>
        <div>
          <p className={`text-[9px] font-bold uppercase tracking-[0.18em] ${bodyClass}`}>
            {service.priceFrom ? 'Indicative rate' : 'Pricing'}
          </p>
          <p className={`mt-0.5 text-[13px] font-semibold ${titleClass}`}>
            {service.priceFrom ? `From ${formatPrice(service.priceFrom)}` : 'Quotation after assessment'}
          </p>
        </div>
        <button type="button" onClick={() => onRequest(service)} className={actionClass}>
          Request
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
};

export default ServiceCard;
