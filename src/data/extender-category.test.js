import { test, expect } from 'bun:test';
import { productsInCategory, productBySlug } from './catalog';

test('USB WiFi adapters are not WiFi coverage extenders', () => {
  expect(productBySlug('tp-link-archer-t3u')?.category).toBe('wifi-adapters');
  expect(productsInCategory('wifi-extenders').map(p => p.slug)).not.toContain('tp-link-archer-t3u');
});

test('wired powerline kits are not WiFi repeaters', () => {
  expect(productBySlug('tp-link-tl-pa7017-kit')?.category).toBe('powerline-adapters');
  expect(productsInCategory('wifi-extenders').map(p => p.slug)).not.toContain('tp-link-tl-pa7017-kit');
});