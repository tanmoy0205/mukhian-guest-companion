import Image from 'next/image';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { PROPERTY_INFO } from '@/content/property';
import styles from './MobileHeader.module.css';

export function MobileHeader() {
  return (
    <header className={styles.header}>
      <Link
        href="/?welcome=1"
        className={styles.brand}
        aria-label={`${PROPERTY_INFO.name} welcome screen`}
      >
        <Image
          src={PROPERTY_INFO.logo.src}
          alt={PROPERTY_INFO.logo.alt}
          width={PROPERTY_INFO.logo.width}
          height={PROPERTY_INFO.logo.height}
          className={styles.logo}
          priority
        />
      </Link>

      <a
        href={PROPERTY_INFO.phoneHref}
        className={styles.callAction}
        aria-label={`Call host at ${PROPERTY_INFO.phoneDisplay}`}
      >
        <Phone size={16} aria-hidden="true" />
        <span>Call host</span>
      </a>
    </header>
  );
}
