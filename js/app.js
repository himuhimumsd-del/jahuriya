/**
 * VYRA Application Entrypoint & Lifecycle Initializer
 */
window.bindRealtimeChatListener = function() {
  if (!window.JahuriyaDB || !window.state || !state.currentUser || !state.currentUser.id) return;
  window.JahuriyaDB.subscribeToLiveMessages(state.currentUser.id, function(newMsg) {
    if (!newMsg || !newMsg.sender_id) return;
    let chat = state.chats.find(c => c.userId === newMsg.sender_id);
    if (!chat) {
      chat = { userId: newMsg.sender_id, unreadCount: 0, messages: [] };
      state.chats.unshift(chat);
    }
    const msgId = newMsg.id || ('m_' + Date.now());
    if (chat.messages.some(m => m.id === msgId)) return;

    chat.messages.push({
      id: msgId,
      sender: newMsg.sender_id,
      text: newMsg.text,
      time: new Date(newMsg.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    if (chat.messages.length > 200) {
      chat.messages = chat.messages.slice(-200);
    }

    if (window.currentRoute === 'chat' && window.routeParams && window.routeParams.id === newMsg.sender_id) {
      saveState();
      const container = document.getElementById('app-root');
      if (container && typeof renderChatRoomScreen === 'function') {
        renderChatRoomScreen(container, newMsg.sender_id);
        if (window.lucide) lucide.createIcons();
      }
    } else {
      chat.unreadCount = (chat.unreadCount || 0) + 1;
      saveState();
      if (window.currentRoute === 'chats') {
        const container = document.getElementById('app-root');
        if (container && typeof renderChatsInboxScreen === 'function') {
          renderChatsInboxScreen(container);
          if (window.lucide) lucide.createIcons();
        }
      } else if (typeof showToast === 'function') {
        showToast('New message received!', 'info');
      }
    }
  });
};

async function initApp() {
  try {
    // Detect route from current pathname
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    if (path.startsWith('/app/explore')) currentRoute = 'explore';
    else if (path.startsWith('/app/chats')) currentRoute = 'chats';
    else if (path.startsWith('/app/games')) currentRoute = 'games';
    else if (path.startsWith('/app/settings')) currentRoute = 'settings';
    else if (path.startsWith('/register')) currentRoute = 'register';
    else currentRoute = 'welcome';

    // Restore Supabase auth session ID if active (including Magic Link / Confirm Link redirects)
    const PROTECTED_ROUTES = ['explore', 'profile', 'chats', 'chat', 'games', 'game-play', 'settings', 'edit-profile', 'profile-setup', 'banned', 'appeal-submitted'];
    const hasAuthCallback =
      window.location.hash.includes('access_token=') ||
      window.location.hash.includes('type=magiclink') ||
      window.location.hash.includes('type=signup') ||
      window.location.search.includes('code=');
    let hasActiveSession = false;

    if (window.JahuriyaDB && typeof window.JahuriyaDB.getSession === 'function') {
      let session = await window.JahuriyaDB.getSession();

      // If redirected from email link, wait briefly for supabase-js to finish parsing URL hash/code
      if ((!session || !session.user) && hasAuthCallback && window.JahuriyaDB.client && window.JahuriyaDB.client.auth) {
        session = await new Promise((resolve) => {
          let settled = false;
          const finish = (s) => {
            if (settled) return;
            settled = true;
            resolve(s || null);
          };
          const { data: sub } = window.JahuriyaDB.client.auth.onAuthStateChange((_event, nextSession) => {
            if (nextSession && nextSession.user) {
              if (sub && sub.subscription) sub.subscription.unsubscribe();
              finish(nextSession);
            }
          });
          setTimeout(async () => {
            if (sub && sub.subscription) sub.subscription.unsubscribe();
            const fallback = await window.JahuriyaDB.getSession();
            finish(fallback);
          }, 2200);
        });
      }

      if (session && session.user && window.state && state.currentUser) {
        hasActiveSession = true;
        window.__jahuriyaAuthed = true;
        state.currentUser.isAuthenticated = true;
        state.currentUser.accountStatus = 'active';
        state.currentUser.id = session.user.id;
        if (session.user.email) state.currentUser.email = session.user.email;

        if (hasAuthCallback) {
          let hasProfile = false;
          if (typeof window.JahuriyaDB.fetchUserProfile === 'function') {
            const remoteProfile = await window.JahuriyaDB.fetchUserProfile(session.user.id);
            if (remoteProfile && remoteProfile.name && remoteProfile.name !== 'Alex Mercer' && remoteProfile.name !== 'Jahuriya Member') {
              state.currentUser.name = remoteProfile.name;
              if (remoteProfile.bio) state.currentUser.bio = remoteProfile.bio;
              if (remoteProfile.city) state.currentUser.city = remoteProfile.city;
              if (remoteProfile.avatar) state.currentUser.avatar = remoteProfile.avatar;
              state.currentUser.profileCompleted = true;
              hasProfile = true;
            }
          }
          currentRoute = hasProfile ? 'explore' : 'profile-setup';
          if (window.history && window.history.replaceState) {
            window.history.replaceState({}, '', hasProfile ? '/app/explore/' : '/profile-setup/');
          }
          try {
            localStorage.setItem('jahuriya_auth_verified_at', String(Date.now()));
            if (typeof BroadcastChannel !== 'undefined') {
              const bc = new BroadcastChannel('jahuriya_auth');
              bc.postMessage({ type: 'VERIFIED', userId: session.user.id });
              bc.close();
            }
          } catch (e) {}
          if (typeof showToast === 'function') {
            showToast(hasProfile ? 'Email verified! Welcome to Jahuriya.' : 'Email verified! Complete your profile.', 'success');
          }
        }
        saveState();
      }
    }

    // Strict Auth Gate: Never allow unauthenticated / shared links to open /app/* directly
    if (!hasActiveSession) {
      window.__jahuriyaAuthed = false;
      if (window.state && state.currentUser) {
        state.currentUser.isAuthenticated = false;
      }
      if (PROTECTED_ROUTES.includes(currentRoute)) {
        currentRoute = 'welcome';
        if (window.history && window.history.replaceState && window.location.protocol !== 'file:') {
          window.history.replaceState({}, '', '/');
        }
      }
    }

    renderCurrentRoute();
    window.bindRealtimeChatListener();
  } catch (err) {
    console.error("Initialization error:", err);
  }
}

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
