import type { ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'subtle-blue' | 'muted';
  padding?: 'sm' | 'md' | 'lg' | 'none';
  rounded?: 'md' | 'lg';
  className?: string;
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  rounded = 'lg',
  className = '',
}: CardProps) {
  const classes = [
    styles.card,
    rounded === 'md' ? styles.roundedSm : '',
    variant === 'subtle-blue' ? styles.subtleBlue : '',
    variant === 'muted' ? styles.muted : '',
    padding === 'sm' ? styles.padSm : '',
    padding === 'md' ? styles.padMd : '',
    padding === 'lg' ? styles.padLg : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
