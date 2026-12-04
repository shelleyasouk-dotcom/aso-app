-- Simplifies School Invoices: a free-text period label instead of a
-- separate hire-terms setup. The term's agreed days/weeks/rate schema
-- (school_hire_terms, schools.hire_charge/hire_days/hire_weeks_confirmed)
-- is no longer used by the app but is left in place — safe to ignore.

ALTER TABLE public.school_invoices
  ADD COLUMN IF NOT EXISTS period_label text;
