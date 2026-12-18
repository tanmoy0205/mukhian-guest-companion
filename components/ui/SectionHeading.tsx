import type { ReactNode } from 'react';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  id?: string;
  action?: ReactNode;
}

export function SectionHeading({
  title,
  subtitle,
  id,
  action,
}: SectionHeadingProps) {
  return (
    <div className={styles.row}>
      <div className={styles.textGroup}>
        <h2 id={id} className={styles.heading}>
          {title}
        </h2>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
