// Программы и репертуар для страницы /concerts/ (src/data/repertoire.json).
// Пока свои списки пустые, на тестовом сайте (STAGING=1) и при разработке показывается пример
// из repertoire.sample.json — с пометкой «пример», чтобы было видно, как выглядит раздел. На живой сайт пример не попадает.
import own from '../data/repertoire.json';
import sample from '../data/repertoire.sample.json';
import type { Localized } from '../i18n/ui';

export interface Programme {
  title: Localized;
  lineup?: Localized;
  duration?: Localized;
  text?: Localized;
}

export interface RepertoireGroup {
  title: Localized;
  /** Выделить группу цветом (барокко) */
  highlight?: boolean;
  items: { composer: Localized; works: { ru: string[]; en: string[] } }[];
}

const preview = import.meta.env.DEV || import.meta.env.STAGING === '1';

const pickList = <T>(mine: T[], demo: T[]) =>
  mine.length > 0 ? { items: mine, sample: false } : preview ? { items: demo, sample: true } : { items: [] as T[], sample: false };

export const programmes = pickList(own.programmes as Programme[], sample.programmes as Programme[]);
export const repertoire = pickList(own.repertoire as RepertoireGroup[], sample.repertoire as RepertoireGroup[]);
