-- Wellness Tracker — Supabase Migration
-- Run this in the Supabase SQL Editor

-- Table: days
CREATE TABLE days (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date_key TEXT NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date_key)
);

-- Table: audhd
CREATE TABLE audhd (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date_key TEXT NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date_key)
);

-- Table: measurements
CREATE TABLE measurements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date_key TEXT NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date_key)
);

-- Table: gym_sessions
CREATE TABLE gym_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date_key TEXT NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date_key)
);

-- Table: user_config
CREATE TABLE user_config (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE days ENABLE ROW LEVEL SECURITY;
ALTER TABLE audhd ENABLE ROW LEVEL SECURITY;
ALTER TABLE measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE gym_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can CRUD own days" ON days
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own audhd" ON audhd
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own measurements" ON measurements
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own gym_sessions" ON gym_sessions
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own user_config" ON user_config
  FOR ALL USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX idx_days_user ON days(user_id);
CREATE INDEX idx_audhd_user ON audhd(user_id);
CREATE INDEX idx_measurements_user ON measurements(user_id);
CREATE INDEX idx_gym_sessions_user ON gym_sessions(user_id);
