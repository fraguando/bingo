import styles from "./StatusBar.module.css";

interface StatusBarProps {
  calledCount: number;
  total: number;
  lastDrawn: number | null;
  onReset: () => void;
  disabled: boolean;
}

/** Small header strip: progress, the last number, and a reset control. */
export function StatusBar({
  calledCount,
  total,
  lastDrawn,
  onReset,
  disabled,
}: StatusBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.stat}>
        <span className={styles.statLabel}>Called</span>
        <span className={styles.statValue}>
          {calledCount}
          <span className={styles.statTotal}>/{total}</span>
        </span>
      </div>

      <div className={styles.stat}>
        <span className={styles.statLabel}>Last</span>
        <span className={styles.statValue}>{lastDrawn ?? "—"}</span>
      </div>

      <button
        type="button"
        className={styles.reset}
        onClick={onReset}
        disabled={disabled || calledCount === 0}
      >
        Reset
      </button>
    </div>
  );
}
