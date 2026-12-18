'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import type { PropertyPhoto as PropertyPhotoAsset } from '@/types/content';
import styles from './PropertyPhoto.module.css';

interface PropertyPhotoProps {
  photo: PropertyPhotoAsset;
  aspectRatio?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}

export function PropertyPhoto({
  photo,
  aspectRatio = '4 / 3',
  priority = false,
  className,
  sizes = '(max-width: 768px) 100vw, 512px',
}: PropertyPhotoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`${styles.frame} ${className ?? ''}`}
      style={{ aspectRatio }}
    >
      {hasError ? (
        <div className={styles.fallback} role="img" aria-label={photo.alt}>
          <ImageOff size={20} aria-hidden="true" />
          <span>{photo.alt}</span>
        </div>
      ) : (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          priority={priority}
          className={styles.image}
          style={{ objectPosition: photo.focalPosition }}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
