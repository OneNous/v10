-- ============================================================
-- CoilShield Supabase Full Integration Migrations
-- Run in Supabase Dashboard → SQL Editor
-- ============================================================
-- Order: Run in sequence. If profiles already exists, skip step 1
-- and run only the ALTER TABLE in step 1b.
-- ============================================================

-- ------------------------------------------------------------
-- 1. EXTEND PROFILES TABLE
-- ------------------------------------------------------------
-- 1a. If profiles doesn't exist yet, run docs/supabase-profiles-migration.sql first
-- 1b. Add new columns to existing profiles:
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS company text,
  ADD COLUMN IF NOT EXISTS avatar_url text,
  ADD COLUMN IF NOT EXISTS newsletter_opt_in boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS preferred_contact_method text DEFAULT 'email';

-- ------------------------------------------------------------
-- 2. NOTIFICATIONS TABLE (for realtime)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL,
  title text NOT NULL,
  body text,
  link_url text,
  read_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications (mark read)"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id);

-- Enable Realtime for notifications (run in Database → Replication in Supabase Dashboard)
-- Or via: ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- ------------------------------------------------------------
-- 3. CONTACT SUBMISSIONS (lead backup)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  company text,
  phone text,
  website text,
  country text,
  message text NOT NULL,
  source text DEFAULT 'contact-form',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anon insert for contact API"
  ON public.contact_submissions FOR INSERT
  WITH CHECK (true);
CREATE POLICY "No select for anon"
  ON public.contact_submissions FOR SELECT
  USING (false);

-- ------------------------------------------------------------
-- 4. NEWSLETTER SUBSCRIBERS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  source text DEFAULT 'website',
  opted_in_at timestamptz DEFAULT now(),
  unsubscribed_at timestamptz
);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anon insert"
  ON public.newsletter_subscribers FOR INSERT
  WITH CHECK (true);
CREATE POLICY "No select for anon"
  ON public.newsletter_subscribers FOR SELECT
  USING (false);

-- ------------------------------------------------------------
-- 5. WISHLISTS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wishlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_handle text NOT NULL,
  product_name text,
  product_image_url text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_handle)
);

ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own wishlist"
  ON public.wishlists FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own wishlist"
  ON public.wishlists FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own wishlist"
  ON public.wishlists FOR DELETE
  USING (auth.uid() = user_id);

-- ------------------------------------------------------------
-- 6. RESOURCE FEEDBACK
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resource_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_slug text NOT NULL,
  helpful boolean NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.resource_feedback ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (anonymous or authenticated)
CREATE POLICY "Allow insert feedback"
  ON public.resource_feedback FOR INSERT
  WITH CHECK (true);
CREATE POLICY "No select for public"
  ON public.resource_feedback FOR SELECT
  USING (false);

-- ------------------------------------------------------------
-- 7. ENABLE REALTIME FOR NOTIFICATIONS
-- Run in Supabase Dashboard: Database → Replication → Enable for notifications
-- Or uncomment and run:
-- ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
-- ------------------------------------------------------------
