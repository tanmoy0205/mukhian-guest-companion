'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Compass,
  Home,
  LifeBuoy,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { GUEST_NAV_ITEMS, type NavIconKey } from '@/content/navigation';
import styles from './BottomNav.module.css';

function renderNavIcon(icon: NavIconKey, isActive: boolean) {
  const strokeWidth = isActive ? 2.25 : 1.75;
  const props = { size: 20, strokeWidth, 'aria-hidden': true as const };

  switch (icon) {
    case 'home':
      return <Home {...props} />;
    case 'kitchen':
      return <UtensilsCrossed {...props} />;
    case 'explore':
      return <Compass {...props} />;
    case 'wifi':
      return <Wifi {...props} />;
    case 'guide':
      return <BookOpen {...props} />;
    case 'help':
      return <LifeBuoy {...props} />;
  }
}

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Guest companion navigation">
      <ul className={styles.list}>
        {GUEST_NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.id} className={styles.item}>
              <Link
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
              >
                <span className={styles.iconPill} aria-hidden="true">
                  {renderNavIcon(item.id, isActive)}
                </span>
                <span className={styles.label}>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
