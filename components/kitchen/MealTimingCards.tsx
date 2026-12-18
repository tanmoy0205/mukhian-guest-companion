'use client';

import { useSyncExternalStore } from 'react';
import { MEAL_WINDOWS } from '@/content/meals';
import { getIndividualMealStatuses } from '@/lib/time';
import styles from './MealTimingCards.module.css';

function subscribeToMinute(callback: () => void) {
  const id = window.setInterval(callback, 30_000);
  return () => window.clearInterval(id);
}

function getMinuteBucketSnapshot() {
  return Math.floor(Date.now() / 60_000);
}

function getServerSnapshot() {
  return null;
}

export function MealTimingCards() {
  const minuteBucket = useSyncExternalStore(
    subscribeToMinute,
    getMinuteBucketSnapshot,
    getServerSnapshot,
  );

  if (minuteBucket === null) {
    return (
      <div className={styles.grid}>
        {MEAL_WINDOWS.map((meal) => (
          <div key={meal.id} className={styles.card}>
            <div className={styles.topRow}>
              <h3 className={styles.mealTitle}>{meal.label}</h3>
              <span className={styles.statusText}>Daily</span>
            </div>
            <p className={`${styles.timeWindow} tabular-nums`}>
              {meal.timeRangeDisplay}
            </p>
            <p className={styles.meta}>Dining area</p>
          </div>
        ))}
      </div>
    );
  }

  const statuses = getIndividualMealStatuses(new Date(minuteBucket * 60_000));

  return (
    <div className={styles.grid}>
      {statuses.map(({ meal, state, isHighlighted, statusLabel, timingHint }) => {
        const statusClass =
          state === 'open'
            ? styles.statusOpen
            : isHighlighted
              ? styles.statusNext
              : '';

        return (
          <div
            key={meal.id}
            className={`${styles.card} ${
              isHighlighted ? styles.cardHighlighted : ''
            }`}
          >
            <div className={styles.topRow}>
              <h3 className={styles.mealTitle}>{meal.label}</h3>
              <span className={`${styles.statusText} ${statusClass}`}>
                {statusLabel}
              </span>
            </div>
            <p
              className={`${styles.timeWindow} tabular-nums ${
                isHighlighted ? styles.timeWindowHighlighted : ''
              }`}
            >
              {meal.timeRangeDisplay}
            </p>
            <p className={`${styles.meta} tabular-nums`}>
              {timingHint} · Dining area
            </p>
          </div>
        );
      })}
    </div>
  );
}
