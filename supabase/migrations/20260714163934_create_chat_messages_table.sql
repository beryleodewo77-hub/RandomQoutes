/*
# Create chat_messages table for customer service chatbot (single-tenant, no auth)

1. New Tables
- `chat_messages`
  - `id` (uuid, primary key, auto-generated)
  - `role` (text, not null) — either 'user' or 'bot'
  - `text` (text, not null) — the message content
  - `created_at` (timestamptz, default now()) — when the message was sent

2. Security
- Enable RLS on `chat_messages`.
- Allow anon + authenticated full CRUD because this is a single-tenant app
  with no sign-in screen; the data is intentionally shared/public.

3. Notes
- No `user_id` column because the app has no authentication.
- Conversation history persists across sessions/reloads.
*/

CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role text NOT NULL CHECK (role IN ('user', 'bot')),
  text text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_chat_messages" ON chat_messages;
CREATE POLICY "anon_select_chat_messages" ON chat_messages FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_chat_messages" ON chat_messages;
CREATE POLICY "anon_insert_chat_messages" ON chat_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_chat_messages" ON chat_messages;
CREATE POLICY "anon_delete_chat_messages" ON chat_messages FOR DELETE
  TO anon, authenticated USING (true);
