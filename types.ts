
export enum ServiceType {
  INSTALLATION = 'INSTALLATION',
  REPAIR = 'REPAIR',
  MAINTENANCE = 'MAINTENANCE',
  EMERGENCY = 'EMERGENCY'
}

export type Season = 'Summer' | 'Winter' | 'Spring' | 'Autumn' | 'Standard';

export interface PricingRule {
  id: string;
  productId: string;
  location: string;
  season: Season;
  price: number;
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  btu: number;
  energyRating: number;
  type: 'Split' | 'Portable' | 'Central' | 'Inverter';
  description: string;
  features: string[];
  specs: Record<string, string>;
  image: string;
  stock: number;
  pricingRules?: PricingRule[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface RequestReport {
  id: number;
  type: 'SERVICE' | 'SALE';
  category: string;
  customerName: string;
  phone: string;
  details: string;
  timestamp: Date;
  isEmergency: boolean;
  email?: string;
  location?: string;
  productModel?: string;
  preferredDate?: string;
  imageName?: string;
  reference?: string;
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: Date;
}

export interface UserContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
}
