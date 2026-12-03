-- Adds "Allergic Reaction / Anaphylaxis" as a selectable incident type,
-- per Section 7.5 of the Sept 2026 Coach Handbook update.

ALTER TABLE public.incident_reports DROP CONSTRAINT IF EXISTS incident_reports_incident_type_check;
ALTER TABLE public.incident_reports ADD CONSTRAINT incident_reports_incident_type_check
  CHECK (incident_type IN ('accident', 'incident', 'near_miss', 'allergic_reaction'));
