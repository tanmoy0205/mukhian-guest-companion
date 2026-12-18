import { ExternalLink, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PROPERTY_INFO } from '@/content/property';
import styles from './GoogleReviewCard.module.css';

interface GoogleReviewCardProps {
  headingId?: string;
}

export function GoogleReviewCard({
  headingId = 'google-review-heading',
}: GoogleReviewCardProps) {
  const { googleReviewUrl } = PROPERTY_INFO.externalLinks;

  if (!googleReviewUrl) {
    return null;
  }

  return (
    <section className={styles.card} aria-labelledby={headingId}>
      <div className={styles.starIllustration} aria-hidden="true">
        <span className={styles.starCluster}>
          <Star size={14} className={styles.starMuted} />
          <Star size={20} className={styles.starCenter} />
          <Star size={14} className={styles.starMuted} />
        </span>
      </div>

      <div className={styles.body}>
        <h2 id={headingId} className={styles.heading}>
          How was your stay?
        </h2>
        <p className={styles.description}>
          Your experience means a lot to our family. Share your honest feedback
          and help future travellers discover {PROPERTY_INFO.name}.
        </p>
      </div>

      <div className={styles.ctaWrap}>
        <Button
          href={googleReviewUrl}
          external
          size="lg"
          className={styles.ctaButton}
        >
          <span>Write a Google review</span>
          <ExternalLink size={16} aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
