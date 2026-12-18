'use client';

import { Check, Plus } from 'lucide-react';
import type { DietaryCategory, MenuItem } from '@/types/content';
import styles from './MenuItemCard.module.css';

interface MenuItemCardProps {
  item: MenuItem;
  categoryLabel: string;
  selectedAddOnIds: readonly string[];
  selectedVariant: string | null;
  onToggleAddOn: (dishId: string, addOnId: string) => void;
  onResetAddOns: (dishId: string) => void;
  onSelectVariant: (dishId: string, variant: string) => void;
}

function formatDietaryLabel(dietary: DietaryCategory): string {
  switch (dietary) {
    case 'veg':
      return 'Veg';
    case 'non-veg':
      return 'Non-veg';
    case 'customisable':
      return 'Veg / Non-veg';
  }
}

export function MenuItemCard({
  item,
  categoryLabel,
  selectedAddOnIds,
  selectedVariant,
  onToggleAddOn,
  onResetAddOns,
  onSelectVariant,
}: MenuItemCardProps) {
  const hasAddOns = Boolean(item.addOns && item.addOns.length > 0);
  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const isInteractive = hasAddOns || hasVariants;

  const activeAddOns = (item.addOns ?? []).filter((addOn) =>
    selectedAddOnIds.includes(addOn.id),
  );
  const basePrice = item.priceInr ?? 0;
  const addOnTotal = activeAddOns.reduce((sum, addOn) => sum + addOn.priceInr, 0);
  const computedTotal = basePrice + addOnTotal;
  const priceFormula =
    hasAddOns && activeAddOns.length > 0
      ? `${basePrice}+${activeAddOns.map((a) => a.priceInr).join('+')}`
      : null;

  const dotClass =
    item.dietary === 'veg'
      ? styles.dotVeg
      : item.dietary === 'non-veg'
        ? styles.dotNonVeg
        : styles.dotCustom;

  return (
    <li
      className={`${styles.card} ${isInteractive ? styles.cardHighlighted : ''}`}
    >
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <h3 className={styles.name}>{item.name}</h3>
          <p className={styles.subline}>
            <span className={`${styles.dietaryDot} ${dotClass}`} aria-hidden="true" />
            <span>{formatDietaryLabel(item.dietary)}</span>
            <span aria-hidden="true">·</span>
            <span>{item.portion ?? categoryLabel}</span>
          </p>
        </div>

        <div className={styles.priceBlock}>
          {priceFormula ? (
            <>
              <span className={`${styles.price} tabular-nums`}>
                ₹{computedTotal}
              </span>
              <span className={`${styles.priceFormula} tabular-nums`}>
                {priceFormula}
              </span>
            </>
          ) : (
            <span className={`${styles.price} tabular-nums`}>
              {item.priceDisplay}
            </span>
          )}
        </div>
      </div>

      <p className={styles.timings}>
        {item.orderTimeText ? <span>Order: {item.orderTimeText}</span> : null}
        {item.deliveryTimeText ? (
          <span>Ready: {item.deliveryTimeText}</span>
        ) : null}
      </p>

      {hasAddOns && item.addOns ? (
        <div className={styles.customizer}>
          <p className={styles.customizerLabel}>Customise with add-ons:</p>
          <div
            className={styles.chipRow}
            role="group"
            aria-label={`Add-ons for ${item.name}`}
          >
            {item.addOns.map((addOn) => {
              const isSelected = selectedAddOnIds.includes(addOn.id);
              return (
                <button
                  key={addOn.id}
                  type="button"
                  onClick={() => onToggleAddOn(item.id, addOn.id)}
                  aria-pressed={isSelected}
                  className={`${styles.chip} ${
                    isSelected ? styles.chipSelected : ''
                  }`}
                >
                  {isSelected ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Plus size={15} aria-hidden="true" />
                  )}
                  <span>{addOn.label}</span>
                  <span className="tabular-nums">+₹{addOn.priceInr}</span>
                </button>
              );
            })}
          </div>
          <div className={styles.summaryRow}>
            <p className={`${styles.summaryText} tabular-nums`} aria-live="polite">
              {activeAddOns.length > 0
                ? `Selected: ${item.name} + ${activeAddOns
                    .map((a) => a.label)
                    .join(' + ')} (${priceFormula} = ₹${computedTotal})`
                : `Base: ${item.name} · ₹${basePrice}`}
            </p>
            {activeAddOns.length > 0 ? (
              <button
                type="button"
                onClick={() => onResetAddOns(item.id)}
                className={styles.resetBtn}
              >
                Reset
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {hasVariants && item.variants ? (
        <div className={styles.customizer}>
          <p className={styles.customizerLabel}>Preparation style:</p>
          <div
            className={styles.chipRow}
            role="group"
            aria-label={`Style options for ${item.name}`}
          >
            {item.variants.map((variant) => {
              const isSelected = selectedVariant === variant;
              return (
                <button
                  key={variant}
                  type="button"
                  onClick={() => onSelectVariant(item.id, variant)}
                  aria-pressed={isSelected}
                  className={`${styles.chip} ${
                    isSelected ? styles.chipSelected : ''
                  }`}
                >
                  {isSelected ? (
                    <Check size={15} aria-hidden="true" />
                  ) : null}
                  <span>{variant}</span>
                </button>
              );
            })}
          </div>
          <p className={styles.summaryText} aria-live="polite">
            Selected: Wai-Wai ({selectedVariant}) · {item.priceDisplay}
          </p>
        </div>
      ) : null}
    </li>
  );
}
