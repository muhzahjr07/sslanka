export type ProductCategory =
  | 'Laptops'
  | 'Networking'
  | 'Storage & Memory'
  | 'Monitors & Displays'
  | 'Peripherals'
  | 'Power & Accessories';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  retailPrice: number;
  imageUrl: string;
  description: string;
  specs: string[];
  variants?: string[];
  featured?: boolean;
  warranty?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlights: string[];
}

export interface AmcPlan {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  sla: string;
  features: string[];
}

export interface Executive {
  name: string;
  initials: string;
  role: string;
  experience: string;
  bio: string;
}

export interface Achievement {
  year: string;
  title: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedVariant?: string;
}
