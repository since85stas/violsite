// Общее для блока уроков на главной и страницы /lessons/: формат цены и подстановки в тексты.
import { type Lang, pick } from '../i18n/ui';
import site from '../data/site.json';
import lessons from '../data/lessons.json';

export function formatPrice(lang: Lang, price: number, onRequest: string) {
  if (price <= 0) return onRequest;
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
}

/** Города очных уроков для разметки schema.org (areaServed) */
export const servedCities = (lang: Lang) => site.seo.cities.map((c) => ({ '@type': 'City', name: pick(c, lang) }));

/**
 * Подставляет в тексты страниц уроков (site.json → seo.cities, форма «в …»):
 * {city} — через запятую: «в Раменском, Москве и онлайн»;
 * {cityAnd} — через «и»: «в Раменском и Москве»;
 * {trial} — цену пробного урока.
 */
export function fillLessons(text: string, lang: Lang) {
  const names = site.seo.cities.map((c) => pick(c.in, lang));
  const and = lang === 'ru' ? ' и ' : ' and ';
  const cityAnd = names.length > 1 ? names.slice(0, -1).join(', ') + and + names[names.length - 1] : names.join('');
  const trial = lessons.prices.find((p) => p.id === 'trial');
  return text
    .replaceAll('{cityAnd}', cityAnd)
    .replaceAll('{city}', names.join(', '))
    .replaceAll('{trial}', trial ? formatPrice(lang, trial.price, '') : '');
}
