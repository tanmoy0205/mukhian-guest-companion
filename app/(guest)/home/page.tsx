import type { Metadata } from 'next';
import { GuestEssentialsBento } from '@/components/home/GuestEssentialsBento';
import { HomeEditorialHero } from '@/components/home/HomeEditorialHero';
import { HomeGuidelinesAccordion } from '@/components/home/HomeGuidelinesAccordion';
import { LocationDirectionsCard } from '@/components/home/LocationDirectionsCard';
import { NearbyDestinationsCarousel } from '@/components/home/NearbyDestinationsCarousel';
import { PersonalHostSection } from '@/components/home/PersonalHostSection';
import { SocialAndReviewCompact } from '@/components/home/SocialAndReviewCompact';
import { NextDiningCard } from '@/components/kitchen/NextDiningCard';
import { PhotoGallery } from '@/components/property/PhotoGallery';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROPERTY_INFO } from '@/content/property';
import styles from './HomeDashboard.module.css';

export const metadata: Metadata = {
  title: `Home · ${PROPERTY_INFO.name}`,
  description:
    'Your personal stay companion at The Mukhian Homestay — live dining timings, kitchen menu, surroundings, property directions, gallery, house notes, and host contact.',
};

export default function HomePage() {
  return (
    <div className={styles.stack}>
      <HomeEditorialHero />

      <section aria-label="Today's dining service">
        <NextDiningCard />
      </section>

      <GuestEssentialsBento />

      <NearbyDestinationsCarousel />

      <LocationDirectionsCard />

      <section aria-labelledby="property-gallery-heading">
        <SectionHeading
          id="property-gallery-heading"
          title="Little moments at The Mukhian Homestay"
          subtitle="Authentic views around the homestay — tap any frame to enlarge."
        />
        <PhotoGallery />
      </section>

      <HomeGuidelinesAccordion />

      <PersonalHostSection />

      <SocialAndReviewCompact />
    </div>
  );
}
