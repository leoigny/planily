-- Migration: 002_add_rls_policies
-- Description: Row Level Security policies for data privacy
-- Date: 2025-11-30

-- Enable Row Level Security on all tables
ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_family_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE invite_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE persons ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_devices ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- HELPER FUNCTION: Get user's family_id
-- ============================================================================
CREATE OR REPLACE FUNCTION auth.user_family_id()
RETURNS UUID AS $$
  SELECT family_id FROM user_family_links WHERE user_id = auth.uid() LIMIT 1;
$$ LANGUAGE SQL STABLE;

-- ============================================================================
-- FAMILIES POLICIES
-- ============================================================================

-- Users can view their own family
CREATE POLICY "Users can view own family"
  ON families FOR SELECT
  USING (id IN (SELECT family_id FROM user_family_links WHERE user_id = auth.uid()));

-- Users can create families (becomes admin)
CREATE POLICY "Users can create families"
  ON families FOR INSERT
  WITH CHECK (created_by = auth.uid());

-- Family admins can update family
CREATE POLICY "Admins can update family"
  ON families FOR UPDATE
  USING (
    id IN (
      SELECT family_id FROM user_family_links 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Family admins can delete family
CREATE POLICY "Admins can delete family"
  ON families FOR DELETE
  USING (
    id IN (
      SELECT family_id FROM user_family_links 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- USER_FAMILY_LINKS POLICIES
-- ============================================================================

-- Users can view their own family links
CREATE POLICY "Users can view own family links"
  ON user_family_links FOR SELECT
  USING (user_id = auth.uid() OR family_id = auth.user_family_id());

-- Users can join family (via invite code)
CREATE POLICY "Users can join family"
  ON user_family_links FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can leave family (delete own link)
CREATE POLICY "Users can leave family"
  ON user_family_links FOR DELETE
  USING (user_id = auth.uid());

-- ============================================================================
-- INVITE_CODES POLICIES
-- ============================================================================

-- Public can read invite codes for validation
CREATE POLICY "Public can read invite codes"
  ON invite_codes FOR SELECT
  USING (true);

-- Family admins can create invite codes
CREATE POLICY "Admins can create invite codes"
  ON invite_codes FOR INSERT
  WITH CHECK (
    created_by = auth.uid() AND
    family_id IN (
      SELECT family_id FROM user_family_links 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- System can update invite codes (mark as used)
CREATE POLICY "System can update invite codes"
  ON invite_codes FOR UPDATE
  USING (true)
  WITH CHECK (used_by = auth.uid());

-- ============================================================================
-- TASKS POLICIES
-- ============================================================================

-- Users can view own personal tasks
CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT
  USING (user_id = auth.uid() AND is_shared = false);

-- Users can view shared family tasks
CREATE POLICY "Users can view shared family tasks"
  ON tasks FOR SELECT
  USING (is_shared = true AND family_id = auth.user_family_id());

-- Users can create personal tasks
CREATE POLICY "Users can create personal tasks"
  ON tasks FOR INSERT
  WITH CHECK (user_id = auth.uid() AND is_shared = false);

-- Users can create shared family tasks
CREATE POLICY "Users can create shared family tasks"
  ON tasks FOR INSERT
  WITH CHECK (
    user_id = auth.uid() AND 
    is_shared = true AND 
    family_id = auth.user_family_id()
  );

-- Users can update own personal tasks
CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE
  USING (user_id = auth.uid() AND is_shared = false);

-- Family members can update shared tasks
CREATE POLICY "Family can update shared tasks"
  ON tasks FOR UPDATE
  USING (is_shared = true AND family_id = auth.user_family_id());

-- Users can delete own tasks
CREATE POLICY "Users can delete own tasks"
  ON tasks FOR DELETE
  USING (user_id = auth.uid() OR is_shared = false);

-- Family admins can delete shared tasks
CREATE POLICY "Admins can delete shared tasks"
  ON tasks FOR DELETE
  USING (
    is_shared = true AND 
    family_id IN (
      SELECT family_id FROM user_family_links 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- NOTES POLICIES
-- ============================================================================

-- Users can view own personal notes
CREATE POLICY "Users can view own notes"
  ON notes FOR SELECT
  USING (user_id = auth.uid() AND is_shared = false);

-- Users can view shared family notes
CREATE POLICY "Users can view shared family notes"
  ON notes FOR SELECT
  USING (is_shared = true AND family_id = auth.user_family_id());

-- Users can create personal notes
CREATE POLICY "Users can create personal notes"
  ON notes FOR INSERT
  WITH CHECK (user_id = auth.uid() AND is_shared = false);

-- Users can create shared family notes
CREATE POLICY "Users can create shared family notes"
  ON notes FOR INSERT
  WITH CHECK (
    user_id = auth.uid() AND 
    is_shared = true AND 
    family_id = auth.user_family_id()
  );

-- Users can update own notes
CREATE POLICY "Users can update own notes"
  ON notes FOR UPDATE
  USING (user_id = auth.uid());

-- Users can delete own notes
CREATE POLICY "Users can delete own notes"
  ON notes FOR DELETE
  USING (user_id = auth.uid());

-- ============================================================================
-- PERSONS POLICIES
-- ============================================================================

-- Family members can view persons in their family
CREATE POLICY "Family can view persons"
  ON persons FOR SELECT
  USING (family_id = auth.user_family_id());

-- Family members can create persons
CREATE POLICY "Family can create persons"
  ON persons FOR INSERT
  WITH CHECK (family_id = auth.user_family_id());

-- Family members can update persons
CREATE POLICY "Family can update persons"
  ON persons FOR UPDATE
  USING (family_id = auth.user_family_id());

-- Family members can delete persons
CREATE POLICY "Family can delete persons"
  ON persons FOR DELETE
  USING (family_id = auth.user_family_id());

-- ============================================================================
-- SHOPPING_LISTS POLICIES
-- ============================================================================

-- Users can view own personal lists
CREATE POLICY "Users can view own shopping lists"
  ON shopping_lists FOR SELECT
  USING (user_id = auth.uid() AND is_shared = false);

-- Users can view shared family lists
CREATE POLICY "Users can view shared family lists"
  ON shopping_lists FOR SELECT
  USING (is_shared = true AND family_id = auth.user_family_id());

-- Users can create personal lists
CREATE POLICY "Users can create personal lists"
  ON shopping_lists FOR INSERT
  WITH CHECK (user_id = auth.uid() AND is_shared = false);

-- Users can create shared lists
CREATE POLICY "Users can create shared lists"
  ON shopping_lists FOR INSERT
  WITH CHECK (
    user_id = auth.uid() AND 
    is_shared = true AND 
    family_id = auth.user_family_id()
  );

-- Users can update own lists
CREATE POLICY "Users can update own lists"
  ON shopping_lists FOR UPDATE
  USING (user_id = auth.uid() OR (is_shared = true AND family_id = auth.user_family_id()));

-- Users can delete own lists
CREATE POLICY "Users can delete own lists"
  ON shopping_lists FOR DELETE
  USING (user_id = auth.uid() OR (is_shared = true AND family_id = auth.user_family_id()));

-- ============================================================================
-- SHOPPING_ITEMS POLICIES
-- ============================================================================

-- Users can view items in lists they have access to
CREATE POLICY "Users can view shopping items"
  ON shopping_items FOR SELECT
  USING (
    list_id IN (
      SELECT id FROM shopping_lists 
      WHERE user_id = auth.uid() 
         OR (is_shared = true AND family_id = auth.user_family_id())
    )
  );

-- Users can create items in their lists
CREATE POLICY "Users can create shopping items"
  ON shopping_items FOR INSERT
  WITH CHECK (
    list_id IN (
      SELECT id FROM shopping_lists 
      WHERE user_id = auth.uid() 
         OR (is_shared = true AND family_id = auth.user_family_id())
    )
  );

-- Users can update items in their lists
CREATE POLICY "Users can update shopping items"
  ON shopping_items FOR UPDATE
  USING (
    list_id IN (
      SELECT id FROM shopping_lists 
      WHERE user_id = auth.uid() 
         OR (is_shared = true AND family_id = auth.user_family_id())
    )
  );

-- Users can delete items in their lists
CREATE POLICY "Users can delete shopping items"
  ON shopping_items FOR DELETE
  USING (
    list_id IN (
      SELECT id FROM shopping_lists 
      WHERE user_id = auth.uid() 
         OR (is_shared = true AND family_id = auth.user_family_id())
    )
  );

-- ============================================================================
-- USER_DEVICES POLICIES
-- ============================================================================

-- Users can view own devices
CREATE POLICY "Users can view own devices"
  ON user_devices FOR SELECT
  USING (user_id = auth.uid());

-- Users can register devices
CREATE POLICY "Users can register devices"
  ON user_devices FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can update own devices
CREATE POLICY "Users can update own devices"
  ON user_devices FOR UPDATE
  USING (user_id = auth.uid());

-- Users can delete own devices
CREATE POLICY "Users can delete own devices"
  ON user_devices FOR DELETE
  USING (user_id = auth.uid());
