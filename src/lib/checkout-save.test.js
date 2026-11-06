import { expect, test } from 'bun:test';
import { saveCheckoutOrder } from './checkout-save';

test('success and cart clearing wait for confirmed persistence', async () => {
  let resolve;
  const pending = new Promise(r => { resolve = r; });
  const cart = ['MR600']; let success = false;
  const result = saveCheckoutOrder(() => pending, () => { success = true; cart.length = 0; });
  expect(success).toBe(false); expect(cart).toEqual(['MR600']);
  resolve(true);
  expect(await result).toBe(true); expect(success).toBe(true); expect(cart).toEqual([]);
});

test('failed persistence preserves cart and permits a successful retry', async () => {
  const cart = ['MR600']; let successes = 0;
  const confirmed = () => { successes++; cart.length = 0; };
  expect(await saveCheckoutOrder(async () => false, confirmed)).toBe(false);
  expect(cart).toEqual(['MR600']); expect(successes).toBe(0);
  expect(await saveCheckoutOrder(async () => true, confirmed)).toBe(true);
  expect(cart).toEqual([]); expect(successes).toBe(1);
});

test('a rejected save is a retryable failure without success effects', async () => {
  let effects = 0;
  expect(await saveCheckoutOrder(async () => { throw new Error('Network failure'); }, () => effects++)).toBe(false);
  expect(effects).toBe(0);
});