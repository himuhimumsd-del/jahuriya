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

-- ========================================================
-- ENABLE ROW LEVEL SECURITY & OPEN POLICIES FOR WEB APP
-- ========================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.device_locks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_leaderboard ENABLE ROW LEVEL SECURITY;

-- Allow read/write access via Publishable Anon API Key
DROP POLICY IF EXISTS "Public access to profiles" ON public.profiles;
CREATE POLICY "Public access to profiles" ON public.profiles FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to chats" ON public.chats;
CREATE POLICY "Public access to chats" ON public.chats FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to messages" ON public.messages;
CREATE POLICY "Public access to messages" ON public.messages FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to transactions" ON public.transactions;
CREATE POLICY "Public access to transactions" ON public.transactions FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to device_locks" ON public.device_locks;
CREATE POLICY "Public access to device_locks" ON public.device_locks FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public access to game_leaderboard" ON public.game_leaderboard;
CREATE POLICY "Public access to game_leaderboard" ON public.game_leaderboard FOR ALL USING (true) WITH CHECK (true);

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

