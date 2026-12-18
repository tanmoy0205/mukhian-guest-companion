import { Phone } from 'lucide-react';
import { KitchenMenuBrowser } from '@/components/kitchen/KitchenMenuBrowser';
import { MealTimingCards } from '@/components/kitchen/MealTimingCards';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DINING_POLICY_NOTE } from '@/content/meals';
import { MENU_TIMING_NOTICE } from '@/content/menu';
import { PROPERTY_INFO } from '@/content/property';
import styles from './KitchenMenuSection.module.css';

export function KitchenMenuSection() {
  return (
    <div className={styles.container}>
      <section aria-labelledby="meal-timings-heading">
        <SectionHeading
          id="meal-timings-heading"
          title="Meal timings"
          subtitle="Daily service in the designated dining area"
        />
        <MealTimingCards />
        <p className={styles.noticeText}>{DINING_POLICY_NOTE}</p>
      </section>

      <section aria-labelledby="kitchen-menu-heading">
        <SectionHeading
          id="kitchen-menu-heading"
          title="Food menu"
          subtitle={MENU_TIMING_NOTICE}
          action={
            <Button href={PROPERTY_INFO.phoneHref}>
              <Phone size={16} aria-hidden="true" />
              <span>Call to order</span>
            </Button>
          }
        />

        <KitchenMenuBrowser />
      </section>

      <section aria-label="Direct kitchen confirmation">
        <div className={styles.callCard}>
          <div>
            <h2 className={styles.callTitle}>
              Kitchen requests are confirmed directly by the host
            </h2>
            <p className={styles.callText}>
              Please call {PROPERTY_INFO.managedBy} at{' '}
              <span className="tabular-nums">{PROPERTY_INFO.phoneDisplay}</span>{' '}
              before each dish’s cut-off time so the kitchen can prepare your
              meal fresh.
            </p>
          </div>
          <Button href={PROPERTY_INFO.phoneHref} size="lg">
            <Phone size={16} aria-hidden="true" />
            <span>Call {PROPERTY_INFO.phoneDisplay}</span>
          </Button>
        </div>
      </section>
    </div>
  );
}
