export type ProjectCategory = 'all' | 'residential' | 'kitchen-wardrobe' | 'turnkey' | 'commercial';

export interface Project {
  id: string;
  slug: string;
  title: string;
  clientType: string;
  category: Exclude<ProjectCategory, 'all'>;
  location: string;
  carpetArea: string;
  duration: string;
  budgetBracket: string;
  completionDate: string;
  coverImage: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  materialsUsed: string[];
}

export type TierKey = 'essentials' | 'complete' | 'atelier';

export interface BOQLineItem {
  id: string;
  category: 'Joinery' | 'Hardware' | 'Civil & Stone' | 'MEP & Lighting' | 'Surfaces';
  item: string;
  specification: string;
  brand: string;
  unit: string;
  quantity: number;
  rates: Record<TierKey, number>;
}

export interface MaterialSpec {
  id: string;
  title: string;
  subtitle: string;
  brand: string;
  standard: string;
  whyItMatters: string;
}

export interface WarrantyRecord {
  serialNumber: string;
  projectName: string;
  clientName: string;
  handoverDate: string;
  warrantyExpiry: string;
  carpetAreaSqFt: number;
  location: string;
  status: 'Active' | 'Inspection Scheduled';
  materialsCovered: string[];
}

export interface ShortlistItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  route: string;
}

export type LeadKind = 'consultation' | 'estimate' | 'warranty-claim' | 'contact';

export interface LeadPayload {
  kind: LeadKind;
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType?: string;
  carpetAreaSqFt?: number;
  preferredDate?: string;
  estimatedRange?: string;
  shortlistedTitles?: string[];
  warrantySerial?: string;
  notes?: string;
}

export interface LeadReceipt {
  referenceId: string;
  createdAt: string;
  deliveredViaWebhook: boolean;
  whatsappUrl: string;
  payload: LeadPayload;
}
