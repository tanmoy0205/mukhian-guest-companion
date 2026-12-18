import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Compass,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { getPropertyPhoto } from '@/content/photography';
import styles from './GuestEssentialsBento.module.css';

export function GuestEssentialsBento() {
  const explorePhoto = getPropertyPhoto('mountain-window');

  return (
    <section
      className={styles.section}
      aria-labelledby="guest-essentials-heading"
    >
      <div className={styles.header}>
        <p className={styles.eyebrow}>MADE FOR YOUR COMFORT</p>
        <h2 id="guest-essentials-heading" className={styles.heading}>
          Make yourself at home.
        </h2>
      </div>

      <div className={styles.bentoGrid}>
        <Link href="/kitchen" className={styles.kitchenCard}>
          <div className={styles.kitchenBody}>
            <span className={styles.kitchenBadge} aria-hidden="true">
              <UtensilsCrossed size={18} />
            </span>
            <div>
              <p className={styles.kitchenKicker}>FROM OUR KITCHEN</p>
              <h3 className={styles.kitchenTitle}>Kitchen &amp; Meals</h3>
              <p className={styles.kitchenDescription}>
                Daily dining times and a menu prepared with care.
              </p>
            </div>
            <span className={styles.kitchenAction}>
              <span>Explore menu</span>
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </div>
        </Link>

        <Link href="/wifi" className={styles.wifiCard}>
          <div className={styles.utilityTop}>
            <span className={styles.wifiBadge} aria-hidden="true">
              <Wifi size={20} />
            </span>
            <span className={styles.kickerLabel}>In-stay Wi-Fi</span>
          </div>
          <div className={styles.utilityText}>
            <h3 className={styles.utilityTitle}>Stay connected.</h3>
            <p className={styles.utilityDescription}>
              Complimentary Wi-Fi &amp; instant QR access.
            </p>
          </div>
          <span className={styles.utilityAction}>
            <span>Connect via QR</span>
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>

        <Link href="/guide" className={styles.guideCard}>
          <div className={styles.utilityTop}>
            <span className={styles.guideBadge} aria-hidden="true">
              <BookOpen size={20} />
            </span>
            <span className={styles.kickerLabel}>House notes</span>
          </div>
          <div className={styles.utilityText}>
            <h3 className={styles.utilityTitle}>Your guest guide</h3>
            <p className={styles.utilityDescription}>Little things to know.</p>
          </div>
          <span className={styles.utilityAction}>
            <span>Open Guest Guide</span>
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>

        <Link href="/explore" className={styles.exploreCard}>
          <div className={styles.exploreMedia}>
            <Image
              src={explorePhoto.src}
              alt={explorePhoto.alt}
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 50vw, 400px"
              className={styles.exploreImage}
              style={{ objectPosition: explorePhoto.focalPosition }}
            />
            <div className={styles.exploreScrim} aria-hidden="true" />
          </div>
          <div className={styles.exploreBody}>
            <span className={styles.exploreBadge} aria-hidden="true">
              <Compass size={20} />
            </span>
            <span className={styles.exploreText}>
              <span className={styles.exploreKicker}>HILLS &amp; HORIZONS</span>
              <span className={styles.exploreTitle}>Explore nearby</span>
              <span className={styles.exploreAction}>
                <span>See the surroundings</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
