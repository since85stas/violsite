// robots.txt генерируется при сборке, чтобы адрес карты сайта учитывал домен и префикс.
// Тестовая сборка (STAGING=1) целиком закрыта от поисковиков, чтобы копия не конкурировала с живым сайтом.
// Важно: на GitHub Pages без своего домена поисковики читают robots.txt только с корня
// login.github.io, а не из /<репозиторий>/ — поэтому в тестовой сборке ещё и мета-тег noindex (Base.astro).
import type { APIRoute } from 'astro';
import { withBase } from '../lib/url';

export const GET: APIRoute = ({ site }) => {
  const body = import.meta.env.STAGING === '1'
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL(withBase('/sitemap-index.xml'), site)}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
