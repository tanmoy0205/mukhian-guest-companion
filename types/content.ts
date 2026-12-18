export type PropertyPhotoId =
  | 'exterior-clouds'
  | 'exterior-day'
  | 'exterior-garden'
  | 'exterior-night'
  | 'lounge-wide'
  | 'lounge-portrait'
  | 'mountain-window'
  | 'mountains-dusk';

export type ScreenUsage =
  | 'welcome'
  | 'home-hero'
  | 'home-spaces'
  | 'kitchen'
  | 'wifi'
  | 'guide'
  | 'help';

export interface PropertyPhoto {
  id: PropertyPhotoId;
  src: string;
  width: number;
  height: number;
  alt: string;
  focalPosition: string;
  intendedUsage: readonly ScreenUsage[];
}

export interface WifiConfiguration {
  ssid: string;
  securityType: 'WPA';
  passwordConfigured: boolean;
  password: string | null;
  qrImageSrc: string | null;
  qrImageAlt: string;
  instructions: string;
}

export interface ExternalDestinationLinks {
  googleMapsUrl: string | null;
  googleReviewUrl: string | null;
  instagramUrl: string | null;
  instagramHandle: string | null;
  facebookUrl: string | null;
  whatsappUrl: string | null;
}

export interface PropertyBrandLogo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface PropertyInfo {
  name: string;
  managedBy: string;
  phoneDisplay: string;
  phoneHref: string;
  timezone: 'Asia/Kolkata';
  checkOutTime: string;
  quietHours: string;
  diningAreaSummary: string;
  logo: PropertyBrandLogo;
  wifi: WifiConfiguration;
  externalLinks: ExternalDestinationLinks;
}

export type MealWindowId = 'breakfast' | 'lunch' | 'dinner';

export interface MealWindow {
  id: MealWindowId;
  label: string;
  timeRangeDisplay: string;
  startMinutes: number;
  endMinutes: number;
  locationNote: string;
}

export type DietaryCategory = 'veg' | 'non-veg' | 'customisable';

export type MenuCategoryId = 'chicken' | 'snacks' | 'momos' | 'noodles';

export type PriceStatus = 'confirmed' | 'unconfirmed';

export interface MenuAddOn {
  id: string;
  label: string;
  priceInr: number;
  dietary: DietaryCategory;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  dietary: DietaryCategory;
  priceDisplay: string;
  priceInr: number | null;
  priceStatus: PriceStatus;
  portion: string | null;
  orderTimeText: string | null;
  deliveryTimeText: string | null;
  prepDurationMinutes: number | null;
  addOns?: readonly MenuAddOn[];
  variants?: readonly string[];
  notes?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  subtitle: string;
}

export type GuidelineCategory =
  | 'food-timings'
  | 'quiet-hours'
  | 'food'
  | 'smoking'
  | 'cleanliness'
  | 'towels-linen'
  | 'electricity'
  | 'care-of-property'
  | 'privacy'
  | 'assistance'
  | 'check-out';

export interface GuestGuideline {
  id: GuidelineCategory;
  title: string;
  summary: string;
  detail: string;
}

export interface QuickHouseRule {
  id: string;
  label: string;
  value: string;
}

export interface NearbyHighlight {
  id: string;
  title: string;
  description: string;
  contextNote: string;
  photoId: PropertyPhotoId;
}
