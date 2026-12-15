CREATE TABLE public.product_edit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL,
  action text NOT NULL,
  changes jsonb NOT NULL DEFAULT '[]'::jsonb,
  staff_id uuid,
  staff_email text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX product_edit_log_created_idx ON public.product_edit_log (created_at DESC, id);
CREATE INDEX product_edit_log_slug_idx ON public.product_edit_log (slug);
GRANT SELECT ON public.product_edit_log TO authenticated;
GRANT ALL ON public.product_edit_log TO service_role;
ALTER TABLE public.product_edit_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read product edit history" ON public.product_edit_log FOR SELECT TO authenticated
USING (public.has_role((SELECT auth.uid()), 'admin'::public.app_role));

CREATE OR REPLACE FUNCTION public.log_product_edit()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _old jsonb := CASE WHEN TG_OP = 'INSERT' THEN '{"hidden": false}'::jsonb ELSE to_jsonb(OLD) END;
  _new jsonb := CASE WHEN TG_OP = 'DELETE' THEN '{"hidden": false}'::jsonb ELSE to_jsonb(NEW) END;
  _oc jsonb;
  _nc jsonb;
  _changes jsonb := '[]'::jsonb;
  _k text;
  _uid uuid := auth.uid();
  _email text;
BEGIN
  _oc := CASE WHEN jsonb_typeof(_old->'content') = 'object' THEN _old->'content' ELSE '{}'::jsonb END;
  _nc := CASE WHEN jsonb_typeof(_new->'content') = 'object' THEN _new->'content' ELSE '{}'::jsonb END;
  FOREACH _k IN ARRAY ARRAY['price', 'hidden', 'note'] LOOP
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
END $$;
REVOKE EXECUTE ON FUNCTION public.log_product_edit() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER product_overrides_edit_log
AFTER INSERT OR UPDATE OR DELETE ON public.product_overrides
FOR EACH ROW EXECUTE FUNCTION public.log_product_edit();