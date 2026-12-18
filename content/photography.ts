import type { PropertyPhoto, PropertyPhotoId } from '@/types/content';

export const PROPERTY_PHOTOS: readonly PropertyPhoto[] = [
  {
    id: 'exterior-clouds',
    src: '/images/property/exterior-clouds.webp',
    width: 720,
    height: 1280,
    alt: 'Low-angle view of The Mukhian Homestay curved two-story facade and balcony beneath scattered clouds in a blue sky',
    focalPosition: '50% 60%',
    intendedUsage: ['welcome', 'home-hero'],
  },
  {
    id: 'exterior-day',
    src: '/images/property/exterior-day.webp',
    width: 960,
    height: 1280,
    alt: 'Daytime exterior of The Mukhian Homestay showing the curved balcony, timber-framed windows, and garden shrubs',
    focalPosition: '50% 55%',
    intendedUsage: ['home-hero', 'help'],
  },
  {
    id: 'exterior-garden',
    src: '/images/property/exterior-garden.webp',
    width: 720,
    height: 1280,
    alt: 'The Mukhian Homestay exterior framed by overhanging green leaves and landscaped stone retaining wall',
    focalPosition: '50% 58%',
    intendedUsage: ['home-spaces', 'guide'],
  },
  {
    id: 'exterior-night',
    src: '/images/property/exterior-night.webp',
    width: 960,
    height: 1280,
    alt: 'Evening exterior of The Mukhian Homestay balcony warmly illuminated beneath moonlit clouds',
    focalPosition: '50% 62%',
    intendedUsage: ['welcome', 'help'],
  },
  {
    id: 'lounge-wide',
    src: '/images/property/lounge-wide.webp',
    width: 1280,
    height: 960,
    alt: 'Wide interior view of the shared guest lounge with wooden floors, cushioned seating, curtained windows, and acoustic guitars',
    focalPosition: '50% 55%',
    intendedUsage: ['home-spaces', 'kitchen', 'wifi'],
  },
  {
    id: 'lounge-portrait',
    src: '/images/property/lounge-portrait.webp',
    width: 960,
    height: 1280,
    alt: 'Portrait view of the indoor guest lounge featuring cane seating, acoustic guitar, and sunlit windows',
    focalPosition: '50% 55%',
    intendedUsage: ['home-spaces', 'guide'],
  },
  {
    id: 'mountain-window',
    src: '/images/property/mountain-window.webp',
    width: 960,
    height: 1280,
    alt: 'View through a dark timber homestay window framing sunlit trees, a nearby hillside shrine, and distant snow-capped Himalayan peaks',
    focalPosition: '50% 48%',
    intendedUsage: ['home-hero', 'welcome'],
  },
  {
    id: 'mountains-dusk',
    src: '/images/property/mountains-dusk.webp',
    width: 720,
    height: 1280,
    alt: 'Twilight view across dark mountain ridges with hillside village lights twinkling under blue dusk clouds',
    focalPosition: '50% 52%',
    intendedUsage: ['welcome', 'help'],
  },
] as const;

export function getPropertyPhoto(id: PropertyPhotoId): PropertyPhoto {
  const found = PROPERTY_PHOTOS.find((photo) => photo.id === id);
  if (!found) {
    return PROPERTY_PHOTOS[0];
  }
  return found;
}
