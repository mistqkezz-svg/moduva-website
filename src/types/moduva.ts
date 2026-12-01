export type Language = 'en' | 'hu';

export type Theme = 'light' | 'dark';

export type PageView = 'home' | 'detail' | 'about';

export type ModelId = 'compact' | 'living' | 'premium';

export type CustomerType = 'b2c' | 'b2b';

export type DeliveryCountry = 'Hungary' | 'Austria' | 'Czech Republic' | 'Germany';

export type CardViewMode = 'exterior' | 'plan';

export type DetailViewMode = 'photos' | 'exterior' | 'plan';

export interface GalleryPhoto {
  key: string;
  labelKey: 'roomKitchen' | 'roomBath';
  src: string;
}

export interface ModuvaModel {
  id: ModelId;
  name: string;
  shortName: string;
  area: string;
  dimensions: string;
  energyClass: string;
  price: number;
  beds: string;
  exteriorSrc: string;
  gallery: [GalleryPhoto, GalleryPhoto];
  priceLabel: Record<Language, string>;
  heroSubKey: 'heroPreviewCompactSub' | 'heroPreviewLivingSub' | 'heroPreviewPremiumSub';
  timelineKey: 'timelineCompact' | 'timelineLiving' | 'timelinePremium';
  featured: boolean;
  short: Record<Language, string>;
  fullDesc: Record<Language, string>;
  target: Record<Language, string>;
  specs: Record<Language, string[]>;
  features: Record<Language, string[]>;
}

export interface AddonOption {
  id: string;
  price: number;
  labelKey: 'addonSolar' | 'addonSmart' | 'addonGlass' | 'addonInstall';
}

export interface ConfiguratorState {
  model: ModelId;
  type: CustomerType;
  country: DeliveryCountry;
  selectedAddons: string[];
}

export interface QuotePrefill {
  modelName: string;
  customerType: CustomerType;
  country: DeliveryCountry;
  notes: string;
}
