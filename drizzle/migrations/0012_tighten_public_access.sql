DROP POLICY IF EXISTS "Anonymous measurement insert" ON public.commerce_events;
CREATE POLICY "Validated measurement insert" ON public.commerce_events FOR INSERT TO anon, authenticated
WITH CHECK (
  event IN ('page_view','whatsapp_clicked','add_to_cart','checkout_started','lead_saved','guide_product_clicked')
  AND page_type IN ('product','category','brand','guide','solution','collection','comparison','other')
  AND channel IN ('direct','search','ai','social','referral')
  AND length(path) BETWEEN 1 AND 250 AND left(path,1) = '/'
  AND path NOT LIKE '/admin%' AND path NOT LIKE '/auth%'
);

DROP POLICY IF EXISTS "Anyone reads product overrides" ON public.product_overrides;
CREATE POLICY "Public reads catalogue overrides" ON public.product_overrides FOR SELECT TO anon
USING (slug IS NOT NULL AND length(slug) > 0);
CREATE POLICY "Signed-in reads catalogue overrides" ON public.product_overrides FOR SELECT TO authenticated
USING (slug IS NOT NULL AND length(slug) > 0);
REVOKE SELECT ON public.product_overrides FROM anon;
GRANT SELECT (slug, price, hidden, content, updated_at) ON public.product_overrides TO anon;

DROP POLICY IF EXISTS "Anyone reads product images" ON storage.objects;
CREATE POLICY "Staff read product images" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'product-images' AND (SELECT public.is_staff((SELECT auth.uid()))));