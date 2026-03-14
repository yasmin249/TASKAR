-- Watcher: Daily Developer Progress Tracker
-- Run this in your Supabase SQL Editor

-- Developers table
create table developers (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text,
  created_at timestamp with time zone default now()
);

-- Daily logs table
create table daily_logs (
  id uuid default gen_random_uuid() primary key,
  developer_id uuid not null references developers(id) on delete cascade,
  date date not null default current_date,
  done_today text,
  in_progress text,
  blockers text,
  tomorrow text,
  status text not null check (status in ('productive', 'average', 'blocked')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  unique(developer_id, date)
);

-- Index for fast date-based queries
create index idx_daily_logs_date on daily_logs(date);

-- Auto-update updated_at on row change
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger daily_logs_updated_at
  before update on daily_logs
  for each row execute function update_updated_at();

-- Seed some developers (modify as needed)
insert into developers (name, email) values
  ('Rahul', 'rahul@example.com'),
  ('Priya', 'priya@example.com'),
  ('Yash', 'yash@example.com');

-- Enable Row Level Security (optional, disable for internal tools)
-- alter table developers enable row level security;
-- alter table daily_logs enable row level security;
