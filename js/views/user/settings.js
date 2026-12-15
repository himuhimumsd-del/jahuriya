/**
 * VYRA Settings, Edit Profile, Support & Banned Account Views
 */
function renderSettingsScreen(container) {
      container.innerHTML = `
        <div class="flex-1 flex flex-col max-w-xl w-full mx-auto pb-28 sm:pb-32">
          <div class="p-4 sm:p-6 border-b border-surface-border bg-surface/40">
            <h1 class="text-2xl font-black text-ivory">My Profile &amp; Settings</h1>
            <p class="text-xs text-muted">Manage privacy, notifications, and account state</p>
          </div>

          <div class="p-4 space-y-4 flex-1">
            <!-- User Summary Card -->
            <div class="p-4 rounded-2xl bg-surface border border-surface-border flex items-center gap-4 shadow-card">
              <img src="${state.currentUser.avatar}" class="w-16 h-16 rounded-2xl object-cover border-2 border-ruby-vivid">
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <h3 class="text-base font-bold text-ivory truncate">${state.currentUser.name}</h3>
                  <span class="text-xs text-ruby-vivid font-bold">${state.currentUser.age}</span>
                </div>
                <p class="text-xs text-muted truncate">${state.currentUser.city}, ${state.currentUser.state}</p>
                <div class="mt-1 flex items-center gap-1.5">
                  <span class="px-2 py-0.5 rounded text-[10px] bg-vyra-success-bg text-vyra-success border border-[#BCE4CD]">18+ ID Verified</span>
                  <span class="px-2 py-0.5 rounded text-[10px] bg-surface-secondary text-muted font-mono">${state.currentUser.phone}</span>
                </div>
              </div>
              <button onclick="navigateTo('edit-profile')" class="p-2 rounded-xl bg-surface-secondary hover:bg-surface text-muted hover:text-ivory transition border border-surface-border">
                <i data-lucide="edit-3" class="w-4 h-4"></i>
              </button>
            </div>

            <!-- Royal VIP Unlimited Membership -->
            <div class="p-4 rounded-2xl bg-gradient-to-br from-[#2D1226] via-[#1E112A] to-[#120A1D] border border-ruby/40 shadow-card space-y-3.5">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-gradient-ruby flex items-center justify-center text-white shadow-ruby-sm">
                    <i data-lucide="crown" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <h4 class="text-sm font-black text-ivory flex items-center gap-2">
                      <span>Jahuriya Royal VIP</span>
                      ${(state.appSettings && state.appSettings.FREE_BETA_MODE)
                        ? '<span class="px-2 py-0.5 bg-gradient-ruby text-white text-[10px] font-bold rounded-full shadow-sm">FREE EARLY ACCESS</span>'
                        : (state.currentUser.isVip
                            ? '<span class="px-2 py-0.5 bg-gradient-ruby text-white text-[10px] font-bold rounded-full shadow-sm">ACTIVE</span>'
                            : '<span class="px-2 py-0.5 bg-surface-secondary text-muted text-[10px] font-bold rounded-full border border-surface-border">FREE MEMBER</span>')}
                    </h4>
                    <p class="text-[11px] text-muted">${(state.appSettings && state.appSettings.FREE_BETA_MODE)
                      ? 'Early Access Launch: Unlimited chats &amp; all 3D games unlocked free (₹0)'
                      : (state.currentUser.isVip ? 'Unlimited messaging, all 3D games &amp; verified VIP badge' : 'Unlock unlimited 1v1 chats, 3D games &amp; priority matchmaking')}</p>
                  </div>
                </div>
              </div>

              <!-- VIP Features Checklist -->
              <div class="grid grid-cols-2 gap-2 text-[11px] text-ivory/90 bg-surface/40 p-2.5 rounded-xl border border-surface-border/50">
                <div class="flex items-center gap-1.5">
                  <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i>
                  <span>Unlimited 1v1 Chats</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i>
                  <span>All 3D Games Unlocked</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i>
                  <span>VIP Gold Profile Crown</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i>
                  <span>Priority Discovery</span>
                </div>
              </div>

              <div>
                ${(state.appSettings && state.appSettings.FREE_BETA_MODE) ? `
                  <div class="w-full py-3 px-4 rounded-xl bg-vyra-success-bg border border-[#BCE4CD] text-vyra-success text-xs font-bold flex items-center justify-center gap-2">
                    <i data-lucide="sparkles" class="w-4 h-4"></i>
                    <span>Early Access Free Pass Active — ₹0 (All Features Unlocked)</span>
                  </div>
                ` : `
                  <button onclick="JahuriyaPayment.openCheckout({ title: 'Royal VIP Pass (1 Month Unlimited)', amount: ((state.appSettings && state.appSettings.vipPriceMonthly) || 299), type: 'vip' })" class="w-full py-3 px-4 rounded-xl bg-gradient-ruby text-white text-xs font-bold shadow-ruby hover:opacity-95 flex items-center justify-center gap-2 transition active:scale-98">
                    <i data-lucide="${state.currentUser.isVip ? 'refresh-cw' : 'sparkles'}" class="w-4 h-4"></i>
                    <span>${state.currentUser.isVip ? `Extend Royal VIP Membership (₹${(state.appSettings && state.appSettings.vipPriceMonthly) || 299})` : `Upgrade to Unlimited VIP (₹${(state.appSettings && state.appSettings.vipPriceMonthly) || 299})`}</span>
                  </button>
                `}
              </div>
            </div>

            <!-- Settings Menu Sections -->
            <div class="bg-surface border border-surface-border rounded-2xl divide-y divide-surface-border overflow-hidden">
              <button onclick="navigateTo('edit-profile')" class="w-full p-3.5 text-left text-xs text-ivory hover:bg-surface-secondary flex items-center justify-between transition">
                <span class="flex items-center gap-2.5">
                  <i data-lucide="user" class="w-4 h-4 text-ruby"></i> Edit Profile Details
                </span>
                <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
              </button>

              <button onclick="openBlockedUsersModal()" class="w-full p-3.5 text-left text-xs text-ivory hover:bg-surface-secondary flex items-center justify-between transition">
                <span class="flex items-center gap-2.5">
                  <i data-lucide="shield-x" class="w-4 h-4 text-ruby"></i> Blocked Accounts (${state.blockedUserIds.length})
                </span>
                <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
              </button>

              <button onclick="openNotificationSettingsModal()" class="w-full p-3.5 text-left text-xs text-ivory hover:bg-surface-secondary flex items-center justify-between transition">
                <span class="flex items-center gap-2.5">
                  <i data-lucide="bell" class="w-4 h-4 text-ruby"></i> Notification Preferences
                </span>
                <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
              </button>

              <button onclick="openContactSupportModal()" class="w-full p-3.5 text-left text-xs text-ivory hover:bg-surface-secondary flex items-center justify-between transition">
                <span class="flex items-center gap-2.5">
                  <i data-lucide="help-circle" class="w-4 h-4 text-ruby"></i> Contact Support Desk
                </span>
                <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
              </button>
            </div>

            <!-- Account Actions: Log Out -->
            <div class="pt-2">
              <button onclick="handleUserLogout()" class="w-full p-3.5 rounded-2xl bg-surface border border-surface-border hover:border-ruby/40 text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center justify-center gap-2 transition shadow-card active:scale-98">
                <i data-lucide="log-out" class="w-4 h-4"></i>
                <span>Log Out of Jahuriya</span>
              </button>
            </div>
          </div>
        </div>
        ${getUserBottomNav('settings')}
      `;
    }

    function renderEditProfileScreen(container) {
      container.innerHTML = `
        <div class="flex-1 flex flex-col max-w-xl w-full mx-auto p-4 sm:p-6 space-y-4 pb-28 sm:pb-32">
          <div class="flex items-center gap-3">
            <button onclick="navigateTo('settings')" class="p-2 rounded-xl bg-surface border border-surface-border text-muted hover:text-ivory">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
            </button>
            <h2 class="text-xl font-bold text-ivory">Edit Profile</h2>
          </div>

          <form onsubmit="handleSaveEditedProfile(event)" class="bg-surface border border-surface-border rounded-2xl p-5 space-y-4 shadow-card">
            <div class="flex items-center gap-4 pb-2 border-b border-surface-border">
              <img id="edit-avatar-preview" src="${state.currentUser.avatar}" class="w-16 h-16 rounded-2xl object-cover border-2 border-ruby-vivid shrink-0">
              <div class="flex-1 min-w-0 space-y-1.5">
                <label class="block text-xs font-semibold text-muted uppercase">Profile Photo</label>
                <input type="file" id="edit-avatar-file" accept="image/png,image/jpeg,image/webp" onchange="handleAvatarFileSelect(event)"
                  class="block w-full text-[11px] text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-surface-secondary file:text-ivory hover:file:bg-surface cursor-pointer">
                <p id="edit-avatar-status" class="text-[10px] text-muted">JPG, PNG or WebP up to 2 MB</p>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-muted uppercase mb-1">Display Name</label>
              <input type="text" id="edit-name" value="${state.currentUser.name}" required
                class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2 text-xs text-ivory">
            </div>

            <div>
              <label class="block text-xs font-semibold text-muted uppercase mb-1">About (Bio)</label>
              <textarea id="edit-bio" rows="3" required
                class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2 text-xs text-ivory">${state.currentUser.bio}</textarea>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-xs font-semibold text-muted uppercase mb-1">City</label>
                <input type="text" id="edit-city" value="${state.currentUser.city}" required
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2 text-xs text-ivory">
              </div>
              <div>
                <label class="block text-xs font-semibold text-muted uppercase mb-1">State</label>
                <input type="text" id="edit-state" value="${state.currentUser.state}" required
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2 text-xs text-ivory">
              </div>
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby">
              Save Changes
            </button>
          </form>
        </div>
        ${getUserBottomNav('settings')}
      `;
    }

    window.handleAvatarFileSelect = async function(e) {
      const file = e && e.target && e.target.files ? e.target.files[0] : null;
      const statusEl = document.getElementById('edit-avatar-status');
      const previewEl = document.getElementById('edit-avatar-preview');
      if (!file) return;

      if (file.size > 2 * 1024 * 1024) {
        showToast("Image must be under 2 MB.", "error");
        e.target.value = '';
        return;
      }

      if (previewEl) {
        previewEl.src = URL.createObjectURL(file);
      }
      if (statusEl) statusEl.textContent = 'Uploading photo...';

      if (window.JahuriyaDB && typeof window.JahuriyaDB.uploadAvatar === 'function') {
        const res = await window.JahuriyaDB.uploadAvatar(state.currentUser.id, file);
        if (res.ok && res.url) {
          state.currentUser.avatar = res.url;
          saveState();
          if (statusEl) statusEl.textContent = 'Photo uploaded & ready!';
          showToast("Profile photo uploaded!", "success");
        } else {
          if (statusEl) statusEl.textContent = res.error || 'Upload failed (check Supabase avatars bucket)';
          showToast(res.error || "Photo upload failed.", "error");
        }
      }
    };

    function handleSaveEditedProfile(e) {
      e.preventDefault();
      state.currentUser.name = document.getElementById('edit-name').value;
      state.currentUser.bio = document.getElementById('edit-bio').value;
      state.currentUser.city = document.getElementById('edit-city').value;
      state.currentUser.state = document.getElementById('edit-state').value;
      saveState();
      if (window.JahuriyaDB && typeof window.JahuriyaDB.syncUserProfile === 'function') {
        window.JahuriyaDB.syncUserProfile(state.currentUser);
      }
      showToast("Profile changes saved.", "success");
      navigateTo('settings');
    }

    function openBlockedUsersModal() {
      const blocked = state.profiles.filter(p => state.blockedUserIds.includes(p.id));
      openModal(`
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-ivory">Blocked Users</h3>
            <span class="text-xs text-muted">${blocked.length} accounts</span>
          </div>

          <div class="space-y-2 max-h-60 overflow-y-auto">
            ${blocked.length === 0 ? `
              <p class="text-xs text-muted text-center py-4">No users are currently blocked.</p>
            ` : blocked.map(b => `
              <div class="p-2.5 rounded-xl bg-surface-secondary flex items-center justify-between">
                <span class="text-xs text-ivory font-medium">${b.name}</span>
                <button onclick="unblockUser('${b.id}')" class="text-xs text-ruby-vivid hover:underline font-semibold">Unblock</button>
              </div>
            `).join('')}
          </div>

          <button onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-surface-secondary text-xs text-muted">Close</button>
        </div>
      `);
    }

    function unblockUser(userId) {
      state.blockedUserIds = state.blockedUserIds.filter(id => id !== userId);
      saveState();
      closeModal();
      showToast("User unblocked.", "info");
      renderSettingsScreen(document.getElementById('app-root'));
      lucide.createIcons();
    }

    function openNotificationSettingsModal() {
      openModal(`
        <div class="space-y-4">
          <h3 class="text-sm font-bold text-ivory">Notification Preferences</h3>
          
          <div class="space-y-3">
            <label class="flex items-center justify-between p-3 rounded-xl bg-surface-secondary cursor-pointer">
              <span class="text-xs text-ivory">Direct Text Notifications</span>
              <input type="checkbox" id="pref-chat" ${state.appSettings.allowChatNotifications ? 'checked' : ''} class="accent-ruby w-4 h-4">
            </label>

            <label class="flex items-center justify-between p-3 rounded-xl bg-surface-secondary cursor-pointer">
              <span class="text-xs text-ivory">Mini-Game Challenge Invites</span>
              <input type="checkbox" id="pref-game" ${state.appSettings.allowGameInvites ? 'checked' : ''} class="accent-ruby w-4 h-4">
            </label>
          </div>

          <button onclick="saveNotificationPrefs()" class="w-full py-2.5 rounded-xl bg-gradient-ruby text-white text-xs font-semibold shadow-ruby">
            Save Preferences
          </button>
        </div>
      `);
    }

    function saveNotificationPrefs() {
      state.appSettings.allowChatNotifications = document.getElementById('pref-chat').checked;
      state.appSettings.allowGameInvites = document.getElementById('pref-game').checked;
      saveState();
      closeModal();
      showToast("Notification preferences updated.", "success");
    }

    function openContactSupportModal() {
      openModal(`
        <div class="space-y-3">
          <h3 class="text-sm font-bold text-ivory">Contact Support Desk</h3>
          <p class="text-xs text-muted">Submit an inquiry regarding your account or report bugs.</p>
          
          <div>
            <label class="text-[10px] uppercase font-bold text-muted block mb-1">Subject</label>
            <input type="text" id="support-subj" placeholder="Brief summary of inquiry..." class="w-full bg-surface-secondary border border-surface-border rounded-xl p-2.5 text-xs text-ivory">
          </div>
          <div>
            <label class="text-[10px] uppercase font-bold text-muted block mb-1">Message</label>
            <textarea id="support-msg" rows="3" placeholder="Describe the inquiry..." class="w-full bg-surface-secondary border border-surface-border rounded-xl p-2.5 text-xs text-ivory"></textarea>
          </div>

          <div class="flex gap-2 pt-2">
            <button onclick="closeModal()" class="flex-1 py-2.5 rounded-xl bg-surface-secondary text-xs text-muted">Cancel</button>
            <button onclick="submitSupportTicket()" class="flex-1 py-2.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby">Submit Ticket</button>
          </div>
        </div>
      `);
    }

    function submitSupportTicket() {
      closeModal();
      showToast("Support ticket recorded locally in demo log.", "info");
    }

    function demoSetAccountStatus(status, days = null) {
      state.currentUser.accountStatus = status;
      if (status === 'suspended') {
        const d = new Date();
        d.setDate(d.getDate() + days);
        state.currentUser.suspensionExpiry = d.toISOString().split('T')[0];
        showToast(`Account suspended for ${days} days.`, "error");
        navigateTo('settings');
      } else if (status === 'banned') {
        state.currentUser.banReason = 'Severe violation of Community Integrity standards.';
        state.currentUser.appeal = null;
        logAdminActivity('Account Banned', `${state.currentUser.name} (${state.currentUser.phone})`);
        saveState();
        navigateTo('banned');
      }
    }

    /**
     * SCREEN: BANNED ACCOUNT & BAN APPEAL SUBMISSION FLOW
     */
    function renderBannedScreen(container) {
      const appeal = state.currentUser.appeal;

      container.innerHTML = `
        <div class="min-h-[calc(100vh-45px)] flex flex-col justify-center items-center px-4 py-8 bg-surface-lilac">
          <div class="w-full max-w-md bg-surface border border-surface-border rounded-3xl p-6 sm:p-8 shadow-card text-center space-y-4 relative">
            <div class="w-16 h-16 rounded-3xl bg-vyra-danger-bg border border-[#F5B8C4] text-vyra-danger flex items-center justify-center mx-auto shadow-sm">
              <i data-lucide="shield-alert" class="w-8 h-8"></i>
            </div>

            <div>
              <h2 class="text-xl font-black text-ivory">Account Permanently Banned</h2>
              <p class="text-xs text-vyra-danger font-medium mt-1">Status: Restricted From Platform Access</p>
            </div>

            <div class="p-3.5 rounded-2xl bg-surface-secondary border border-surface-border text-left space-y-1.5 text-xs">
              <div class="text-muted">Account ID: <strong class="text-ivory">${state.currentUser.id}</strong></div>
              <div class="text-muted">Registered Phone: <strong class="text-ivory">${state.currentUser.phone}</strong></div>
              <div class="text-muted">Recorded Reason:</div>
              <p class="text-ivory font-medium bg-surface p-2 rounded-lg border border-surface-border">${state.currentUser.banReason || 'Code of conduct violation'}</p>
            </div>

            <!-- Appeal State Handlers -->
            ${!appeal ? `
              <div class="pt-2">
                <button onclick="openSubmitAppealModal()" class="w-full py-3.5 rounded-xl bg-gradient-ruby text-white font-bold text-xs shadow-ruby hover:opacity-95 transition">
                  Submit Ban Appeal to Admin Desk
                </button>
              </div>
            ` : appeal.status === 'pending' ? `
              <div class="p-3.5 rounded-2xl bg-vyra-warning-bg border border-[#FBE3A4] text-vyra-warning text-xs space-y-2">
                <div class="flex items-center justify-center gap-1.5 font-bold">
                  <i data-lucide="clock" class="w-4 h-4"></i> Appeal Under Review
                </div>
                <p class="text-[11px] text-[#784E00]">Your appeal statement has been recorded and submitted to the Admin Panel for review.</p>
              </div>
            ` : appeal.status === 'approved' && !appeal.paid ? `
              <!-- Appeal Approved: Payment Request State -->
              <div class="p-4 rounded-2xl bg-vyra-success-bg border border-[#BCE4CD] text-left space-y-3">
                <div class="flex items-center gap-2 text-vyra-success">
                  <i data-lucide="check-circle" class="w-5 h-5"></i>
                  <h4 class="text-xs font-bold uppercase tracking-wider">Appeal Conditionally Approved</h4>
                </div>
                <p class="text-xs text-ivory leading-relaxed">
                  The admin moderation desk has conditionally approved your account reinstatement upon payment of the standard administrative review fee.
                </p>
                <div class="bg-surface p-3 rounded-xl border border-surface-border flex items-center justify-between">
                  <span class="text-xs text-muted">Reinstatement Fee</span>
                  <span class="text-lg font-black text-ruby">₹${appeal.fee}</span>
                </div>
                <button onclick="simulateReinstatementPayment('${appeal.id}')" class="w-full py-3 rounded-xl bg-gradient-ruby text-white font-bold text-xs shadow-ruby hover:opacity-95 transition flex items-center justify-center gap-2">
                  <i data-lucide="credit-card" class="w-4 h-4"></i> Simulate Verified Fee Payment
                </button>
                <p class="text-[10px] text-center text-muted">Simulated test sandbox. No actual currency is debited.</p>
              </div>
            ` : appeal.status === 'rejected' ? `
              <div class="p-3.5 rounded-2xl bg-vyra-danger-bg border border-[#F5B8C4] text-vyra-danger text-xs space-y-1">
                <div class="font-bold">Appeal Decision: Rejected</div>
                <p class="text-[11px] text-[#9A1D3A]">The moderation review team has upheld the permanent account ban.</p>
              </div>
            ` : ''}

            <div class="pt-4 border-t border-surface-border">
              <button onclick="navigateTo('welcome')" class="text-xs text-muted hover:text-ivory">Return to Prototype Welcome Screen</button>
            </div>
          </div>
        </div>
      `;
    }

    function openSubmitAppealModal() {
      openModal(`
        <div class="space-y-4">
          <div class="text-center">
            <h3 class="text-base font-bold text-ivory">Submit Ban Appeal</h3>
            <p class="text-xs text-muted">Provide a clear explanation for the administrative moderation desk</p>
          </div>

          <div>
            <label class="block text-xs font-semibold text-muted uppercase mb-1">Your Explanation / Statement</label>
            <textarea id="appeal-msg" rows="4" placeholder="Explain the circumstances and why your account should be reinstated..." class="w-full bg-surface-secondary border border-surface-border rounded-xl p-3 text-xs text-ivory focus:outline-none focus:border-ruby-vivid"></textarea>
          </div>

          <div class="flex gap-2 pt-2">
            <button onclick="closeModal()" class="flex-1 py-2.5 rounded-xl bg-surface-secondary text-xs text-muted">Cancel</button>
            <button onclick="handleSendAppeal()" class="flex-1 py-2.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby">Submit Appeal</button>
          </div>
        </div>
      `);
    }

    function handleSendAppeal() {
      const msg = document.getElementById('appeal-msg').value.trim();
      if (!msg) {
        showToast("Please enter an explanation message.", "error");
        return;
      }

      const appeal = {
        id: 'APP-' + Math.floor(100 + Math.random() * 900),
        userId: state.currentUser.id,
        userName: state.currentUser.name,
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        message: msg,
        status: 'pending',
        fee: state.appSettings.reinstatementFee,
        paid: false
      };

      state.currentUser.appeal = appeal;
      state.banAppeals.unshift(appeal);
      if (window.JahuriyaDB && typeof window.JahuriyaDB.submitBanAppeal === 'function') {
        window.JahuriyaDB.submitBanAppeal(appeal);
      }
      logAdminActivity('Ban Appeal Submitted', `${state.currentUser.name} (Ref: ${appeal.id})`);
      saveState();

      closeModal();
      showToast("Ban appeal submitted to Admin desk.", "success");
      renderBannedScreen(document.getElementById('app-root'));
      lucide.createIcons();
    }

    function simulateReinstatementPayment(appealId) {
      if (typeof confetti === 'function') {
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
      }

      // Mark appeal paid and restore account
      state.currentUser.accountStatus = 'active';
      state.currentUser.banReason = null;
      if (state.currentUser.appeal) {
        state.currentUser.appeal.paid = true;
      }

      const adminAppeal = state.banAppeals.find(a => a.id === appealId);
      if (adminAppeal) {
        adminAppeal.paid = true;
        adminAppeal.status = 'approved';
      }

      logAdminActivity('Appeal Fee Verified & Restored', `User ${state.currentUser.name} (Fee: ₹${state.appSettings.reinstatementFee})`);
      saveState();

      showToast("Payment verified! Account automatically reinstated.", "success");
      setTimeout(() => {
        navigateTo('explore');
      }, 1000);
    }

    window.handleUserLogout = async function() {
      if (window.confirm("Are you sure you want to log out of Jahuriya?")) {
        window.__jahuriyaAuthed = false;
        state.currentUser.isAuthenticated = false;
        state.currentUser.accountStatus = 'logged_out';
        saveState();
        try {
          if (window.JahuriyaDB && window.JahuriyaDB.client && window.JahuriyaDB.client.auth) {
            await window.JahuriyaDB.client.auth.signOut();
          }
        } catch (e) {}
        showToast("Logged out successfully.", "info");
        navigateTo('welcome');
      }
    };

    /**
     * =========================================================================
     * ADMIN PANEL: RESPONSIVE DESKTOP DASHBOARD & MODERATION SYSTEM
     * =========================================================================
     */
