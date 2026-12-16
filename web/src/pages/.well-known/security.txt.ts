import type { APIRoute } from 'astro';
import { SITE } from '@config/site';

export const GET: APIRoute = ({ site }) => {
  const base = (site ? site.href : SITE.url).replace(/\/$/, '');
  const expires = new Date();
  expires.setUTCFullYear(expires.getUTCFullYear() + 1);

  const body = [
    `Contact: ${SITE.repoUrl}/issues`,
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: es, en',
    `Canonical: ${base}/.well-known/security.txt`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
