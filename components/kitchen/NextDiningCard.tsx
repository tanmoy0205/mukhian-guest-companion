'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ChevronRight, Clock } from 'lucide-react';
import { getMealStatus } from '@/lib/time';
import styles from './NextDiningCard.module.css';

function subscribeToMinute(callback: () => void) {
  const id = window.setInterval(callback, 30_000);
  return () => window.clearInterval(id);
}

function getMinuteBucketSnapshot() {
  return Math.floor(Date.now() / 60_000);
}

function getServerSnapshot() {
  return null;
}

export function NextDiningCard() {
  const minuteBucket = useSyncExternalStore(
    subscribeToMinute,
    getMinuteBucketSnapshot,
    getServerSnapshot,
  );

  if (minuteBucket === null) {
    return (
      <Link href="/kitchen" className={styles.cardLink}>
        <span className={styles.iconWrap} aria-hidden="true">
          <Clock size={20} />
        </span>
        <span className={styles.body}>
          <span className={styles.kicker}>Dining schedule</span>
          <span className={styles.headline}>Breakfast, Lunch &amp; Dinner</span>
          <span className={styles.detail}>
            View daily timings &amp; kitchen menu · Dining area
          </span>
        </span>
        <ChevronRight size={20} className={styles.chevron} aria-hidden="true" />
      </Link>
    );
  }

  const status = getMealStatus(new Date(minuteBucket * 60_000));
  const isOpen = status.isOpenNow;

  return (
    <Link href="/kitchen" className={styles.cardLink}>
      <span
        className={`${styles.iconWrap} ${isOpen ? styles.iconWrapOpen : ''}`}
        aria-hidden="true"
      >
        <Clock size={20} />
      </span>
      <span className={styles.body}>
        <span className={`${styles.kicker} ${isOpen ? styles.kickerOpen : ''}`}>
          {isOpen ? 'Dining service open now' : 'Next dining service'}
        </span>
        <span className={`${styles.headline} tabular-nums`}>
          {status.statusHeadline}
        </span>
        <span className={`${styles.detail} tabular-nums`}>
          {status.statusDetail}
        </span>
      </span>
      <ChevronRight size={20} className={styles.chevron} aria-hidden="true" />
    </Link>
  );
}
