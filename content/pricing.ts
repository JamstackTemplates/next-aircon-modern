export type ServicePrice = {
  id: string;
  label: string;
  /** Whole Australian dollars including GST. Zero applies to the measure-up only. */
  priceAud: number;
  unit: string;
  note: string;
};

export const servicePrices: readonly ServicePrice[] = [
  { id: 'diagnostic-visit', label: 'Diagnostic visit', priceAud: 149, unit: 'per visit', note: 'Core zone, first 45 minutes on site.' },
  { id: 'extra-labour', label: 'Additional labour', priceAud: 95, unit: 'per half hour', note: '' },
  { id: 'split-clean', label: 'Split-system clean', priceAud: 169, unit: 'first head', note: '$99 each additional head at the same address.' },
  { id: 'ducted-service', label: 'Ducted system service', priceAud: 289, unit: 'per system', note: 'Filters, return air, drain, zones and controller.' },
  { id: 'measure-up', label: 'Install measure-up and quote', priceAud: 0, unit: 'per visit', note: 'Free in core and extended zones.' },
];

export function servicePrice(id: string): ServicePrice {
  const price = servicePrices.find(entry => entry.id === id);
  if (!price) throw new Error(`servicePrices: missing referenced price "${id}"`);
  return price;
}
