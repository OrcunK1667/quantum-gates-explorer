export interface Complex {
  re: number;
  im: number;
}

const EPS = 1e-9;

export const complex = (re: number, im = 0): Complex => ({ re, im });

export const cAdd = (a: Complex, b: Complex): Complex => ({
  re: a.re + b.re,
  im: a.im + b.im,
});

export const cMul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});

export const cConj = (a: Complex): Complex => ({
  re: a.re,
  im: -a.im,
});

export const cAbsSq = (a: Complex): number => a.re * a.re + a.im * a.im;

export const cAbs = (a: Complex): number => Math.sqrt(cAbsSq(a));

export const cArg = (a: Complex): number => Math.atan2(a.im, a.re);

export const cClean = (a: Complex): Complex => ({
  re: Math.abs(a.re) < EPS ? 0 : a.re,
  im: Math.abs(a.im) < EPS ? 0 : a.im,
});

function formatScalar(n: number): string {
  const clean = Math.abs(n) < EPS ? 0 : n;
  const rounded = Number(clean.toFixed(3));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

/**
 * Formats a complex amplitude into a compact, readable mathematical string.
 */
export function formatComplex(z: Complex): string {
  const { re, im } = cClean(z);
  if (re === 0 && im === 0) return '0';

  const rStr = formatScalar(re);
  const absIm = Math.abs(im);
  const iNumStr = Math.abs(absIm - 1) < 1e-3 ? '' : formatScalar(absIm);

  if (im === 0) return rStr;
  if (re === 0) {
    return `${im < 0 ? '-' : ''}${iNumStr}i`;
  }
  const sign = im < 0 ? ' - ' : ' + ';
  return `(${rStr}${sign}${iNumStr}i)`;
}

/**
 * Formats a complex amplitude as a ket coefficient (e.g., for α|0⟩ + β|1⟩).
 */
export function formatAmplitude(z: Complex): string {
  const { re, im } = cClean(z);
  if (re === 0 && im === 0) return '0';
  if (im === 0 && Math.abs(re - 1) < 1e-3) return '1';
  if (im === 0 && Math.abs(re + 1) < 1e-3) return '-1';
  if (re === 0 && Math.abs(im - 1) < 1e-3) return 'i';
  if (re === 0 && Math.abs(im + 1) < 1e-3) return '-i';
  return formatComplex(z);
}
