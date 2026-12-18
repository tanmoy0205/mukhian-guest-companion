import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './ServiceShortcut.module.css';

interface ServiceShortcutProps {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export function ServiceShortcut({
  href,
  icon,
  title,
  description,
}: ServiceShortcutProps) {
  return (
    <Link href={href} className={styles.card}>
      <span className={styles.iconBadge} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.content}>
        <span className={styles.title}>{title}</span>
        <span className={styles.description}>{description}</span>
      </span>
    </Link>
  );
}
