import type { Metadata } from 'next';
import { ExploreShowcase } from '@/components/explore/ExploreShowcase';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { PROPERTY_INFO } from '@/content/property';
import styles from './ExplorePage.module.css';

export const metadata: Metadata = {
  title: `Explore · ${PROPERTY_INFO.name}`,
  description:
    'Surroundings, hillside outlooks, Google Maps directions, and local guidance from The Mukhian Family.',
};

export default function ExplorePage() {
  return (
    <div className={styles.page}>
      <ScreenHeader
        eyebrow="Beyond the homestay"
        title="Explore the hills."
        subtitle="Discover verified views around the homestay, follow the official map, and ask your hosts for local guidance."
      />
      <ExploreShowcase />
    </div>
  );
}
