/*
 * Dashboard themes of the state holidays (the contract: season/types.ts). Every day has a picture of its own; the
 * drawings are in state-flag-days, state-remembrance and state-people, their shared parts (the flag, clouds,
 * mountains, the light layer behind the page) in state-kit. Colours and motion: styles/season-state.scss.
 * The icon is a plain emoji; flag emoji are left out on purpose, Windows shows them as two letters.
 */
import type { Themes } from '../types.ts';
import { Bayraq, Berpa, Musteqillik, Qurtulus } from './state-flag-days';
import { Drift } from './state-kit';
import { Dircelis, Konstitusiya } from './state-people';
import { May9, Ordu, Zefer } from './state-remembrance';

export const themes: Themes = {
  may9: { icon: '🕊️', Scene: May9, Ambient: () => <Drift kind="feather" n={14} /> },
  musteqillik: { icon: '🌅', Scene: Musteqillik, Ambient: () => <Drift kind="spark" n={20} /> },
  qurtulus: { icon: '🌤️', Scene: Qurtulus, Ambient: () => <Drift kind="spark" n={16} /> },
  ordu: { icon: '🏔️', Scene: Ordu },
  berpa: { icon: '🍂', Scene: Berpa, Ambient: () => <Drift kind="leaf" n={16} /> },
  zefer: { icon: '🌸', Scene: Zefer, Ambient: () => <Drift kind="petal" n={20} /> },
  bayraq: { icon: '🌟', Scene: Bayraq, Ambient: () => <Drift kind="paper" n={24} /> },
  konstitusiya: { icon: '⚖️', Scene: Konstitusiya, Ambient: () => <Drift kind="spark" n={18} /> },
  dircelis: { icon: '✨', Scene: Dircelis, Ambient: () => <Drift kind="spark" n={22} /> },
};
