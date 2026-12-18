import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

interface BaseButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'md' | 'lg';
  radius?: 'pill' | 'rounded';
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
}

type ButtonAsLink = BaseButtonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ButtonAsNative = BaseButtonProps & {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
};

export type ButtonProps = ButtonAsLink | ButtonAsNative;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    radius = 'pill',
    fullWidth = false,
    className = '',
    ariaLabel,
  } = props;

  const classes = [
    styles.btn,
    styles[variant],
    size === 'lg' ? styles.lg : '',
    radius === 'rounded' ? styles.rounded : styles.pill,
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in props && props.href !== undefined) {
    const { href, external, onClick } = props;
    if (external || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          onClick={onClick}
          className={classes}
          aria-label={ariaLabel}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
