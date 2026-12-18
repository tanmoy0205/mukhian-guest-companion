'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { getPropertyPhoto } from '@/content/photography';
import { PROPERTY_INFO } from '@/content/property';
import styles from './HomeEditorialHero.module.css';

export function HomeEditorialHero() {
  const heroPhoto = getPropertyPhoto('exterior-clouds');
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className={styles.hero}
      aria-label="The Mukhian Homestay editorial welcome"
    >
      <Image
        src={heroPhoto.src}
        alt={heroPhoto.alt}
        fill
        priority
        sizes="(max-width: 1023px) 100vw, 1440px"
        className={styles.image}
      />
      <div className={styles.scrim} aria-hidden="true" />

      <motion.div
        className={styles.overlayContent}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.textBlock}>
          <p className={styles.eyebrow}>YOUR HOME IN THE HILLS</p>
          <h1 className={styles.headline}>Good to have you here.</h1>
          <p className={styles.supporting}>
            Make yourself comfortable. You&apos;re home.
          </p>
        </div>
        <p className={styles.signature}>Welcome from {PROPERTY_INFO.managedBy}</p>
      </motion.div>
    </section>
  );
}
