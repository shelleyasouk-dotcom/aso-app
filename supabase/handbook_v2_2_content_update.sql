-- Flags the Coach Work Handbook update so the "New" banner/badge shows for
-- every coach until they open the handbook again. Run once in the Supabase
-- SQL Editor after the app has deployed the updated handbook page.

INSERT INTO public.content_updates (content_key, version, summary, published_at)
VALUES (
  'handbook',
  '2.2',
  'Role renamed to Area Lead, official clock-in now required, updated absence/cover and timesheet process, revised safeguarding contacts, and a new section on leaving Active School UK and protecting business interests.',
  now()
);
