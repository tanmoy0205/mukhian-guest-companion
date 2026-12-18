import type { NearbyHighlight } from '@/types/content';

export const NEARBY_HIGHLIGHTS: readonly NearbyHighlight[] = [
  {
    id: 'himalayan-outlook',
    title: 'Himalayan Ridge Outlook',
    description:
      'Sunlit views across forested slopes, a nearby hillside shrine, and distant snow-capped peaks.',
    contextNote: 'Visible from the homestay',
    photoId: 'mountain-window',
  },
  {
    id: 'dusk-village-ridges',
    title: 'Dusk Over the Valley',
    description:
      'Quiet twilight layers over neighbouring mountain ridges and glowing hillside settlements.',
    contextNote: 'Evening sky views',
    photoId: 'mountains-dusk',
  },
  {
    id: 'garden-approach',
    title: 'Garden Walk & Foliage',
    description:
      'Stone retaining walls and terraced greenery framing the peaceful outdoor approach.',
    contextNote: 'On-property grounds',
    photoId: 'exterior-garden',
  },
  {
    id: 'hill-clouds-veranda',
    title: 'Hillside Cloud Veranda',
    description:
      'Our curved upper balcony opening out to drifting mountain clouds and fresh morning air.',
    contextNote: 'Open to staying guests',
    photoId: 'exterior-clouds',
  },
] as const;

export const EXPLORE_HOST_NOTE =
  'Because local trail and weather conditions change with the season, ask The Mukhian Family directly for verified walk routes, sunrise points, and village recommendations.';
