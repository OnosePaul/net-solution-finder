create type public.app_role as enum ('admin', 'sales');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create or replace function public.is_staff(_user_id uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id) $$;

create policy "Users see own roles" on public.user_roles for select to authenticated using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

create or replace function public.claim_first_admin()
returns boolean language plpgsql security definer set search_path = public
as $$
begin
  if auth.uid() is null then return false; end if;
  if exists (select 1 from public.user_roles where role = 'admin') then return false; end if;
  insert into public.user_roles (user_id, role) values (auth.uid(), 'admin');
  return true;
end $$;
revoke execute on function public.claim_first_admin() from anon, public;
grant execute on function public.claim_first_admin() to authenticated;

create type public.lead_status as enum ('new','contacted','site_survey_required','survey_scheduled','quotation_prepared','quotation_sent','awaiting_payment','approved','installation_scheduled','installation_completed','closed','cancelled');

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique,
  kind text not null,
  name text,
  company text,
  phone text,
  email text,
  country text,
  city text,
  industry text,
  service text,
  budget text,
  details jsonb not null default '{}'::jsonb,
  estimated_value numeric,
  priority text not null default 'normal',
  status public.lead_status not null default 'new',
  assigned_to text,
  follow_up_at date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant insert on public.leads to anon, authenticated;
grant select, update, delete on public.leads to authenticated;
grant all on public.leads to service_role;
alter table public.leads enable row level security;

create policy "Anyone can submit a new lead" on public.leads for insert to anon, authenticated
  with check (status = 'new' and assigned_to is null and notes is null and estimated_value is null and kind in ('quote','installation','order','survey'));
create policy "Staff read leads" on public.leads for select to authenticated using (public.is_staff(auth.uid()));
create policy "Staff update leads" on public.leads for update to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));
create policy "Admins delete leads" on public.leads for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public
as $$ begin new.updated_at = now(); return new; end $$;
create trigger leads_touch before update on public.leads for each row execute function public.touch_updated_at();

create or replace function public.lead_priority() returns trigger language plpgsql set search_path = public
as $$ begin
  if new.budget in ('₦5m–₦20m','₦20m+','Over ₦2m')
     or (coalesce(new.details->>'locations','') ~ '^[0-9]+$' and (new.details->>'locations')::int > 1) then
    new.priority = 'high';
  end if;
  return new; end $$;
create trigger leads_priority before insert on public.leads for each row execute function public.lead_priority();