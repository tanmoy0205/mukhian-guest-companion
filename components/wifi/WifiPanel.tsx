'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  Eye,
  EyeOff,
  Lock,
  Maximize2,
  Phone,
  QrCode,
  Wifi,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { StatusFeedback } from '@/components/ui/StatusFeedback';
import { Toast } from '@/components/ui/Toast';
import { PROPERTY_INFO } from '@/content/property';
import styles from './WifiPanel.module.css';

export function WifiPanel() {
  const { wifi } = PROPERTY_INFO;
  const [showPassword, setShowPassword] = useState(false);
  const [qrExpanded, setQrExpanded] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    tone: 'success' | 'error';
  } | null>(null);
  const expandTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!qrExpanded) {
      return;
    }

    modalCloseRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setQrExpanded(false);
        window.requestAnimationFrame(() => expandTriggerRef.current?.focus());
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrExpanded]);

  const closeExpanded = () => {
    setQrExpanded(false);
    window.requestAnimationFrame(() => expandTriggerRef.current?.focus());
  };

  return (
    <>
      <div className={styles.layout}>
        <section
          className={`${styles.card} ${styles.qrSection}`}
          aria-labelledby="scan-to-connect-heading"
        >
          <div className={styles.cardHeader}>
            <span className={styles.iconCircle} aria-hidden="true">
              <QrCode size={20} />
            </span>
            <div>
              <h2 id="scan-to-connect-heading" className={styles.cardTitle}>
                Scan to connect.
              </h2>
              <p className={styles.cardSubtitle}>
                Instant camera join for Android &amp; iOS
              </p>
            </div>
          </div>

          {wifi.qrImageSrc ? (
            <div className={styles.qrShowcase}>
              <div className={styles.qrQuietZone}>
                <Image
                  src={wifi.qrImageSrc}
                  alt={wifi.qrImageAlt}
                  width={592}
                  height={592}
                  priority
                  className={styles.qrImage}
                />
              </div>

              <p className={styles.qrInstructions}>
                Open your phone&apos;s camera and scan the QR code to join our
                Wi-Fi network.
              </p>

              <div className={styles.qrActions}>
                <button
                  ref={expandTriggerRef}
                  type="button"
                  onClick={() => setQrExpanded(true)}
                  className={styles.qrActionBtn}
                >
                  <Maximize2 size={16} aria-hidden="true" />
                  <span>Expand QR code</span>
                </button>
                <a
                  href={wifi.qrImageSrc}
                  download="mukhian-wifi-qr.webp"
                  className={styles.qrDownloadBtn}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download QR code</span>
                </a>
              </div>
            </div>
          ) : (
            <div className={styles.qrShowcase}>
              <p className={styles.qrInstructions}>
                QR code unavailable. Please use the manual network credentials
                to connect.
              </p>
            </div>
          )}
        </section>

        <div className={styles.mobileDivider} role="separator" aria-label="Or connect manually">
          <span className={styles.dividerLine} aria-hidden="true" />
          <span className={styles.dividerText}>OR CONNECT MANUALLY</span>
          <span className={styles.dividerLine} aria-hidden="true" />
        </div>

        <div className={styles.leftColumn}>
          <section
            className={styles.card}
            aria-labelledby="wifi-credentials-heading"
          >
            <div className={styles.cardHeader}>
              <span className={styles.iconCircle} aria-hidden="true">
                <Wifi size={20} />
              </span>
              <div>
                <h2 id="wifi-credentials-heading" className={styles.cardTitle}>
                  Network credentials
                </h2>
                <p className={styles.cardSubtitle}>
                  Complimentary Wi-Fi access for all guests
                </p>
              </div>
            </div>

            <div className={styles.fieldBlock}>
              <p className={styles.fieldLabel}>Network name</p>
              <div className={styles.fieldRow}>
                <p className={styles.fieldValue}>{wifi.ssid}</p>
                <CopyButton
                  value={wifi.ssid}
                  label="Copy network name"
                  copiedLabel="Network copied"
                  ariaLabel={`Copy network name ${wifi.ssid}`}
                  onCopied={() =>
                    setToast({
                      message: `Copied "${wifi.ssid}" to clipboard`,
                      tone: 'success',
                    })
                  }
                  onError={() =>
                    setToast({
                      message: 'Clipboard unavailable in this browser.',
                      tone: 'error',
                    })
                  }
                />
              </div>
            </div>

            {wifi.passwordConfigured && wifi.password ? (
              <div className={styles.passwordSection}>
                <div className={styles.fieldBlock}>
                  <p className={styles.fieldLabel}>Password</p>
                  <div className={styles.fieldRow}>
                    <p
                      className={`${styles.fieldValue} ${styles.passwordValue}`}
                      aria-live="polite"
                    >
                      {showPassword ? wifi.password : '••••••••••'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className={styles.eyeBtn}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      aria-pressed={showPassword}
                    >
                      {showPassword ? (
                        <EyeOff size={18} aria-hidden="true" />
                      ) : (
                        <Eye size={18} aria-hidden="true" />
                      )}
                      <span className={styles.eyeLabel}>
                        {showPassword ? 'Hide' : 'Show'}
                      </span>
                    </button>
                  </div>
                  <p className={styles.passwordHint}>
                    Case-sensitive · Entirely uppercase
                  </p>
                </div>

                <CopyButton
                  value={wifi.password}
                  label="Copy password"
                  copiedLabel="Password copied"
                  ariaLabel="Copy Wi-Fi password"
                  variant="primary"
                  fullWidth
                  onCopied={() =>
                    setToast({
                      message: 'Wi-Fi password copied to clipboard',
                      tone: 'success',
                    })
                  }
                  onError={() =>
                    setToast({
                      message: 'Clipboard unavailable in this browser.',
                      tone: 'error',
                    })
                  }
                />
              </div>
            ) : (
              <StatusFeedback
                tone="info"
                title="Password available at the homestay"
                detail={wifi.instructions}
                icon={<Lock size={18} aria-hidden="true" />}
              />
            )}

            <div className={styles.stepsBlock}>
              <h3 className={styles.stepsHeading}>Connection instructions</h3>
              <ol className={styles.stepsList}>
                <li>Open Wi-Fi settings on your device.</li>
                <li>
                  Select <strong>{wifi.ssid}</strong>.
                </li>
                <li>Enter the password and connect.</li>
              </ol>
            </div>
          </section>

          <section
            className={styles.assistCard}
            aria-labelledby="wifi-host-help-heading"
          >
            <div className={styles.assistCopy}>
              <h2 id="wifi-host-help-heading" className={styles.assistTitle}>
                Need a little help?
              </h2>
              <p className={styles.assistDesc}>Your hosts are here for you.</p>
              <p className={styles.assistMeta}>
                {PROPERTY_INFO.managedBy} ·{' '}
                <span className="tabular-nums">
                  {PROPERTY_INFO.phoneDisplay}
                </span>
              </p>
            </div>

            <div className={styles.assistActions}>
              <Button href={PROPERTY_INFO.phoneHref}>
                <Phone size={16} aria-hidden="true" />
                <span>Call Host</span>
              </Button>
              <Link href="/help" className={styles.assistLink}>
                <span>More support</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>

      {qrExpanded && wifi.qrImageSrc ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="expanded-wifi-qr-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeExpanded();
            }
          }}
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <div>
                <h2 id="expanded-wifi-qr-title" className={styles.modalTitle}>
                  {wifi.ssid}
                </h2>
                <p className={styles.modalSubtitle}>
                  Point your camera at the QR code to join
                </p>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                onClick={closeExpanded}
                className={styles.modalCloseBtn}
                aria-label="Close expanded QR code"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.modalQrFrame}>
              <Image
                src={wifi.qrImageSrc}
                alt={wifi.qrImageAlt}
                width={592}
                height={592}
                className={styles.qrImageLarge}
              />
            </div>
          </div>
        </div>
      ) : null}

      <Toast
        message={toast?.message ?? null}
        tone={toast?.tone}
        onDismiss={() => setToast(null)}
      />
    </>
  );
}
