import { LayoutGroup } from "framer-motion";
import { useBingoGame } from "./application/useBingoGame";
import { totalBalls } from "./domain/bingoConfig";
import { BingoBoard } from "./components/BingoBoard";
import { CenterStage } from "./components/CenterStage";
import { NumberInput } from "./components/NumberInput";
import { StatusBar } from "./components/StatusBar";
import styles from "./App.module.css";

export default function App() {
  const {
    config,
    calledNumbers,
    calledCount,
    lastDrawn,
    activeNumber,
    isDrawing,
    drawNumber,
    reset,
  } = useBingoGame();

  return (
    <LayoutGroup>
      <div className={styles.app}>
        <header className={styles.header}>
          <h1 className={styles.title}>BINGO</h1>
          <StatusBar
            calledCount={calledCount}
            total={totalBalls(config)}
            lastDrawn={lastDrawn}
            onReset={reset}
            disabled={isDrawing}
          />
        </header>

        <main className={styles.boardArea}>
          <BingoBoard
            config={config}
            calledNumbers={calledNumbers}
            activeNumber={activeNumber}
          />
        </main>

        <footer className={styles.footer}>
          <NumberInput onDraw={drawNumber} disabled={isDrawing} />
        </footer>

        <CenterStage value={activeNumber} />
      </div>
    </LayoutGroup>
  );
}
