import { describe, expect, test } from 'bun:test';
import { applyContent, sanitizeContent } from './product-content';

const base = { slug: 'x', name: 'Old', price: 1000, specs: [{ label: 'A', value: '1' }], faqs: [], bestFor: ['a'] };

describe('admin product content', () => {
  test('saved edits replace the page sections', () => {
    const p = applyContent(base, { name: 'New name', bestFor: ['Homes'], faqs: [{ q: 'Q?', a: 'A.' }] });
    expect(p.name).toBe('New name');
    expect(p.bestFor).toEqual(['Homes']);
    expect(p.faqs).toEqual([{ q: 'Q?', a: 'A.' }]);
  });
  test('edits cannot change price or slug', () => {
    const p = applyContent(base, { price: 5, slug: 'y' });
    expect(p.price).toBe(1000);
    expect(p.slug).toBe('x');
  });
  test('blank fields keep the original content', () => {
    expect(applyContent(base, { name: '  ' }).name).toBe('Old');
    expect(sanitizeContent({ specs: [{ label: '', value: 'v' }] }).specs).toEqual([]);
  });
});
