'use client';

import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { GUEST_ENTRY_STORAGE_KEY } from '@/content/navigation';
import styles from '@/app/WelcomeScreen.module.css';

export function WelcomeActions() {
  const router = useRouter();

  const handleExplore = () => {
    try {
      window.localStorage.setItem(GUEST_ENTRY_STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures
    }
    router.push('/home');
  };

  return (
    <div className={styles.actions}>
      <button
        type="button"
        onClick={handleExplore}
        className={styles.primaryCta}
      >
        <span>Explore your stay</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
