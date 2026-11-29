// Иконка 192×192 для поисковиков: Google просит квадрат со стороной, кратной 48 px.
import type { APIRoute } from 'astro';
import { iconPng } from '../lib/favicon';

export const GET: APIRoute = async () => {
  const png = await iconPng(192);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
