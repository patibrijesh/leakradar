// Text helpers for the Worklist screen.
import type { Lead } from '../../lib/types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Timeline label for `tH` hours before the 09:14 scan on Tue 2 Dec 2026. */
export function timeLabel(tH: number): string {
  const d = new Date(2026, 11, 2, 9, 14);
  d.setHours(d.getHours() - tH);
  const day = DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()];
  return tH === 0 ? 'Now · ' + day : day + ' ' + String(d.getHours()).padStart(2, '0') + ':00';
}

/** Draft supply-interruption SMS for the properties in a lead's shutdown zone. */
export const noticeText = (l: Lead): string =>
  `Kennington Water: we need to repair a water main on ${l.street}. Your supply will be off today from 10:00 to about 14:00. Water may be cloudy afterwards; run the cold tap until clear. Bottled water: call 020 7946 0000. Ref ${l.id}`;
