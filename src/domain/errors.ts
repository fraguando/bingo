/** Base class for all domain-level (rule violation) errors. */
export abstract class BingoError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

/** Thrown when a drawn number falls outside the configured [min, max] range. */
export class OutOfRangeError extends BingoError {
  readonly value: number;
  readonly min: number;
  readonly max: number;

  constructor(value: number, min: number, max: number) {
    super(`Number ${value} is out of range (${min}–${max}).`);
    this.value = value;
    this.min = min;
    this.max = max;
  }
}

/** Thrown when a number that has already been called is drawn again. */
export class AlreadyCalledError extends BingoError {
  readonly value: number;

  constructor(value: number) {
    super(`Number ${value} has already been called.`);
    this.value = value;
  }
}

/** Thrown when the input cannot be parsed into a valid integer ball number. */
export class InvalidNumberError extends BingoError {
  readonly input: string;

  constructor(input: string) {
    super(`"${input}" is not a valid number.`);
    this.input = input;
  }
}
