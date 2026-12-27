-- فقط برای Supabase (SQL Editor). این فایل رمز دارد، هرگز روی گیت‌هاب نگذار.
-- قبلش: Dashboard > Database > Extensions > pg_cron را روشن کن (pg_net از قبل روشن است).
create extension if not exists pg_cron;
create extension if not exists pg_net;

create or replace function public.khooneh_remind(k text) returns void language plpgsql security definer as $$
declare t text; ttl text := 'خونه 🏠';
begin
  if k = 'eve' then
    t := (array['ماموریت‌های امروز منتظرتونه 🪙','امروز به خونه سر زدی؟ 🏠','یه بازی کوچولو با هم؟ 🎮','سکه‌هات منتظرن، بیا بگیرشون 🪙','دلتنگی؟ بیا خونه 💗','یه سر بیا ببین چی خریدی 🛍'])[1 + floor(random()*6)::int];
  elsif k = 'fri' then
    ttl := '🪙 آخرین فرصت'; t := 'آخر هفته‌ست! تا امشب وقت داری جایزه‌ی ماموریت‌های هفته رو بگیری 🔥';
  elsif k = 'sat' then
    ttl := '🎯 هفته‌ی جدید'; t := 'ماموریت‌های تازه اومدن! بیا سکه جمع کنیم 🪙';
  else
    return;
  end if;
  perform net.http_post(
    url := 'https://opnbsizfhmggnrrhxqtk.supabase.co/functions/v1/smooth-task',
    headers := jsonb_build_object('Content-Type','application/json','x-khooneh','Cvglu2DRnORuGOna9S9i-6Mvb56omhxM'),
    body := jsonb_build_object('remind', true, 'title', ttl, 'text', t));
end $$;

select cron.unschedule(jobid) from cron.job where jobname like 'khooneh-%';
-- ساعت‌ها به وقت UTC هستند (تهران = UTC+3:30)
select cron.schedule('khooneh-eve', '30 16 * * *', $$select public.khooneh_remind('eve')$$);  -- هر شب ۲۰:۰۰
select cron.schedule('khooneh-fri', '30 8 * * 5',  $$select public.khooneh_remind('fri')$$);  -- جمعه ۱۲:۰۰
select cron.schedule('khooneh-sat', '30 5 * * 6',  $$select public.khooneh_remind('sat')$$);  -- شنبه ۰۹:۰۰
