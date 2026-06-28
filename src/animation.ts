/**
 * Central place for all animation timing/feel constants, so the look of the app
 * can be tuned without hunting through components.
 */

/** How long (ms) a drawn ball stays large in the center before flying back. */
export const CENTER_HOLD_MS = 2500;

/** Spring used for the shared-layout fly-to-center / fly-back travel. */
export const TRAVEL_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 26,
} as const;

/** Duration (s) of the 3D flip that reveals a ball's number. */
export const FLIP_DURATION = 0.55;
