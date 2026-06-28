import { AnimatePresence, motion } from "framer-motion";
import { FLIP_DURATION, TRAVEL_SPRING } from "../animation";
import { Ball } from "./Ball";
import { ballLayoutId } from "./BallCell";
import styles from "./CenterStage.module.css";

interface CenterStageProps {
  /** The number to display large in the center, or null when nothing is on stage. */
  value: number | null;
}

/**
 * Full-screen overlay that shows the freshly drawn ball, large and centered.
 *
 * The ball shares its `layoutId` with its grid slot, so framer-motion animates
 * it flying from the grid to the center (growing) on entry, and back to the grid
 * on exit. The ball is rendered WITHOUT AnimatePresence so it unmounts the moment
 * `value` clears — that hand-off is what lets the grid slot reclaim the layoutId
 * and animate the ball home. Only the dimming backdrop fades via AnimatePresence.
 */
export function CenterStage({ value }: CenterStageProps) {
  return (
    <>
      <AnimatePresence>
        {value !== null && (
          <motion.div
            key="backdrop"
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {value !== null && (
        <div className={styles.stage}>
          <motion.div
            className={styles.stageBall}
            layoutId={ballLayoutId(value)}
            transition={TRAVEL_SPRING}
          >
            <motion.div
              className={styles.flip}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: 360 }}
              transition={{ duration: FLIP_DURATION, ease: "easeInOut" }}
            >
              <Ball value={value} called variant="stage" />
            </motion.div>
          </motion.div>
        </div>
      )}
    </>
  );
}
