-- Migration: 003_add_indexes
-- Description: Database indexes for performance optimization
-- Date: 2025-11-30

-- ============================================================================
-- TASKS INDEXES
-- ============================================================================

-- Index for personal tasks lookup
CREATE INDEX idx_tasks_user_id ON tasks(user_id) WHERE archived_at IS NULL;

-- Index for family shared tasks
CREATE INDEX idx_tasks_family_id ON tasks(family_id) WHERE is_shared = true AND archived_at IS NULL;

-- Index for task status filtering
CREATE INDEX idx_tasks_status ON tasks(status) WHERE archived_at IS NULL;

-- Index for assigned tasks
CREATE INDEX idx_tasks_assigned_to ON tasks(assigned_to) WHERE assigned_to IS NOT NULL AND archived_at IS NULL;

-- Index for deadline sorting
CREATE INDEX idx_tasks_deadline ON tasks(deadline) WHERE deadline IS NOT NULL AND archived_at IS NULL;

-- Index for archiving job (find tasks to archive)
CREATE INDEX idx_tasks_archiving ON tasks(status, updated_at) 
  WHERE status = 'done' AND archived_at IS NULL;

-- ============================================================================
-- NOTES INDEXES
-- ============================================================================

-- Index for personal notes lookup
CREATE INDEX idx_notes_user_id ON notes(user_id);

-- Index for family shared notes
CREATE INDEX idx_notes_family_id ON notes(family_id) WHERE is_shared = true;

-- Index for person-linked notes
CREATE INDEX idx_notes_person_id ON notes(person_id) WHERE person_id IS NOT NULL;

-- ============================================================================
-- PERSONS INDEXES
-- ============================================================================

-- Index for family persons lookup
CREATE INDEX idx_persons_family_id ON persons(family_id);

-- Index for birthday reminders (find upcoming birthdays)
CREATE INDEX idx_persons_birthday ON persons(birthday) WHERE birthday IS NOT NULL;

-- ============================================================================
-- SHOPPING_LISTS INDEXES
-- ============================================================================

-- Index for personal lists
CREATE INDEX idx_shopping_lists_user_id ON shopping_lists(user_id) WHERE is_shared = false;

-- Index for family lists
CREATE INDEX idx_shopping_lists_family_id ON shopping_lists(family_id) WHERE is_shared = true;

-- ============================================================================
-- SHOPPING_ITEMS INDEXES
-- ============================================================================

-- Index for items by list
CREATE INDEX idx_shopping_items_list_id ON shopping_items(list_id);

-- Index for sorting by category and creation date
CREATE INDEX idx_shopping_items_sort ON shopping_items(list_id, category, created_at);

-- Index for unchecked items
CREATE INDEX idx_shopping_items_unchecked ON shopping_items(list_id) WHERE checked = false;

-- ============================================================================
-- INVITE_CODES INDEXES
-- ============================================================================

-- Index for code lookup (validation)
CREATE INDEX idx_invite_codes_code ON invite_codes(code);

-- Index for active codes (not expired, not used)
CREATE INDEX idx_invite_codes_active ON invite_codes(expires_at, used_at) 
  WHERE used_at IS NULL;

-- ============================================================================
-- USER_FAMILY_LINKS INDEXES
-- ============================================================================

-- Index for family members lookup
CREATE INDEX idx_user_family_links_family_id ON user_family_links(family_id);

-- Index for admin lookup
CREATE INDEX idx_user_family_links_admin ON user_family_links(family_id, role) 
  WHERE role = 'admin';

-- ============================================================================
-- USER_DEVICES INDEXES
-- ============================================================================

-- Index for user devices lookup
CREATE INDEX idx_user_devices_user_id ON user_devices(user_id);

-- Index for FCM token lookup
CREATE INDEX idx_user_devices_fcm_token ON user_devices(fcm_token);
