import type { Metadata } from 'next';
import { GuidelinesList } from '@/components/guide/GuidelinesList';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { PROPERTY_INFO } from '@/content/property';
import styles from './GuidePage.module.css';

export const metadata: Metadata = {
  title: `Guest Guide · ${PROPERTY_INFO.name}`,
  description:
    'House guide, quiet hours, check-out timing, dining guidelines, and property care at The Mukhian Homestay.',
};

export default function GuidePage() {
  return (
    <div className={styles.page}>
      <ScreenHeader
        eyebrow={PROPERTY_INFO.name}
        title="Guest Guide"
        subtitle="Everything to help keep your stay peaceful, clean, and comfortable."
      />
      <GuidelinesList />
    </div>
  );
}
