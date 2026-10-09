create table public.product_overrides (
  slug text primary key,
  price numeric,
  hidden boolean not null default false,
  note text,
  updated_at timestamptz not null default now()
);
grant select on public.product_overrides to anon, authenticated;
grant insert, update, delete on public.product_overrides to authenticated;
grant all on public.product_overrides to service_role;
alter table public.product_overrides enable row level security;
create policy "Anyone reads product overrides" on public.product_overrides for select to anon, authenticated using (true);
create policy "Staff insert overrides" on public.product_overrides for insert to authenticated with check (public.is_staff(auth.uid()));
create policy "Staff update overrides" on public.product_overrides for update to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));
create policy "Staff delete overrides" on public.product_overrides for delete to authenticated using (public.is_staff(auth.uid()));
create trigger product_overrides_touch before update on public.product_overrides for each row execute function public.touch_updated_at();

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  body text not null default '',
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.articles to anon;
grant select, insert, update, delete on public.articles to authenticated;
grant all on public.articles to service_role;
alter table public.articles enable row level security;
create policy "Public reads published articles" on public.articles for select to anon, authenticated using (status = 'published');
create policy "Staff read all articles" on public.articles for select to authenticated using (public.is_staff(auth.uid()));
create policy "Staff insert articles" on public.articles for insert to authenticated with check (public.is_staff(auth.uid()));
create policy "Staff update articles" on public.articles for update to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));
create policy "Admins delete articles" on public.articles for delete to authenticated using (public.has_role(auth.uid(), 'admin'));
create trigger articles_touch before update on public.articles for each row execute function public.touch_updated_at();

grant select on public.speed_readings to authenticated;
create policy "Staff read speed readings" on public.speed_readings for select to authenticated using (public.is_staff(auth.uid()));

create or replace function public.list_staff()
returns table (user_id uuid, email text, role public.app_role)
language plpgsql stable security definer set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'Forbidden'; end if;
  return query select r.user_id, u.email::text, r.role from public.user_roles r join auth.users u on u.id = r.user_id order by u.email;
end $$;
revoke execute on function public.list_staff() from anon, public;
grant execute on function public.list_staff() to authenticated;

create or replace function public.set_staff_role(_email text, _role public.app_role, _grant boolean)
returns text
language plpgsql security definer set search_path = public
as $$
declare uid uuid;
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'Forbidden'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(_email));
  if uid is null then return 'no_account'; end if;
  if _grant then
    insert into public.user_roles (user_id, role) values (uid, _role) on conflict do nothing;
  else
    if uid = auth.uid() and _role = 'admin' then return 'self'; end if;
    delete from public.user_roles where user_id = uid and role = _role;
  end if;
  return 'ok';
end $$;
revoke execute on function public.set_staff_role(text, public.app_role, boolean) from anon, public;
grant execute on function public.set_staff_role(text, public.app_role, boolean) to authenticated;