CREATE TABLE public.ai_service_state (name text PRIMARY KEY, state text NOT NULL DEFAULT 'active', message text, updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.ai_service_state TO authenticated;
GRANT ALL ON public.ai_service_state TO service_role;
ALTER TABLE public.ai_service_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read AI service state" ON public.ai_service_state FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));