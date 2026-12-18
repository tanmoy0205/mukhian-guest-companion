import type { Metadata } from 'next';
import { KitchenMenuSection } from '@/components/kitchen/KitchenMenuSection';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { PROPERTY_INFO } from '@/content/property';
import styles from './KitchenPage.module.css';

export const metadata: Metadata = {
  title: `Kitchen & Meals · ${PROPERTY_INFO.name}`,
  description:
    'Daily meal timings, dining room policy, and homestay kitchen menu with order cut-offs.',
};

export default function KitchenPage() {
  return (
    <div className={styles.page}>
      <ScreenHeader
        eyebrow={PROPERTY_INFO.name}
        title="Kitchen & Meals"
        subtitle="Verified meal timings and freshly prepared dishes from the homestay kitchen."
      />
      <KitchenMenuSection />
    </div>
  );
}
