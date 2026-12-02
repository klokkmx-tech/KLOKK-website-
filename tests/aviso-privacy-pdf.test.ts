import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { GET, prerender } from '../src/pages/aviso-de-privacidad';

const expected = '58575c2c55ab0c73fc0ecf72b79fea1cb5172fdf13049f01d6ad821cb7d1aefa';
const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');

it('serves the approved PDF bytes with an inline PDF content type', async () => {
  expect(prerender).toBe(false);
  const response = await GET({} as never);
  const body = new Uint8Array(await response.arrayBuffer());
  const approved = readFileSync(new URL('../src/assets/aviso-de-privacidad-v1.1.pdf', import.meta.url));
  expect(response.status).toBe(200);
  expect(response.headers.get('content-type')).toBe('application/pdf');
  expect(response.headers.get('content-disposition')).toMatch(/^inline/);
  expect(response.headers.get('x-content-type-options')).toBe('nosniff');
  expect(Buffer.from(body).equals(approved)).toBe(true);
  expect(sha(body)).toBe(expected);
});
