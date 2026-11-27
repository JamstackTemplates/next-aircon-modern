import type { Family } from './systems.ts';

export const electricalSafety = "If you smell burning, see smoke or water near electrics, switch the system off at the breaker and don't use it until it's checked.";

export type RepairSymptom = {
  id: string;
  /** Unique uppercase readout of up to eight characters. */
  code: string;
  symptom: string;
  likelyCauses: readonly string[];
  /** A homeowner check that requires no tools or panel removal. */
  checkFirst: string;
  families: readonly Family[];
  priority: 'prompt' | 'standard';
};

const both = ['split', 'ducted'] as const;

export const repairSymptoms: readonly RepairSymptom[] = [
  { id: 'not-cooling', code: 'NO-COOL', symptom: 'Running but not cooling', families: both, priority: 'prompt',
    likelyCauses: ['Clogged filter', 'Incorrect mode', 'Refrigerant fault'],
    checkFirst: 'Select Cool and set the temperature below the current room temperature.' },
  { id: 'not-heating', code: 'NO-HEAT', symptom: 'Running but not heating', families: both, priority: 'prompt',
    likelyCauses: ['A defrost cycle', 'Clogged filter', 'Outdoor-unit fault'],
    checkFirst: 'Select Heat and set the temperature above the room temperature. Allow a few minutes for warm air to start.' },
  { id: 'water-leak', code: 'LEAK', symptom: 'Water dripping from the indoor unit', families: both, priority: 'prompt',
    likelyCauses: ['Blocked condensate drain', 'Dirty filter freezing the coil'],
    checkFirst: 'Switch off. If it is safe, wipe up the water and note whether it drips in cooling, heating or both.' },
  { id: 'error-code', code: 'ERR', symptom: 'Flashing light or error code', families: both, priority: 'standard',
    likelyCauses: ['Sensor fault', 'Communication fault between units', 'Power interruption'],
    checkFirst: 'Write down the code exactly as shown, or note the sequence of flashes.' },
  { id: 'noisy', code: 'NOISE', symptom: 'Rattling, grinding or squealing', families: both, priority: 'standard',
    likelyCauses: ['Loose cover', 'Worn fan bearing', 'Debris near the outdoor fan'],
    checkFirst: 'Switch off and note whether the sound came from the indoor or outdoor unit.' },
  { id: 'bad-smell', code: 'ODOUR', symptom: 'Musty or burning smell', families: both, priority: 'prompt',
    likelyCauses: ['Moisture or buildup around the coil and drain', 'Overheating electrical component'],
    checkFirst: electricalSafety },
  { id: 'short-cycling', code: 'CYCLE', symptom: 'Switches on and off every few minutes', families: both, priority: 'standard',
    likelyCauses: ['Restricted airflow', 'Temperature-sensor fault', 'System oversized for the room'],
    checkFirst: 'Note how long it runs and whether this happens in both Heat and Cool.' },
  { id: 'iced-coil', code: 'ICE', symptom: 'Ice on pipes or the outdoor unit', families: both, priority: 'standard',
    likelyCauses: ['Normal frost during heating', 'Restricted airflow', 'Refrigerant fault'],
    checkFirst: 'Note the operating mode and where the ice appears. Leave the ice to melt without scraping it.' },
  { id: 'zone-dead', code: 'ZONE', symptom: 'One ducted zone gets no air', families: ['ducted'], priority: 'standard',
    likelyCauses: ['Zone switched off', 'Damper fault', 'Disconnected duct'],
    checkFirst: 'Check that the affected zone is enabled on the wall controller.' },
  { id: 'controller-dead', code: 'NO-SIG', symptom: 'Remote or wall controller unresponsive', families: both, priority: 'standard',
    likelyCauses: ['Flat remote batteries', 'Power interruption', 'Controller fault'],
    checkFirst: 'Fit fresh batteries if you have a handheld remote. For a wall controller, note whether the screen is blank.' },
];
