
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'mccoy-24000',
    name: 'McCOY 24000 BTU Split AC',
    brand: 'McCOY',
    price: 2995000.00,
    currency: 'MWK',
    btu: 24000,
    energyRating: 5,
    type: 'Split',
    description: 'High-capacity McCOY split type air conditioner with both heating and cooling capabilities. Features advanced climate control and energy-efficient operation.',
    features: ['Heating & Cooling', 'Smart Inverter', 'Silent Operation', 'Turbo Mode'],
    specs: {
      'Voltage': '220-240V',
      'BTU': '24000',
      'Function': 'Heating & Cooling',
      'Warranty': '10 Year Compressor'
    },
    image: 'https://res.cloudinary.com/dnly0sxeq/image/upload/v1769415698/24000_BTU_SPLIT_Type_buqjr6.png',
    stock: 10
  },
  {
    id: 'mccoy-18000-dual',
    name: 'McCOY 18000 BTU Dual Zone',
    brand: 'McCOY',
    price: 3995000.00,
    currency: 'MWK',
    btu: 18000,
    energyRating: 5,
    type: 'Split',
    description: 'McCOY Dual Zone 9k/9k mini split system. Perfect for cooling two separate areas with a single outdoor unit. Includes heat pump technology.',
    features: ['Dual Zone (9k/9k)', 'Heat Pump', 'Mini Split Design', 'Dehumidification'],
    specs: {
      'Voltage': '220-240V',
      'Configuration': 'Dual Zone',
      'BTU': '18000 (9000x2)',
      'Warranty': '5 Year Full'
    },
    image: 'https://res.cloudinary.com/dnly0sxeq/image/upload/v1769415895/18000_BTU_SPLIT_Type_pn6wrh.png',
    stock: 15
  },
  {
    id: 'mccoy-12000-inverter',
    name: 'McCOY 12000 BTU Inverter',
    brand: 'McCOY',
    price: 2995000.00,
    currency: 'MWK',
    btu: 12000,
    energyRating: 4,
    type: 'Inverter',
    description: 'Efficient and sleek McCOY inverter unit. Ideal for standard bedrooms or office spaces in Malawi climate.',
    features: ['Energy Saver', 'Anti-Dust Filter', 'Auto Restart', '24h Timer'],
    specs: {
      'Voltage': '220V',
      'BTU': '12000',
      'Type': 'DC Inverter'
    },
    image: 'https://res.cloudinary.com/dnly0sxeq/image/upload/v1769416143/12000_BTU_SPLIT_Type_kgmvaj.png',
    stock: 25
  }
];

export const SERVICE_PRICING = {
  INSTALLATION: 150000,
  REPAIR_BASE: 50000,
  MAINTENANCE_VISIT: 75000,
  EMERGENCY_SURCHARGE: 35000
};

/**
 * Contact and location details already present in the existing project.
 * No additional contact details have been invented.
 */
export const BUSINESS = {
  name: 'Global Electronics Ltd',
  shortName: 'Global Electronics',
  phone: '+265 999 051 513',
  phoneAlt: '+265 888 999 777',
  phoneHref: '+265999051513',
  phoneAltHref: '+265888999777',
  whatsapp: '265999051513',
  address: 'Fatima Arcade, Haile Selassie Road, Blantyre, Malawi',
  addressShort: 'Fatima Arcade, Haile Selassie Road, Blantyre',
  hours: 'Mon–Sat, 8:00 AM – 6:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Fatima+Arcade+Haile+Selassie+Road+Blantyre+Malawi',
  dealer: 'Authorized McCOY dealer'
} as const;

export type ServiceIconKey =
  | 'installation'
  | 'repair'
  | 'maintenance'
  | 'cleaning'
  | 'inspection'
  | 'commercial';

export interface ServiceDefinition {
  id: ServiceIconKey;
  title: string;
  shortTitle: string;
  description: string;
  icon: ServiceIconKey;
  priceFrom?: number;
  priceNote?: string;
}

export const SERVICE_CATALOG: ServiceDefinition[] = [
  {
    id: 'installation',
    title: 'Air Conditioner Installation',
    shortTitle: 'Installation',
    description:
      'Professional setup and commissioning for split and inverter systems, including placement and capacity guidance.',
    icon: 'installation',
    priceFrom: SERVICE_PRICING.INSTALLATION
  },
  {
    id: 'repair',
    title: 'Air Conditioner Repair',
    shortTitle: 'Repair',
    description:
      'Diagnosis and repair for cooling faults, leaks, electrical issues, and unusual operating noises.',
    icon: 'repair',
    priceFrom: SERVICE_PRICING.REPAIR_BASE,
    priceNote: `Emergency surcharge MWK ${SERVICE_PRICING.EMERGENCY_SURCHARGE.toLocaleString('en-US')}`
  },
  {
    id: 'maintenance',
    title: 'Preventive Maintenance',
    shortTitle: 'Maintenance',
    description:
      'Scheduled checks that keep filters, coils, drainage, and system performance in good condition.',
    icon: 'maintenance',
    priceFrom: SERVICE_PRICING.MAINTENANCE_VISIT
  },
  {
    id: 'cleaning',
    title: 'Cleaning & Servicing',
    shortTitle: 'Cleaning',
    description:
      'Deep cleaning of filters, indoor units, and drainage to restore airflow and improve indoor air quality.',
    icon: 'cleaning'
  },
  {
    id: 'inspection',
    title: 'Troubleshooting & Inspection',
    shortTitle: 'Inspection',
    description:
      'A structured technical inspection to identify performance issues before they become breakdowns.',
    icon: 'inspection'
  },
  {
    id: 'commercial',
    title: 'Commercial Air Conditioning',
    shortTitle: 'Commercial',
    description:
      'Cooling assessments and service support for offices, retail spaces, and commercial premises.',
    icon: 'commercial'
  }
];

export const SERVICE_OPTIONS = SERVICE_CATALOG.map((service) => service.title);

export const isInverterProduct = (product: Product): boolean => {
  const searchable = `${product.type} ${product.name} ${product.features.join(' ')}`.toLowerCase();
  return searchable.includes('inverter');
};

export const availabilityLabel = (product: Product): string =>
  product.stock > 0 ? 'In stock' : 'Out of stock';

export const formatPrice = (value: number, currency = 'MWK'): string =>
  `${currency} ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)}`;

export const buildWhatsAppLink = (message: string, phone: string = BUSINESS.whatsapp): string =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
