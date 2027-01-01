/** The yearly social media plan: templates in code (payload/social/plan), copied into the panel's "Post planı" on request. */
export type Format = 'post' | 'carousel' | 'reel' | 'story';

/** What a post is about; keeps the month varied */
export type Pillar =
  | 'isare-dili' // Azerbaijani Sign Language, Jestdili.az (link to its videos; never describe or draw a sign)
  | 'maarif' // awareness: how to communicate, myths and facts
  | 'insan' // people and stories (only with their consent)
  | 'is' // the Association's projects, courses, events
  | 'terefdas' // partners and thanks
  | 'ozel-gun' // a special day (calendar/days.ts)
  | 'icma'; // community: questions, polls, calls to join

export type PlanItem = {
  /** Unique and stable, e.g. "03-novruz-post": month, subject, format. Re-adding a plan never doubles an item. */
  key: string;
  month: number;
  /** Day of the month. Items tied to a special day set `occasion` instead and take its date. */
  day?: number;
  /** Key in calendar/days.ts; `offset` in days (negative: before the day) */
  occasion?: string;
  offset?: number;
  format: Format;
  pillar: Pillar;
  /** Short working title for the list (Azerbaijani) */
  title: string;
  /** Ready-to-edit caption in Azerbaijani. Facts that are not known yet stay in [square brackets]. Stories: the text on the screens. */
  caption: string;
  /** What to show: photo, video, screens (Azerbaijani) */
  visual: string;
  /** Carousel slides or story screens, in order */
  steps?: string[];
  /** Without "#" */
  hashtags?: string[];
};
