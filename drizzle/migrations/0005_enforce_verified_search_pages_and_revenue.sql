CREATE OR REPLACE FUNCTION public.check_seo_page() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.status = 'published' THEN
  IF length(trim(NEW.title)) < 5 OR length(trim(NEW.description)) < 20 OR length(trim(NEW.primary_question)) < 10 OR length(trim(NEW.short_answer)) < 40 OR length(trim(NEW.conditions)) < 10 OR NEW.source_url !~ '^https://' OR length(trim(NEW.reviewer)) < 2 OR NEW.verified_on IS NULL OR NEW.verified_on > current_date OR NOT NEW.distinct_value OR NOT NEW.editorial_review OR NOT NEW.technical_review OR cardinality(NEW.product_slugs) < 2 OR (NEW.kind = 'comparison' AND cardinality(NEW.product_slugs) <> 2) THEN
   RAISE EXCEPTION 'Publication requires a distinct question, useful answer, conditions, HTTPS evidence, reviewer, verification date and all reviews.';
  END IF;
  IF (SELECT count(DISTINCT slug) FROM unnest(NEW.product_slugs) AS slug) <> cardinality(NEW.product_slugs) THEN RAISE EXCEPTION 'Selected products must be distinct'; END IF;
  IF EXISTS (SELECT 1 FROM unnest(NEW.product_slugs) AS chosen(slug) WHERE NOT EXISTS (SELECT 1 FROM public.product_evidence e WHERE e.slug = chosen.slug AND e.specification_source ~ '^https://' AND length(trim(e.reviewer)) >= 2 AND e.verified_on IS NOT NULL AND e.verified_on <= current_date)) THEN
   RAISE EXCEPTION 'Every selected product needs verified specification evidence before publication';
  END IF;
 END IF;
 RETURN NEW;
END $$;
ALTER TABLE public.leads ADD COLUMN confirmed_revenue numeric NOT NULL DEFAULT 0 CHECK (confirmed_revenue >= 0);
ALTER TABLE public.leads ADD COLUMN revenue_confirmed_on date;
CREATE FUNCTION public.check_lead_revenue() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF TG_OP = 'INSERT' AND (NEW.confirmed_revenue <> 0 OR NEW.revenue_confirmed_on IS NOT NULL) THEN RAISE EXCEPTION 'New enquiries cannot declare confirmed revenue'; END IF;
 IF TG_OP = 'UPDATE' AND (NEW.confirmed_revenue IS DISTINCT FROM OLD.confirmed_revenue OR NEW.revenue_confirmed_on IS DISTINCT FROM OLD.revenue_confirmed_on) AND NOT public.is_staff(auth.uid()) THEN RAISE EXCEPTION 'Only staff can confirm revenue'; END IF;
 IF NEW.confirmed_revenue > 0 AND (NEW.revenue_confirmed_on IS NULL OR NEW.revenue_confirmed_on > current_date) THEN RAISE EXCEPTION 'Confirmed revenue requires a valid confirmation date'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER lead_revenue_guard BEFORE INSERT OR UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION public.check_lead_revenue();