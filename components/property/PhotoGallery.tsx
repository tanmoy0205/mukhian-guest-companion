'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { getPropertyPhoto } from '@/content/photography';
import type { PropertyPhotoId } from '@/types/content';
import styles from './PhotoGallery.module.css';

export interface GalleryEntry {
  photoId: PropertyPhotoId;
  caption: string;
}

const GALLERY_ITEMS: readonly GalleryEntry[] = [
  { photoId: 'lounge-wide', caption: 'Guest lounge' },
  { photoId: 'mountain-window', caption: 'Views from your stay' },
  { photoId: 'exterior-day', caption: 'Curved balcony & facade' },
  { photoId: 'exterior-garden', caption: 'Garden approach' },
  { photoId: 'lounge-portrait', caption: 'Sunlit indoor seating' },
  { photoId: 'exterior-clouds', caption: 'Homestay under hill clouds' },
  { photoId: 'exterior-night', caption: 'Evening balcony glow' },
  { photoId: 'mountains-dusk', caption: 'Dusk over the hillside' },
] as const;

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const closeModal = () => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const activeEntry =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;
  const activePhoto = activeEntry
    ? getPropertyPhoto(activeEntry.photoId)
    : null;

  return (
    <>
      <div className={styles.grid}>
        {GALLERY_ITEMS.map((entry, idx) => {
          const photo = getPropertyPhoto(entry.photoId);
          const spanClass =
            idx === 0
              ? styles.itemFeature
              : idx === 5
                ? styles.itemWide
                : '';

          return (
            <button
              key={entry.photoId}
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActiveIndex(idx);
              }}
              className={`${styles.itemBtn} ${spanClass}`.trim()}
              aria-label={`Enlarge photo: ${entry.caption}`}
            >
              <span className={styles.thumbWrap}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  sizes={
                    idx === 0 || idx === 5
                      ? '(max-width: 767px) 76vw, (max-width: 1023px) 66vw, 50vw'
                      : '(max-width: 767px) 76vw, (max-width: 1023px) 33vw, 25vw'
                  }
                  className={styles.thumbImage}
                  style={{ objectPosition: photo.focalPosition }}
                />
                <span className={styles.expandHint} aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </span>
              <span className={styles.caption}>{entry.caption}</span>
            </button>
          );
        })}
      </div>

      {activeIndex !== null && activeEntry && activePhoto ? (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo view: ${activeEntry.caption}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div className={styles.dialog}>
            <div className={styles.dialogBar}>
              <p className={styles.dialogTitle}>
                {activeEntry.caption}{' '}
                <span className="tabular-nums">
                  ({activeIndex + 1} / {GALLERY_ITEMS.length})
                </span>
              </p>
              <div className={styles.dialogActions}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length,
                    )
                  }
                  className={styles.iconBtn}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                  }
                  className={styles.iconBtn}
                  aria-label="Next photo"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  className={styles.iconBtn}
                  aria-label="Close enlarged photo"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className={styles.dialogMedia}>
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className={styles.dialogImage}
              />
            </div>
            <p className={styles.dialogCaption}>{activePhoto.alt}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
