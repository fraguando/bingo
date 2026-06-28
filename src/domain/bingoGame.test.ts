import { describe, expect, it } from "vitest";
import { BingoGame } from "./bingoGame";
import { AlreadyCalledError, OutOfRangeError } from "./errors";

const config = { min: 1, max: 90, columns: 9 };

describe("BingoGame", () => {
  it("starts with no numbers called", () => {
    const game = BingoGame.create(config);
    expect(game.calledCount).toBe(0);
    expect(game.lastDrawn).toBeNull();
    expect(game.isCalled(42)).toBe(false);
  });

  it("marks a drawn number as called and records it as last drawn", () => {
    const game = BingoGame.create(config).draw(42);
    expect(game.isCalled(42)).toBe(true);
    expect(game.lastDrawn).toBe(42);
    expect(game.calledCount).toBe(1);
  });

  it("is immutable — drawing returns a new game and leaves the original unchanged", () => {
    const original = BingoGame.create(config);
    const next = original.draw(7);
    expect(original.isCalled(7)).toBe(false);
    expect(original.calledCount).toBe(0);
    expect(next).not.toBe(original);
    expect(next.isCalled(7)).toBe(true);
  });

  it("throws OutOfRangeError below the minimum", () => {
    expect(() => BingoGame.create(config).draw(0)).toThrow(OutOfRangeError);
  });

  it("throws OutOfRangeError above the maximum", () => {
    expect(() => BingoGame.create(config).draw(91)).toThrow(OutOfRangeError);
  });

  it("throws AlreadyCalledError when drawing a number twice", () => {
    const game = BingoGame.create(config).draw(13);
    expect(() => game.draw(13)).toThrow(AlreadyCalledError);
  });

  it("does not allow external mutation of the called set", () => {
    const game = BingoGame.create(config).draw(5);
    const snapshot = game.calledNumbers as Set<number>;
    snapshot.add(6);
    expect(game.isCalled(6)).toBe(false);
  });

  it("reset clears all called numbers", () => {
    const game = BingoGame.create(config).draw(1).draw(2).reset();
    expect(game.calledCount).toBe(0);
    expect(game.lastDrawn).toBeNull();
  });
});
