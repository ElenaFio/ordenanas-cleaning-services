export type Language = 'en' | 'es';

export type PageRoute = 'home' | 'about' | 'services' | 'contact' | 'thank-you';

export type InfoModalTopic =
  | 'brochure'
  | 'tech-partners'
  | 'anago'
  | 'certifications'
  | 'sustainability'
  | 'privacy'
  | 'license'
  | null;

export type ServiceDivision =
  | 'commercial'
  | 'specialized'
  | 'residential'
  | 'automotive'
  | 'maintenance';

export interface ServiceItem {
  id: string;
  title: string;
  homeDescription?: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  iconName:
    | 'Building2'
    | 'GraduationCap'
    | 'Dumbbell'
    | 'Utensils'
    | 'Warehouse'
    | 'Hospital'
    | 'Building'
    | 'Landmark'
    | 'HardHat'
    | 'Car'
    | 'CarFront'
    | 'Home'
    | 'Grid2x2'
    | 'Grid3x3'
    | 'Droplets'
    | 'Sparkles'
    | 'ShieldPlus'
    | 'SlidersHorizontal'
    | 'Wrench';
  category: 'standard' | 'specialized';
  division?: ServiceDivision;
  featuredOnHome?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  image: string;
  imageAlt: string;
}

export interface ServiceAreaCity {
  id: string;
  name: string;
  region: string;
  hubAddress: string;
  responseTime: string;
  coverageNote: string;
  image: string;
  imageAlt: string;
  x: number;
  y: number;
  labelOffset?: { dx: number; dy: number };
}

export interface ContactSubmission {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

