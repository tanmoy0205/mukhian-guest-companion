'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import styles from './CopyButton.module.css';

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel?: string;
  ariaLabel?: string;
  variant?: 'outline' | 'primary';
  fullWidth?: boolean;
  onCopied?: (value: string) => void;
  onError?: () => void;
}

export function CopyButton({
  value,
  label,
  copiedLabel = 'Copied',
  ariaLabel,
  variant = 'outline',
  fullWidth = false,
  onCopied,
  onError,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onCopied?.(value);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      onError?.();
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel ?? label}
      className={`${styles.button} ${variant === 'primary' ? styles.primary : ''} ${
        fullWidth ? styles.fullWidth : ''
      }`}
    >
      {copied ? (
        <Check size={16} aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
