import type { Range } from './systems.ts';

export type Coverage = 'core' | 'extended' | 'quotes-only';

export const coverageLabels: Record<Coverage, string> = {
  core: 'Core', extended: 'Extended', 'quotes-only': 'Quotes only',
};

export type ServiceArea = {
  /** Stable district table anchor and schematic map reference. */
  id: string;
  name: string;
  state: string;
  travelSurchargeAud: number;
  suburbs: readonly string[];
} & ({ coverage: 'core' | 'extended'; usualRepairLeadDays: Range }
  | { coverage: 'quotes-only'; usualRepairLeadDays?: never });

// Setup disables the sample districts when the business name or service area changes.
export const showDistrictDetails: boolean = true;
export const serviceAreas: readonly ServiceArea[] = showDistrictDetails ? [
  { id: 'inner-north', name: 'Inner North', state: 'ACT', coverage: 'core', travelSurchargeAud: 0, usualRepairLeadDays: [1, 2],
    suburbs: ['Braddon', 'Turner', 'Ainslie', 'Dickson', 'Lyneham', "O'Connor", 'Watson', 'Downer'] },
  { id: 'inner-south', name: 'Inner South', state: 'ACT', coverage: 'core', travelSurchargeAud: 0, usualRepairLeadDays: [1, 2],
    suburbs: ['Kingston', 'Griffith', 'Narrabundah', 'Red Hill', 'Deakin', 'Yarralumla', 'Forrest', 'Barton'] },
  { id: 'woden-weston', name: 'Woden & Weston', state: 'ACT', coverage: 'core', travelSurchargeAud: 0, usualRepairLeadDays: [1, 2],
    suburbs: ['Phillip', 'Curtin', 'Chifley', 'Garran', 'Weston', 'Holder', 'Duffy', 'Rivett'] },
  { id: 'belconnen', name: 'Belconnen', state: 'ACT', coverage: 'core', travelSurchargeAud: 0, usualRepairLeadDays: [1, 3],
    suburbs: ['Belconnen', 'Bruce', 'Macquarie', 'Page', 'Hawker', 'Scullin', 'Florey', 'Kaleen'] },
  { id: 'gungahlin', name: 'Gungahlin', state: 'ACT', coverage: 'core', travelSurchargeAud: 0, usualRepairLeadDays: [1, 3],
    suburbs: ['Gungahlin', 'Franklin', 'Harrison', 'Casey', 'Ngunnawal', 'Amaroo', 'Forde', 'Throsby'] },
  { id: 'tuggeranong', name: 'Tuggeranong', state: 'ACT', coverage: 'core', travelSurchargeAud: 0, usualRepairLeadDays: [2, 3],
    suburbs: ['Greenway', 'Kambah', 'Wanniassa', 'Calwell', 'Gordon', 'Monash', 'Bonython', 'Isabella Plains'] },
  { id: 'molonglo', name: 'Molonglo', state: 'ACT', coverage: 'extended', travelSurchargeAud: 25, usualRepairLeadDays: [2, 3],
    suburbs: ['Coombs', 'Wright', 'Denman Prospect', 'Whitlam'] },
  { id: 'queanbeyan', name: 'Queanbeyan', state: 'NSW', coverage: 'extended', travelSurchargeAud: 40, usualRepairLeadDays: [2, 4],
    suburbs: ['Queanbeyan', 'Crestwood', 'Karabar', 'Jerrabomberra', 'Googong'] },
  { id: 'surrounds', name: 'Surrounds', state: 'NSW', coverage: 'quotes-only', travelSurchargeAud: 80,
    suburbs: ['Bungendore', 'Murrumbateman', 'Yass', 'Sutton'] },
] : [];
