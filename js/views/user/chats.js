/**
 * VYRA Conversations Inbox & Real-Time Chat Room Views
 */
let _lastInboxSyncAt = 0;

function isBotProfile(profile, userId) {
  if (!profile) return /^u\d+$/.test(String(userId || ''));
  return profile.isBot === true || /^u\d+$/.test(String(profile.id || '')) || !!profile.botScript;
}

async function syncRemoteChatsIntoInbox() {
  const now = Date.now();
  if (now - _lastInboxSyncAt < 20000) return;
  _lastInboxSyncAt = now;

  if (!window.JahuriyaDB || typeof window.JahuriyaDB.fetchUserChats !== 'function' || !state.currentUser) return;
  if (typeof syncGlobalProfilesIntoExplore === 'function') {
    await syncGlobalProfilesIntoExplore();
  }
  const remoteChats = await window.JahuriyaDB.fetchUserChats(state.currentUser.id);
  if (!Array.isArray(remoteChats) || remoteChats.length === 0) return;

  let changed = false;
  remoteChats.forEach(rc => {
    const peerId = rc.user1_id === state.currentUser.id ? rc.user2_id : rc.user1_id;
    if (!peerId || peerId === state.currentUser.id) return;
    const existing = state.chats.find(c => c.userId === peerId);
    if (!existing) {
      state.chats.unshift({
        userId: peerId,
        unreadCount: 1,
        messages: rc.last_message ? [{
          id: 'm_preview_' + rc.id,
          sender: peerId,
          text: rc.last_message,
          time: new Date(rc.last_message_time || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }] : []
      });
      changed = true;
    }
  });
  if (changed) {
    saveState();
    if (window.currentRoute === 'chats') {
      const root = document.getElementById('app-root');
      if (root) {
        renderChatsInboxScreen(root, true);
        if (window.lucide) lucide.createIcons();
      }
    }
  }
}

function renderChatsInboxScreen(container, skipRemoteSync = false) {
      if (!skipRemoteSync) {
        syncRemoteChatsIntoInbox();
      }
      const esc = typeof window.escapeHtml === 'function' ? window.escapeHtml : (s) => String(s || '');
      const activeChats = state.chats.map(chat => {
        const otherUser = state.profiles.find(p => p.id === chat.userId);
        const lastMsg = chat.messages[chat.messages.length - 1];
        return { chat, otherUser, lastMsg };
      }).filter(item => item.otherUser && !state.blockedUserIds.includes(item.otherUser.id));

      container.innerHTML = `
        <div class="flex-1 flex flex-col max-w-xl w-full mx-auto pb-28 sm:pb-32">
          <div class="p-4 sm:p-6 border-b border-surface-border bg-surface/40 flex items-center justify-between">
            <div>
              <h1 class="text-2xl font-black text-ivory">Conversations</h1>
              <p class="text-xs text-muted">Text-only verified communication</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-surface-secondary text-xs font-semibold border border-surface-border text-ivory">
              ${activeChats.length} Active
            </span>
          </div>

          <div class="p-4 space-y-2 flex-1">
            ${activeChats.length === 0 ? `
              <div class="text-center py-16 space-y-3 bg-surface/30 rounded-2xl border border-surface-border p-6">
                <i data-lucide="message-square" class="w-8 h-8 text-muted mx-auto"></i>
                <h3 class="text-sm font-semibold text-ivory">No Active Chats</h3>
                <p class="text-xs text-muted">Discover people in Explore and initiate a conversation or game.</p>
                <button onclick="navigateTo('explore')" class="px-4 py-2 rounded-xl bg-gradient-ruby text-xs font-semibold text-white">Find People</button>
              </div>
            ` : activeChats.map(({ chat, otherUser, lastMsg }) => `
              <div onclick="navigateTo('chat', { id: '${otherUser.id}' })" class="p-3.5 bg-surface border border-surface-border hover:border-ruby/40 rounded-2xl flex items-center gap-3 cursor-pointer transition shadow-card">
                <div class="relative">
                  <img src="${otherUser.avatar}" alt="${otherUser.name}" class="w-13 h-13 w-12 h-12 rounded-2xl object-cover border border-surface-border">
                  ${otherUser.isOnline ? `<span class="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-surface"></span>` : ''}
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between">
                    <h3 class="text-sm font-bold text-ivory truncate">${esc(otherUser.name)}</h3>
                    <span class="text-[10px] text-muted">${lastMsg ? esc(lastMsg.time) : ''}</span>
                  </div>
                  <p class="text-xs text-muted truncate mt-0.5">${lastMsg ? (lastMsg.sender === 'me' ? 'You: ' : '') + esc(lastMsg.text) : 'Conversation started.'}</p>
                </div>
                ${chat.unreadCount > 0 ? `
                  <span class="w-5 h-5 rounded-full bg-ruby-vivid text-white text-[10px] font-bold flex items-center justify-center shadow-ruby-sm">
                    ${chat.unreadCount}
                  </span>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
        ${getUserBottomNav('chats')}
      `;
    }

    function startConversationWith(userId) {
      let chat = state.chats.find(c => c.userId === userId);
      const targetProfile = state.profiles.find(p => p.id === userId);
      const isBot = isBotProfile(targetProfile, userId);
      if (!chat) {
        const openerText = isBot ? (targetProfile?.botScript?.opener || 'Hey! Kaise ho? Kya chal raha hai?') : '';
        chat = {
          userId,
          unreadCount: 0,
          messages: openerText ? [
            { id: 'm_init_' + Date.now(), sender: userId, text: openerText, time: 'Just now' }
          ] : []
        };
        state.chats.unshift(chat);
        saveState();
      }
      navigateTo('chat', { id: userId });
    }

    /**
     * SCREEN: TEXT-ONLY CHAT ROOM
     */

async function syncRealChatHistory(userId) {
      if (!window.JahuriyaDB || typeof window.JahuriyaDB.fetchChatMessages !== 'function' || !state.currentUser) return;
      const rows = await window.JahuriyaDB.fetchChatMessages(state.currentUser.id, userId, 50);
      if (!Array.isArray(rows) || rows.length === 0) return;

      const chat = state.chats.find(c => c.userId === userId);
      if (!chat) return;

      const existingIds = new Set(chat.messages.map(m => m.id));
      let added = false;
      rows.forEach(r => {
        if (!r || !r.id || existingIds.has(r.id)) return;
        chat.messages.push({
          id: r.id,
          sender: r.sender_id === state.currentUser.id ? 'me' : r.sender_id,
          text: r.text,
          time: new Date(r.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        added = true;
      });

      if (added) {
        if (chat.messages.length > 200) chat.messages = chat.messages.slice(-200);
        saveState();
        if (window.currentRoute === 'chat' && window.routeParams && window.routeParams.id === userId) {
          const root = document.getElementById('app-root');
          if (root) {
            renderChatRoomScreen(root, userId, true);
            if (window.lucide) lucide.createIcons();
          }
        }
      }
}

function renderChatRoomScreen(container, userId, skipRemoteFetch = false) {
      const otherUser = state.profiles.find(p => p.id === userId);
      let chat = state.chats.find(c => c.userId === userId);

      if (!otherUser) {
        navigateTo('chats');
        return;
      }
      if (!chat) {
        chat = { userId, unreadCount: 0, messages: [] };
        state.chats.unshift(chat);
      }
      // Clear unread
      chat.unreadCount = 0;
      saveState();

      const isBot = isBotProfile(otherUser, userId);
      if (!isBot && !skipRemoteFetch) {
        syncRealChatHistory(userId);
      }

      const esc = typeof window.escapeHtml === 'function' ? window.escapeHtml : (s) => String(s || '');
      const isTyping = !!activeTypingUsers[userId];

      container.innerHTML = `
        <div class="fixed inset-0 z-30 bg-surface-lilac flex justify-center overflow-hidden">
          <div class="flex-1 min-h-0 h-full flex flex-col max-w-2xl w-full bg-surface-lilac overflow-hidden">
          <!-- Chat Header -->
          <div class="shrink-0 p-3 sm:p-3.5 bg-surface border-b border-surface-border flex items-center justify-between gap-2 z-20 shadow-sm">
            <div class="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <button onclick="navigateTo('chats')" class="p-2 rounded-xl bg-surface-secondary text-muted hover:text-ivory transition shrink-0">
                <i data-lucide="arrow-left" class="w-4 h-4"></i>
              </button>
              <div class="flex items-center gap-2 sm:gap-2.5 cursor-pointer min-w-0 flex-1" onclick="navigateTo('profile', { id: '${otherUser.id}' })">
                <div class="relative shrink-0">
                  <img src="${otherUser.avatar}" alt="${otherUser.name}" class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover">
                  ${otherUser.isOnline ? `<span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border border-surface"></span>` : ''}
                </div>
                <div class="min-w-0 flex-1">
                  <h3 class="text-xs sm:text-sm font-bold text-ivory leading-tight truncate">${esc(otherUser.name)}, ${otherUser.age}</h3>
                  <span id="chat-header-status" class="text-[10px] ${isTyping ? 'text-ruby font-semibold animate-pulse' : 'text-muted'} block truncate">
                    ${isTyping ? 'typing...' : `${esc(otherUser.city)} • ${esc(otherUser.vibe || 'Online')}`}
                  </span>
                </div>
              </div>
            </div>

            <!-- Top Actions: Invite to Game & Chat Menu -->
            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button onclick="openGameInviteModal('${otherUser.id}')" class="px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-ruby text-white font-semibold text-[11px] sm:text-xs shadow-ruby flex items-center gap-1.5 hover:opacity-95 transition whitespace-nowrap shrink-0">
                <i data-lucide="gamepad-2" class="w-3.5 h-3.5 shrink-0"></i>
                <span class="hidden min-[380px]:inline">Invite to Game</span>
                <span class="min-[380px]:hidden">Play</span>
              </button>

              <button onclick="openChatOptions('${otherUser.id}')" class="p-2 rounded-xl bg-surface-secondary text-muted hover:text-ivory transition shrink-0">
                <i data-lucide="more-vertical" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <!-- Message History Area -->
          <div id="messages-scroller" class="flex-1 min-h-0 overflow-y-auto overscroll-y-contain p-3 sm:p-4 space-y-3">
            <div class="text-center my-2">
              <span class="px-3 py-1 rounded-full bg-surface-secondary text-[10px] text-muted border border-surface-border">
                ${esc(otherUser.name)} (${esc(otherUser.vibe || 'Verified')}) • Text-only room
              </span>
            </div>

            ${chat.messages.map(m => `
              <div class="flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}">
                <div class="max-w-[80%] rounded-2xl px-4 py-2.5 text-xs ${
                  m.sender === 'me'
                    ? 'bg-ruby text-white rounded-br-none shadow-ruby-sm'
                    : 'bg-surface border border-surface-border text-ivory rounded-bl-none shadow-sm'
                }">
                  <p class="leading-relaxed break-words">${esc(m.text)}</p>
                  <span class="text-[9px] block text-right mt-1 opacity-70">${esc(m.time)}${m.sender === 'me' ? ' ✓✓' : ''}</span>
                </div>
              </div>
            `).join('')}

            ${isTyping ? `
              <div class="flex justify-start">
                <div class="bg-surface border border-surface-border text-muted rounded-2xl rounded-bl-none px-4 py-2.5 text-xs flex items-center gap-1.5 shadow-sm">
                  <span class="w-1.5 h-1.5 rounded-full bg-ruby animate-bounce"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-ruby animate-bounce" style="animation-delay:0.15s"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-ruby animate-bounce" style="animation-delay:0.3s"></span>
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Quick Hinglish Conversation Chips -->
          <div class="shrink-0 px-3 pt-2 bg-surface border-t border-surface-border flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button type="button" onclick="sendQuickChip('${otherUser.id}', 'Hii! Kaise ho?')" class="px-2.5 py-1 rounded-full bg-surface-secondary hover:bg-vyra-selected text-[11px] text-muted hover:text-ruby border border-surface-border shrink-0 transition">Hii! Kaise ho?</button>
            <button type="button" onclick="sendQuickChip('${otherUser.id}', 'Abhi kya kar rahe ho?')" class="px-2.5 py-1 rounded-full bg-surface-secondary hover:bg-vyra-selected text-[11px] text-muted hover:text-ruby border border-surface-border shrink-0 transition">Kya kar rahe ho?</button>
            <button type="button" onclick="sendQuickChip('${otherUser.id}', 'Khane me kya pasand hai tumhe?')" class="px-2.5 py-1 rounded-full bg-surface-secondary hover:bg-vyra-selected text-[11px] text-muted hover:text-ruby border border-surface-border shrink-0 transition">Khana &amp; Chai?</button>
            <button type="button" onclick="sendQuickChip('${otherUser.id}', 'Kaam aur weekend kaisa chal raha hai?')" class="px-2.5 py-1 rounded-full bg-surface-secondary hover:bg-vyra-selected text-[11px] text-muted hover:text-ruby border border-surface-border shrink-0 transition">Work &amp; Weekend?</button>
            <button type="button" onclick="sendQuickChip('${otherUser.id}', 'Koi achha gaana ya movie batao')" class="px-2.5 py-1 rounded-full bg-surface-secondary hover:bg-vyra-selected text-[11px] text-muted hover:text-ruby border border-surface-border shrink-0 transition">Music / Movies?</button>
            <button type="button" onclick="sendQuickChip('${otherUser.id}', 'Chalo Ludo khelte hain!')" class="px-2.5 py-1 rounded-full bg-vyra-selected hover:bg-[#E5D2E4] text-[11px] text-ruby border border-[#E0CFDF] shrink-0 transition font-medium">🎲 Ludo khelte hain!</button>
          </div>

          <!-- Composer Bar -->
          <form onsubmit="handleSendMessage(event, '${otherUser.id}')" class="shrink-0 p-2.5 sm:p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-surface flex items-center gap-2">
            <input type="text" id="chat-input" placeholder="Message ${otherUser.name} in Hinglish..." autocomplete="off"
              class="flex-1 min-w-0 bg-surface-secondary border border-surface-border rounded-xl px-3.5 sm:px-4 py-2.5 text-xs text-ivory focus:outline-none focus:border-ruby transition">
            <button type="submit" class="p-2.5 rounded-xl bg-gradient-ruby text-white shadow-ruby hover:opacity-95 transition flex items-center justify-center shrink-0">
              <i data-lucide="send" class="w-4 h-4"></i>
            </button>
          </form>
          </div>
        </div>
      `;

      // Scroll to bottom
      setTimeout(() => {
        const scroller = document.getElementById('messages-scroller');
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
      }, 50);
    }

    function sendQuickChip(userId, chipText) {
      const input = document.getElementById('chat-input');
      if (input) {
        input.value = chipText;
        handleSendMessage(new Event('submit'), userId);
      }
    }

    function handleSendMessage(e, userId) {
      if (e && e.preventDefault) e.preventDefault();
      const input = document.getElementById('chat-input');
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;

      const chat = state.chats.find(c => c.userId === userId);
      const targetProfile = state.profiles.find(p => p.id === userId);
      if (chat && targetProfile) {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const msgId = 'm_' + Date.now();
        
        chat.messages.push({
          id: msgId,
          sender: 'me',
          text,
          time: timeStr
        });
        if (chat.messages.length > 200) {
          chat.messages = chat.messages.slice(-200);
        }
        saveState();
        input.value = '';

        const isBot = isBotProfile(targetProfile, userId);

        // Real user-to-user chat: dispatch to Supabase Realtime and skip bot auto-reply
        if (!isBot) {
          if (window.JahuriyaDB && typeof window.JahuriyaDB.sendMessage === 'function') {
            window.JahuriyaDB.sendMessage(state.currentUser ? state.currentUser.id : 'me', userId, text);
          }
          renderChatRoomScreen(document.getElementById('app-root'), userId, true);
          lucide.createIcons();
          return;
        }

        // AI Bot Persona Chat: simulate realistic human reading + typing delay (1.1s to 2.4s)
        activeTypingUsers[userId] = true;
        renderChatRoomScreen(document.getElementById('app-root'), userId, true);
        lucide.createIcons();

        const replyText = generateHumanLikeBotReply(targetProfile, text);
        const typingDuration = Math.min(2400, Math.max(1100, replyText.length * 28));

        setTimeout(() => {
          delete activeTypingUsers[userId];
          chat.messages.push({
            id: 'm_reply_' + Date.now(),
            sender: userId,
            text: replyText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          });
          saveState();
          if (currentRoute === 'chat' && routeParams.id === userId) {
            renderChatRoomScreen(document.getElementById('app-root'), userId, true);
            lucide.createIcons();
          } else {
            chat.unreadCount = (chat.unreadCount || 0) + 1;
            saveState();
            showToast(`${targetProfile.name}: ${replyText.substring(0, 36)}...`, "info");
          }

          // Realistic Human Double-Texting: ~28% chance the bot sends a natural 2nd follow-up line after a short pause
          if (Math.random() < 0.28 && !replyText.includes('?')) {
            setTimeout(() => {
              activeTypingUsers[userId] = true;
              if (currentRoute === 'chat' && routeParams.id === userId) {
                renderChatRoomScreen(document.getElementById('app-root'), userId, true);
                lucide.createIcons();
              }
              const followUpLine = pickUniqueBotLine(targetProfile, 'doubleTextFollowups');
              setTimeout(() => {
                delete activeTypingUsers[userId];
                chat.messages.push({
                  id: 'm_double_' + Date.now(),
                  sender: userId,
                  text: followUpLine,
                  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
                saveState();
                if (currentRoute === 'chat' && routeParams.id === userId) {
                  renderChatRoomScreen(document.getElementById('app-root'), userId, true);
                  lucide.createIcons();
                }
              }, 1100);
            }, 700);
          }
        }, typingDuration);
      }
    }

    function openChatOptions(userId) {
      openModal(`
        <div class="space-y-3">
          <h3 class="text-sm font-bold text-ivory">Chat Actions</h3>
          <button onclick="closeModal(); blockUser('${userId}')" class="w-full p-3 rounded-xl bg-surface-secondary hover:bg-surface-elevated text-left text-xs text-ivory flex items-center gap-2">
            <i data-lucide="user-x" class="w-4 h-4 text-muted"></i> Block this User
          </button>
          <button onclick="closeModal(); openReportModal('${userId}', 'Participant')" class="w-full p-3 rounded-xl bg-surface-secondary hover:bg-surface-elevated text-left text-xs text-red-400 flex items-center gap-2">
            <i data-lucide="flag" class="w-4 h-4"></i> Report Conversation
          </button>
          <button onclick="closeModal(); navigateTo('chats')" class="w-full p-3 rounded-xl bg-surface-secondary hover:bg-surface-elevated text-left text-xs text-muted flex items-center gap-2">
            <i data-lucide="log-out" class="w-4 h-4"></i> Exit Chat
          </button>
        </div>
      `);
    }

    /**
     * GAME INVITATION FLOW (FROM INSIDE CHAT)
     */
    function openGameInviteModal(otherUserId) {
      const activeGames = state.games.filter(g => g.enabled);
      const otherUser = state.profiles.find(p => p.id === otherUserId);

      openModal(`
        <div class="space-y-4">
          <div class="text-center">
            <div class="p-3 bg-ruby/20 border border-ruby/40 rounded-2xl w-12 h-12 flex items-center justify-center mx-auto mb-2 text-ruby-vivid">
              <i data-lucide="gamepad-2" class="w-6 h-6"></i>
            </div>
            <h3 class="text-base font-bold text-ivory">Invite to Play</h3>
            <p class="text-xs text-muted">Challenge ${otherUser.name} to a real-time mini-game</p>
          </div>

          <div class="grid grid-cols-2 gap-3 pt-2">
            ${activeGames.map(g => `
              <button onclick="sendGameInvitation('${otherUserId}', '${g.id}')" class="p-3 rounded-xl bg-surface-secondary hover:border-ruby/60 border border-surface-border text-left transition flex flex-col gap-1.5 group">
                <div class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-ruby-vivid group-hover:scale-110 transition">
                  <i data-lucide="${g.icon}" class="w-4 h-4"></i>
                </div>
                <div class="text-xs font-bold text-ivory">${g.name}</div>
                <span class="text-[10px] text-muted">${g.category}</span>
              </button>
            `).join('')}
          </div>

          <button onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-surface-secondary text-xs text-muted">Cancel</button>
        </div>
      `);
    }

    function sendGameInvitation(otherUserId, gameId) {
      closeModal();
      const game = state.games.find(g => g.id === gameId);
      const otherUser = state.profiles.find(p => p.id === otherUserId);

      // Show invitation simulate modal
      openModal(`
        <div class="text-center space-y-4 py-2">
          <div class="relative w-16 h-16 mx-auto">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-ruby opacity-75"></span>
            <div class="relative w-16 h-16 rounded-full bg-surface-secondary border border-ruby-vivid flex items-center justify-center text-ruby-vivid">
              <i data-lucide="clock" class="w-7 h-7"></i>
            </div>
          </div>
          <div>
            <h3 class="text-base font-bold text-ivory">Invitation Sent</h3>
            <p class="text-xs text-muted mt-1">Waiting for <strong>${otherUser.name}</strong> to accept your <strong>${game.name}</strong> challenge...</p>
          </div>

          <!-- Simulation Controls for Client Demo -->
          <div class="bg-surface-secondary p-3 rounded-xl border border-surface-border text-xs text-muted space-y-2">
            <p class="font-medium text-ivory">Simulate Opponent Decision:</p>
            <div class="flex gap-2">
              <button onclick="acceptGameInvitation('${gameId}', '${otherUserId}')" class="flex-1 py-2 rounded-lg bg-vyra-success-bg hover:bg-[#D4EFE0] border border-[#BCE4CD] text-vyra-success font-semibold text-xs transition">
                Simulate Accept
              </button>
              <button onclick="declineGameInvitation('${otherUserId}')" class="flex-1 py-2 rounded-lg bg-vyra-danger-bg hover:bg-[#FAD4DB] border border-[#F5B8C4] text-vyra-danger font-semibold text-xs transition">
                Simulate Decline
              </button>
            </div>
          </div>
        </div>
      `);
    }

    function acceptGameInvitation(gameId, opponentId) {
      closeModal();
      showToast("Challenge Accepted! Launching Arena...", "success");
      navigateTo('game-play', { gameId, mode: 'vs_player', context: { source: 'chat', opponentId } });
    }

    function declineGameInvitation(opponentId) {
      closeModal();
      showToast("The opponent was unable to play right now.", "info");
      navigateTo('chat', { id: opponentId });
    }

    /**
     * SCREEN: MINI-GAMES ARENA / LIBRARY
     */
