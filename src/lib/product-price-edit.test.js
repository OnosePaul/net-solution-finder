import { describe, expect, test } from 'bun:test';
import { parseProductPrice } from './product-price-edit';

describe('staff price updates', () => {
  test('rounds updates to the nearest thousand naira', () => {
    expect(parseProductPrice('125499')).toBe(125000);
    expect(parseProductPrice('125500')).toBe(126000);
  });
  test('clearing an update restores the standard price', () => {
    expect(parseProductPrice('  ')).toBeNull();
  });
  test('rejects invalid, negative and zero prices', () => {
    for (const input of ['abc', 'Infinity', '-1000', '0']) expect(() => parseProductPrice(input)).toThrow();
  });
});