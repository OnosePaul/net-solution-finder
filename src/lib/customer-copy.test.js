import { describe, expect, test } from 'bun:test';
import { products } from '../data/catalog';
import { cleanCustomerText, importedFaqs, isSolar, isWifiOrSim, powerOnly, sentence, withImportedBlurb, withImportedCopy } from './customer-copy';
import { withEdit } from './seo-quality';
import { productCardSummary } from './product-card-summary';

const INTERNAL = /retrieved|corroborat|suffix-specific|catalogue|unit verification|\b(this|its|generic|catalogue) record\b|not verified|unverified|\blistings?\b|via supplier|import error|entitlements are/i;
const texts = (p) => [p.benefit, p.overview ?? '', p.problemSolved, p.whoFor, p.useCase ?? '', p.users, p.coverage, p.powerBackup, p.voltage, p.warranty, p.delivery, productCardSummary(p), ...p.bestFor, ...p.notIdealFor, ...p.beforeYouBuy, ...p.inBox, ...p.faqs.flatMap((f) => [f.q, f.a]), ...p.specs.flatMap((s) => [s.label, s.value])];

describe('customer-facing product wording', () => {
  test('no product text carries internal wording or a double full stop', () => {
    const bad = products.flatMap((p) => texts(p).filter((t) => INTERNAL.test(t) || /(?<!\.)\.\.(?!\.)/.test(t)).map((t) => `${p.slug}: ${t}`));
    expect(bad).toEqual([]);
  });
  test('builder phrases are rewritten for customers', () => {
    expect(cleanCustomerText('Solar charging stated in listing')).toBe('Solar charging');
    expect(cleanCustomerText('12 months (manufacturer, via supplier)')).toBe('12 months (manufacturer)');
    expect(cleanCustomerText('Recommended use: offices..')).toBe('Recommended use: offices.');
  });
  test('speed note is for WiFi and SIM products, solar note for solar products', () => {
    const by = (c) => products.find((p) => p.category === c);
    expect(isWifiOrSim(by('mifi'))).toBe(true);
    expect(isWifiOrSim(by('ethernet-cables'))).toBe(false);
    expect(isSolar(by('solar-panels'))).toBe(true);
    expect(isSolar({ category: 'ups-systems', tags: [], name: 'APC Back-UPS 650VA' })).toBe(false);
  });
  test('a coverage section with only power rows is titled Power', () => {
    expect(powerOnly([['Power input', '12V'], ['Power backup', 'UPS']])).toBe(true);
    expect(powerOnly([['Power input', '12V'], ['Realistic users', '10']])).toBe(false);
    expect(powerOnly([])).toBe(false);
  });
  test('delivery text ends with one full stop', () => {
    expect(sentence('Lagos: 1–2 working days.')).toBe('Lagos: 1–2 working days.');
    expect(sentence('12 months')).toBe('12 months.');
  });
  test('an imported description drives the intro, blurb and FAQs', () => {
    const p = products[0];
    const content = { overview: 'A compact router for a small flat. It has four ports.', bestFor: ['Small flats', 'Students'], inBox: ['Router', 'Adapter'] };
    const out = withImportedCopy(p, content);
    expect(out.importedIntro).toBe(true);
    expect(out.benefit).toBe('A compact router for a small flat. It has four ports.');
    expect(withImportedBlurb(p, content).summary).toBe(out.benefit);
    expect(out.faqs).toEqual([{ q: `What is ${p.name} best for?`, a: 'Small flats. Students.' }, { q: `What is included with ${p.name}?`, a: 'Router. Adapter.' }]);
    expect(importedFaqs(p, { overview: 'Only a description' })).toEqual([{ q: `What is ${p.name}?`, a: 'Only a description.' }]);
    expect(withImportedCopy(p, { bestFor: ['x'] })).toBe(p);
  });
  test('Best budget option is not shown when the price is hidden', () => {
    const p = products.find((x) => x.labels.includes('Best budget option'));
    expect(withEdit(p, { show_price: false }).labels).not.toContain('Best budget option');
    expect(withEdit(p, { show_price: true }).labels).toContain('Best budget option');
  });
});
