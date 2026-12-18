'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { DESKTOP_NAV_ITEMS } from '@/content/navigation';
import { PROPERTY_INFO } from '@/content/property';
import styles from './DesktopNav.module.css';

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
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

        <nav aria-label="Primary navigation">
          <ul className={styles.navList}>
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a href={PROPERTY_INFO.phoneHref} className={styles.primaryAction}>
          <Phone size={16} strokeWidth={2} aria-hidden="true" />
          <span>Call host</span>
        </a>
      </div>
    </header>
  );
}
