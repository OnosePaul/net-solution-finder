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

for (const slug of ['tenda-u9', 'mercusys-mu6h']) {
  test(`${slug} belongs with computer adapters, not repeaters`, () => {
    expect(productBySlug(slug)?.category).toBe('wifi-adapters');
    expect(productsInCategory('wifi-extenders').map(p => p.slug)).not.toContain(slug);
  });
}

for (const slug of ['tp-link-pa7017', 'tp-link-pg2400p']) {
  test(`${slug} belongs with powerline networking`, () => {
    expect(productBySlug(slug)?.category).toBe('powerline-adapters');
    expect(productsInCategory('wifi-extenders').map(p => p.slug)).not.toContain(slug);
  });
}

test('extender catalogue contains neither USB adapters nor powerline models', () => {
  expect(productsInCategory('wifi-extenders').filter(p => /usb.*adapter|powerline|\bPA7017\b|\bPG2400P\b/i.test(p.name))).toEqual([]);
  expect(productsInCategory('wifi-extenders').map(p => p.slug)).toContain('tp-link-re305');
});