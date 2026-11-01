CREATE TABLE public.ai_solution_conversations (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), access_hash text NOT NULL, adviser text NOT NULL DEFAULT 'internet', country text NOT NULL DEFAULT 'NG', budget numeric, messages jsonb NOT NULL DEFAULT '[]'::jsonb, status text NOT NULL DEFAULT 'active', error text, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.ai_solution_conversations TO authenticated;
GRANT ALL ON public.ai_solution_conversations TO service_role;
ALTER TABLE public.ai_solution_conversations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read AI conversations" ON public.ai_solution_conversations FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE INDEX ai_solution_conversations_updated_idx ON public.ai_solution_conversations(updated_at DESC);