'use client';

import { useMemo, useState } from 'react';
import { Leaf, RotateCcw, UtensilsCrossed } from 'lucide-react';
import { MenuItemCard } from '@/components/kitchen/MenuItemCard';
import { Button } from '@/components/ui/Button';
import {
  CategoryFilterBar,
  type FilterOption,
} from '@/components/ui/CategoryFilterBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { SearchInput } from '@/components/ui/SearchInput';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/content/menu';
import type { MenuCategoryId, MenuItem } from '@/types/content';
import styles from './KitchenMenuBrowser.module.css';

type CategoryFilter = 'all' | MenuCategoryId;

const FILTER_OPTIONS: readonly FilterOption<CategoryFilter>[] = [
  { id: 'all', label: 'All' },
  ...MENU_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.title,
  })),
];

function formatCategoryLabel(categoryId: MenuCategoryId): string {
  const match = MENU_CATEGORIES.find((cat) => cat.id === categoryId);
  return match ? match.title : categoryId;
}

function matchesSearch(item: MenuItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const haystack = [
    item.name,
    formatCategoryLabel(item.category),
    item.dietary,
    item.portion ?? '',
    ...(item.addOns?.map((addOn) => addOn.label) ?? []),
    ...(item.variants ?? []),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

export function KitchenMenuBrowser() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAddOnsByDish, setSelectedAddOnsByDish] = useState<
    Record<string, string[]>
  >({});
  const [selectedVariantByDish, setSelectedVariantByDish] = useState<
    Record<string, string>
  >({
    'wai-wai': 'Veg',
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (
        vegOnly &&
        item.dietary !== 'veg' &&
        item.dietary !== 'customisable'
      ) {
        return false;
      }
      return matchesSearch(item, normalizedQuery);
    });
  }, [selectedCategory, vegOnly, normalizedQuery]);

  const hasActiveFilters =
    selectedCategory !== 'all' || vegOnly || normalizedQuery.length > 0;

  const toggleAddOn = (dishId: string, addOnId: string) => {
    setSelectedAddOnsByDish((prev) => {
      const current = prev[dishId] ?? [];
      const exists = current.includes(addOnId);
      const next = exists
        ? current.filter((id) => id !== addOnId)
        : [...current, addOnId];
      return { ...prev, [dishId]: next };
    });
  };

  const resetDishAddOns = (dishId: string) => {
    setSelectedAddOnsByDish((prev) => ({ ...prev, [dishId]: [] }));
  };

  const selectVariant = (dishId: string, variant: string) => {
    setSelectedVariantByDish((prev) => ({ ...prev, [dishId]: variant }));
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setVegOnly(false);
    setSearchQuery('');
  };

  return (
    <div className={styles.browser}>
      <div className={styles.controls}>
        <CategoryFilterBar
          options={FILTER_OPTIONS}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          ariaLabel="Filter menu by category"
          trailingControl={
            <button
              type="button"
              onClick={() => setVegOnly((prev) => !prev)}
              aria-pressed={vegOnly}
              className={`${styles.vegToggle} ${
                vegOnly ? styles.vegToggleActive : ''
              }`}
            >
              <Leaf size={15} aria-hidden="true" />
              <span>Veg only</span>
            </button>
          }
        />

        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Find a dish (e.g. Momo, Paneer, Maggi, Egg)"
          ariaLabel="Find a dish from the homestay menu"
          clearAriaLabel="Clear dish search"
        />

        <div className={styles.metaBar}>
          <p className={`${styles.countText} tabular-nums`} aria-live="polite">
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'dish' : 'dishes'}
            {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ''}
          </p>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearAllFilters}
              className={styles.resetInlineButton}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          ) : null}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <EmptyState
          icon={<UtensilsCrossed size={20} />}
          title="No matching dishes found"
          description="Search covers dishes prepared by the homestay kitchen. Clear your search or switch category filters to browse all items."
          action={
            <Button variant="secondary" onClick={clearAllFilters}>
              Show all dishes
            </Button>
          }
        />
      ) : (
        <ul className={styles.dishGrid}>
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              categoryLabel={formatCategoryLabel(item.category)}
              selectedAddOnIds={selectedAddOnsByDish[item.id] ?? []}
              selectedVariant={
                selectedVariantByDish[item.id] ?? item.variants?.[0] ?? null
              }
              onToggleAddOn={toggleAddOn}
              onResetAddOns={resetDishAddOns}
              onSelectVariant={selectVariant}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
