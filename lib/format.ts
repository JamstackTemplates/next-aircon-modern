import type { Range } from '../content/systems.ts';

const dollars = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 });
export const aud = (value: number) => dollars.format(value);

export function rangeLabel([min, max]: Range, decimals?: number): string {
  const format = (value: number) => decimals === undefined ? String(value) : value.toFixed(decimals);
  return min === max ? format(min) : `${format(min)}–${format(max)}`;
}

/** Display the combined span of the system specs in a comparison or teaser. */
export function rangeAcross(ranges: readonly Range[], label: string, decimals?: number): string {
  if (ranges.length === 0) throw new Error(`systems ${label}: no ranges available`);
  const min = Math.min(...ranges.map(([lower]) => lower));
  const max = Math.max(...ranges.map(([, upper]) => upper));
  return rangeLabel([min, max], decimals);
}

export function suburbKey(value: string): string {
  return value.normalize('NFD').toLowerCase().replace(/\p{M}|['’]/gu, '').trim();
}
