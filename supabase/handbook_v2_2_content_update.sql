-- Flags the Coach Work Handbook update so the "New" banner/badge shows for
-- every coach until they open the handbook again. Run once in the Supabase
-- SQL Editor after the app has deployed the updated handbook page.
--
-- Safe to run even if the "flag new content" system (content_updates /
-- content_update_views tables) was never set up before — this creates it
-- first if needed.

CREATE TABLE IF NOT EXISTS public.content_updates (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_key  text NOT NULL,   -- e.g. 'handbook', 'leadership_course'
  version      text NOT NULL,   -- e.g. '2.2'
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

-- ── This round's update ──────────────────────────────────────────────────────

INSERT INTO public.content_updates (content_key, version, summary)
VALUES (
  'handbook',
  '2.2',
  'Role renamed to Area Lead, official clock-in now required, updated absence/cover and timesheet process, revised safeguarding contacts, and a new section on leaving Active School UK and protecting business interests.'
)
ON CONFLICT DO NOTHING;

-- ── Notify staff right now (one-off nudge; the in-app banner/badge is the lasting flag) ──
-- related_id is a uuid column, so it can't hold a content key — the content
-- is identified by a dedicated notification type instead.

INSERT INTO public.notifications (user_id, title, body, type, related_id, read)
SELECT id, 'Coach Handbook updated to v2.2', 'Role renamed to Area Lead, new clock-in requirement, and updated safeguarding and leaving/confidentiality guidance — open the handbook to see what''s changed.', 'content_update_handbook', NULL, false
FROM public.profiles
WHERE role IN ('director', 'operations_manager', 'operations_assistant', 'area_lead', 'senior_lead_coach', 'lead_coach', 'assistant_coach', 'junior_coach', 'outreach_worker', 'marketing_assistant', 'media_tech');
