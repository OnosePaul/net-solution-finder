import { expect, test } from 'bun:test';
import { deliverStaffInvitation, staffInvitationSchema } from './staff-invitations';

test('invite registers the returned account with the chosen role', async () => {
  const grants = [];
  const input = staffInvitationSchema.parse({ email: ' Team@Example.com ', role: 'admin' });
  const result = await deliverStaffInvitation(input, {
    invite: async (email) => { expect(email).toBe('team@example.com'); return { userId: 'new-account', error: null }; },
    grant: async (...args) => { grants.push(args); return true; },
  });
  expect(grants).toEqual([['new-account', 'admin']]);
  expect(result.ok).toBe(true);
});
test('failed invitation never grants access', async () => {
  let granted = false;
  const result = await deliverStaffInvitation({ email: 'team@example.com', role: 'sales' }, {
    invite: async () => ({ userId: null, error: 'Unable to send' }),
    grant: async () => { granted = true; return true; },
  });
  expect(granted).toBe(false);
  expect(result.ok).toBe(false);
});
test('role failure reports partial success instead of claiming access', async () => {
  const result = await deliverStaffInvitation({ email: 'team@example.com', role: 'sales' }, {
    invite: async () => ({ userId: 'new-account', error: null }), grant: async () => false,
  });
  expect(result.ok).toBe(false);
  expect(result.message).toContain('role could not be saved');
});
test('invitation rejects unsupported roles', () => {
  expect(staffInvitationSchema.safeParse({ email: 'team@example.com', role: 'owner' }).success).toBe(false);
});