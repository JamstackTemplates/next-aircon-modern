/** Diagram subjects shared by the catalogue and illustration. */
export const systemKinds = ['wall-split', 'floor-console', 'multi-split', 'bulkhead', 'zoned'] as const;
export type SystemKind = typeof systemKinds[number];
