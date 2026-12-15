CREATE OR REPLACE FUNCTION public.search_staff_accounts(_search text)
RETURNS TABLE (user_id uuid, email text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Forbidden' USING ERRCODE = '42501';
  END IF;
  IF length(trim(coalesce(_search, ''))) < 2 THEN RETURN; END IF;
  RETURN QUERY
    SELECT u.id, u.email::text
    FROM auth.users u
    WHERE u.deleted_at IS NULL AND u.email IS NOT NULL
      AND strpos(lower(u.email), lower(left(trim(_search), 254))) > 0
    ORDER BY lower(u.email), u.id
    LIMIT 20;
END;
$$;
REVOKE ALL ON FUNCTION public.search_staff_accounts(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.search_staff_accounts(text) TO authenticated;