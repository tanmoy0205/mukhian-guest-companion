import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { LocationDirectionsCard } from '@/components/home/LocationDirectionsCard';
import { EXPLORE_HOST_NOTE, NEARBY_HIGHLIGHTS } from '@/content/explore';
import { getPropertyPhoto } from '@/content/photography';
import { PROPERTY_INFO } from '@/content/property';
import styles from './ExploreShowcase.module.css';

export function ExploreShowcase() {
  return (
    <div className={styles.stack}>
      <section
        className={styles.gridSection}
        aria-labelledby="explore-highlights-heading"
      >
        <h2 id="explore-highlights-heading" className={styles.srOnly}>
          Views and surroundings around {PROPERTY_INFO.name}
        </h2>
        <div className={styles.grid}>
          {NEARBY_HIGHLIGHTS.map((item) => {
            const photo = getPropertyPhoto(item.photoId);

            return (
              <article key={item.id} className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className={styles.image}
                    style={{ objectPosition: photo.focalPosition }}
                  />
                </div>
                <div className={styles.body}>
                  <p className={styles.context}>
                    <MapPin size={14} aria-hidden="true" />
                    <span>{item.contextNote}</span>
                  </p>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.description}>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <LocationDirectionsCard />

      <section className={styles.hostCard} aria-labelledby="explore-host-heading">
        <div className={styles.hostCopy}>
          <p className={styles.hostEyebrow}>LOCAL GUIDANCE</p>
          <h2 id="explore-host-heading" className={styles.hostHeading}>
            Ask {PROPERTY_INFO.managedBy}
          </h2>
          <p className={styles.hostNote}>{EXPLORE_HOST_NOTE}</p>
        </div>

        <div className={styles.hostActions}>
          <a href={PROPERTY_INFO.phoneHref} className={styles.callBtn}>
            <Phone size={16} aria-hidden="true" />
            <span>Call {PROPERTY_INFO.phoneDisplay}</span>
          </a>
          <Link href="/help" className={styles.helpLink}>
            <span>Host Assistance</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
