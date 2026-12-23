-- khooneh chat v2: reactions, pins, edit
alter table public.messages add column if not exists reactions jsonb not null default '{}'::jsonb;
alter table public.messages add column if not exists pinned boolean not null default false;
alter table public.messages add column if not exists edited boolean not null default false;
grant update on public.messages to authenticated;
drop policy if exists "chat update" on public.messages;
create policy "chat update" on public.messages for update using (public.is_member()) with check (public.is_member());
