-- Generic "flag new content" system, for anything in the app that gets
-- updated from time to time (handbook, courses, etc.) and should be
-- flagged to staff until they've actually looked at it.

CREATE TABLE IF NOT EXISTS public.content_updates (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_key  text NOT NULL,   -- e.g. 'handbook', 'leadership_course'
  version      text NOT NULL,   -- e.g. '2.0'
  summary      text NOT NULL,   -- shown in the banner/notification
  published_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_content_updates_key ON public.content_updates (content_key, published_at DESC);

ALTER TABLE public.content_updates ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Staff read content updates" ON public.content_updates;
CREATE POLICY "Staff read content updates"
  ON public.content_updates FOR SELECT
  USING (auth.role() = 'authenticated');
DROP POLICY IF EXISTS "Admins manage content updates" ON public.content_updates;
CREATE POLICY "Admins manage content updates"
  ON public.content_updates FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager')))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager')));

-- Per-user "have you seen the latest version of this" tracker
CREATE TABLE IF NOT EXISTS public.content_update_views (
  user_id          uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content_key      text NOT NULL,
  last_seen_version text NOT NULL,
  seen_at          timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, content_key)
);

ALTER TABLE public.content_update_views ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage their own content views" ON public.content_update_views;
CREATE POLICY "Users manage their own content views"
  ON public.content_update_views FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- ── Seed this round's updates ────────────────────────────────────────────────

INSERT INTO public.content_updates (content_key, version, summary) VALUES
  ('handbook', '2.0', 'Updated to v2.0 (Sept 2026) — new Allergy & Anaphylaxis training requirements, Alternative Collection protocol, and expanded safeguarding guidance.'),
  ('leadership_course', '2', 'New Module 8 added: Representing the Business — bookings, renewals, and protecting ASO''s reputation.')
ON CONFLICT DO NOTHING;

-- ── Notify staff right now (one-off nudge; the in-app banner/badge is the lasting flag) ──
-- related_id is a uuid column, so it can't hold a content key — the content
-- is identified by a dedicated notification type instead.

INSERT INTO public.notifications (user_id, title, body, type, related_id, read)
SELECT id, 'Coach Handbook updated to v2.0', 'New allergy/anaphylaxis training requirements and safeguarding updates — open the handbook to see what''s changed.', 'content_update_handbook', NULL, false
FROM public.profiles
WHERE role IN ('director', 'operations_manager', 'operations_assistant', 'area_lead', 'senior_lead_coach', 'lead_coach', 'assistant_coach', 'junior_coach', 'outreach_worker', 'marketing_assistant', 'media_tech');

INSERT INTO public.notifications (user_id, title, body, type, related_id, read)
SELECT id, 'New content in your Leadership Course', 'Module 8: Representing the Business has been added — open the course to complete it.', 'content_update_course', NULL, false
FROM public.profiles
WHERE role = 'lead_coach';
