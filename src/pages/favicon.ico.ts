// favicon.ico в корне сайта: Яндекс и Google ищут иконку для сниппета в первую очередь здесь.
import type { APIRoute } from 'astro';
import { faviconIco } from '../lib/favicon';

export const GET: APIRoute = async () => {
  const ico = await faviconIco([16, 32, 48]);
  return new Response(new Uint8Array(ico), { headers: { 'Content-Type': 'image/x-icon' } });
};
