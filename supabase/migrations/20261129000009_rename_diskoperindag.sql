-- Rename the agency: Disperindag -> Diskoperindag
-- (Dinas Koperasi, UKM, Perdagangan dan Perindustrian Kabupaten Sumedang).
-- Rewrites user-facing strings inside existing public functions, settings and notifications.

do $$
declare
  r record;
  v_def text;
begin
  for r in
    select p.oid
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prokind = 'f' and p.prosrc like '%Disperindag%'
  loop
    v_def := pg_get_functiondef(r.oid);
    v_def := replace(v_def, 'Disperindag', 'Diskoperindag');
    execute v_def;
  end loop;
end;
$$;

update public.platform_settings
set value = replace(replace(value::text,
      'Dinas Perindustrian dan Perdagangan', 'Dinas Koperasi, UKM, Perdagangan dan Perindustrian'),
      'Disperindag', 'Diskoperindag')::jsonb
where value::text like '%Disperindag%' or value::text like '%Dinas Perindustrian dan Perdagangan%';

update public.notifications
set title = replace(title, 'Disperindag', 'Diskoperindag'),
    message = replace(message, 'Disperindag', 'Diskoperindag')
where title like '%Disperindag%' or message like '%Disperindag%';
