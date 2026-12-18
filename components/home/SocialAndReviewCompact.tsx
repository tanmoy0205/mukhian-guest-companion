import { ExternalLink, Facebook, Instagram, Star } from 'lucide-react';
import { PROPERTY_INFO } from '@/content/property';
import styles from './SocialAndReviewCompact.module.css';

export function SocialAndReviewCompact() {
  const { instagramUrl, instagramHandle, facebookUrl, googleReviewUrl } =
    PROPERTY_INFO.externalLinks;

  if (!instagramUrl && !facebookUrl && !googleReviewUrl) {
    return null;
  }

  return (
    <section
      className={styles.section}
      aria-labelledby="memories-beyond-stay-heading"
    >
      <div className={styles.layout}>
        <div className={styles.copyCol}>
          <p className={styles.eyebrow}>MEMORIES &amp; FEEDBACK</p>
          <h2 id="memories-beyond-stay-heading" className={styles.heading}>
            Memories beyond your stay.
          </h2>
          <p className={styles.description}>
            Follow moments from the hills or share your honest thoughts when
            you are ready.
          </p>
        </div>

        <div className={styles.linksRow}>
          {instagramUrl ? (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelLink}
            >
              <span className={styles.iconCircle} aria-hidden="true">
                <Instagram size={18} />
              </span>
              <span className={styles.channelMeta}>
                <span className={styles.channelTitle}>Instagram</span>
                <span className={styles.channelSub}>
                  {instagramHandle ?? '@the_mukhian_homestay'}
                </span>
              </span>
              <ExternalLink
                size={15}
                className={styles.extIcon}
                aria-hidden="true"
              />
            </a>
          ) : null}

          {facebookUrl ? (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelLink}
            >
              <span className={styles.iconCircle} aria-hidden="true">
                <Facebook size={18} />
              </span>
              <span className={styles.channelMeta}>
                <span className={styles.channelTitle}>Facebook</span>
                <span className={styles.channelSub}>Updates &amp; stories</span>
              </span>
              <ExternalLink
                size={15}
                className={styles.extIcon}
                aria-hidden="true"
              />
            </a>
          ) : null}

          {googleReviewUrl ? (
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.reviewBtn}
            >
              <Star size={16} aria-hidden="true" />
              <span>Write a Google Review</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
