-- Smart Bookmark App - Database Setup
-- This file sets up the bookmarks table
-- along with security policies (RLS)


-- Create bookmarks table
CREATE TABLE IF NOT EXISTS bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

-- Remove old policies if they already exist
-- (Helpful when re-running this script)

DROP POLICY IF EXISTS "Users can view their own bookmarks" ON bookmarks;
DROP POLICY IF EXISTS "Users can insert their own bookmarks" ON bookmarks;
DROP POLICY IF EXISTS "Users can update their own bookmarks" ON bookmarks;
DROP POLICY IF EXISTS "Users can delete their own bookmarks" ON bookmarks;

-- RLS Policies
-- Each user can access only their own bookmarks

-- Allow users to read their own bookmarks
CREATE POLICY "Users can view their own bookmarks"
ON bookmarks
FOR SELECT
USING (auth.uid() = user_id);

-- Allow users to add bookmarks for themselves
CREATE POLICY "Users can insert their own bookmarks"
ON bookmarks
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own bookmarks
CREATE POLICY "Users can update their own bookmarks"
ON bookmarks
FOR UPDATE
USING (auth.uid() = user_id);

-- Allow users to delete their own bookmarks
CREATE POLICY "Users can delete their own bookmarks"
ON bookmarks
FOR DELETE
USING (auth.uid() = user_id);

-- Indexes for better performance

CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id
ON bookmarks(user_id);

CREATE INDEX IF NOT EXISTS idx_bookmarks_created_at
ON bookmarks(created_at DESC);

-- Quick verification (optional)

SELECT table_name, column_name, data_type
FROM information_schema.columns
WHERE table_name = 'bookmarks';
