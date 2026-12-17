-- Digital reference checks.
-- Run once in the Supabase SQL Editor.
--
-- The referee never logs in — they fill the form out via a one-off link
-- containing the row's `token`. That link is served by a dedicated Edge
-- Function (reference-check-public) using the service-role key, so this
-- table itself has NO anonymous/public policies at all: only management
-- roles, from inside the authenticated app, can read or write it directly.

CREATE TABLE IF NOT EXISTS public.reference_checks (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id            uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  token               uuid NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  referee_name        text NOT NULL,
  referee_relationship text,
  referee_email       text,
  referee_phone       text,
  status              text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  answers             jsonb NOT NULL DEFAULT '{}',
  created_by          uuid REFERENCES public.profiles(id),
  created_at          timestamptz NOT NULL DEFAULT now(),
  completed_at        timestamptz
);

CREATE INDEX IF NOT EXISTS idx_reference_checks_staff ON public.reference_checks (staff_id);
CREATE INDEX IF NOT EXISTS idx_reference_checks_token ON public.reference_checks (token);

ALTER TABLE public.reference_checks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Management manage reference checks" ON public.reference_checks;
CREATE POLICY "Management manage reference checks"
  ON public.reference_checks FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')));

-- No policy at all for anon/authenticated-non-management — the referee's
-- link never talks to this table directly, only through the Edge Function
-- below, which uses the service-role key and so bypasses RLS entirely.
