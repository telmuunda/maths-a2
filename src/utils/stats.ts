/** Probabilities for the distributions in Papers 5 and 6. */

/** Φ(z), good to about 1e-7 (Abramowitz and Stegun 26.2.17). */
export function phi(z: number): number {
  if (z < 0) return 1 - phi(-z);
  const t = 1 / (1 + 0.2316419 * z);
  const density = Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
  return 1 - density * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
}

export const normalPdf = (x: number, mean: number, sd: number) =>
  Math.exp(-((x - mean) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));

/** P(X = r) for r = 0, 1, …, n. Logarithms keep the factorials in range. */
export function binomialPmf(n: number, p: number): number[] {
  const out: number[] = [];
  let logC = 0;
  for (let r = 0; r <= n; r++) {
    out.push(Math.exp(logC + r * Math.log(p) + (n - r) * Math.log(1 - p)));
    logC += Math.log(n - r) - Math.log(r + 1);
  }
  return out;
}

/** P(X = r) for r = 0, 1, …, max. */
export function poissonPmf(lambda: number, max: number): number[] {
  const out = [Math.exp(-lambda)];
  for (let r = 1; r <= max; r++) out.push((out[r - 1] * lambda) / r);
  return out;
}
