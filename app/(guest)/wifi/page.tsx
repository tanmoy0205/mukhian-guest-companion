import type { Metadata } from 'next';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { WifiPanel } from '@/components/wifi/WifiPanel';
import { PROPERTY_INFO } from '@/content/property';
import styles from './WifiPage.module.css';

export const metadata: Metadata = {
  title: `Stay connected · ${PROPERTY_INFO.name}`,
  description:
    'In-stay Wi-Fi connectivity guide and host assistance for guests at The Mukhian Homestay.',
};

export default function WifiPage() {
  return (
    <div className={styles.page}>
      <ScreenHeader
        eyebrow="YOUR STAY ESSENTIALS"
        title="Stay connected."
        subtitle="A little connection to the world, while you unwind in the hills."
      />
      <WifiPanel />
    </div>
  );
}
