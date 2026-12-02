-- ============================================================================
-- AXIOM 3D AI Companion — Supabase PostgreSQL Schema
-- Paste and run in Supabase Dashboard -> SQL Editor
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Persistent Chat Conversation History
CREATE TABLE IF NOT EXISTS public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL DEFAULT 'default',
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  source TEXT DEFAULT 'Axiom Core',
  subject TEXT DEFAULT 'General',
  mode TEXT DEFAULT 'standard',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_created
  ON public.chat_messages (session_id, created_at DESC);

-- 2. Study Notes Saved from Chat / AI Agent
CREATE TABLE IF NOT EXISTS public.study_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL DEFAULT 'default',
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  subject TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Kaggle Q&A Knowledge Datasets (RAG & Dataset Search)
CREATE TABLE IF NOT EXISTS public.kaggle_knowledge (
  id TEXT PRIMARY KEY,
  dataset TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  support TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_kaggle_knowledge_category
  ON public.kaggle_knowledge (category);
CREATE INDEX IF NOT EXISTS idx_kaggle_knowledge_fts
  ON public.kaggle_knowledge USING GIN (
    to_tsvector('english', coalesce(question, '') || ' ' || coalesce(answer, '') || ' ' || coalesce(support, ''))
  );

-- 4. User XP / Streak / Profile Telemetry
CREATE TABLE IF NOT EXISTS public.user_stats (
  session_id TEXT PRIMARY KEY,
  xp INTEGER NOT NULL DEFAULT 120,
  streak_days INTEGER NOT NULL DEFAULT 4,
  preferred_outfit TEXT NOT NULL DEFAULT 'suit',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security with permissive policies for demo / client keys
-- (Tighten policies to authenticated user IDs before multi-tenant production deploy.)
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kaggle_knowledge ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_stats ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access chat_messages') THEN
    CREATE POLICY "Allow public access chat_messages" ON public.chat_messages FOR ALL USING (true) WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access study_notes') THEN
    CREATE POLICY "Allow public access study_notes" ON public.study_notes FOR ALL USING (true) WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access kaggle_knowledge') THEN
    CREATE POLICY "Allow public access kaggle_knowledge" ON public.kaggle_knowledge FOR ALL USING (true) WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public access user_stats') THEN
    CREATE POLICY "Allow public access user_stats" ON public.user_stats FOR ALL USING (true) WITH CHECK (true);
  END IF;
END $$;
