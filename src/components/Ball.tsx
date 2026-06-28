import styles from "./Ball.module.css";

interface BallProps {
  value: number;
  /** Whether this number has been called (drives the highlighted styling). */
  called: boolean;
  /** Size/context variant: small in the grid, large on the center stage. */
  variant?: "grid" | "stage";
}

/**
 * Pure visual representation of a single bingo ball. Knows nothing about
 * animation or game state — it just renders a number in a styled circle.
 */
export function Ball({ value, called, variant = "grid" }: BallProps) {
  const className = [
    styles.ball,
    variant === "stage" ? styles.stage : styles.grid,
    called ? styles.called : styles.uncalled,
  ].join(" ");

  return (
    <div className={className}>
      <span className={styles.number}>{value}</span>
    </div>
  );
}
