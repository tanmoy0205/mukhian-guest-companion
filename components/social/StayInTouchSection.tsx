import { SocialMediaCard } from '@/components/social/SocialMediaCard';
import { PROPERTY_INFO } from '@/content/property';
import styles from './StayInTouchSection.module.css';

interface StayInTouchSectionProps {
  headingId?: string;
}

export function StayInTouchSection({
  headingId = 'stay-in-touch-heading',
}: StayInTouchSectionProps) {
  const { instagramUrl, instagramHandle, facebookUrl } =
    PROPERTY_INFO.externalLinks;

  if (!instagramUrl && !facebookUrl) {
    return null;
  }

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>STAY IN TOUCH</p>
        <h2 id={headingId} className={styles.heading}>
          Memories beyond your stay.
        </h2>
        <p className={styles.copy}>
          Stay connected with the Mukhian family, share your favourite moments
          and be a part of our little home in the hills.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {instagramUrl ? (
          <SocialMediaCard
            platform="instagram"
            title="Follow us on Instagram"
            subtitle={instagramHandle ?? '@the_mukhian_homestay'}
            href={instagramUrl}
          />
        ) : null}

        {facebookUrl ? (
          <SocialMediaCard
            platform="facebook"
            title="Find us on Facebook"
            subtitle="Updates, stories and little moments"
            href={facebookUrl}
          />
        ) : null}
      </div>
    </section>
  );
}
