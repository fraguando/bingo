import { motion, useAnimationControls } from "framer-motion";
import { useState, type FormEvent } from "react";
import type { DrawResult } from "../application/useBingoGame";
import styles from "./NumberInput.module.css";

interface NumberInputProps {
  /** Attempt to draw the typed number; returns success or an error message. */
  onDraw: (input: string) => DrawResult;
  /** Disabled while a ball is on the center stage. */
  disabled: boolean;
}

/**
 * The caller's input frame. Submits on Enter; on a rule violation it shows the
 * message and shakes, without triggering the draw animation.
 */
export function NumberInput({ onDraw, disabled }: NumberInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const controls = useAnimationControls();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (disabled) return;

    const result = onDraw(value);
    if (result.ok) {
      setError(null);
      setValue("");
    } else {
      setError(result.message);
      void controls.start({
        x: [0, -10, 10, -8, 8, 0],
        transition: { duration: 0.4 },
      });
    }
  }

  return (
    <motion.form
      className={styles.frame}
      onSubmit={handleSubmit}
      animate={controls}
    >
      <label className={styles.label} htmlFor="ball-input">
        Enter number
      </label>
      <input
        id="ball-input"
        className={styles.input}
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="off"
        autoFocus
        placeholder="—"
        value={value}
        disabled={disabled}
        onChange={(e) => {
          setValue(e.target.value);
          if (error) setError(null);
        }}
      />
      <p className={styles.error} role="alert">
        {error ?? " "}
      </p>
    </motion.form>
  );
}
