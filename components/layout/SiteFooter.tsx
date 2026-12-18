import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Facebook, Instagram, Phone, Star } from 'lucide-react';
import { PROPERTY_INFO } from '@/content/property';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const { instagramUrl, facebookUrl, googleReviewUrl } =
    PROPERTY_INFO.externalLinks;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <Link href="/home" className={styles.brandLink}>
              <Image
                src={PROPERTY_INFO.logo.src}
                alt={PROPERTY_INFO.logo.alt}
                width={PROPERTY_INFO.logo.width}
                height={PROPERTY_INFO.logo.height}
                className={styles.logo}
              />
            </Link>
            <div>
              <p className={styles.brandName}>{PROPERTY_INFO.name}</p>
              <p className={styles.managedBy}>
                Managed with love by {PROPERTY_INFO.managedBy}
              </p>
            </div>
          </div>

          <div className={styles.linksGroup}>
            <div className={styles.contactBlock}>
              <span className={styles.groupLabel}>Host contact</span>
              <a href={PROPERTY_INFO.phoneHref} className={styles.contactLink}>
                <Phone size={15} aria-hidden="true" />
                <span className="tabular-nums">{PROPERTY_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className={styles.socialBlock}>
              <span className={styles.groupLabel}>Connect &amp; review</span>
              <div className={styles.socialRow}>
                {instagramUrl ? (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.iconLink}
                    aria-label="Follow The Mukhian Homestay on Instagram"
                  >
                    <Instagram size={18} aria-hidden="true" />
                  </a>
                ) : null}

                {facebookUrl ? (
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.iconLink}
                    aria-label="Find The Mukhian Homestay on Facebook"
                  >
                    <Facebook size={18} aria-hidden="true" />
                  </a>
                ) : null}

                {googleReviewUrl ? (
                  <a
                    href={googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.reviewLink}
                  >
                    <Star size={14} className={styles.reviewStar} aria-hidden="true" />
                    <span>Google review</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            © {currentYear} {PROPERTY_INFO.name}. All rights reserved.
          </p>
          <p className={styles.stayNote}>
            Check-out {PROPERTY_INFO.checkOutTime} · Quiet hours{' '}
            {PROPERTY_INFO.quietHours}
          </p>
        </div>
      </div>
    </footer>
  );
}
