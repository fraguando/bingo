import { useCallback, useEffect, useRef, useState } from "react";
import { CENTER_HOLD_MS } from "../animation";
import { BINGO_CONFIG, type BingoConfig } from "../domain/bingoConfig";
import { BingoGame } from "../domain/bingoGame";
import { BingoError, InvalidNumberError } from "../domain/errors";

/** Result of attempting to draw a number. */
export type DrawResult =
  | { ok: true; value: number }
  | { ok: false; message: string };

export interface UseBingoGame {
  readonly config: BingoConfig;
  /** Numbers that have been called so far. */
  readonly calledNumbers: ReadonlySet<number>;
  readonly calledCount: number;
  /** Last number drawn (persists in the grid as "called"). */
  readonly lastDrawn: number | null;
  /** Number currently being shown large in the center, or null. */
  readonly activeNumber: number | null;
  /** True while a center animation is playing (input should be blocked). */
  readonly isDrawing: boolean;
  /** Parse + validate + draw. Returns a result instead of throwing. */
  drawNumber: (input: string) => DrawResult;
  /** Clear all called numbers and start over. */
  reset: () => void;
}

/** Parse user input into an integer, rejecting empty / non-numeric / decimal input. */
function parseBallNumber(input: string): number {
  const trimmed = input.trim();
  if (trimmed === "" || !/^\d+$/.test(trimmed)) {
    throw new InvalidNumberError(input);
  }
  return Number.parseInt(trimmed, 10);
}

/**
 * Bridges the pure {@link BingoGame} domain to React. Owns the game state and
 * the transient "active number" that drives the center animation. Components
 * depend on this hook's interface, not on the domain directly (DIP).
 */
export function useBingoGame(config: BingoConfig = BINGO_CONFIG): UseBingoGame {
  const [game, setGame] = useState(() => BingoGame.create(config));
  const [activeNumber, setActiveNumber] = useState<number | null>(null);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clean up any pending timer on unmount.
  useEffect(() => {
    return () => {
      if (holdTimer.current) clearTimeout(holdTimer.current);
    };
  }, []);

  const drawNumber = useCallback(
    (input: string): DrawResult => {
      // Block overlapping draws while a ball is on stage.
      if (activeNumber !== null) {
        return { ok: false, message: "Wait for the current ball to finish." };
      }
      try {
        const value = parseBallNumber(input);
        setGame((current) => current.draw(value));
        setActiveNumber(value);
        holdTimer.current = setTimeout(() => {
          setActiveNumber(null);
          holdTimer.current = null;
        }, CENTER_HOLD_MS);
        return { ok: true, value };
      } catch (err) {
        if (err instanceof BingoError) {
          return { ok: false, message: err.message };
        }
        throw err;
      }
    },
    [activeNumber],
  );

  const reset = useCallback(() => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
    setActiveNumber(null);
    setGame((current) => current.reset());
  }, []);

  return {
    config: game.config,
    calledNumbers: game.calledNumbers,
    calledCount: game.calledCount,
    lastDrawn: game.lastDrawn,
    activeNumber,
    isDrawing: activeNumber !== null,
    drawNumber,
    reset,
  };
}
