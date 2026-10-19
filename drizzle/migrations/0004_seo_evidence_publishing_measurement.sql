CREATE TABLE public.product_evidence (
 slug text PRIMARY KEY,
 mpn text,
 gtin text,
 specification_source text NOT NULL DEFAULT '',
 source_kind text NOT NULL DEFAULT 'manufacturer' CHECK (source_kind IN ('manufacturer','original_test')),
 reviewer text NOT NULL DEFAULT '',
 verified_on date,
 supplier_confirmed_on date,
 fulfilment text NOT NULL DEFAULT 'request' CHECK (fulfilment IN ('request','in_stock','available_to_order','out_of_stock')),
 primary_question text NOT NULL DEFAULT '',
 short_answer text NOT NULL DEFAULT '',
 conditions text NOT NULL DEFAULT '',
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.product_evidence TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.product_evidence TO authenticated;
GRANT ALL ON public.product_evidence TO service_role;
ALTER TABLE public.product_evidence ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public evidence reads" ON public.product_evidence FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Staff evidence management" ON public.product_evidence FOR ALL TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));
CREATE TRIGGER product_evidence_touch BEFORE UPDATE ON public.product_evidence FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TABLE public.seo_pages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 slug text UNIQUE NOT NULL CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND length(slug) <= 120),
 kind text NOT NULL DEFAULT 'collection' CHECK (kind IN ('collection','comparison')),
 title text NOT NULL DEFAULT '',
 description text NOT NULL DEFAULT '',
 primary_question text NOT NULL DEFAULT '',
 short_answer text NOT NULL DEFAULT '',
 conditions text NOT NULL DEFAULT '',
 source_url text NOT NULL DEFAULT '',
 reviewer text NOT NULL DEFAULT '',
 verified_on date,
 product_slugs text[] NOT NULL DEFAULT '{}',
 distinct_value boolean NOT NULL DEFAULT false,
 editorial_review boolean NOT NULL DEFAULT false,
 technical_review boolean NOT NULL DEFAULT false,
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.seo_pages TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.seo_pages TO authenticated;
GRANT ALL ON public.seo_pages TO service_role;
ALTER TABLE public.seo_pages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads approved pages" ON public.seo_pages FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "Staff page management" ON public.seo_pages FOR ALL TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));
CREATE FUNCTION public.check_seo_page() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.status = 'published' AND (length(trim(NEW.title)) < 5 OR length(trim(NEW.description)) < 20 OR length(trim(NEW.primary_question)) < 10 OR length(trim(NEW.short_answer)) < 40 OR length(trim(NEW.conditions)) < 10 OR NEW.source_url !~ '^https://' OR length(trim(NEW.reviewer)) < 2 OR NEW.verified_on IS NULL OR NEW.verified_on > current_date OR NOT NEW.distinct_value OR NOT NEW.editorial_review OR NOT NEW.technical_review OR cardinality(NEW.product_slugs) < 2 OR (NEW.kind = 'comparison' AND cardinality(NEW.product_slugs) <> 2)) THEN
 RAISE EXCEPTION 'Publication requires a distinct question, useful answer, conditions, HTTPS evidence, reviewer, verification date, two or more products and all reviews.';
 END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER seo_page_gate BEFORE INSERT OR UPDATE ON public.seo_pages FOR EACH ROW EXECUTE FUNCTION public.check_seo_page();
CREATE TRIGGER seo_pages_touch BEFORE UPDATE ON public.seo_pages FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TABLE public.commerce_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 event text NOT NULL CHECK (event IN ('page_view','whatsapp_clicked','add_to_cart','checkout_started','lead_saved')),
 path text NOT NULL CHECK (length(path) <= 250 AND path ~ '^/[^?]*$'),
 page_type text NOT NULL CHECK (page_type IN ('product','category','brand','guide','solution','collection','comparison','other')),
 channel text NOT NULL CHECK (channel IN ('search','ai','social','referral','direct')),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.commerce_events TO anon, authenticated;
GRANT SELECT ON public.commerce_events TO authenticated;
GRANT ALL ON public.commerce_events TO service_role;
ALTER TABLE public.commerce_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anonymous measurement insert" ON public.commerce_events FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Staff measurement read" ON public.commerce_events FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE INDEX commerce_events_created ON public.commerce_events(created_at);
CREATE TABLE public.ai_visibility_checks (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 question text NOT NULL CHECK (length(question) BETWEEN 10 AND 500),
 platform text NOT NULL CHECK (length(platform) BETWEEN 2 AND 80),
 checked_on date NOT NULL DEFAULT current_date,
 appeared boolean NOT NULL DEFAULT false,
 cited_url text NOT NULL DEFAULT '',
 accurate boolean NOT NULL DEFAULT false,
 notes text NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ai_visibility_checks TO authenticated;
GRANT ALL ON public.ai_visibility_checks TO service_role;
ALTER TABLE public.ai_visibility_checks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff AI measurement" ON public.ai_visibility_checks FOR ALL TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));