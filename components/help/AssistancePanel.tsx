'use client';

import { useState } from 'react';
import { ExternalLink, Headphones, MapPin, Phone } from 'lucide-react';
import { HospitalityConnectBand } from '@/components/social/HospitalityConnectBand';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { Toast } from '@/components/ui/Toast';
import { PROPERTY_INFO } from '@/content/property';
import styles from './AssistancePanel.module.css';

interface ExternalLinkEntry {
  id: string;
  label: string;
  href: string;
}

export function AssistancePanel() {
  const [toast, setToast] = useState<{
    message: string;
    tone: 'success' | 'error';
  } | null>(null);

  const configuredLinks: ExternalLinkEntry[] = [
    PROPERTY_INFO.externalLinks.googleMapsUrl
      ? {
          id: 'maps',
          label: 'Get directions on Google Maps',
          href: PROPERTY_INFO.externalLinks.googleMapsUrl,
        }
      : null,
    PROPERTY_INFO.externalLinks.googleReviewUrl
      ? {
          id: 'review',
          label: 'Write a Google review',
          href: PROPERTY_INFO.externalLinks.googleReviewUrl,
        }
      : null,
    PROPERTY_INFO.externalLinks.instagramUrl
      ? {
          id: 'instagram',
          label: `Instagram (${PROPERTY_INFO.externalLinks.instagramHandle ?? '@the_mukhian_homestay'})`,
          href: PROPERTY_INFO.externalLinks.instagramUrl,
        }
      : null,
    PROPERTY_INFO.externalLinks.facebookUrl
      ? {
          id: 'facebook',
          label: 'Facebook — The Mukhian Homestay',
          href: PROPERTY_INFO.externalLinks.facebookUrl,
        }
      : null,
    PROPERTY_INFO.externalLinks.whatsappUrl
      ? {
          id: 'whatsapp',
          label: 'WhatsApp Host',
          href: PROPERTY_INFO.externalLinks.whatsappUrl,
        }
      : null,
  ].filter((entry): entry is ExternalLinkEntry => entry !== null);

  return (
    <>
      <div className={styles.stack}>
        <div className={styles.grid}>
          <section
            className={`${styles.card} ${styles.hostCard}`}
            aria-labelledby="host-support-heading"
          >
            <div className={styles.cardHeader}>
              <span className={styles.iconCircle} aria-hidden="true">
                <Headphones size={20} />
              </span>
              <div>
                <h2 id="host-support-heading" className={styles.cardTitle}>
                  We’re here for you
                </h2>
                <p className={styles.cardSubtitle}>
                  Need anything during your stay?
                </p>
              </div>
            </div>

            <div>
              <p className={styles.metaLabel}>
                Managed by {PROPERTY_INFO.managedBy}
              </p>
              <p className={`${styles.phoneValue} tabular-nums`}>
                {PROPERTY_INFO.phoneDisplay}
              </p>
            </div>

            <div className={styles.actionsStack}>
              <Button
                href={PROPERTY_INFO.phoneHref}
                size="lg"
                fullWidth
                className={styles.hostCallAction}
              >
                <Phone size={16} aria-hidden="true" />
                <span>Call your host</span>
              </Button>

              <CopyButton
                value={PROPERTY_INFO.phoneDisplay}
                label="Copy number"
                copiedLabel="Number copied"
                ariaLabel={`Copy host phone number ${PROPERTY_INFO.phoneDisplay}`}
                fullWidth
                onCopied={() =>
                  setToast({
                    message: `Copied ${PROPERTY_INFO.phoneDisplay} to clipboard`,
                    tone: 'success',
                  })
                }
                onError={() =>
                  setToast({
                    message: 'Clipboard unavailable in this browser.',
                    tone: 'error',
                  })
                }
              />
            </div>
          </section>

          <section
            className={styles.card}
            aria-labelledby="social-destinations-heading"
          >
            <div className={styles.cardHeader}>
              <span className={styles.iconCircle} aria-hidden="true">
                <MapPin size={20} />
              </span>
              <div>
                <h2
                  id="social-destinations-heading"
                  className={styles.cardTitle}
                >
                  Verified guest links
                </h2>
                <p className={styles.cardSubtitle}>
                  Official social channels &amp; feedback
                </p>
              </div>
            </div>

            {configuredLinks.length > 0 ? (
              <ul className={styles.linksList}>
                {configuredLinks.map((entry) => (
                  <li key={entry.id} className={styles.linkItem}>
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.linkAnchor}
                    >
                      <span>{entry.label}</span>
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={styles.emptyNotice}>
                <p className={styles.emptyTitle}>No external links added yet</p>
                <p className={styles.emptyDescription}>
                  Map, review, and social links are not configured. Contact{' '}
                  {PROPERTY_INFO.managedBy} directly for local directions or
                  recommendations.
                </p>
              </div>
            )}

            <div className={styles.quickLinksRow}>
              <Button href="/kitchen" variant="secondary">
                <span>Kitchen &amp; Meals</span>
              </Button>
              <Button href="/wifi" variant="outline">
                <span>Stay Connected</span>
              </Button>
              <Button href="/guide" variant="outline">
                <span>Guest Guide</span>
              </Button>
            </div>
          </section>
        </div>

        <HospitalityConnectBand idPrefix="help" />
      </div>

      <Toast
        message={toast?.message ?? null}
        tone={toast?.tone}
        onDismiss={() => setToast(null)}
      />
    </>
  );
}
