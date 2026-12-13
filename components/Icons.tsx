import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

const strokeProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false'
} as const;

export const ArrowRight = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ChevronRight = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export const ChevronDown = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronLeft = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="m15 19-7-7 7-7" />
  </svg>
);

export const Search = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
);

export const Sliders = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="8" cy="17" r="2" />
  </svg>
);

export const X = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const Menu = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Sun = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const Moon = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
  </svg>
);

export const ShoppingBag = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M6 8h12l1 12H5L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const Snowflake = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5M8.5 4.5 12 7l3.5-2.5M8.5 19.5 12 17l3.5 2.5" />
  </svg>
);

export const Wrench = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L3.8 17.2a2.2 2.2 0 0 0 3.1 3.1l5.7-5.7a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.1-.6-.6-2.1 2.2-3Z" />
  </svg>
);

export const ShieldCheck = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M12 3 5 6v5c0 4.4 2.9 7.6 7 10 4.1-2.4 7-5.6 7-10V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const Sparkles = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="m12 3 1.3 4.2L17.5 8.5l-4.2 1.3L12 14l-1.3-4.2-4.2-1.3 4.2-1.3L12 3ZM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15ZM5 14l.6 1.9L7.5 16.5l-1.9.6L5 19l-.6-1.9-1.9-.6 1.9-.6L5 14Z" />
  </svg>
);

export const Gauge = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M4.2 18a9 9 0 1 1 15.6 0" />
    <path d="m12 13 4-4M8 18h8" />
    <circle cx="12" cy="13" r="1.4" />
  </svg>
);

export const Building = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M15 9h3a2 2 0 0 1 2 2v10M2 21h20" />
    <path d="M8 7h3M8 11h3M8 15h3M8 19h3" />
  </svg>
);

export const Fan = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="2" />
    <path d="M12 10c0-3.5.7-7.5 3.2-7.5 2 0 2.8 1.8 2.8 3.5 0 3-2.8 4-6 4ZM12 14c0 3.5-.7 7.5-3.2 7.5-2 0-2.8-1.8-2.8-3.5 0-3 2.8-4 6-4ZM10 12c-3.5 0-7.5-.7-7.5-3.2 0-2 1.8-2.8 3.5-2.8 3 0 4 2.8 4 6ZM14 12c3.5 0 7.5.7 7.5 3.2 0 2-1.8 2.8-3.5 2.8-3 0-4-2.8-4-6Z" />
  </svg>
);

export const AirVent = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <rect x="3" y="5" width="18" height="11" rx="2" />
    <path d="M6.5 12.5h11M8 20c0-1.1.9-2 2-2s2 .9 2 2M14 20c0-1.1.9-2 2-2s2 .9 2 2" />
  </svg>
);

export const Thermometer = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0Z" />
    <path d="M12 9v8" />
  </svg>
);

export const Phone = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M8.4 3.5 6.1 4.6a2 2 0 0 0-1.1 2c.3 5.8 5.6 12 12.4 12.4a2 2 0 0 0 2-1.1l1.1-2.3-4.3-2-1.5 1.6a13.7 13.7 0 0 1-4.8-4.8l1.6-1.5-2-4.4Z" />
  </svg>
);

export const MapPin = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const Clock = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.2 2" />
  </svg>
);

export const Calendar = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M7 3v4M17 3v4M3 10h18" />
  </svg>
);

export const Check = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

export const CheckCircle = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12 2.6 2.6L16 9" />
  </svg>
);

export const AlertCircle = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v6M12 17h.01" />
  </svg>
);

export const Info = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v6M12 7h.01" />
  </svg>
);

export const Upload = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
  </svg>
);

export const ImageIcon = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="m21 16-5-5-7 7" />
  </svg>
);

export const Globe = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);

export const Layers = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
  </svg>
);

export const ExternalLink = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M14 4h6v6M20 4l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
  </svg>
);

export const WhatsApp = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);
