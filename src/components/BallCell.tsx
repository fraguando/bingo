import { motion } from "framer-motion";
import { TRAVEL_SPRING } from "../animation";
import { Ball } from "./Ball";
import styles from "./BallCell.module.css";

interface BallCellProps {
  value: number;
  called: boolean;
  /** True when this ball is currently displayed large on the center stage. */
  isActive: boolean;
}

/** A shared layoutId so framer-motion animates the ball between grid and stage. */
export const ballLayoutId = (value: number) => `ball-${value}`;

/**
 * One slot in the grid. While its ball is on the center stage, the slot renders
 * an invisible placeholder (so the grid never reflows) and the ball lives in
 * {@link CenterStage}. Otherwise the ball sits here with a shared layoutId, so
 * it smoothly flies back into place when the stage clears.
 */
export function BallCell({ value, called, isActive }: BallCellProps) {
  if (isActive) {
    return <div className={styles.placeholder} aria-hidden />;
  }

  return (
    <motion.div
      className={styles.cell}
      layoutId={ballLayoutId(value)}
      transition={TRAVEL_SPRING}
    >
      <Ball value={value} called={called} variant="grid" />
    </motion.div>
  );
}
