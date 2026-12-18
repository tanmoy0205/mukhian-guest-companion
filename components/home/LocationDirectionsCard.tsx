import { ExternalLink, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PROPERTY_INFO } from '@/content/property';
import styles from './LocationDirectionsCard.module.css';

export function LocationDirectionsCard() {
  const mapsUrl = PROPERTY_INFO.externalLinks.googleMapsUrl;

  if (!mapsUrl) {
    return null;
  }

  return (
    <section
      className={styles.card}
      aria-labelledby="property-location-heading"
    >
      <div className={styles.leftGroup}>
        <span className={styles.iconCircle} aria-hidden="true">
          <MapPin size={22} />
        </span>
        <div className={styles.textGroup}>
          <p className={styles.eyebrow}>LOCATION &amp; DIRECTIONS</p>
          <h2 id="property-location-heading" className={styles.heading}>
            Find your way home.
          </h2>
          <p className={styles.description}>
            Directions to {PROPERTY_INFO.name}.
          </p>
        </div>
      </div>

      <Button
        href={mapsUrl}
        external
        variant="secondary"
        size="lg"
        className={styles.cta}
      >
        <span>Get Directions</span>
        <ExternalLink size={16} aria-hidden="true" />
      </Button>
    </section>
  );
}
