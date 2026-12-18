'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ActionLink } from '@/components/ui/ActionLink';
import { NEARBY_HIGHLIGHTS } from '@/content/explore';
import { getPropertyPhoto } from '@/content/photography';
import styles from './NearbyDestinationsCarousel.module.css';

export function NearbyDestinationsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) {
      return;
    }
    const step = Math.max(el.clientWidth * 0.72, 260);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="nearby-destinations-heading"
    >
      <div className={styles.headerRow}>
        <div className={styles.headerText}>
          <p className={styles.eyebrow}>          Beyond your stay</p>
          <h2 id="nearby-destinations-heading" className={styles.heading}>
            Beyond your stay.
          </h2>
          <p className={styles.description}>
            Discover the little wonders around you.
          </p>
        </div>

        <div className={styles.headerControls}>
          <div className={styles.carouselArrows} aria-label="Carousel navigation">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              className={styles.arrowBtn}
              aria-label="Scroll destinations left"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              className={styles.arrowBtn}
              aria-label="Scroll destinations right"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          <ActionLink href="/explore" variant="inline">
            View All Destinations
          </ActionLink>
        </div>
      </div>

      <div
        ref={trackRef}
        className={styles.track}
        role="region"
        aria-label="Nearby views and surroundings"
      >
        {NEARBY_HIGHLIGHTS.map((item) => {
          const photo = getPropertyPhoto(item.photoId);

          return (
            <article key={item.id} className={styles.card}>
              <div className={styles.media}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 767px) 78vw, (max-width: 1023px) 46vw, 25vw"
                  className={styles.image}
                  style={{ objectPosition: photo.focalPosition }}
                />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.contextNote}>
                  <MapPin size={13} aria-hidden="true" />
                  <span>{item.contextNote}</span>
                </p>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDescription}>{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
