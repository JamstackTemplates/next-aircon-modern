import type { SystemKind } from './system-kinds.ts';

export type Range = readonly [min: number, max: number];
export type Family = 'split' | 'ducted';
export type Fit = 'one-room' | 'few-rooms' | 'whole-home';
export type Availability = 'available' | 'limited' | 'paused';

export type System = {
  /** Stable fragment used by the quote price board. */
  id: string;
  name: string;
  family: Family;
  kind: SystemKind;
  capacityKw: Range;
  suitsAreaM2: Range;
  fit: Fit;
  /** Indoor sound level at the quietest fan speed. */
  indoorNoiseDb: number;
  installDays: Range;
  /** Indicative standard install, including GST. */
  fromPriceAud: number;
  availability: Availability;
  summary: string;
  considerations: string;
} & ({ family: 'split'; zones?: never } | { family: 'ducted'; zones: Range });

export const systems: readonly System[] = [
  {
    id: 'wall-split-compact', name: 'Compact wall split', family: 'split', kind: 'wall-split',
    capacityKw: [2.5, 3.5], suitsAreaM2: [10, 30], fit: 'one-room', indoorNoiseDb: 19,
    installDays: [1, 1], fromPriceAud: 1890, availability: 'available',
    summary: 'A high wall head for a bedroom, study or small living space.',
    considerations: 'Allow a clear wall, a drain route and a nearby position for the outdoor unit.',
  },
  {
    id: 'wall-split-living', name: 'Living-area wall split', family: 'split', kind: 'wall-split',
    capacityKw: [5, 8], suitsAreaM2: [30, 70], fit: 'one-room', indoorNoiseDb: 25,
    installDays: [1, 1], fromPriceAud: 2790, availability: 'available',
    summary: 'More capacity for open-plan living and dining.',
    considerations: 'Sun-facing glass and high ceilings can change the size you need.',
  },
  {
    id: 'floor-console', name: 'Floor console', family: 'split', kind: 'floor-console',
    capacityKw: [2.5, 5], suitsAreaM2: [15, 40], fit: 'one-room', indoorNoiseDb: 22,
    installDays: [1, 1], fromPriceAud: 2990, availability: 'available',
    summary: 'A low indoor unit that fits beneath a window or on a short wall.',
    considerations: 'Keep furniture clear of the console so air can circulate.',
  },
  {
    id: 'multi-split', name: 'Multi-split (2–5 heads)', family: 'split', kind: 'multi-split',
    capacityKw: [6, 12], suitsAreaM2: [40, 140], fit: 'few-rooms', indoorNoiseDb: 21,
    installDays: [1, 2], fromPriceAud: 5900, availability: 'limited',
    summary: 'One outdoor unit, a separate head in each room.',
    considerations: 'Measure-ups for multi-split are a few weeks out. Allow pipe routes to each room.',
  },
  {
    id: 'bulkhead-ducted', name: 'Slimline bulkhead ducted', family: 'ducted', kind: 'bulkhead',
    capacityKw: [3.5, 7.1], suitsAreaM2: [25, 70], fit: 'few-rooms', zones: [1, 2], indoorNoiseDb: 26,
    installDays: [1, 2], fromPriceAud: 4600, availability: 'available',
    summary: 'A short duct run concealed in a bulkhead, with a slim outlet grille.',
    considerations: 'Ask about bulkhead depth and access for the return-air filter.',
  },
  {
    id: 'ducted-zoned-medium', name: 'Zoned ducted, medium home', family: 'ducted', kind: 'zoned',
    capacityKw: [9, 12.5], suitsAreaM2: [90, 160], fit: 'whole-home', zones: [3, 5], indoorNoiseDb: 28,
    installDays: [2, 3], fromPriceAud: 11500, availability: 'available',
    summary: 'Separate living and bedroom zones served from a single indoor unit.',
    considerations: 'We check the roof space and find a central spot for the return air.',
  },
  {
    id: 'ducted-zoned-large', name: 'Zoned ducted, large home', family: 'ducted', kind: 'zoned',
    capacityKw: [14, 20], suitsAreaM2: [160, 260], fit: 'whole-home', zones: [5, 8], indoorNoiseDb: 30,
    installDays: [3, 4], fromPriceAud: 15900, availability: 'available',
    summary: 'More zones for a larger floor plan, with finer control over which rooms get air.',
    considerations: 'We check switchboard capacity, duct routes and access between storeys.',
  },
];
