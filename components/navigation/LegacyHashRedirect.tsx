'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  GUEST_ENTRY_STORAGE_KEY,
  LEGACY_HASH_ROUTES,
} from '@/content/navigation';

export function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const rawHash = window.location.hash.trim().toLowerCase();
    if (rawHash) {
      const destination = LEGACY_HASH_ROUTES[rawHash];
      if (destination) {
        router.replace(destination);
        return;
      }
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('welcome') === '1') {
      return;
    }

    try {
      if (window.localStorage.getItem(GUEST_ENTRY_STORAGE_KEY) === '1') {
        router.replace('/home');
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, [router]);

  return null;
}
