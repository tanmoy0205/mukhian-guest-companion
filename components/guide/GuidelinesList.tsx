'use client';

import { useState, type ReactNode } from 'react';
import {
  ChevronDown,
  Clock,
  HeartHandshake,
  Home,
  Phone,
  ShieldAlert,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GUEST_GUIDELINES, GUIDELINES_CLOSING_NOTE } from '@/content/guidelines';
import { PROPERTY_INFO } from '@/content/property';
import type { GuidelineCategory } from '@/types/content';
import styles from './GuidelinesList.module.css';

interface GuidelineSectionGroup {
  id: string;
  title: string;
  summary: string;
  icon: ReactNode;
  itemIds: readonly GuidelineCategory[];
}

const GUIDELINE_GROUPS: readonly GuidelineSectionGroup[] = [
  {
    id: 'quiet-checkout',
    title: 'Check-out & Quiet Hours',
    summary: '11:00 AM check-out · Quiet hours 10:00 PM to 7:00 AM',
    icon: <Clock size={18} aria-hidden="true" />,
    itemIds: ['check-out', 'quiet-hours'],
  },
  {
    id: 'dining',
    title: 'Dining Guidelines',
    summary: 'Meal timings and designated dining area policy',
    icon: <UtensilsCrossed size={18} aria-hidden="true" />,
    itemIds: ['food-timings', 'food'],
  },
  {
    id: 'energy-linen',
    title: 'Energy & Linen Care',
    summary: 'Appliances, towels, blankets, and room upkeep',
    icon: <Home size={18} aria-hidden="true" />,
    itemIds: ['electricity', 'towels-linen', 'cleanliness'],
  },
  {
    id: 'smoking-property',
    title: 'Smoking & Property Care',
    summary: 'Designated outdoor smoking areas and room responsibility',
    icon: <ShieldAlert size={18} aria-hidden="true" />,
    itemIds: ['smoking', 'care-of-property'],
  },
  {
    id: 'privacy-help',
    title: 'Privacy & Host Support',
    summary: 'Respecting shared peace and contacting management',
    icon: <HeartHandshake size={18} aria-hidden="true" />,
    itemIds: ['privacy', 'assistance'],
  },
] as const;

export function GuidelinesList() {
  const [openIds, setOpenIds] = useState<string[]>([
    'quiet-checkout',
    'dining',
  ]);

  const allOpen = openIds.length === GUIDELINE_GROUPS.length;

  const toggleGroup = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : GUIDELINE_GROUPS.map((group) => group.id));
  };

  return (
    <div className={styles.stack}>
      <div className={styles.toolbar}>
        <p className={styles.toolbarNote}>
          {GUIDELINE_GROUPS.length} sections covering your stay
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className={styles.toggleAllBtn}
        >
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      <div className={styles.accordionList}>
        {GUIDELINE_GROUPS.map((group) => {
          const isOpen = openIds.includes(group.id);
          const panelId = `guide-panel-${group.id}`;
          const triggerId = `guide-trigger-${group.id}`;
          const items = group.itemIds
            .map((itemId) =>
              GUEST_GUIDELINES.find((guideline) => guideline.id === itemId),
            )
            .filter((entry): entry is NonNullable<typeof entry> =>
              Boolean(entry),
            );

          return (
            <section key={group.id} className={styles.sectionCard}>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleGroup(group.id)}
                className={styles.sectionTrigger}
              >
                <span className={styles.triggerLeft}>
                  <span className={styles.iconCircle} aria-hidden="true">
                    {group.icon}
                  </span>
                  <span className={styles.triggerText}>
                    <span className={styles.sectionTitle}>{group.title}</span>
                    <span className={styles.sectionSummary}>
                      {group.summary}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={`${styles.chevron} ${
                    isOpen ? styles.chevronOpen : ''
                  }`}
                />
              </button>

              {isOpen ? (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={styles.panel}
                >
                  <ul className={styles.rulesList}>
                    {items.map((item) => (
                      <li key={item.id} className={styles.ruleItem}>
                        <h3 className={styles.ruleTitle}>{item.title}</h3>
                        <p className={styles.ruleDetail}>{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <div className={styles.closingCard}>
        <p className={styles.closingText}>{GUIDELINES_CLOSING_NOTE}</p>
        <div className={styles.closingActions}>
          <Button href="/wifi" variant="secondary">
            <Wifi size={16} aria-hidden="true" />
            <span>Wi-Fi Access</span>
          </Button>
          <Button href={PROPERTY_INFO.phoneHref}>
            <Phone size={16} aria-hidden="true" />
            <span>Call host</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
