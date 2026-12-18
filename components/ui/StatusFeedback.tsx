import type { ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import styles from './StatusFeedback.module.css';

export type StatusTone = 'neutral' | 'info' | 'active' | 'success' | 'warning' | 'error';

interface StatusFeedbackProps {
  title: string;
  detail?: string;
  tone?: StatusTone;
  icon?: ReactNode;
  live?: boolean;
}

export function StatusFeedback({
  title,
  detail,
  tone = 'neutral',
  icon,
  live = false,
}: StatusFeedbackProps) {
  const normalizedTone = tone === 'active' ? 'success' : tone;

  const toneBannerClass =
    normalizedTone === 'info'
      ? styles.toneInfo
      : normalizedTone === 'success'
        ? styles.toneSuccess
        : normalizedTone === 'warning'
          ? styles.toneWarning
          : normalizedTone === 'error'
            ? styles.toneError
            : '';

  const toneIconClass =
    normalizedTone === 'info'
      ? styles.iconInfo
      : normalizedTone === 'success'
        ? styles.iconSuccess
        : normalizedTone === 'warning'
          ? styles.iconWarning
          : normalizedTone === 'error'
            ? styles.iconError
            : '';

  const defaultIcon =
    normalizedTone === 'success' ? (
      <CheckCircle2 size={18} aria-hidden="true" />
    ) : normalizedTone === 'warning' ? (
      <AlertTriangle size={18} aria-hidden="true" />
    ) : normalizedTone === 'error' ? (
      <AlertCircle size={18} aria-hidden="true" />
    ) : (
      <Info size={18} aria-hidden="true" />
    );

  return (
    <div
      className={`${styles.banner} ${toneBannerClass}`}
      role={live ? 'status' : undefined}
      aria-live={live ? 'polite' : undefined}
    >
      <span className={`${styles.icon} ${toneIconClass}`} aria-hidden="true">
        {icon ?? defaultIcon}
      </span>
      <div className={styles.textGroup}>
        <p className={styles.title}>{title}</p>
        {detail ? <p className={styles.detail}>{detail}</p> : null}
      </div>
    </div>
  );
}
