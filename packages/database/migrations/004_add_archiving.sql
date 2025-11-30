-- Migration: 004_add_archiving
-- Description: Task archiving function and cron setup
-- Date: 2025-11-30

-- ============================================================================
-- ARCHIVING FUNCTION
-- ============================================================================

CREATE OR REPLACE FUNCTION archive_completed_tasks()
RETURNS INTEGER AS $$
DECLARE
  archived_count INTEGER;
BEGIN
  -- Archive tasks that have been completed for more than 3 days
  UPDATE tasks
  SET archived_at = NOW()
  WHERE status = 'done'
    AND updated_at < NOW() - INTERVAL '3 days'
    AND archived_at IS NULL;
  
  GET DIAGNOSTICS archived_count = ROW_COUNT;
  
  RETURN archived_count;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- CRON JOB (Supabase pg_cron extension)
-- ============================================================================

-- Note: This requires pg_cron extension to be enabled in Supabase
-- To enable: Dashboard → Database → Extensions → Enable pg_cron

-- Schedule daily at 3 AM UTC
-- SELECT cron.schedule(
--   'archive-completed-tasks',
--   '0 3 * * *',
--   $$ SELECT archive_completed_tasks(); $$
-- );

-- Alternative: Use Supabase Edge Function with cron trigger
-- See: supabase/functions/archive-tasks/index.ts

-- ============================================================================
-- PERMANENT DELETE OLD ARCHIVED TASKS
-- ============================================================================

CREATE OR REPLACE FUNCTION delete_old_archived_tasks()
RETURNS INTEGER AS $$
DECLARE
  deleted_count INTEGER;
BEGIN
  -- Permanently delete tasks archived more than 30 days ago
  DELETE FROM tasks
  WHERE archived_at < NOW() - INTERVAL '30 days';
  
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Schedule monthly on the 1st at 4 AM UTC
-- SELECT cron.schedule(
--   'delete-old-archived-tasks',
--   '0 4 1 * *',
--   $$ SELECT delete_old_archived_tasks(); $$
-- );
