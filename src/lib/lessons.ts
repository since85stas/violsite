// Общее для блока уроков на главной и страницы /lessons/: формат цены и подстановки в тексты.
import { type Lang, pick } from '../i18n/ui';
import site from '../data/site.json';
import lessons from '../data/lessons.json';

export function formatPrice(lang: Lang, price: number, onRequest: string) {
  if (price <= 0) return onRequest;
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
}

// Город — в предложном падеже для «в Москве»: в site.json хранится именительный, поэтому здесь своя форма.
const cityIn: Record<string, string> = { 'Москва': 'Москве', 'Санкт-Петербург': 'Санкт-Петербурге' };

/** Подставляет {city} и {trial} (цена пробного урока) в тексты страницы уроков */
export function fillLessons(text: string, lang: Lang) {
  const city = pick(site.seo.city, lang);
  const trial = lessons.prices.find((p) => p.id === 'trial');
  return text
    .replaceAll('{city}', lang === 'ru' ? cityIn[city] ?? city : city)
    .replaceAll('{trial}', trial ? formatPrice(lang, trial.price, '') : '');
}
