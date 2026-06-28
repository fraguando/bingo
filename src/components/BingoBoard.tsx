import type { CSSProperties } from "react";
import { allBallNumbers, type BingoConfig } from "../domain/bingoConfig";
import { BallCell } from "./BallCell";
import styles from "./BingoBoard.module.css";

interface BingoBoardProps {
  config: BingoConfig;
  calledNumbers: ReadonlySet<number>;
  activeNumber: number | null;
}

/** The full grid of bingo balls. Column count comes from config (OCP). */
export function BingoBoard({
  config,
  calledNumbers,
  activeNumber,
}: BingoBoardProps) {
  const numbers = allBallNumbers(config);

  return (
    <div
      className={styles.board}
      style={{ "--columns": config.columns } as CSSProperties}
    >
      {numbers.map((value) => (
        <BallCell
          key={value}
          value={value}
          called={calledNumbers.has(value)}
          isActive={value === activeNumber}
        />
      ))}
    </div>
  );
}
