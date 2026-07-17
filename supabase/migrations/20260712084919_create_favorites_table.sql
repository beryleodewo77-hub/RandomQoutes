/*
# Create favorites table for quote generator (single-tenant, no auth)

1. New Tables
- `favorites`
  - `id` (uuid, primary key, auto-generated)
  - `quote_text` (text, not null) — the quote text
  - `author` (text, not null) — the quote author
  - `category` (text, not null) — the quote category
  - `created_at` (timestamtz, default now()) — when it was favorited

2. Security
- Enable RLS on `favorites`.
- Allow anon + authenticated full CRUD because this is a single-tenant app
  with no sign-in screen; the data is intentionally shared/public.

3. Notes
- No `user_id` column because the app has no authentication.
- Uniqueness is enforced on (quote_text, author) so the same quote can't be favorited twice.
*/

CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_text text NOT NULL,
  author text NOT NULL,
  category text NOT NULL,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT unique_quote UNIQUE (quote_text, author)
);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_favorites" ON favorites;
CREATE POLICY "anon_select_favorites" ON favorites FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_favorites" ON favorites;
CREATE POLICY "anon_insert_favorites" ON favorites FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_favorites" ON favorites;
CREATE POLICY "anon_update_favorites" ON favorites FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_favorites" ON favorites;
CREATE POLICY "anon_delete_favorites" ON favorites FOR DELETE
  TO anon, authenticated USING (true);
