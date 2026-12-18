import Image from 'next/image';
import { LegacyHashRedirect } from '@/components/navigation/LegacyHashRedirect';
import { WelcomeActions } from '@/components/welcome/WelcomeActions';
import { getPropertyPhoto } from '@/content/photography';
import { PROPERTY_INFO } from '@/content/property';
import styles from './WelcomeScreen.module.css';

export default function WelcomePage() {
  const heroPhoto = getPropertyPhoto('exterior-clouds');

  return (
    <div className={styles.page}>
      <a href="#welcome-main" className="skip-link">
        Skip to welcome content
      </a>
      <LegacyHashRedirect />

      <div className={styles.mediaLayer}>
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          priority
          sizes="(max-width: 767px) 100vw, 55vw"
          className={styles.bgImage}
        />
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      <main id="welcome-main" tabIndex={-1} className={styles.content}>
        <div className={styles.logoFrame}>
          <Image
            src={PROPERTY_INFO.logo.src}
            alt={PROPERTY_INFO.logo.alt}
            width={PROPERTY_INFO.logo.width}
            height={PROPERTY_INFO.logo.height}
            className={styles.logo}
            priority
          />
        </div>

        <p className={styles.eyebrow}>Managed by {PROPERTY_INFO.managedBy}</p>
        <h1 className={styles.title}>Welcome to your home in the hills.</h1>
        <p className={styles.subtitle}>Your personal companion for a comfortable stay.</p>

        <WelcomeActions />
      </main>
    </div>
  );
}
