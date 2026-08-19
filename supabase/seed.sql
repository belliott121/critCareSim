insert into public.cases (id, title, summary, status, current_version)
values (
  'massive-pe-rv-failure',
  'Massive Pulmonary Embolism',
  'Acute RV failure with obstructive shock',
  'published',
  1
) on conflict (id) do nothing;

insert into public.case_versions (case_id, version, definition)
values (
  'massive-pe-rv-failure',
  1,
  '{"schemaVersion":1,"source":"data/seed-cases/massivePe.js","note":"The complete authored case currently remains in source control; this row establishes versioned persistence."}'::jsonb
) on conflict (case_id, version) do nothing;

insert into public.teaching_topics (id, title, authored_content)
values
  ('rv_failure_positive_pressure', 'Intubation in acute RV failure', '{"contentType":"authored"}'::jsonb),
  ('rv_failure_excessive_fluid', 'Volume loading in acute RV failure', '{"contentType":"authored"}'::jsonb)
on conflict (id) do nothing;

