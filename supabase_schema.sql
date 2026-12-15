-- ========================================================
-- JAHURIYA PRODUCTION SUPABASE DATABASE SCHEMA
-- ========================================================

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id TEXT PRIMARY KEY,
    phone TEXT,
    name TEXT NOT NULL,
    age INTEGER DEFAULT 22,
    gender TEXT DEFAULT 'female',
    bio TEXT,
    city TEXT DEFAULT 'Mumbai',
    avatar TEXT,
    photos JSONB DEFAULT '[]'::jsonb,
    interests JSONB DEFAULT '[]'::jsonb,
    badges JSONB DEFAULT '[]'::jsonb,
    is_verified BOOLEAN DEFAULT false,
    is_vip BOOLEAN DEFAULT false,
    coins INTEGER DEFAULT 100,
    lat DOUBLE PRECISION DEFAULT 19.0760,
    lng DOUBLE PRECISION DEFAULT 72.8777,
    is_online BOOLEAN DEFAULT true,
    last_active TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Chats Conversation Thread
CREATE TABLE IF NOT EXISTS public.chats (
    id TEXT PRIMARY KEY,
    user1_id TEXT NOT NULL,
    user2_id TEXT NOT NULL,
    last_message TEXT DEFAULT '',
    last_message_time TIMESTAMPTZ DEFAULT NOW(),
    unread_user1 INTEGER DEFAULT 0,
    unread_user2 INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Live 1-on-1 Messages
CREATE TABLE IF NOT EXISTS public.messages (
    id TEXT PRIMARY KEY,
    chat_id TEXT NOT NULL,
    sender_id TEXT NOT NULL,
    receiver_id TEXT NOT NULL,
    text TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. In-App Wallet & Coin Transactions
CREATE TABLE IF NOT EXISTS public.transactions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    amount NUMERIC DEFAULT 0,
    coins_added INTEGER DEFAULT 0,
    package_name TEXT DEFAULT 'Coin Pack',
    payment_gateway TEXT DEFAULT 'cashfree',
    payment_id TEXT,
    status TEXT DEFAULT 'completed',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Anti-Fraud & Device Locks
CREATE TABLE IF NOT EXISTS public.device_locks (
    device_hash TEXT PRIMARY KEY,
    user_id TEXT,
    status TEXT DEFAULT 'active',
    violations INTEGER DEFAULT 0,
    last_seen TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Casual Game Leaderboards (Ludo & Cyber Runner)
CREATE TABLE IF NOT EXISTS public.game_leaderboard (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    user_name TEXT NOT NULL,
    game_id TEXT NOT NULL,
    score INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. User Moderation Reports
CREATE TABLE IF NOT EXISTS public.reports (
    id TEXT PRIMARY KEY,
    reporter_id TEXT NOT NULL,
    reporter_name TEXT,
    reported_id TEXT NOT NULL,
    reported_name TEXT,
    category TEXT NOT NULL,
    detail TEXT,
    status TEXT DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Ban Appeals Desk
CREATE TABLE IF NOT EXISTS public.ban_appeals (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    user_name TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    fee INTEGER DEFAULT 99,
    paid BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================================
-- ENABLE ROW LEVEL SECURITY & STRICT AUTH-SCOPED POLICIES
-- ========================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.device_locks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_leaderboard ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ban_appeals ENABLE ROW LEVEL SECURITY;

-- Profiles: public read for discovery, owner-only write
DROP POLICY IF EXISTS "Public access to profiles" ON public.profiles;
DROP POLICY IF EXISTS "Profiles public read" ON public.profiles;
DROP POLICY IF EXISTS "Profiles owner insert" ON public.profiles;
DROP POLICY IF EXISTS "Profiles owner update" ON public.profiles;
CREATE POLICY "Profiles public read" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Profiles owner insert" ON public.profiles FOR INSERT WITH CHECK (auth.uid()::text = id);
CREATE POLICY "Profiles owner update" ON public.profiles FOR UPDATE USING (auth.uid()::text = id) WITH CHECK (auth.uid()::text = id);

-- Chats: participant-only read/write
DROP POLICY IF EXISTS "Public access to chats" ON public.chats;
DROP POLICY IF EXISTS "Chats participant read" ON public.chats;
DROP POLICY IF EXISTS "Chats participant insert" ON public.chats;
DROP POLICY IF EXISTS "Chats participant update" ON public.chats;
CREATE POLICY "Chats participant read" ON public.chats FOR SELECT USING (auth.uid()::text = user1_id OR auth.uid()::text = user2_id);
CREATE POLICY "Chats participant insert" ON public.chats FOR INSERT WITH CHECK (auth.uid()::text = user1_id OR auth.uid()::text = user2_id);
CREATE POLICY "Chats participant update" ON public.chats FOR UPDATE USING (auth.uid()::text = user1_id OR auth.uid()::text = user2_id);

-- Messages: participant-only read, sender-only insert
DROP POLICY IF EXISTS "Public access to messages" ON public.messages;
DROP POLICY IF EXISTS "Messages participant read" ON public.messages;
DROP POLICY IF EXISTS "Messages sender insert" ON public.messages;
DROP POLICY IF EXISTS "Messages participant update" ON public.messages;
CREATE POLICY "Messages participant read" ON public.messages FOR SELECT USING (auth.uid()::text = sender_id OR auth.uid()::text = receiver_id);
CREATE POLICY "Messages sender insert" ON public.messages FOR INSERT WITH CHECK (auth.uid()::text = sender_id);
CREATE POLICY "Messages participant update" ON public.messages FOR UPDATE USING (auth.uid()::text = sender_id OR auth.uid()::text = receiver_id);

-- Transactions: owner-only read & insert
DROP POLICY IF EXISTS "Public access to transactions" ON public.transactions;
DROP POLICY IF EXISTS "Transactions owner read" ON public.transactions;
DROP POLICY IF EXISTS "Transactions owner insert" ON public.transactions;
CREATE POLICY "Transactions owner read" ON public.transactions FOR SELECT USING (auth.uid()::text = user_id);
CREATE POLICY "Transactions owner insert" ON public.transactions FOR INSERT WITH CHECK (auth.uid()::text = user_id);

-- Device Locks: owner-only read/write
DROP POLICY IF EXISTS "Public access to device_locks" ON public.device_locks;
DROP POLICY IF EXISTS "Device locks owner read" ON public.device_locks;
DROP POLICY IF EXISTS "Device locks owner write" ON public.device_locks;
DROP POLICY IF EXISTS "Device locks owner update" ON public.device_locks;
CREATE POLICY "Device locks owner read" ON public.device_locks FOR SELECT USING (auth.uid()::text = user_id);
CREATE POLICY "Device locks owner write" ON public.device_locks FOR INSERT WITH CHECK (auth.uid()::text = user_id);
CREATE POLICY "Device locks owner update" ON public.device_locks FOR UPDATE USING (auth.uid()::text = user_id);

-- Game Leaderboard: public read, owner-only write
DROP POLICY IF EXISTS "Public access to game_leaderboard" ON public.game_leaderboard;
DROP POLICY IF EXISTS "Leaderboard public read" ON public.game_leaderboard;
DROP POLICY IF EXISTS "Leaderboard owner insert" ON public.game_leaderboard;
DROP POLICY IF EXISTS "Leaderboard owner update" ON public.game_leaderboard;
CREATE POLICY "Leaderboard public read" ON public.game_leaderboard FOR SELECT USING (true);
CREATE POLICY "Leaderboard owner insert" ON public.game_leaderboard FOR INSERT WITH CHECK (auth.uid()::text = user_id);
CREATE POLICY "Leaderboard owner update" ON public.game_leaderboard FOR UPDATE USING (auth.uid()::text = user_id);

-- Reports: reporter-only read & insert (service_role bypasses RLS for Admin)
DROP POLICY IF EXISTS "Reports owner read" ON public.reports;
DROP POLICY IF EXISTS "Reports owner insert" ON public.reports;
CREATE POLICY "Reports owner read" ON public.reports FOR SELECT USING (auth.uid()::text = reporter_id);
CREATE POLICY "Reports owner insert" ON public.reports FOR INSERT WITH CHECK (auth.uid()::text = reporter_id);

-- Ban Appeals: owner-only read & insert
DROP POLICY IF EXISTS "Appeals owner read" ON public.ban_appeals;
DROP POLICY IF EXISTS "Appeals owner insert" ON public.ban_appeals;
CREATE POLICY "Appeals owner read" ON public.ban_appeals FOR SELECT USING (auth.uid()::text = user_id);
CREATE POLICY "Appeals owner insert" ON public.ban_appeals FOR INSERT WITH CHECK (auth.uid()::text = user_id);

-- ========================================================
-- AVATARS STORAGE BUCKET (PUBLIC READ, AUTHENTICATED UPLOAD)
-- ========================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Avatars public read" ON storage.objects;
DROP POLICY IF EXISTS "Avatars authenticated upload" ON storage.objects;
CREATE POLICY "Avatars public read" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "Avatars authenticated upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.role() = 'authenticated');

-- ========================================================
-- ENABLE SUPABASE REALTIME REPLICATION FOR LIVE CHAT
-- ========================================================
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.chats;

-- ========================================================
-- HIGH-TRAFFIC PERFORMANCE INDEXES (ZERO-LAG QUERIES)
-- ========================================================
CREATE INDEX IF NOT EXISTS idx_profiles_last_active ON public.profiles (last_active DESC);
CREATE INDEX IF NOT EXISTS idx_messages_chat_created ON public.messages (chat_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_receiver ON public.messages (receiver_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chats_user1_time ON public.chats (user1_id, last_message_time DESC);
CREATE INDEX IF NOT EXISTS idx_chats_user2_time ON public.chats (user2_id, last_message_time DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON public.transactions (status, created_at DESC);

