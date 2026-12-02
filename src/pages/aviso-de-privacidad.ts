import type { APIRoute } from 'astro';
import approvedNotice from '../assets/aviso-de-privacidad-v1.1.pdf?inline';

export const prerender = false;

export const GET: APIRoute = () => {
  const prefix = 'data:application/pdf;base64,';
  if (!approvedNotice.startsWith(prefix)) throw new Error('AVISO_PDF_ASSET_INVALID');
  const bytes = Uint8Array.from(Buffer.from(approvedNotice.slice(prefix.length), 'base64'));
  return new Response(bytes, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="aviso-de-privacidad.pdf"',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
