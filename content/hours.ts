import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const timeZone = config.timeZone ?? '';
export const openingSchedule = "Mo-Fr 07:30–17:00; Sa 08:00–12:00";
export const openingHours = parseOpeningHours(openingSchedule);
