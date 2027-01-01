import type { ComponentType } from 'react';

/** What a theme draws. Colours and placement live in app/(payload)/styles/season-*.scss. */
export type Theme = {
  /** In front of the greeting line, e.g. "🌷" */
  icon: string;
  /** Decoration inside the dashboard's welcome card. Rendered in an aria-hidden, absolutely placed layer that fills the card. */
  Scene: ComponentType;
  /** Optional layer behind the whole dashboard (like the New Year snow). Never on solemn days. */
  Ambient?: ComponentType;
};
/** By day key (calendar/days.ts) */
export type Themes = Record<string, Theme>;
