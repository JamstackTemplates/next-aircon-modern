import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('both hero illustrations ship as compact WebP files', () => {
  const size = path => {
    const bytes = readFileSync(new URL(`../public/${path}`, import.meta.url));
    assert.equal(bytes.subarray(8, 12).toString('ascii'), 'WEBP', `${path} must be a WebP image`);
    assert.ok(statSync(new URL(`../public/${path}`, import.meta.url)).size < 400_000, `${path} should stay under 400 KB`);
    return bytes.length > 0;
  };
  assert.ok(size('hero-light.webp'));
  assert.ok(size('hero-dark.webp'));
});

test('the hero references both theme images through base-path-safe asset URLs', () => {
  const hero = read('components/home-layout.tsx');
  assert.match(hero, /asset\('\/hero-light\.webp'\)/);
  assert.match(hero, /asset\('\/hero-dark\.webp'\)/);
  const css = read('app/tailwind.input.css');
  assert.match(css, /:root\.dark \.hero-art \{ background-image: var\(--hero-dark\); \}/);
  assert.match(css, /:root:not\(\.light\) \.hero-art \{ background-image: var\(--hero-dark\); \}/);
});
