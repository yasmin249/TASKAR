-- Seed fake data for Watcher admin dashboard testing
-- Run this AFTER supabase-schema.sql

-- Add more developers
insert into developers (name, email) values
  ('Amit', 'amit@example.com'),
  ('Sneha', 'sneha@example.com'),
  ('Karan', 'karan@example.com'),
  ('Neha', 'neha@example.com')
on conflict do nothing;

-- Insert 30 days of logs using flat arrays to avoid PG multidimensional issues
do $$
declare
  dev record;
  d date;
  s text;
  done_pool text[] := array[
    'Built authentication API endpoints',
    'Fixed pagination bug on dashboard',
    'Deployed v2.3 to staging',
    'Refactored billing module',
    'Added unit tests for payment flow',
    'Code review for PR #142',
    'Set up CI/CD pipeline for microservice',
    'Migrated user table to new schema',
    'Designed new onboarding flow',
    'Wrote API docs for partners endpoint',
    'Fixed CORS issue on prod',
    'Implemented search indexing',
    'Optimized database queries for reports page',
    'Built CSV export feature',
    'Fixed timezone bug in scheduling',
    'Updated dependencies',
    'Added rate limiting to API',
    'Wrote integration tests for auth',
    'Created admin role permissions',
    'Fixed memory leak in websocket handler',
    'Reviewed 3 PRs',
    'Built notification system',
    'Added Slack integration for alerts',
    'Migrated to new logging service',
    'Fixed N+1 query in product listing',
    'Sprint planning and backlog grooming',
    'Resolved 5 Sentry errors in prod',
    'Added input validation to forms',
    'Wrote database migration for v3 schema',
    'Pair programmed on checkout flow'
  ];
  progress_pool text[] := array[
    'GST module integration',
    'Writing tests for billing',
    'Dashboard redesign',
    'Performance optimization',
    'API documentation',
    'Setting up monitoring',
    'User analytics feature',
    'Database migration script',
    'Mobile responsive fixes',
    'Search improvements',
    'Report generation module',
    'Caching layer for API',
    'Webhook system',
    'Error tracking setup',
    'Data export feature',
    'Security audit fixes'
  ];
  blocker_pool text[] := array[
    'Waiting on design approval for new UI',
    'Blocked by DevOps on staging access',
    'Need API keys from third-party vendor',
    'Waiting on product spec clarification',
    'CI pipeline flaky — failing intermittently',
    'Waiting on external dependency',
    'Database migration needs DBA sign-off',
    'Blocked on code review from lead'
  ];
  tomorrow_pool text[] := array[
    'Continue GST integration',
    'Start on invoice module',
    'Fix remaining test failures',
    'Deploy to production',
    'Review PRs',
    'Start sprint tasks',
    'Finish API endpoints',
    'Write documentation',
    'Performance testing',
    'Bug fixes from QA',
    'Demo prep',
    'Code cleanup'
  ];
  done_text text;
  prog_text text;
  block_text text;
  tom_text text;
  num_done int;
  idx int;
begin
  for dev in select id from developers loop
    for d in select generate_series(current_date - interval '29 days', current_date, '1 day')::date as dt loop
      -- Skip ~15% of days (weekends/off days)
      if random() < 0.15 then
        continue;
      end if;

      -- Weighted status: 60% productive, 25% average, 15% blocked
      if random() < 0.60 then
        s := 'productive';
      elsif random() < 0.77 then
        s := 'average';
      else
        s := 'blocked';
      end if;

      -- Build done_today: 1-3 random items
      num_done := 1 + floor(random() * 3)::int;
      done_text := '';
      for i in 1..num_done loop
        idx := 1 + floor(random() * array_length(done_pool, 1))::int;
        if i > 1 then done_text := done_text || E'\n'; end if;
        done_text := done_text || done_pool[idx];
      end loop;

      -- Pick one in-progress item
      idx := 1 + floor(random() * array_length(progress_pool, 1))::int;
      prog_text := progress_pool[idx];

      -- Blocker: ~20% chance (always if blocked)
      if s = 'blocked' or random() < 0.2 then
        idx := 1 + floor(random() * array_length(blocker_pool, 1))::int;
        block_text := blocker_pool[idx];
      else
        block_text := null;
      end if;

      -- Pick one tomorrow item
      idx := 1 + floor(random() * array_length(tomorrow_pool, 1))::int;
      tom_text := tomorrow_pool[idx];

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
