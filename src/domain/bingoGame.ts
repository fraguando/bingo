import { BINGO_CONFIG, type BingoConfig } from "./bingoConfig";
import { AlreadyCalledError, OutOfRangeError } from "./errors";

/**
 * Pure, immutable representation of a bingo game's state and rules.
 *
 * Has no knowledge of React, the DOM, or rendering — it only knows the rules:
 * which numbers are valid, which have been called, and what was drawn last.
 * Every mutation returns a NEW BingoGame; the original is never modified.
 */
export class BingoGame {
  readonly config: BingoConfig;
  private readonly called: ReadonlySet<number>;
  readonly lastDrawn: number | null;

  private constructor(
    config: BingoConfig,
    called: ReadonlySet<number>,
    lastDrawn: number | null,
  ) {
    this.config = config;
    this.called = called;
    this.lastDrawn = lastDrawn;
  }

  /** Create a fresh game with no numbers called yet. */
  static create(config: BingoConfig = BINGO_CONFIG): BingoGame {
    return new BingoGame(config, new Set(), null);
  }

  /** Whether a given number has already been called. */
  isCalled(value: number): boolean {
    return this.called.has(value);
  }

  /** Whether a number is within the configured range. */
  isInRange(value: number): boolean {
    return value >= this.config.min && value <= this.config.max;
  }

  /** The set of called numbers (defensive copy — callers cannot mutate state). */
  get calledNumbers(): ReadonlySet<number> {
    return new Set(this.called);
  }

  /** How many numbers have been called so far. */
  get calledCount(): number {
    return this.called.size;
  }

  /**
   * Draw a number, returning a new game with that number marked as called.
   * @throws OutOfRangeError if the number is outside [min, max].
   * @throws AlreadyCalledError if the number was already called.
   */
  draw(value: number): BingoGame {
    if (!this.isInRange(value)) {
      throw new OutOfRangeError(value, this.config.min, this.config.max);
    }
    if (this.isCalled(value)) {
      throw new AlreadyCalledError(value);
    }
    const next = new Set(this.called);
    next.add(value);
    return new BingoGame(this.config, next, value);
  }

  /** Return a fresh game (same config), clearing all called numbers. */
  reset(): BingoGame {
    return BingoGame.create(this.config);
  }
}
