/*
 * The dashboard's spring and faith days: the four Tuesdays before Novruz, Novruz, Ramazan, Qurban and 8 March.
 * Each scene is its own drawing in spring-<name>.tsx; colours and motion are in styles/season-spring.scss.
 */
import type { Themes } from '../types.ts';
import { Drift } from './spring-parts.tsx';
import { Novruz } from './spring-novruz.tsx';
import { Od } from './spring-od.tsx';
import { Qadinlar } from './spring-qadinlar.tsx';
import { Qurban } from './spring-qurban.tsx';
import { Ramazan } from './spring-ramazan.tsx';
import { Su } from './spring-su.tsx';
import { Torpaq } from './spring-torpaq.tsx';
import { Yel } from './spring-yel.tsx';

export const themes: Themes = {
  'su-cersenbe': { icon: '💧', Scene: Su, Ambient: () => <Drift day="su" count={12} /> },
  'od-cersenbe': { icon: '🔥', Scene: Od, Ambient: () => <Drift day="od" count={22} /> },
  'yel-cersenbe': { icon: '🍃', Scene: Yel, Ambient: () => <Drift day="yel" count={22} /> },
  'torpaq-cersenbe': { icon: '🌱', Scene: Torpaq, Ambient: () => <Drift day="torpaq" count={18} /> },
  novruz: { icon: '🌷', Scene: Novruz, Ambient: () => <Drift day="novruz" count={18} /> },
  ramazan: { icon: '🌙', Scene: Ramazan, Ambient: () => <Drift day="ramazan" count={16} /> },
  qurban: { icon: '🐏', Scene: Qurban },
  qadinlar: { icon: '💐', Scene: Qadinlar, Ambient: () => <Drift day="qadinlar" count={20} /> },
};
