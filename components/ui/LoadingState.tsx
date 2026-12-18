import styles from './LoadingState.module.css';

interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = 'Loading stay information' }: LoadingStateProps) {
  return (
    <div className={styles.card} role="status" aria-label={label}>
      <div className={styles.lineLg} />
      <div className={styles.lineSm} />
    </div>
  );
}
