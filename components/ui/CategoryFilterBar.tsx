'use client';

import type { ReactNode } from 'react';
import styles from './CategoryFilterBar.module.css';

export interface FilterOption<T extends string> {
  id: T;
  label: string;
}

interface CategoryFilterBarProps<T extends string> {
  options: readonly FilterOption<T>[];
  selected: T;
  onSelect: (id: T) => void;
  ariaLabel: string;
  trailingControl?: ReactNode;
}

export function CategoryFilterBar<T extends string>({
  options,
  selected,
  onSelect,
  ariaLabel,
  trailingControl,
}: CategoryFilterBarProps<T>) {
  return (
    <div className={styles.scroller} role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = selected === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            aria-pressed={isActive}
            className={`${styles.pill} ${isActive ? styles.pillActive : ''}`}
          >
            {option.label}
          </button>
        );
      })}
      {trailingControl}
    </div>
  );
}
