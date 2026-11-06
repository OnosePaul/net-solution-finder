import { createMiddleware } from '@tanstack/react-start';

// Preserve bearer attachment for every RPC, without parsing the account SDK
// during the initial rendering of pages that do not make server-function calls.
export const lazyAttachAuth = createMiddleware({ type: 'function' }).client(async ({ next }) => {
  const { supabase } = await import('@/integrations/supabase/client');
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});