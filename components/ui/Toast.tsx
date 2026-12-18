'use client';

import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import styles from './Toast.module.css';

interface ToastProps {
  message: string | null;
  tone?: 'success' | 'error';
  onDismiss: () => void;
  durationMs?: number;
}

export function Toast({
  message,
  tone = 'success',
  onDismiss,
  durationMs = 2600,
}: ToastProps) {
  useEffect(() => {
    if (!message) {
      return;
    }
    const timer = window.setTimeout(onDismiss, durationMs);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss, durationMs]);

  if (!message) {
    return null;
  }

  return (
    <div className={styles.toastWrap} role="status" aria-live="polite">
      <div className={styles.toast}>
        {tone === 'error' ? (
          <AlertCircle size={18} className={styles.iconError} aria-hidden="true" />
        ) : (
          <CheckCircle2 size={18} className={styles.iconSuccess} aria-hidden="true" />
        )}
        <span className={styles.message}>{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          className={styles.closeBtn}
          aria-label="Dismiss notification"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
