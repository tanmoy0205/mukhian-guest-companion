import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { getPropertyPhoto } from '@/content/photography';
import { PROPERTY_INFO } from '@/content/property';
import styles from './PersonalHostSection.module.css';

export function PersonalHostSection() {
  const eveningPhoto = getPropertyPhoto('exterior-night');

  return (
    <section
      className={styles.section}
      aria-labelledby="personal-host-heading"
    >
      <div className={styles.container}>
        <div className={styles.copyCol}>
          <p className={styles.eyebrow}>HOST ASSISTANCE</p>
          <h2 id="personal-host-heading" className={styles.heading}>
            Here for you. Always.
          </h2>
          <p className={styles.description}>
            A little help is never far away.
          </p>

          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Hosted by</span>
              <span className={styles.metaValue}>
                {PROPERTY_INFO.managedBy}
              </span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Direct line</span>
              <span className={`${styles.metaValue} tabular-nums`}>
                {PROPERTY_INFO.phoneDisplay}
              </span>
            </div>
          </div>

          <div className={styles.actions}>
            <a href={PROPERTY_INFO.phoneHref} className={styles.primaryBtn}>
              <Phone size={17} aria-hidden="true" />
              <span>Connect with your host</span>
            </a>
            <Link href="/help" className={styles.secondaryLink}>
              <span>All help &amp; stay info</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.mediaCol}>
          <Image
            src={eveningPhoto.src}
            alt={eveningPhoto.alt}
            fill
            sizes="(max-width: 1023px) 100vw, 520px"
            className={styles.image}
            style={{ objectPosition: eveningPhoto.focalPosition }}
          />
          <div className={styles.mediaScrim} aria-hidden="true" />
          <p className={styles.mediaCaption}>
            Evenings at {PROPERTY_INFO.name}
          </p>
        </div>
      </div>
    </section>
  );
}
