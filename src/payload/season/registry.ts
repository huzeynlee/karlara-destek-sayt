import type { Theme, Themes } from './types.ts';

/** Which file draws which day; each file is downloaded only when one of its days is shown */
const families: { keys: string[]; load: () => Promise<{ themes: Themes }> }[] = [
  { keys: ['su-cersenbe', 'od-cersenbe', 'yel-cersenbe', 'torpaq-cersenbe', 'novruz', 'ramazan', 'qurban', 'qadinlar'], load: () => import('./scenes/spring') },
  { keys: ['may9', 'musteqillik', 'qurtulus', 'ordu', 'berpa', 'zefer', 'bayraq', 'konstitusiya', 'dircelis'], load: () => import('./scenes/state') },
  {
    keys: ['yanvar20', 'xocali', 'soyqirim', 'anim', 'ana-dili', 'esitme', 'usaqlar', 'bilik', 'isare-dilleri', 'karlar-heftesi', 'muellim', 'elillik', 'konulluler'],
    load: () => import('./scenes/world'),
  },
];

export async function loadTheme(key: string): Promise<Theme | undefined> {
  const family = families.find((f) => f.keys.includes(key));
  return family ? (await family.load()).themes[key] : undefined;
}
