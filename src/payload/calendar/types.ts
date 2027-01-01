/** Special days shared by the admin panel's themes (payload/season) and its social media plan (payload/social). */
export type Lang = 'az' | 'en' | 'ru';
export type Text = Record<Lang, string>;

/** festive: a holiday, greet it. solemn: a day of mourning or remembrance, never a greeting, no playful motion. awareness: an international day. */
export type Tone = 'festive' | 'solemn' | 'awareness';

/** When a day falls. Months are 1-12; every range includes its last day; dates are calendar days, no time zone. */
export type Rule =
  | { kind: 'fixed'; month: number; day: number; endMonth?: number; endDay?: number }
  /** nth weekday of a month: weekday 0 = Sunday … 6 = Saturday; nth 1-4, or -1 for the last one */
  | { kind: 'weekday'; month: number; weekday: number; nth: 1 | 2 | 3 | 4 | -1 }
  /** The full week (Monday to Sunday) that ends on the last Sunday of the month */
  | { kind: 'lastWeek'; month: number }
  /** The Tuesdays before Novruz (20 March): 4 = the first one (Su), 1 = the last one (Torpaq) */
  | { kind: 'novruzTuesday'; before: 1 | 2 | 3 | 4 }
  /** Moving days, by year: [first day, last day] as YYYY-MM-DD */
  | { kind: 'table'; dates: Record<number, [string, string]> };

export type SpecialDay = {
  key: string;
  rule: Rule;
  tone: Tone;
  name: Text;
  /** One line for the dashboard's welcome card on the day itself. Solemn days: respectful, no "mübarək". */
  greeting: Text;
  /** One factual sentence for editors: what the day is and since when */
  about: Text;
  /** Official non-working day in Azerbaijan */
  dayOff?: boolean;
  /** Dates are set each year by an official decision or the moon: the panel says "check the date" */
  moving?: boolean;
  /** The panel has its own look for this day (payload/season); without it the day is only in the plan and reminders */
  themed: boolean;
  /** Pages the facts come from */
  sources: string[];
};

/** One day in one year */
export type Occurrence = { day: SpecialDay; start: string; end: string };
