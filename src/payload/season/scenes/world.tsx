/*
 * The "world" family of day themes: mourning and remembrance (20 January, Khojaly, 31 March, 27 September),
 * the Deaf community's days, and the days of language, children, learning, equality and volunteers.
 * Drawings: world-solemn, world-light, world-school and world-people, on the shared table world-kit.
 * Colours, placement and motion: app/(payload)/styles/season-world.scss. Solemn days have no Ambient layer.
 */
import type { Themes } from '../types.ts';
import { Drift } from './world-kit.tsx';
import { Esitme, IsareDilleri, KarlarHeftesi } from './world-light.tsx';
import { Elillik, Konulluler, SmallLantern, Usaqlar } from './world-people.tsx';
import { AnaDili, Bilik, FallingLeaf, FallingLetter, Muellim } from './world-school.tsx';
import { Anim, Soyqirim, Xocali, Yanvar20 } from './world-solemn.tsx';

export const themes: Themes = {
  yanvar20: { icon: '🕯️', Scene: Yanvar20 },
  xocali: { icon: '🕯️', Scene: Xocali },
  soyqirim: { icon: '🕯️', Scene: Soyqirim },
  anim: { icon: '🕯️', Scene: Anim },
  'ana-dili': { icon: '🔤', Scene: AnaDili, Ambient: () => <Drift count={16} kind="leaf">{(i) => <FallingLetter i={i} />}</Drift> },
  esitme: { icon: '🔆', Scene: Esitme, Ambient: () => <Drift count={12} kind="ring" /> },
  usaqlar: { icon: '🪁', Scene: Usaqlar, Ambient: () => <Drift count={18} kind="bubble" /> },
  bilik: { icon: '📚', Scene: Bilik, Ambient: () => <Drift count={16} kind="leaf">{(i) => <FallingLeaf i={i} />}</Drift> },
  'isare-dilleri': { icon: '💙', Scene: IsareDilleri, Ambient: () => <Drift count={24} kind="spark" /> },
  'karlar-heftesi': { icon: '🌍', Scene: KarlarHeftesi, Ambient: () => <Drift count={26} kind="star" /> },
  muellim: { icon: '💐', Scene: Muellim, Ambient: () => <Drift count={16} kind="petal" /> },
  elillik: { icon: '💜', Scene: Elillik, Ambient: () => <Drift count={22} kind="spark" /> },
  konulluler: { icon: '🏮', Scene: Konulluler, Ambient: () => <Drift count={12} kind="lantern">{() => <SmallLantern />}</Drift> },
};
