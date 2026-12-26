ALTER TABLE public.product_overrides
  ADD COLUMN show_price boolean NOT NULL DEFAULT true,
  ADD COLUMN noindex boolean NOT NULL DEFAULT false,
  ADD COLUMN redirect_to text,
  ADD COLUMN stock_status text;

ALTER TABLE public.product_overrides
  ADD CONSTRAINT product_overrides_stock_status_check CHECK (stock_status IS NULL OR stock_status IN ('in_stock', 'out_of_stock', 'on_request')),
  ADD CONSTRAINT product_overrides_redirect_check CHECK (redirect_to IS NULL OR (redirect_to <> slug AND redirect_to ~ '^[a-z0-9][a-z0-9-]{0,179}$'));

GRANT SELECT (show_price, noindex, redirect_to, stock_status) ON public.product_overrides TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.log_product_edit()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _blank jsonb := '{"hidden": false, "show_price": true, "noindex": false}'::jsonb;
  _old jsonb := CASE WHEN TG_OP = 'INSERT' THEN _blank ELSE to_jsonb(OLD) END;
  _new jsonb := CASE WHEN TG_OP = 'DELETE' THEN _blank ELSE to_jsonb(NEW) END;
  _oc jsonb;
  _nc jsonb;
  _changes jsonb := '[]'::jsonb;
  _k text;
  _uid uuid := auth.uid();
  _email text;
BEGIN
  _oc := CASE WHEN jsonb_typeof(_old->'content') = 'object' THEN _old->'content' ELSE '{}'::jsonb END;
  _nc := CASE WHEN jsonb_typeof(_new->'content') = 'object' THEN _new->'content' ELSE '{}'::jsonb END;
  FOREACH _k IN ARRAY ARRAY['price', 'hidden', 'note', 'show_price', 'noindex', 'redirect_to', 'stock_status'] LOOP
    IF coalesce(_old->_k, 'null'::jsonb) IS DISTINCT FROM coalesce(_new->_k, 'null'::jsonb) THEN
      _changes := _changes || jsonb_build_object('field', _k, 'before', coalesce(_old->_k, 'null'::jsonb), 'after', coalesce(_new->_k, 'null'::jsonb));
    END IF;
  END LOOP;
  FOR _k IN SELECT k FROM (SELECT jsonb_object_keys(_oc) AS k UNION SELECT jsonb_object_keys(_nc)) s ORDER BY k LOOP
    IF coalesce(_oc->_k, 'null'::jsonb) IS DISTINCT FROM coalesce(_nc->_k, 'null'::jsonb) THEN
      _changes := _changes || jsonb_build_object('field', 'content.' || _k, 'before', coalesce(_oc->_k, 'null'::jsonb), 'after', coalesce(_nc->_k, 'null'::jsonb));
    END IF;
  END LOOP;
  IF jsonb_array_length(_changes) = 0 THEN
    RETURN NULL;
  END IF;
  IF _uid IS NOT NULL THEN
    SELECT email INTO _email FROM auth.users WHERE id = _uid;
  END IF;
  INSERT INTO public.product_edit_log (slug, action, changes, staff_id, staff_email)
  VALUES (coalesce(_new->>'slug', _old->>'slug'), lower(TG_OP), _changes, _uid, _email);
  RETURN NULL;
END $function$;

CREATE TABLE public.product_import_backups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  staff_id uuid NOT NULL DEFAULT auth.uid(),
  staff_email text,
  file_name text NOT NULL DEFAULT '',
  product_count integer NOT NULL DEFAULT 0,
  change_count integer NOT NULL DEFAULT 0,
  csv text NOT NULL
);
CREATE INDEX product_import_backups_created_idx ON public.product_import_backups (created_at DESC);
GRANT SELECT, INSERT ON public.product_import_backups TO authenticated;
GRANT ALL ON public.product_import_backups TO service_role;
ALTER TABLE public.product_import_backups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read import backups" ON public.product_import_backups FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff add import backups" ON public.product_import_backups FOR INSERT TO authenticated WITH CHECK (public.is_staff(auth.uid()) AND staff_id = auth.uid());