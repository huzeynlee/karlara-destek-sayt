import { dayByKey, occurrence } from '../../calendar/days.ts';
import type { PlanItem } from '../types.ts';
import { q1 } from './q1.ts';
import { q2 } from './q2.ts';
import { q3 } from './q3.ts';
import { q4 } from './q4.ts';

/** The whole year, January to December */
export const plan: PlanItem[] = [...q1, ...q2, ...q3, ...q4];

/** In UTC, like calendar/days.ts; a day past the month's end moves into the next month */
const iso = (year: number, month: number, day: number) => new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
const lastDay = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate();

/**
 * The item's date in one year, as YYYY-MM-DD. With an occasion: that day plus `offset`. Without: its month and day,
 * or the month's last day when the month is shorter. An occasion whose date for that year is not known yet falls on
 * the 15th of the item's month.
 */
export function planDate(item: PlanItem, year: number): string {
  if (item.occasion) {
    const day = dayByKey(item.occasion);
    const start = day && occurrence(day, year)?.start;
    if (!start) return iso(year, item.month, 15);
    const [y, m, d] = start.split('-').map(Number);
    return iso(y, m, d + (item.offset ?? 0));
  }
  return iso(year, item.month, Math.min(item.day ?? 15, lastDay(year, item.month)));
}
