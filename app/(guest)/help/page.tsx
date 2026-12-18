import type { Metadata } from 'next';
import { AssistancePanel } from '@/components/help/AssistancePanel';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { PROPERTY_INFO } from '@/content/property';
import styles from './HelpPage.module.css';

export const metadata: Metadata = {
  title: `Host Assistance · ${PROPERTY_INFO.name}`,
  description:
    'Contact The Mukhian Family directly and view verified guest links.',
};

export default function HelpPage() {
  return (
    <div className={styles.page}>
      <ScreenHeader
        eyebrow={PROPERTY_INFO.name}
        title="Host Assistance"
        subtitle="Reach the host family anytime if you need anything during your stay."
      />
      <AssistancePanel />
    </div>
  );
}
