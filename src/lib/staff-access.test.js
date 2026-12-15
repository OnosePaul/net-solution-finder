import { describe, expect, test } from 'bun:test';
import { staffAccessRequest, staffAccessError } from './staff-access';

describe('staff email selection', () => {
  test('adds the picked email with the chosen role', () => {
    expect(staffAccessRequest(' Staff@Example.com ', 'sales', true)).toEqual({ _email: 'staff@example.com', _role: 'sales', _grant: true });
  });
  test('does not treat an unregistered email as added staff', () => {
    expect(staffAccessError('no_account')).toContain('No account');
    expect(staffAccessError('ok')).toBeNull();
  });
  test('preserves the self-removal safeguard', () => {
    expect(staffAccessError('self')).toBe("You can't remove your own admin role.");
  });
  test('unknown responses cannot report successful access', () => {
    expect(staffAccessError(null)).toContain('not saved');
  });
});