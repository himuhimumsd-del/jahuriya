/**
 * Jahuriya Production Supabase Database & Realtime Adapter
 * Seamlessly bridges local reactive state with live Postgres & Realtime WebSockets
 */
(function() {
  const SUPABASE_URL = 'https://qlbnhpbblakkytwqxvbl.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_NfXaDjkjZBuzo8TrYWR4vw_ihIJdnxH';

  let client = null;
  let activeRealtimeChannel = null;
  let lastProfileSyncAt = 0;
  let cachedProfiles = null;
  let lastProfilesFetchAt = 0;

  function initClient() {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      try {
        client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase Client initialized & connected to qlbnhpbblakkytwqxvbl.supabase.co');
      } catch (err) {
        console.warn('⚠️ Supabase client initialization warning:', err);
      }
    }
  }

  // Sync Current User Profile to Supabase (throttled to prevent high-traffic DB write storms)
  async function syncUserProfile(user, force = false) {
    if (!client || !user) return;
    const now = Date.now();
    if (!force && now - lastProfileSyncAt < 120000) return;
    lastProfileSyncAt = now;
    try {
      const payload = {
        id: user.id || 'usr_' + Date.now(),
        name: user.name || 'Jahuriya Member',
        phone: user.phone || '',
        age: user.age || 22,
        gender: user.gender || 'female',
        bio: user.bio || '',
        city: user.city || 'Mumbai',
        avatar: user.avatar || '',
        coins: user.coins || 100,
        is_vip: !!user.isVip,
        lat: typeof user.lat === 'number' ? user.lat : 19.0760,
        lng: typeof user.lng === 'number' ? user.lng : 72.8777,
        is_online: true,
        last_active: new Date().toISOString()
      };
      await client.from('profiles').upsert(payload, { onConflict: 'id' });
    } catch (e) {
      console.warn('Supabase syncUserProfile error:', e);
    }
  }

  // Fetch verified profiles from Supabase with 60s TTL cache & bounded query for high-traffic safety
  async function fetchProfiles(forceRefresh = false) {
    if (!client) return cachedProfiles || [];
    const now = Date.now();
    if (!forceRefresh && cachedProfiles && now - lastProfilesFetchAt < 60000) {
      return cachedProfiles;
    }
    try {
      const { data, error } = await client
        .from('profiles')
        .select('id,name,age,gender,bio,city,avatar,interests,badges,is_verified,is_vip,lat,lng,is_online,last_active')
        .order('last_active', { ascending: false })
        .limit(60);
      if (error) throw error;
      cachedProfiles = data || [];
      lastProfilesFetchAt = now;
      return cachedProfiles;
    } catch (e) {
      console.warn('Supabase fetchProfiles error:', e);
      return cachedProfiles || [];
    }
  }

  // Fetch a single user's profile by ID (used on login to detect profile setup completion)
  async function fetchUserProfile(userId) {
    if (!client || !userId) return null;
    try {
      const { data, error } = await client
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();
      if (error) throw error;
      return data || null;
    } catch (e) {
      console.warn('Supabase fetchUserProfile error:', e);
      return null;
    }
  }

  // Send 1-on-1 Message to Supabase Messages Table
  async function sendMessage(senderId, receiverId, text) {
    if (!client) return;
    try {
      const chatId = [senderId, receiverId].sort().join('_');
      const msgId = 'msg_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
      
      await client.from('messages').insert({
        id: msgId,
        chat_id: chatId,
        sender_id: senderId,
        receiver_id: receiverId,
        text: text,
        created_at: new Date().toISOString()
      });

      await client.from('chats').upsert({
        id: chatId,
        user1_id: senderId,
        user2_id: receiverId,
        last_message: text,
        last_message_time: new Date().toISOString()
      }, { onConflict: 'id' });
    } catch (e) {
      console.warn('Supabase sendMessage error:', e);
    }
  }

  // Fetch latest 50 messages for a 1-on-1 chat (bounded query for high-traffic safety)
  async function fetchChatMessages(userId1, userId2, limit = 50) {
    if (!client || !userId1 || !userId2) return [];
    try {
      const chatId = [userId1, userId2].sort().join('_');
      const { data, error } = await client
        .from('messages')
        .select('id,sender_id,receiver_id,text,created_at')
        .eq('chat_id', chatId)
        .order('created_at', { ascending: false })
        .limit(limit);
      if (error) throw error;
      return Array.isArray(data) ? data.reverse() : [];
    } catch (e) {
      console.warn('Supabase fetchChatMessages error:', e);
      return [];
    }
  }

  // Fetch active conversation threads for the current user
  async function fetchUserChats(myUserId) {
    if (!client || !myUserId) return [];
    try {
      const { data, error } = await client
        .from('chats')
        .select('id,user1_id,user2_id,last_message,last_message_time')
        .or(`user1_id.eq.${myUserId},user2_id.eq.${myUserId}`)
        .order('last_message_time', { ascending: false })
        .limit(40);
      if (error) throw error;
      return data || [];
    } catch (e) {
      console.warn('Supabase fetchUserChats error:', e);
      return [];
    }
  }

  // Subscribe to Realtime WebSockets for Incoming 1-on-1 Messages
  function subscribeToLiveMessages(myUserId, onReceiveCallback) {
    if (!client) return;
    if (activeRealtimeChannel) {
      try {
        client.removeChannel(activeRealtimeChannel);
      } catch (err) {}
    }

    try {
      activeRealtimeChannel = client
        .channel('public:messages')
        .on('postgres_changes', {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `receiver_id=eq.${myUserId}`
        }, (payload) => {
          console.log('⚡ Realtime message received from Supabase:', payload.new);
          if (typeof onReceiveCallback === 'function') {
            onReceiveCallback(payload.new);
          }
        })
        .subscribe();
    } catch (e) {
      console.warn('Supabase realtime subscription error:', e);
    }
  }

  // Log in-app wallet / VIP transaction
  async function recordTransaction(tx) {
    if (!client) return { ok: false, error: 'Supabase client unavailable' };
    try {
      const { data, error } = await client.from('transactions').insert({
        id: tx.id || 'tx_' + Date.now(),
        user_id: tx.userId || 'guest',
        amount: tx.amount || 0,
        coins_added: tx.coinsAdded || 0,
        package_name: tx.packageName || 'Coin Top-up',
        payment_gateway: tx.gateway || 'upi_direct',
        payment_id: tx.paymentId || ('pay_' + Math.random().toString(36).substr(2, 9)),
        status: tx.status || 'pending_verification',
        created_at: new Date().toISOString()
      }).select();
      if (error) throw error;
      return { ok: true, data };
    } catch (e) {
      console.warn('Supabase recordTransaction error:', e);
      return { ok: false, error: e.message || 'Transaction log failed' };
    }
  }

  // Fetch pending UPI/UTR transactions for Admin Approval
  async function fetchPendingTransactions() {
    if (!client) return [];
    try {
      const { data, error } = await client
        .from('transactions')
        .select('*')
        .eq('status', 'pending_verification')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      return data || [];
    } catch (e) {
      console.warn('Supabase fetchPendingTransactions error:', e);
      return [];
    }
  }

  // Approve pending UPI/UTR transaction & activate VIP in Supabase
  async function approveTransaction(txId, userId) {
    if (!client) return { ok: false, error: 'Supabase client unavailable' };
    try {
      const { error: txErr } = await client
        .from('transactions')
        .update({ status: 'completed' })
        .eq('id', txId);
      if (txErr) throw txErr;

      if (userId && userId !== 'guest') {
        await client.from('profiles').update({ is_vip: true }).eq('id', userId);
      }
      return { ok: true };
    } catch (e) {
      console.warn('Supabase approveTransaction error:', e);
      return { ok: false, error: e.message || 'Approval failed' };
    }
  }

  // Real Email OTP / Magic Link Auth (Zero-DLT, Free via Supabase Auth)
  async function sendEmailOtp(email) {
    if (!client) return { ok: false, error: 'Database connection unavailable.' };
    try {
      const redirectTarget = (typeof window !== 'undefined' && window.location && window.location.origin)
        ? window.location.origin + '/'
        : undefined;
      const { error } = await client.auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: true,
          emailRedirectTo: redirectTarget
        }
      });
      if (error) throw error;
      return { ok: true };
    } catch (e) {
      console.warn('Supabase sendEmailOtp error:', e);
      return { ok: false, error: e.message || 'Failed to send verification code.' };
    }
  }

  async function signUpWithEmailPassword(email, password) {
    if (!client) return { ok: false, error: 'Database connection unavailable.' };
    try {
      const { data, error } = await client.auth.signUp({
        email: email.trim(),
        password: password
      });
      if (error) throw error;
      return { ok: true, user: data.user, session: data.session };
    } catch (e) {
      console.warn('Supabase signUpWithEmailPassword error:', e);
      return { ok: false, error: e.message || 'Sign up failed.' };
    }
  }

  async function signInWithPassword(email, password) {
    if (!client) return { ok: false, error: 'Database connection unavailable.' };
    try {
      const { data, error } = await client.auth.signInWithPassword({
        email: email.trim(),
        password: password
      });
      if (error) throw error;
      return { ok: true, user: data.user, session: data.session };
    } catch (e) {
      console.warn('Supabase signInWithPassword error:', e);
      return { ok: false, error: e.message || 'Invalid email or password.' };
    }
  }

  async function getSession() {
    if (!client) return null;
    try {
      const { data } = await client.auth.getSession();
      return data ? data.session : null;
    } catch (e) {
      return null;
    }
  }

  async function signOut() {
    if (!client) return;
    try {
      if (activeRealtimeChannel) {
        client.removeChannel(activeRealtimeChannel);
        activeRealtimeChannel = null;
      }
      await client.auth.signOut();
    } catch (e) {}
  }

  async function verifyEmailOtp(email, token) {
    if (!client) return { ok: false, error: 'Database connection unavailable.' };
    try {
      let result = await client.auth.verifyOtp({
        email: email.trim(),
        token: token.trim(),
        type: 'signup'
      });
      if (result.error) {
        result = await client.auth.verifyOtp({
          email: email.trim(),
          token: token.trim(),
          type: 'email'
        });
      }
      if (result.error) throw result.error;
      return { ok: true, user: result.data.user, session: result.data.session };
    } catch (e) {
      console.warn('Supabase verifyEmailOtp error:', e);
      return { ok: false, error: e.message || 'Invalid or expired OTP.' };
    }
  }

  // Upload user avatar to Supabase Storage ('avatars' public bucket)
  async function uploadAvatar(userId, file) {
    if (!client) return { ok: false, error: 'Storage connection unavailable.' };
    try {
      const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
      const filePath = `${userId || 'usr'}_${Date.now()}.${ext}`;
      const { error: upErr } = await client.storage
        .from('avatars')
        .upload(filePath, file, { cacheControl: '3600', upsert: true });
      if (upErr) throw upErr;

      const { data } = client.storage.from('avatars').getPublicUrl(filePath);
      return { ok: true, url: data.publicUrl };
    } catch (e) {
      console.warn('Supabase uploadAvatar error:', e);
      return { ok: false, error: e.message || 'Avatar upload failed.' };
    }
  }

  // Submit moderation report to Supabase
  async function submitReport(report) {
    if (!client || !report) return { ok: false };
    try {
      const { error } = await client.from('reports').insert({
        id: report.id,
        reporter_id: report.reporterId || 'anonymous',
        reporter_name: report.reporterName || 'Member',
        reported_id: report.reportedId,
        reported_name: report.reportedName || 'Member',
        category: report.category,
        detail: report.detail || '',
        status: report.status || 'Pending'
      });
      if (error) throw error;
      return { ok: true };
    } catch (e) {
      console.warn('Supabase submitReport error:', e);
      return { ok: false, error: e.message };
    }
  }

  // Submit ban appeal to Supabase
  async function submitBanAppeal(appeal) {
    if (!client || !appeal) return { ok: false };
    try {
      const { error } = await client.from('ban_appeals').insert({
        id: appeal.id,
        user_id: appeal.userId,
        user_name: appeal.userName || 'Member',
        message: appeal.message,
        status: appeal.status || 'pending',
        fee: appeal.fee || 99,
        paid: !!appeal.paid
      });
      if (error) throw error;
      return { ok: true };
    } catch (e) {
      console.warn('Supabase submitBanAppeal error:', e);
      return { ok: false, error: e.message };
    }
  }

  window.JahuriyaDB = {
    init: initClient,
    syncUserProfile,
    fetchProfiles,
    fetchUserProfile,
    sendMessage,
    fetchChatMessages,
    fetchUserChats,
    subscribeToLiveMessages,
    recordTransaction,
    fetchPendingTransactions,
    approveTransaction,
    signUpWithEmailPassword,
    signInWithPassword,
    getSession,
    signOut,
    sendEmailOtp,
    verifyEmailOtp,
    uploadAvatar,
    submitReport,
    submitBanAppeal
  };

  // Auto-init client
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initClient);
  } else {
    initClient();
  }
})();

