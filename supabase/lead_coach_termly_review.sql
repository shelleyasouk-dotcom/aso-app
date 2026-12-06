-- Lead Coach Termly Review
-- Run once in the Supabase SQL Editor.

-- ── Main review (one per coach per term) ────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.lead_coach_reviews (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  coach_id          uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  academic_year     text NOT NULL,
  semester_number   integer NOT NULL,
  status            text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'submitted')),

  -- Each section's answers are stored as JSON — the question set can change
  -- over time without a schema migration, and a section is just "whatever
  -- was answered", which is all the dashboard and detail view need.
  section_experience   jsonb NOT NULL DEFAULT '{}',
  section_team         jsonb NOT NULL DEFAULT '{}',
  section_development  jsonb NOT NULL DEFAULT '{}',
  section_curriculum   jsonb NOT NULL DEFAULT '{}',
  section_safety       jsonb NOT NULL DEFAULT '{}',
  section_relationships jsonb NOT NULL DEFAULT '{}',
  section_management   jsonb NOT NULL DEFAULT '{}',
  section_app          jsonb NOT NULL DEFAULT '{}',
  section_retention    jsonb NOT NULL DEFAULT '{}',
  section_development2 jsonb NOT NULL DEFAULT '{}', -- "Future development" (section 11)
  section_feedback     jsonb NOT NULL DEFAULT '{}',

  -- Quick-filter flags, computed at save time from the answers above — so
  -- the management dashboard can filter/sort without parsing JSON every time.
  flag_safety_concern     boolean NOT NULL DEFAULT false,
  flag_low_confidence     boolean NOT NULL DEFAULT false,
  flag_considering_leaving boolean NOT NULL DEFAULT false,
  flag_wants_meeting      boolean NOT NULL DEFAULT false,

  submitted_at      timestamptz,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now(),

  UNIQUE (coach_id, academic_year, semester_number)
);

CREATE INDEX IF NOT EXISTS idx_lead_coach_reviews_coach ON public.lead_coach_reviews (coach_id);
CREATE INDEX IF NOT EXISTS idx_lead_coach_reviews_term ON public.lead_coach_reviews (academic_year, semester_number);

-- ── Per-school section (Section 2 — "Your classes") ─────────────────────────

CREATE TABLE IF NOT EXISTS public.lead_coach_review_schools (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id   uuid NOT NULL REFERENCES public.lead_coach_reviews(id) ON DELETE CASCADE,
  school_id   uuid NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  answers     jsonb NOT NULL DEFAULT '{}',
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (review_id, school_id)
);

CREATE INDEX IF NOT EXISTS idx_lead_coach_review_schools_review ON public.lead_coach_review_schools (review_id);
CREATE INDEX IF NOT EXISTS idx_lead_coach_review_schools_school ON public.lead_coach_review_schools (school_id);

-- ── Management action tracking ───────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.lead_coach_review_actions (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id           uuid REFERENCES public.lead_coach_reviews(id) ON DELETE CASCADE,
  concern             text NOT NULL,
  agreed_action       text,
  responsible_id      uuid REFERENCES public.profiles(id),
  responsible_text    text,
  target_date         date,
  follow_up_date      date,
  status              text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'done')),
  confidential_notes  text,
  created_by          uuid REFERENCES public.profiles(id),
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lead_coach_review_actions_review ON public.lead_coach_review_actions (review_id);

-- ── Row Level Security ───────────────────────────────────────────────────────

ALTER TABLE public.lead_coach_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_coach_review_schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_coach_review_actions ENABLE ROW LEVEL SECURITY;

-- Coaches manage their own review (draft or submitted — editing after
-- submission is a UI decision, not an RLS one)
DROP POLICY IF EXISTS "Coaches manage own review" ON public.lead_coach_reviews;
CREATE POLICY "Coaches manage own review"
  ON public.lead_coach_reviews FOR ALL
  USING (coach_id = auth.uid())
  WITH CHECK (coach_id = auth.uid());

-- Management can read and manage every review
DROP POLICY IF EXISTS "Management read all reviews" ON public.lead_coach_reviews;
CREATE POLICY "Management read all reviews"
  ON public.lead_coach_reviews FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')));

DROP POLICY IF EXISTS "Coaches manage own review schools" ON public.lead_coach_review_schools;
CREATE POLICY "Coaches manage own review schools"
  ON public.lead_coach_review_schools FOR ALL
  USING (EXISTS (SELECT 1 FROM public.lead_coach_reviews r WHERE r.id = review_id AND r.coach_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.lead_coach_reviews r WHERE r.id = review_id AND r.coach_id = auth.uid()));

DROP POLICY IF EXISTS "Management read all review schools" ON public.lead_coach_review_schools;
CREATE POLICY "Management read all review schools"
  ON public.lead_coach_review_schools FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')));

-- Actions are management-only, never visible to the coach being reviewed
DROP POLICY IF EXISTS "Management manage actions" ON public.lead_coach_review_actions;
CREATE POLICY "Management manage actions"
  ON public.lead_coach_review_actions FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('director', 'operations_manager', 'area_lead')));
