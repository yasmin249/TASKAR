-- Seed fake data for Watcher admin dashboard testing
-- Run this AFTER supabase-schema.sql

-- Add more developers
insert into developers (name, email) values
  ('Amit', 'amit@example.com'),
  ('Sneha', 'sneha@example.com'),
  ('Karan', 'karan@example.com'),
  ('Neha', 'neha@example.com')
on conflict do nothing;

-- Insert 30 days of logs for all developers
-- We'll use a DO block to generate data programmatically

do $$
declare
  dev record;
  d date;
  statuses text[] := array['productive', 'average', 'blocked'];
  done_items text[][] := array[
    array['Built authentication API endpoints', 'Fixed pagination bug on dashboard', 'Deployed v2.3 to staging'],
    array['Refactored billing module', 'Added unit tests for payment flow', 'Code review for PR #142'],
    array['Set up CI/CD pipeline for microservice', 'Migrated user table to new schema'],
    array['Designed new onboarding flow', 'Wrote API docs for partners endpoint', 'Fixed CORS issue on prod'],
    array['Implemented search indexing', 'Optimized database queries for reports page'],
    array['Built CSV export feature', 'Fixed timezone bug in scheduling', 'Updated dependencies'],
    array['Added rate limiting to API', 'Wrote integration tests for auth'],
    array['Created admin role permissions', 'Fixed memory leak in websocket handler', 'Reviewed 3 PRs'],
    array['Built notification system', 'Added Slack integration for alerts'],
    array['Migrated to new logging service', 'Fixed N+1 query in product listing', 'Sprint planning']
  ];
  progress_items text[][] := array[
    array['GST module integration', 'Writing tests for billing'],
    array['Dashboard redesign', 'Performance optimization'],
    array['API documentation', 'Setting up monitoring'],
    array['User analytics feature', 'Database migration script'],
    array['Mobile responsive fixes', 'Search improvements'],
    array['Report generation module', 'Caching layer for API'],
    array['Webhook system', 'Error tracking setup'],
    array['Data export feature', 'Security audit fixes']
  ];
  blocker_items text[] := array[
    '', '', '', '', '',
    'Waiting on design approval for new UI',
    'Blocked by DevOps on staging access',
    '',
    'Need API keys from third-party vendor',
    '', '', '',
    'Waiting on product spec clarification',
    '', '',
    'CI pipeline flaky — failing intermittently',
    '', '', '', ''
  ];
  tomorrow_items text[][] := array[
    array['Continue GST integration', 'Start on invoice module'],
    array['Fix remaining test failures', 'Deploy to production'],
    array['Review PRs', 'Start sprint tasks'],
    array['Finish API endpoints', 'Write documentation'],
    array['Performance testing', 'Bug fixes from QA'],
    array['Demo prep', 'Code cleanup']
  ];
  s text;
  done_text text;
  prog_text text;
  block_text text;
  tom_text text;
  done_arr text[];
  prog_arr text[];
  tom_arr text[];
  rand_idx int;
begin
  for dev in select id, name from developers loop
    for d in select generate_series(current_date - interval '29 days', current_date, '1 day')::date as dt loop
      -- Skip some days randomly (weekends / days off) ~15% skip rate
      if random() < 0.15 then
        continue;
      end if;

      -- Pick random status (weighted: 60% productive, 25% average, 15% blocked)
      if random() < 0.60 then
        s := 'productive';
      elsif random() < 0.75 then
        s := 'average';
      else
        s := 'blocked';
      end if;

      -- Pick random done items (1-3 items)
      rand_idx := floor(random() * array_length(done_items, 1)) + 1;
      done_arr := done_items[rand_idx];
      done_text := array_to_string(done_arr[1:1 + floor(random() * least(array_length(done_arr, 1), 3))::int], E'\n');

      -- Pick random in-progress
      rand_idx := floor(random() * array_length(progress_items, 1)) + 1;
      prog_arr := progress_items[rand_idx];
      prog_text := prog_arr[1 + floor(random() * array_length(prog_arr, 1))::int];
      if prog_text is null then prog_text := prog_arr[1]; end if;

      -- Pick random blocker (mostly empty)
      rand_idx := floor(random() * array_length(blocker_items, 1)) + 1;
      block_text := blocker_items[rand_idx];
      if block_text = '' then block_text := null; end if;

      -- Pick random tomorrow
      rand_idx := floor(random() * array_length(tomorrow_items, 1)) + 1;
      tom_arr := tomorrow_items[rand_idx];
      tom_text := tom_arr[1 + floor(random() * array_length(tom_arr, 1))::int];
      if tom_text is null then tom_text := tom_arr[1]; end if;

      -- If blocked status, ensure there's a blocker
      if s = 'blocked' and block_text is null then
        block_text := 'Waiting on external dependency';
      end if;

      insert into daily_logs (developer_id, date, done_today, in_progress, blockers, tomorrow, status, created_at)
      values (
        dev.id,
        d,
        done_text,
        prog_text,
        block_text,
        tom_text,
        s,
        d + time '09:00' + (random() * interval '8 hours')
      )
      on conflict (developer_id, date) do nothing;
    end loop;
  end loop;
end $$;
