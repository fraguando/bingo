/**
 * Game configuration. Changing this single object reshapes the whole board
 * (range + grid columns) without touching any component — Open/Closed in action.
 *
 * Examples:
 *   UK 90-ball:  { min: 1, max: 90, columns: 9 }
 *   US 75-ball:  { min: 1, max: 75, columns: 5 }
 *   1..100:      { min: 1, max: 100, columns: 10 }
 */
export interface BingoConfig {
  readonly min: number;
  readonly max: number;
  /** Number of columns the grid is rendered with. */
  readonly columns: number;
}

export const BINGO_CONFIG: BingoConfig = {
  min: 1,
  max: 90,
  columns: 9,
};

/** All ball numbers for a config, in ascending order: [min .. max]. */
export function allBallNumbers(config: BingoConfig): number[] {
  const count = config.max - config.min + 1;
  return Array.from({ length: count }, (_, i) => config.min + i);
}

/** Total number of balls in play. */
export function totalBalls(config: BingoConfig): number {
  return config.max - config.min + 1;
}
