import { GoogleReviewCard } from '@/components/social/GoogleReviewCard';
import { StayInTouchSection } from '@/components/social/StayInTouchSection';
import styles from './HospitalityConnectBand.module.css';

interface HospitalityConnectBandProps {
  idPrefix?: string;
}

export function HospitalityConnectBand({
  idPrefix = 'connect',
}: HospitalityConnectBandProps) {
  return (
    <div className={styles.band}>
      <div className={styles.socialCol}>
        <StayInTouchSection headingId={`${idPrefix}-stay-in-touch`} />
      </div>
      <div className={styles.reviewCol}>
        <GoogleReviewCard headingId={`${idPrefix}-google-review`} />
      </div>
    </div>
  );
}
