import { ExternalLink, Facebook, Instagram } from 'lucide-react';
import styles from './SocialMediaCard.module.css';

interface SocialMediaCardProps {
  platform: 'instagram' | 'facebook';
  title: string;
  subtitle: string;
  href: string;
}

export function SocialMediaCard({
  platform,
  title,
  subtitle,
  href,
}: SocialMediaCardProps) {
  const isInstagram = platform === 'instagram';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
    >
      <span
        className={`${styles.iconBadge} ${
          isInstagram ? styles.instagramBadge : styles.facebookBadge
        }`}
        aria-hidden="true"
      >
        {isInstagram ? <Instagram size={20} /> : <Facebook size={20} />}
      </span>
      <span className={styles.textGroup}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subtitle}>{subtitle}</span>
      </span>
      <ExternalLink
        size={16}
        className={styles.externalIcon}
        aria-hidden="true"
      />
    </a>
  );
}
