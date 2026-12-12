/*
# Create preorders table (single-tenant, no auth)

1. New Tables
- `preorders` — заявки на ранний доступ к приложению «ЛапаРядом»
  - `id` (uuid, primary key)
  - `name` (text, not null) — имя пользователя
  - `contact` (text, not null) — телефон или электронная почта
  - `plan` (text, not null, default 'early-access') — выбранный тариф
  - `created_at` (timestamptz, default now()) — дата отправки заявки

2. Security
- Enable RLS on `preorders`.
- Grant INSERT (name, contact, plan) to `anon` and `authenticated` — the landing page has no sign-in, visitors submit the preorder form anonymously.
- No SELECT grant: visitors should not be able to read other people's applications.
*/

CREATE TABLE IF NOT EXISTS preorders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  plan text NOT NULL DEFAULT 'early-access',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE preorders ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, contact, plan) ON preorders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_preorders" ON preorders;
CREATE POLICY "anon_insert_preorders"
ON preorders FOR INSERT
TO anon, authenticated
WITH CHECK (true);
