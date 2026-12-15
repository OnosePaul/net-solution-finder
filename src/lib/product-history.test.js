import { describe, expect, test } from 'bun:test';
import { fieldLabel, formatValue, historySearchPattern, parseChanges } from './product-history';

describe('product change history', () => {
  test('names what was updated in plain words', () => {
    expect(fieldLabel('price')).toBe('Dashboard price');
    expect(fieldLabel('content.beforeYouBuy')).toBe('Before you buy');
    expect(fieldLabel('content.specs')).toBe('Specifications');
  });
  test('shows before and after values readably', () => {
    expect(formatValue('price', 540000)).toBe('₦540,000');
    expect(formatValue('price', null)).toBe('Standard price');
    expect(formatValue('hidden', true)).toBe('Hidden from the store');
    expect(formatValue('hidden', false)).toBe('Shown on the store');
    expect(formatValue('content.overview', null)).toBe('Original');
    expect(formatValue('content.specs', [{ label: 'Ports', value: '4' }])).toBe('Ports: 4');
    expect(formatValue('content.faqs', [{ q: 'Is it 5G?', a: 'Yes' }])).toBe('Is it 5G? — Yes');
    expect(formatValue('content.bestFor', ['Homes', 'Shops'])).toBe('Homes\nShops');
  });
  test('ignores malformed change records', () => {
    expect(parseChanges(null)).toEqual([]);
    expect(parseChanges([{ nope: 1 }, { field: 'price', before: null, after: 5000 }])).toEqual([{ field: 'price', before: null, after: 5000 }]);
  });
  test('search text cannot inject filter syntax', () => {
    expect(historySearchPattern('zte mu5001,)(')).toBe('%zte%mu5001%');
    expect(historySearchPattern('a')).toBeNull();
  });
});
