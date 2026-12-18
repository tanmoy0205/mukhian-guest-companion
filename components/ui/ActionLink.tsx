import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './ActionLink.module.css';

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'inline';
  fullWidth?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

export function ActionLink({
  href,
  children,
  variant = 'primary',
  fullWidth = false,
  external = false,
  ariaLabel,
}: ActionLinkProps) {
  const variantClass =
    variant === 'inline'
      ? styles.inline
      : variant === 'secondary'
        ? `${styles.base} ${styles.secondary}`
        : `${styles.base} ${styles.primary}`;

  const className = `${variantClass} ${fullWidth ? styles.fullWidth : ''}`;

  if (external || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
