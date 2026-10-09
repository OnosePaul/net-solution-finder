create table public.speed_readings (
  id uuid primary key,
  participant text not null,
  area text not null default 'Unknown',
  provider text not null default 'Unknown',
  connection text not null default 'Unknown',
  download real not null,
  upload real not null,
  latency real not null,
  grid text,
  city text,
  country text,
  asn integer,
  network_org text,
  provider_source text,
  location_source text,
  feedback text,
  created_at timestamptz not null default now()
);
grant all on public.speed_readings to service_role;
alter table public.speed_readings enable row level security;
create index speed_readings_area_idx on public.speed_readings (lower(area), created_at desc);
create index speed_readings_grid_idx on public.speed_readings (grid, created_at desc);
create index speed_readings_participant_idx on public.speed_readings (participant, created_at desc);