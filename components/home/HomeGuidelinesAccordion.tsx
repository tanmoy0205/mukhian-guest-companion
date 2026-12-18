'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Wifi } from 'lucide-react';
import { ActionLink } from '@/components/ui/ActionLink';
import { PROPERTY_INFO } from '@/content/property';
import styles from './HomeGuidelinesAccordion.module.css';

interface AccordionRule {
  id: string;
  title: string;
  summary: string;
  detail: string;
  hasWifiLink?: boolean;
}

const HOME_RULES: readonly AccordionRule[] = [
  {
    id: 'check-out',
    title: 'Check-out',
    summary: PROPERTY_INFO.checkOutTime,
    detail: `Standard guest check-out time is ${PROPERTY_INFO.checkOutTime}. Please reach out to the host family if you need luggage assistance before departure.`,
  },
  {
    id: 'quiet-hours',
    title: 'Quiet Hours',
    summary: PROPERTY_INFO.quietHours,
    detail:
      'Please maintain silence from 10:00 PM to 7:00 AM and respect other guests and neighbours resting in the homestay.',
  },
  {
    id: 'dining-area',
    title: 'Food & Dining Area',
    summary: 'Designated dining area',
    detail:
      'Meals are served in the designated dining area. Please avoid carrying food into the rooms to prevent spills and stains.',
  },
  {
    id: 'wifi-access',
    title: 'Wi-Fi Access',
    summary: PROPERTY_INFO.wifi.ssid,
    detail:
      'Complimentary Wi-Fi is available throughout your stay. Open the Wi-Fi access page to scan the QR code or view network credentials.',
    hasWifiLink: true,
  },
  {
    id: 'property-care',
    title: 'Electricity & Care of Property',
    summary: 'Switch off appliances & care for shared spaces',
    detail:
      'Please switch off lights, geyser/heater, and electrical appliances when leaving your room, keep towels and linen on the property, and handle room furnishings with care.',
  },
] as const;

export function HomeGuidelinesAccordion() {
  const [openId, setOpenId] = useState<string | null>('check-out');

  return (
    <section
      className={styles.section}
      aria-labelledby="home-guidelines-heading"
    >
      <div className={styles.layout}>
        <div className={styles.introCol}>
          <p className={styles.eyebrow}>ESSENTIAL HOUSE NOTES</p>
          <h2 id="home-guidelines-heading" className={styles.heading}>
            A few little things to know.
          </h2>
          <p className={styles.subtitle}>
            Thoughtful house notes so everyone enjoys a clean, quiet, and
            comfortable stay in the hills.
          </p>
          <div className={styles.ctaWrap}>
            <ActionLink href="/guide" variant="inline">
              Read Full Guest Guide
            </ActionLink>
          </div>
        </div>

        <div className={styles.accordionCard}>
          <ul className={styles.list}>
            {HOME_RULES.map((rule) => {
              const isOpen = openId === rule.id;
              const panelId = `home-rule-panel-${rule.id}`;
              const triggerId = `home-rule-trigger-${rule.id}`;

              return (
                <li key={rule.id} className={styles.item}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : rule.id)}
                    className={styles.trigger}
                  >
                    <span className={styles.triggerText}>
                      <span className={styles.ruleTitle}>{rule.title}</span>
                      <span className={styles.ruleSummary}>{rule.summary}</span>
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                    />
                  </button>

                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={styles.panel}
                    >
                      <p className={styles.detail}>{rule.detail}</p>
                      {rule.hasWifiLink ? (
                        <Link href="/wifi" className={styles.wifiLink}>
                          <Wifi size={14} aria-hidden="true" />
                          <span>Open Wi-Fi credentials</span>
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
