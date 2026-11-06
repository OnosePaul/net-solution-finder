import { createServerFn } from '@tanstack/react-start';

export const publicCatalogueState = createServerFn({ method: 'GET' }).handler(async () => {
  const { readPublicCatalogueState } = await import('./catalogue-state.server');
  return readPublicCatalogueState();
});
